import { useEffect, useRef, useState } from "react";
import { COPY, LANGUAGES, SENDER } from "./content.js";
import { ButterflyIcon, CupIcon, HeartIcon, MoonIcon, PlantIllustration, SunIcon } from "./icons.jsx";

const WISHES = [
  { title: "w1", text: "w1d", Icon: MoonIcon },
  { title: "w2", text: "w2d", Icon: CupIcon },
  { title: "w3", text: "w3d", Icon: SunIcon },
];

export default function App({ recipient = "Kelebek Zehra", accent = "#C4593B" }) {
  const [lang, setLang] = useState("en");
  const t = COPY[lang];
  const { dir } = LANGUAGES.find((l) => l.code === lang);

  const [butterflies, setButterflies] = useState([]);
  const nextId = useRef(0);

  // Each tap on the plant sends up a small flock with random paths.
  const release = () => {
    const flock = Array.from({ length: 7 }, () => ({
      id: nextId.current++,
      style: {
        "--x": `${Math.round(Math.random() * 320 - 160)}px`,
        "--y": `${-Math.round(Math.random() * 220 + 140)}px`,
        "--tilt": `${Math.round(Math.random() * 60 - 30)}deg`,
        animationDelay: `${Math.round(Math.random() * 300)}ms`,
      },
    }));
    // Cap the total so rapid tapping stays smooth.
    setButterflies((current) => [...current, ...flock].slice(-35));
  };

  const remove = (id) => setButterflies((current) => current.filter((b) => b.id !== id));

  // Cards tilt gently toward the mouse pointer.
  const tilt = (event) => {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--ry", `${((event.clientX - box.left) / box.width - 0.5) * 10}deg`);
    card.style.setProperty("--rx", `${(0.5 - (event.clientY - box.top) / box.height) * 10}deg`);
  };

  const untilt = (event) => {
    event.currentTarget.style.removeProperty("--rx");
    event.currentTarget.style.removeProperty("--ry");
  };

  // Keep the document itself in the chosen language, for screen readers.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.brand;
  }, [lang, t]);

  return (
    <div className="page" lang={lang} dir={dir} style={{ "--accent": accent }}>
      <header className="header">
        <div className="brand">
          <HeartIcon />
          <span className="brand-name">{t.brand}</span>
        </div>
        <div className="lang-switch" role="group" aria-label={t.langLabel}>
          {LANGUAGES.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={code === lang}
              onClick={() => setLang(code)}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <main className="main">
        <div className="garden">
          <button type="button" className="illustration" aria-label={t.release} onClick={release}>
            <PlantIllustration />
          </button>
          <p className="hint">{t.hint}</p>
          {butterflies.map(({ id, style }) => (
            <span
              key={id}
              className="butterfly"
              style={style}
              onAnimationEnd={(e) => e.target === e.currentTarget && remove(id)}
            >
              <ButterflyIcon />
            </span>
          ))}
        </div>

        <p className="eyebrow">{t.eyebrow}</p>

        <h1 className="title">
          {t.title} <span className="recipient">{recipient}</span>
        </h1>

        <p className="body-text">{t.body}</p>

        <div className="wishes">
          {WISHES.map(({ title, text, Icon }) => (
            <div className="wish" key={title} onPointerMove={tilt} onPointerLeave={untilt}>
              <Icon />
              <h2>{t[title]}</h2>
              <p>{t[text]}</p>
            </div>
          ))}
        </div>

        <div className="signature">
          <p className="closing">{t.closing}</p>
          <p className="sender">{SENDER}</p>
        </div>
      </main>
    </div>
  );
}
