import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUp,
  CalendarDays,
  Clock3,
  Heart,
  MapPin,
  Menu,
  Music2,
  Pause,
  Share2,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const MAP_SEARCH =
  "https://www.google.com/maps/search/?api=1&query=MR+Celebration%2C+V-Point%2C+Jam+Nagar%2C+Bharatwada%2C+Nagpur%2C+Maharashtra+440035";
const MAP_DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=MR+Celebration%2C+V-Point%2C+Jam+Nagar%2C+Bharatwada%2C+Nagpur%2C+Maharashtra+440035";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

function Reveal({ children, className = "", delay = 0, ...props }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function Ornament({ className = "" }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true">
      <span />
      <Heart size={13} fill="currentColor" />
      <span />
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle, light = false }) {
  return (
    <Reveal className={`section-heading${light ? " section-heading-light" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <Ornament />
      {subtitle && <p>{subtitle}</p>}
    </Reveal>
  );
}

function IntroScreen() {
  const introRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const context = gsap.context(() => {
      const reveal = gsap.timeline({ defaults: { ease: "power3.out" } });
      reveal
        .fromTo(".temple-art", { opacity: 0, y: 34, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 1.8 })
        .fromTo(".temple-aura", { opacity: 0, scale: 0.72, transformOrigin: "center center" }, { opacity: 1, scale: 1, duration: 1.25 }, "-=1.35")
        .fromTo(".temple-base", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.55")
        .fromTo(".temple-sanctum", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.75 }, "-=0.45")
        .fromTo(".temple-spire", { opacity: 0, scaleY: 0.72, transformOrigin: "center bottom" }, { opacity: 1, scaleY: 1, duration: 0.95 }, "-=0.65")
        .fromTo(".temple-ornament", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6 }, "-=0.35")
        .fromTo(".opening-blessing", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, "-=0.5")
        .fromTo(".opening-title", { opacity: 0, y: 20, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1 }, "+=0.25")
        .fromTo(".opening-name-first", { opacity: 0, y: 22, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.15 }, "+=0.45")
        .fromTo(".opening-ampersand", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5 }, "-=0.35")
        .fromTo(".opening-name-second", { opacity: 0, y: 22, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.15 }, "-=0.05")
        .fromTo(".opening-invitation, .opening-date, .opening-scroll", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 }, "-=0.15");
    }, introRef);
    return () => context.revert();
  }, []);

  return (
        <section ref={introRef} className="intro-screen opening-hero" id="home">
          <div className="intro-stars" aria-hidden="true">
            {Array.from({ length: 18 }, (_, i) => <i key={i} style={{ "--i": i }} />)}
          </div>
          <div className="opening-garlands" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => <i className="opening-garland" key={i} style={{ "--i": i }}><b /><b /><b /><b /></i>)}
          </div>
          <div className="opening-layout">
            <p className="opening-blessing">Shree Ganeshaya Namah <span>·</span> Shree Nagnath Swami Prasanna</p>
            <div className="temple-art">
              <svg viewBox="0 0 600 470" role="img" aria-label="An illuminated illustration of Ram Mandir">
                <defs>
                  <linearGradient id="stone" x1="0" x2="1" y1="0" y2="1">
                    <stop stopColor="#f4d9a1" />
                    <stop offset=".48" stopColor="#bd874f" />
                    <stop offset="1" stopColor="#805334" />
                  </linearGradient>
                  <linearGradient id="litStone" x1="0" x2="0" y1="0" y2="1">
                    <stop stopColor="#ffedc8" />
                    <stop offset="1" stopColor="#c4955b" />
                  </linearGradient>
                  <radialGradient id="templeGlow">
                    <stop stopColor="#ffd58d" stopOpacity=".44" />
                    <stop offset="1" stopColor="#ffd58d" stopOpacity="0" />
                  </radialGradient>
                  <filter id="softGlow">
                    <feGaussianBlur stdDeviation="11" />
                  </filter>
                </defs>
                <ellipse className="temple-aura" cx="300" cy="247" rx="230" ry="206" fill="url(#templeGlow)" />
                <circle className="temple-aura" cx="300" cy="132" r="118" fill="#f3bd72" opacity=".16" filter="url(#softGlow)" />
                <circle className="temple-aura" cx="300" cy="132" r="69" fill="#f1c47d" opacity=".2" />
                <g className="temple-base">
                  <path d="M92 404h416l-20 27H112z" fill="#64432e" />
                  <path d="M112 388h376v18H112z" fill="url(#stone)" />
                  <path d="M133 360h334v28H133z" fill="url(#litStone)" />
                  <path d="M160 346h280v16H160z" fill="#8f623b" />
                  <path d="M174 302h252v48H174z" fill="url(#stone)" />
                  <path d="M148 361h304m-324 28h344" stroke="#f0d19a" strokeWidth="3" opacity=".72" />
                  <path d="M150 429q150-22 300 0" fill="none" stroke="#d7a45e" strokeOpacity=".36" />
                </g>
                <g className="temple-sanctum">
                  <path d="M194 247h212v105H194z" fill="#8b5a37" />
                  <path d="M210 257h180v95H210z" fill="url(#litStone)" />
                  <path d="M226 352v-56a74 74 0 0 1 148 0v56z" fill="#315247" />
                  <path d="M238 352v-55a62 62 0 0 1 124 0v55z" fill="#142e29" />
                  <path d="M180 247v105M420 247v105" stroke="#815735" strokeWidth="9" />
                  <path d="M198 248v104M402 248v104" stroke="#f5d69c" strokeWidth="3" />
                  <path d="M194 273h16m-16 25h16m180-25h16m-16 25h16" stroke="#946741" strokeWidth="2" />
                </g>
                <g className="temple-spire">
                  <path d="M179 243h242l-19-24H198z" fill="url(#stone)" />
                  <path d="M202 218h196l-15-21H217z" fill="#d2a46a" />
                  <path d="M219 194h162l-14-20H233z" fill="url(#stone)" />
                  <path d="M236 172h128l-12-19H248z" fill="#d8ad73" />
                  <path d="M251 151h98l-10-19h-78z" fill="url(#stone)" />
                  <path d="M266 131h68l-9-18h-50z" fill="#e1bd83" />
                  <path d="M281 111h38l-8-29h-22z" fill="url(#litStone)" />
                  <path d="M300 48v35" stroke="#f4d9a1" strokeWidth="5" strokeLinecap="round" />
                  <path d="M300 42c-13 9-13 19 0 25 13-6 13-16 0-25z" fill="#dfad65" />
                  <path d="M287 48h26" stroke="#f4d9a1" strokeWidth="3" />
                </g>
                <g className="temple-ornament">
                  <path d="M270 356h60l-8 12h-44z" fill="#b77249" />
                  <path d="M279 355q21-20 42 0" fill="none" stroke="#f2cb82" strokeWidth="2" />
                  <g fill="#f4ce87">
                  <circle cx="132" cy="374" r="4" /><circle cx="468" cy="374" r="4" />
                  <circle cx="164" cy="335" r="3" /><circle cx="436" cy="335" r="3" />
                  <circle cx="300" cy="103" r="4" />
                  </g>
                  <g stroke="#edc47a" strokeWidth="2" opacity=".7">
                    <path d="M82 176v31m-8-15h16M518 176v31m-8-15h16" />
                    <path d="M95 218q-13 11 0 22 13-11 0-22zm410 0q-13 11 0 22 13-11 0-22z" fill="#c78555" />
                  </g>
                </g>
              </svg>
            </div>
            <h1 className="opening-title">A Divine Union</h1>
            <div className="opening-names" aria-label="Namrata and Nikhil">
              <span className="opening-name-first">Namrata</span>
              <span className="opening-ampersand"> &amp; </span>
              <span className="opening-name-second">Nikhil</span>
            </div>
            <p className="opening-invitation">Together with their families, invite you to celebrate their wedding</p>
            <span className="opening-date">14 DECEMBER 2026 <i /> NAGPUR, INDIA</span>
            <a className="opening-scroll" href="#couple"><span>Scroll to discover their story</span><ArrowDown size={16} /></a>
          </div>
        </section>
  );
}

function MandapArt({ compact = false }) {
  return (
    <div className={`mandap-art${compact ? " mandap-art-compact" : ""}`} aria-hidden="true">
      <div className="mandap-glow" />
      <div className="mandap-roof"><span /><span /><span /></div>
      <div className="mandap-canopy" />
      <div className="mandap-topline" />
      <div className="mandap-columns"><i /><i /><i /><i /></div>
      <div className="mandap-back"><span>❋</span><span>✦</span><span>❋</span></div>
      <div className="mandap-stage" />
      <div className="mandap-diya diya-left">♨</div>
      <div className="mandap-diya diya-right">♨</div>
      <div className="mandap-floor" />
    </div>
  );
}

function MusicPlayer({ entered }) {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(35);
  const [showVolume, setShowVolume] = useState(false);
  const audioRef = useRef(null);

  function stopAudio() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.oscillators.forEach((oscillator) => {
      try {
        oscillator.stop();
      } catch {
        // Oscillators may already have stopped during a quick toggle.
      }
    });
    audio.context.close();
    audioRef.current = null;
  }

  function startAudio() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      window.alert("Audio is not available in this browser.");
      return false;
    }

    const context = new AudioContext();
    const master = context.createGain();
    master.gain.value = (volume / 100) * 0.08;
    master.connect(context.destination);
    const oscillators = [196, 293.66, 392].map((frequency, index) => {
      const oscillator = context.createOscillator();
      const partial = context.createGain();
      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      partial.gain.value = index === 0 ? 0.55 : 0.16;
      oscillator.connect(partial);
      partial.connect(master);
      oscillator.start();
      return oscillator;
    });
    audioRef.current = { context, oscillators, master };
    return true;
  }

  function toggle() {
    if (!entered) return;
    if (playing) {
      stopAudio();
      setPlaying(false);
    } else {
      setPlaying(startAudio());
    }
  }

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.master.gain.setTargetAtTime(
        (volume / 100) * 0.08,
        audioRef.current.context.currentTime,
        0.12,
      );
    }
  }, [volume]);

  useEffect(() => () => stopAudio(), []);

  return (
    <div className="music-control">
      <AnimatePresence>
        {showVolume && (
          <motion.div
            className="volume-popover"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
          >
            <VolumeX size={15} />
            <input
              aria-label="Music volume"
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
            />
            <Volume2 size={15} />
          </motion.div>
        )}
      </AnimatePresence>
      <button
        className={`round-control music-toggle${playing ? " is-playing" : ""}`}
        onClick={toggle}
        aria-label={playing ? "Turn music off" : "Turn music on"}
        title={playing ? "Turn music off" : "Turn music on"}
      >
        {playing ? <Pause size={18} /> : <Music2 size={18} />}
      </button>
      <button
        className="round-control volume-toggle"
        onClick={() => setShowVolume((shown) => !shown)}
        aria-label="Adjust volume"
        title="Adjust volume"
      >
        <Volume2 size={17} />
      </button>
      <span className="music-status">{playing ? "Music is playing" : "Ambient music"}</span>
    </div>
  );
}

function Countdown() {
  const sectionRef = useRef(null);
  const [now, setNow] = useState(() => new Date());
  const weddingStart = new Date(2026, 11, 14, 0, 0, 0);
  const nextDay = new Date(2026, 11, 15, 0, 0, 0);
  const weddingDay = now >= weddingStart && now < nextDay;
  const completed = now >= nextDay;
  const remaining = Math.max(0, weddingStart.getTime() - now.getTime());
  const units = [
    { label: "Days", value: Math.floor(remaining / 86_400_000) },
    { label: "Hours", value: Math.floor((remaining / 3_600_000) % 24) },
    { label: "Minutes", value: Math.floor((remaining / 60_000) % 60) },
    { label: "Seconds", value: Math.floor((remaining / 1_000) % 60) },
  ];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo(
        ".calendar-date",
        { opacity: 0, rotationX: -85, transformPerspective: 900 },
        {
          opacity: 1,
          rotationX: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".calendar-card",
            start: "top 82%",
            once: true,
          },
        },
      );
    }, sectionRef);
    return () => context.revert();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="countdown-section" id="countdown" ref={sectionRef}>
      <div className="countdown-texture" />
      <div className="section-shell">
        <SectionHeading
          eyebrow="A DAY TO REMEMBER"
          title={completed ? "Memories to Treasure" : "Counting Down to Our Wedding"}
          subtitle="Monday, 14 December 2026"
          light
        />
        <Reveal className="calendar-card">
          <div className="calendar-top">
            <CalendarDays size={18} />
            <span>DECEMBER · 2026</span>
            <Sparkles size={16} />
          </div>
          <div className="calendar-date">14</div>
          <div className="calendar-day">MONDAY</div>
          <div className="calendar-caption">WEDDING CELEBRATION</div>
          <span className="calendar-ring" />
        </Reveal>
        <Reveal className="countdown-row">
          {completed ? (
            <div className="countdown-message">
              <Heart size={21} fill="currentColor" />
              <p>Our wedding celebration has passed. Thank you from the bottom of our hearts for your warm wishes!</p>
            </div>
          ) : weddingDay ? (
            <div className="countdown-message">
              <Sparkles size={21} />
              <p>Today is our wedding day!</p>
            </div>
          ) : (
            units.map((unit) => (
              <div className="countdown-unit" key={unit.label}>
                <strong>{String(unit.value).padStart(2, "0")}</strong>
                <span>{unit.label}</span>
              </div>
            ))
          )}
        </Reveal>
      </div>
    </section>
  );
}

function CoupleCard({ side, label, name, family, relation }) {
  return (
    <Reveal className={`couple-card couple-card-${side}`} delay={side === "groom" ? 0.13 : 0}>
      <div className="couple-card-top">
        <span className="card-sunburst">✺</span>
        <span className="couple-label">{label}</span>
        <span className="card-sunburst">✺</span>
      </div>
      <div className="couple-portrait" aria-hidden="true">
        <div className="portrait-halo" />
        <div className={`portrait-figure portrait-${side}`}>
          <span className="portrait-head" />
          <span className="portrait-body" />
          <span className="portrait-garland">✦ ✦ ✦</span>
        </div>
      </div>
      <h3>{name}</h3>
      <span className="couple-divider" />
      <p className="family-name">{family}</p>
      <p className="family-relation">{relation}</p>
      <span className="card-corner card-corner-one" />
      <span className="card-corner card-corner-two" />
    </Reveal>
  );
}

function EventTimeline() {
  const sectionRef = useRef(null);
  const events = [
    { title: "Mandap Pujan", date: "Sunday, 13 December 2026", icon: "❋", note: "A sacred beginning to the celebrations" },
    { title: "Wedding Ceremony", date: "Monday, 14 December 2026", icon: "✧", note: "Two hearts, two families, one beautiful celebration" },
    { title: "Haldi Ceremony", date: "At Our Residence", icon: "❋", note: "Join us for a joyful celebration in golden hues" },
  ];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo(
        ".timeline-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline",
            start: "top 70%",
            end: "bottom 75%",
            scrub: true,
          },
        },
      );
    }, sectionRef);
    return () => context.revert();
  }, []);

  return (
    <section className="events-section section-padding" id="events" ref={sectionRef}>
      <div className="section-shell">
        <SectionHeading eyebrow="THE CELEBRATIONS" title="Wedding Events" subtitle="We would be delighted to celebrate these special moments with you." />
        <div className="timeline">
          <span className="timeline-line" />
          {events.map((event, index) => (
            <Reveal className={`timeline-item${index % 2 ? " timeline-item-right" : ""}`} key={event.title} delay={index * 0.1}>
              <span className="timeline-node">{event.icon}</span>
              <article className="event-card">
                <span className="event-number">{`0${index + 1}`}</span>
                <span className="event-date"><CalendarDays size={14} />{event.date}</span>
                <h3>{event.title}</h3>
                <p>{event.note}</p>
                <span className="event-art" aria-hidden="true">{index === 0 ? "KALASH · ✿ · DIYA" : index === 1 ? "✦ WEDDING MANDAP ✦" : "✿ MARIGOLDS · TURMERIC ✿"}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HaldiSection() {
  return (
    <section className="haldi-section" id="haldi">
      <div className="haldi-flowers" aria-hidden="true">✿　❋　✿　❋　✿</div>
      <Reveal className="haldi-content">
        <span className="eyebrow">A GOLDEN CELEBRATION</span>
        <div className="haldi-bowl" aria-hidden="true"><span>HALDI</span></div>
        <h2>Haldi Ceremony</h2>
        <Ornament />
        <p>At Our Residence</p>
        <span className="haldi-note">An afternoon of joy, laughter, and golden moments</span>
      </Reveal>
      <span className="haldi-side-pattern" aria-hidden="true">✺</span>
    </section>
  );
}

function VenueSection() {
  return (
    <section className="venue-section section-padding" id="venue">
      <div className="section-shell">
        <SectionHeading eyebrow="WE LOOK FORWARD TO SEEING YOU" title="Wedding Venue" subtitle="Your presence will make this celebration even more special." />
        <Reveal className="venue-card">
          <div className="venue-illustration">
            <div className="venue-sky"><span>✦</span><span>✧</span><span>✦</span></div>
            <div className="venue-building">
              <span className="venue-roof" />
              <span className="venue-sign">MR Celebration</span>
              <span className="venue-arches"><i /><i /><i /></span>
              <span className="venue-steps" />
            </div>
            <div className="venue-lotus">✿</div>
          </div>
          <div className="venue-details">
            <span className="venue-pin"><MapPin size={19} /></span>
            <h3>MR Celebration</h3>
            <p>V-Point, Jam Nagar, Bharatwada,<br />Nagpur, Maharashtra – 440035</p>
            <div className="venue-actions">
              <a className="button button-maroon" href={MAP_SEARCH} target="_blank" rel="noreferrer">
                <MapPin size={16} /> View Venue on Google Maps
              </a>
              <a className="text-link" href={MAP_DIRECTIONS} target="_blank" rel="noreferrer">
                Get Directions <ArrowUp size={14} className="direction-arrow" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FamilyInvitation() {
  const inviteUrl = typeof window !== "undefined" ? window.location.href : "";
  const inviteMessage = `You are warmly invited! ❤️\n\nPlease join us with your family to celebrate the wedding of Namrata and Nikhil and bless the newlyweds.\n\nYour Presence Is Our Greatest Blessing!\n\n${inviteUrl}`;

  async function shareInvitation() {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Namrata ❤️ Nikhil — Wedding Celebration", text: inviteMessage, url: inviteUrl });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(inviteMessage)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="family-section" id="invitation">
      <div className="family-frame">
        <div className="family-bells" aria-hidden="true"><span>♢</span><span>♢</span><span>♢</span></div>
        <Reveal className="family-copy">
          <span className="eyebrow">WITH LOVE, YOU ARE INVITED</span>
          <MandapArt compact />
          <p className="invitation-by">INVITATION BY</p>
          <h2>The Tiple Family</h2>
          <Ornament />
          <p className="final-greeting">Your Presence Is Our Greatest Blessing!</p>
          <button className="button button-gold share-button" onClick={shareInvitation}>
            <Share2 size={16} /> Share Invitation on WhatsApp
          </button>
        </Reveal>
      </div>
      <footer className="site-footer">
        <span>Shree Ganeshaya Namah</span>
        <span>Namrata <Heart size={12} fill="currentColor" /> Nikhil</span>
      </footer>
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const navItems = [
    ["The Couple", "#couple"],
    ["Events", "#events"],
    ["Venue", "#venue"],
  ];

  useEffect(() => {
    function updateScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
      setShowTop(window.scrollY > 560);
    }
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="app-shell">
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Namrata and Nikhil">
          <span className="brand-monogram">N<span>♥</span>N</span>
          <span className="brand-caption">WEDDING</span>
        </a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${menuOpen ? " nav-open" : ""}`} aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#invitation" onClick={() => setMenuOpen(false)}>Invitation</a>
        </nav>
      </header>

      <main>
        <IntroScreen />

        <section className="couple-section section-padding" id="couple">
          <div className="section-shell">
            <SectionHeading eyebrow="TWO FAMILIES, ONE BEAUTIFUL UNION" title="Meet the Couple" subtitle="A beautiful new journey built on love, trust, and togetherness." />
            <div className="couple-grid">
              <CoupleCard
                side="bride"
                label="THE BRIDE"
                name="Namrata"
                family="Maltitai and Late Jagdishji Tiple"
                relation="Beloved daughter"
              />
              <div className="rings-between" aria-hidden="true"><span>♡</span><span>♡</span></div>
              <CoupleCard
                side="groom"
                label="THE GROOM"
                name="Nikhil"
                family="Minatai and Krishnaji Hatwar"
                relation="Beloved son"
              />
            </div>
          </div>
        </section>

        <Countdown />
        <EventTimeline />
        <HaldiSection />
        <VenueSection />

        <section className="blessing-strip">
          <Reveal><span>May your love grow forever</span><Heart size={15} fill="currentColor" /><span>Wishing you a lifetime of joy</span></Reveal>
        </section>
        <FamilyInvitation />
      </main>

      <MusicPlayer entered />
      <AnimatePresence>
        {showTop && (
          <motion.button
            className="back-to-top round-control"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
      <span className="pointer-glow" aria-hidden="true" />
      <span className="sr-only"><Clock3 /> Wedding invitation website</span>
    </div>
    </MotionConfig>
  );
}

export default App;
