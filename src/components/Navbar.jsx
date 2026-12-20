import { useFavourites } from "../context/FavouritesContext";
import {Link} from "react-router-dom";


function  Navbar(){
    const {favourites} = useFavourites()
    return (
        <nav className="bg-gray-900 px-4 py-3 flex flex-wrap justify-between items-center gap-x-4 gap-y-2 sm:px-6 shadow-md sticky top-0 z-50">
            <h2 className="text-2xl font-bold text-yellow-400 tracking-wide">CinemaSearch</h2>
            <div className="flex flex-wrap gap-4 sm:gap-6">
                <Link to="/" className="hover:text-yellow-400 transition">Search</Link>
                <Link to="/favourites" className="hover:text-yellow-400 transition">Favourites {favourites.length}</Link>
            </div>
            
        </nav>
    )
}
export default Navbar