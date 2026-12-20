import { fetchFromOmdb } from "./omdb";

export function normalizeTitle(title) {
    return title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

function cleanTitle(title) {
    return title.replace(/\s+\((?:(?:\d{4} )?film(?: series)?|TV (?:series|film))\)$/i, "").trim();
}

async function findTitleCandidates(query, signal) {
    const url = new URL("https://en.wikipedia.org/w/api.php");
    url.search = new URLSearchParams({
        action: "query",
        list: "search|prefixsearch",
        srsearch: query + " film",
        srinfo: "suggestion",
        srprop: "",
        srlimit: "3",
        pssearch: query,
        pslimit: "6",
        format: "json",
        origin: "*",
    }).toString();

    const response = await fetch(url, {
        signal: AbortSignal.any([signal, AbortSignal.timeout(3_000)]),
    });
    if (!response.ok) return [];

    const { query: results } = await response.json();
    const correction = results?.searchinfo?.suggestion?.replace(/ film$/i, "");
    const prefixes = (results?.prefixsearch ?? []).map(({ title }) => title);
    const filmPrefix = prefixes.find((title) => title !== cleanTitle(title));
    const candidates = [
        filmPrefix,
        correction,
        results?.search?.[0]?.title,
        ...prefixes,
    ];

    const seen = new Set([normalizeTitle(query)]);
    return candidates
        .filter((title) => title && !/^(list|outline) of /i.test(title))
        .map(cleanTitle)
        .filter((title) => {
            const normalized = normalizeTitle(title);
            if (!normalized || seen.has(normalized)) return false;
            seen.add(normalized);
            return true;
        })
        .slice(0, 2);
}

export async function findSuggestedMovies(query, signal) {
    let titles;
    try {
        titles = await findTitleCandidates(query, signal);
    } catch {
        return [];
    }

    const requests = await Promise.allSettled(titles.map(async (title) => {
        const data = await fetchFromOmdb({ s: title }, signal, 3_000);
        return data.Search ?? [];
    }));

    const matches = new Map();
    for (const request of requests) {
        if (request.status !== "fulfilled") continue;
        for (const movie of request.value) {
            if (!matches.has(movie.imdbID)) matches.set(movie.imdbID, movie);
        }
    }
    return [...matches.values()].slice(0, 6);
}
