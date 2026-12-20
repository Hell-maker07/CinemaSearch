import { useState } from "react";
import useMovies from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";

export default function Search() {
    const [query, setQuery] = useState("");
    const { movies, loading, error } = useMovies(query);

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-2xl mb-2 font-bold">Search Movies</h1>
            <input
                autoFocus
                type="text"
                aria-label="Search for a movie"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search for a movie..."
                className="w-full mb-4 px-4 py-3 rounded-lg bg-gray-800 text-white outline-none focus:ring-2 focus:ring-yellow-400"
            />
            {loading && <p role="status" className="mb-4 text-yellow-400">Loading...</p>}
            {error && <p role="status" className="mb-4 text-red-400">{error}</p>}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
            </div>
        </div>
    );
}
