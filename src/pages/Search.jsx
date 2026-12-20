import { useState } from "react";
import useMovies from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";

const suggestions = ["The Matrix", "Spirited Away", "Arrival", "The Grand Budapest Hotel"];

export default function Search() {
    const [query, setQuery] = useState("");
    const { movies, loading, error } = useMovies(query);

    return (
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <h1 className="text-2xl mb-2 font-bold">Search Movies</h1>
            <input
                autoFocus
                type="text"
                aria-label="Search for a movie"
                value={query}
                maxLength={120}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search for a movie..."
                className="w-full mb-4 px-4 py-3 rounded-lg bg-gray-800 text-white outline-none focus:ring-2 focus:ring-yellow-400"
            />
            {!query.trim() && (
                <section aria-labelledby="suggestions" className="mb-6">
                    <h2 id="suggestions" className="mb-3 font-semibold">Suggestions to try</h2>
                    <div className="flex flex-wrap gap-2">
                        {suggestions.map((title) => (
                            <button
                                key={title}
                                type="button"
                                onClick={() => setQuery(title)}
                                className="rounded-full bg-gray-800 px-4 py-2 hover:bg-gray-700"
                            >
                                {title}
                            </button>
                        ))}
                    </div>
                </section>
            )}
            {loading && <p role="status" className="mb-4 text-yellow-400">Loading...</p>}
            {error && <p role="status" className="mb-4 text-red-400">{error}</p>}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-6">
                {movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
            </div>
        </main>
    );
}
