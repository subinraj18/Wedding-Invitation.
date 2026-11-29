import { useEffect, useRef, useState } from "react";
import EnvelopeSplash from "./EnvelopeSplash";
import "./App.css";
import WishesForm from "./WishesForm";

const bride = "Swaliha Sulfi";
const groom = "Asif Ali";

// Wedding: Sunday, 3 January 2027.
// Wedding time: 10:30 AM IST. Change it here (and timeText below) if needed.
// Set timeText = "" to hide the time in the details card.
const weddingDate = new Date("2027-01-03T10:30:00+05:30");
const timeText = "10:30 AM";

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

function Ornament({ heart = false, rise }) {
  const staged = rise !== undefined;
  return (
    <div
      className={`ornament${staged ? " rise" : ""}`}
      style={staged ? { "--i": rise } : undefined}
      aria-hidden="true"
    >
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

    window.setTimeout(() => setGone(true), 3300);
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

  // Scroll reveal: every block inside a .reveal section fades up from the bottom,
  // one after another (staggered), only as it enters the screen.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const targets = [];
    document.querySelectorAll(".reveal").forEach((section) => {
      Array.from(section.children).forEach((child) => {
        if (child.matches(".photo-grid, .countdown")) {
          targets.push(...child.children);
        } else {
          targets.push(child);
        }
      });
    });

    targets.forEach((el) => el.classList.add("rv"));

    const observer = new IntersectionObserver(
      (entries) => {
        let n = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.style.transitionDelay = `${n++ * 120}ms`;
          entry.target.classList.add("rv-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        el.classList.remove("rv", "rv-in");
        el.style.transitionDelay = "";
      });
    };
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
      {gone && <Petals />}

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
        <nav className="nav rise" style={{ "--i": 0 }}>
          <a href="#home" className="brand">Swaliha &amp; Asif</a>
          <a href="#details" className="nav-link">The Wedding</a>
        </nav>

        <div className="hero-content">
          <div className="arch rise" style={{ "--i": 1 }}>
            <p className="arabic bismillah rise" lang="ar" style={{ "--i": 2 }}>
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p className="arabic ayah rise" lang="ar" style={{ "--i": 3 }}>وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
            <p className="eyebrow rise" style={{ "--i": 4 }}>And we created you in pairs · (Quran 78:8)</p>

            <Ornament rise={5} />

            <p className="blessing rise" style={{ "--i": 6 }}>With the blessings of Almighty Allah</p>
            <p className="small-script rise" style={{ "--i": 7 }}>Together with our families</p>
            <p className="small-script rise" style={{ "--i": 8 }}>We joyfully invite you to the wedding of</p>
<p></p>
            <h1>
              <span className="name-bride rise" style={{ "--i": 9 }}>{bride}</span>
              <span className="ampersand rise" style={{ "--i": 10 }}>&amp;</span>
              
              <span className="name-groom rise" style={{ "--i": 11 }}>{groom}</span>
            </h1>

            <Ornament heart rise={12} />

            <p className="hero-date rise" style={{ "--i": 13 }}>
              {weekday} · 03 – 01 – 2027
            </p>
            <p className="hero-subtitle rise" style={{ "--i": 14 }}>{venueName}</p>

            <a href="#countdown" className="primary-button rise" style={{ "--i": 15 }}>
              Join Our Celebration ↓
            </a>
          </div>
        </div>

        <div className="hero-bottom rise" lang="ar" style={{ "--i": 16 }}>
          بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا
        </div>
      </header>

      <main>
        <section className="intro section reveal">
          <p className="eyebrow">Two hearts, one beautiful journey</p>
          <h2>We ’re getting married!</h2>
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
                src="/images/couple.jpeg"
                alt={`${bride} and ${groom}`}
                fetchPriority="high"
              />
              <figcaption>A story written in the stars</figcaption>
            </figure>

            <figure className="photo">
              <img src="/images/photo1.jpeg" alt="A special memory" loading="lazy" />
            </figure>

            <figure className="photo">
              <img
                src="/images/photo2.jpeg"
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

            {timeText && (
              <>
                <p className="role">Time <span lang="ar">الوقت</span></p>
                <h3>{timeText}</h3>
              </>
            )}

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
        <section className="closing section reveal">
          <p className="arabic dua" lang="ar">
            بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <p className="small-script">With love,</p>
<h2 className="couple-names">
  <span>{bride}</span>
  <span className="ampersand">&amp;</span>
  <span>{groom}</span>
</h2>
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