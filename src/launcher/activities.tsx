import { useEffect, useState, type JSX } from "react";
import {
  Delete,
  Pause,
  Phone,
  Play,
  SkipBack,
  SkipForward,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/cn";
import {
  APPS,
  ARTICLES,
  CALLS,
  CIRCLES,
  COURT,
  FILES,
  FORECAST,
  PACKS,
  PACTS,
  REPLIES,
  SIN_COPY,
  TRACKS,
  WALLPAPERS,
  WIDGETS,
  appById,
  burnedPercent,
  omenAt,
  pactOn,
  shiftDay,
  type WallpaperId,
} from "@/launcher/catalog";
import { playTrack, stepTrack, toggleChoir } from "@/launcher/playback";
import { useLauncher } from "@/launcher/store";
import { Activity, Field, Plate, Switch, formatNum, useNow } from "@/launcher/ui";
import { BurningClock, WeighingFace } from "@/launcher/widgets";

export function ActivityHost({ appId, onClose }: { appId: string; onClose: () => void }) {
  const app = appById(appId);
  if (!app) return null;
  if (SIN_COPY[appId]) return <Sin id={appId} onClose={onClose} />;
  const screen = SCREENS[appId];
  if (!screen) {
    return (
      <Activity title={app.name} onClose={onClose}>
        <p className="px-4 text-sm text-ash">{app.blurb}</p>
      </Activity>
    );
  }
  const Screen = screen;
  return <Screen onClose={onClose} />;
}

const SCREENS: Record<string, (p: { onClose: () => void }) => JSX.Element> = {
  dial: Dial,
  missives: Missives,
  grimoire: Grimoire,
  atlas: Atlas,
  reliquary: Reliquary,
  lens: Lens,
  choir: Choir,
  pacts: Pacts,
  sigils: Sigils,
  ledger: Ledger,
  edicts: Edicts,
  scrolls: Scrolls,
  bazaar: Bazaar,
  wagers: Wagers,
  trials: Trials,
  vitae: Vitae,
  veil: Veil,
  torch: Torch,
  confessional: Confessional,
  coffer: Coffer,
  court: Court,
  horologe: Horologe,
  strife: Strife,
  gehenna: Gehenna,
};

function Dial({ onClose }: { onClose: () => void }) {
  const [num, setNum] = useState("");
  const [call, setCall] = useState<string | null>(null);
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    if (!call) return;
    setSecs(0);
    const id = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [call]);
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];
  return (
    <Activity title="Dial" onClose={onClose}>
      {call ? (
        <div className="flex h-full flex-col items-center justify-between px-6 py-10">
          <div className="text-center">
            <p className="text-xs tracking-widest text-ash uppercase">On the line</p>
            <p className="mt-2 font-display text-3xl text-bone">{call}</p>
            <p className="mt-2 text-sm text-accent tabular-nums">
              {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
            </p>
          </div>
          <button
            onClick={() => setCall(null)}
            className="grid size-20 place-items-center rounded-full bg-ember text-bone transition-transform duration-150 active:scale-[0.96]"
            aria-label="End call"
          >
            <span className="font-display text-sm tracking-widest">End</span>
          </button>
        </div>
      ) : (
        <div className="flex h-full flex-col">
          <div className="px-4">
            {CALLS.map((c) => (
              <button
                key={c.who + c.detail}
                onClick={() => setCall(c.who)}
                className="flex w-full items-center justify-between border-b border-bone/10 py-3 text-left"
              >
                <span>
                  <span className="block text-sm text-bone">{c.who}</span>
                  <span className={cn("text-xs", c.kind === "missed" ? "text-ember" : "text-ash")}>{c.detail}</span>
                </span>
                <Phone className="size-4 text-ash" />
              </button>
            ))}
          </div>
          <div className="mt-auto px-6 pb-6">
            <p className="mb-3 h-8 text-center font-display text-2xl tracking-widest text-bone tabular-nums">
              {num || " "}
            </p>
            <div className="grid grid-cols-3 gap-3">
              {keys.map((k) => (
                <button
                  key={k}
                  onClick={() => setNum((n) => (n + k).slice(0, 16))}
                  className="grid h-14 place-items-center rounded-full bg-bone/10 font-display text-xl text-bone transition-transform duration-150 active:scale-[0.96]"
                >
                  {k}
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-center gap-6">
              <button
                aria-label="Delete digit"
                onClick={() => setNum((n) => n.slice(0, -1))}
                className="grid size-14 place-items-center text-ash"
              >
                <Delete />
              </button>
              <button
                aria-label="Call"
                onClick={() => num && setCall(num)}
                className="grid size-16 place-items-center rounded-full bg-accent text-ink transition-transform duration-150 active:scale-[0.96]"
              >
                <Phone />
              </button>
              <span className="size-14" />
            </div>
          </div>
        </div>
      )}
    </Activity>
  );
}

function Missives({ onClose }: { onClose: () => void }) {
  const threads = useLauncher((s) => s.threads);
  const sendLine = useLauncher((s) => s.sendLine);
  const [open, setOpen] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const thread = threads.find((t) => t.id === open);
  function openThread(id: string) {
    setOpen(id);
    useLauncher.setState({
      threads: useLauncher.getState().threads.map((t) => (t.id === id ? { ...t, unread: false } : t)),
    });
  }
  return (
    <Activity title={thread ? thread.name : "Missives"} onClose={thread ? () => setOpen(null) : onClose}>
      {thread ? (
        <div className="flex h-full flex-col">
          <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-4 py-2">
            {thread.lines.map((line, i) => (
              <p
                key={i}
                className={cn(
                  "max-w-[85%] rounded-2xl px-3 py-2 text-sm",
                  line.who === "me" ? "ml-auto bg-accent text-ink" : "bg-bone/10 text-bone",
                )}
              >
                {line.text}
              </p>
            ))}
          </div>
          <form
            className="flex gap-2 border-t border-bone/10 p-3"
            onSubmit={(e) => {
              e.preventDefault();
              const text = draft.trim();
              if (!text) return;
              const reply = REPLIES[thread.lines.length % REPLIES.length]!;
              sendLine(thread.id, text, reply);
              setDraft("");
            }}
          >
            <Field value={draft} onChange={setDraft} placeholder="Write back" />
            <button className="h-12 shrink-0 rounded-2xl bg-accent px-4 text-sm text-ink" type="submit">
              Send
            </button>
          </form>
        </div>
      ) : (
        <div className="px-2">
          {threads.map((t) => (
            <button
              key={t.id}
              onClick={() => openThread(t.id)}
              className="flex w-full items-center gap-3 rounded-2xl px-2 py-3 text-left"
            >
              <Plate appId="missives" scale="sm" />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-sm text-bone">{t.name}</span>
                  {t.unread ? <span className="size-1.5 rounded-full bg-ember" /> : null}
                </span>
                <span className="block truncate text-xs text-ash">{t.preview}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </Activity>
  );
}

function Grimoire({ onClose }: { onClose: () => void }) {
  const [id, setId] = useState<string | null>(null);
  const article = ARTICLES.find((a) => a.id === id);
  return (
    <Activity title={article ? article.kicker : "Grimoire"} onClose={article ? () => setId(null) : onClose}>
      {article ? (
        <article className="px-5 py-2">
          <h2 className="font-display text-2xl text-balance text-bone">{article.title}</h2>
          {article.body.map((p) => (
            <p key={p.slice(0, 24)} className="mt-4 text-sm text-pretty text-bone/90">
              {p}
            </p>
          ))}
        </article>
      ) : (
        <div className="flex flex-col gap-2 px-4">
          <p className="mb-2 text-xs text-ash">gehenna://bound</p>
          {ARTICLES.map((a) => (
            <button
              key={a.id}
              onClick={() => setId(a.id)}
              className="rounded-2xl border border-bone/10 px-4 py-3 text-left"
            >
              <span className="text-xs tracking-widest text-accent uppercase">{a.kicker}</span>
              <span className="mt-1 block font-display text-lg text-bone">{a.title}</span>
            </button>
          ))}
        </div>
      )}
    </Activity>
  );
}

function Atlas({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState<string | null>("I");
  return (
    <Activity title="Atlas" onClose={onClose}>
      <p className="px-4 pb-2 text-sm text-ash">{FORECAST.condition}. Nine rooms, one descent.</p>
      <div className="px-3">
        {CIRCLES.map((c) => {
          const on = open === c.n;
          return (
            <button
              key={c.n}
              onClick={() => setOpen(on ? null : c.n)}
              className="mb-2 w-full rounded-2xl border border-bone/10 px-4 py-3 text-left"
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-display text-lg text-bone">
                  {c.n} · {c.name}
                </span>
                <span className="text-xs text-accent">{c.air}</span>
              </span>
              {on ? <span className="mt-2 block text-sm text-pretty text-ash">{c.line}</span> : null}
            </button>
          );
        })}
      </div>
    </Activity>
  );
}

function Reliquary({ onClose }: { onClose: () => void }) {
  const captures = useLauncher((s) => s.captures);
  return (
    <Activity title="Reliquary" onClose={onClose}>
      <div className="grid grid-cols-2 gap-2 px-3 pb-6">
        {captures.map((c) => (
          <figure key={c.id} className="overflow-hidden rounded-2xl">
            <img src={`/wallpapers/${c.wall}.jpg`} alt="" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="px-1 py-1 text-xs text-ash">
              Kept {new Date(c.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
            </figcaption>
          </figure>
        ))}
        {WALLPAPERS.map((w) => (
          <figure key={w.id} className="overflow-hidden rounded-2xl">
            <img src={`/wallpapers/${w.id}.jpg`} alt={w.name} className="aspect-[3/4] w-full object-cover" />
            <figcaption className="px-1 py-1 text-xs text-bone">{w.name}</figcaption>
          </figure>
        ))}
      </div>
    </Activity>
  );
}

function Lens({ onClose }: { onClose: () => void }) {
  const wall = useLauncher((s) => s.wallpaper);
  const addCapture = useLauncher((s) => s.addCapture);
  const captures = useLauncher((s) => s.captures);
  const [flash, setFlash] = useState(false);
  const [picked, setPicked] = useState<WallpaperId>(wall);
  function shoot() {
    addCapture(picked);
    setFlash(true);
    navigator.vibrate?.(18);
    window.setTimeout(() => setFlash(false), 140);
  }
  const last = captures[0];
  return (
    <Activity title="Lens" onClose={onClose}>
      <div className="flex h-full flex-col">
        <div className="relative mx-3 min-h-0 flex-1 overflow-hidden rounded-3xl">
          <img src={`/wallpapers/${picked}.jpg`} alt="Viewfinder" className="h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-3 border border-bone/40" />
          {flash ? <div className="absolute inset-0 bg-bone" /> : null}
        </div>
        <div className="flex items-center justify-between px-6 py-5">
          <div className="flex gap-2">
            {WALLPAPERS.map((w) => (
              <button key={w.id} aria-label={w.name} onClick={() => setPicked(w.id)}>
                <img
                  src={`/wallpapers/${w.id}.jpg`}
                  alt=""
                  className={cn("size-12 rounded-xl object-cover", picked === w.id && "ring-2 ring-accent")}
                />
              </button>
            ))}
          </div>
          <button
            aria-label="Capture"
            onClick={shoot}
            className="grid size-16 place-items-center rounded-full border-4 border-bone transition-transform duration-150 active:scale-[0.96]"
          >
            <span className="size-12 rounded-full bg-bone" />
          </button>
          <div className="size-12 overflow-hidden rounded-xl bg-bone/10">
            {last ? <img src={`/wallpapers/${last.wall}.jpg`} alt="Last capture" className="size-full object-cover" /> : null}
          </div>
        </div>
      </div>
    </Activity>
  );
}

function Choir({ onClose }: { onClose: () => void }) {
  const trackId = useLauncher((s) => s.trackId);
  const playing = useLauncher((s) => s.playing);
  const progress = useLauncher((s) => s.progress);
  const chorus = useLauncher((s) => s.chorus);
  const setProgress = useLauncher((s) => s.setProgress);
  const track = TRACKS.find((t) => t.id === trackId) ?? TRACKS[0]!;
  return (
    <Activity title="Choir" onClose={onClose}>
      <div className="flex h-full flex-col px-5 py-4">
        <div className="grid flex-1 place-items-center">
          <div className="w-full max-w-xs text-center">
            <Plate appId="choir" scale="lg" />
            <h2 className="mt-4 font-display text-2xl text-balance text-bone">{track.title}</h2>
            <p className="mt-1 text-sm text-ember">{track.artist}</p>
            <p className="mt-3 text-sm text-pretty text-ash">
              {chorus ? "If you recognize the next note, stop." : "The hymn is shut. The static is still there."}
            </p>
          </div>
        </div>
        <input
          data-no-drag
          aria-label="Hymn position"
          type="range"
          min={0}
          max={100}
          value={Math.round(progress * 100)}
          onChange={(e) => setProgress(Number(e.target.value) / 100)}
          className="w-full"
        />
        <div className="mt-4 flex items-center justify-center gap-4">
          <button aria-label="Previous" onClick={() => stepTrack(-1)} className="grid size-12 place-items-center text-bone">
            <SkipBack />
          </button>
          <button
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => toggleChoir()}
            className="grid size-16 place-items-center rounded-full border border-ember bg-ink text-bone transition-transform duration-150 active:scale-[0.96]"
          >
            {playing ? <Pause /> : <Play />}
          </button>
          <button aria-label="Next" onClick={() => stepTrack(1)} className="grid size-12 place-items-center text-bone">
            <SkipForward />
          </button>
        </div>
        <div className="mt-6 flex flex-col">
          {TRACKS.map((t) => (
            <button
              key={t.id}
              onClick={() => playTrack(t.id)}
              className={cn("flex items-center justify-between py-2 text-left", t.id === trackId ? "text-accent" : "text-bone")}
            >
              <span className="text-sm">{t.title}</span>
              <span className="text-xs text-ash">{t.artist}</span>
            </button>
          ))}
        </div>
      </div>
    </Activity>
  );
}

function Pacts({ onClose }: { onClose: () => void }) {
  const now = useNow();
  if (!now) {
    return (
      <Activity title="Pacts" onClose={onClose}>
        <p className="px-4 text-sm text-ash">Opening the book.</p>
      </Activity>
    );
  }
  const year = now.getFullYear();
  const month = now.getMonth();
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  return (
    <Activity title="Pacts" onClose={onClose}>
      <div className="px-4">
        <p className="font-display text-xl text-bone">
          {now.toLocaleDateString([], { month: "long", year: "numeric" })}
        </p>
        <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs text-ash">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span key={d + i}>{d}</span>
          ))}
          {cells.map((d, i) => {
            if (!d) return <span key={`e${i}`} />;
            const date = new Date(year, month, d);
            const marked = pactOn(date, now).length > 0;
            const today = d === now.getDate();
            return (
              <span
                key={d}
                className={cn(
                  "grid h-9 place-items-center rounded-full tabular-nums",
                  today && "bg-accent text-ink",
                  !today && marked && "text-accent",
                  !today && !marked && "text-bone",
                )}
              >
                {d}
              </span>
            );
          })}
        </div>
        <div className="mt-6 flex flex-col gap-3 pb-6">
          {PACTS.map((p) => (
            <div key={p.id} className="flex gap-3">
              <div className="w-20 shrink-0">
                <p className="text-xs text-accent">{p.dayOffset === 0 ? "Today" : p.dayOffset === 1 ? "Tomorrow" : shiftDay(now, p.dayOffset).toLocaleDateString([], { month: "short", day: "numeric" })}</p>
                <p className="text-xs text-ash tabular-nums">{p.time}</p>
              </div>
              <div>
                <p className="text-sm text-bone">{p.title}</p>
                <p className="text-xs text-ash">{p.where}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Activity>
  );
}

function Sigils({ onClose }: { onClose: () => void }) {
  const style = useLauncher((s) => s.iconStyle);
  const setIconStyle = useLauncher((s) => s.setIconStyle);
  const hidden = useLauncher((s) => s.hidden);
  return (
    <Activity title="Sigils" onClose={onClose}>
      <div className="px-4 pb-8">
        <div className="grid grid-cols-2 gap-2">
          {PACKS.map((p) => (
            <button
              key={p.id}
              onClick={() => setIconStyle(p.id)}
              className={cn(
                "rounded-2xl border px-3 py-3 text-left",
                style === p.id ? "border-accent bg-accent/15" : "border-bone/10",
              )}
            >
              <span className="block text-sm text-bone">{p.name}</span>
              <span className="block text-xs text-ash">{p.line}</span>
            </button>
          ))}
        </div>
        <p className="mt-5 text-xs tracking-widest text-ash uppercase">The pack, on the glass</p>
        <div className="mt-3 grid grid-cols-4 gap-3">
          {APPS.filter((a) => !hidden.includes(a.id)).map((a) => (
            <div key={a.id} className="flex flex-col items-center gap-1">
              <Plate appId={a.id} scale="md" />
              <span className="w-full truncate text-center text-xs text-ash">{a.name}</span>
            </div>
          ))}
        </div>
      </div>
    </Activity>
  );
}

function Ledger({ onClose }: { onClose: () => void }) {
  const cinders = useLauncher((s) => s.cinders);
  const ledger = useLauncher((s) => s.ledger);
  const collect = useLauncher((s) => s.collectTithe);
  return (
    <Activity title="Ledger" onClose={onClose}>
      <div className="px-4">
        <p className="text-xs tracking-widest text-ash uppercase">On the book</p>
        <p className="font-display text-5xl text-bone tabular-nums">{formatNum(cinders)}</p>
        <p className="text-sm text-ash">Cinders. Not coin. Mammon still cares.</p>
        <button
          onClick={() => collect(8 + Math.floor(Math.random() * 33))}
          className="mt-4 h-12 rounded-full bg-accent px-5 text-sm text-ink"
        >
          Collect a tithe
        </button>
        <div className="mt-6 flex flex-col">
          {ledger.map((line) => (
            <div key={line.id} className="flex items-center justify-between border-b border-bone/10 py-3">
              <span className="text-sm text-bone">{line.label}</span>
              <span className={cn("text-sm tabular-nums", line.delta < 0 ? "text-ember" : "text-gold")}>
                {line.delta > 0 ? "+" : ""}
                {line.delta}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Activity>
  );
}

function Edicts({ onClose }: { onClose: () => void }) {
  const notices = useLauncher((s) => s.notices);
  const dismiss = useLauncher((s) => s.dismissNotice);
  return (
    <Activity title="Edicts" onClose={onClose}>
      {notices.length === 0 ? (
        <p className="px-4 text-sm text-ash">Nothing announced. The pit is briefly polite.</p>
      ) : (
        <div className="flex flex-col gap-2 px-3">
          {notices.map((n) => (
            <div key={n.id} className="rounded-2xl border border-bone/10 px-3 py-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-accent">{n.when}</p>
                  <p className="text-sm text-bone">{n.title}</p>
                  <p className="text-sm text-ash">{n.body}</p>
                </div>
                <button aria-label="Dismiss" onClick={() => dismiss(n.id)} className="text-ash">
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Activity>
  );
}

function Scrolls({ onClose }: { onClose: () => void }) {
  const notes = useLauncher((s) => s.notes);
  const add = useLauncher((s) => s.addNote);
  const remove = useLauncher((s) => s.deleteNote);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [writing, setWriting] = useState(false);
  return (
    <Activity
      title="Scrolls"
      onClose={onClose}
      action={
        <button onClick={() => setWriting((v) => !v)} className="px-3 text-sm text-accent">
          {writing ? "Close" : "Inscribe"}
        </button>
      }
    >
      <div className="px-4">
        {writing ? (
          <form
            className="mb-4 flex flex-col gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!title.trim() && !body.trim()) return;
              add(title.trim() || "Untitled", body.trim());
              setTitle("");
              setBody("");
              setWriting(false);
            }}
          >
            <Field value={title} onChange={setTitle} placeholder="Title" />
            <Field value={body} onChange={setBody} placeholder="What should the glass remember?" area />
            <button className="h-11 rounded-full bg-accent text-sm text-ink" type="submit">
              Keep
            </button>
          </form>
        ) : null}
        {notes.length === 0 ? <p className="text-sm text-ash">No scrolls yet.</p> : null}
        {notes.map((n) => (
          <div key={n.id} className="mb-3 rounded-2xl border border-bone/10 px-3 py-3">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-lg text-bone">{n.title}</h3>
              <button aria-label="Burn scroll" onClick={() => remove(n.id)} className="text-ash">
                <Trash2 className="size-4" />
              </button>
            </div>
            <p className="mt-1 text-sm text-pretty text-ash">{n.body}</p>
          </div>
        ))}
      </div>
    </Activity>
  );
}

function Bazaar({ onClose }: { onClose: () => void }) {
  const wallpaper = useLauncher((s) => s.wallpaper);
  const setWallpaper = useLauncher((s) => s.setWallpaper);
  const style = useLauncher((s) => s.iconStyle);
  const setStyle = useLauncher((s) => s.setIconStyle);
  const pages = useLauncher((s) => s.pages);
  const addWidget = useLauncher((s) => s.addWidget);
  const placed = new Set(
    pages.flatMap((p) => p.flatMap((c) => (c.kind === "widget" ? [c.widget] : []))),
  );
  return (
    <Activity title="Bazaar" onClose={onClose}>
      <div className="px-4 pb-8">
        <p className="text-xs tracking-widest text-ash uppercase">Walls</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {WALLPAPERS.map((w) => (
            <button key={w.id} onClick={() => setWallpaper(w.id)} className="text-left">
              <img
                src={`/wallpapers/${w.id}.jpg`}
                alt={w.name}
                className={cn("aspect-[3/4] w-full rounded-2xl object-cover", wallpaper === w.id && "ring-2 ring-accent")}
              />
              <span className="mt-1 block text-xs text-bone">{w.name}</span>
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs tracking-widest text-ash uppercase">Packs</p>
        <div className="mt-2 flex flex-col gap-2">
          {PACKS.map((p) => (
            <button
              key={p.id}
              onClick={() => setStyle(p.id)}
              className="flex items-center justify-between rounded-2xl border border-bone/10 px-3 py-3 text-left"
            >
              <span>
                <span className="block text-sm text-bone">{p.name}</span>
                <span className="text-xs text-ash">{p.line}</span>
              </span>
              <span className="text-xs text-accent">{style === p.id ? "Worn" : "Wear"}</span>
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs tracking-widest text-ash uppercase">Widgets</p>
        <div className="mt-2 flex flex-col gap-2">
          {WIDGETS.map((w) => {
            const on = placed.has(w.id);
            return (
              <button
                key={w.id}
                disabled={on}
                onClick={() => addWidget(0, w.id)}
                className="flex items-center justify-between rounded-2xl border border-bone/10 px-3 py-3 text-left disabled:opacity-60"
              >
                <span>
                  <span className="block text-sm text-bone">{w.name}</span>
                  <span className="text-xs text-ash">{w.blurb}</span>
                </span>
                <span className="text-xs text-accent">{on ? "On home" : "Place"}</span>
              </button>
            );
          })}
        </div>
      </div>
    </Activity>
  );
}

function Wagers({ onClose }: { onClose: () => void }) {
  const [dice, setDice] = useState<[number, number]>([5, 2]);
  const [rolling, setRolling] = useState(false);
  const [line, setLine] = useState("Last throw was five and two. The pit nodded, narrowly.");
  function roll() {
    if (rolling) return;
    setRolling(true);
    let n = 0;
    const id = window.setInterval(() => {
      const a = 1 + Math.floor(Math.random() * 6);
      const b = 1 + Math.floor(Math.random() * 6);
      setDice([a, b]);
      n += 1;
      if (n > 9) {
        window.clearInterval(id);
        setRolling(false);
        const sum = a + b;
        setLine(
          sum === 7
            ? "Seven. The pit nods and pretends it meant to."
            : sum > 7
              ? "The pit favors you. Don't thank it."
              : "The pit takes. Pay it in silence.",
        );
        navigator.vibrate?.(12);
      }
    }, 70);
  }
  return (
    <Activity title="Wagers" onClose={onClose}>
      <div className="flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="flex gap-4">
          {dice.map((d, i) => (
            <div
              key={i}
              className="grid size-24 place-items-center rounded-2xl border border-gold/50 bg-bone font-display text-5xl text-ink tabular-nums"
            >
              {d}
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-xs text-sm text-pretty text-ash">{line}</p>
        <button
          onClick={roll}
          className="mt-6 h-12 rounded-full bg-accent px-8 text-sm text-ink transition-transform duration-150 active:scale-[0.96]"
        >
          {rolling ? "Falling" : "Throw the bones"}
        </button>
      </div>
    </Activity>
  );
}

function Trials({ onClose }: { onClose: () => void }) {
  const trials = useLauncher((s) => s.trials);
  const walk = useLauncher((s) => s.walkCircle);
  return (
    <Activity title="Trials" onClose={onClose}>
      <div className="flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="text-xs tracking-widest text-ash uppercase">Circles walked</p>
        <p className="font-display text-7xl text-bone tabular-nums">{trials}</p>
        <p className="mt-2 max-w-xs text-sm text-ash">A circle is whatever you say it was. The pit does not own a pedometer.</p>
        <button
          onClick={walk}
          className="mt-6 h-12 rounded-full bg-accent px-6 text-sm text-ink transition-transform duration-150 active:scale-[0.96]"
        >
          Claim a circle
        </button>
      </div>
    </Activity>
  );
}

function Vitae({ onClose }: { onClose: () => void }) {
  const humors = useLauncher((s) => s.humors);
  const stir = useLauncher((s) => s.stirHumors);
  const names = ["Blood", "Phlegm", "Choleric", "Melancholy"];
  return (
    <Activity title="Vitae" onClose={onClose}>
      <div className="px-4">
        <p className="text-sm text-ash">Four humors, none of them a diagnosis. Stir them when the day feels wrong.</p>
        <div className="mt-5 flex flex-col gap-4">
          {names.map((name, i) => (
            <div key={name}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-bone">{name}</span>
                <span className="text-ash tabular-nums">{humors[i]}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-bone/10">
                <div className="h-full rounded-full bg-accent" style={{ width: `${humors[i]}%` }} />
              </div>
            </div>
          ))}
        </div>
        <button onClick={stir} className="mt-6 h-12 rounded-full bg-accent px-6 text-sm text-ink">
          Stir the humors
        </button>
      </div>
    </Activity>
  );
}

function Veil({ onClose }: { onClose: () => void }) {
  const veil = useLauncher((s) => s.veil);
  const setVeil = useLauncher((s) => s.setVeil);
  return (
    <Activity title="Veil" onClose={onClose}>
      <div className="px-4">
        <div className="flex items-center justify-between rounded-2xl border border-bone/10 px-4 py-4">
          <div>
            <p className="text-sm text-bone">Silence the badges</p>
            <p className="text-xs text-ash">Until you lift it. The pit can knock later.</p>
          </div>
          <Switch on={veil} label="Veil" onClick={() => setVeil(!veil)} />
        </div>
        <p className="mt-4 text-sm text-pretty text-ash">
          Counts come off the sigils. The edicts stay in their drawer. Nothing is deleted, only unshown.
        </p>
      </div>
    </Activity>
  );
}

function Torch({ onClose }: { onClose: () => void }) {
  const setTorch = useLauncher((s) => s.setTorch);
  useEffect(() => {
    setTorch(true);
    return () => setTorch(false);
  }, [setTorch]);
  function out() {
    setTorch(false);
    onClose();
  }
  return (
    <Activity bare title="Torch" onClose={out}>
      <button
        onClick={out}
        className="torch-face flex h-full w-full flex-col items-center justify-end pb-16"
      >
        <span className="font-display tracking-widest text-ink uppercase">Extinguish</span>
      </button>
    </Activity>
  );
}

function Confessional({ onClose }: { onClose: () => void }) {
  const whispers = useLauncher((s) => s.whispers);
  const add = useLauncher((s) => s.addWhisper);
  const remove = useLauncher((s) => s.deleteWhisper);
  const [body, setBody] = useState("");
  return (
    <Activity title="Confessional" onClose={onClose}>
      <form
        className="px-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!body.trim()) return;
          add(body.trim());
          setBody("");
        }}
      >
        <Field value={body} onChange={setBody} placeholder="Say it once. The glass keeps it." area />
        <button className="mt-2 h-11 rounded-full bg-accent px-5 text-sm text-ink" type="submit">
          Leave it
        </button>
      </form>
      <div className="mt-4 px-4">
        {whispers.length === 0 ? <p className="text-sm text-ash">The booth is empty.</p> : null}
        {whispers.map((w) => (
          <div key={w.id} className="mb-2 flex items-start justify-between gap-3 rounded-2xl bg-bone/5 px-3 py-3">
            <p className="text-sm text-bone">{w.body}</p>
            <button aria-label="Forget" onClick={() => remove(w.id)} className="text-ash">
              <Trash2 className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </Activity>
  );
}

function Coffer({ onClose }: { onClose: () => void }) {
  const [id, setId] = useState<string | null>(null);
  const file = FILES.find((f) => f.id === id);
  return (
    <Activity title={file ? file.folder : "Coffer"} onClose={file ? () => setId(null) : onClose}>
      {file ? (
        <div className="px-5">
          <p className="text-xs text-accent">{file.name}</p>
          <p className="mt-3 text-sm text-pretty text-bone">{file.body}</p>
        </div>
      ) : (
        <div className="px-3">
          {FILES.map((f) => (
            <button key={f.id} onClick={() => setId(f.id)} className="flex w-full flex-col px-2 py-3 text-left">
              <span className="text-xs text-ash">{f.folder}</span>
              <span className="text-sm text-bone">{f.name}</span>
            </button>
          ))}
        </div>
      )}
    </Activity>
  );
}

function Court({ onClose }: { onClose: () => void }) {
  const [id, setId] = useState<string | null>(null);
  const person = COURT.find((c) => c.id === id);
  return (
    <Activity title={person ? person.name : "Court"} onClose={person ? () => setId(null) : onClose}>
      {person ? (
        <div className="px-5">
          <p className="text-xs tracking-widest text-accent uppercase">{person.title}</p>
          <p className="mt-4 font-display text-3xl text-bone">{person.name}</p>
          <p className="mt-3 text-sm text-pretty text-ash">{person.line}</p>
        </div>
      ) : (
        <div className="px-3">
          {COURT.map((c) => (
            <button key={c.id} onClick={() => setId(c.id)} className="flex w-full items-center gap-3 px-2 py-2.5 text-left">
              <Plate appId="court" scale="sm" />
              <span>
                <span className="block text-sm text-bone">{c.name}</span>
                <span className="block text-xs text-ash">{c.title}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </Activity>
  );
}

function Horologe({ onClose }: { onClose: () => void }) {
  const now = useNow(200);
  const omen = now ? omenAt(now) : null;
  const time = now ? now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" }) : "—:—";
  const date = now ? now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) : "";
  const ash = burnedPercent(now);
  return (
    <Activity title="Horologe" onClose={onClose}>
      <div className="flex flex-col items-center px-5 py-4">
        <BurningClock detailed className="size-64" />
        <p className="mt-4 font-display text-2xl text-bone tabular-nums">{time}</p>
        <p className="mt-1 text-sm text-ash">{date}</p>
        <p className="mt-3 text-sm text-ember">{ash}% of this day has burned away</p>
        {omen ? (
          <div className="mt-6 w-full rounded-3xl border border-bone/10 p-4">
            <p className="text-xs tracking-widest text-ash uppercase">Keeping this hour</p>
            <p className="mt-1 font-display text-2xl text-bone">{omen.name}</p>
            <p className="text-xs text-accent">{omen.dominion}</p>
            <p className="mt-2 text-sm text-pretty text-ash">{omen.line}</p>
          </div>
        ) : null}
      </div>
    </Activity>
  );
}

function Strife({ onClose }: { onClose: () => void }) {
  return (
    <Activity title="Strife" onClose={onClose}>
      <WeighingFace spacious />
    </Activity>
  );
}

function Gehenna({ onClose }: { onClose: () => void }) {
  const wallpaper = useLauncher((s) => s.wallpaper);
  const setWallpaper = useLauncher((s) => s.setWallpaper);
  const style = useLauncher((s) => s.iconStyle);
  const setStyle = useLauncher((s) => s.setIconStyle);
  const accent = useLauncher((s) => s.accent);
  const setAccent = useLauncher((s) => s.setAccent);
  const labels = useLauncher((s) => s.showLabels);
  const setLabels = useLauncher((s) => s.setShowLabels);
  const scale = useLauncher((s) => s.iconScale);
  const setScale = useLauncher((s) => s.setIconScale);
  const dock = useLauncher((s) => s.dock);
  const setDockSlot = useLauncher((s) => s.setDockSlot);
  const hidden = useLauncher((s) => s.hidden);
  const restore = useLauncher((s) => s.restoreApp);
  const reset = useLauncher((s) => s.resetHome);
  const [slot, setSlot] = useState<number | null>(null);
  const [armed, setArmed] = useState(false);
  return (
    <Activity title="Gehenna" onClose={onClose}>
      <div className="flex flex-col gap-6 px-4 pb-10">
        <section>
          <h2 className="text-xs tracking-widest text-ash uppercase">Icon pack</h2>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {PACKS.map((p) => (
              <button
                key={p.id}
                onClick={() => setStyle(p.id)}
                className={cn("rounded-2xl border px-3 py-3 text-left", style === p.id ? "border-accent" : "border-bone/10")}
              >
                <span className="block text-sm text-bone">{p.name}</span>
                <span className="text-xs text-ash">{p.line}</span>
              </button>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-xs tracking-widest text-ash uppercase">Wallpaper</h2>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {WALLPAPERS.map((w) => (
              <button key={w.id} onClick={() => setWallpaper(w.id)}>
                <img
                  src={`/wallpapers/${w.id}.jpg`}
                  alt={w.name}
                  className={cn("aspect-[3/4] w-full rounded-2xl object-cover", wallpaper === w.id && "ring-2 ring-accent")}
                />
              </button>
            ))}
          </div>
        </section>
        <section className="flex flex-col gap-3">
          <h2 className="text-xs tracking-widest text-ash uppercase">Glass</h2>
          <div className="flex items-center justify-between">
            <span className="text-sm text-bone">Names under sigils</span>
            <Switch on={labels} label="Show names" onClick={() => setLabels(!labels)} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(["sm", "md", "lg"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setScale(s)}
                className={cn("h-10 rounded-full text-sm", scale === s ? "bg-accent text-ink" : "bg-bone/10 text-bone")}
              >
                {s === "sm" ? "Small" : s === "md" ? "Medium" : "Large"}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(["ember", "gold"] as const).map((a) => (
              <button
                key={a}
                onClick={() => setAccent(a)}
                className={cn("h-10 rounded-full text-sm capitalize", accent === a ? "bg-accent text-ink" : "bg-bone/10 text-bone")}
              >
                {a}
              </button>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-xs tracking-widest text-ash uppercase">Dock</h2>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {dock.map((id, i) => (
              <button key={id + i} onClick={() => setSlot(slot === i ? null : i)} className="flex flex-col items-center gap-1">
                <Plate appId={id} scale="sm" />
              </button>
            ))}
          </div>
          {slot != null ? (
            <div className="mt-3 grid max-h-48 grid-cols-4 gap-2 overflow-y-auto">
              {APPS.filter((a) => !hidden.includes(a.id)).map((a) => (
                <button
                  key={a.id}
                  onClick={() => {
                    setDockSlot(slot, a.id);
                    setSlot(null);
                  }}
                  className="flex flex-col items-center gap-1"
                >
                  <Plate appId={a.id} scale="sm" />
                  <span className="w-full truncate text-center text-xs text-ash">{a.name}</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-ash">Tap a dock sigil, then a replacement.</p>
          )}
        </section>
        {hidden.length > 0 ? (
          <section>
            <h2 className="text-xs tracking-widest text-ash uppercase">Buried</h2>
            {hidden.map((id) => (
              <button key={id} onClick={() => restore(id)} className="flex w-full items-center justify-between py-2">
                <span className="text-sm text-bone">{appById(id)?.name ?? id}</span>
                <span className="text-xs text-accent">Restore</span>
              </button>
            ))}
          </section>
        ) : null}
        <section>
          <h2 className="text-xs tracking-widest text-ash uppercase">Gestures</h2>
          <p className="mt-2 text-sm text-pretty text-ash">
            Swipe across the glass to change pages. Swipe up for every sigil. Pull down from the sky for edicts.
            Press a sigil to move it, bury it, or bind it. This runs in the browser — add it to your home screen and it opens like a launcher.
          </p>
        </section>
        <button
          onClick={() => {
            if (!armed) {
              setArmed(true);
              return;
            }
            reset();
            setArmed(false);
          }}
          className="h-12 rounded-full border border-ember/50 text-sm text-ember"
        >
          {armed ? "Tap again to restore the original pit" : "Restore original home"}
        </button>
      </div>
    </Activity>
  );
}

function Sin({ id, onClose }: { id: string; onClose: () => void }) {
  const copy = SIN_COPY[id]!;
  const app = appById(id)!;
  const marked = useLauncher((s) => s.sinsMarked.includes(id));
  const toggle = useLauncher((s) => s.toggleSin);
  return (
    <Activity title={app.name} onClose={onClose}>
      <div className="flex h-full flex-col px-5 py-2">
        <Plate appId={id} scale="lg" />
        <p className="mt-4 text-xs tracking-widest text-accent uppercase">{copy.patron}</p>
        <h2 className="font-display text-4xl text-bone">{copy.dominion}</h2>
        <p className="mt-4 text-sm text-pretty text-ash">{copy.rite}</p>
        <p className="mt-3 text-sm text-bone">{app.blurb}</p>
        <button
          onClick={() => toggle(id)}
          className={cn("mt-auto mb-6 h-12 rounded-full text-sm", marked ? "bg-bone text-ink" : "bg-accent text-ink")}
        >
          {marked ? "Marked. Tap to forget." : "Mark this one observed"}
        </button>
      </div>
    </Activity>
  );
}
