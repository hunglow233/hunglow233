import { useEffect, useRef, useState } from "react";
import { Battery, BatteryCharging, Moon, Search, Wifi, WifiOff, X } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  APPS,
  CATEGORIES,
  WALLPAPERS,
  WIDGETS,
  appById,
  pactOn,
  widgetSpec,
  type Category,
  type HomeCell,
} from "@/launcher/catalog";
import { tickChoir } from "@/launcher/playback";
import { foldersIn, isOnHome, useLauncher } from "@/launcher/store";
import { ActivityHost } from "@/launcher/activities";
import { Plate, Sheet, SheetRow, useBattery, useHold, useNow } from "@/launcher/ui";
import { Sigil } from "@/launcher/sigils";
import { BurningClock, QuickRites, WidgetFace, widgetSpan } from "@/launcher/widgets";

type Menu =
  | { type: "app"; appId: string; page?: number; index?: number }
  | { type: "widget"; page: number; index: number }
  | { type: "home" }
  | { type: "dock"; slot: number }
  | { type: "info"; appId: string };

export function Launcher() {
  const wallpaper = useLauncher((s) => s.wallpaper);
  const accent = useLauncher((s) => s.accent);
  const pages = useLauncher((s) => s.pages);
  const dock = useLauncher((s) => s.dock);
  const hidden = useLauncher((s) => s.hidden);
  const showLabels = useLauncher((s) => s.showLabels);
  const hintSeen = useLauncher((s) => s.hintSeen);
  const setHintSeen = useLauncher((s) => s.setHintSeen);
  const threads = useLauncher((s) => s.threads);
  const notices = useLauncher((s) => s.notices);
  const veil = useLauncher((s) => s.veil);
  const tether = useLauncher((s) => s.tether);
  const playing = useLauncher((s) => s.playing);
  const setWallpaper = useLauncher((s) => s.setWallpaper);
  const pin = useLauncher((s) => s.pin);
  const unpin = useLauncher((s) => s.unpin);
  const hideApp = useLauncher((s) => s.hideApp);
  const addWidget = useLauncher((s) => s.addWidget);
  const removeAt = useLauncher((s) => s.removeAt);
  const makeFolder = useLauncher((s) => s.makeFolder);
  const addToFolder = useLauncher((s) => s.addToFolder);
  const dismissNotice = useLauncher((s) => s.dismissNotice);

  const [page, setPage] = useState(0);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [shade, setShade] = useState(false);
  const [app, setApp] = useState<string | null>(null);
  const [folderId, setFolderId] = useState<string | null>(null);
  const [menu, setMenu] = useState<Menu | null>(null);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<"all" | Category>("all");

  const now = useNow();
  const battery = useBattery();
  const layer = useRef<HTMLDivElement>(null);
  const origin = useRef<{ x: number; y: number; localY: number; empty: boolean } | null>(null);
  const lock = useRef<"x" | "y" | null>(null);
  const suppress = useRef(false);
  const holdTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => tickChoir(), 1000);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (app) setApp(null);
        else if (menu) setMenu(null);
        else if (folderId) setFolderId(null);
        else if (drawer) setDrawer(false);
        else if (shade) setShade(false);
        return;
      }
      if (app || drawer || shade || menu || folderId) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") setPage((p) => Math.min(pages.length - 1, p + 1));
      if (e.key === "ArrowLeft") setPage((p) => Math.max(0, p - 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [app, drawer, shade, menu, folderId, pages.length]);

  const gestures = !app && !drawer && !shade && !menu && !folderId;
  const badges: Record<string, number> = {
    missives: threads.filter((t) => t.unread).length,
    edicts: notices.length,
    pacts: now ? pactOn(now, now).length : 0,
  };

  function clearHold() {
    if (holdTimer.current != null) window.clearTimeout(holdTimer.current);
    holdTimer.current = null;
  }

  function openApp(id: string) {
    setApp(id);
    setDrawer(false);
    setShade(false);
    setFolderId(null);
    setMenu(null);
  }

  function openDrawer() {
    setDrawer(true);
    setShade(false);
    setHintSeen();
  }

  function onPointerDown(e: React.PointerEvent) {
    if (!gestures) return;
    if ((e.target as HTMLElement).closest("[data-no-drag], input, textarea")) return;
    const top = layer.current?.getBoundingClientRect().top ?? 0;
    const empty = !(e.target as HTMLElement).closest("button");
    origin.current = { x: e.clientX, y: e.clientY, localY: e.clientY - top, empty };
    lock.current = null;
    setDragging(true);
    clearHold();
    if (empty) {
      holdTimer.current = window.setTimeout(() => {
        suppress.current = true;
        setMenu({ type: "home" });
      }, 520);
    }
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!origin.current) return;
    const ox = e.clientX - origin.current.x;
    const oy = e.clientY - origin.current.y;
    if (!lock.current) {
      if (Math.hypot(ox, oy) < 12) return;
      lock.current = Math.abs(ox) > Math.abs(oy) ? "x" : "y";
      clearHold();
    }
    if (lock.current === "x") {
      const atStart = page === 0 && ox > 0;
      const atEnd = page === pages.length - 1 && ox < 0;
      setDx(atStart || atEnd ? ox * 0.35 : ox);
      if (Math.abs(ox) > 16) suppress.current = true;
    }
  }

  function onPointerUp(e: React.PointerEvent) {
    if (!origin.current) return;
    const ox = e.clientX - origin.current.x;
    const oy = e.clientY - origin.current.y;
    const localY = origin.current.localY;
    const height = layer.current?.clientHeight ?? 1;
    if (lock.current === "x") {
      if (ox < -56) setPage((p) => Math.min(pages.length - 1, p + 1));
      else if (ox > 56) setPage((p) => Math.max(0, p - 1));
    } else if (lock.current === "y" && oy < -64 && localY > height * 0.42) {
      openDrawer();
    } else if (lock.current === "y" && oy > 56 && localY < 72) {
      setShade(true);
    }
    origin.current = null;
    lock.current = null;
    setDx(0);
    setDragging(false);
    clearHold();
    window.setTimeout(() => {
      suppress.current = false;
    }, 40);
  }

  const count = pages.length;
  const pct = -page * (100 / count);
  const time = now
    ? now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
    : "—:—";
  const folder = folderId
    ? pages.flatMap((p) => p).find((c) => c.kind === "folder" && c.id === folderId)
    : null;
  const folderCell = folder && folder.kind === "folder" ? folder : null;

  const q = query.trim().toLowerCase();
  const drawerApps = APPS.filter((a) => !hidden.includes(a.id))
    .filter((a) => (q ? a.name.toLowerCase().includes(q) : cat === "all" || a.category === cat))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="stage">
      <main className="device" data-accent={accent} aria-label="Gehenna launcher">
        <img
          src={`/wallpapers/${wallpaper}.jpg`}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="vignette pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className={`mote mote-${i}`} />
          ))}
        </div>

        <div className="relative z-10 flex h-full flex-col">
          <button
            onClick={() => setShade(true)}
            className="flex h-11 shrink-0 items-center justify-between px-4 pt-[max(0.25rem,env(safe-area-inset-top))] text-xs text-bone tabular-nums"
            aria-label="Open edicts"
          >
            <span className="font-medium">{time}</span>
            <span className="flex items-center gap-2">
              {veil ? <Moon className="size-3.5" /> : null}
              {tether ? <Wifi className="size-3.5" /> : <WifiOff className="size-3.5 text-ash" />}
              {battery.charging ? <BatteryCharging className="size-4" /> : <Battery className="size-4" />}
              <span>{Math.round(battery.level * 100)}</span>
            </span>
          </button>

          <div
            ref={layer}
            className="flex min-h-0 flex-1 flex-col"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onClickCapture={(e) => {
              if (suppress.current) {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
          >
            <div className="relative min-h-0 flex-1 touch-none overflow-hidden">
              <div
                className="flex h-full"
                style={{
                  width: `${count * 100}%`,
                  transform: `translate3d(calc(${pct}% + ${dx}px), 0, 0)`,
                  transition: dragging ? "none" : "transform 220ms cubic-bezier(0.2, 0, 0, 1)",
                }}
              >
                {pages.map((cells, pageIndex) => (
                  <section
                    key={pageIndex}
                    className="h-full overflow-y-auto scroll-none px-2.5 pt-1"
                    style={{ width: `${100 / count}%` }}
                  >
                    <div className="home-grid">
                      {cells.map((cell, index) => (
                        <Cell
                          key={index}
                          cell={cell}
                          page={pageIndex}
                          index={index}
                          labels={showLabels}
                          badge={badges}
                          onOpenApp={openApp}
                          onOpenFolder={setFolderId}
                          onHoldApp={(appId) => setMenu({ type: "app", appId, page: pageIndex, index })}
                          onHoldWidget={() => setMenu({ type: "widget", page: pageIndex, index })}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>

            {!hintSeen ? (
              <p className="pb-1 text-center text-xs text-bone/80">Swipe up for every sigil</p>
            ) : null}

            <div className="flex justify-center gap-1 py-1">
              {pages.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Page ${i + 1}`}
                  aria-current={i === page}
                  onClick={() => setPage(i)}
                  className="grid h-6 w-6 place-items-center"
                >
                  <span className={cn("h-1.5 rounded-full", i === page ? "w-5 bg-accent" : "w-1.5 bg-bone/40")} />
                </button>
              ))}
            </div>

            <div className="grid shrink-0 grid-cols-5 px-2 pb-[max(0.6rem,env(safe-area-inset-bottom))]">
              {dock.map((id, slot) => (
                <DockIcon
                  key={`${id}-${slot}`}
                  appId={id}
                  badge={badges[id] ?? 0}
                  onOpen={() => openApp(id)}
                  onHold={() => setMenu({ type: "dock", slot })}
                />
              ))}
            </div>
          </div>

          <div
            className={cn(
              "absolute inset-0 z-20 flex flex-col bg-ink transition-transform duration-200",
              shade ? "translate-y-0" : "pointer-events-none -translate-y-full",
            )}
          >
            <div className="px-4 pt-[max(0.8rem,env(safe-area-inset-top))]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <BurningClock className="size-20 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display text-2xl text-bone tabular-nums">{time}</p>
                    <p className="text-sm text-ash">
                      {now
                        ? now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })
                        : "Edicts"}
                    </p>
                    <p className="text-xs text-ember tabular-nums">
                      {now ? `${Math.round(((now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) / 86400) * 100)}% of the day is ash` : "The day is listening"}
                    </p>
                  </div>
                </div>
                <button onClick={() => setShade(false)} className="mb-1 shrink-0 text-sm text-ash">
                  Close
                </button>
              </div>
              <div className="mt-4">
                <QuickRites />
              </div>
            </div>
            <div className="mt-4 min-h-0 flex-1 overflow-y-auto px-4 pb-8">
              {notices.length === 0 ? (
                <p className="text-sm text-ash">No edicts. The pit is briefly quiet.</p>
              ) : (
                notices.map((n) => (
                  <div key={n.id} className="mb-2 rounded-2xl border border-bone/10 bg-ink-2 px-3 py-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-accent">{n.when}</p>
                        <p className="text-sm text-bone">{n.title}</p>
                        <p className="text-sm text-ash">{n.body}</p>
                      </div>
                      <button aria-label="Dismiss edict" onClick={() => dismissNotice(n.id)} className="text-ash">
                        <X className="size-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div
            className={cn(
              "absolute inset-0 z-30 flex flex-col bg-ink transition-transform duration-200",
              drawer ? "translate-y-0" : "pointer-events-none translate-y-full",
            )}
          >
            <div className="px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-bone/30" />
              <div className="flex items-center gap-2 rounded-full border border-bone/15 bg-ink-2 px-3">
                <Search className="size-4 text-ash" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Seek a sigil"
                  aria-label="Seek a sigil"
                  suppressHydrationWarning
                  className="h-11 w-full bg-transparent text-sm text-bone outline-none placeholder:text-ash"
                />
                {query ? (
                  <button aria-label="Clear search" onClick={() => setQuery("")} className="text-ash">
                    <X className="size-4" />
                  </button>
                ) : null}
              </div>
              {q ? null : (
                <div className="mt-3 flex gap-2 overflow-x-auto scroll-none pb-1">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setCat(c.id)}
                      className={cn(
                        "h-8 shrink-0 rounded-full px-3 text-xs",
                        cat === c.id ? "bg-accent text-ink" : "bg-bone/10 text-bone",
                      )}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-3 pt-3 pb-6">
              {drawerApps.length === 0 ? (
                <p className="px-2 text-sm text-ash">No sigil by that name.</p>
              ) : (
                <div className="grid grid-cols-4 gap-y-4">
                  {drawerApps.map((a) => (
                    <Tile
                      key={a.id}
                      appId={a.id}
                      label={showLabels}
                      badge={badges[a.id] ?? 0}
                      onOpen={() => openApp(a.id)}
                      onHold={() => setMenu({ type: "app", appId: a.id })}
                    />
                  ))}
                </div>
              )}
            </div>
            <button onClick={() => setDrawer(false)} className="pb-[max(0.8rem,env(safe-area-inset-bottom))] text-sm text-ash">
              Close the drawer
            </button>
          </div>

          {folderCell ? (
            <div className="absolute inset-0 z-30 flex items-center justify-center p-5">
              <button className="absolute inset-0 bg-ink/55" aria-label="Close folder" onClick={() => setFolderId(null)} />
              <div className="panel relative w-full p-4">
                <h2 className="text-center font-display text-xl text-bone">{folderCell.name}</h2>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {folderCell.appIds
                    .filter((id) => !hidden.includes(id))
                    .map((id) => (
                      <Tile
                        key={id}
                        appId={id}
                        label
                        badge={badges[id] ?? 0}
                        onOpen={() => openApp(id)}
                        onHold={() => setMenu({ type: "app", appId: id })}
                      />
                    ))}
                </div>
              </div>
            </div>
          ) : null}

          {menu ? (
            <MenuSheet
              menu={menu}
              page={page}
              onClose={() => setMenu(null)}
              onOpenApp={openApp}
              onPin={(id) => pin(page, id)}
              onUnpin={unpin}
              onHide={hideApp}
              onRemoveWidget={(p, i) => removeAt(p, i)}
              onBind={(p, i) => makeFolder(p, i)}
              onAddToFolder={addToFolder}
              onWallpaper={setWallpaper}
              onAddWidget={(id) => addWidget(page, id)}
              onDock={() => {
                /* dock picker lives in the sheet */
              }}
              setMenu={setMenu}
            />
          ) : null}

          {app ? <ActivityHost appId={app} onClose={() => setApp(null)} /> : null}
        </div>
      </main>
      <p className="stage-mark">GEHENNA</p>
    </div>
  );
}

function Cell({
  cell,
  page,
  index,
  labels,
  badge,
  onOpenApp,
  onOpenFolder,
  onHoldApp,
  onHoldWidget,
}: {
  cell: HomeCell;
  page: number;
  index: number;
  labels: boolean;
  badge: Record<string, number>;
  onOpenApp: (id: string) => void;
  onOpenFolder: (id: string) => void;
  onHoldApp: (id: string) => void;
  onHoldWidget: () => void;
}) {
  if (cell.kind === "widget") {
    const spec = widgetSpec(cell.widget);
    return (
      <div className={cn("h-full min-h-0", widgetSpan(cell.widget))}>
        <WidgetFace
          id={cell.widget}
          page={page}
          index={index}
          onOpen={spec.opens ? () => onOpenApp(spec.opens!) : undefined}
          onHold={onHoldWidget}
        />
      </div>
    );
  }
  if (cell.kind === "folder") {
    return (
      <FolderTile
        name={cell.name}
        appIds={cell.appIds}
        labels={labels}
        onOpen={() => onOpenFolder(cell.id)}
        onHold={() => onHoldApp(cell.appIds[0] ?? "")}
      />
    );
  }
  return (
    <Tile
      appId={cell.appId}
      label={labels}
      badge={badge[cell.appId] ?? 0}
      onOpen={() => onOpenApp(cell.appId)}
      onHold={() => onHoldApp(cell.appId)}
    />
  );
}

function Tile({
  appId,
  label,
  badge,
  onOpen,
  onHold,
}: {
  appId: string;
  label: boolean;
  badge: number;
  onOpen: () => void;
  onHold: () => void;
}) {
  const app = appById(appId);
  const hold = useHold(onHold);
  if (!app) return null;
  return (
    <button
      {...hold.bind}
      onClick={() => {
        if (hold.held.current) return;
        onOpen();
      }}
      className="flex h-full flex-col items-center gap-1 pt-1 transition-transform duration-150 active:scale-[0.96]"
    >
      <Plate appId={appId} badge={badge} />
      <span className={label ? "icon-label w-full truncate px-0.5 text-center" : "sr-only"}>{app.name}</span>
    </button>
  );
}

function DockIcon({
  appId,
  badge,
  onOpen,
  onHold,
}: {
  appId: string;
  badge: number;
  onOpen: () => void;
  onHold: () => void;
}) {
  const hold = useHold(onHold);
  const app = appById(appId);
  if (!app) return null;
  return (
    <button
      {...hold.bind}
      aria-label={app.name}
      onClick={() => {
        if (hold.held.current) return;
        onOpen();
      }}
      className="grid h-14 place-items-center transition-transform duration-150 active:scale-[0.96]"
    >
      <Plate appId={appId} badge={badge} />
    </button>
  );
}

function FolderTile({
  name,
  appIds,
  labels,
  onOpen,
  onHold,
}: {
  name: string;
  appIds: string[];
  labels: boolean;
  onOpen: () => void;
  onHold: () => void;
}) {
  const scale = useLauncher((s) => s.iconScale);
  const hold = useHold(onHold);
  const box = scale === "lg" ? "size-14" : scale === "sm" ? "size-10" : "size-12";
  return (
    <button
      {...hold.bind}
      onClick={() => {
        if (hold.held.current) return;
        onOpen();
      }}
      className="flex h-full flex-col items-center gap-1 pt-1"
    >
      <span className={cn("grid grid-cols-2 gap-0.5 rounded-2xl bg-ink/55 p-1", box)}>
        {appIds.slice(0, 4).map((id) => (
          <Mini key={id} appId={id} />
        ))}
      </span>
      <span className={labels ? "icon-label w-full truncate text-center" : "sr-only"}>{name}</span>
    </button>
  );
}

function Mini({ appId }: { appId: string }) {
  const style = useLauncher((s) => s.iconStyle);
  const app = appById(appId);
  if (!app) return <span />;
  const tone =
    style === "relic" ? "bg-bone text-ink" : style === "brand" ? "text-ember" : style === "cinder" ? "text-bone" : "text-gold";
  return (
    <span className={cn("grid place-items-center rounded-sm bg-ink/80", tone)}>
      <Sigil id={appId} className="size-3" />
    </span>
  );
}

function MenuSheet({
  menu,
  page,
  onClose,
  onOpenApp,
  onPin,
  onUnpin,
  onHide,
  onRemoveWidget,
  onBind,
  onAddToFolder,
  onWallpaper,
  onAddWidget,
  setMenu,
}: {
  menu: Menu;
  page: number;
  onClose: () => void;
  onOpenApp: (id: string) => void;
  onPin: (id: string) => void;
  onUnpin: (id: string) => void;
  onHide: (id: string) => void;
  onRemoveWidget: (page: number, index: number) => void;
  onBind: (page: number, index: number) => void;
  onAddToFolder: (folderId: string, appId: string) => void;
  onWallpaper: (id: (typeof WALLPAPERS)[number]["id"]) => void;
  onAddWidget: (id: (typeof WIDGETS)[number]["id"]) => void;
  onDock: () => void;
  setMenu: (m: Menu | null) => void;
}) {
  const pages = useLauncher((s) => s.pages);
  const dock = useLauncher((s) => s.dock);
  const hidden = useLauncher((s) => s.hidden);
  const setDockSlot = useLauncher((s) => s.setDockSlot);
  const folders = foldersIn(pages);

  if (menu.type === "home") {
    const placed = new Set(pages.flatMap((p) => p.flatMap((c) => (c.kind === "widget" ? [c.widget] : []))));
    return (
      <Sheet title="The glass" onClose={onClose}>
        <p className="px-1 text-xs tracking-widest text-ash uppercase">Wallpaper</p>
        <div className="grid grid-cols-3 gap-2 px-1">
          {WALLPAPERS.map((w) => (
            <button key={w.id} onClick={() => onWallpaper(w.id)} className="text-left">
              <img src={`/wallpapers/${w.id}.jpg`} alt={w.name} className="aspect-[3/4] w-full rounded-xl object-cover" />
              <span className="mt-1 block text-xs text-bone">{w.name}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 px-1 text-xs tracking-widest text-ash uppercase">Place a widget</p>
        {WIDGETS.map((w) => (
          <SheetRow
            key={w.id}
            label={w.name}
            detail={placed.has(w.id) ? "On home" : "Place"}
            onClick={() => {
              if (!placed.has(w.id)) onAddWidget(w.id);
              onClose();
            }}
          />
        ))}
        <SheetRow label="Open Sigils" onClick={() => onOpenApp("sigils")} />
        <SheetRow label="Open Gehenna" onClick={() => onOpenApp("gehenna")} />
      </Sheet>
    );
  }

  if (menu.type === "dock") {
    return (
      <Sheet title="Dock" onClose={onClose}>
        <div className="grid grid-cols-4 gap-3 px-1 pb-2">
          {APPS.filter((a) => !hidden.includes(a.id)).map((a) => (
            <button
              key={a.id}
              onClick={() => {
                setDockSlot(menu.slot, a.id);
                onClose();
              }}
              className="flex flex-col items-center gap-1"
            >
              <Plate appId={a.id} scale="sm" />
              <span className="w-full truncate text-center text-xs text-ash">{a.name}</span>
            </button>
          ))}
        </div>
      </Sheet>
    );
  }

  if (menu.type === "widget") {
    const cell = pages[menu.page]?.[menu.index];
    const spec = cell && cell.kind === "widget" ? widgetSpec(cell.widget) : null;
    return (
      <Sheet title={spec?.name ?? "Widget"} onClose={onClose}>
        {spec?.opens ? (
          <SheetRow
            label="Open"
            onClick={() => {
              onOpenApp(spec.opens!);
            }}
          />
        ) : null}
        <SheetRow
          label="Remove widget"
          danger
          onClick={() => {
            onRemoveWidget(menu.page, menu.index);
            onClose();
          }}
        />
      </Sheet>
    );
  }

  if (menu.type === "info") {
    const info = appById(menu.appId);
    return (
      <Sheet title={info?.name ?? "Sigil"} onClose={onClose}>
        <p className="px-3 text-sm text-pretty text-ash">{info?.blurb}</p>
        <p className="px-3 text-xs tracking-widest text-accent uppercase">{info?.category}</p>
        <SheetRow label="Back" onClick={() => setMenu({ type: "app", appId: menu.appId })} />
      </Sheet>
    );
  }

  const info = appById(menu.appId);
  const home = isOnHome(pages, menu.appId);
  const inDock = dock.includes(menu.appId);
  return (
    <Sheet title={info?.name ?? "Sigil"} onClose={onClose}>
      <div className="mb-2 flex justify-center">
        <Plate appId={menu.appId} />
      </div>
      <SheetRow label="Open" onClick={() => onOpenApp(menu.appId)} />
      <SheetRow label="About this sigil" onClick={() => setMenu({ type: "info", appId: menu.appId })} />
      {home ? (
        <SheetRow
          label="Remove from home"
          onClick={() => {
            onUnpin(menu.appId);
            onClose();
          }}
        />
      ) : (
        <SheetRow
          label="Add to this page"
          detail={`Page ${page + 1}`}
          onClick={() => {
            onPin(menu.appId);
            onClose();
          }}
        />
      )}
      {menu.page != null && menu.index != null && pages[menu.page]?.[menu.index]?.kind === "app" ? (
        <SheetRow
          label="Bind into a folder"
          onClick={() => {
            onBind(menu.page!, menu.index!);
            onClose();
          }}
        />
      ) : null}
      {folders
        .filter((f) => f.kind === "folder" && !f.appIds.includes(menu.appId))
        .map((f) =>
          f.kind === "folder" ? (
            <SheetRow
              key={f.id}
              label={`Add to ${f.name}`}
              onClick={() => {
                onAddToFolder(f.id, menu.appId);
                onClose();
              }}
            />
          ) : null,
        )}
      {menu.appId !== "gehenna" ? (
        <SheetRow
          label="Bury sigil"
          detail={inDock ? "Leaves the dock" : undefined}
          danger
          onClick={() => {
            onHide(menu.appId);
            onClose();
          }}
        />
      ) : null}
    </Sheet>
  );
}
