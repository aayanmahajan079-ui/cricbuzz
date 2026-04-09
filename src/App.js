import React, { useEffect, useMemo, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";

/**
 * =========================================================
 * Sports Learning Hub (Single-file App.js with React Router)
 * - React Router DOM routing (no useState navigation)
 * - Cookies via document.cookie (no libraries)
 * - Regex validation for email + phone (NOT shown in UI)
 * - ESPN-style dark UI with gradients + glass cards + animations
 * =========================================================
 *
 * Install React Router:
 *   npm i react-router-dom
 * or
 *   yarn add react-router-dom
 */

/* =========================
   Cookies helpers (no libs)
   ========================= */
function setCookie(name, value, days = 30) {
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}

function getCookie(name) {
  const key = encodeURIComponent(name) + "=";
  const parts = document.cookie.split(";").map((c) => c.trim());
  const match = parts.find((c) => c.startsWith(key));
  return match ? decodeURIComponent(match.slice(key.length)) : "";
}

function deleteCookie(name) {
  document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

/* =========================
   Regex helpers (JS only)
   ========================= */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;

export default function App() {
  return (
    <BrowserRouter>
      <StyleTag />
      <AppShell />
    </BrowserRouter>
  );
}

/* =========================================================
   AppShell (Layout + routes)
========================================================= */
function AppShell() {
  // App fade-in on load
  const [appReady, setAppReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAppReady(true), 40);
    return () => clearTimeout(t);
  }, []);

  // Registered user loaded from cookies (shared across pages)
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    sport: "",
    experience: "",
  });

  // Read cookies on initial load
  useEffect(() => {
    refreshUserFromCookies(setUser);
  }, []);

  // Page transition animation when route changes
  const location = useLocation();

  return (
    <div className={`appRoot ${appReady ? "isReady" : ""}`}>
      <Navbar userName={user.fullName} />

      <main className="main">
        <div className="pageFade" key={location.pathname}>
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  user={user}
                  onPickSport={(sport) => {
                    // Navigate with route state (cleaner than globals)
                    // Home already has navigate inside, but we keep this for clarity.
                    window.__SLH_SELECTED_SPORT__ = sport;
                  }}
                />
              }
            />
            <Route path="/learn" element={<Learning />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route
              path="/register"
              element={
                <Register
                  onRegistered={(savedUser) => setUser(savedUser)}
                  onGoHome={() => {
                    // No state-based nav: Register uses router navigate internally too
                  }}
                />
              }
            />
            <Route path="/feedback" element={<Feedback />} />

            {/* Bonus: 404 route + redirect invalid paths */}
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </div>
      </main>

      <footer className="footer">
        <div className="container footerInner">
          <span className="muted">© {new Date().getFullYear()} Sports Learning Hub</span>
          <span className="muted">Cricket • Football • React Router • Cookies • Regex</span>
        </div>
      </footer>
    </div>
  );
}

function refreshUserFromCookies(setUser) {
  const loaded = {
    fullName: getCookie("slh_fullName"),
    email: getCookie("slh_email"),
    phone: getCookie("slh_phone"),
    age: getCookie("slh_age"),
    gender: getCookie("slh_gender"),
    sport: getCookie("slh_sport"),
    experience: getCookie("slh_experience"),
  };
  setUser(loaded);
}

/* =========================================================
   Navbar (NavLink routing + active highlight)
========================================================= */
function Navbar({ userName }) {
  const navLinkClass = ({ isActive }) => `navBtn ${isActive ? "isActive" : ""}`;

  return (
    <header className="nav">
      <div className="container navInner">
        <NavLink className="brand" to="/" aria-label="Sports Learning Hub Home">
          <span className="brandBadge">SLH</span>
          <span className="brandText">Sports Learning Hub</span>
        </NavLink>

        <nav className="navLinks" aria-label="Primary navigation">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/learn" className={navLinkClass}>
            Learn
          </NavLink>
          <NavLink to="/quiz" className={navLinkClass}>
            Quiz
          </NavLink>
          <NavLink to="/register" className={navLinkClass}>
            Register
          </NavLink>
          <NavLink to="/feedback" className={navLinkClass}>
            Feedback
          </NavLink>
        </nav>

        <div className="navRight">
          {userName ? (
            <div className="navWelcome">
              <span className="statusDot" />
              <span className="muted">Welcome back,</span>
              <strong className="navName">{userName}</strong>
            </div>
          ) : (
            <div className="navWelcome muted">Register to personalize</div>
          )}
        </div>
      </div>
    </header>
  );
}

/* =========================================================
   Home (enhanced sections + CTA navigation)
========================================================= */
function Home({ user }) {
  const navigate = useNavigate();

  const cricketImg =
    "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1600&q=80";
  const footballImg =
    "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1600&q=80";
  const highlightImg =
    "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1600&q=80";

  const hasUser = Boolean(user.fullName);

  return (
    <section className="container section">
      {/* HERO */}
      <div className="hero heroEnhanced">
        <div className="heroGlow heroGlowA" />
        <div className="heroGlow heroGlowB" />

        {/* Left */}
        <div className="heroLeft">
          <div className="pill">
            <span className="pillDot" />
            ESPN-style academy UI • Smooth animations • Modern learning
          </div>

          <h1 className="heroTitle">
            Master <span className="gradText shimmer">Cricket</span> &amp;{" "}
            <span className="gradText2 shimmer2">Football</span>{" "}
            <span className="heroSubLine">with an interactive learning hub</span>
          </h1>

          <p className="heroText">
            Learn rules, techniques, training tips, and equipment — then prove your knowledge in a mixed-sports quiz.
            Register once and your profile stays available using cookies.
          </p>

          <div className="heroActions">
            <button className="btnPrimary btnPulse" onClick={() => navigate("/learn")} type="button">
              Start Learning <span className="btnArrow">→</span>
            </button>
            <button className="btnGhost" onClick={() => navigate("/quiz")} type="button">
              Take Quiz
            </button>
            {!hasUser && (
              <button className="btnGhost" onClick={() => navigate("/register")} type="button">
                Register
              </button>
            )}
          </div>

          <div className="heroWelcomeCard liftSoft">
            {hasUser ? (
              <>
                <div className="welcomeStrong">Your Player Profile</div>
                <div className="profileGrid">
                  <div className="profileItem">
                    <span className="muted">Name</span>
                    <strong>{user.fullName}</strong>
                  </div>
                  <div className="profileItem">
                    <span className="muted">Sport</span>
                    <strong>{user.sport || "—"}</strong>
                  </div>
                  <div className="profileItem">
                    <span className="muted">Experience</span>
                    <strong>{user.experience || "—"}</strong>
                  </div>
                  <div className="profileItem">
                    <span className="muted">Age</span>
                    <strong>{user.age || "—"}</strong>
                  </div>
                </div>
                <div className="muted smallNote" style={{ marginTop: 8 }}>
                  Saved via cookies — refresh and it remains.
                </div>
              </>
            ) : (
              <>
                <div className="welcomeStrong">Welcome to Sports Learning Hub</div>
                <div className="muted">
                  Register to unlock a personalized Home profile and save your preferences in cookies.
                </div>
              </>
            )}
          </div>

          <div className="heroPillsRow">
            <span className="chip">🏏 Cricket track</span>
            <span className="chip">⚽ Football track</span>
            <span className="chip">✨ Glass cards</span>
            <span className="chip">🚀 Smooth transitions</span>
          </div>
        </div>

        {/* Right */}
        <div className="heroRight">
          <div className="heroGlassCard liftSoft">
            <div className="glassTopRow">
              <span className="miniTag">Academy Highlights</span>
              <span className="miniTag2">New content</span>
            </div>

            <div className="miniGrid">
              <div className="miniTile">
                <div className="miniEmoji">🎯</div>
                <div>
                  <div className="miniTitle">Skill-first learning</div>
                  <div className="miniSub muted">Clear steps you can practice today</div>
                </div>
              </div>
              <div className="miniTile">
                <div className="miniEmoji">🧠</div>
                <div>
                  <div className="miniTitle">Quiz feedback</div>
                  <div className="miniSub muted">Correct vs wrong highlighted in UI</div>
                </div>
              </div>
              <div className="miniTile">
                <div className="miniEmoji">🛡️</div>
                <div>
                  <div className="miniTitle">Clean validation</div>
                  <div className="miniSub muted">Regex checks happen silently in JS</div>
                </div>
              </div>
            </div>

            <div className="glassNote muted">
              Tip: Click a Popular Sports card below to jump into that learning track.
            </div>
          </div>

          <div className="heroHighlightCard lift">
            <div className="heroHighlightImgWrap">
              <img className="heroHighlightImg" src={highlightImg} alt="Sports training highlight" />
              <div className="heroHighlightOverlay" />
              <div className="heroHighlightText">
                <div className="heroHighlightTitle">Training Highlights</div>
                <div className="heroHighlightSub">Fast drills • Smart fundamentals • Better decisions</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="sectionBlock">
        <div className="sectionHeader">
          <h2 className="secTitle">Why Choose Us</h2>
          <div className="secUnderline" />
        </div>
        <p className="muted secDesc">
          Sports Learning Hub is designed like a modern sports academy landing page: clean UI, interactive learning,
          and simple tools students can understand and extend.
        </p>

        <div className="grid4">
          <FeatureCard
            icon="🏟️"
            title="Academy-style content"
            desc="Learn structured fundamentals: rules, techniques, drills, and equipment for both sports."
          />
          <FeatureCard
            icon="⚡"
            title="Interactive experience"
            desc="Smooth navigation, hover lift cards, and clear feedback after quiz submission."
          />
          <FeatureCard
            icon="🧾"
            title="Smart registration"
            desc="Profile fields validated in JavaScript and stored in cookies so it persists on refresh."
          />
          <FeatureCard
            icon="🎮"
            title="Practice with quizzes"
            desc="Mixed cricket + football questions with score, highlights, and correct answer hints."
          />
        </div>
      </div>

      {/* POPULAR SPORTS */}
      <div className="sectionBlock">
        <div className="sectionHeader">
          <h2 className="secTitle">Popular Sports</h2>
          <div className="secUnderline" />
        </div>
        <p className="muted secDesc">
          Start with Cricket or Football. Each sport includes learning sections, images, and polished cards with
          hover animations.
        </p>

        <div className="grid2">
          <PopularSportCard
            title="Cricket"
            subtitle="Bat & Ball"
            desc="Learn overs, scoring, dismissals, and beginner techniques like stance and target bowling."
            img={cricketImg}
            onClick={() => navigate("/learn", { state: { sport: "cricket" } })}
          />
          <PopularSportCard
            title="Football"
            subtitle="Global Game"
            desc="Master ball control, passing, simple tactics, and essential match rules like offside."
            img={footballImg}
            onClick={() => navigate("/learn", { state: { sport: "football" } })}
          />
        </div>
      </div>

      {/* TRAINING HIGHLIGHTS */}
      <div className="sectionBlock">
        <div className="sectionHeader">
          <h2 className="secTitle">Training Highlights</h2>
          <div className="secUnderline" />
        </div>
        <p className="muted secDesc">
          Short, repeatable training ideas that work for both sports. Use them in school practice, club sessions, or
          at home with basic equipment.
        </p>

        <div className="grid3">
          <HighlightCard
            icon="🔥"
            title="5-minute warmup"
            desc="Dynamic stretch + light movement to reduce injury risk and improve performance."
          />
          <HighlightCard
            icon="🎯"
            title="Accuracy drills"
            desc="Cricket target bowling and football passing-to-target improve consistency fast."
          />
          <HighlightCard
            icon="🧠"
            title="Decision making"
            desc="Small-sided games and quick scenarios build better choices under pressure."
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <article className="featureCard lift">
      <div className="featureIcon">{icon}</div>
      <div className="featureTitle">{title}</div>
      <div className="muted">{desc}</div>
    </article>
  );
}

function PopularSportCard({ title, subtitle, desc, img, onClick }) {
  return (
    <article className="popularCard lift" onClick={onClick} role="button" tabIndex={0}>
      <div className="popularImgWrap">
        <img className="popularImg" src={img} alt={`${title} from Unsplash`} />
        <div className="popularOverlay" />
        <div className="popularText">
          <div className="popularTitle">{title}</div>
          <div className="popularSub">{subtitle}</div>
        </div>
      </div>
      <div className="popularBody">
        <div className="muted">{desc}</div>
        <div className="popularCtaRow">
          <span className="metaPill">Explore {title}</span>
          <span className="muted">Click to open</span>
        </div>
      </div>
    </article>
  );
}

function HighlightCard({ icon, title, desc }) {
  return (
    <article className="card lift">
      <div className="cardTop">
        <div className="cardIcon">{icon}</div>
        <div>
          <div className="cardTitle">{title}</div>
          <div className="cardSub muted">{desc}</div>
        </div>
      </div>
      <div className="muted">Tip: Do this consistently 3–4 times per week to see noticeable improvement.</div>
    </article>
  );
}

/* =========================================================
   Learning (reads selected sport from router state)
========================================================= */
function Learning() {
  const location = useLocation();
  const [sport, setSport] = useState("cricket");

  useEffect(() => {
    const fromState = location.state?.sport;
    const fromWindow = window.__SLH_SELECTED_SPORT__;
    const next = fromState || fromWindow;

    if (next === "cricket" || next === "football") setSport(next);
    window.__SLH_SELECTED_SPORT__ = null;
  }, [location.state]);

  const data = useMemo(() => {
    const cricket = {
      title: "Cricket Learning Track",
      image:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1400&q=80",
      sections: [
        {
          icon: "📜",
          heading: "Rules",
          desc: "Understand how overs, runs, wickets, and formats work.",
          points: [
            "11 players per team",
            "Runs scored by running or boundaries (4/6)",
            "Common outs: bowled, caught, LBW, run-out, stumped",
            "Formats: Test, ODI, T20",
          ],
        },
        {
          icon: "🎯",
          heading: "Techniques",
          desc: "Build strong fundamentals first: balance, timing, and control.",
          points: [
            "Batting: still head, balanced stance, straight bat",
            "Bowling: consistent run-up, strong front leg, follow-through",
            "Fielding: low stance, soft hands, quick release",
            "Calling: yes/no/wait for safe running",
          ],
        },
        {
          icon: "🔥",
          heading: "Training Tips",
          desc: "Simple drills that improve quickly with repetition.",
          points: [
            "Shadow batting for footwork and balance",
            "Target bowling at cones for accuracy",
            "Close catching with tennis ball for reflexes",
            "Intervals + agility ladder for fitness",
          ],
        },
        {
          icon: "🧰",
          heading: "Equipment",
          desc: "Safety and correct gear helps confidence and performance.",
          points: [
            "Bat, ball, stumps",
            "Helmet, pads, gloves, guard",
            "Cricket shoes (studs/spikes)",
            "Optional: cones, catching board",
          ],
        },
      ],
    };

    const football = {
      title: "Football Learning Track",
      image:
        "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1400&q=80",
      sections: [
        {
          icon: "📜",
          heading: "Rules",
          desc: "Know the basics: time, fouls, offsides, and restarts.",
          points: [
            "11 vs 11 (standard match)",
            "90 minutes (2 halves) + stoppage time",
            "Hands not allowed (except goalkeeper in box)",
            "Offside prevents attackers waiting behind defenders",
          ],
        },
        {
          icon: "🎯",
          heading: "Techniques",
          desc: "Master close control, passing, and shooting basics.",
          points: [
            "Dribbling: small touches, head up",
            "Passing: inside foot, firm plant foot",
            "Shooting: laces for power, inside for placement",
            "Defending: side-on stance, time tackles safely",
          ],
        },
        {
          icon: "🔥",
          heading: "Training Tips",
          desc: "Fast progress comes from short drills done often.",
          points: [
            "Cone slalom dribbling (both feet)",
            "Wall passing for first touch",
            "Small-sided games (3v3/4v4) for decisions",
            "Core strength + mobility to reduce injuries",
          ],
        },
        {
          icon: "🧰",
          heading: "Equipment",
          desc: "Safety first: boots + shin guards are essential.",
          points: [
            "Ball, cones, goals",
            "Boots (firm ground / turf) and shin guards",
            "Training bibs for teams",
            "Optional: speed ladder, resistance bands",
          ],
        },
      ],
    };

    return sport === "cricket" ? cricket : football;
  }, [sport]);

  return (
    <section className="container section">
      <div className="headerRow">
        <div>
          <h2 className="h2">Learning</h2>
          <p className="muted">Rules, techniques, tips, and equipment — plus Unsplash images and hover animations.</p>
        </div>

        <div className="seg">
          <button
            className={`segBtn ${sport === "cricket" ? "isActive" : ""}`}
            onClick={() => setSport("cricket")}
            type="button"
          >
            🏏 Cricket
          </button>
          <button
            className={`segBtn ${sport === "football" ? "isActive" : ""}`}
            onClick={() => setSport("football")}
            type="button"
          >
            ⚽ Football
          </button>
        </div>
      </div>

      <div className="learnHero lift" style={{ marginTop: 16 }}>
        <div className="learnHeroText">
          <div className="learnTitle">{data.title}</div>
          <div className="muted">
            Each section below is written for beginners and designed to match a professional sports website layout.
          </div>
        </div>
        <div className="learnHeroImgWrap">
          <img className="learnHeroImg" src={data.image} alt={`${sport} training`} />
        </div>
      </div>

      <div className="grid2" style={{ marginTop: 16 }}>
        {data.sections.map((s) => (
          <article key={s.heading} className="card lift">
            <div className="cardTop">
              <div className="cardIcon">{s.icon}</div>
              <div>
                <div className="cardTitle">{s.heading}</div>
                <div className="cardSub muted">{s.desc}</div>
              </div>
            </div>

            <ul className="list">
              {s.points.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   Register (cookies + regex validation preserved)
========================================================= */
function Register({ onRegistered }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    sport: "",
    experience: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate() {
    const next = {};

    if (!form.fullName.trim()) next.fullName = "Full Name is required.";
    if (!EMAIL_REGEX.test(form.email.trim())) next.email = "Invalid email format.";
    if (!PHONE_REGEX.test(form.phone.trim())) next.phone = "Phone must be exactly 10 digits.";
    if (!form.age) next.age = "Age is required.";
    else {
      const ageNum = Number(form.age);
      if (Number.isNaN(ageNum) || ageNum < 5 || ageNum > 80) next.age = "Age must be between 5 and 80.";
    }
    if (!form.gender) next.gender = "Please select gender.";
    if (!form.sport) next.sport = "Please select a sport.";
    if (!form.experience) next.experience = "Please select experience level.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function saveToCookies(data) {
    setCookie("slh_fullName", data.fullName, 30);
    setCookie("slh_email", data.email, 30);
    setCookie("slh_phone", data.phone, 30);
    setCookie("slh_age", String(data.age), 30);
    setCookie("slh_gender", data.gender, 30);
    setCookie("slh_sport", data.sport, 30);
    setCookie("slh_experience", data.experience, 30);
  }

  function onSubmit(e) {
    e.preventDefault();
    setSuccess("");

    if (!validate()) return;

    const cleaned = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      age: String(form.age).trim(),
      gender: form.gender,
      sport: form.sport,
      experience: form.experience,
    };

    saveToCookies(cleaned);
    onRegistered(cleaned);

    setSuccess("Registration successful! Your profile was saved in cookies and will appear on Home.");

    setForm({
      fullName: "",
      email: "",
      phone: "",
      age: "",
      gender: "",
      sport: "",
      experience: "",
    });
    setErrors({});
  }

  function clearCookies() {
    [
      "slh_fullName",
      "slh_email",
      "slh_phone",
      "slh_age",
      "slh_gender",
      "slh_sport",
      "slh_experience",
    ].forEach(deleteCookie);

    onRegistered({
      fullName: "",
      email: "",
      phone: "",
      age: "",
      gender: "",
      sport: "",
      experience: "",
    });

    setSuccess("Cookies cleared. Register again to save a new profile.");
  }

  return (
    <section className="container section">
      <div className="headerRow">
        <div>
          <h2 className="h2">Register</h2>
          <p className="muted">
            Email and phone are validated using regex in JavaScript (patterns are not shown in the UI).
          </p>
        </div>
        <button className="btnGhost" onClick={() => navigate("/")} type="button">
          Back to Home
        </button>
      </div>

      <div className="formWrap">
        <form className="card formCard lift" onSubmit={onSubmit} noValidate>
          <div className="formRow">
            <Field
              label="Full Name"
              value={form.fullName}
              onChange={(v) => updateField("fullName", v)}
              placeholder="Enter your full name"
              error={errors.fullName}
            />
            <Field
              label="Email"
              value={form.email}
              onChange={(v) => updateField("email", v)}
              placeholder="you@example.com"
              error={errors.email}
            />
          </div>

          <div className="formRow">
            <Field
              label="Phone Number"
              value={form.phone}
              onChange={(v) => updateField("phone", v)}
              placeholder="10 digits only (e.g., 9876543210)"
              error={errors.phone}
            />
            <Field
              label="Age"
              value={form.age}
              onChange={(v) => updateField("age", v)}
              placeholder="e.g., 16"
              error={errors.age}
            />
          </div>

          <div className="formRow">
            <SelectField
              label="Gender"
              value={form.gender}
              onChange={(v) => updateField("gender", v)}
              error={errors.gender}
              options={[
                { value: "", label: "Select" },
                { value: "Male", label: "Male" },
                { value: "Female", label: "Female" },
                { value: "Other", label: "Other" },
                { value: "Prefer not to say", label: "Prefer not to say" },
              ]}
            />

            <SelectField
              label="Select Sport"
              value={form.sport}
              onChange={(v) => updateField("sport", v)}
              error={errors.sport}
              options={[
                { value: "", label: "Select" },
                { value: "Cricket", label: "Cricket" },
                { value: "Football", label: "Football" },
              ]}
            />
          </div>

          <div className="formRow">
            <SelectField
              label="Experience Level"
              value={form.experience}
              onChange={(v) => updateField("experience", v)}
              error={errors.experience}
              options={[
                { value: "", label: "Select" },
                { value: "Beginner", label: "Beginner" },
                { value: "Intermediate", label: "Intermediate" },
                { value: "Advanced", label: "Advanced" },
              ]}
            />

            <div className="field">
              <label className="label">What happens on submit?</label>
              <div className="infoBox">
                <div className="muted">- Inputs are validated (email + phone) in JavaScript.</div>
                <div className="muted">- Your profile is stored in cookies so it persists after refresh.</div>
                <div className="muted">- Home page updates to show your saved player profile.</div>
              </div>
            </div>
          </div>

          <div className="formActions">
            <button className="btnPrimary" type="submit">
              Submit Registration <span className="btnArrow">→</span>
            </button>

            <button className="btnGhost" type="button" onClick={clearCookies}>
              Clear Cookies
            </button>
          </div>

          {success && <div className="successBox">{success}</div>}
        </form>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, placeholder, error }) {
  return (
    <div className="field">
      <label className="label">{label}</label>
      <input
        className={`input ${error ? "inputErr" : ""}`}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <div className="err">{error}</div>}
    </div>
  );
}

function SelectField({ label, value, onChange, error, options }) {
  return (
    <div className="field">
      <label className="label">{label}</label>
      <select
        className={`input ${error ? "inputErr" : ""}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o.label} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error && <div className="err">{error}</div>}
    </div>
  );
}

/* =========================================================
   Quiz (preserved logic)
========================================================= */
function Quiz() {
  const questions = useMemo(
    () => [
      { id: "q1", sport: "Cricket", q: "How many legal deliveries are in one over?", options: ["4", "5", "6", "10"], answer: "6" },
      { id: "q2", sport: "Cricket", q: "LBW stands for:", options: ["Leg before wicket", "Long boundary wide", "Low bounce wicket", "Leg behind wicket"], answer: "Leg before wicket" },
      { id: "q3", sport: "Cricket", q: "A boundary after bouncing to the rope is:", options: ["2 runs", "3 runs", "4 runs", "6 runs"], answer: "4 runs" },
      { id: "q4", sport: "Football", q: "A standard football match lasts:", options: ["60 minutes", "75 minutes", "90 minutes", "120 minutes"], answer: "90 minutes" },
      { id: "q5", sport: "Football", q: "Who can use hands in the penalty box?", options: ["Striker", "Winger", "Goalkeeper", "Defender"], answer: "Goalkeeper" },
      { id: "q6", sport: "Football", q: "Offside mainly prevents:", options: ["More goals", "Goal-hanging", "Throw-ins", "Corner kicks"], answer: "Goal-hanging" },
      { id: "q7", sport: "Cricket", q: "Which is a valid cricket dismissal?", options: ["Offside", "Corner", "Caught", "Kick-off"], answer: "Caught" },
      { id: "q8", sport: "Football", q: "A serious foul in the penalty box results in:", options: ["Throw-in", "Goal kick", "Penalty kick", "Drop ball"], answer: "Penalty kick" },
      { id: "q9", sport: "Cricket", q: "In T20 cricket, each team has:", options: ["10 overs", "20 overs", "50 overs", "Unlimited overs"], answer: "20 overs" },
      { id: "q10", sport: "Football", q: "A goal is scored when:", options: ["Ball touches the net", "Ball fully crosses the goal line", "Ball hits the post", "Ball crosses half line"], answer: "Ball fully crosses the goal line" },
    ],
    []
  );

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    let s = 0;
    for (const q of questions) {
      if (answers[q.id] && answers[q.id] === q.answer) s++;
    }
    return s;
  }, [answers, questions]);

  function submitQuiz(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  function resetQuiz() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <section className="container section">
      <div className="headerRow">
        <div>
          <h2 className="h2">Quiz</h2>
          <p className="muted">Submit to see score and answer highlights. Correct = green, incorrect = red.</p>
        </div>

        <div className="scorePill">
          Score: <strong>{submitted ? score : 0}</strong> / {questions.length}
        </div>
      </div>

      <form onSubmit={submitQuiz} className="quizWrap" style={{ marginTop: 16 }}>
        <div className="grid2">
          {questions.map((q, idx) => {
            const chosen = answers[q.id];
            const isCorrect = submitted && chosen === q.answer;
            const isWrong = submitted && chosen && chosen !== q.answer;

            return (
              <article key={q.id} className="card lift">
                <div className="quizTop">
                  <div className="quizIndex">{idx + 1}</div>
                  <div>
                    <div className="cardTitle">
                      <span className="quizSportTag">{q.sport}</span> {q.q}
                    </div>
                    {submitted && (
                      <div className="muted" style={{ marginTop: 4 }}>
                        {isCorrect && <span className="okText">Correct</span>}
                        {isWrong && (
                          <span className="badText">
                            Incorrect • Correct answer: <strong>{q.answer}</strong>
                          </span>
                        )}
                        {!chosen && <span className="warnText">No answer selected</span>}
                      </div>
                    )}
                  </div>
                </div>

                <div className="options">
                  {q.options.map((opt) => {
                    const isOptCorrect = submitted && opt === q.answer;
                    const isOptWrong = submitted && chosen === opt && opt !== q.answer;

                    return (
                      <label
                        key={opt}
                        className={`opt ${isOptCorrect ? "optCorrect" : isOptWrong ? "optWrong" : ""}`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          value={opt}
                          checked={chosen === opt}
                          onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                          disabled={submitted}
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        <div className="quizActions">
          {!submitted ? (
            <button className="btnPrimary" type="submit">
              Submit Quiz <span className="btnArrow">→</span>
            </button>
          ) : (
            <>
              <div className="resultBox">
                <strong>Your score: {score}/{questions.length}</strong>
                <div className="muted">
                  {score >= 8
                    ? "Excellent! You have strong fundamentals."
                    : score >= 5
                    ? "Good job! Review the wrong answers and try again."
                    : "Keep learning! Revisit Learning and retake the quiz."}
                </div>
              </div>

              <button className="btnGhost" type="button" onClick={resetQuiz}>
                Retake Quiz
              </button>
            </>
          )}
        </div>
      </form>
    </section>
  );
}

/* =========================================================
   Feedback (preserved)
========================================================= */
function Feedback() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    rating: 0,
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!EMAIL_REGEX.test(form.email.trim())) next.email = "Valid email is required.";
    if (!form.message.trim()) next.message = "Feedback message cannot be empty.";
    if (form.rating < 1 || form.rating > 5) next.rating = "Please select a rating (1–5).";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e) {
    e.preventDefault();
    setSuccess("");
    if (!validate()) return;

    setSuccess("Thank you! Your feedback has been submitted.");
    setForm({ name: "", email: "", rating: 0, message: "" });
    setErrors({});
  }

  return (
    <section className="container section">
      <div className="headerRow">
        <div>
          <h2 className="h2">Feedback</h2>
          <p className="muted">Star rating UI with hover animations and validation.</p>
        </div>
      </div>

      <div className="formWrap" style={{ marginTop: 16 }}>
        <form className="card formCard lift" onSubmit={onSubmit} noValidate>
          <div className="formRow">
            <Field
              label="Name"
              value={form.name}
              onChange={(v) => updateField("name", v)}
              placeholder="Your name"
              error={errors.name}
            />
            <Field
              label="Email"
              value={form.email}
              onChange={(v) => updateField("email", v)}
              placeholder="you@example.com"
              error={errors.email}
            />
          </div>

          <div className="formRow">
            <div className="field">
              <label className="label">Rating</label>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`starBtn ${form.rating >= n ? "on" : ""}`}
                    onClick={() => updateField("rating", n)}
                    title={`${n} star`}
                  >
                    ★
                  </button>
                ))}
              </div>
              {errors.rating && <div className="err">{errors.rating}</div>}
            </div>

            <div className="field">
              <label className="label">Feedback</label>
              <textarea
                className={`input textarea ${errors.message ? "inputErr" : ""}`}
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Write your feedback..."
              />
              {errors.message && <div className="err">{errors.message}</div>}
            </div>
          </div>

          <div className="formActions">
            <button className="btnPrimary" type="submit">
              Submit Feedback <span className="btnArrow">→</span>
            </button>
          </div>

          {success && <div className="successBox">{success}</div>}
        </form>
      </div>
    </section>
  );
}

/* =========================================================
   Not Found (404) + auto-redirect to Home
========================================================= */
function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    // Bonus: redirect invalid route to Home after a short delay
    const t = setTimeout(() => navigate("/", { replace: true }), 3500);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <section className="container section">
      <div className="card lift" style={{ maxWidth: 860 }}>
        <h2 className="h2" style={{ marginBottom: 6 }}>
          404 — Page Not Found
        </h2>
        <p className="muted" style={{ marginBottom: 12 }}>
          The page you requested doesn’t exist. You’ll be redirected to Home in a few seconds.
        </p>

        <div className="formActions">
          <button className="btnPrimary" onClick={() => navigate("/")} type="button">
            Go to Home <span className="btnArrow">→</span>
          </button>
          <button className="btnGhost" onClick={() => navigate("/learn")} type="button">
            Explore Learning
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   Internal CSS (kept inside App.js)
========================================================= */
function StyleTag() {
  return (
    <style>{`
      :root{
        --bg0:#030712;
        --bg1:#07132b;
        --txt:#f8fafc;
        --muted:#9ca3af;
        --green:#22c55e;
        --blue:#38bdf8;
        --orange:#f97316;
        --shadow: 0 18px 45px rgba(0,0,0,.55);
        --shadow2: 0 12px 30px rgba(0,0,0,.45);
        --r16: 16px;
        --r20: 20px;
        --r24: 24px;
      }

      *{ box-sizing:border-box; }
      html,body{ height:100%; }
      body{
        margin:0;
        font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
        color: var(--txt);
        background:
          radial-gradient(1200px 600px at 10% 0%, rgba(56,189,248,.22), transparent 60%),
          radial-gradient(900px 500px at 90% 10%, rgba(34,197,94,.18), transparent 55%),
          radial-gradient(900px 600px at 50% 90%, rgba(249,115,22,.10), transparent 60%),
          linear-gradient(180deg, var(--bg1), var(--bg0) 55%, #000 100%);
      }

      /* App fade-in */
      .appRoot{
        min-height:100vh;
        display:flex;
        flex-direction:column;
        opacity: 0;
        transform: translateY(10px);
        transition: opacity .6s ease, transform .6s ease;
      }
      .appRoot.isReady{
        opacity: 1;
        transform: translateY(0);
      }

      .main{ padding-top: 78px; flex:1; }

      .container{
        width:min(1200px, 92vw);
        margin: 0 auto;
      }
      .muted{ color: var(--muted); }
      .h2{ margin:0; font-size: 1.75rem; letter-spacing: .01em; }
      .section{ padding: 34px 0 44px; }

      /* page fade for each route change */
      .pageFade{
        animation: pageFade .55s ease both;
      }
      @keyframes pageFade{
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      /* NAV */
      .nav{
        position:fixed; inset:0 0 auto 0;
        z-index: 50;
        backdrop-filter: blur(16px);
        background: linear-gradient(to bottom, rgba(2,6,23,.92), rgba(2,6,23,.62), transparent);
        border-bottom: 1px solid rgba(148,163,184,.18);
      }
      .navInner{
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap: 16px;
        padding: 12px 0;
      }

      .brand{
        display:flex;
        align-items:center;
        gap: 10px;
        border: none;
        background: transparent;
        color: var(--txt);
        cursor:pointer;
        text-decoration: none;
      }
      .brandBadge{
        width: 38px; height: 38px;
        border-radius: 999px;
        display:flex; align-items:center; justify-content:center;
        font-weight: 900;
        letter-spacing: .08em;
        font-size: .75rem;
        background: radial-gradient(circle at 30% 10%, var(--green), #0f766e 42%, var(--blue) 100%);
        box-shadow: 0 14px 35px rgba(34,197,94,.30);
        border: 1px solid rgba(255,255,255,.10);
      }
      .brandText{
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: .12em;
        font-size: .82rem;
      }

      .navLinks{
        display:flex;
        gap: 10px;
        align-items:center;
        flex-wrap: wrap;
        justify-content: center;
      }

      .navBtn{
        border: 1px solid rgba(148,163,184,.22);
        background: rgba(2,6,23,.35);
        color: var(--muted);
        padding: 8px 12px;
        border-radius: 999px;
        cursor:pointer;
        transition: transform .2s ease, background .2s ease, border-color .2s ease, color .2s ease;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .navBtn:hover{
        transform: translateY(-1px) scale(1.02);
        color: var(--txt);
        border-color: rgba(251,191,36,.45);
        background: rgba(15,23,42,.55);
      }
      .navBtn.isActive{
        color: #06131f;
        font-weight: 900;
        border-color: rgba(34,197,94,.55);
        background: linear-gradient(135deg, rgba(34,197,94,.95), rgba(56,189,248,.75));
      }

      .navRight{
        display:flex;
        align-items:center;
        justify-content:flex-end;
        min-width: 230px;
      }
      .navWelcome{
        display:flex;
        align-items:center;
        gap: 8px;
        font-size: .85rem;
        padding: 8px 12px;
        border-radius: 999px;
        border: 1px solid rgba(148,163,184,.22);
        background: rgba(15,23,42,.40);
      }
      .statusDot{
        width: 8px; height: 8px;
        border-radius: 999px;
        background: #facc15;
        box-shadow: 0 0 14px rgba(250,204,21,.75);
      }
      .navName{ color: var(--txt); }

      /* HERO */
      .hero{
        display:grid;
        grid-template-columns: 1.1fr .9fr;
        gap: 22px;
        align-items: start;
        position: relative;
      }
      @media (max-width: 980px){
        .hero{ grid-template-columns: 1fr; }
        .navRight{ display:none; }
        .main{ padding-top: 70px; }
      }

      .heroEnhanced{
        border-radius: var(--r24);
        padding: 18px 16px;
        border: 1px solid rgba(148,163,184,.18);
        background:
          radial-gradient(700px 320px at 15% 0%, rgba(56,189,248,.18), transparent 60%),
          radial-gradient(600px 320px at 85% 20%, rgba(34,197,94,.14), transparent 58%),
          rgba(2,6,23,.25);
        backdrop-filter: blur(14px);
        box-shadow: var(--shadow2);
        overflow: hidden;
      }

      /* subtle floating / glowing hero blobs */
      .heroGlow{
        position:absolute;
        width: 520px;
        height: 520px;
        border-radius: 999px;
        filter: blur(40px);
        opacity: .26;
        pointer-events: none;
        animation: floatGlow 6.5s ease-in-out infinite;
      }
      .heroGlowA{
        left: -180px;
        top: -200px;
        background: radial-gradient(circle, rgba(56,189,248,.9), transparent 60%);
      }
      .heroGlowB{
        right: -220px;
        bottom: -240px;
        background: radial-gradient(circle, rgba(34,197,94,.85), transparent 60%);
        animation-delay: .7s;
      }
      @keyframes floatGlow{
        0%, 100% { transform: translateY(0) translateX(0) scale(1); }
        50% { transform: translateY(16px) translateX(10px) scale(1.03); }
      }

      .heroLeft{ padding: 10px 2px; position: relative; z-index: 1; }
      .heroRight{ display:flex; flex-direction:column; gap: 12px; position: relative; z-index: 1; }

      .pill{
        display:inline-flex;
        align-items:center;
        gap: 10px;
        padding: 6px 12px;
        border-radius: 999px;
        background: rgba(15,23,42,.55);
        border: 1px solid rgba(34,197,94,.25);
        color: #bbf7d0;
        font-size: .78rem;
        margin-bottom: 12px;
      }
      .pillDot{
        width: 10px; height: 10px;
        border-radius: 999px;
        background: var(--green);
        box-shadow: 0 0 18px rgba(34,197,94,.8);
      }

      .heroTitle{
        font-size: clamp(2.0rem, 3.6vw, 3.2rem);
        line-height: 1.06;
        margin: 0 0 12px;
        letter-spacing: .01em;
      }
      .heroSubLine{
        display: inline-block;
        margin-left: 4px;
        color: rgba(226,232,240,.9);
      }
      .gradText{
        background: linear-gradient(90deg, var(--green), var(--blue));
        -webkit-background-clip: text;
        color: transparent;
      }
      .gradText2{
        background: linear-gradient(90deg, var(--blue), var(--orange));
        -webkit-background-clip: text;
        color: transparent;
      }
      /* subtle animated highlight */
      .shimmer, .shimmer2{
        position: relative;
      }
      .shimmer::after, .shimmer2::after{
        content:"";
        position:absolute;
        inset:-2px -6px;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,.18), transparent);
        transform: translateX(-120%);
        animation: shimmerMove 3.2s ease-in-out infinite;
        pointer-events:none;
      }
      .shimmer2::after{ animation-delay: .6s; }
      @keyframes shimmerMove{
        0%{ transform: translateX(-120%); opacity: 0; }
        20%{ opacity: .6; }
        60%{ opacity: .15; }
        100%{ transform: translateX(120%); opacity: 0; }
      }

      .heroText{
        margin: 0 0 14px;
        max-width: 62ch;
        color: rgba(226,232,240,.78);
      }

      .heroActions{
        display:flex;
        gap: 12px;
        margin-top: 14px;
        flex-wrap: wrap;
      }

      .btnPrimary, .btnGhost{
        border-radius: 999px;
        padding: 10px 16px;
        font-weight: 900;
        cursor: pointer;
        transition: transform .2s ease, box-shadow .2s ease, background .2s ease, border-color .2s ease, filter .2s ease;
        display:inline-flex;
        align-items:center;
        gap: 10px;
      }
      .btnPrimary{
        border: 1px solid rgba(34,197,94,.35);
        background: linear-gradient(135deg, rgba(34,197,94,.95), rgba(6,182,212,.75));
        color: #02111b;
        box-shadow: 0 18px 45px rgba(34,197,94,.20);
      }
      .btnPrimary:hover{
        transform: translateY(-2px) scale(1.03);
        box-shadow: 0 22px 55px rgba(34,197,94,.28);
        filter: saturate(1.05);
      }
      .btnGhost{
        border: 1px solid rgba(148,163,184,.32);
        background: rgba(2,6,23,.25);
        color: var(--txt);
      }
      .btnGhost:hover{
        transform: translateY(-2px) scale(1.03);
        border-color: rgba(56,189,248,.45);
        background: rgba(15,23,42,.55);
        box-shadow: 0 18px 45px rgba(0,0,0,.35);
      }
      .btnArrow{ font-size: 1.1rem; }

      /* subtle pulse on primary CTA */
      .btnPulse{ position: relative; }
      .btnPulse::after{
        content:"";
        position:absolute;
        inset: -10px;
        border-radius: 999px;
        border: 1px solid rgba(34,197,94,.28);
        opacity: 0;
        animation: pulseRing 2.6s ease-out infinite;
        pointer-events:none;
      }
      @keyframes pulseRing{
        0%{ transform: scale(.92); opacity: 0; }
        35%{ opacity: .45; }
        100%{ transform: scale(1.12); opacity: 0; }
      }

      .heroWelcomeCard{
        margin-top: 14px;
        padding: 12px 14px;
        border-radius: var(--r16);
        background: rgba(15,23,42,.55);
        border: 1px solid rgba(148,163,184,.25);
        backdrop-filter: blur(14px);
        box-shadow: var(--shadow2);
      }
      .welcomeStrong{ font-weight: 900; margin-bottom: 8px; }

      .profileGrid{
        display:grid;
        grid-template-columns: repeat(2, minmax(0,1fr));
        gap: 10px;
      }
      @media (max-width: 560px){
        .profileGrid{ grid-template-columns: 1fr; }
      }
      .profileItem{
        padding: 10px 10px;
        border-radius: 14px;
        border: 1px solid rgba(148,163,184,.18);
        background: rgba(2,6,23,.18);
        display:flex;
        flex-direction:column;
        gap: 3px;
      }

      .heroPillsRow{
        display:flex;
        gap: 10px;
        flex-wrap: wrap;
        margin-top: 14px;
      }
      .chip{
        font-size: .78rem;
        color: rgba(226,232,240,.85);
        border: 1px solid rgba(148,163,184,.22);
        background: rgba(15,23,42,.35);
        padding: 6px 10px;
        border-radius: 999px;
        backdrop-filter: blur(10px);
      }

      .heroGlassCard{
        border-radius: var(--r24);
        border: 1px solid rgba(148,163,184,.25);
        background: radial-gradient(circle at top left, rgba(34,197,94,.20), rgba(15,23,42,.55));
        backdrop-filter: blur(18px);
        box-shadow: var(--shadow2);
        padding: 14px;
      }
      .glassTopRow{
        display:flex;
        justify-content:space-between;
        align-items:center;
        gap: 10px;
        margin-bottom: 10px;
      }
      .miniTag, .miniTag2{
        font-size: .72rem;
        padding: 5px 10px;
        border-radius: 999px;
        border: 1px solid rgba(148,163,184,.28);
        background: rgba(2,6,23,.22);
        color: rgba(226,232,240,.88);
      }
      .miniTag2{
        border-color: rgba(34,197,94,.32);
        color: #bbf7d0;
      }

      .miniGrid{ display:grid; gap: 10px; }
      .miniTile{
        display:flex;
        gap: 10px;
        align-items:center;
        padding: 10px 10px;
        border-radius: var(--r16);
        border: 1px solid rgba(148,163,184,.22);
        background: rgba(2,6,23,.18);
        transition: transform .2s ease, border-color .2s ease;
      }
      .miniTile:hover{
        transform: translateY(-2px);
        border-color: rgba(251,191,36,.35);
      }
      .miniEmoji{
        width: 38px; height: 38px;
        border-radius: 14px;
        display:flex; align-items:center; justify-content:center;
        background: rgba(15,23,42,.55);
        border: 1px solid rgba(148,163,184,.22);
        font-size: 1.2rem;
      }
      .miniTitle{ font-weight: 900; }
      .glassNote{ margin-top: 10px; font-size: .82rem; }

      /* Hero highlight card */
      .heroHighlightCard{
        border-radius: var(--r24);
        border: 1px solid rgba(148,163,184,.25);
        background: rgba(15,23,42,.52);
        backdrop-filter: blur(16px);
        box-shadow: var(--shadow2);
        padding: 12px;
      }
      .heroHighlightImgWrap{
        border-radius: 18px;
        overflow:hidden;
        position: relative;
        border: 1px solid rgba(148,163,184,.18);
      }
      .heroHighlightImg{
        width: 100%;
        height: 210px;
        object-fit: cover;
        transform: scale(1.03);
        transition: transform .35s ease;
        display:block;
      }
      .heroHighlightCard:hover .heroHighlightImg{ transform: scale(1.08); }
      .heroHighlightOverlay{
        position:absolute;
        inset:0;
        background: linear-gradient(180deg, rgba(2,6,23,.05), rgba(2,6,23,.72));
        pointer-events:none;
      }
      .heroHighlightText{
        position:absolute;
        left: 12px;
        bottom: 12px;
      }
      .heroHighlightTitle{
        font-weight: 950;
        font-size: 1.1rem;
      }
      .heroHighlightSub{
        color: rgba(226,232,240,.82);
        font-size: .9rem;
      }

      /* section blocks */
      .sectionBlock{
        margin-top: 28px;
        padding-top: 6px;
      }
      .sectionHeader{
        display:flex;
        align-items:flex-end;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
      }
      .secTitle{
        margin: 0;
        font-size: 1.55rem;
        font-weight: 950;
        letter-spacing: .01em;
        background: linear-gradient(90deg, rgba(56,189,248,.95), rgba(34,197,94,.95));
        -webkit-background-clip: text;
        color: transparent;
      }
      .secUnderline{
        width: 120px;
        height: 3px;
        border-radius: 999px;
        background: linear-gradient(90deg, rgba(56,189,248,.9), rgba(34,197,94,.9), rgba(249,115,22,.85));
        opacity: .85;
      }
      .secDesc{
        margin: 10px 0 0;
        max-width: 75ch;
      }

      /* feature cards */
      .grid4{
        display:grid;
        grid-template-columns: repeat(4, minmax(0,1fr));
        gap: 12px;
        margin-top: 14px;
      }
      @media (max-width: 1050px){
        .grid4{ grid-template-columns: repeat(2, minmax(0,1fr)); }
      }
      @media (max-width: 620px){
        .grid4{ grid-template-columns: 1fr; }
      }

      .featureCard{
        border-radius: var(--r20);
        border: 1px solid rgba(148,163,184,.22);
        background: rgba(15,23,42,.50);
        backdrop-filter: blur(16px);
        box-shadow: var(--shadow2);
        padding: 14px;
      }
      .featureIcon{
        width: 44px;
        height: 44px;
        border-radius: 16px;
        display:flex;
        align-items:center;
        justify-content:center;
        font-size: 1.25rem;
        background: rgba(2,6,23,.22);
        border: 1px solid rgba(148,163,184,.18);
        margin-bottom: 8px;
      }
      .featureTitle{
        font-weight: 950;
        margin-bottom: 4px;
      }

      /* Popular cards */
      .popularCard{
        border-radius: var(--r24);
        border: 1px solid rgba(148,163,184,.22);
        background: rgba(15,23,42,.50);
        backdrop-filter: blur(16px);
        box-shadow: var(--shadow2);
        overflow:hidden;
        cursor: pointer;
      }
      .popularImgWrap{
        position: relative;
        height: 210px;
      }
      .popularImg{
        width: 100%;
        height: 100%;
        object-fit: cover;
        transform: scale(1.03);
        transition: transform .35s ease;
        display:block;
      }
      .popularCard:hover .popularImg{ transform: scale(1.08); }
      .popularOverlay{
        position:absolute;
        inset:0;
        background: linear-gradient(180deg, rgba(2,6,23,.05), rgba(2,6,23,.75));
        pointer-events:none;
      }
      .popularText{
        position:absolute;
        left: 14px;
        bottom: 14px;
      }
      .popularTitle{
        font-weight: 980;
        font-size: 1.25rem;
      }
      .popularSub{
        color: rgba(226,232,240,.85);
        font-size: .9rem;
      }
      .popularBody{
        padding: 14px;
      }
      .popularCtaRow{
        margin-top: 10px;
        display:flex;
        justify-content: space-between;
        align-items:center;
        gap: 10px;
      }

      /* lift variants */
      .lift{ transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
      .lift:hover{
        transform: translateY(-6px);
        box-shadow: 0 22px 55px rgba(0,0,0,.62);
        border-color: rgba(251,191,36,.40);
      }
      .liftSoft{ transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
      .liftSoft:hover{
        transform: translateY(-4px);
        box-shadow: 0 20px 48px rgba(0,0,0,.55);
        border-color: rgba(56,189,248,.30);
      }

      /* Layout helpers */
      .headerRow{
        display:flex;
        justify-content:space-between;
        align-items:flex-end;
        gap: 16px;
        flex-wrap: wrap;
      }

      .seg{
        display:flex;
        gap: 8px;
        background: rgba(15,23,42,.40);
        border: 1px solid rgba(148,163,184,.22);
        padding: 4px;
        border-radius: 999px;
        backdrop-filter: blur(12px);
      }
      .segBtn{
        border: none;
        background: transparent;
        color: var(--muted);
        padding: 8px 12px;
        border-radius: 999px;
        cursor:pointer;
        transition: background .2s ease, color .2s ease, transform .2s ease;
        font-weight: 900;
      }
      .segBtn:hover{ transform: translateY(-1px); color: var(--txt); }
      .segBtn.isActive{
        background: linear-gradient(135deg, rgba(34,197,94,.95), rgba(56,189,248,.75));
        color: #06131f;
      }

      .grid2{
        display:grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }
      @media (max-width: 900px){
        .grid2{ grid-template-columns: 1fr; }
      }

      .grid3{
        display:grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
      }
      @media (max-width: 900px){
        .grid3{ grid-template-columns: 1fr; }
      }

      .card{
        border-radius: var(--r20);
        border: 1px solid rgba(148,163,184,.25);
        background: rgba(15,23,42,.52);
        backdrop-filter: blur(16px);
        box-shadow: var(--shadow2);
        padding: 14px;
      }
      .cardTop{
        display:flex;
        gap: 10px;
        align-items:center;
        margin-bottom: 10px;
      }
      .cardIcon{
        width: 42px; height: 42px;
        border-radius: 14px;
        display:flex;
        align-items:center;
        justify-content:center;
        background: rgba(2,6,23,.22);
        border: 1px solid rgba(148,163,184,.22);
        font-size: 1.2rem;
      }
      .cardTitle{ font-weight: 900; font-size: 1rem; }
      .cardSub{ font-size: .86rem; }

      .list{
        margin: 0;
        padding-left: 18px;
        color: rgba(226,232,240,.80);
      }
      .list li{ margin: 6px 0; }

      /* Learning hero */
      .learnHero{
        display:grid;
        grid-template-columns: 1.1fr .9fr;
        gap: 12px;
        padding: 14px;
        border-radius: var(--r24);
        border: 1px solid rgba(148,163,184,.25);
        background: rgba(15,23,42,.45);
        backdrop-filter: blur(16px);
        box-shadow: var(--shadow2);
      }
      @media (max-width: 900px){
        .learnHero{ grid-template-columns: 1fr; }
      }
      .learnTitle{
        font-weight: 900;
        font-size: 1.2rem;
        margin-bottom: 6px;
      }
      .learnHeroImgWrap{
        border-radius: 18px;
        overflow: hidden;
        border: 1px solid rgba(148,163,184,.22);
      }
      .learnHeroImg{
        width: 100%;
        height: 190px;
        object-fit: cover;
        transform: scale(1.03);
        transition: transform .35s ease;
      }
      .learnHero:hover .learnHeroImg{ transform: scale(1.08); }

      /* Forms */
      .formWrap{ margin-top: 16px; }
      .formCard{ max-width: 1100px; }
      .formRow{
        display:grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        margin-bottom: 12px;
      }
      @media (max-width: 800px){
        .formRow{ grid-template-columns: 1fr; }
      }
      .field{ display:flex; flex-direction:column; gap: 6px; }
      .label{
        font-size: .75rem;
        letter-spacing: .08em;
        text-transform: uppercase;
        color: rgba(226,232,240,.72);
      }
      .input{
        border-radius: 14px;
        border: 1px solid rgba(148,163,184,.28);
        background: rgba(2,6,23,.28);
        color: var(--txt);
        padding: 10px 12px;
        outline: none;
        transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;
      }
      .input:focus{
        border-color: rgba(34,197,94,.55);
        box-shadow: 0 0 0 2px rgba(34,197,94,.18);
        background: rgba(2,6,23,.34);
      }
      .textarea{ min-height: 110px; resize: vertical; }
      .inputErr{
        border-color: rgba(239,68,68,.65);
        box-shadow: 0 0 0 2px rgba(239,68,68,.14);
      }
      .err{ color: #fecaca; font-size: .82rem; }

      .formActions{
        display:flex;
        gap: 10px;
        flex-wrap: wrap;
        margin-top: 12px;
      }

      .successBox{
        margin-top: 12px;
        padding: 10px 12px;
        border-radius: 14px;
        border: 1px solid rgba(34,197,94,.35);
        background: rgba(34,197,94,.10);
        color: #bbf7d0;
        font-weight: 800;
      }
      .smallNote{ font-size: .86rem; }

      .infoBox{
        padding: 12px;
        border-radius: 14px;
        border: 1px solid rgba(148,163,184,.18);
        background: rgba(2,6,23,.18);
      }

      /* Quiz */
      .scorePill{
        padding: 8px 12px;
        border-radius: 999px;
        border: 1px solid rgba(148,163,184,.25);
        background: rgba(15,23,42,.40);
        backdrop-filter: blur(12px);
      }
      .quizTop{
        display:flex;
        gap: 10px;
        align-items:flex-start;
      }
      .quizIndex{
        width: 34px; height: 34px;
        border-radius: 12px;
        display:flex;
        align-items:center;
        justify-content:center;
        font-weight: 900;
        background: rgba(2,6,23,.22);
        border: 1px solid rgba(148,163,184,.22);
      }
      .quizSportTag{
        display:inline-block;
        margin-right: 6px;
        font-size: .72rem;
        padding: 4px 8px;
        border-radius: 999px;
        border: 1px solid rgba(56,189,248,.30);
        background: rgba(56,189,248,.08);
        color: rgba(186,230,253,.95);
        vertical-align: middle;
      }

      .options{
        display:grid;
        gap: 8px;
        margin-top: 10px;
      }
      .opt{
        display:flex;
        gap: 10px;
        align-items:center;
        padding: 8px 10px;
        border-radius: 14px;
        border: 1px solid rgba(148,163,184,.18);
        background: rgba(2,6,23,.18);
        cursor:pointer;
        transition: transform .2s ease, border-color .2s ease, background .2s ease;
      }
      .opt:hover{
        transform: translateY(-2px);
        border-color: rgba(56,189,248,.40);
        background: rgba(15,23,42,.50);
      }
      .opt input{ accent-color: var(--green); }

      .optCorrect{
        border-color: rgba(34,197,94,.55) !important;
        background: rgba(34,197,94,.10) !important;
      }
      .optWrong{
        border-color: rgba(239,68,68,.65) !important;
        background: rgba(239,68,68,.10) !important;
      }

      .okText{ color: #bbf7d0; font-weight: 900; }
      .badText{ color: #fecaca; font-weight: 800; }
      .warnText{ color: rgba(251,191,36,.9); font-weight: 800; }

      .quizActions{
        margin-top: 14px;
        display:flex;
        align-items:center;
        gap: 12px;
        flex-wrap: wrap;
      }
      .resultBox{
        padding: 12px 14px;
        border-radius: var(--r16);
        border: 1px solid rgba(148,163,184,.20);
        background: rgba(15,23,42,.45);
        backdrop-filter: blur(14px);
        box-shadow: var(--shadow2);
      }

      /* Stars */
      .stars{ display:flex; gap: 6px; align-items:center; }
      .starBtn{
        border: 1px solid rgba(148,163,184,.20);
        background: rgba(2,6,23,.22);
        color: rgba(148,163,184,.55);
        border-radius: 12px;
        width: 40px;
        height: 40px;
        cursor:pointer;
        transition: transform .15s ease, color .15s ease, border-color .15s ease, background .15s ease;
        font-size: 1.2rem;
        line-height: 1;
      }
      .starBtn:hover{
        transform: translateY(-2px) scale(1.03);
        border-color: rgba(251,191,36,.40);
        color: rgba(251,191,36,.85);
        background: rgba(15,23,42,.55);
      }
      .starBtn.on{
        border-color: rgba(251,191,36,.45);
        color: rgba(251,191,36,.95);
      }

      /* Footer */
      .footer{
        padding: 18px 0 22px;
        border-top: 1px solid rgba(148,163,184,.14);
        background: rgba(2,6,23,.30);
        backdrop-filter: blur(12px);
      }
      .footerInner{
        display:flex;
        justify-content:space-between;
        gap: 14px;
        flex-wrap: wrap;
        font-size: .9rem;
      }
    `}</style>
  );
}