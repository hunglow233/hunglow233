import { useId } from "react";
import { Pause, Play, Wifi, WifiOff, Moon, Flame, Volume2, VolumeX, Flashlight } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  FORECAST,
  PACTS,
  TRACKS,
  burnedPercent,
  halfRemaining,
  omenAt,
  pactOn,
  weighWorld,
  widgetSpec,
  type WidgetId,
} from "@/launcher/catalog";
import { useLauncher } from "@/launcher/store";
import { pauseChoir, toggleChoir } from "@/launcher/playback";
import { formatNum, useBattery, useHold, useNow } from "@/launcher/ui";

function clockLabel(now: Date | null) {
  if (!now) return "Analog clock";
  const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return `${time}. ${burnedPercent(now)} percent of the day has burned away`;
}

export function BurningClock({ className, detailed }: { className?: string; detailed?: boolean }) {
  const now = useNow(200);
  const uid = useId().replace(/:/g, "");
  const h = now ? now.getHours() : 0;
  const m = now ? now.getMinutes() : 0;
  const s = now ? now.getSeconds() + now.getMilliseconds() / 1000 : 0;
  const hourAngle = ((h % 12) + m / 60) * 30;
  const minAngle = (m + s / 60) * 6;
  const secAngle = s * 6;
  const frac = (h * 3600 + m * 60 + s) / 86400;
  const r = 40;
  const circ = 2 * Math.PI * r;
  const dash = circ * frac;
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={clockLabel(now)}>
      <defs>
        <radialGradient id={`${uid}-face`} cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#3a241c" />
          <stop offset="100%" stopColor="#100807" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="#1a100c" stroke="var(--color-gold)" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="38" fill={`url(#${uid}-face)`} />
      {pie(frac, 36) ? <path d={pie(frac, 36)} fill="color-mix(in oklab, var(--color-ember) 42%, #140806)" /> : null}
      {[0.16, 0.34, 0.52, 0.7, 0.86]
        .filter((t) => t < frac)
        .map((t) => (
          <line
            key={t}
            x1="50"
            y1="50"
            x2="50"
            y2="24"
            stroke="var(--color-ember)"
            strokeOpacity="0.45"
            strokeWidth="0.45"
            transform={`rotate(${t * 360} 50 50)`}
          />
        ))}
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="color-mix(in oklab, var(--color-bone) 22%, transparent)"
        strokeWidth="3.2"
      />
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="var(--color-ember)"
        strokeWidth="3.2"
        strokeDasharray={`${Math.max(dash, 0.01)} ${circ}`}
        transform="rotate(-90 50 50)"
      />
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1="50"
          y1="14"
          x2="50"
          y2={i % 3 === 0 ? 19 : 16.5}
          stroke="var(--color-gold)"
          strokeWidth={i % 3 === 0 ? 1.5 : 0.7}
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
      {detailed ? (
        <g fill="var(--color-gold)" fontFamily="var(--font-display)" fontSize="5" textAnchor="middle">
          <text x="50" y="26">
            XII
          </text>
          <text x="76" y="52">
            III
          </text>
          <text x="50" y="80">
            VI
          </text>
          <text x="24" y="52">
            IX
          </text>
        </g>
      ) : null}
      <g transform={`rotate(${hourAngle} 50 50)`}>
        <line x1="50" y1="52" x2="50" y2="30" stroke="var(--color-bone)" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g transform={`rotate(${minAngle} 50 50)`}>
        <line x1="50" y1="54" x2="50" y2="22" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <g transform={`rotate(${secAngle} 50 50)`}>
        <line x1="50" y1="58" x2="50" y2="18" stroke="var(--color-ember)" strokeWidth="0.7" />
        <circle cx="50" cy="18" r="1.15" fill="var(--color-gold)" />
      </g>
      <g transform={`rotate(${frac * 360} 50 50)`}>
        <g className="fuse-flame">
          <path d="M50 7.2c1.7 2.4 2.6 3.8 2.6 5.4 0 1.7-1.2 2.8-2.6 2.8s-2.6-1.1-2.6-2.8c0-1.6.9-3 2.6-5.4z" fill="var(--color-ember)" />
          <path d="M50 10.4c.7 1 .9 1.5.9 2.1 0 .7-.4 1.2-.9 1.2s-.9-.5-.9-1.2c0-.6.2-1.1.9-2.1z" fill="var(--color-gold)" />
        </g>
      </g>
      <circle cx="50" cy="50" r="2.3" fill="var(--color-gold)" />
      <circle cx="50" cy="50" r="1" fill="var(--color-ember)" />
    </svg>
  );
}

function pie(frac: number, radius: number) {
  if (frac <= 0.004) return "";
  if (frac >= 0.999) {
    return `M50 ${50 - radius} a${radius} ${radius} 0 1 1 0 ${radius * 2} a${radius} ${radius} 0 1 1 0-${radius * 2}`;
  }
  const a = frac * Math.PI * 2;
  const x = 50 + Math.sin(a) * radius;
  const y = 50 - Math.cos(a) * radius;
  const large = frac > 0.5 ? 1 : 0;
  return `M50 50 L50 ${50 - radius} A${radius} ${radius} 0 ${large} 1 ${x} ${y} Z`;
}

export function WeighingFace({ spacious }: { spacious?: boolean }) {
  const now = useNow(1000);
  if (!now) {
    return <p className="p-3 text-xs tracking-widest text-ash uppercase">The scale is listening</p>;
  }
  const weigh = weighWorld(now);
  const left = halfRemaining(now);
  const readout =
    weigh.delta === 0 ? "Even" : weigh.delta > 0 ? `+${weigh.delta} God` : `−${Math.abs(weigh.delta)} Satan`;
  return (
    <div className={cn("flex h-full flex-col", spacious ? "gap-4 px-4 py-2 pb-8" : "gap-1.5 p-2.5")}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xs tracking-widest text-ash uppercase">The weighing</p>
        <p className="text-xs text-ash tabular-nums">
          {weigh.struck} · holds until {weigh.holds}
        </p>
      </div>
      <Battle god={weigh.god} tall={spacious} />
      <div className="relative h-2 overflow-hidden rounded-full bg-ink">
        <div className="absolute inset-y-0 left-0 bg-gold" style={{ width: `${weigh.god}%` }} />
        <div className="absolute inset-y-0 right-0 bg-ember" style={{ width: `${weigh.satan}%` }} />
        <div className="absolute inset-y-0 w-px bg-bone" style={{ left: `${weigh.god}%` }} />
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xs tracking-widest text-gold uppercase">God {weigh.god}</p>
        <p className={cn("font-display leading-none text-bone tabular-nums", spacious ? "text-3xl" : "text-lg")}>{readout}</p>
        <p className="text-xs tracking-widest text-ember uppercase">Satan {weigh.satan}</p>
      </div>
      {spacious ? (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-pretty text-ash">{weigh.verdict}</p>
          <p className="text-xs text-ash">
            Struck at {weigh.struck.toLowerCase()}. Next weighing at {weigh.holds} · {left} left. The figure does not move between.
          </p>
          {weigh.hearths.map((hearth) => (
            <div key={hearth.id} className="grid grid-cols-[4.5rem_1fr_2rem] items-center gap-2">
              <span className="text-sm text-bone">{hearth.name}</span>
              <span className="relative h-2 overflow-hidden rounded-full bg-ink">
                <span className="absolute inset-y-0 left-0 bg-gold" style={{ width: `${hearth.god}%` }} />
                <span className="absolute inset-y-0 right-0 bg-ember" style={{ width: `${100 - hearth.god}%` }} />
              </span>
              <span className="text-right text-xs text-ash tabular-nums">{hearth.god}</span>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-6 gap-1">
            {weigh.hearths.map((hearth) => (
              <div key={hearth.id} className="min-w-0" title={hearth.name}>
                <div className="relative h-3.5 overflow-hidden rounded-sm bg-ink">
                  <div className="absolute inset-y-0 left-0 bg-gold" style={{ width: `${hearth.god}%` }} />
                  <div className="absolute inset-y-0 right-0 bg-ember" style={{ width: `${100 - hearth.god}%` }} />
                </div>
                <p className="mt-0.5 truncate text-center text-xs text-ash">{hearth.short}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-pretty text-ash">{weigh.line}</p>
          <p className="text-xs text-ember">
            {left} until {weigh.holds}. The pans do not move between weighings.
          </p>
        </>
      )}
    </div>
  );
}

function Battle({ god, tall }: { god: number; tall?: boolean }) {
  const tilt = (50 - god) * 0.32;
  return (
    <svg viewBox="0 0 320 72" className={tall ? "h-28 w-full" : "h-11 w-full"} aria-hidden>
      <line x1="160" y1="14" x2="160" y2="58" stroke="color-mix(in oklab, var(--color-bone) 35%, transparent)" strokeWidth="1.2" />
      <g transform={`rotate(${tilt} 160 22)`}>
        <line x1="36" y1="22" x2="284" y2="22" stroke="var(--color-bone)" strokeWidth="1.6" />
        <g transform="translate(48 22)">
          <line x1="0" y1="0" x2="0" y2="16" stroke="var(--color-gold)" strokeWidth="1" />
          <path d="M-16 16h32l-4 14h-24z" fill="color-mix(in oklab, var(--color-gold) 70%, var(--color-ink))" />
        </g>
        <g transform="translate(272 22)">
          <line x1="0" y1="0" x2="0" y2="16" stroke="var(--color-ember)" strokeWidth="1" />
          <path d="M-16 16h32l-6 16h-20z" fill="#2a100c" stroke="var(--color-ember)" strokeWidth="1" />
        </g>
      </g>
      <circle cx="160" cy="22" r="3" fill="var(--color-ember)" />
    </svg>
  );
}

export function WidgetFace({
  id,
  page,
  index,
  onOpen,
  onHold,
}: {
  id: WidgetId;
  page: number;
  index: number;
  onOpen?: () => void;
  onHold: () => void;
}) {
  const hold = useHold(onHold);
  return (
    <div
      className="panel h-full min-w-0 overflow-hidden"
      {...hold.bind}
      onClick={(e) => {
        if (hold.held.current) return;
        if ((e.target as HTMLElement).closest("button")) return;
        onOpen?.();
      }}
    >
      {id === "horologe" ? <Horologe /> : null}
      {id === "firmament" ? <Firmament /> : null}
      {id === "pyre" ? <Pyre /> : null}
      {id === "pacts" ? <PactsWidget /> : null}
      {id === "choir" ? <ChoirWidget /> : null}
      {id === "omen" ? <OmenWidget /> : null}
      {id === "rites" ? <QuickRites tall /> : null}
      {id === "tithe" ? <Tithe /> : null}
      {id === "strife" ? <WeighingFace /> : null}
      <span className="sr-only">
        Widget on page {page + 1}, slot {index + 1}
      </span>
    </div>
  );
}

function Horologe() {
  const now = useNow(1000);
  const ash = burnedPercent(now);
  const omen = now ? omenAt(now) : null;
  const date = now
    ? now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
    : "The hour is listening";
  const time = now ? now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "—:—";
  const sec = now ? String(now.getSeconds()).padStart(2, "0") : "—";
  const left = now ? untilMidnight(now) : "—";
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="flex min-h-0 items-center gap-3">
        <BurningClock className="size-[5.4rem] shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-xs tracking-widest text-ash uppercase">Horologe</p>
            <p className="text-xs text-ember tabular-nums">{sec}s</p>
          </div>
          <p className="font-display text-3xl leading-none text-bone tabular-nums">{time}</p>
          <p className="mt-1 text-xs text-ash">{date}</p>
          <p className="text-xs text-ember">{now ? sirenLine(now) : "Listening"}</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 border-t border-bone/10 pt-2">
        <Readout k="Burned" v={`${ash}%`} />
        <Readout k="Until dark" v={left} />
        <Readout k="This hour" v={omen?.name ?? "—"} />
      </div>
      <p className="line-clamp-2 text-xs text-pretty text-ash">
        {omen ? `${omen.dominion}. ${omen.line}` : "The radio is quiet. Do not trust that."}
      </p>
    </div>
  );
}

function sirenLine(now: Date) {
  const h = now.getHours();
  if (h < 5) return "The siren prefers this hour";
  if (h >= 17 && h < 21) return "This is when it usually starts";
  return "The siren has not started";
}

function untilMidnight(now: Date) {
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const mins = Math.max(0, Math.round((end.getTime() - now.getTime()) / 60000));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function Readout({ k, v }: { k: string; v: string }) {
  return (
    <div className="min-w-0">
      <p className="text-xs tracking-widest text-ash uppercase">{k}</p>
      <p className="truncate text-sm text-bone tabular-nums">{v}</p>
    </div>
  );
}

function Firmament() {
  const peak = Math.max(...FORECAST.hours.map((h) => h.t), 1);
  return (
    <div className="flex h-full flex-col justify-between gap-1.5 p-3">
      <div>
        <p className="text-xs tracking-widest text-ash uppercase">{FORECAST.place}</p>
        <div className="mt-1 flex items-end justify-between gap-2">
          <p className="font-display text-xl leading-none text-bone">{FORECAST.condition}</p>
          <p className="font-display text-3xl leading-none text-accent tabular-nums">
            {FORECAST.temp}
            <span className="text-base">m</span>
          </p>
        </div>
      </div>
      <div className="flex h-12 items-end justify-between gap-1">
        {FORECAST.hours.map((h) => (
          <div key={h.h} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <div className="flex w-full flex-1 items-end">
              <div
                className="w-full rounded-sm bg-ember/80"
                style={{ height: `${Math.max(12, (h.t / peak) * 100)}%` }}
              />
            </div>
            <p className="text-xs text-ash">{h.h}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-pretty text-ash">{FORECAST.line}</p>
      <p className="text-xs text-ember">{FORECAST.air}</p>
    </div>
  );
}

function Pyre() {
  const bat = useBattery();
  const pct = Math.round(bat.level * 100);
  const blocks = Math.round(pct / 10);
  const band =
    pct >= 80 ? "Signal holding" : pct >= 40 ? "Thinning. Stay on the lit side." : "Under a fifth. Leave the street.";
  return (
    <div className="flex h-full flex-col justify-between gap-1.5 p-3">
      <div className="flex items-center justify-between">
        <p className="text-xs tracking-widest text-ash uppercase">The radio</p>
        <Flame className="size-4 text-accent" />
      </div>
      <div>
        <p className="font-display text-4xl leading-none text-bone tabular-nums">{pct}%</p>
        <p className="mt-1 text-xs text-ember">{bat.charging ? "Drinking from the wall" : "Not drinking"}</p>
      </div>
      <div className="flex gap-0.5">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className={cn("h-2 flex-1 rounded-sm", i < blocks ? "bg-ember" : "bg-bone/15")} />
        ))}
      </div>
      <p className="text-xs text-bone">{band}</p>
      <p className="text-xs text-ash">When this dies, you will not hear them.</p>
    </div>
  );
}

function PactsWidget() {
  const now = useNow();
  const today = now ? pactOn(now, now) : [];
  const queue = [...PACTS].sort((a, b) => a.dayOffset - b.dayOffset || a.time.localeCompare(b.time));
  return (
    <div className="flex h-full flex-col p-3">
      <div className="flex items-baseline justify-between">
        <p className="text-xs tracking-widest text-ash uppercase">Do not miss</p>
        <p className="text-xs text-ember tabular-nums">{today.length} today</p>
      </div>
      <div className="mt-2 flex flex-1 flex-col gap-1.5">
        {queue.slice(0, 4).map((p) => (
          <div key={p.id} className="grid grid-cols-[4.2rem_1fr] gap-x-2">
            <span className="text-xs text-accent tabular-nums">{p.dayOffset === 0 ? p.time : dayLabel(p.dayOffset)}</span>
            <span className="min-w-0">
              <span className="block truncate text-sm text-bone">{p.title}</span>
              <span className="block truncate text-xs text-ash">{p.where}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function dayLabel(offset: number) {
  if (offset === 1) return "Tomorrow";
  return `+${offset}d`;
}

function ChoirWidget() {
  const trackId = useLauncher((s) => s.trackId);
  const playing = useLauncher((s) => s.playing);
  const progress = useLauncher((s) => s.progress);
  const chorus = useLauncher((s) => s.chorus);
  const index = Math.max(0, TRACKS.findIndex((t) => t.id === trackId));
  const track = TRACKS[index] ?? TRACKS[0]!;
  const next = TRACKS[(index + 1) % TRACKS.length]!;
  const live = playing && chorus;
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="flex items-center gap-3">
        <span className={cn("radio", live && "radio-live")} aria-hidden>
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs tracking-widest text-ash uppercase">{live ? "Receiving" : chorus ? "Dead air" : "Shut in"}</p>
          <p className="truncate font-display text-lg leading-tight text-bone">{chorus ? track.title : "The hymn is shut in"}</p>
          <p className="truncate text-xs text-ember">
            {track.artist} · {track.hz} Hz
          </p>
        </div>
        <button
          aria-label={playing ? "Pause" : "Play"}
          data-no-drag
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => toggleChoir()}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-ember/70 bg-ink text-bone transition-transform duration-150 active:scale-[0.96]"
        >
          {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
        </button>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-bone/15">
        <div className="h-full bg-ember" style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <p className="min-w-0 truncate text-ash">
          Next · <span className="text-bone">{next.title}</span>
        </p>
        <p className="shrink-0 text-ember tabular-nums">{next.hz} Hz</p>
      </div>
      <p className="text-xs text-ash">{live ? "If you know the next note, stop." : "The static is still there. It is not empty."}</p>
    </div>
  );
}

function OmenWidget() {
  const now = useNow();
  const omen = now ? omenAt(now) : null;
  const next = now ? omenAt(new Date(now.getTime() + 60 * 60 * 1000)) : null;
  return (
    <div className="flex h-full flex-col justify-between gap-2 p-3">
      <div>
        <p className="text-xs tracking-widest text-ash uppercase">Keeping this hour</p>
        <p className="mt-1 font-display text-xl leading-tight text-bone">{omen?.name ?? "—"}</p>
        <p className="text-xs text-ember">{omen?.dominion ?? ""}</p>
      </div>
      <p className="text-xs text-pretty text-ash">{omen?.line ?? "The radio is quiet. Do not trust that."}</p>
      <div className="border-t border-bone/10 pt-2">
        <p className="text-xs tracking-widest text-ash uppercase">Next hour</p>
        <p className="truncate text-sm text-bone">{next ? `${next.name} · ${next.dominion}` : "—"}</p>
      </div>
    </div>
  );
}

export function QuickRites({ tall }: { tall?: boolean }) {
  const torch = useLauncher((s) => s.torch);
  const veil = useLauncher((s) => s.veil);
  const tether = useLauncher((s) => s.tether);
  const chorus = useLauncher((s) => s.chorus);
  const setTorch = useLauncher((s) => s.setTorch);
  const setVeil = useLauncher((s) => s.setVeil);
  const setTether = useLauncher((s) => s.setTether);
  const setChorus = useLauncher((s) => s.setChorus);
  const tiles = [
    { id: "torch", on: torch, label: "Torch", state: torch ? "Lit" : "Out", icon: Flashlight, toggle: () => setTorch(!torch) },
    { id: "veil", on: veil, label: "Veil", state: veil ? "Down" : "Up", icon: Moon, toggle: () => setVeil(!veil) },
    {
      id: "tether",
      on: tether,
      label: "Tether",
      state: tether ? "Held" : "Cut",
      icon: tether ? Wifi : WifiOff,
      toggle: () => setTether(!tether),
    },
    {
      id: "chorus",
      on: chorus,
      label: "Chorus",
      state: chorus ? "Open" : "Shut",
      icon: chorus ? Volume2 : VolumeX,
      toggle: () => {
        if (chorus) pauseChoir();
        setChorus(!chorus);
      },
    },
  ];
  return (
    <div className={cn("flex h-full flex-col", tall ? "gap-2 p-2" : "")}>
      <div className={cn("grid gap-1.5", tall ? "min-h-0 flex-1 grid-cols-2" : "grid-cols-4")}>
        {tiles.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              aria-pressed={t.on}
              data-no-drag
              onPointerDown={(e) => e.stopPropagation()}
              onClick={t.toggle}
              className={cn(
                "flex flex-col items-start justify-between rounded-xl px-2 py-1.5 text-left transition-transform duration-150 active:scale-[0.96]",
                t.on ? "bg-accent text-ink" : "bg-bone/10 text-bone",
              )}
            >
              <Icon className="size-4" />
              <span>
                <span className="block text-xs">{t.label}</span>
                {tall ? <span className="block text-xs opacity-70">{t.state}</span> : null}
              </span>
            </button>
          );
        })}
      </div>
      {tall ? <p className="px-1 text-xs text-ash">Four switches. Chorus is the one that sings.</p> : null}
    </div>
  );
}

function Tithe() {
  const cinders = useLauncher((s) => s.cinders);
  const ledger = useLauncher((s) => s.ledger);
  return (
    <div className="flex h-full flex-col gap-1.5 p-3">
      <div className="flex items-baseline justify-between">
        <p className="text-xs tracking-widest text-ash uppercase">What you owe</p>
        <p className="text-xs text-ash">{ledger.length} lines</p>
      </div>
      <p className="font-display text-3xl leading-none text-bone tabular-nums">{formatNum(cinders)}</p>
      <div className="flex flex-1 flex-col justify-end gap-1">
        {ledger.slice(0, 3).map((line) => (
          <div key={line.id} className="flex items-baseline justify-between gap-2">
            <span className="min-w-0 truncate text-xs text-ash">{line.label}</span>
            <span className={cn("shrink-0 text-xs tabular-nums", line.delta < 0 ? "text-ember" : "text-bone")}>
              {line.delta > 0 ? "+" : ""}
              {line.delta}
            </span>
          </div>
        ))}
        {ledger.length === 0 ? <p className="text-xs text-ash">The book is quiet. That is not forgiveness.</p> : null}
      </div>
    </div>
  );
}

export function widgetSpan(id: WidgetId) {
  const spec = widgetSpec(id);
  const cols = spec.w === 4 ? "col-span-4" : "col-span-2";
  const rows = spec.h >= 4 ? "row-span-4" : spec.h === 3 ? "row-span-3" : "row-span-2";
  return `${cols} ${rows}`;
}
