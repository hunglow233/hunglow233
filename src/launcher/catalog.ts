import type { LucideIcon } from "lucide-react";
import {
  Aperture,
  Archive,
  Bell,
  BookOpen,
  CalendarDays,
  Camera,
  CloudMoon,
  Coins,
  Crown,
  Dices,
  Droplets,
  Eye,
  Flame,
  Footprints,
  Gem,
  Heart,
  Images,
  Map,
  MessageSquare,
  Mic,
  Moon,
  Music,
  Phone,
  ScrollText,
  Settings,
  Store,
  Swords,
  Users,
  Utensils,
  Clock,
  Flashlight,
  Scale,
} from "lucide-react";

export type Category = "system" | "pacts" | "chorus" | "tools" | "sins";
export type IconStyle = "seal" | "brand" | "cinder" | "relic";
export type WallpaperId =
  | "gate"
  | "caldera"
  | "cathedral"
  | "abyss"
  | "vault"
  | "throne"
  | "tempest"
  | "orchard"
  | "marsh";
export type Accent = "ember" | "gold";
export type IconScale = "sm" | "md" | "lg";
export type WidgetId =
  | "horologe"
  | "firmament"
  | "pyre"
  | "pacts"
  | "choir"
  | "omen"
  | "rites"
  | "tithe"
  | "strife";

export type AppDef = {
  id: string;
  name: string;
  icon: LucideIcon;
  category: Category;
  blurb: string;
};

export type HomeCell =
  | { kind: "app"; appId: string }
  | { kind: "folder"; id: string; name: string; appIds: string[] }
  | { kind: "widget"; widget: WidgetId };

export type WidgetSpec = {
  id: WidgetId;
  name: string;
  blurb: string;
  w: 2 | 4;
  h: 2 | 3 | 4;
  opens?: string;
};

export const CATEGORIES: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pacts", label: "Pacts" },
  { id: "chorus", label: "Chorus" },
  { id: "tools", label: "Tools" },
  { id: "sins", label: "Sins" },
  { id: "system", label: "System" },
];

export const PACKS: { id: IconStyle; name: string; line: string }[] = [
  { id: "seal", name: "Black Seal", line: "Gold rings on iron coins" },
  { id: "brand", name: "Iron Brand", line: "Burnt plates, ember glyphs" },
  { id: "cinder", name: "Cinder", line: "Live coals behind bone marks" },
  { id: "relic", name: "Relic", line: "Ivory tiles, inked saints" },
];

export const WALLPAPERS: { id: WallpaperId; name: string; line: string }[] = [
  { id: "gate", name: "The Horned Gate", line: "Cracked plain, open arch" },
  { id: "caldera", name: "Caldera Watch", line: "A red moon over the river" },
  { id: "cathedral", name: "Candle Nave", line: "The long aisle of black stone" },
  { id: "abyss", name: "Ninth Ice", line: "Black ice, one pale tower" },
  { id: "vault", name: "Counting House", line: "Gold enough to drown in" },
  { id: "throne", name: "Empty Seat", line: "The chair, and nobody in it" },
  { id: "tempest", name: "Ash Storm", line: "A city under cinder weather" },
  { id: "orchard", name: "Bone Orchard", line: "White trees, a red moon" },
  { id: "marsh", name: "Boiling Marsh", line: "Two lanterns, no peace" },
];

export const APPS: AppDef[] = [
  { id: "dial", name: "Dial", icon: Phone, category: "system", blurb: "Call the lower rooms. The line is always open." },
  { id: "missives", name: "Missives", icon: MessageSquare, category: "pacts", blurb: "Letters from the named. They answer if you do." },
  { id: "grimoire", name: "Grimoire", icon: BookOpen, category: "pacts", blurb: "The pit's own pages. Gazette, bazaar, hymnal." },
  { id: "atlas", name: "Atlas", icon: Map, category: "pacts", blurb: "Nine circles, mapped without mercy or romance." },
  { id: "reliquary", name: "Reliquary", icon: Images, category: "chorus", blurb: "Plates and the photographs your lens has kept." },
  { id: "lens", name: "Lens", icon: Camera, category: "system", blurb: "A viewfinder aimed at whatever hell is showing." },
  { id: "choir", name: "Choir", icon: Music, category: "chorus", blurb: "Low hymns. They do not ask to be liked." },
  { id: "pacts", name: "Pacts", icon: CalendarDays, category: "pacts", blurb: "Audiences, rites, and the hours you already sold." },
  { id: "sigils", name: "Sigils", icon: Aperture, category: "system", blurb: "The icon pack. Four ways to brand the same sins." },
  { id: "ledger", name: "Ledger", icon: Coins, category: "pacts", blurb: "Cinders in, cinders out. Mammon keeps the book." },
  { id: "edicts", name: "Edicts", icon: Bell, category: "system", blurb: "What the pit has announced, and what you dismissed." },
  { id: "scrolls", name: "Scrolls", icon: ScrollText, category: "pacts", blurb: "Notes that stay on this glass." },
  { id: "bazaar", name: "Bazaar", icon: Store, category: "pacts", blurb: "Wallpapers, packs, and widgets, already paid for." },
  { id: "wagers", name: "Wagers", icon: Dices, category: "tools", blurb: "Two bones. The pit either nods or takes." },
  { id: "trials", name: "Trials", icon: Footprints, category: "tools", blurb: "Circles walked. Claim them yourself." },
  { id: "vitae", name: "Vitae", icon: Droplets, category: "tools", blurb: "The four humors, stirred when you say so." },
  { id: "veil", name: "Veil", icon: Moon, category: "system", blurb: "Silence the badges. The pit can wait until dawn." },
  { id: "torch", name: "Torch", icon: Flashlight, category: "system", blurb: "A coal held up to the dark of the room." },
  { id: "confessional", name: "Confessional", icon: Mic, category: "chorus", blurb: "Short spoken things, written down instead." },
  { id: "coffer", name: "Coffer", icon: Archive, category: "system", blurb: "Scrolls, scores, and the last throw of the bones." },
  { id: "court", name: "Court", icon: Users, category: "pacts", blurb: "Who rules which hour, and what they want." },
  { id: "horologe", name: "Horologe", icon: Clock, category: "system", blurb: "The hour, burning down. A demon still keeps it." },
  { id: "strife", name: "Strife", icon: Scale, category: "system", blurb: "God and Satan, weighed at dawn and at dusk." },
  { id: "gehenna", name: "Gehenna", icon: Settings, category: "system", blurb: "Pack, wallpaper, dock, and the original layout." },
  { id: "pride", name: "Pride", icon: Crown, category: "sins", blurb: "Lucifer's hour. The high seat with nobody in it." },
  { id: "greed", name: "Greed", icon: Gem, category: "sins", blurb: "Mammon's count. Nothing is ever quite enough." },
  { id: "lust", name: "Lust", icon: Heart, category: "sins", blurb: "Asmodeus and the wind that will not set you down." },
  { id: "envy", name: "Envy", icon: Eye, category: "sins", blurb: "Leviathan watching a light that is not yours." },
  { id: "gluttony", name: "Gluttony", icon: Utensils, category: "sins", blurb: "Beelzebub's table. The plate refills. You do not." },
  { id: "wrath", name: "Wrath", icon: Swords, category: "sins", blurb: "The marsh where everyone is right, forever." },
  { id: "sloth", name: "Sloth", icon: CloudMoon, category: "sins", blurb: "Belphegor. The gate can wait. So can you." },
];

export const WIDGETS: WidgetSpec[] = [
  { id: "strife", name: "The Weighing", blurb: "Which world is heavier tonight", w: 4, h: 4, opens: "strife" },
  { id: "horologe", name: "Horologe", blurb: "The siren has not started. Yet.", w: 4, h: 3, opens: "horologe" },
  { id: "firmament", name: "Firmament", blurb: "How far you can still see", w: 2, h: 3, opens: "atlas" },
  { id: "pyre", name: "Pyre", blurb: "When this dies, so does the radio", w: 2, h: 3, opens: "vitae" },
  { id: "pacts", name: "Pacts", blurb: "Hours you already promised to keep", w: 4, h: 3, opens: "pacts" },
  { id: "choir", name: "Choir", blurb: "A hymn under the static. Do not hum along.", w: 4, h: 3, opens: "choir" },
  { id: "omen", name: "Omen", blurb: "Whatever is keeping this hour", w: 2, h: 3, opens: "horologe" },
  { id: "rites", name: "Rites", blurb: "Torch, veil, tether, chorus", w: 2, h: 3, opens: "veil" },
  { id: "tithe", name: "Tithe", blurb: "Cinders on the book", w: 2, h: 3, opens: "ledger" },
];

export const SIN_COPY: Record<string, { patron: string; dominion: string; rite: string }> = {
  pride: {
    patron: "Lucifer",
    dominion: "The high seat",
    rite: "He does not tempt. He offers the chair and leaves the room, so the fall can be called a choice.",
  },
  greed: {
    patron: "Mammon",
    dominion: "The counting house",
    rite: "Every sum is a door. He will show you a larger one behind it, and charge you for the hinge.",
  },
  lust: {
    patron: "Asmodeus",
    dominion: "The endless storm",
    rite: "Not tenderness. Weather. You are carried, and the ground is a rumor.",
  },
  envy: {
    patron: "Leviathan",
    dominion: "The deep eye",
    rite: "A light moves on someone else's water. You follow it until your own goes out.",
  },
  gluttony: {
    patron: "Beelzebub",
    dominion: "The unending table",
    rite: "The plate is generous. That is the cruelty. Hunger is the only thing that stays full.",
  },
  wrath: {
    patron: "Amon",
    dominion: "The boiling marsh",
    rite: "Both of you are correct. The mud does not care, and neither of you will climb out to check.",
  },
  sloth: {
    patron: "Belphegor",
    dominion: "The unlatched gate",
    rite: "Nothing is required of you. That is the pact. The gate stays open because you will not walk through.",
  },
};

export const OMENS: { name: string; dominion: string; line: string }[] = [
  { name: "Asmodeus", dominion: "In the fog", line: "You heard steps. The fog did not move." },
  { name: "Belphegor", dominion: "The stair", line: "Someone is sitting where the stair turns. They have your posture." },
  { name: "Mammon", dominion: "The count", line: "Stop counting the windows. One of them counted back." },
  { name: "Leviathan", dominion: "Below", line: "The puddle is deeper than the street." },
  { name: "Lilith", dominion: "Behind you", line: "Do not turn. The radio is already loud." },
  { name: "Beelzebub", dominion: "The walls", line: "The buzzing is not in the walls. It is in the quiet between." },
  { name: "Samael", dominion: "Your mouth", line: "You tasted metal and you have not bitten anything." },
  { name: "Azazel", dominion: "The coat", line: "That shape at the end of the block is wearing your coat." },
  { name: "Abaddon", dominion: "The floor", line: "Do not step where the boards are clean. Clean means new." },
  { name: "Baphomet", dominion: "The scale", line: "Both sides are honest. Neither side is safe." },
  { name: "Astaroth", dominion: "The hymn", line: "If you know the next note, stop listening." },
  { name: "Belial", dominion: "No one", line: "Nothing is coming to help. The fog knows that." },
];

export const TRACKS = [
  { id: "gate", title: "She is in the static", artist: "102.6", hz: 55 },
  { id: "ash", title: "Don't turn around", artist: "The west stair", hz: 73 },
  { id: "storm", title: "Siren, not yet", artist: "The other town", hz: 49 },
  { id: "ice", title: "Breathing that isn't yours", artist: "Under the grate", hz: 41 },
  { id: "debt", title: "A child, farther off", artist: "The long hall", hz: 65 },
];

export const CIRCLES: { n: string; name: string; line: string; air: string }[] = [
  { n: "I", name: "Limbo", line: "The virtuous who never signed. A grey wind, no fire.", air: "Cool, papery" },
  { n: "II", name: "Lust", line: "An eternal storm. Bodies carried, never landed.", air: "Crosswind" },
  { n: "III", name: "Gluttony", line: "Cold filthy rain over a ground that will not drain.", air: "Wet cold" },
  { n: "IV", name: "Greed", line: "Weights pushed in opposite directions, forever almost meeting.", air: "Iron dust" },
  { n: "V", name: "Wrath", line: "The marsh. Everyone bites the person nearest.", air: "Sulphur steam" },
  { n: "VI", name: "Heresy", line: "Burning tombs with the lids half on, so the argument can continue.", air: "Oven breath" },
  { n: "VII", name: "Violence", line: "A river, a wood, a sand. Three ways to spend a temper.", air: "Hot grit" },
  { n: "VIII", name: "Fraud", line: "Malebolge. Ten ditches, each a more precise lie.", air: "Pitch" },
  { n: "IX", name: "Treachery", line: "Ice. The worst of them are quiet, because the cold has their mouths.", air: "Still, below zero" },
];

export const ARTICLES: { id: string; kicker: string; title: string; body: string[] }[] = [
  {
    id: "gazette",
    kicker: "Gate Gazette",
    title: "The arch is unlatched again",
    body: [
      "Watchers on the plain report the horned gate standing open for a third night. No procession has come through. The coals in the cracks are brighter than last week, which the clerks are calling weather and the choir is calling a decision.",
      "Residents of the first circle are advised to keep to the paved side. The wind there has started answering to names.",
    ],
  },
  {
    id: "market",
    kicker: "Soul Bazaar",
    title: "Cinders hold, names do not",
    body: [
      "A name traded at dawn was worth forty cinders by the counting house bell and twenty-six by dusk. Mammon's clerks blame liquidity. Everyone else blames Mammon's clerks.",
      "Wallpapers, packs, and hours remain priced in attention. Gehenna does not take coin. The pit already has yours.",
    ],
  },
  {
    id: "hymnal",
    kicker: "Hymnal",
    title: "How to hear the lower choir",
    body: [
      "Do not look for a melody you can hum at a table. The processional sits under speech, around a low G, and refuses to resolve. If it resolves, you are hearing something else, and you should close the app.",
      "The Canticle of Ash is shorter. It is not kinder.",
    ],
  },
];

export const COURT: { id: string; name: string; title: string; line: string }[] = [
  { id: "lilith", name: "Lilith", title: "Keeper of the latch", line: "She does not invite. She stops locking." },
  { id: "mammon", name: "Mammon", title: "Chancellor of sums", line: "Bring a number or do not bring yourself." },
  { id: "belial", name: "Belial", title: "Without a master", line: "He will not forbid you. He will watch you do it." },
  { id: "charon", name: "Charon", title: "The fare", line: "Missed calls from the crossing. He does not leave voicemail." },
  { id: "asmodeus", name: "Asmodeus", title: "Lord of the storm", line: "Affection is not his instrument. Weather is." },
  { id: "beelzebub", name: "Beelzebub", title: "Lord of the table", line: "Eat. The refusal is also a serving." },
  { id: "abaddon", name: "Abaddon", title: "The pit's mouth", line: "A location more than a person. Still listed." },
  { id: "astaroth", name: "Astaroth", title: "The reveal", line: "Knows what you almost said in the confessional." },
];

export const FILES: { id: string; name: string; folder: string; body: string }[] = [
  { id: "aud", folder: "Pacts", name: "mammon-audience.scroll", body: "Audience at the eleventh bell. Bring the tally. Do not bring excuses; they are priced as a second visit." },
  { id: "gate", folder: "Pacts", name: "gate-inspection.scroll", body: "Walk the arch at dusk. Note whether the latch is up. Do not step through to check the other side. That is a different appointment." },
  { id: "score", folder: "Hymns", name: "ash-canticle.score", body: "Low G, then a fifth, then nothing for four breaths. Repeat until the room feels smaller. Stop if you start to enjoy it." },
  { id: "roll", folder: "Rolls", name: "last-throw.txt", body: "Bones fell five and two. The pit nodded, narrowly. Recorded so you cannot pretend it was a six." },
];

export const CALLS: { who: string; detail: string; kind: "in" | "out" | "missed" }[] = [
  { who: "Charon", detail: "Missed · the crossing", kind: "missed" },
  { who: "Lilith", detail: "Incoming · 2 min", kind: "in" },
  { who: "The Counting House", detail: "Outgoing · 11 min", kind: "out" },
  { who: "Belial", detail: "Incoming · 40 sec", kind: "in" },
];

export type Notice = { id: string; appId: string; title: string; body: string; when: string };
export type Thread = {
  id: string;
  name: string;
  preview: string;
  unread: boolean;
  lines: { who: "them" | "me"; text: string }[];
};
export type Note = { id: string; title: string; body: string };
export type Capture = { id: string; wall: WallpaperId; at: number };

export const SEED_NOTICES: Notice[] = [
  { id: "n1", appId: "missives", title: "Lilith", body: "The gate is unlatched. I didn't do it for you.", when: "Dawn" },
  { id: "n2", appId: "pacts", title: "Audience", body: "Mammon expects you at the eleventh bell. Bring the tally.", when: "Today" },
  { id: "n3", appId: "choir", title: "Lower choir", body: "Gate Processional is in the air again.", when: "Now" },
  { id: "n4", appId: "atlas", title: "Ashfall", body: "Ninth ward. The ice is sweating. Walk the paved side.", when: "Watch" },
];

export const SEED_THREADS: Thread[] = [
  {
    id: "lilith",
    name: "Lilith",
    preview: "The gate is unlatched.",
    unread: true,
    lines: [
      { who: "them", text: "The gate is unlatched. I didn't do it for you." },
      { who: "them", text: "If you walk through, walk alone. Crowds make the arch mean something." },
    ],
  },
  {
    id: "mammon",
    name: "Mammon",
    preview: "Your tally is light.",
    unread: true,
    lines: [
      { who: "them", text: "Your tally is light by thirteen cinders." },
      { who: "them", text: "Eleventh bell. Counting house. Do not send a proxy; I charge them double and still ask for you." },
    ],
  },
  {
    id: "belial",
    name: "Belial",
    preview: "No one is stopping you.",
    unread: false,
    lines: [
      { who: "them", text: "You asked what you're allowed. That isn't my office." },
      { who: "me", text: "Then who forbids it?" },
      { who: "them", text: "No one. That's the part you keep trying to negotiate." },
    ],
  },
  {
    id: "nine",
    name: "The Nine",
    preview: "Ashfall over the ward.",
    unread: false,
    lines: [
      { who: "them", text: "Ashfall over the ninth ward until the moon drops." },
      { who: "them", text: "The choir will not pause for it. Cover your mouth or don't." },
    ],
  },
  {
    id: "charon",
    name: "Charon",
    preview: "You missed the crossing.",
    unread: true,
    lines: [{ who: "them", text: "You missed the crossing. I don't wait, and I don't write this twice." }],
  },
];

export const REPLIES = [
  "Heard. The gate keeps your words warmer than you do.",
  "Come down. Bring the tally.",
  "Not now. The ash is still deciding.",
  "Signed. Don't make me ask twice.",
  "The choir already knows. You're late to it.",
];

export function appById(id: string) {
  return APPS.find((a) => a.id === id);
}

export function widgetSpec(id: WidgetId) {
  return WIDGETS.find((w) => w.id === id)!;
}

export function omenAt(date: Date) {
  return OMENS[date.getHours() % OMENS.length]!;
}

export type Pact = { id: string; dayOffset: number; time: string; title: string; where: string };

export const PACTS: Pact[] = [
  { id: "p1", dayOffset: 0, time: "11:00", title: "Audience with Mammon", where: "Counting house" },
  { id: "p2", dayOffset: 0, time: "18:30", title: "Gate inspection", where: "The horned arch" },
  { id: "p3", dayOffset: 1, time: "Dawn", title: "Candle rite", where: "Nave" },
  { id: "p4", dayOffset: 3, time: "Dusk", title: "Lilith, unscheduled", where: "The stair" },
  { id: "p5", dayOffset: 6, time: "Night", title: "Ice walk, ninth", where: "The paved side" },
];

export function dayKey(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function shiftDay(date: Date, offset: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + offset);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function pactOn(date: Date, today: Date) {
  const target = dayKey(date);
  return PACTS.filter((p) => dayKey(shiftDay(today, p.dayOffset)) === target);
}

export const FORECAST = {
  place: "Visibility",
  condition: "Whiteout",
  temp: 4,
  line: "You cannot see the end of the block. It can see you.",
  air: "No wind. Wet iron. The static gets louder when you stop.",
  hours: [
    { h: "Now", t: 4 },
    { h: "+1", t: 3 },
    { h: "+2", t: 2 },
    { h: "+3", t: 6 },
    { h: "+4", t: 3 },
  ],
};

const HEARTHS = [
  { id: "americas", name: "Americas", short: "Amer" },
  { id: "europe", name: "Europe", short: "Euro" },
  { id: "africa", name: "Africa", short: "Afr" },
  { id: "asia", name: "Asia", short: "Asia" },
  { id: "oceania", name: "Oceania", short: "Pac" },
  { id: "seas", name: "High seas", short: "Seas" },
] as const;

export type HearthLean = { id: string; name: string; short: string; god: number };

export type Weighing = {
  half: "dawn" | "dusk";
  struck: string;
  holds: string;
  god: number;
  satan: number;
  delta: number;
  hearths: HearthLean[];
  line: string;
  verdict: string;
};

function hash32(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function unit(seed: number) {
  let x = seed >>> 0;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  return (x >>> 0) / 4294967296;
}

export function weighWorld(now: Date): Weighing {
  const half: "dawn" | "dusk" = now.getHours() < 12 ? "dawn" : "dusk";
  const key = `${dayKey(now)}:${half}`;
  const hearths: HearthLean[] = HEARTHS.map((hearth) => ({
    id: hearth.id,
    name: hearth.name,
    short: hearth.short,
    god: 18 + Math.floor(unit(hash32(`${key}:${hearth.id}`)) * 65),
  }));
  const god = Math.round(hearths.reduce((sum, hearth) => sum + hearth.god, 0) / hearths.length);
  const satan = 100 - god;
  const delta = god - 50;
  const light = [...hearths].sort((a, b) => b.god - a.god)[0]!;
  const dark = [...hearths].sort((a, b) => a.god - b.god)[0]!;
  const tilt = delta === 0 ? "Neither" : delta > 0 ? "God" : "Satan";
  const margin = Math.abs(delta);
  const hold =
    margin === 0
      ? "The world is split clean down the middle."
      : margin < 6
        ? `A narrow hold for ${tilt}.`
        : margin < 12
          ? `${tilt} is ahead, not safe.`
          : `${tilt} has the weight of this half.`;
  const verdict =
    delta > 8
      ? "God has more of the world than Satan this half. The pit is spending, not winning."
      : delta > 0
        ? "God is slightly heavier. The world is arguing, and the argument is close."
        : delta === 0
          ? "Dead even. Neither throne is collecting."
          : delta > -9
            ? "Satan has the lean. God has not left the field."
            : "The world is burning toward Satan. The scale is honest about it.";
  return {
    half,
    struck: half === "dawn" ? "Dawn" : "Dusk",
    holds: half === "dawn" ? "noon" : "midnight",
    god,
    satan,
    delta,
    hearths,
    line: `${hold} Lightest: ${light.name}. Darkest: ${dark.name}.`,
    verdict,
  };
}

export function halfRemaining(now: Date) {
  const next = new Date(now);
  if (now.getHours() < 12) next.setHours(12, 0, 0, 0);
  else next.setHours(24, 0, 0, 0);
  const mins = Math.max(0, Math.round((next.getTime() - now.getTime()) / 60000));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export function burnedPercent(now: Date | null) {
  if (!now) return 0;
  const t = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  return Math.round((t / 86400) * 100);
}

export const DEFAULT_PAGES: HomeCell[][] = [
  [
    { kind: "widget", widget: "strife" },
    { kind: "widget", widget: "horologe" },
    { kind: "widget", widget: "firmament" },
    { kind: "widget", widget: "pyre" },
    { kind: "app", appId: "missives" },
    { kind: "app", appId: "grimoire" },
    { kind: "app", appId: "atlas" },
    { kind: "app", appId: "reliquary" },
    { kind: "app", appId: "pacts" },
    { kind: "app", appId: "choir" },
    { kind: "app", appId: "ledger" },
    {
      kind: "folder",
      id: "sins",
      name: "Sins",
      appIds: ["pride", "greed", "lust", "envy", "gluttony", "wrath", "sloth"],
    },
  ],
  [
    { kind: "widget", widget: "pacts" },
    { kind: "widget", widget: "choir" },
    { kind: "app", appId: "edicts" },
    { kind: "app", appId: "scrolls" },
    { kind: "app", appId: "bazaar" },
    { kind: "app", appId: "wagers" },
    { kind: "app", appId: "trials" },
    { kind: "app", appId: "vitae" },
    { kind: "app", appId: "veil" },
    { kind: "app", appId: "torch" },
  ],
  [
    { kind: "widget", widget: "omen" },
    { kind: "widget", widget: "rites" },
    { kind: "widget", widget: "tithe" },
    { kind: "app", appId: "confessional" },
    { kind: "app", appId: "court" },
    { kind: "app", appId: "coffer" },
    { kind: "app", appId: "horologe" },
  ],
];

export const DEFAULT_DOCK = ["dial", "missives", "sigils", "lens", "gehenna"];

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}
