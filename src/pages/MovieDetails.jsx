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
        <main className="mx-auto max-w-5xl p-4 text-white sm:p-6">
            <div className="flex flex-col gap-6 sm:flex-row">
                {movie.Poster && movie.Poster !== "N/A" && (
                    <img className="w-52 max-w-full self-start rounded-xl sm:w-60" src={movie.Poster} alt={movie.Title + " poster"} />
                )}
                <div>
                    <h1 className="text-2xl font-bold">{movie.Title}</h1>
                    <p>{movie.Year}</p>
                    <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                        {[
                            ["IMDb rating", movie.imdbRating && movie.imdbRating !== "N/A" ? `${movie.imdbRating}/10` : null],
                            ["Genre", movie.Genre],
                            ["Runtime", movie.Runtime],
                        ].filter(([, value]) => value && value !== "N/A").map(([label, value]) => (
                            <div key={label}>
                                <dt className="text-gray-400">{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                    {movie.Plot && movie.Plot !== "N/A" && (
                        <section className="mt-5">
                            <h2 className="font-semibold">Overview</h2>
                            <p className="mt-2 max-w-prose">{movie.Plot}</p>
                        </section>
                    )}
                </div>
            </div>
        </main>
    );
}
