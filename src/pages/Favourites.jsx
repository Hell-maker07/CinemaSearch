import { useState } from "react";
import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";
import MovieCard from "../components/MovieCard";

export default function Favourites() {
    const { favourites } = useFavourites();
    const [pickedId, setPickedId] = useState(null);
    const pick = favourites.find(({ imdbID }) => imdbID === pickedId);

    function pickMovie() {
        const alternatives = favourites.filter(({ imdbID }) => imdbID !== pickedId);
        const choices = alternatives.length ? alternatives : favourites;
        const selected = choices[Math.floor(Math.random() * choices.length)];
        setPickedId(selected.imdbID);
    }

    return (
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <h1 className="mb-4 text-2xl font-bold">Your Favourites</h1>
            {favourites.length ? (
                <>
                    <div className="mb-6 flex flex-wrap items-center gap-4">
                        <button type="button" onClick={pickMovie} className="rounded-lg bg-yellow-400 px-4 py-2 font-semibold text-black">
                            Pick a movie for tonight
                        </button>
                        <div aria-live="polite">
                            {pick && (
                                <Link className="text-yellow-400 underline" to={`/movie/${pick.imdbID}`}>
                                    Tonight’s pick: {pick.Title}
                                </Link>
                            )}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
                        {favourites.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
                    </div>
                </>
            ) : (
                <p className="text-gray-300">Save a movie from <Link className="underline" to="/">search</Link> to start your watchlist.</p>
            )}
        </main>
    );
}
