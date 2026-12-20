import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchFromOmdb } from "../api/omdb";

export default function MovieDetails() {
    const { id } = useParams();
    const [result, setResult] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadMovie() {
            try {
                const movie = await fetchFromOmdb({ i: id }, controller.signal);
                if (!controller.signal.aborted) {
                    setResult({ id, movie });
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setResult({
                        id,
                        error: error instanceof TypeError || error.name === "TimeoutError"
                            ? "Could not reach the movie service. Try again in a moment."
                            : error.message,
                    });
                }
            }
        }

        loadMovie();
        return () => controller.abort();
    }, [id]);

    if (result?.id !== id) {
        return <p role="status" className="p-6">Loading...</p>;
    }

    if (result.error) {
        return (
            <div className="p-6">
                <p role="alert" className="text-red-400 mb-3">{result.error}</p>
                <Link to="/" className="underline">Back to search</Link>
            </div>
        );
    }

    const { movie } = result;
    return (
        <div className="p-6 text-white">
            <div className="flex gap-6">
                {movie.Poster && movie.Poster !== "N/A" && (
                    <img className="w-64" src={movie.Poster} alt={movie.Title + " poster"} />
                )}
                <div>
                    <h1 className="text-2xl font-bold">{movie.Title}</h1>
                    <p>{movie.Year}</p>
                    <p className="mt-4">{movie.Plot}</p>
                </div>
            </div>
        </div>
    );
}
