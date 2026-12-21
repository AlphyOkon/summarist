import SearchBar from "../components/SearchBar/SearchBar.jsx";
import { useEffect, useState, useRef } from "react";
import {
  HiPlay,
  HiPause,
  HiFastForward,
  HiRewind,
} from "react-icons/hi";
import { useParams, Link } from "react-router-dom";

import SideBar from "../components/SideBar/SideBar.jsx";
import { getBook } from "../api/books.js";

import "./Player.css";

function Player() {
  const { id } = useParams();

  const audioRef = useRef(null);

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        setError("");

        const bookData = await getBook(id);
        setBook(bookData);
      } catch (error) {
        console.error("Unable to load player:", error);
        setError("Unable to load this book. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const togglePlay = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Audio playback failed:", error);
      }
    } else {
      audio.pause();
    }
  };

  const skipAudio = (seconds) => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.currentTime = Math.max(
      0,
      Math.min(audio.currentTime + seconds, audio.duration || 0)
    );
  };

  const changePlaybackRate = (rate) => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.playbackRate = rate;
    setPlaybackRate(rate);
  };

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  const handleSeek = (event) => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.currentTime = Number(event.target.value);
    setCurrentTime(audio.currentTime);
  };

  return (
    <div className="dashboard">
      <SideBar />

      <main className="dashboard__main">
          <div className="dashboard__topbar">
    <SearchBar />
  </div>
        {loading ? (
          <p>Loading audio player...</p>
        ) : error ? (
          <p className="books-error">{error}</p>
        ) : book ? (
          <div className="player-page">
            <Link to={`/book/${book.id}`} className="book-back">
              ← Back to Book Details
            </Link>

            <h1>{book.title}</h1>
            <p>By {book.author}</p>

            <div className="player-page__content">
              <img
                src={book.imageLink}
                alt={book.title}
                className="player-page__cover"
              />

              <div className="player-page__info">
                <h2>Now Playing</h2>
                <h3>{book.title}</h3>
                <p>{book.author}</p>

                {book.subscriptionRequired ? (
                  <p className="player-page__notice">
                    Subscription required to access this audio.
                  </p>
                ) : (
                  <div className="custom-player">
                    <audio
                      ref={audioRef}
                      src={book.audioLink}
                      onTimeUpdate={(event) =>
                        setCurrentTime(event.target.currentTime)
                      }
                      onLoadedMetadata={(event) =>
                        setDuration(event.target.duration)
                      }
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={() => setIsPlaying(false)}
                    />

                    <input
                      type="range"
                      className="custom-player__progress"
                      min="0"
                      max={duration || 0}
                      step="0.1"
                      value={currentTime}
                      onChange={handleSeek}
                    />

                    <div className="custom-player__time">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>

                    <div className="custom-player__controls">
                    <button
                      className="custom-player__skip"
                      onClick={() => skipAudio(-15)}
                      aria-label="Rewind 15 seconds"
                    >
                      <HiRewind />
                      <span>15</span>
                    </button>

                    <button
                      className="custom-player__play"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause audio" : "Play audio"}
                    >
                      {isPlaying ? <HiPause /> : <HiPlay />}
                    </button>

                    <button
                      className="custom-player__skip"
                      onClick={() => skipAudio(15)}
                      aria-label="Forward 15 seconds"
                    >
                      <HiFastForward />
                      <span>15</span>
                    </button>
                  </div>

                    <div className="custom-player__speed">
                      <label htmlFor="playback-speed">
                        Playback speed:
                      </label>

                      <select
                        id="playback-speed"
                        value={playbackRate}
                        onChange={(event) =>
                          changePlaybackRate(Number(event.target.value))
                        }
                      >
                        <option value="1">1x</option>
                        <option value="1.25">1.25x</option>
                        <option value="1.5">1.5x</option>
                        <option value="2">2x</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <section className="player-summary">
              <h2>Book Summary</h2>
              <p>{book.summary}</p>
            </section>
          </div>
        ) : null}
      </main>
    </div>
  );
}

export default Player;
