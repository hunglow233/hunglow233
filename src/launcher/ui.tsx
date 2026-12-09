import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/cn";
import { appById, type IconScale, type IconStyle } from "@/launcher/catalog";
import { Sigil } from "@/launcher/sigils";
import { useLauncher } from "@/launcher/store";

export function formatNum(n: number) {
  return new Intl.NumberFormat("en-US").format(n);
}

export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

export function useNow(ms = 1000) {
  const mounted = useMounted();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return mounted ? now : null;
}

type BatteryState = { level: number; charging: boolean };

export function useBattery(): BatteryState {
  const [state, setState] = useState<BatteryState>({ level: 0.73, charging: false });
  useEffect(() => {
    type Bat = {
      level: number;
      charging: boolean;
      addEventListener: (t: string, cb: () => void) => void;
      removeEventListener: (t: string, cb: () => void) => void;
    };
    const nav = navigator as Navigator & { getBattery?: () => Promise<Bat> };
    if (!nav.getBattery) return;
    let bat: Bat | null = null;
    let dead = false;
    const sync = () => {
      if (!bat || dead) return;
      setState({ level: bat.level, charging: bat.charging });
    };
    void nav.getBattery().then((b) => {
      if (dead) return;
      bat = b;
      sync();
      b.addEventListener("levelchange", sync);
      b.addEventListener("chargingchange", sync);
    });
    return () => {
      dead = true;
      bat?.removeEventListener("levelchange", sync);
      bat?.removeEventListener("chargingchange", sync);
    };
  }, []);
  return state;
}

const PLATE: Record<IconStyle, string> = {
  seal: "plate-seal",
  brand: "plate-brand",
  cinder: "plate-cinder",
  relic: "plate-relic",
};

const SCALE: Record<IconScale, string> = {
  sm: "plate-sm",
  md: "plate-md",
  lg: "plate-lg",
};

export function Plate({
  appId,
  scale,
  badge,
  mini,
}: {
  appId: string;
  scale?: IconScale;
  badge?: number;
  mini?: boolean;
}) {
  const style = useLauncher((s) => s.iconStyle);
  const storeScale = useLauncher((s) => s.iconScale);
  const veil = useLauncher((s) => s.veil);
  const app = appById(appId);
  if (!app) return null;
  const showBadge = !veil && badge != null && badge > 0;
  return (
    <span className={cn("plate", PLATE[style], mini ? "plate-sm" : SCALE[scale ?? storeScale])}>
      <Sigil id={appId} />
      {showBadge ? <span className="badge">{badge > 9 ? "9+" : badge}</span> : null}
    </span>
  );
}

export function useHold(onHold: () => void) {
  const timer = useRef<number | null>(null);
  const start = useRef({ x: 0, y: 0 });
  const held = useRef(false);

  function clear() {
    if (timer.current != null) window.clearTimeout(timer.current);
    timer.current = null;
  }

  return {
    held,
    bind: {
      onPointerDown: (e: React.PointerEvent) => {
        held.current = false;
        start.current = { x: e.clientX, y: e.clientY };
        clear();
        timer.current = window.setTimeout(() => {
          held.current = true;
          onHold();
        }, 460);
      },
      onPointerMove: (e: React.PointerEvent) => {
        const dx = e.clientX - start.current.x;
        const dy = e.clientY - start.current.y;
        if (Math.hypot(dx, dy) > 10) clear();
      },
      onPointerUp: clear,
      onPointerCancel: clear,
      onContextMenu: (e: React.MouseEvent) => {
        e.preventDefault();
        held.current = true;
        onHold();
      },
    },
  };
}

export function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <button className="absolute inset-0 bg-ink/60" aria-label="Close" onClick={onClose} />
      <div className="relative max-h-[78%] overflow-y-auto rounded-t-3xl border border-bone/15 bg-ink-2 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-bone/25" />
        <h2 className="font-display text-lg tracking-wide text-bone">{title}</h2>
        <div className="mt-3 flex flex-col gap-1">{children}</div>
      </div>
    </div>
  );
}

export function SheetRow({
  label,
  detail,
  onClick,
  danger,
}: {
  label: string;
  detail?: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex min-h-12 items-center justify-between gap-3 rounded-2xl px-3 text-left transition-transform duration-150 active:scale-[0.96]",
        danger ? "text-ember" : "text-bone",
      )}
    >
      <span className="text-sm">{label}</span>
      {detail ? <span className="text-xs text-ash">{detail}</span> : null}
    </button>
  );
}

export function Activity({
  title,
  onClose,
  action,
  children,
  bare,
}: {
  title: string;
  onClose: () => void;
  action?: ReactNode;
  children: ReactNode;
  bare?: boolean;
}) {
  return (
    <div className="activity-in absolute inset-0 z-50 flex flex-col bg-ink text-bone">
      {!bare ? (
        <header className="flex shrink-0 items-center gap-1 px-1 pt-[max(0.4rem,env(safe-area-inset-top))] pb-2">
          <button
            onClick={onClose}
            aria-label="Back"
            className="grid size-11 place-items-center rounded-full text-bone transition-transform duration-150 active:scale-[0.96]"
          >
            <ChevronLeft className="size-6" />
          </button>
          <h1 className="min-w-0 flex-1 truncate font-display text-lg tracking-wide">{title}</h1>
          {action}
        </header>
      ) : null}
      <div className={cn("min-h-0 flex-1", bare ? "" : "overflow-y-auto scroll-none")}>{children}</div>
    </div>
  );
}

export function Field({
  value,
  onChange,
  placeholder,
  area,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  area?: boolean;
}) {
  const cls =
    "w-full rounded-2xl border border-bone/15 bg-ink px-3 text-sm text-bone outline-none placeholder:text-ash";
  if (area) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className={cn(cls, "py-3")}
      />
    );
  }
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={cn(cls, "h-12")}
    />
  );
}

export function Switch({
  on,
  label,
  onClick,
}: {
  on: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className={cn("h-7 w-12 shrink-0 rounded-full p-1 transition-colors", on ? "bg-accent" : "bg-bone/20")}
    >
      <span className={cn("block size-5 rounded-full bg-bone transition-transform", on && "translate-x-5")} />
    </button>
  );
}
