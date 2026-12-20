import { createContext, useContext } from "react";

export const FavouriteContext = createContext(null);

export function useFavourites() {
    return useContext(FavouriteContext);
}
