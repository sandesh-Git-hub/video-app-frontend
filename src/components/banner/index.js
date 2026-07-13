import { useState, useEffect } from "react";
import { getTrendingMovies } from "../../services/service";
import { getMovieDuration } from "../../utils";
import Img from "../contentImage";
import "../../styles/banner.scss";

export default function Banner({ carouselInterval = 5000 }) {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    getTrendingMovies().then((moviesData) => setTrendingMovies(moviesData));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused && trendingMovies?.length > 0) {
        setCurrentSlide((preState) => {
          return preState === trendingMovies.length - 1 ? 0 : preState + 1;
        });
      }
    }, carouselInterval);

    return () => {
      clearInterval(interval);
    };
  }, [isPaused, trendingMovies, carouselInterval]);

  const handlePause = (isPaused) => {
    setIsPaused(isPaused);
  };

  return (
    <div
      className="trending-movie-carousel flex-container"
      onMouseEnter={() => handlePause(true)}
      onMouseLeave={() => handlePause(false)}
    >
      {trendingMovies &&
        trendingMovies.map(({ metadata }, index) => {
          return (
            <div
              key={metadata.contentId}
              className={`trending-movie ${currentSlide === index ? "slide" : "hidden-slide"}`}
            >
              <div className="movie-info">
                <h1 className="movie-name">{metadata.title}</h1>
                <span className="movie-details">
                  {metadata.year} | {getMovieDuration(metadata.duration)} |{" "}
                  {metadata.language}
                </span>
                <p className="movie-description">{metadata.longDescription}</p>
              </div>
              <Img src={metadata.srcL || metadata.src} alt={metadata.title} />
            </div>
          );
        })}

      <div className="btn-dots">
        {trendingMovies &&
          trendingMovies.map((movie, index) => {
            return (
              <button
                key={movie.metadata.contentId}
                className={`btn-dot ${currentSlide === index ? "active" : ""}`}
                onClick={() => setCurrentSlide(index)}
              ></button>
            );
          })}
      </div>
    </div>
  );
}
