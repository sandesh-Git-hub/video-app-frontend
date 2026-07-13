import { useState, useEffect, useRef } from "react";
import shaka from "shaka-player";
import { useNavigate } from "react-router-dom";
import "../../styles/player.scss";

const ShakaPlayer = () => {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const navigate = useNavigate();

  const [showCloseButton, setShowCloseButton] = useState(true);
  const hideCloseBtnTimer = useRef(null);

  const manifestUri =
    "https://storage.googleapis.com/shaka-demo-assets/angel-one/dash.mpd";

  useEffect(() => {
    shaka.polyfill.installAll();

    if (!shaka.Player.isBrowserSupported()) {
      console.error("Browser is not supported by Shaka Player.");
      return;
    }

    if (!videoRef.current) {
      console.warn("Video element reference is not ready yet.");
      return;
    }

    const player = new shaka.Player();
    playerRef.current = player;

    const initPlayer = async () => {
      try {
        if (!videoRef.current) return;

        await player.attach(videoRef.current);

        player.addEventListener("error", (event) => {
          console.error("Shaka Player Error:", event.detail);
        });

        await player.load(manifestUri);
      } catch (error) {
        console.error("Initialization/Load Error:", error);
      }
    };

    const timer = setTimeout(() => {
      initPlayer();
    }, 50);

    resetHideCloseBtnTimer();

    return () => {
      clearTimeout(timer);
      if (playerRef.current) {
        playerRef.current.destroy();
      }
      clearTimeout(hideCloseBtnTimer.current);
    };
  }, []);

  const handleClose = async () => {
    if (playerRef.current) {
      await playerRef.current.destroy();
      playerRef.current = null;
    }
    navigate(-1);
  };

  const resetHideCloseBtnTimer = () => {
    setShowCloseButton(true);

    if (hideCloseBtnTimer.current) {
      clearTimeout(hideCloseBtnTimer.current);
    }

    hideCloseBtnTimer.current = setTimeout(() => {
      setShowCloseButton(false);
    }, 2500);
  };

  return (
    <div className="shaka-video-container" onMouseMove={resetHideCloseBtnTimer}>
      <video ref={videoRef} controls autoPlay muted />
      {showCloseButton && (
        <button onClick={handleClose} className="btn-close-player">
          <i className="fa fa-close" aria-hidden="true"></i>
        </button>
      )}
    </div>
  );
};

export default ShakaPlayer;
