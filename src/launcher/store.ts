import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  APPS,
  DEFAULT_DOCK,
  DEFAULT_PAGES,
  SEED_NOTICES,
  SEED_THREADS,
  type Accent,
  type Capture,
  type HomeCell,
  type IconScale,
  type IconStyle,
  type Note,
  type Notice,
  type Thread,
  type WallpaperId,
  type WidgetId,
  uid,
} from "@/launcher/catalog";

export type LedgerLine = { id: string; label: string; delta: number };

type Persisted = {
  wallpaper: WallpaperId;
  iconStyle: IconStyle;
  accent: Accent;
  showLabels: boolean;
  iconScale: IconScale;
  pages: HomeCell[][];
  dock: string[];
  hidden: string[];
  torch: boolean;
  veil: boolean;
  tether: boolean;
  chorus: boolean;
  notes: Note[];
  whispers: Note[];
  captures: Capture[];
  threads: Thread[];
  notices: Notice[];
  trackId: string;
  cinders: number;
  ledger: LedgerLine[];
  sinsMarked: string[];
  trials: number;
  hintSeen: boolean;
  humors: [number, number, number, number];
};

type Store = Persisted & {
  playing: boolean;
  progress: number;
  setWallpaper: (id: WallpaperId) => void;
  setIconStyle: (id: IconStyle) => void;
  setAccent: (id: Accent) => void;
  setShowLabels: (v: boolean) => void;
  setIconScale: (v: IconScale) => void;
  setTorch: (v: boolean) => void;
  setVeil: (v: boolean) => void;
  setTether: (v: boolean) => void;
  setChorus: (v: boolean) => void;
  setHintSeen: () => void;
  setPlaying: (v: boolean) => void;
  setTrack: (id: string) => void;
  setProgress: (n: number) => void;
  dismissNotice: (id: string) => void;
  sendLine: (threadId: string, text: string, reply: string) => void;
  addNote: (title: string, body: string) => void;
  deleteNote: (id: string) => void;
  addWhisper: (body: string) => void;
  deleteWhisper: (id: string) => void;
  addCapture: (wall: WallpaperId) => void;
  toggleSin: (id: string) => void;
  walkCircle: () => void;
  stirHumors: () => void;
  collectTithe: (amount: number) => void;
  pin: (page: number, appId: string) => void;
  unpin: (appId: string) => void;
  hideApp: (appId: string) => void;
  restoreApp: (appId: string) => void;
  setDockSlot: (slot: number, appId: string) => void;
  addWidget: (page: number, widget: WidgetId) => void;
  removeAt: (page: number, index: number) => void;
  makeFolder: (page: number, index: number) => void;
  addToFolder: (folderId: string, appId: string) => void;
  resetHome: () => void;
};

function withStrife(pages: HomeCell[][]): HomeCell[][] {
  const has = pages.some((page) => page.some((cell) => cell.kind === "widget" && cell.widget === "strife"));
  if (has) return pages;
  if (pages.length === 0) return [[{ kind: "widget", widget: "strife" }]];
  return pages.map((cells, i) => (i === 0 ? [{ kind: "widget", widget: "strife" }, ...cells] : cells));
}

const initial: Persisted = {
  wallpaper: "gate",
  iconStyle: "seal",
  accent: "ember",
  showLabels: true,
  iconScale: "md",
  pages: DEFAULT_PAGES,
  dock: DEFAULT_DOCK,
  hidden: [],
  torch: false,
  veil: false,
  tether: true,
  chorus: true,
  notes: [
    { id: "seed-note", title: "Latch", body: "Check the arch at dusk. Do not step through." },
  ],
  whispers: [],
  captures: [],
  threads: SEED_THREADS,
  notices: SEED_NOTICES,
  trackId: "gate",
  cinders: 1284,
  ledger: [
    { id: "l1", label: "Dawn remittance", delta: 40 },
    { id: "l2", label: "Name traded back", delta: -18 },
    { id: "l3", label: "Choir dues", delta: -6 },
  ],
  sinsMarked: [],
  trials: 3,
  hintSeen: false,
  humors: [62, 40, 55, 33],
};

function onHome(pages: HomeCell[][], appId: string) {
  return pages.some((page) =>
    page.some((cell) => {
      if (cell.kind === "app") return cell.appId === appId;
      if (cell.kind === "folder") return cell.appIds.includes(appId);
      return false;
    }),
  );
}

function stripApp(pages: HomeCell[][], appId: string): HomeCell[][] {
  return pages.map((page) =>
    page.flatMap((cell): HomeCell[] => {
      if (cell.kind === "app" && cell.appId === appId) return [];
      if (cell.kind === "folder") {
        const appIds = cell.appIds.filter((id) => id !== appId);
        return appIds.length ? [{ ...cell, appIds }] : [];
      }
      return [cell];
    }),
  );
}

function replacement(dock: string[], hidden: string[], removed: string) {
  const gone = new Set([...hidden, removed]);
  const used = new Set(dock.filter((id) => id !== removed));
  return APPS.find((a) => !gone.has(a.id) && !used.has(a.id))?.id ?? "gehenna";
}

export const useLauncher = create<Store>()(
  persist(
    (set, get) => ({
      ...initial,
      playing: false,
      progress: 0,
      setWallpaper: (wallpaper) => set({ wallpaper }),
      setIconStyle: (iconStyle) => set({ iconStyle }),
      setAccent: (accent) => set({ accent }),
      setShowLabels: (showLabels) => set({ showLabels }),
      setIconScale: (iconScale) => set({ iconScale }),
      setTorch: (torch) => set({ torch }),
      setVeil: (veil) => set({ veil }),
      setTether: (tether) => set({ tether }),
      setChorus: (chorus) => set({ chorus }),
      setHintSeen: () => set({ hintSeen: true }),
      setPlaying: (playing) => set({ playing }),
      setTrack: (trackId) => set({ trackId, progress: 0 }),
      setProgress: (progress) => set({ progress }),
      dismissNotice: (id) => set({ notices: get().notices.filter((n) => n.id !== id) }),
      sendLine: (threadId, text, reply) =>
        set({
          threads: get().threads.map((t) =>
            t.id === threadId
              ? {
                  ...t,
                  unread: false,
                  preview: reply,
                  lines: [...t.lines, { who: "me" as const, text }, { who: "them" as const, text: reply }],
                }
              : t,
          ),
        }),
      addNote: (title, body) => set({ notes: [{ id: uid(), title, body }, ...get().notes] }),
      deleteNote: (id) => set({ notes: get().notes.filter((n) => n.id !== id) }),
      addWhisper: (body) => set({ whispers: [{ id: uid(), title: "Spoken", body }, ...get().whispers] }),
      deleteWhisper: (id) => set({ whispers: get().whispers.filter((n) => n.id !== id) }),
      addCapture: (wall) => set({ captures: [{ id: uid(), wall, at: Date.now() }, ...get().captures] }),
      toggleSin: (id) => {
        const has = get().sinsMarked.includes(id);
        set({
          sinsMarked: has ? get().sinsMarked.filter((s) => s !== id) : [...get().sinsMarked, id],
        });
      },
      walkCircle: () => set({ trials: get().trials + 1 }),
      stirHumors: () =>
        set({
          humors: [0, 1, 2, 3].map(() => 25 + Math.floor(Math.random() * 70)) as [
            number,
            number,
            number,
            number,
          ],
        }),
      collectTithe: (amount) =>
        set({
          cinders: get().cinders + amount,
          ledger: [{ id: uid(), label: "Tithe collected", delta: amount }, ...get().ledger].slice(0, 12),
        }),
      pin: (page, appId) => {
        if (onHome(get().pages, appId)) return;
        const pages = get().pages.map((cells, i) => (i === page ? [...cells, { kind: "app" as const, appId }] : cells));
        set({ pages });
      },
      unpin: (appId) => set({ pages: stripApp(get().pages, appId) }),
      hideApp: (appId) => {
        if (appId === "gehenna") return;
        const hidden = get().hidden.includes(appId) ? get().hidden : [...get().hidden, appId];
        const dock = get().dock.map((id) => (id === appId ? replacement(get().dock, get().hidden, appId) : id));
        set({ hidden, dock, pages: stripApp(get().pages, appId) });
      },
      restoreApp: (appId) => set({ hidden: get().hidden.filter((id) => id !== appId) }),
      setDockSlot: (slot, appId) => {
        const dock = [...get().dock];
        const existing = dock.indexOf(appId);
        if (existing >= 0) dock[existing] = dock[slot] ?? appId;
        dock[slot] = appId;
        set({ dock });
      },
      addWidget: (page, widget) => {
        const has = get().pages.some((p) => p.some((c) => c.kind === "widget" && c.widget === widget));
        if (has) return;
        const pages = get().pages.map((cells, i) =>
          i === page ? [{ kind: "widget" as const, widget }, ...cells] : cells,
        );
        set({ pages });
      },
      removeAt: (page, index) =>
        set({
          pages: get().pages.map((cells, i) => (i === page ? cells.filter((_, j) => j !== index) : cells)),
        }),
      makeFolder: (page, index) => {
        const pages = get().pages.map((cells, i) => {
          if (i !== page) return cells;
          const cell = cells[index];
          if (!cell || cell.kind !== "app") return cells;
          const next = [...cells];
          next[index] = { kind: "folder", id: uid(), name: "Bound", appIds: [cell.appId] };
          return next;
        });
        set({ pages });
      },
      addToFolder: (folderId, appId) => {
        const pages = stripApp(get().pages, appId).map((cells) =>
          cells.map((cell) =>
            cell.kind === "folder" && cell.id === folderId && !cell.appIds.includes(appId)
              ? { ...cell, appIds: [...cell.appIds, appId] }
              : cell,
          ),
        );
        set({ pages });
      },
      resetHome: () =>
        set({
          pages: DEFAULT_PAGES,
          dock: DEFAULT_DOCK,
          hidden: [],
          iconStyle: "seal",
          wallpaper: "gate",
          showLabels: true,
          iconScale: "md",
          accent: "ember",
        }),
    }),
    {
      name: "gehenna-launcher",
      version: 2,
      migrate: (persisted, version) => {
        if (version >= 2 || !persisted || typeof persisted !== "object") return persisted as Persisted;
        const state = persisted as Persisted;
        if (!Array.isArray(state.pages)) return state;
        return { ...state, pages: withStrife(state.pages) };
      },
      partialize: (s) => ({
        wallpaper: s.wallpaper,
        iconStyle: s.iconStyle,
        accent: s.accent,
        showLabels: s.showLabels,
        iconScale: s.iconScale,
        pages: s.pages,
        dock: s.dock,
        hidden: s.hidden,
        torch: s.torch,
        veil: s.veil,
        tether: s.tether,
        chorus: s.chorus,
        notes: s.notes,
        whispers: s.whispers,
        captures: s.captures,
        threads: s.threads,
        notices: s.notices,
        trackId: s.trackId,
        cinders: s.cinders,
        ledger: s.ledger,
        sinsMarked: s.sinsMarked,
        trials: s.trials,
        hintSeen: s.hintSeen,
        humors: s.humors,
      }),
    },
  ),
);

export function unreadCount(threads: Thread[]) {
  return threads.filter((t) => t.unread).length;
}

export function isOnHome(pages: HomeCell[][], appId: string) {
  return onHome(pages, appId);
}

export function foldersIn(pages: HomeCell[][]) {
  return pages.flatMap((page) => page.filter((c) => c.kind === "folder"));
}
