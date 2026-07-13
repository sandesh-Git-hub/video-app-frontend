import Banner from "../../components/banner";
import MovieSlider from "../../components/movieSlider";
import { getMovies } from "../../services/service";
import { useState, useEffect, useMemo } from "react";
import { useSelector } from "react-redux";

export default function Home() {
  const [movies, setMovies] = useState(null);
  const favouriteMovies = useSelector((state) => state.favouriteMovies.movies);

  useEffect(() => {
    getMovies().then((moviesData) => setMovies(moviesData));
  }, []);

  const favouritesMoviesData = useMemo(() => {
    if (movies?.length > 0) {
      const result = movies?.filter((movie) =>
        favouriteMovies.includes(movie.metadata.contentId),
      );
      return result;
    }
  }, [movies, favouriteMovies]);

  return (
    <>
      <Banner />
      {movies && (
        <MovieSlider
          moviesData={movies}
          sliderTitle="Top Picks"
          className="top-picks"
        />
      )}
      {favouritesMoviesData?.length > 0 && (
        <MovieSlider
          moviesData={favouritesMoviesData}
          sliderTitle="Favourite Movies"
        />
      )}
    </>
  );
}
