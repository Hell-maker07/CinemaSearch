import { useEffect, useState } from "react";
import { fetchFromOmdb } from "../api/omdb";
import { findSuggestedMovies, normalizeTitle } from "../api/movieSuggestions";

function searchError(error) {
    if (error.message === "Too many results.") return "Try adding another word to the title.";
    if (error instanceof TypeError || error.name === "TimeoutError") {
        return "Could not reach the movie service. Try again in a moment.";
    }
    return error.message;
}

export default function useMovies(query) {
    const title = query.trim();
    const [result, setResult] = useState(null);

    useEffect(() => {
        if (!title) return;

        const controller = new AbortController();
        const { signal } = controller;

        async function search() {
            let movies;
            try {
                const data = await fetchFromOmdb({ s: title }, signal);
                movies = data.Search ?? [];
            } catch (error) {
                if (signal.aborted) return;
                if (error.message !== "Movie not found!") {
                    setResult({ title, movies: [], suggested: [], error: searchError(error) });
                    return;
                }
                movies = [];
            }

            if (signal.aborted) return;

            const normalized = normalizeTitle(title);
            const hasCloseMatch = movies.some((movie) => normalizeTitle(movie.Title).startsWith(normalized));
            const shouldSuggest = normalized.length >= 3 && (!hasCloseMatch || movies.length < 4);

            if (movies.length) setResult({ title, movies, suggested: [], error: null });

            const suggestions = shouldSuggest ? await findSuggestedMovies(title, signal) : [];
            if (signal.aborted) return;

            const existingIds = new Set(movies.map(({ imdbID }) => imdbID));
            const suggested = suggestions.filter(({ imdbID }) => !existingIds.has(imdbID));
            const error = movies.length || suggested.length ? null : "No results found. Try another title.";
            setResult({ title, movies, suggested, error });
        }

        const timer = setTimeout(search, 500);
        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [title]);

    const current = title && result?.title === title ? result : null;
    return {
        movies: current?.movies ?? [],
        suggested: current?.suggested ?? [],
        error: current?.error ?? null,
        loading: Boolean(title) && !current,
    };
}
