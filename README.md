# CinemaSearch

CinemaSearch is a React movie finder with title search, a favourites watchlist, and a movie-night picker.

[Live demo](https://cinemaasearch.netlify.app/)

## Run locally

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Use `npm run build` for a production build and `npm run preview` to preview it. The Netlify redirect in `public/_redirects` lets search, favourites, and movie detail URLs open directly.

## How it works

- Search by title or choose a curated suggestion. CinemaSearch waits briefly before querying the [OMDb API](https://www.omdbapi.com/) and shows loading, empty-result, and request-error states. Title suggestions link directly to movie details. When OMDb has few close matches, CinemaSearch checks the [English Wikipedia title search](https://www.mediawiki.org/wiki/API:Search) for spelling and title variants, then looks them up in OMDb.
- Open a result to fetch its details by IMDb ID, including available ratings, genres, runtime, and plot.
- Save favourites with the heart button. The watchlist is stored in this browser using localStorage and survives refreshes.
- Choose **Pick a movie for tonight** from Favourites to select a saved movie at random. The picker avoids repeating the previous choice when multiple movies are saved.
