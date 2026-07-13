import MovieSlider from "../../components/movieSlider";
import { useState, useEffect } from "react";
import { getSearchMovie } from "../../services/service";
import { useLocation } from "react-router-dom";

export default function SearchResult() {
  const [searchResult, setSearchResult] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const searchString = useLocation().state?.searchString;

  useEffect(() => {
    if (!searchString) {
      setIsLoading(false);
      return;
    }
    getSearchMovie(searchString)
      .then((movies) => {
        setSearchResult(movies);
      })
      .finally(() => setIsLoading(false));
  }, [searchString]);

  return isLoading ? (
    <div>Loading...</div>
  ) : searchResult?.length > 0 ? (
    <div className="search-result-container">
      <MovieSlider
        moviesData={searchResult}
        sliderTitle="Movies"
        className="search-movies-result"
      />
    </div>
  ) : (
    <div>No result found</div>
  );
}
