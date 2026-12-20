import { useEffect, useState } from "react";
import { fetchFromOmdb } from "../api/omdb";

export default function useMovies(query) {
    const title = query.trim();
    const [result, setResult] = useState(null);

    useEffect(() => {
        if (!title) return;

        const controller = new AbortController();
        const timer = setTimeout(async () => {
            try {
                const data = await fetchFromOmdb({ s: title }, controller.signal);
                if (!controller.signal.aborted) {
                    setResult({ title, movies: data.Search ?? [], error: null });
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setResult({
                        title,
                        movies: [],
                        error: error.message === "Movie not found!"
                            ? "No results found. Try another title."
                            : error instanceof TypeError || error.name === "TimeoutError"
                            ? "Could not reach the movie service. Try again in a moment."
                            : error.message,
                    });
                }
            }
        }, 500);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [title]);

    const current = title && result?.title === title ? result : null;
    return {
        movies: current?.movies ?? [],
        error: current?.error ?? null,
        loading: Boolean(title) && !current,
    };
}
