const apiKey = "d2166e7a";

export async function fetchFromOmdb(params, signal, timeoutMs = 10_000) {
    const url = new URL("https://www.omdbapi.com/");
    url.search = new URLSearchParams({ ...params, apikey: apiKey }).toString();

    const timeout = AbortSignal.timeout(timeoutMs);
    const response = await fetch(url, {
        signal: AbortSignal.any([signal, timeout]),
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error("The movie service is unavailable. Try again in a moment.");
    }
    if (data.Response === "False") {
        throw new Error(data.Error || "No movie information was found.");
    }

    return data;
}
