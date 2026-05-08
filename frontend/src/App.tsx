import { useEffect, useRef, useState } from "react";

const API_URL = "http://localhost:3000";

export default function App() {
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);

  const audioRef = useRef(null);

  useEffect(() => {
    fetch(`${API_URL}/api/music`)
      .then((res) => res.json())
      .then((data) => {
        setSongs(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  function playSong(index: number) {
    const songId = index + 1;

    setCurrentSong({
      id: songId,
      name: songs[index].split("/").pop(),
    });

    if (audioRef.current) {
      audioRef.current.src = `${API_URL}/api/music/${songId}`;
      audioRef.current.play();
    }
  }

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
      }}
    >
      <h1>Music Streaming App</h1>

      <div
        style={{
          marginTop: "2rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        {songs.map((song, index) => (
          <button
            key={index}
            onClick={() => playSong(index)}
            style={{
              padding: "1rem",
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            {song.split("/").pop()}
          </button>
        ))}
      </div>

      <div
        style={{
          marginTop: "3rem",
        }}
      >
        <h2>
          Now Playing: {currentSong ? currentSong.name : "Nothing playing"}
        </h2>

        <audio
          ref={audioRef}
          controls
          style={{
            width: "100%",
            marginTop: "1rem",
          }}
        />
      </div>
    </div>
  );
}
