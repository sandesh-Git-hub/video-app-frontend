import SlickSlider from "./slider";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

export default function MoviesSlider({ sliderTitle, moviesData, className }) {
  const navigate = useNavigate();

  const showMovieDetails = useCallback(
    (movieData) => {
      navigate("/movie-details", { state: { movieData } });
    },
    [navigate],
  );

  return (
    <div className={`movie-slider ${className || ""}`}>
      <h1>{sliderTitle}</h1>
      <SlickSlider moviesData={moviesData} onCardClick={showMovieDetails} />
    </div>
  );
}
