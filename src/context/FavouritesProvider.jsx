import { FavouriteContext } from "./FavouritesContext";
import useLocalStorage from "../hooks/useLocalStorage";

export function FavouritesProvider({ children }) {
    const [favourites, setFavourites] = useLocalStorage("cinemasearch-favourites", []);

    const addFavourite = (movie) => {
        setFavourites((previous) => previous.some(({ imdbID }) => imdbID === movie.imdbID)
            ? previous
            : [...previous, movie]);
    };

    const removeFavourite = (id) => {
        setFavourites((previous) => previous.filter(({ imdbID }) => imdbID !== id));
    };

    const isFavourite = (id) => favourites.some(({ imdbID }) => imdbID === id);

    return (
        <FavouriteContext.Provider value={{ favourites, addFavourite, removeFavourite, isFavourite }}>
            {children}
        </FavouriteContext.Provider>
    );
}
