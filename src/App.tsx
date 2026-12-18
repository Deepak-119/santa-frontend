import { useEffect, useState, type CSSProperties } from "react";
import GiftBox from "./components/GiftBox";
import TiltCard from "./components/TailCard";
import { getIcon } from "./giftIcons";

type Wishlist = { id: number; name: string; items: string[] };

const API = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

const vars = (v: Record<string, string | number>) => v as unknown as CSSProperties;
const hue = (s: string) => [...s].reduce((a, c) => a + c.charCodeAt(0) * 17, 0) % 360;

function Snow() {
  const [flakes] = useState(() =>
    Array.from({ length: 45 }, (_, id) => ({
      id,
      left: Math.random() * 100,
      size: 2 + Math.random() * 5,
      dur: 8 + Math.random() * 12,
      delay: -Math.random() * 20,
      dx: (Math.random() - 0.5) * 120,
    }))
  );
  return (
    <div className="snow">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="flake"
          style={vars({
            left: `${f.left}%`,
            "--sz": `${f.size}px`,
            "--dx": `${f.dx}px`,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
          })}
        />
      ))}
    </div>
  );
}

function Confetti() {
  const [pieces] = useState(() =>
    Array.from({ length: 30 }, (_, id) => ({
      id,
      e: ["🎉", "🎁", "⭐", "❄️", "🎄"][id % 5],
      x: (Math.random() - 0.5) * 700,
      y: -(80 + Math.random() * 260),
      r: (Math.random() - 0.5) * 360,
      d: Math.random() * 0.25,
    }))
  );
  return (
    <div className="confetti">
      {pieces.map((p) => (
        <span
          key={p.id}
          style={vars({ "--x": `${p.x}px`, "--y": `${p.y}px`, "--r": `${p.r}deg`, "--d": `${p.d}s` })}
        >
          {p.e}
        </span>
      ))}
    </div>
  );
}

function Preview({ text }: { text: string }) {
  const icon = getIcon(text);
  return (
    <div className="preview">
      {icon ? (
        <span key={icon} className="pop">{icon}</span>
      ) : text.trim() ? (
        <span key="box" className="pop"><GiftBox size={24} /></span>
      ) : (
        <span className="idle">🎁</span>
      )}
    </div>
  );
}

function ItemTile({ text }: { text: string }) {
  const icon = getIcon(text);
  return (
    <div className="tile">
      <div className="tile-pic">
        {icon ? <span className="emoji">{icon}</span> : <GiftBox size={32} />}
      </div>
      <span>{text}</span>
    </div>
  );
}

function WishCard({ l, i, open, toggle }: { l: Wishlist; i: number; open: boolean; toggle: () => void }) {
  const h = hue(l.name);
  return (
    <div className="rise" style={vars({ "--i": i })}>
      <TiltCard>
        <div
          className={`flip ${open ? "flipped" : ""}`}
          onClick={toggle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggle();
            }
          }}
        >
          <div className="face front">
            <div
              className="avatar"
              style={{ background: `linear-gradient(135deg, hsl(${h} 85% 60%), hsl(${(h + 50) % 360} 85% 45%))` }}
            >
              {l.name[0]?.toUpperCase()}
            </div>
            <h3>{l.name}</h3>
            <p className="muted">3 wishes inside</p>
            <div className="mid"><GiftBox size={64} /></div>
            <span className="tap">Tap to open ✨</span>
          </div>
          <div className="face back">
            <h4>🎁 {l.name} wants</h4>
            {l.items.map((it, k) => (
              <ItemTile key={k} text={it} />
            ))}
            <span className="tap">Tap to flip back</span>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

export default function App() {
  const [lists, setLists] = useState<Wishlist[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [items, setItems] = useState(["", "", ""]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [boom, setBoom] = useState(false);

  const load = async () => {
    try {
      const res = await fetch(`${API}/api/wishlists`);
      setLists(await res.json());
    } catch {
      alert("Could not connect to the server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const save = async () => {
    if (!name.trim() || items.some((i) => !i.trim())) {
      return alert("Please enter your name and all three gifts");
    }
    setSaving(true);
    try {
      const res = await fetch(`${API}/api/wishlists`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), items: items.map((i) => i.trim()) }),
      });
      if (!res.ok) return alert(await res.text());
      setName("");
      setItems(["", "", ""]);
      await load();
      setBoom(true);
      setTimeout(() => setBoom(false), 2200);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="app">
      <Snow />
      <div className="orb o1" />
      <div className="orb o2" />

      <header className="hero">
        <div>
          <span className="badge">🎄 Office Secret Santa</span>
          <h1>
            Make a <span className="grad">Wishlist</span>
          </h1>
          <p className="sub">Less guessing, more gifting. Help your Santa out!</p>
        </div>
        <div className="hero-box">
          <GiftBox size={150} />
        </div>
      </header>

      <main className="grid">
        <section className="panel">
          <h2>✍️ Drop Your Wishlist</h2>
          <div className="field">
            <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          {items.map((v, i) => (
            <div className="field" key={i}>
              <input
                placeholder={`Gift ${i + 1} (e.g. watch, hoodie...)`}
                value={v}
                onChange={(e) => setItems(items.map((x, j) => (j === i ? e.target.value : x)))}
              />
              <Preview text={v} />
            </div>
          ))}
          <button className="btn" onClick={save} disabled={saving}>
            {saving ? "Saving..." : "Save wishlist 🎁"}
          </button>
          <p className="hint">Enter the same name again to update your existing list.</p>
        </section>

        <section>
          <h2>🎅 Everyone's Wishlists {lists.length > 0 && `(${lists.length})`}</h2>
          <div className="cards">
            {loading && [0, 1, 2].map((k) => <div key={k} className="skeleton" />)}
            {!loading && lists.length === 0 && <p className="muted">No wishlists yet. Be the first! 🚀</p>}
            {lists.map((l, i) => (
              <WishCard key={l.id} l={l} i={i} open={open === l.id} toggle={() => setOpen(open === l.id ? null : l.id)} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        © 2026 Designed &amp; Developed by <strong>Deepak Kumar</strong>
      </footer>

      {boom && <Confetti />}
    </div>
  );
}