import { useEffect, useRef, useState } from "react";
import EnvelopeSplash from "./EnvelopeSplash";
import "./App.css";
import WishesForm from "./WishesForm";

const bride = "Swaliha Sulfi";
const groom = "Asif Ali";

// Wedding: Sunday, 3 January 2027.
// The invitation shows no time, so 11:00 AM IST is a placeholder for the countdown.
// Change the time here (and timeText below) once you know it. Set timeText = "" to hide it.
const weddingDate = new Date("2027-01-03T11:00:00+05:30");
const timeText = "";

const venueName = "Lalas Convention Centre, Kollam";
const venueAddress = [
  "Lalas Convention Centre,",
  "Chathannoor Road, Vailamon P.O,",
  "Kollam, Kerala, 691010",
];
const mapLink =
  "https://www.google.com/maps/search/?api=1&query=Lalas+Convention+Centre+Kollam";

// Background music (file lives in public/audio/wedding.mp3)
const musicSrc = "/audio/wedding.mp3";
const musicVolume = 0.7; // 0 to 1

function getTimeLeft() {
  const difference = weddingDate.getTime() - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
  }

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    ended: false,
  };
}

function Ornament({ heart = false }) {
  return (
    <div className="ornament" aria-hidden="true">
      <i />
      {heart ? (
        <b>♥</b>
      ) : (
        <svg viewBox="0 0 24 24" width="22" height="22">
          <rect x="6" y="6" width="12" height="12" />
          <rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)" />
        </svg>
      )}
      <i />
    </div>
  );
}

function Petals() {
  const petals = Array.from({ length: 18 }, (_, index) => ({
    id: index,
    left: `${(index * 37 + 11) % 100}%`,
    delay: `${-((index * 3) % 16)}s`,
    duration: `${12 + (index % 9)}s`,
    size: `${10 + (index % 9)}px`,
  }));

  return (
    <div className="petal-layer" aria-hidden="true">
      {petals.map((petal) => (
        <span
          className="petal"
          key={petal.id}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: petal.size,
            height: `calc(${petal.size} * 1.45)`,
          }}
        />
      ))}
    </div>
  );
}

function Countdown() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(getTimeLeft());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  if (time.ended) {
    return (
      <p className="countdown-message">
        The celebration day is here! <span lang="ar">بارك الله لكما</span>
      </p>
    );
  }

  const units = [
    ["Days", "يوم", time.days],
    ["Hours", "ساعة", time.hours],
    ["Minutes", "دقيقة", time.minutes],
    ["Seconds", "ثانية", time.seconds],
  ];

  return (
    <div className="countdown" aria-label="Time until the wedding">
      {units.map(([label, arabic, value]) => (
        <div className="time-unit" key={label}>
          <span>{String(value).padStart(2, "0")}</span>
          <small>{label}</small>
          <em lang="ar">{arabic}</em>
        </div>
      ))}
    </div>
  );
}

function App() {
  const [opened, setOpened] = useState(false);
  const [gone, setGone] = useState(false);
  const [muted, setMuted] = useState(false);

  const audioRef = useRef(null);
  const fadeRef = useRef(null);

  // Must be called directly from the tap handler, otherwise phones block playback
  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;
    audio
      .play()
      .then(() => {
        window.clearInterval(fadeRef.current);
        fadeRef.current = window.setInterval(() => {
          audio.volume = Math.min(audio.volume + 0.05, musicVolume);
          if (audio.volume >= musicVolume) window.clearInterval(fadeRef.current);
        }, 120);
      })
      .catch(() => {});
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  const openInvitation = () => {
    if (opened) return;
    setOpened(true);
    startMusic();

    // Force the page to start at the top
    window.scrollTo(0, 0);

    window.setTimeout(() => setGone(true), 1600);
  };

  // Pause the music when the tab/app is hidden, resume when it comes back
  useEffect(() => {
    if (!opened) return undefined;

    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) audio.pause();
      else audio.play().catch(() => {});
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [opened]);

  // Stop the fade timer and the audio if the app unmounts
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      window.clearInterval(fadeRef.current);
      if (audio) audio.pause();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = gone ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [gone]);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const dateText = weddingDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  const weekday = weddingDate.toLocaleDateString("en-IN", {
    weekday: "long",
    timeZone: "Asia/Kolkata",
  });
  const dateShort = weddingDate
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    })
    .replaceAll("/", " – ");

  return (
    <div className={`page${opened ? " opened" : ""}`}>
      <audio ref={audioRef} src={musicSrc} loop preload="auto" />

      {!gone && (
        <EnvelopeSplash
          opened={opened}
          onOpen={openInvitation}
          dateShort={dateShort}
        />
      )}
      <Petals />

      {opened && (
        <button
          type="button"
          className="music-toggle"
          onClick={toggleMusic}
          aria-label={muted ? "Unmute music" : "Mute music"}
          aria-pressed={muted}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
            {muted ? (
              <path
                d="M16 9l5 6M21 9l-5 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
            ) : (
              <path
                d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </svg>
        </button>
      )}

      <header className="hero" id="home">
        <nav className="nav">
          <a href="#home" className="brand">Swaliha &amp; Asif</a>
          <a href="#details" className="nav-link">The Wedding</a>
        </nav>

        <div className="hero-content">
          <div className="arch">
            <p className="arabic bismillah" lang="ar">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p className="arabic ayah" lang="ar">وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
            <p className="eyebrow">And we created you in pairs · (Quran 78:8)</p>

            <Ornament />

            <p className="small-script">Together with our families</p>
            <p className="small-script">We joyfully invite you to the wedding of</p>

            <h1>
              <span className="name-bride">{bride}</span>
              <span className="ampersand">&amp;</span>
              <span className="name-groom">{groom}</span>
            </h1>

            <Ornament heart />

            <p className="hero-date">
              {weekday} · 03 – 01 – 2027
            </p>
            <p className="hero-subtitle">{venueName}</p>

            <a href="#countdown" className="primary-button">
              Join Our Celebration ↓
            </a>
          </div>
        </div>

        <div className="hero-bottom" lang="ar">
          بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا
        </div>
      </header>

      <main>
        <section className="intro section reveal">
          <p className="eyebrow">Two hearts, one beautiful journey</p>
          <h2>We’re getting married!</h2>
          <p className="arabic dua" lang="ar">
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا
            لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
          </p>
          <p className="ref">( Quran 30:21 )</p>
          <p>
            With the love and blessings of our families, we would be
            delighted to have you with us as we begin this new chapter
            together.
          </p>
          <Ornament />
        </section>

        <section className="countdown-section section reveal" id="countdown">
          <p className="eyebrow">Save the date</p>
          <h2>Counting down to forever</h2>
          <p className="date-line">{dateText}</p>
          <Countdown />
        </section>

        <section className="gallery section reveal">
          <p className="eyebrow">Our favourite moments</p>
          <h2>A little glimpse of us</h2>

          <div className="photo-grid">
            <figure className="photo photo-main">
              <img
                src="/images/couple.jpg"
                alt={`${bride} and ${groom}`}
                fetchPriority="high"
              />
              <figcaption>A story written in the stars</figcaption>
            </figure>

            <figure className="photo">
              <img src="/images/photo1.jpg" alt="A special memory" loading="lazy" />
            </figure>

            <figure className="photo">
              <img
                src="/images/photo2.jpg"
                alt="Another favourite memory"
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        <section className="details section reveal" id="details">
          <p className="eyebrow">Please join us</p>
          <h2>The Wedding</h2>

          <div className="detail-card">
            <p className="role">Date <span lang="ar">التاريخ</span></p>
            <h3>{weekday}, {dateText}</h3>
            {timeText && <p>{timeText}</p>}

            <Ornament />

            <p className="role">Venue <span lang="ar">المكان</span></p>
            <h3>{venueName}</h3>
            {venueAddress.map((line) => (
              <p key={line}>{line}</p>
            ))}

            <a
              className="primary-button"
              href={mapLink}
              target="_blank"
              rel="noreferrer"
            >
              View Location ↗
            </a>
          </div>
        </section>
        <WishesForm />
        <section className="closing section reveal"></section>
        <section className="closing section reveal">
          <p className="arabic dua" lang="ar">
            بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <p className="small-script">With love,</p>
          <h2>{bride} &amp; {groom}</h2>
          <p>We can’t wait to celebrate with you.</p>
          <Ornament heart />
          <p className="small-script">Best compliments from</p>
          <p className="compliments">Friends &amp; Families</p>
          <a href="#home" className="text-link">Back to the beginning ↑</a>
          
        </section>

      </main>

      <footer>
        With love, for a moment worth remembering · 
      </footer>
    </div>
  );
}

export default App;