import { useLocation, Navigate } from "react-router-dom";
import { getMovieDuration } from "../../utils";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  addFavouriteMovies,
  removeFavouriteMovies,
} from "../../redux/favouriteMoviesSlice";
import { useState, useEffect, useMemo } from "react";
import { getSimilarMovies } from "../../services/service";
import MovieSlider from "../../components/movieSlider";
import { MAX_DESCRIPTION_LENGTH } from "../../utils/constants";
import { clientScreenSize } from "../../utils";
import Img from "../../components/contentImage";
import "../../styles/movieDetails.scss";

export default function MovieDetails() {
  const [isReadMore, setIsReadMore] = useState(false);
  const [similarMovies, setSimilarMovies] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const movieData = useLocation().state?.movieData;

  useEffect(() => {
    if (movieData) {
      getSimilarMovies(movieData).then((movies) => setSimilarMovies(movies));
    }
  }, [movieData]);

  const favouriteMovies = useSelector((state) => state.favouriteMovies);

  const isFavouriteMovie = useMemo(
    () =>
      movieData?.contentId
        ? favouriteMovies.movies.includes(movieData.contentId)
        : false,
    [favouriteMovies, movieData],
  );

  const onFavouriteBtnClick = () => {
    const { contentId } = movieData;
    if (!isFavouriteMovie) {
      dispatch(addFavouriteMovies(contentId));
    } else {
      dispatch(removeFavouriteMovies(contentId));
    }
  };

  const toggleReadMore = () => {
    setIsReadMore(!isReadMore);
  };

  const playContent = () => {
    navigate("/player");
  };

  if (!movieData) {
    return <Navigate to="/" replace />; // redirect before any other render
  }

  return (
    <div className="movie-details-container">
      <div className="movie-details">
        <div className="movie-img">
          <Img src={movieData.src} alt={movieData.title} />
        </div>
        <div className="movie-info">
          <div className="movie-name">{movieData.title}</div>
          <div className="movie-description">
            {clientScreenSize() === "sm" ? (
              <>
                {isReadMore
                  ? movieData.longDescription
                  : `${movieData.longDescription.substring(0, MAX_DESCRIPTION_LENGTH)}...`}
                <span className="read-more-link" onClick={toggleReadMore}>
                  {isReadMore ? " Read Less" : " Read More"}
                </span>
              </>
            ) : (
              movieData.longDescription
            )}
          </div>
          <div className="movie-rating">
            {movieData.rating} | {movieData.year} |{" "}
            {getMovieDuration(movieData.duration)}
            <button
              title={`${isFavouriteMovie ? "Remove from Favourites" : "Add to Favourites"}`}
              className={`favourite-btn ${isFavouriteMovie ? "favourited" : ""}`}
              onClick={onFavouriteBtnClick}
            >
              <i className="fa fa-heart"></i>
            </button>
          </div>
          <div className="btn-play-container">
            <button className="btn-play" onClick={playContent}>
              <div className="icon-shape"></div>
              <span>Play</span>
            </button>
          </div>
        </div>
      </div>
      {similarMovies && (
        <MovieSlider
          moviesData={similarMovies}
          sliderTitle="Similar Movies"
          className="similar-movies"
        />
      )}
    </div>
  );
}
