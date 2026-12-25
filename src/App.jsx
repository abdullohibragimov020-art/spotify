
import { useState } from "react";
import {
  Home, Search, Library, Plus, Heart, Play,
  ArrowLeft, ArrowRight, Sparkles, Clock3,
  MoreHorizontal, ListMusic, Disc3
} from "lucide-react";

const songs = [
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    id: "0VjIjW4GlUZAMYd2vXMi3b",
    art: "art1",
    duration: "3:20"
  },
  {
    title: "Starboy",
    artist: "The Weeknd, Daft Punk",
    album: "Starboy",
    id: "7MXVkk9YMctZqd1Srtv4MB",
    art: "art2",
    duration: "3:50"
  },
  {
    title: "Sweater Weather",
    artist: "The Neighbourhood",
    album: "I Love You.",
    id: "2QjOHCTQ1Jl3zawyYOpxh6",
    art: "art3",
    duration: "4:00"
  },
  {
    title: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    id: "1eyzqe2QqGZUmfcPZtrIyt",
    art: "art4",
    duration: "4:03"
  },
  {
    title: "Save Your Tears",
    artist: "The Weeknd",
    album: "After Hours",
    id: "5QO79kh1waicV47BqGRL3g",
    art: "art5",
    duration: "3:35"
  }
];

const playlists = [
  { title: "Night Drive", desc: "For your midnight journeys", art: "p1", song: 0 },
  { title: "The Weeknd Mix", desc: "The best of The Weeknd", art: "p2", song: 1 },
  { title: "Chill Vibes", desc: "Relax and enjoy the moment", art: "p3", song: 2 },
  { title: "Electronic Dreams", desc: "Sounds from another world", art: "p4", song: 3 }
];

export default function App() {
  const [selected, setSelected] = useState(0);
  const [query, setQuery] = useState("");
  const [liked, setLiked] = useState([0]);
  const [library, setLibrary] = useState(["Liked Songs", "Night Drive"]);
  const [activeTab, setActiveTab] = useState("All");

  const current = songs[selected];

  const filtered = songs
    .map((song, index) => ({ ...song, index }))
    .filter(song =>
      `${song.title} ${song.artist} ${song.album}`
        .toLowerCase()
        .includes(query.toLowerCase())
    )
    .filter(song => activeTab !== "Liked" || liked.includes(song.index));

  function chooseSong(index) {
    setSelected(index);
  }

  function toggleLike(index) {
    setLiked(old =>
      old.includes(index)
        ? old.filter(x => x !== index)
        : [...old, index]
    );
  }

  function addPlaylist() {
    setLibrary(old => [...old, `My Playlist ${old.length - 1}`]);
  }

  return (
    <div className="sonic">

      <aside className="sidebar">
        <div className="logo">
          <div className="logo-symbol">♫</div>
          <span>SONIC<span className="logo-dot">.</span></span>
        </div>

        <div className="nav-label">MENU</div>

        <nav className="navigation">
          <button className="nav-item active">
            <Home /> Home
          </button>
          <button className="nav-item">
            <Search /> Explore
          </button>
        </nav>

        <div className="library-heading">
          <div><Library /> Your Library</div>
          <button onClick={addPlaylist} aria-label="Add playlist">
            <Plus />
          </button>
        </div>

        <div className="library-list">
          {library.map((item, index) => (
            <div className="library-item" key={index}>
              <div className={`library-art library-${index % 4}`}>
                {index === 0 ? <Heart fill="white" /> : <Disc3 />}
              </div>
              <div>
                <b>{item}</b>
                <small>Playlist · Your music</small>
              </div>
            </div>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="online-dot" />
          <span>Made for music lovers</span>
        </div>
      </aside>

      <main className="main">

        <header className="topbar">
          <div className="arrows">
            <button aria-label="Back"><ArrowLeft /></button>
            <button aria-label="Forward"><ArrowRight /></button>
          </div>

          <div className="search">
            <Search />
            <input
              placeholder="Search songs, artists..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>

          <button className="premium">
            <Sparkles size={15} /> PREMIUM
          </button>

          <div className="avatar">A</div>
        </header>

        <div className="content">

          <section className="hero">
            <div className="hero-content">
              <div className="hero-label">
                <span /> YOUR PERSONAL MUSIC WORLD
              </div>

              <h1>Feel the<br /><span>music.</span></h1>

              <p>
                Discover your sound. Experience every moment.
              </p>

              <button
                className="hero-button"
                onClick={() => chooseSong(0)}
              >
                <Play size={18} fill="black" />
                Start listening
              </button>
            </div>

            <div className="hero-visual">
              <div className="visual-ring ring-one" />
              <div className="visual-ring ring-two" />
              <div className="visual-disc">
                <span>♫</span>
              </div>
              <div className="visual-star">✦</div>
            </div>

            <div className="hero-number">01 / 05</div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <span className="section-label">YOUR COLLECTION</span>
                <h2>Made for you</h2>
              </div>
              <button className="show-all">VIEW ALL ↗</button>
            </div>

            <div className="playlist-grid">
              {playlists.map(playlist => (
                <button
                  className="playlist-card"
                  key={playlist.title}
                  onClick={() => chooseSong(playlist.song)}
                >
                  <div className={`playlist-art ${playlist.art}`}>
                    <span>{playlist.art === "p1" ? "☾" : playlist.art === "p2" ? "✦" : playlist.art === "p3" ? "◉" : "♫"}</span>
                    <div className="art-glow" />
                    <div className="card-play">
                      <Play fill="black" size={20} />
                    </div>
                  </div>
                  <b>{playlist.title}</b>
                  <p>{playlist.desc}</p>
                </button>
              ))}
            </div>
          </section>

          <section className="section songs-section">
            <div className="section-heading">
              <div>
                <span className="section-label">TRENDING MUSIC</span>
                <h2>Popular tracks</h2>
              </div>
              <span className="live-label">
                <span /> UPDATED COLLECTION
              </span>
            </div>

            <div className="tabs">
              {["All", "Liked"].map(tab => (
                <button
                  key={tab}
                  className={activeTab === tab ? "tab active-tab" : "tab"}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="song-heading">
              <span>#</span>
              <span>TRACK</span>
              <span>ALBUM</span>
              <span><Clock3 size={16} /></span>
            </div>

            {filtered.map(song => (
              <div
                className={`song-row ${selected === song.index ? "selected-song" : ""}`}
                key={song.id}
              >
                <button
                  className="song-index"
                  onClick={() => chooseSong(song.index)}
                >
                  {selected === song.index ? "♫" : String(song.index + 1).padStart(2, "0")}
                </button>

                <button
                  className="song-main"
                  onClick={() => chooseSong(song.index)}
                >
                  <div className={`song-art ${song.art}`}>
                    <span>♫</span>
                  </div>
                  <div>
                    <b>{song.title}</b>
                    <small>{song.artist}</small>
                  </div>
                </button>

                <span className="song-album">{song.album}</span>

                <div className="song-actions">
                  <button
                    className={liked.includes(song.index) ? "liked" : ""}
                    onClick={() => toggleLike(song.index)}
                    aria-label="Like song"
                  >
                    <Heart
                      size={17}
                      fill={liked.includes(song.index) ? "currentColor" : "none"}
                    />
                  </button>
                  <span>{song.duration}</span>
                  <button aria-label="More"><MoreHorizontal /></button>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="empty">No songs found.</div>
            )}
          </section>

          <footer className="page-footer">
            <span>SONIC.</span> MUSIC IS YOUR UNIVERSE.
          </footer>
        </div>
      </main>

      <footer className="music-player">
        <div className="now-playing">
          <div className={`now-art ${current.art}`}>
            <span>♫</span>
          </div>
          <div className="now-info">
            <b>{current.title}</b>
            <small>{current.artist}</small>
          </div>
          <button
            className={liked.includes(selected) ? "liked" : ""}
            onClick={() => toggleLike(selected)}
            aria-label="Like current track"
          >
            <Heart
              size={18}
              fill={liked.includes(selected) ? "currentColor" : "none"}
            />
          </button>
        </div>

        <div className="spotify-player">
          <iframe
            key={current.id}
            src={`https://open.spotify.com/embed/track/${current.id}?utm_source=generator&theme=0`}
            title={`Listen to ${current.title} on Spotify`}
            width="100%"
            height="80"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>

        <div className="player-right">
          <ListMusic size={19} />
          <span>SONIC PLAYER</span>
        </div>
      </footer>
    </div>
  );
}
