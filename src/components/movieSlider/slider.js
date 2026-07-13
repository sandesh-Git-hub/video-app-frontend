import Slider from "react-slick";
import "slick-carousel/slick/slick.scss";
import "slick-carousel/slick/slick-theme.scss";
import "../../styles/slickSlider.scss";
import {
  SLIDES_TO_SHOW,
  SLIDES_TO_SCROLL,
  SLIDES_TO_SHOW_MEDIUM_SCREEN,
  SLIDES_TO_SCROLL_MEDIUM_SCREEN,
  SLIDES_TO_SHOW_SMALL_SCREEN,
  SLIDES_TO_SCROLL_SMALL_SCREEN,
} from "../../utils/constants";
import { clientScreenSize } from "../../utils";
import { useState, useEffect } from "react";
import Img from "../contentImage";

export default function SlickSlider({ moviesData, onCardClick }) {
  const [slidesData, setSlidesData] = useState();

  const calculateSlidesCount = () => {
    const screenSize = clientScreenSize();
    let slidesCountObj = {
      slidesToShow: SLIDES_TO_SHOW,
      slidesToScroll: SLIDES_TO_SCROLL,
    };

    if (screenSize === "sm") {
      slidesCountObj = {
        slidesToShow: SLIDES_TO_SHOW_SMALL_SCREEN,
        slidesToScroll: SLIDES_TO_SCROLL_SMALL_SCREEN,
      };
    } else if (screenSize === "md") {
      slidesCountObj = {
        slidesToShow: SLIDES_TO_SHOW_MEDIUM_SCREEN,
        slidesToScroll: SLIDES_TO_SCROLL_MEDIUM_SCREEN,
      };
    }

    setSlidesData(slidesCountObj);
  };

  useEffect(() => {
    calculateSlidesCount();
    window.addEventListener("resize", calculateSlidesCount);
    return () => {
      window.removeEventListener("resize", calculateSlidesCount);
    };
  }, []);

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    ...slidesData,
  };
  return moviesData?.length > 0 ? (
    <div className="slick-slider-container">
      <Slider {...settings}>
        {moviesData &&
          moviesData.map(({ metadata }) => {
            return (
              <div
                className="movie-card-container"
                key={metadata.contentId}
                onClick={() => onCardClick(metadata)}
              >
                <div className="movie-card">
                  <div className="poster-container">
                    <Img src={metadata.src} alt={metadata.title} />
                  </div>
                  <div className="movie-info">
                    <span className="movie-name two-line">
                      {metadata.title}
                    </span>
                    <span className="movie-description three-line">
                      {metadata.longDescription}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
      </Slider>
    </div>
  ) : null;
}
