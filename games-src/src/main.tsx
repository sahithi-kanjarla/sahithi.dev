import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";

import { GAMES, GameTile, type GameId } from "../games/game-tiles";
import { INK } from "../games/shared";
import "./games.css";

type Opts = {
  onBasketball: () => void;
  onNavigate?: (id: string) => void;
  tilts?: number[];
  only?: GameId | "hoops";   // show just this game
  wide?: boolean;  // horizontal widget instead of a tile grid
  compact?: boolean; // poster-sized tile for the fun-mode overview
};

// The 3D basketball lives in the portfolio itself, so it gets its own tile in the same style.
function BasketTile({ tilt, onOpen }: { tilt: number; onOpen: () => void }) {
  return (
    <button type="button" aria-label="Shoot 3D basketball" onClick={onOpen} className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900" style={{ transform: `rotate(${tilt}deg)` }}>
      <span className="relative block p-2.5 pb-3 transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-[.8deg] motion-reduce:transition-none" style={{ background: "#e08a4a", border: "4px solid #8a4a1c", borderRadius: 10, boxShadow: "inset 0 0 0 2px #f0a96e, 5px 6px 0 rgba(138,74,28,.85)" }}>
        <span className="block overflow-hidden" style={{ border: "3px solid #4a2410", aspectRatio: "1 / 1" }}>
          <svg viewBox="0 0 200 200" className="block h-full w-full" aria-hidden="true">
            <rect width="200" height="200" fill="#f6e6c8" />
            <rect y="150" width="200" height="50" fill="#d9a066" />
            <rect x="62" y="22" width="76" height="46" fill="#fff" stroke={INK} strokeWidth="3" />
            <rect x="84" y="42" width="32" height="22" fill="none" stroke="#e8672c" strokeWidth="3" />
            <ellipse cx="100" cy="72" rx="20" ry="5" fill="none" stroke="#e8672c" strokeWidth="4" />
            <path d="M80 74 L90 100 M120 74 L110 100 M100 76 L100 100" stroke="#fff" strokeWidth="2.4" />
            <circle cx="100" cy="146" r="26" fill="#e8672c" stroke={INK} strokeWidth="3" />
            <path d="M74 146 H126 M100 120 V172 M82 129 Q100 146 82 163 M118 129 Q100 146 118 163" fill="none" stroke={INK} strokeWidth="2.6" />
          </svg>
        </span>
        <span className="mt-2 flex items-center justify-between font-pixel text-lg leading-none" style={{ color: "#fff1dc" }}>
          <span className="tracking-wider">HOOPS</span>
          <span className="px-2 py-0.5 transition-opacity group-hover:opacity-80" style={{ background: "#4a2410", color: "#ffd7ae" }}>SHOOT</span>
        </span>
      </span>
      <span className="mt-3 block font-hand text-lg leading-tight">3d basketball</span>
      <span className="block text-xs text-neutral-500">drag up, release, score</span>
    </button>
  );
}

function BasketCompact({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" aria-label="Shoot 3D basketball" onClick={onOpen} className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900" style={{ transform: "rotate(-0.5deg)" }}>
      <span className="gw-card relative flex items-center gap-3 p-2 transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none" style={{ background: "#e08a4a", border: "4px solid #8a4a1c", borderRadius: 10, boxShadow: "inset 0 0 0 2px #f0a96e, 5px 6px 0 rgba(138,74,28,.85)" }}>
        <span className="gw-thumb block flex-none overflow-hidden" style={{ border: "2px solid #4a2410", width: 56, aspectRatio: "1 / 1" }}>
          <svg viewBox="0 0 200 200" className="block h-full w-full" aria-hidden="true">
            <rect width="200" height="200" fill="#f6e6c8" />
            <rect y="150" width="200" height="50" fill="#d9a066" />
            <rect x="62" y="22" width="76" height="46" fill="#fff" stroke={INK} strokeWidth="3" />
            <ellipse cx="100" cy="72" rx="20" ry="5" fill="none" stroke="#e8672c" strokeWidth="4" />
            <circle cx="100" cy="146" r="26" fill="#e8672c" stroke={INK} strokeWidth="3" />
            <path d="M74 146 H126 M100 120 V172" fill="none" stroke={INK} strokeWidth="2.6" />
          </svg>
        </span>
        <span className="gw-row flex min-w-0 flex-1 items-center justify-between gap-2 font-pixel leading-none" style={{ color: "#fff1dc" }}>
          <span className="gw-name min-w-0 truncate text-xl tracking-wider">HOOPS</span>
          <span className="gw-chip flex-none px-2 py-0.5 text-base transition-opacity group-hover:opacity-80" style={{ background: "#4a2410", color: "#ffd7ae" }}>SHOOT</span>
        </span>
      </span>
    </button>
  );
}

function BasketMini({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" aria-label="Shoot 3D basketball" onClick={onOpen} className="poster-game block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900">
      <span className="poster-game-cover block" style={{ background: "#f6e6c8" }}>
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <rect width="200" height="200" fill="#f6e6c8" /><rect y="150" width="200" height="50" fill="#d9a066" />
          <rect x="62" y="22" width="76" height="46" fill="#fff" stroke={INK} strokeWidth="3" /><ellipse cx="100" cy="72" rx="20" ry="5" fill="none" stroke="#e8672c" strokeWidth="4" />
          <circle cx="100" cy="146" r="26" fill="#e8672c" stroke={INK} strokeWidth="3" /><path d="M74 146 H126 M100 120 V172" fill="none" stroke={INK} strokeWidth="2.6" />
          <text x="100" y="190" textAnchor="middle" fontFamily="Silkscreen, VT323, monospace" fontSize="19" fill={INK}>HOOPS</text>
        </svg>
      </span>
      <span className="poster-game-label">Game</span>
    </button>
  );
}

function MiniGameTile({ id, onOpen }: { id: GameId; onOpen: (el: HTMLElement) => void }) {
  const game = GAMES.find((g) => g.id === id)!;
  return (
    <button type="button" aria-label={`Play ${game.title}`} onClick={(e) => onOpen(e.currentTarget)} className="poster-game block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900">
      <span className="poster-game-cover block" style={{ background: id === "bugrun" ? "#7fb8ec" : "#c6d8a4" }}><Cover id={id} /></span>
      <span className="poster-game-label">{id === "bugrun" ? "Bug Run" : game.title}</span>
    </button>
  );
}

function Tiles({ onBasketball, onNavigate, tilts = [-1.6, 1.2, -0.8], only, wide, compact }: Opts) {
  const [open, setOpen] = useState<GameId | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const ready = GAMES.filter((g) => g.ready);
  const Active = GAMES.find((g) => g.id === open)?.Component;
  const close = () => {
    setOpen(null);
    opener.current?.focus({ preventScroll: true });
  };
  const openGame = (id: GameId) => (el: HTMLElement) => { opener.current = el; setOpen(id); };
  if (compact && only) {
    if (only === "hoops") return <BasketMini onOpen={onBasketball} />;
    return <MiniGameTile id={only} onOpen={openGame(only)} />;
  }
  if (only && !wide) {
    if (only === "hoops") return <BasketTile tilt={-0.8} onOpen={onBasketball} />;
    return (
      <>
        <GameTile id={only} tilt={0.8} onOpen={openGame(only)} />
        {Active && <Active onClose={close} onNavigate={(id) => { close(); onNavigate?.(id); }} />}
      </>
    );
  }
  if (wide) {
    return (
      <>
        <div className="fm-wide">
          {ready.map((g, i) => (
            <GameTile key={g.id} id={g.id} tilt={i % 2 ? 0.5 : -0.5} horizontal onOpen={openGame(g.id)} />
          ))}
          <BasketCompact onOpen={onBasketball} />
        </div>
        {Active && <Active onClose={close} onNavigate={(id) => { close(); onNavigate?.(id); }} />}
      </>
    );
  }
  return (
    <>
      <div className="fm-tiles" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 22 }}>
        {ready.map((g, i) => (
          <GameTile key={g.id} id={g.id} tilt={tilts[i % tilts.length]!} onOpen={(el) => { opener.current = el; setOpen(g.id); }} />
        ))}
        <BasketTile tilt={tilts[ready.length % tilts.length]!} onOpen={onBasketball} />
      </div>
      {Active && <Active onClose={close} onNavigate={(id) => { close(); onNavigate?.(id); }} />}
    </>
  );
}

export function mount(el: HTMLElement, opts: Opts) {
  const root = createRoot(el);
  root.render(<Tiles {...opts} />);
  return () => root.unmount();
}
