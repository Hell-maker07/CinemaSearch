import { useState } from "react";
import { Link } from "react-router-dom";
import useMovies from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";

const suggestions = ["The Matrix", "Spirited Away", "Arrival", "The Grand Budapest Hotel"];

export default function Search() {
    const [query, setQuery] = useState("");
    const { movies, suggested, loading, error } = useMovies(query);
    const quickMatches = (suggested.length ? suggested : movies).slice(0, 5);
    const results = movies.length ? movies : suggested;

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
                placeholder="Enter a movie title or part of one"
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

            {quickMatches.length > 0 && (
                <section aria-labelledby="title-matches" className="mb-6">
                    <h2 id="title-matches" className="mb-2 font-semibold">
                        {suggested.length ? "Possible matches" : "Title suggestions"}
                    </h2>
                    <ul className="divide-y divide-gray-700 rounded-lg bg-gray-900">
                        {quickMatches.map(({ imdbID, Title, Year }) => (
                            <li key={imdbID}>
                                <Link to={`/movie/${imdbID}`} className="flex flex-wrap justify-between gap-x-3 px-4 py-2 hover:bg-gray-800 hover:text-yellow-400">
                                    <span>{Title}</span>
                                    <span className="text-sm text-gray-400">{Year}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-6">
                {results.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
            </div>
        </main>
    );
}
