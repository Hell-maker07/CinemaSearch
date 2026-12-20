import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

export default function MovieCard({ movie }) {
    const { isFavourite, addFavourite, removeFavourite } = useFavourites();
    const saved = isFavourite(movie.imdbID);
    const hasPoster = movie.Poster && movie.Poster !== "N/A";

    return (
        <article className="min-w-0 overflow-hidden rounded-xl bg-gray-900 shadow-lg">
            <Link to={`/movie/${movie.imdbID}`} className="block hover:text-yellow-400">
                {hasPoster ? (
                    <img src={movie.Poster} alt="" loading="lazy" className="aspect-[2/3] w-full object-cover" />
                ) : (
                    <div className="grid aspect-[2/3] place-items-center bg-gray-800 text-gray-400">No poster</div>
                )}
                <p className="px-3 pt-3 text-sm font-semibold break-words">{movie.Title}</p>
            </Link>
            <div className="flex items-center justify-between gap-2 px-3 pb-2">
                <p className="text-xs text-gray-400">{movie.Year}</p>
                <button
                    type="button"
                    aria-label={`Favourite ${movie.Title}`}
                    aria-pressed={saved}
                    onClick={() => saved ? removeFavourite(movie.imdbID) : addFavourite(movie)}
                    className="min-h-11 min-w-11 text-xl hover:scale-110 transition"
                >
                    <span aria-hidden="true">{saved ? "❤️" : "🤍"}</span>
                </button>
            </div>
        </article>
    );
}
