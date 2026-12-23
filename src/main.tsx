import "@fontsource/tiro-devanagari-marathi/400.css";
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  CalendarDays,
  Clock,
  MapPin,
  Music2,
  VolumeX,
  Volume2,
  Pause,
  Play,
  MailOpen,
} from "lucide-react";
import { weddingConfig as c } from "./weddingConfig";
import { Admin } from "./admin";
import "./style.css";

const dateText = c.weddingDate
  ? new Date(c.weddingDate).toLocaleDateString("mr-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "long",
    })
  : "दिनांक लवकरच कळवू";
function GoldenOrnament() {
  return (
    <div className="orn" aria-hidden="true">
      <i />❧<i />
    </div>
  );
}
function FloralDecoration() {
  return <div className="flower" aria-hidden="true" />;
}
function Title({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GoldenOrnament />
      <h2>{children}</h2>
    </>
  );
}
function OpeningEnvelope({ open }: { open: () => void }) {
  const [opening, set] = useState(false);
  const reduce = useReducedMotion();
  return (
    <section
      className={"opening " + (opening ? "openingNow" : "")}
      aria-label="सस्नेह निमंत्रण"
    >
      <div className="scene">
        <div className="invocation">
          <img src="/art/symbol.png" alt="श्री गणेश" />
          <div>॥ श्री गणेशाय नमः ॥</div>
        </div>
        <div className="flap" />
        <h1>सस्नेह निमंत्रण</h1>
        <div className="seal" />
        <div className="openAction">
          <button
            onClick={() => {
              set(true);
              open();
              setTimeout(
                () =>
                  document
                    .querySelector("#welcome")
                    ?.scrollIntoView({
                      behavior: reduce ? "instant" : "smooth",
                    }),
                reduce ? 0 : 750,
              );
            }}
          >
            <MailOpen size={19} /> लग्नपत्रिका उघडा <ArrowRight size={17} />
          </button>
          <GoldenOrnament />
        </div>
      </div>
      <div className="edge" />
    </section>
  );
}
function GaneshWelcome() {
  return (
    <section id="welcome" className="ganesh-welcome" aria-label="श्री गणेशाय नमः">
      <img
        src="/art/ganesh-welcome.jpg"
        width={1197}
        height={1314}
        alt="॥ श्री गणेशाय नमः ॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥"
      />
    </section>
  );
}
function WeddingHero() {
  return (
    <section id="hero" className="dark hero">
      <img src={c.couplePhoto} width={1200} height={850} loading="lazy" alt="पारंपरिक महाराष्ट्रीय पोशाखातील वधू-वर" />
      <div>
        <Title>शुभविवाह</Title>
        <h3>
          चि. {c.groom.name} ⚭ चि. सौ. कां. {c.bride.name}
        </h3>
        <div className="facts">
          {[
            [CalendarDays, "दिनांक", dateText],
            [Clock, "मुहूर्त", c.muhurta],
            [MapPin, "विवाह स्थळ", c.venue],
          ].map(([I, t, v]: any) => (
            <div key={t}>
              <I />
              <strong>{t}</strong>
              {v}
            </div>
          ))}
        </div>
        <div className="paper invite">
          <p>
            आमच्या परिवारातील या मंगलमय सोहळ्यास आपण सहकुटुंब सहपरिवार उपस्थित राहून
            वधू-वरांना शुभाशीर्वाद द्यावेत, ही नम्र विनंती.
          </p>
          <a className="btn" href="#events">
            विवाह सोहळ्याची माहिती ›
          </a>{" "}
        </div>
      </div>
    </section>
  );
}
function WeddingCountdown() {
  const [now, set] = useState(Date.now());
  useEffect(() => {
    let i = setInterval(() => set(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);
  let n = Math.max(0, Math.floor((Date.parse(c.weddingDate) - now) / 1000));
  return (
    <section className="dark">
      <FloralDecoration />
      <Title>शुभविवाहासाठी अवघे</Title>
      <div className="count">
        {["दिवस", "तास", "मिनिटे", "सेकंद"].map((t, i) => (
          <div key={t}>
            <b>
              {Number.isFinite(n)
                ? [
                    Math.floor(n / 86400),
                    Math.floor(n / 3600) % 24,
                    Math.floor(n / 60) % 60,
                    n % 60,
                  ][i]
                : "—"}
            </b>
            {t}
          </div>
        ))}
      </div>
    </section>
  );
}
function BrideGroom() {
  return (
    <section id="couple" className="dark">
      <Title>वर आणि वधू</Title>
      <div className="profiles paper">
        {[
          { ...c.groom, label: `चि. ${c.groom.name}` },
          { ...c.bride, label: `चि. सौ. कां. ${c.bride.name}` },
        ].map((p) => (
          <article key={p.name}>
            <div className="portrait-frame"><img src={p.photo} alt={p.label} /></div>
            <h3>{p.label}</h3>आई-वडील · {p.parents}
            <br />
            मूळ गाव · {p.native}
          </article>
        ))}
      </div>
    </section>
  );
}
function CeremonyTimeline() {
  return (
    <section id="events" className="paper">
      <Title>मंगल सोहळे</Title>
      <div className="timeline">
        {c.ceremonies.map((e) => (
          <details key={e.name}>
            <summary>
              <img src={e.photo} alt="" />
              <span>
                <strong>{e.name}</strong>
                <small>
                  <CalendarDays />
                  {e.date}
                </small>
                <small>
                  <Clock />
                  {e.time}
                </small>
              </span>
              <ChevronRight />
            </summary>
            <p>
              <MapPin size={16} /> {e.place}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
function WeddingVenue() {
  const q = encodeURIComponent(c.venue + " " + c.address);
  return (
    <section id="venue" className="paper">
      <Title>विवाह स्थळ</Title>
      <div className="duo">
        <div>
          <img
            className="venuePhoto"
            src={c.venuePhoto}
            width={1200} height={626} loading="lazy" alt="राजयोग मंगल कार्यालयाचे प्रवेशद्वार"
          />
          <h3>{c.venue}</h3>
          {c.address}
        </div>
        {c.mapsEmbedUrl && (
          <iframe title="स्थळाचा नकाशा" loading="lazy" src={c.mapsEmbedUrl} />
        )}
      </div>
      <div className="actions">
        <a
          className="btn"
          href={
            c.mapsUrl || "https://www.google.com/maps/search/?api=1&query=" + q
          }
          target="_blank"
          rel="noreferrer"
        >
          <MapPin /> Google Maps वर पहा
        </a>
      </div>
    </section>
  );
}
function ScratchInvitation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratching = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const drawCover = () => {
      const rect = canvas.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * scale);
      canvas.height = Math.round(rect.height * scale);
      const context = canvas.getContext("2d");
      if (!context) return;

      context.scale(scale, scale);
      const gold = context.createLinearGradient(0, 0, rect.width, rect.height);
      gold.addColorStop(0, "#a96e24");
      gold.addColorStop(0.28, "#f7df9c");
      gold.addColorStop(0.55, "#c18a35");
      gold.addColorStop(0.82, "#f4d98d");
      gold.addColorStop(1, "#95601e");
      context.fillStyle = gold;
      context.fillRect(0, 0, rect.width, rect.height);
      context.strokeStyle = "rgba(107, 57, 20, .22)";
      context.lineWidth = 1;
      for (let x = -rect.height; x < rect.width; x += 16) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x + rect.height, rect.height);
        context.stroke();
      }
      context.strokeStyle = "rgba(255, 247, 215, .72)";
      context.lineWidth = 2;
      context.strokeRect(12, 12, rect.width - 24, rect.height - 24);
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = "#5b1420";
      context.font = "15px 'Tiro Devanagari Marathi', serif";
      context.fillText(
        "तुमच्यासाठी खास निमंत्रण",
        rect.width / 2,
        rect.height / 2 + 26,
      );
    };

    drawCover();
    window.addEventListener("resize", drawCover);
    return () => window.removeEventListener("resize", drawCover);
  }, [revealed]);

  const scratch = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const rect = canvas.getBoundingClientRect();
    const point = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
    context.globalCompositeOperation = "destination-out";
    context.lineWidth = 36;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(lastPoint.current?.x ?? point.x, lastPoint.current?.y ?? point.y);
    context.lineTo(point.x, point.y);
    context.stroke();
    lastPoint.current = point;
  };

  const finishScratch = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    scratching.current = false;
    lastPoint.current = null;
    if (!canvas || !context) return;

    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    let sampled = 0;
    for (let y = 0; y < canvas.height; y += 8) {
      for (let x = 0; x < canvas.width; x += 8) {
        sampled++;
        if (pixels[(y * canvas.width + x) * 4 + 3] < 80) transparent++;
      }
    }
    if (transparent / sampled >= 0.1) setRevealed(true);
  };

  return (
    <section className="paper">
      <Title>आमंत्रणाचा सुंदर क्षण</Title>
      <div className={"scratch-card" + (revealed ? " revealed" : "")}>
        <div className="scratch-message" aria-live="polite">
          <GoldenOrnament />
          <p>आमच्या मामाच्या लग्नाला यायचं हंऽऽऽ! ❤️</p>
        </div>
        {!revealed && (
          <canvas
            ref={canvasRef}
            className="scratch-surface"
            aria-label="आमंत्रणाचा संदेश पाहण्यासाठी येथे खरवडा"
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              scratching.current = true;
              scratch(event);
            }}
            onPointerMove={(event) => {
              if (scratching.current) scratch(event);
            }}
            onPointerUp={finishScratch}
            onPointerCancel={finishScratch}
          />
        )}
      </div>
    </section>
  );
}
function TraditionalFooter() {
  return (
    <footer className="dark">
      <GoldenOrnament />
      <p>आपली उपस्थिती हाच आमच्यासाठी सर्वात मोठा आशीर्वाद आहे.</p>
      <GoldenOrnament />
      <b>{c.family}</b>
    </footer>
  );
}
function MusicController({
  audio,
  playing,
  start,
}: {
  audio: HTMLAudioElement;
  playing: boolean;
  start: () => void;
}) {
  const [mute, set] = useState(false);
  return (
    <aside>
      <button
        title={playing ? "संगीत थांबवा" : "संगीत सुरू करा"}
        onClick={() => (playing ? audio.pause() : start())}
      >
        {playing ? <Pause /> : <Music2 />}
      </button>
      {playing && (
        <button
          title="आवाज"
          onClick={() => {
            audio.muted = !mute;
            set(!mute);
          }}
        >
          {mute ? <VolumeX /> : <Volume2 />}
        </button>
      )}
    </aside>
  );
}
function App() {
  const [audio] = useState(() => Object.assign(new Audio(), { preload: "none", src: c.music })),
    [playing, set] = useState(false);
  useEffect(() => {
    audio.loop = true;
    audio.volume = 0.22;
    audio.onplay = () => set(true);
    audio.onpause = () => set(false);
    return () => audio.pause();
  }, [audio]);
  const start = () => audio.play().catch(() => set(false));
  return (
    <main className="invitation">
      <OpeningEnvelope open={start} />
      <GaneshWelcome />
      <WeddingHero />
      <WeddingCountdown />
      <BrideGroom />
      <CeremonyTimeline />
      <WeddingVenue />
      <ScratchInvitation />
      <TraditionalFooter />
      <MusicController audio={audio} playing={playing} start={start} />
    </main>
  );
}
createRoot(document.getElementById("root")!).render(
  location.pathname.replace(/\/$/, "") === "/admin" ? <Admin /> : <App />,
);










