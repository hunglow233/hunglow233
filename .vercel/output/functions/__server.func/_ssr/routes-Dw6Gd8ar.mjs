import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Flashlight, B as ChevronLeft, C as Mic, D as Heart, E as Images, F as Delete, G as Battery, H as CalendarDays, I as Crown, J as Aperture, K as BatteryCharging, L as Coins, M as Eye, N as Droplets, O as Gem, P as Dices, R as CloudMoon, S as Moon, T as Map, U as BookOpen, V as Camera, W as Bell, _ as Scale, a as Volume2, b as Pause, d as Store, f as SkipForward, g as ScrollText, h as Search, i as VolumeX, j as Flame, k as Footprints, l as Trash2, m as Settings, n as Wifi, o as Utensils, p as SkipBack, q as Archive, r as WifiOff, s as Users, t as X, u as Swords, v as Play, w as MessageSquare, x as Music, y as Phone, z as Clock } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Dw6Gd8ar.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var CATEGORIES = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "pacts",
		label: "Pacts"
	},
	{
		id: "chorus",
		label: "Chorus"
	},
	{
		id: "tools",
		label: "Tools"
	},
	{
		id: "sins",
		label: "Sins"
	},
	{
		id: "system",
		label: "System"
	}
];
var PACKS = [
	{
		id: "seal",
		name: "Black Seal",
		line: "Gold rings on iron coins"
	},
	{
		id: "brand",
		name: "Iron Brand",
		line: "Burnt plates, ember glyphs"
	},
	{
		id: "cinder",
		name: "Cinder",
		line: "Live coals behind bone marks"
	},
	{
		id: "relic",
		name: "Relic",
		line: "Ivory tiles, inked saints"
	}
];
var WALLPAPERS = [
	{
		id: "gate",
		name: "The Horned Gate",
		line: "Cracked plain, open arch"
	},
	{
		id: "caldera",
		name: "Caldera Watch",
		line: "A red moon over the river"
	},
	{
		id: "cathedral",
		name: "Candle Nave",
		line: "The long aisle of black stone"
	},
	{
		id: "abyss",
		name: "Ninth Ice",
		line: "Black ice, one pale tower"
	},
	{
		id: "vault",
		name: "Counting House",
		line: "Gold enough to drown in"
	},
	{
		id: "throne",
		name: "Empty Seat",
		line: "The chair, and nobody in it"
	},
	{
		id: "tempest",
		name: "Ash Storm",
		line: "A city under cinder weather"
	},
	{
		id: "orchard",
		name: "Bone Orchard",
		line: "White trees, a red moon"
	},
	{
		id: "marsh",
		name: "Boiling Marsh",
		line: "Two lanterns, no peace"
	}
];
var APPS = [
	{
		id: "dial",
		name: "Dial",
		icon: Phone,
		category: "system",
		blurb: "Call the lower rooms. The line is always open."
	},
	{
		id: "missives",
		name: "Missives",
		icon: MessageSquare,
		category: "pacts",
		blurb: "Letters from the named. They answer if you do."
	},
	{
		id: "grimoire",
		name: "Grimoire",
		icon: BookOpen,
		category: "pacts",
		blurb: "The pit's own pages. Gazette, bazaar, hymnal."
	},
	{
		id: "atlas",
		name: "Atlas",
		icon: Map,
		category: "pacts",
		blurb: "Nine circles, mapped without mercy or romance."
	},
	{
		id: "reliquary",
		name: "Reliquary",
		icon: Images,
		category: "chorus",
		blurb: "Plates and the photographs your lens has kept."
	},
	{
		id: "lens",
		name: "Lens",
		icon: Camera,
		category: "system",
		blurb: "A viewfinder aimed at whatever hell is showing."
	},
	{
		id: "choir",
		name: "Choir",
		icon: Music,
		category: "chorus",
		blurb: "Low hymns. They do not ask to be liked."
	},
	{
		id: "pacts",
		name: "Pacts",
		icon: CalendarDays,
		category: "pacts",
		blurb: "Audiences, rites, and the hours you already sold."
	},
	{
		id: "sigils",
		name: "Sigils",
		icon: Aperture,
		category: "system",
		blurb: "The icon pack. Four ways to brand the same sins."
	},
	{
		id: "ledger",
		name: "Ledger",
		icon: Coins,
		category: "pacts",
		blurb: "Cinders in, cinders out. Mammon keeps the book."
	},
	{
		id: "edicts",
		name: "Edicts",
		icon: Bell,
		category: "system",
		blurb: "What the pit has announced, and what you dismissed."
	},
	{
		id: "scrolls",
		name: "Scrolls",
		icon: ScrollText,
		category: "pacts",
		blurb: "Notes that stay on this glass."
	},
	{
		id: "bazaar",
		name: "Bazaar",
		icon: Store,
		category: "pacts",
		blurb: "Wallpapers, packs, and widgets, already paid for."
	},
	{
		id: "wagers",
		name: "Wagers",
		icon: Dices,
		category: "tools",
		blurb: "Two bones. The pit either nods or takes."
	},
	{
		id: "trials",
		name: "Trials",
		icon: Footprints,
		category: "tools",
		blurb: "Circles walked. Claim them yourself."
	},
	{
		id: "vitae",
		name: "Vitae",
		icon: Droplets,
		category: "tools",
		blurb: "The four humors, stirred when you say so."
	},
	{
		id: "veil",
		name: "Veil",
		icon: Moon,
		category: "system",
		blurb: "Silence the badges. The pit can wait until dawn."
	},
	{
		id: "torch",
		name: "Torch",
		icon: Flashlight,
		category: "system",
		blurb: "A coal held up to the dark of the room."
	},
	{
		id: "confessional",
		name: "Confessional",
		icon: Mic,
		category: "chorus",
		blurb: "Short spoken things, written down instead."
	},
	{
		id: "coffer",
		name: "Coffer",
		icon: Archive,
		category: "system",
		blurb: "Scrolls, scores, and the last throw of the bones."
	},
	{
		id: "court",
		name: "Court",
		icon: Users,
		category: "pacts",
		blurb: "Who rules which hour, and what they want."
	},
	{
		id: "horologe",
		name: "Horologe",
		icon: Clock,
		category: "system",
		blurb: "The hour, burning down. A demon still keeps it."
	},
	{
		id: "strife",
		name: "Strife",
		icon: Scale,
		category: "system",
		blurb: "God and Satan, weighed at dawn and at dusk."
	},
	{
		id: "gehenna",
		name: "Gehenna",
		icon: Settings,
		category: "system",
		blurb: "Pack, wallpaper, dock, and the original layout."
	},
	{
		id: "pride",
		name: "Pride",
		icon: Crown,
		category: "sins",
		blurb: "Lucifer's hour. The high seat with nobody in it."
	},
	{
		id: "greed",
		name: "Greed",
		icon: Gem,
		category: "sins",
		blurb: "Mammon's count. Nothing is ever quite enough."
	},
	{
		id: "lust",
		name: "Lust",
		icon: Heart,
		category: "sins",
		blurb: "Asmodeus and the wind that will not set you down."
	},
	{
		id: "envy",
		name: "Envy",
		icon: Eye,
		category: "sins",
		blurb: "Leviathan watching a light that is not yours."
	},
	{
		id: "gluttony",
		name: "Gluttony",
		icon: Utensils,
		category: "sins",
		blurb: "Beelzebub's table. The plate refills. You do not."
	},
	{
		id: "wrath",
		name: "Wrath",
		icon: Swords,
		category: "sins",
		blurb: "The marsh where everyone is right, forever."
	},
	{
		id: "sloth",
		name: "Sloth",
		icon: CloudMoon,
		category: "sins",
		blurb: "Belphegor. The gate can wait. So can you."
	}
];
var WIDGETS = [
	{
		id: "strife",
		name: "The Weighing",
		blurb: "God and Satan, scored twice a day",
		w: 4,
		h: 3,
		opens: "strife"
	},
	{
		id: "horologe",
		name: "Horologe",
		blurb: "Analog hour. The day burns down",
		w: 4,
		h: 2,
		opens: "horologe"
	},
	{
		id: "firmament",
		name: "Firmament",
		blurb: "Weather of the pit, not the sky",
		w: 2,
		h: 2,
		opens: "atlas"
	},
	{
		id: "pyre",
		name: "Pyre",
		blurb: "The charge left in the glass",
		w: 2,
		h: 2,
		opens: "vitae"
	},
	{
		id: "pacts",
		name: "Pacts",
		blurb: "What is sworn for today",
		w: 4,
		h: 2,
		opens: "pacts"
	},
	{
		id: "choir",
		name: "Choir",
		blurb: "The hymn currently in the air",
		w: 4,
		h: 2,
		opens: "choir"
	},
	{
		id: "omen",
		name: "Omen",
		blurb: "Demon of this hour",
		w: 2,
		h: 2,
		opens: "horologe"
	},
	{
		id: "rites",
		name: "Rites",
		blurb: "Torch, veil, tether, chorus",
		w: 2,
		h: 2,
		opens: "veil"
	},
	{
		id: "tithe",
		name: "Tithe",
		blurb: "Cinders on the book",
		w: 2,
		h: 2,
		opens: "ledger"
	}
];
var SIN_COPY = {
	pride: {
		patron: "Lucifer",
		dominion: "The high seat",
		rite: "He does not tempt. He offers the chair and leaves the room, so the fall can be called a choice."
	},
	greed: {
		patron: "Mammon",
		dominion: "The counting house",
		rite: "Every sum is a door. He will show you a larger one behind it, and charge you for the hinge."
	},
	lust: {
		patron: "Asmodeus",
		dominion: "The endless storm",
		rite: "Not tenderness. Weather. You are carried, and the ground is a rumor."
	},
	envy: {
		patron: "Leviathan",
		dominion: "The deep eye",
		rite: "A light moves on someone else's water. You follow it until your own goes out."
	},
	gluttony: {
		patron: "Beelzebub",
		dominion: "The unending table",
		rite: "The plate is generous. That is the cruelty. Hunger is the only thing that stays full."
	},
	wrath: {
		patron: "Amon",
		dominion: "The boiling marsh",
		rite: "Both of you are correct. The mud does not care, and neither of you will climb out to check."
	},
	sloth: {
		patron: "Belphegor",
		dominion: "The unlatched gate",
		rite: "Nothing is required of you. That is the pact. The gate stays open because you will not walk through."
	}
};
var OMENS = [
	{
		name: "Asmodeus",
		dominion: "Storm",
		line: "The wind has your name and will not set it down."
	},
	{
		name: "Belphegor",
		dominion: "Sloth",
		line: "The gate is open. Sitting is also an answer."
	},
	{
		name: "Mammon",
		dominion: "Coin",
		line: "Count something. He is already counting you."
	},
	{
		name: "Leviathan",
		dominion: "Deep",
		line: "A light that isn't yours is still a light."
	},
	{
		name: "Lilith",
		dominion: "Threshold",
		line: "She left the latch up. That was not kindness."
	},
	{
		name: "Beelzebub",
		dominion: "Swarm",
		line: "The table is set again. You know how this ends."
	},
	{
		name: "Samael",
		dominion: "Venom",
		line: "A small dose, taken on time, still counts."
	},
	{
		name: "Azazel",
		dominion: "Scapegoat",
		line: "Someone has to carry it. It does not have to be you. It will be."
	},
	{
		name: "Abaddon",
		dominion: "Pit",
		line: "The floor has opinions. Stand where it is still floor."
	},
	{
		name: "Baphomet",
		dominion: "Balance",
		line: "Both horns are honest. The scale is not a friend."
	},
	{
		name: "Astaroth",
		dominion: "Reveal",
		line: "What you hid is already in the choir's book."
	},
	{
		name: "Belial",
		dominion: "Without a master",
		line: "No one is coming to forbid this. Decide anyway."
	}
];
var TRACKS = [
	{
		id: "gate",
		title: "Gate Processional",
		artist: "The Lower Choir",
		hz: 55
	},
	{
		id: "ash",
		title: "Ash Canticle",
		artist: "Cinder Sisters",
		hz: 73
	},
	{
		id: "storm",
		title: "Storm of the Second",
		artist: "Unnamed",
		hz: 49
	},
	{
		id: "ice",
		title: "Still on the Ice",
		artist: "Ninth Quiet",
		hz: 41
	},
	{
		id: "debt",
		title: "Hymn for Unpaid Debts",
		artist: "Mammon's Clerk",
		hz: 65
	}
];
var CIRCLES = [
	{
		n: "I",
		name: "Limbo",
		line: "The virtuous who never signed. A grey wind, no fire.",
		air: "Cool, papery"
	},
	{
		n: "II",
		name: "Lust",
		line: "An eternal storm. Bodies carried, never landed.",
		air: "Crosswind"
	},
	{
		n: "III",
		name: "Gluttony",
		line: "Cold filthy rain over a ground that will not drain.",
		air: "Wet cold"
	},
	{
		n: "IV",
		name: "Greed",
		line: "Weights pushed in opposite directions, forever almost meeting.",
		air: "Iron dust"
	},
	{
		n: "V",
		name: "Wrath",
		line: "The marsh. Everyone bites the person nearest.",
		air: "Sulphur steam"
	},
	{
		n: "VI",
		name: "Heresy",
		line: "Burning tombs with the lids half on, so the argument can continue.",
		air: "Oven breath"
	},
	{
		n: "VII",
		name: "Violence",
		line: "A river, a wood, a sand. Three ways to spend a temper.",
		air: "Hot grit"
	},
	{
		n: "VIII",
		name: "Fraud",
		line: "Malebolge. Ten ditches, each a more precise lie.",
		air: "Pitch"
	},
	{
		n: "IX",
		name: "Treachery",
		line: "Ice. The worst of them are quiet, because the cold has their mouths.",
		air: "Still, below zero"
	}
];
var ARTICLES = [
	{
		id: "gazette",
		kicker: "Gate Gazette",
		title: "The arch is unlatched again",
		body: ["Watchers on the plain report the horned gate standing open for a third night. No procession has come through. The coals in the cracks are brighter than last week, which the clerks are calling weather and the choir is calling a decision.", "Residents of the first circle are advised to keep to the paved side. The wind there has started answering to names."]
	},
	{
		id: "market",
		kicker: "Soul Bazaar",
		title: "Cinders hold, names do not",
		body: ["A name traded at dawn was worth forty cinders by the counting house bell and twenty-six by dusk. Mammon's clerks blame liquidity. Everyone else blames Mammon's clerks.", "Wallpapers, packs, and hours remain priced in attention. Gehenna does not take coin. The pit already has yours."]
	},
	{
		id: "hymnal",
		kicker: "Hymnal",
		title: "How to hear the lower choir",
		body: ["Do not look for a melody you can hum at a table. The processional sits under speech, around a low G, and refuses to resolve. If it resolves, you are hearing something else, and you should close the app.", "The Canticle of Ash is shorter. It is not kinder."]
	}
];
var COURT = [
	{
		id: "lilith",
		name: "Lilith",
		title: "Keeper of the latch",
		line: "She does not invite. She stops locking."
	},
	{
		id: "mammon",
		name: "Mammon",
		title: "Chancellor of sums",
		line: "Bring a number or do not bring yourself."
	},
	{
		id: "belial",
		name: "Belial",
		title: "Without a master",
		line: "He will not forbid you. He will watch you do it."
	},
	{
		id: "charon",
		name: "Charon",
		title: "The fare",
		line: "Missed calls from the crossing. He does not leave voicemail."
	},
	{
		id: "asmodeus",
		name: "Asmodeus",
		title: "Lord of the storm",
		line: "Affection is not his instrument. Weather is."
	},
	{
		id: "beelzebub",
		name: "Beelzebub",
		title: "Lord of the table",
		line: "Eat. The refusal is also a serving."
	},
	{
		id: "abaddon",
		name: "Abaddon",
		title: "The pit's mouth",
		line: "A location more than a person. Still listed."
	},
	{
		id: "astaroth",
		name: "Astaroth",
		title: "The reveal",
		line: "Knows what you almost said in the confessional."
	}
];
var FILES = [
	{
		id: "aud",
		folder: "Pacts",
		name: "mammon-audience.scroll",
		body: "Audience at the eleventh bell. Bring the tally. Do not bring excuses; they are priced as a second visit."
	},
	{
		id: "gate",
		folder: "Pacts",
		name: "gate-inspection.scroll",
		body: "Walk the arch at dusk. Note whether the latch is up. Do not step through to check the other side. That is a different appointment."
	},
	{
		id: "score",
		folder: "Hymns",
		name: "ash-canticle.score",
		body: "Low G, then a fifth, then nothing for four breaths. Repeat until the room feels smaller. Stop if you start to enjoy it."
	},
	{
		id: "roll",
		folder: "Rolls",
		name: "last-throw.txt",
		body: "Bones fell five and two. The pit nodded, narrowly. Recorded so you cannot pretend it was a six."
	}
];
var CALLS = [
	{
		who: "Charon",
		detail: "Missed · the crossing",
		kind: "missed"
	},
	{
		who: "Lilith",
		detail: "Incoming · 2 min",
		kind: "in"
	},
	{
		who: "The Counting House",
		detail: "Outgoing · 11 min",
		kind: "out"
	},
	{
		who: "Belial",
		detail: "Incoming · 40 sec",
		kind: "in"
	}
];
var SEED_NOTICES = [
	{
		id: "n1",
		appId: "missives",
		title: "Lilith",
		body: "The gate is unlatched. I didn't do it for you.",
		when: "Dawn"
	},
	{
		id: "n2",
		appId: "pacts",
		title: "Audience",
		body: "Mammon expects you at the eleventh bell. Bring the tally.",
		when: "Today"
	},
	{
		id: "n3",
		appId: "choir",
		title: "Lower choir",
		body: "Gate Processional is in the air again.",
		when: "Now"
	},
	{
		id: "n4",
		appId: "atlas",
		title: "Ashfall",
		body: "Ninth ward. The ice is sweating. Walk the paved side.",
		when: "Watch"
	}
];
var SEED_THREADS = [
	{
		id: "lilith",
		name: "Lilith",
		preview: "The gate is unlatched.",
		unread: true,
		lines: [{
			who: "them",
			text: "The gate is unlatched. I didn't do it for you."
		}, {
			who: "them",
			text: "If you walk through, walk alone. Crowds make the arch mean something."
		}]
	},
	{
		id: "mammon",
		name: "Mammon",
		preview: "Your tally is light.",
		unread: true,
		lines: [{
			who: "them",
			text: "Your tally is light by thirteen cinders."
		}, {
			who: "them",
			text: "Eleventh bell. Counting house. Do not send a proxy; I charge them double and still ask for you."
		}]
	},
	{
		id: "belial",
		name: "Belial",
		preview: "No one is stopping you.",
		unread: false,
		lines: [
			{
				who: "them",
				text: "You asked what you're allowed. That isn't my office."
			},
			{
				who: "me",
				text: "Then who forbids it?"
			},
			{
				who: "them",
				text: "No one. That's the part you keep trying to negotiate."
			}
		]
	},
	{
		id: "nine",
		name: "The Nine",
		preview: "Ashfall over the ward.",
		unread: false,
		lines: [{
			who: "them",
			text: "Ashfall over the ninth ward until the moon drops."
		}, {
			who: "them",
			text: "The choir will not pause for it. Cover your mouth or don't."
		}]
	},
	{
		id: "charon",
		name: "Charon",
		preview: "You missed the crossing.",
		unread: true,
		lines: [{
			who: "them",
			text: "You missed the crossing. I don't wait, and I don't write this twice."
		}]
	}
];
var REPLIES = [
	"Heard. The gate keeps your words warmer than you do.",
	"Come down. Bring the tally.",
	"Not now. The ash is still deciding.",
	"Signed. Don't make me ask twice.",
	"The choir already knows. You're late to it."
];
function appById(id) {
	return APPS.find((a) => a.id === id);
}
function widgetSpec(id) {
	return WIDGETS.find((w) => w.id === id);
}
function omenAt(date) {
	return OMENS[date.getHours() % OMENS.length];
}
var PACTS = [
	{
		id: "p1",
		dayOffset: 0,
		time: "11:00",
		title: "Audience with Mammon",
		where: "Counting house"
	},
	{
		id: "p2",
		dayOffset: 0,
		time: "18:30",
		title: "Gate inspection",
		where: "The horned arch"
	},
	{
		id: "p3",
		dayOffset: 1,
		time: "Dawn",
		title: "Candle rite",
		where: "Nave"
	},
	{
		id: "p4",
		dayOffset: 3,
		time: "Dusk",
		title: "Lilith, unscheduled",
		where: "The stair"
	},
	{
		id: "p5",
		dayOffset: 6,
		time: "Night",
		title: "Ice walk, ninth",
		where: "The paved side"
	}
];
function dayKey(date) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function shiftDay(date, offset) {
	const next = new Date(date);
	next.setDate(next.getDate() + offset);
	next.setHours(0, 0, 0, 0);
	return next;
}
function pactOn(date, today) {
	const target = dayKey(date);
	return PACTS.filter((p) => dayKey(shiftDay(today, p.dayOffset)) === target);
}
var FORECAST = {
	place: "The pit",
	condition: "Ashfall",
	temp: 41,
	line: "Cinder wind off the caldera. Not your sky.",
	hours: [
		{
			h: "Now",
			t: 41
		},
		{
			h: "+1",
			t: 44
		},
		{
			h: "+2",
			t: 46
		},
		{
			h: "+3",
			t: 43
		},
		{
			h: "+4",
			t: 39
		}
	]
};
var HEARTHS = [
	{
		id: "americas",
		name: "Americas",
		short: "Amer"
	},
	{
		id: "europe",
		name: "Europe",
		short: "Euro"
	},
	{
		id: "africa",
		name: "Africa",
		short: "Afr"
	},
	{
		id: "asia",
		name: "Asia",
		short: "Asia"
	},
	{
		id: "oceania",
		name: "Oceania",
		short: "Pac"
	},
	{
		id: "seas",
		name: "High seas",
		short: "Seas"
	}
];
function hash32(seed) {
	let h = 2166136261;
	for (let i = 0; i < seed.length; i++) {
		h ^= seed.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}
function unit(seed) {
	let x = seed >>> 0;
	x ^= x << 13;
	x ^= x >>> 17;
	x ^= x << 5;
	return (x >>> 0) / 4294967296;
}
function weighWorld(now) {
	const half = now.getHours() < 12 ? "dawn" : "dusk";
	const key = `${dayKey(now)}:${half}`;
	const hearths = HEARTHS.map((hearth) => ({
		id: hearth.id,
		name: hearth.name,
		short: hearth.short,
		god: 18 + Math.floor(unit(hash32(`${key}:${hearth.id}`)) * 65)
	}));
	const god = Math.round(hearths.reduce((sum, hearth) => sum + hearth.god, 0) / hearths.length);
	const satan = 100 - god;
	const delta = god - 50;
	const light = [...hearths].sort((a, b) => b.god - a.god)[0];
	const dark = [...hearths].sort((a, b) => a.god - b.god)[0];
	const tilt = delta === 0 ? "Neither" : delta > 0 ? "God" : "Satan";
	const margin = Math.abs(delta);
	const hold = margin === 0 ? "The world is split clean down the middle." : margin < 6 ? `A narrow hold for ${tilt}.` : margin < 12 ? `${tilt} is ahead, not safe.` : `${tilt} has the weight of this half.`;
	const verdict = delta > 8 ? "God has more of the world than Satan this half. The pit is spending, not winning." : delta > 0 ? "God is slightly heavier. The world is arguing, and the argument is close." : delta === 0 ? "Dead even. Neither throne is collecting." : delta > -9 ? "Satan has the lean. God has not left the field." : "The world is burning toward Satan. The scale is honest about it.";
	return {
		half,
		struck: half === "dawn" ? "Dawn" : "Dusk",
		holds: half === "dawn" ? "noon" : "midnight",
		god,
		satan,
		delta,
		hearths,
		line: `${hold} Lightest: ${light.name}. Darkest: ${dark.name}.`,
		verdict
	};
}
function halfRemaining(now) {
	const next = new Date(now);
	if (now.getHours() < 12) next.setHours(12, 0, 0, 0);
	else next.setHours(24, 0, 0, 0);
	const mins = Math.max(0, Math.round((next.getTime() - now.getTime()) / 6e4));
	const h = Math.floor(mins / 60);
	const m = mins % 60;
	return h > 0 ? `${h}h ${m}m` : `${m}m`;
}
function burnedPercent(now) {
	if (!now) return 0;
	const t = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
	return Math.round(t / 86400 * 100);
}
var DEFAULT_PAGES = [
	[
		{
			kind: "widget",
			widget: "strife"
		},
		{
			kind: "widget",
			widget: "horologe"
		},
		{
			kind: "widget",
			widget: "firmament"
		},
		{
			kind: "widget",
			widget: "pyre"
		},
		{
			kind: "app",
			appId: "missives"
		},
		{
			kind: "app",
			appId: "grimoire"
		},
		{
			kind: "app",
			appId: "atlas"
		},
		{
			kind: "app",
			appId: "reliquary"
		},
		{
			kind: "app",
			appId: "pacts"
		},
		{
			kind: "app",
			appId: "choir"
		},
		{
			kind: "app",
			appId: "ledger"
		},
		{
			kind: "folder",
			id: "sins",
			name: "Sins",
			appIds: [
				"pride",
				"greed",
				"lust",
				"envy",
				"gluttony",
				"wrath",
				"sloth"
			]
		}
	],
	[
		{
			kind: "widget",
			widget: "pacts"
		},
		{
			kind: "widget",
			widget: "choir"
		},
		{
			kind: "app",
			appId: "edicts"
		},
		{
			kind: "app",
			appId: "scrolls"
		},
		{
			kind: "app",
			appId: "bazaar"
		},
		{
			kind: "app",
			appId: "wagers"
		},
		{
			kind: "app",
			appId: "trials"
		},
		{
			kind: "app",
			appId: "vitae"
		},
		{
			kind: "app",
			appId: "veil"
		},
		{
			kind: "app",
			appId: "torch"
		}
	],
	[
		{
			kind: "widget",
			widget: "omen"
		},
		{
			kind: "widget",
			widget: "rites"
		},
		{
			kind: "widget",
			widget: "tithe"
		},
		{
			kind: "app",
			appId: "confessional"
		},
		{
			kind: "app",
			appId: "court"
		},
		{
			kind: "app",
			appId: "coffer"
		},
		{
			kind: "app",
			appId: "horologe"
		}
	]
];
var DEFAULT_DOCK = [
	"dial",
	"missives",
	"sigils",
	"lens",
	"gehenna"
];
function uid() {
	return Math.random().toString(36).slice(2, 10);
}
var live = null;
function startDrone(hz) {
	stopDrone();
	const ctx = new AudioContext();
	const osc = ctx.createOscillator();
	const osc2 = ctx.createOscillator();
	const filter = ctx.createBiquadFilter();
	const gain = ctx.createGain();
	osc.type = "sine";
	osc.frequency.value = hz;
	osc2.type = "triangle";
	osc2.frequency.value = hz * 1.5;
	filter.type = "lowpass";
	filter.frequency.value = 220;
	gain.gain.value = .03;
	osc.connect(filter);
	osc2.connect(filter);
	filter.connect(gain);
	gain.connect(ctx.destination);
	ctx.resume();
	osc.start();
	osc2.start();
	let stopped = false;
	live = {
		ctx,
		osc,
		osc2,
		stop() {
			if (stopped) return;
			stopped = true;
			try {
				osc.stop();
				osc2.stop();
			} catch {}
			ctx.close();
		}
	};
}
function setDroneHz(hz) {
	if (!live) {
		startDrone(hz);
		return;
	}
	const now = live.ctx.currentTime;
	live.osc.frequency.setTargetAtTime(hz, now, .05);
	live.osc2.frequency.setTargetAtTime(hz * 1.5, now, .05);
}
function stopDrone() {
	live?.stop();
	live = null;
}
function withStrife(pages) {
	if (pages.some((page) => page.some((cell) => cell.kind === "widget" && cell.widget === "strife"))) return pages;
	if (pages.length === 0) return [[{
		kind: "widget",
		widget: "strife"
	}]];
	return pages.map((cells, i) => i === 0 ? [{
		kind: "widget",
		widget: "strife"
	}, ...cells] : cells);
}
var initial = {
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
	notes: [{
		id: "seed-note",
		title: "Latch",
		body: "Check the arch at dusk. Do not step through."
	}],
	whispers: [],
	captures: [],
	threads: SEED_THREADS,
	notices: SEED_NOTICES,
	trackId: "gate",
	cinders: 1284,
	ledger: [
		{
			id: "l1",
			label: "Dawn remittance",
			delta: 40
		},
		{
			id: "l2",
			label: "Name traded back",
			delta: -18
		},
		{
			id: "l3",
			label: "Choir dues",
			delta: -6
		}
	],
	sinsMarked: [],
	trials: 3,
	hintSeen: false,
	humors: [
		62,
		40,
		55,
		33
	]
};
function onHome(pages, appId) {
	return pages.some((page) => page.some((cell) => {
		if (cell.kind === "app") return cell.appId === appId;
		if (cell.kind === "folder") return cell.appIds.includes(appId);
		return false;
	}));
}
function stripApp(pages, appId) {
	return pages.map((page) => page.flatMap((cell) => {
		if (cell.kind === "app" && cell.appId === appId) return [];
		if (cell.kind === "folder") {
			const appIds = cell.appIds.filter((id) => id !== appId);
			return appIds.length ? [{
				...cell,
				appIds
			}] : [];
		}
		return [cell];
	}));
}
function replacement(dock, hidden, removed) {
	const gone = /* @__PURE__ */ new Set([...hidden, removed]);
	const used = new Set(dock.filter((id) => id !== removed));
	return APPS.find((a) => !gone.has(a.id) && !used.has(a.id))?.id ?? "gehenna";
}
var useLauncher = create()(persist((set, get) => ({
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
	setTrack: (trackId) => set({
		trackId,
		progress: 0
	}),
	setProgress: (progress) => set({ progress }),
	dismissNotice: (id) => set({ notices: get().notices.filter((n) => n.id !== id) }),
	sendLine: (threadId, text, reply) => set({ threads: get().threads.map((t) => t.id === threadId ? {
		...t,
		unread: false,
		preview: reply,
		lines: [
			...t.lines,
			{
				who: "me",
				text
			},
			{
				who: "them",
				text: reply
			}
		]
	} : t) }),
	addNote: (title, body) => set({ notes: [{
		id: uid(),
		title,
		body
	}, ...get().notes] }),
	deleteNote: (id) => set({ notes: get().notes.filter((n) => n.id !== id) }),
	addWhisper: (body) => set({ whispers: [{
		id: uid(),
		title: "Spoken",
		body
	}, ...get().whispers] }),
	deleteWhisper: (id) => set({ whispers: get().whispers.filter((n) => n.id !== id) }),
	addCapture: (wall) => set({ captures: [{
		id: uid(),
		wall,
		at: Date.now()
	}, ...get().captures] }),
	toggleSin: (id) => {
		set({ sinsMarked: get().sinsMarked.includes(id) ? get().sinsMarked.filter((s) => s !== id) : [...get().sinsMarked, id] });
	},
	walkCircle: () => set({ trials: get().trials + 1 }),
	stirHumors: () => set({ humors: [
		0,
		1,
		2,
		3
	].map(() => 25 + Math.floor(Math.random() * 70)) }),
	collectTithe: (amount) => set({
		cinders: get().cinders + amount,
		ledger: [{
			id: uid(),
			label: "Tithe collected",
			delta: amount
		}, ...get().ledger].slice(0, 12)
	}),
	pin: (page, appId) => {
		if (onHome(get().pages, appId)) return;
		set({ pages: get().pages.map((cells, i) => i === page ? [...cells, {
			kind: "app",
			appId
		}] : cells) });
	},
	unpin: (appId) => set({ pages: stripApp(get().pages, appId) }),
	hideApp: (appId) => {
		if (appId === "gehenna") return;
		set({
			hidden: get().hidden.includes(appId) ? get().hidden : [...get().hidden, appId],
			dock: get().dock.map((id) => id === appId ? replacement(get().dock, get().hidden, appId) : id),
			pages: stripApp(get().pages, appId)
		});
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
		if (get().pages.some((p) => p.some((c) => c.kind === "widget" && c.widget === widget))) return;
		set({ pages: get().pages.map((cells, i) => i === page ? [{
			kind: "widget",
			widget
		}, ...cells] : cells) });
	},
	removeAt: (page, index) => set({ pages: get().pages.map((cells, i) => i === page ? cells.filter((_, j) => j !== index) : cells) }),
	makeFolder: (page, index) => {
		set({ pages: get().pages.map((cells, i) => {
			if (i !== page) return cells;
			const cell = cells[index];
			if (!cell || cell.kind !== "app") return cells;
			const next = [...cells];
			next[index] = {
				kind: "folder",
				id: uid(),
				name: "Bound",
				appIds: [cell.appId]
			};
			return next;
		}) });
	},
	addToFolder: (folderId, appId) => {
		set({ pages: stripApp(get().pages, appId).map((cells) => cells.map((cell) => cell.kind === "folder" && cell.id === folderId && !cell.appIds.includes(appId) ? {
			...cell,
			appIds: [...cell.appIds, appId]
		} : cell)) });
	},
	resetHome: () => set({
		pages: DEFAULT_PAGES,
		dock: DEFAULT_DOCK,
		hidden: [],
		iconStyle: "seal",
		wallpaper: "gate",
		showLabels: true,
		iconScale: "md",
		accent: "ember"
	})
}), {
	name: "gehenna-launcher",
	version: 2,
	migrate: (persisted, version) => {
		if (version >= 2 || !persisted || typeof persisted !== "object") return persisted;
		const state = persisted;
		if (!Array.isArray(state.pages)) return state;
		return {
			...state,
			pages: withStrife(state.pages)
		};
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
		humors: s.humors
	})
}));
function isOnHome(pages, appId) {
	return onHome(pages, appId);
}
function foldersIn(pages) {
	return pages.flatMap((page) => page.filter((c) => c.kind === "folder"));
}
function trackHz(id) {
	return TRACKS.find((t) => t.id === id)?.hz ?? TRACKS[0].hz;
}
function pauseChoir() {
	stopDrone();
	useLauncher.getState().setPlaying(false);
}
function toggleChoir() {
	const s = useLauncher.getState();
	if (s.playing) {
		pauseChoir();
		return;
	}
	if (!s.chorus) return;
	startDrone(trackHz(s.trackId));
	s.setPlaying(true);
}
function playTrack(id) {
	const s = useLauncher.getState();
	s.setTrack(id);
	if (!s.chorus) {
		s.setPlaying(false);
		stopDrone();
		return;
	}
	if (s.playing) setDroneHz(trackHz(id));
	else startDrone(trackHz(id));
	s.setPlaying(true);
}
function stepTrack(dir) {
	const s = useLauncher.getState();
	const n = TRACKS[(TRACKS.findIndex((t) => t.id === s.trackId) + dir + TRACKS.length) % TRACKS.length];
	playTrack(n.id);
}
function tickChoir() {
	const s = useLauncher.getState();
	if (!s.playing) return;
	const next = s.progress + 1 / 48;
	if (next >= 1) {
		const n = TRACKS[(TRACKS.findIndex((t) => t.id === s.trackId) + 1) % TRACKS.length];
		s.setTrack(n.id);
		if (s.chorus) setDroneHz(n.hz);
		return;
	}
	s.setProgress(next);
}
function Sigil({ id, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		"aria-hidden": true,
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { id })
	});
}
function Mark({ id }) {
	switch (id) {
		case "dial": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M6.2 4.4h3.1c.7 0 1.2.5 1.2 1.2v4.6c0 .6-.4 1-1 1.1H8.5l-1.4 2V11H6.6c-.8 0-1.4-.6-1.4-1.4V5.6c0-.7.4-1.2 1-1.2zm8.2 0h3.1c.6 0 1 .5 1 1.2v4c0 .8-.6 1.4-1.4 1.4h-.2v2l-1.5-2h-.9c-.6 0-1.1-.5-1.1-1.1V5.6c0-.7.5-1.2 1.2-1.2zM9.3 9.8h5.4v1.5H9.3z"
		});
		case "missives": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			fillRule: "evenodd",
			d: "M3.4 6.2h17.2v11.6H3.4V6.2zm1.5 1.5 7.1 5.2 7.1-5.2v1.7l-7.1 5.2-7.1-5.2V7.7z"
		});
		case "grimoire": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M4.2 5.2c0-.7.6-1.2 1.3-1.2h5.6v15.2H5.5c-.7 0-1.3-.6-1.3-1.3V5.2zM12.9 4h5.9c.7 0 1.2.5 1.2 1.2v12.7c0 .7-.5 1.3-1.2 1.3h-5.9V4z"
		});
		case "atlas": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M12 2.2 15.1 8.9 22 12l-6.9 3.1L12 21.8 8.9 15.1 2 12l6.9-3.1L12 2.2z"
		});
		case "reliquary": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "currentColor",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fillRule: "evenodd",
				d: "M4.2 4.4h15.6v15.2H4.2V4.4zm1.7 1.7v11.8h12.2V6.1H5.9z"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7.3 15.4 10.2 11.4l2 2.1 1.5-1.5 2.9 3.4H7.3z" })]
		});
		case "lens": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			fillRule: "evenodd",
			d: "M8 6.2h1.8l1.1-1.6h2.2L14.2 6.2H16.6c.8 0 1.4.6 1.4 1.4v8.8c0 .8-.6 1.4-1.4 1.4H7.4c-.8 0-1.4-.6-1.4-1.4V7.6c0-.8.6-1.4 1.4-1.4H8zm4 2.2a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z"
		});
		case "choir": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "currentColor",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "8",
					cy: "16.6",
					r: "2.3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "16.1",
					cy: "14.4",
					r: "2.3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "9.9",
					y: "4.4",
					width: "1.6",
					height: "12.1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "15.2",
					y: "3",
					width: "1.6",
					height: "11.3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M11.5 4.4h3.7l1.6-1.2v2.2l-5.3 1.4V4.4z" })
			]
		});
		case "pacts": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M8 3.2h1.7V5h4.6V3.2H16V5h1.8c.8 0 1.4.6 1.4 1.4v12c0 .8-.6 1.4-1.4 1.4H6.2c-.8 0-1.4-.6-1.4-1.4V6.4C4.8 5.6 5.4 5 6.2 5H8V3.2zm-1.6 6.2h11.2v1.5H6.4V9.4z"
		});
		case "sigils": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "m12 1.8 1.7 6.2 6.4-2.2-4.2 5 6.3.8-5.1 3.6 2.4 6-5.5-3.4-5.5 3.4 2.4-6L2 11.6l6.3-.8-4.2-5L10.3 8 12 1.8z"
		});
		case "ledger": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "currentColor",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "12",
					cy: "7",
					rx: "6.2",
					ry: "2.4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.8 7.2v3c0 1.4 2.8 2.5 6.2 2.5s6.2-1.1 6.2-2.5v-3c-1.2 1-3.4 1.6-6.2 1.6s-5-.6-6.2-1.6z" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.8 11.5v3c0 1.4 2.8 2.5 6.2 2.5s6.2-1.1 6.2-2.5v-3c-1.2 1-3.4 1.6-6.2 1.6s-5-.6-6.2-1.6z" })
			]
		});
		case "edicts": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M12 3.1a1 1 0 0 1 1 1v.5c2.7.6 4.6 2.7 4.6 5.5V14l1.5 2.3H4.9L6.4 14v-3.9c0-2.8 1.9-4.9 4.6-5.5V4.1a1 1 0 0 1 1-1zM10.1 17.4a1.9 1.9 0 0 0 3.8 0h-3.8z"
		});
		case "scrolls": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M7.2 4.2h8.8A2.4 2.4 0 0 1 18.4 6.6 2.4 2.4 0 0 1 16 9H14.8v7.6c0 1.2-1 2.2-2.2 2.2H7.4A3.2 3.2 0 0 1 4.2 15.6V7.4a3.2 3.2 0 0 1 3-3.2zm.1 2.2c-.7 0-1.2.5-1.2 1.1v.5h1.3V6.4z"
		});
		case "bazaar": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M3 10.2 12 3.4l9 6.8v1.5H3v-1.5zm1.3 2.3h15.4V20H4.3v-7.5z"
		});
		case "wagers": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			fillRule: "evenodd",
			d: "M6 4.4h12A1.6 1.6 0 0 1 19.6 6v12a1.6 1.6 0 0 1-1.6 1.6H6A1.6 1.6 0 0 1 4.4 18V6A1.6 1.6 0 0 1 6 4.4zM7.2 8.2a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm7.6 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0zM11 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0zM7.2 15.8a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm7.6 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0z"
		});
		case "trials": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "currentColor",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "8.5",
					cy: "8",
					rx: "2.1",
					ry: "3.2",
					transform: "rotate(-16 8.5 8)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "6.4",
					cy: "4.1",
					r: ".7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "8.2",
					cy: "3.3",
					r: ".7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "9.9",
					cy: "3.9",
					r: ".7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "15.6",
					cy: "16.2",
					rx: "2.1",
					ry: "3.2",
					transform: "rotate(14 15.6 16.2)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "13.4",
					cy: "12.2",
					r: ".7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "15.2",
					cy: "11.4",
					r: ".7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "16.9",
					cy: "12",
					r: ".7"
				})
			]
		});
		case "vitae": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M12 2.4s5.8 6.2 5.8 9.8a5.8 5.8 0 0 1-11.6 0c0-3.6 5.8-9.8 5.8-9.8z"
		});
		case "veil": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M14.4 3.1a7.6 7.6 0 1 0 5.4 12.9A6.3 6.3 0 0 1 14.4 3.1z"
		});
		case "torch": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M12 2c2.4 2.8 4.8 4.8 4.8 8.2 0 2.7-2.1 4.8-4.8 4.8S7.2 12.9 7.2 10.2C7.2 6.8 9.6 4.8 12 2zM10.5 14.6h3V18h2.3v1.7H8.2V18h2.3v-3.4z"
		});
		case "confessional": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "currentColor",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "9",
					y: "2.5",
					width: "6",
					height: "9.4",
					rx: "3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7.1 10.2a4.9 4.9 0 0 0 9.8 0h-1.7a3.2 3.2 0 0 1-6.4 0H7.1z" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "11.1",
					y: "15.2",
					width: "1.8",
					height: "3.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "8.1",
					y: "18.4",
					width: "7.8",
					height: "1.6",
					rx: ".4"
				})
			]
		});
		case "coffer": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M4 10.4h16v8.4H4v-8.4zm.4 0C4.6 7.3 7.8 5 12 5s7.4 2.3 7.6 5.4H4.4z"
		});
		case "court": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "currentColor",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "8",
					cy: "7.2",
					r: "2.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "16",
					cy: "7.6",
					r: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.5 18.6c.5-3.3 2.6-4.9 4.6-4.9s4.1 1.6 4.6 4.9H3.5zm8.6 0c.4-2.5 1.8-4 3.7-4.4 1.7.2 3.1 1.5 3.9 4.4h-7.6z" })
			]
		});
		case "horologe": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			fillRule: "evenodd",
			d: "M12 3.1a8.9 8.9 0 1 0 0 17.8 8.9 8.9 0 0 0 0-17.8zm.8 4.2v4.2l2.7 1.6-.8 1.3-3.5-2.1V7.3h1.6z"
		});
		case "gehenna": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			fillRule: "evenodd",
			d: "m12 2.2 2.1 1.8h2.6l.2 2.6 2.2 1.4-.8 2.5 1.6 2.1-2 1.8.2 2.6H14.7L13 19.6 12 21.8l-1-2.2-2.4-1.2H6.1l.2-2.6-2-1.8 1.6-2.1-.8-2.5 2.2-1.4.2-2.6h2.6L12 2.2zm0 6.2a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z"
		});
		case "pride": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "m3.6 16.2 2.5-8 3.3 3.2L12 4.8l2.6 6.6 3.3-3.2 2.5 8H3.6zm.5 1.4h15.8V20H4.1v-2.4z"
		});
		case "greed": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M6.2 4h11.6L21 10.2 12 20.6 3 10.2 6.2 4z"
		});
		case "lust": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M12 19.6S5.2 15.4 5.2 11a3.7 3.7 0 0 1 6.8-2 3.7 3.7 0 0 1 6.8 2c0 4.4-6.8 8.6-6.8 8.6z"
		});
		case "envy": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			fillRule: "evenodd",
			d: "M2.4 12C4.8 8 8.1 6 12 6s7.2 2 9.6 6c-2.4 4-5.7 6-9.6 6s-7.2-2-9.6-6zM12 14.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8z"
		});
		case "gluttony": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M6.8 4h10.4l-.9 5.4a4.3 4.3 0 0 1-3.5 3.5V16.2h3.2V18H8v-1.8h3.2v-3.3A4.3 4.3 0 0 1 7.7 9.4L6.8 4z"
		});
		case "wrath": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "currentColor",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "10.7",
				y: "2.2",
				width: "2.6",
				height: "16",
				rx: ".5",
				transform: "rotate(42 12 12)"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "10.7",
				y: "2.2",
				width: "2.6",
				height: "16",
				rx: ".5",
				transform: "rotate(-42 12 12)"
			})]
		});
		case "sloth": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "currentColor",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13.6 3.2a5.8 5.8 0 1 0 3.8 10.1A5 5 0 0 1 13.6 3.2z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.6 18.2h8.8a2.3 2.3 0 0 0 .3-4.6 2.8 2.8 0 0 0-5.3-1 2.4 2.4 0 0 0-3.8.3 2.1 2.1 0 0 0 0 5.3z" })]
		});
		case "strife": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "currentColor",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "11.15",
					y: "3",
					width: "1.7",
					height: "14"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "5",
					y: "16.5",
					width: "14",
					height: "1.8",
					rx: ".3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "4",
					y: "5.2",
					width: "16",
					height: "1.5",
					rx: ".2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.2 7.1h6.2L9.3 10.8a2.7 2.7 0 0 1-5.1 0L4.2 7.1zm9.4 0h6.2l-1.1 3.7a2.7 2.7 0 0 1-5.1 0l.1-3.7z" })
			]
		});
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "5",
			fill: "currentColor"
		});
	}
}
function formatNum(n) {
	return new Intl.NumberFormat("en-US").format(n);
}
function useMounted() {
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setMounted(true), []);
	return mounted;
}
function useNow(ms = 1e3) {
	const mounted = useMounted();
	const [now, setNow] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setNow(/* @__PURE__ */ new Date());
		const id = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), ms);
		return () => window.clearInterval(id);
	}, [ms]);
	return mounted ? now : null;
}
function useBattery() {
	const [state, setState] = (0, import_react.useState)({
		level: .73,
		charging: false
	});
	(0, import_react.useEffect)(() => {
		const nav = navigator;
		if (!nav.getBattery) return;
		let bat = null;
		let dead = false;
		const sync = () => {
			if (!bat || dead) return;
			setState({
				level: bat.level,
				charging: bat.charging
			});
		};
		nav.getBattery().then((b) => {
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
var PLATE = {
	seal: "plate-seal",
	brand: "plate-brand",
	cinder: "plate-cinder",
	relic: "plate-relic"
};
var SCALE = {
	sm: "plate-sm",
	md: "plate-md",
	lg: "plate-lg"
};
function Plate({ appId, scale, badge, mini }) {
	const style = useLauncher((s) => s.iconStyle);
	const storeScale = useLauncher((s) => s.iconScale);
	const veil = useLauncher((s) => s.veil);
	if (!appById(appId)) return null;
	const showBadge = !veil && badge != null && badge > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("plate", PLATE[style], mini ? "plate-sm" : SCALE[scale ?? storeScale]),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sigil, { id: appId }), showBadge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "badge",
			children: badge > 9 ? "9+" : badge
		}) : null]
	});
}
function useHold(onHold) {
	const timer = (0, import_react.useRef)(null);
	const start = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const held = (0, import_react.useRef)(false);
	function clear() {
		if (timer.current != null) window.clearTimeout(timer.current);
		timer.current = null;
	}
	return {
		held,
		bind: {
			onPointerDown: (e) => {
				held.current = false;
				start.current = {
					x: e.clientX,
					y: e.clientY
				};
				clear();
				timer.current = window.setTimeout(() => {
					held.current = true;
					onHold();
				}, 460);
			},
			onPointerMove: (e) => {
				const dx = e.clientX - start.current.x;
				const dy = e.clientY - start.current.y;
				if (Math.hypot(dx, dy) > 10) clear();
			},
			onPointerUp: clear,
			onPointerCancel: clear,
			onContextMenu: (e) => {
				e.preventDefault();
				held.current = true;
				onHold();
			}
		}
	};
}
function Sheet({ title, onClose, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-40 flex flex-col justify-end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "absolute inset-0 bg-ink/60",
			"aria-label": "Close",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative max-h-[78%] overflow-y-auto rounded-t-3xl border border-bone/15 bg-ink-2 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-3 h-1 w-10 rounded-full bg-bone/25" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg tracking-wide text-bone",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-col gap-1",
					children
				})
			]
		})]
	});
}
function SheetRow({ label, detail, onClick, danger }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick,
		className: cn("flex min-h-12 items-center justify-between gap-3 rounded-2xl px-3 text-left transition-transform duration-150 active:scale-[0.96]", danger ? "text-ember" : "text-bone"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm",
			children: label
		}), detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs text-ash",
			children: detail
		}) : null]
	});
}
function Activity({ title, onClose, action, children, bare }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "activity-in absolute inset-0 z-50 flex flex-col bg-ink text-bone",
		children: [!bare ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex shrink-0 items-center gap-1 px-1 pt-[max(0.4rem,env(safe-area-inset-top))] pb-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					"aria-label": "Back",
					className: "grid size-11 place-items-center rounded-full text-bone transition-transform duration-150 active:scale-[0.96]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "min-w-0 flex-1 truncate font-display text-lg tracking-wide",
					children: title
				}),
				action
			]
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("min-h-0 flex-1", bare ? "" : "overflow-y-auto scroll-none"),
			children
		})]
	});
}
function Field({ value, onChange, placeholder, area }) {
	const cls = "w-full rounded-2xl border border-bone/15 bg-ink px-3 text-sm text-bone outline-none placeholder:text-ash";
	if (area) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		value,
		onChange: (e) => onChange(e.target.value),
		placeholder,
		rows: 4,
		className: cn(cls, "py-3")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		value,
		onChange: (e) => onChange(e.target.value),
		placeholder,
		className: cn(cls, "h-12")
	});
}
function Switch({ on, label, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		role: "switch",
		"aria-checked": on,
		"aria-label": label,
		onClick,
		className: cn("h-7 w-12 shrink-0 rounded-full p-1 transition-colors", on ? "bg-accent" : "bg-bone/20"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("block size-5 rounded-full bg-bone transition-transform", on && "translate-x-5") })
	});
}
function clockLabel(now) {
	if (!now) return "Analog clock";
	return `${now.toLocaleTimeString([], {
		hour: "numeric",
		minute: "2-digit"
	})}. ${burnedPercent(now)} percent of the day has burned away`;
}
function BurningClock({ className, detailed }) {
	const now = useNow(200);
	const uid = (0, import_react.useId)().replace(/:/g, "");
	const h = now ? now.getHours() : 0;
	const m = now ? now.getMinutes() : 0;
	const s = now ? now.getSeconds() + now.getMilliseconds() / 1e3 : 0;
	const hourAngle = (h % 12 + m / 60) * 30;
	const minAngle = (m + s / 60) * 6;
	const secAngle = s * 6;
	const frac = (h * 3600 + m * 60 + s) / 86400;
	const r = 40;
	const circ = 2 * Math.PI * r;
	const dash = circ * frac;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 100 100",
		className,
		role: "img",
		"aria-label": clockLabel(now),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
				id: `${uid}-face`,
				cx: "50%",
				cy: "40%",
				r: "65%",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: "#3a241c"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: "#100807"
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "50",
				cy: "50",
				r: "46",
				fill: "#1a100c",
				stroke: "var(--color-gold)",
				strokeWidth: "1.2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "50",
				cy: "50",
				r: "38",
				fill: `url(#${uid}-face)`
			}),
			pie(frac, 36) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: pie(frac, 36),
				fill: "color-mix(in oklab, var(--color-ember) 42%, #140806)"
			}) : null,
			[
				.16,
				.34,
				.52,
				.7,
				.86
			].filter((t) => t < frac).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "50",
				y1: "50",
				x2: "50",
				y2: "24",
				stroke: "var(--color-ember)",
				strokeOpacity: "0.45",
				strokeWidth: "0.45",
				transform: `rotate(${t * 360} 50 50)`
			}, t)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "50",
				cy: "50",
				r,
				fill: "none",
				stroke: "color-mix(in oklab, var(--color-bone) 22%, transparent)",
				strokeWidth: "3.2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "50",
				cy: "50",
				r,
				fill: "none",
				stroke: "var(--color-ember)",
				strokeWidth: "3.2",
				strokeDasharray: `${Math.max(dash, .01)} ${circ}`,
				transform: "rotate(-90 50 50)"
			}),
			Array.from({ length: 12 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "50",
				y1: "14",
				x2: "50",
				y2: i % 3 === 0 ? 19 : 16.5,
				stroke: "var(--color-gold)",
				strokeWidth: i % 3 === 0 ? 1.5 : .7,
				transform: `rotate(${i * 30} 50 50)`
			}, i)),
			detailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				fill: "var(--color-gold)",
				fontFamily: "var(--font-display)",
				fontSize: "5",
				textAnchor: "middle",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "50",
						y: "26",
						children: "XII"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "76",
						y: "52",
						children: "III"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "50",
						y: "80",
						children: "VI"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "24",
						y: "52",
						children: "IX"
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				transform: `rotate(${hourAngle} 50 50)`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "50",
					y1: "52",
					x2: "50",
					y2: "30",
					stroke: "var(--color-bone)",
					strokeWidth: "2.4",
					strokeLinecap: "round"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				transform: `rotate(${minAngle} 50 50)`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "50",
					y1: "54",
					x2: "50",
					y2: "22",
					stroke: "var(--color-gold)",
					strokeWidth: "1.5",
					strokeLinecap: "round"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				transform: `rotate(${secAngle} 50 50)`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "50",
					y1: "58",
					x2: "50",
					y2: "18",
					stroke: "var(--color-ember)",
					strokeWidth: "0.7"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "50",
					cy: "18",
					r: "1.15",
					fill: "var(--color-gold)"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				transform: `rotate(${frac * 360} 50 50)`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					className: "fuse-flame",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M50 7.2c1.7 2.4 2.6 3.8 2.6 5.4 0 1.7-1.2 2.8-2.6 2.8s-2.6-1.1-2.6-2.8c0-1.6.9-3 2.6-5.4z",
						fill: "var(--color-ember)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M50 10.4c.7 1 .9 1.5.9 2.1 0 .7-.4 1.2-.9 1.2s-.9-.5-.9-1.2c0-.6.2-1.1.9-2.1z",
						fill: "var(--color-gold)"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "50",
				cy: "50",
				r: "2.3",
				fill: "var(--color-gold)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "50",
				cy: "50",
				r: "1",
				fill: "var(--color-ember)"
			})
		]
	});
}
function pie(frac, radius) {
	if (frac <= .004) return "";
	if (frac >= .999) return `M50 ${50 - radius} a${radius} ${radius} 0 1 1 0 ${radius * 2} a${radius} ${radius} 0 1 1 0-${radius * 2}`;
	const a = frac * Math.PI * 2;
	const x = 50 + Math.sin(a) * radius;
	const y = 50 - Math.cos(a) * radius;
	const large = frac > .5 ? 1 : 0;
	return `M50 50 L50 ${50 - radius} A${radius} ${radius} 0 ${large} 1 ${x} ${y} Z`;
}
function WeighingFace({ spacious }) {
	const now = useNow(1e3);
	if (!now) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "p-3 text-xs tracking-widest text-ash uppercase",
		children: "The scale is listening"
	});
	const weigh = weighWorld(now);
	const left = halfRemaining(now);
	const readout = weigh.delta === 0 ? "Even" : weigh.delta > 0 ? `+${weigh.delta} God` : `−${Math.abs(weigh.delta)} Satan`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex h-full flex-col", spacious ? "gap-4 px-4 py-2 pb-8" : "gap-1.5 p-2.5"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-ash uppercase",
					children: "The weighing"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-ash tabular-nums",
					children: [
						weigh.struck,
						" · holds until ",
						weigh.holds
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Battle, {
				god: weigh.god,
				tall: spacious
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-2 overflow-hidden rounded-full bg-ink",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-y-0 left-0 bg-gold",
						style: { width: `${weigh.god}%` }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-y-0 right-0 bg-ember",
						style: { width: `${weigh.satan}%` }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-y-0 w-px bg-bone",
						style: { left: `${weigh.god}%` }
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs tracking-widest text-gold uppercase",
						children: ["God ", weigh.god]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: cn("font-display leading-none text-bone tabular-nums", spacious ? "text-3xl" : "text-lg"),
						children: readout
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs tracking-widest text-ember uppercase",
						children: ["Satan ", weigh.satan]
					})
				]
			}),
			spacious ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-pretty text-ash",
						children: weigh.verdict
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-ash",
						children: [
							"Struck at ",
							weigh.struck.toLowerCase(),
							". Next weighing at ",
							weigh.holds,
							" · ",
							left,
							". The figure does not move between."
						]
					}),
					weigh.hearths.map((hearth) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[4.5rem_1fr_2rem] items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-bone",
								children: hearth.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative h-2 overflow-hidden rounded-full bg-ink",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-y-0 left-0 bg-gold",
									style: { width: `${hearth.god}%` }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-y-0 right-0 bg-ember",
									style: { width: `${100 - hearth.god}%` }
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-right text-xs text-ash tabular-nums",
								children: hearth.god
							})
						]
					}, hearth.id))
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-6 gap-1",
				children: weigh.hearths.map((hearth) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					title: hearth.name,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-3.5 overflow-hidden rounded-sm bg-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-y-0 left-0 bg-gold",
							style: { width: `${hearth.god}%` }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-y-0 right-0 bg-ember",
							style: { width: `${100 - hearth.god}%` }
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 truncate text-center text-xs text-ash",
						children: hearth.short
					})]
				}, hearth.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "line-clamp-2 text-xs text-ash",
				children: weigh.line
			})] })
		]
	});
}
function Battle({ god, tall }) {
	const x = 62 + god / 100 * 196;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 320 72",
		className: tall ? "h-28 w-full" : "h-11 w-full",
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "28",
				y1: "58",
				x2: "292",
				y2: "58",
				stroke: "color-mix(in oklab, var(--color-bone) 25%, transparent)",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				transform: "translate(40 34)",
				children: [
					Array.from({ length: 10 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: "0",
						y1: "-20",
						x2: "0",
						y2: "-26",
						stroke: "var(--color-gold)",
						strokeWidth: "1.4",
						transform: `rotate(${i * 36})`
					}, i)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						r: "13",
						fill: "var(--color-gold)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						r: "5.5",
						fill: "var(--color-bone)"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				transform: "translate(280 36)",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						r: "13",
						fill: "#140806",
						stroke: "var(--color-ember)",
						strokeWidth: "1.4"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M-7 -2 L-15 -18 L-2 -8 Z",
						fill: "var(--color-ember)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M7 -2 L15 -18 L2 -8 Z",
						fill: "var(--color-ember)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cy: "2",
						r: "2.4",
						fill: "var(--color-ember)"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				transform: `translate(${x} 46)`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					className: "fuse-flame",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M0 12 C 7 7 6 -4 0 -14 C -6 -4 -7 7 0 12",
						fill: "var(--color-ember)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M0 7 C 3 4 2.4 -2 0 -7 C -2.4 -2 -3 4 0 7",
						fill: "var(--color-gold)"
					})]
				})
			})
		]
	});
}
function WidgetFace({ id, page, index, onOpen, onHold }) {
	const hold = useHold(onHold);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel h-full min-w-0 overflow-hidden",
		...hold.bind,
		onClick: (e) => {
			if (hold.held.current) return;
			if (e.target.closest("button")) return;
			onOpen?.();
		},
		children: [
			id === "horologe" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Horologe$1, {}) : null,
			id === "firmament" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Firmament, {}) : null,
			id === "pyre" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pyre, {}) : null,
			id === "pacts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PactsWidget, {}) : null,
			id === "choir" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoirWidget, {}) : null,
			id === "omen" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OmenWidget, {}) : null,
			id === "rites" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickRites, { tall: true }) : null,
			id === "tithe" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tithe, {}) : null,
			id === "strife" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeighingFace, {}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "sr-only",
				children: [
					"Widget on page ",
					page + 1,
					", slot ",
					index + 1
				]
			})
		]
	});
}
function Horologe$1() {
	const now = useNow(1e3);
	const ash = burnedPercent(now);
	const date = now ? now.toLocaleDateString([], {
		weekday: "short",
		month: "short",
		day: "numeric"
	}) : "The hour is listening";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full items-center gap-3 p-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BurningClock, { className: "size-20 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-ash uppercase",
					children: "Horologe"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-lg leading-tight text-bone",
					children: date
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-ember tabular-nums",
					children: [ash, "% ash"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-ash",
					children: "The day is burning down"
				})
			]
		})]
	});
}
function Firmament() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col justify-between p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-ash uppercase",
					children: FORECAST.place
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xl leading-tight text-bone",
					children: FORECAST.condition
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-display text-3xl leading-none text-accent tabular-nums",
					children: [FORECAST.temp, "°"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-ash",
				children: FORECAST.line
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-between",
				children: FORECAST.hours.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-ash",
						children: h.h
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-bone tabular-nums",
						children: [h.t, "°"]
					})]
				}, h.h))
			})
		]
	});
}
function Pyre() {
	const bat = useBattery();
	const pct = Math.round(bat.level * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col justify-between p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-ash uppercase",
					children: "Pyre"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-4 text-accent" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-display text-3xl leading-none text-bone tabular-nums",
				children: [pct, "%"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-ash",
				children: bat.charging ? "Drinking flame" : "Soul flame"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1.5 overflow-hidden rounded-full bg-bone/15",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-full bg-accent",
					style: { width: `${pct}%` }
				})
			})
		]
	});
}
function PactsWidget() {
	const now = useNow();
	const items = now ? pactOn(now, now) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col p-3.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs tracking-widest text-ash uppercase",
			children: "Sworn today"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2 flex flex-1 flex-col justify-center gap-2",
			children: [items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-bone",
				children: "The day is unsworn."
			}) : null, items.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-12 shrink-0 text-xs text-accent tabular-nums",
					children: p.time
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 truncate text-sm text-bone",
					children: p.title
				})]
			}, p.id))]
		})]
	});
}
function ChoirWidget() {
	const trackId = useLauncher((s) => s.trackId);
	const playing = useLauncher((s) => s.playing);
	const progress = useLauncher((s) => s.progress);
	const chorus = useLauncher((s) => s.chorus);
	const track = TRACKS.find((t) => t.id === trackId) ?? TRACKS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full items-center gap-3 p-3.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
				appId: "choir",
				scale: "md"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-display text-base text-bone",
						children: track.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-xs text-ash",
						children: chorus ? track.artist : "Chorus is veiled"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 h-1 overflow-hidden rounded-full bg-bone/15",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-accent",
							style: { width: `${Math.round(progress * 100)}%` }
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				"aria-label": playing ? "Pause" : "Play",
				"data-no-drag": true,
				onPointerDown: (e) => e.stopPropagation(),
				onClick: () => toggleChoir(),
				className: "grid size-11 shrink-0 place-items-center rounded-full bg-bone text-ink transition-transform duration-150 active:scale-[0.96]",
				children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-5" })
			})
		]
	});
}
function OmenWidget() {
	const now = useNow();
	const omen = now ? omenAt(now) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col justify-between p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-widest text-ash uppercase",
				children: "This hour"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xl leading-tight text-bone",
				children: omen?.name ?? "—"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-accent",
				children: omen?.dominion ?? ""
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-ash",
				children: omen?.line ?? "Listening."
			})
		]
	});
}
function QuickRites({ tall }) {
	const torch = useLauncher((s) => s.torch);
	const veil = useLauncher((s) => s.veil);
	const tether = useLauncher((s) => s.tether);
	const chorus = useLauncher((s) => s.chorus);
	const setTorch = useLauncher((s) => s.setTorch);
	const setVeil = useLauncher((s) => s.setVeil);
	const setTether = useLauncher((s) => s.setTether);
	const setChorus = useLauncher((s) => s.setChorus);
	const tiles = [
		{
			id: "torch",
			on: torch,
			label: "Torch",
			icon: Flashlight,
			toggle: () => setTorch(!torch)
		},
		{
			id: "veil",
			on: veil,
			label: "Veil",
			icon: Moon,
			toggle: () => setVeil(!veil)
		},
		{
			id: "tether",
			on: tether,
			label: "Tether",
			icon: tether ? Wifi : WifiOff,
			toggle: () => setTether(!tether)
		},
		{
			id: "chorus",
			on: chorus,
			label: "Chorus",
			icon: chorus ? Volume2 : VolumeX,
			toggle: () => {
				if (chorus) pauseChoir();
				setChorus(!chorus);
			}
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("grid gap-1.5", tall ? "h-full grid-cols-2 p-2" : "grid-cols-4"),
		children: tiles.map((t) => {
			const Icon = t.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				"aria-pressed": t.on,
				"data-no-drag": true,
				onPointerDown: (e) => e.stopPropagation(),
				onClick: t.toggle,
				className: cn("flex flex-col items-start justify-between rounded-xl px-2 py-1.5 text-left transition-transform duration-150 active:scale-[0.96]", t.on ? "bg-accent text-ink" : "bg-bone/10 text-bone"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs",
					children: t.label
				})]
			}, t.id);
		})
	});
}
function Tithe() {
	const cinders = useLauncher((s) => s.cinders);
	const last = useLauncher((s) => s.ledger)[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col justify-between p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-widest text-ash uppercase",
				children: "Cinders"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-3xl leading-none text-bone tabular-nums",
				children: formatNum(cinders)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-ash",
				children: last ? `${last.delta > 0 ? "+" : ""}${last.delta} · ${last.label}` : "The book is quiet"
			})
		]
	});
}
function widgetSpan(id) {
	const spec = widgetSpec(id);
	return `${spec.w === 4 ? "col-span-4" : "col-span-2"} ${spec.h === 3 ? "row-span-3" : "row-span-2"}`;
}
function ActivityHost({ appId, onClose }) {
	const app = appById(appId);
	if (!app) return null;
	if (SIN_COPY[appId]) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sin, {
		id: appId,
		onClose
	});
	const screen = SCREENS[appId];
	if (!screen) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: app.name,
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 text-sm text-ash",
			children: app.blurb
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(screen, { onClose });
}
var SCREENS = {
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
	gehenna: Gehenna
};
function Dial({ onClose }) {
	const [num, setNum] = (0, import_react.useState)("");
	const [call, setCall] = (0, import_react.useState)(null);
	const [secs, setSecs] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!call) return;
		setSecs(0);
		const id = window.setInterval(() => setSecs((s) => s + 1), 1e3);
		return () => window.clearInterval(id);
	}, [call]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Dial",
		onClose,
		children: call ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col items-center justify-between px-6 py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-ash uppercase",
						children: "On the line"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-3xl text-bone",
						children: call
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-accent tabular-nums",
						children: [
							Math.floor(secs / 60),
							":",
							String(secs % 60).padStart(2, "0")
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setCall(null),
				className: "grid size-20 place-items-center rounded-full bg-ember text-bone transition-transform duration-150 active:scale-[0.96]",
				"aria-label": "End call",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-sm tracking-widest",
					children: "End"
				})
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4",
				children: CALLS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setCall(c.who),
					className: "flex w-full items-center justify-between border-b border-bone/10 py-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm text-bone",
						children: c.who
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("text-xs", c.kind === "missed" ? "text-ember" : "text-ash"),
						children: c.detail
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4 text-ash" })]
				}, c.who + c.detail))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-auto px-6 pb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 h-8 text-center font-display text-2xl tracking-widest text-bone tabular-nums",
						children: num || " "
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-3",
						children: [
							"1",
							"2",
							"3",
							"4",
							"5",
							"6",
							"7",
							"8",
							"9",
							"*",
							"0",
							"#"
						].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setNum((n) => (n + k).slice(0, 16)),
							className: "grid h-14 place-items-center rounded-full bg-bone/10 font-display text-xl text-bone transition-transform duration-150 active:scale-[0.96]",
							children: k
						}, k))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center justify-center gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								"aria-label": "Delete digit",
								onClick: () => setNum((n) => n.slice(0, -1)),
								className: "grid size-14 place-items-center text-ash",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								"aria-label": "Call",
								onClick: () => num && setCall(num),
								className: "grid size-16 place-items-center rounded-full bg-accent text-ink transition-transform duration-150 active:scale-[0.96]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-14" })
						]
					})
				]
			})]
		})
	});
}
function Missives({ onClose }) {
	const threads = useLauncher((s) => s.threads);
	const sendLine = useLauncher((s) => s.sendLine);
	const [open, setOpen] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)("");
	const thread = threads.find((t) => t.id === open);
	function openThread(id) {
		setOpen(id);
		useLauncher.setState({ threads: useLauncher.getState().threads.map((t) => t.id === id ? {
			...t,
			unread: false
		} : t) });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: thread ? thread.name : "Missives",
		onClose: thread ? () => setOpen(null) : onClose,
		children: thread ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-1 flex-col gap-2 overflow-y-auto px-4 py-2",
				children: thread.lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("max-w-[85%] rounded-2xl px-3 py-2 text-sm", line.who === "me" ? "ml-auto bg-accent text-ink" : "bg-bone/10 text-bone"),
					children: line.text
				}, i))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex gap-2 border-t border-bone/10 p-3",
				onSubmit: (e) => {
					e.preventDefault();
					const text = draft.trim();
					if (!text) return;
					const reply = REPLIES[thread.lines.length % REPLIES.length];
					sendLine(thread.id, text, reply);
					setDraft("");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					value: draft,
					onChange: setDraft,
					placeholder: "Write back"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "h-12 shrink-0 rounded-2xl bg-accent px-4 text-sm text-ink",
					type: "submit",
					children: "Send"
				})]
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-2",
			children: threads.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => openThread(t.id),
				className: "flex w-full items-center gap-3 rounded-2xl px-2 py-3 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
					appId: "missives",
					scale: "sm"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-bone",
							children: t.name
						}), t.unread ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-ember" }) : null]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-xs text-ash",
						children: t.preview
					})]
				})]
			}, t.id))
		})
	});
}
function Grimoire({ onClose }) {
	const [id, setId] = (0, import_react.useState)(null);
	const article = ARTICLES.find((a) => a.id === id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: article ? article.kicker : "Grimoire",
		onClose: article ? () => setId(null) : onClose,
		children: article ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "px-5 py-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl text-balance text-bone",
				children: article.title
			}), article.body.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-pretty text-bone/90",
				children: p
			}, p.slice(0, 24)))]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-2 px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs text-ash",
				children: "gehenna://bound"
			}), ARTICLES.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setId(a.id),
				className: "rounded-2xl border border-bone/10 px-4 py-3 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs tracking-widest text-accent uppercase",
					children: a.kicker
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block font-display text-lg text-bone",
					children: a.title
				})]
			}, a.id))]
		})
	});
}
function Atlas({ onClose }) {
	const [open, setOpen] = (0, import_react.useState)("I");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Activity, {
		title: "Atlas",
		onClose,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "px-4 pb-2 text-sm text-ash",
			children: [FORECAST.condition, ". Nine rooms, one descent."]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-3",
			children: CIRCLES.map((c) => {
				const on = open === c.n;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setOpen(on ? null : c.n),
					className: "mb-2 w-full rounded-2xl border border-bone/10 px-4 py-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-display text-lg text-bone",
							children: [
								c.n,
								" · ",
								c.name
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-accent",
							children: c.air
						})]
					}), on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-2 block text-sm text-pretty text-ash",
						children: c.line
					}) : null]
				}, c.n);
			})
		})]
	});
}
function Reliquary({ onClose }) {
	const captures = useLauncher((s) => s.captures);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Reliquary",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-2 px-3 pb-6",
			children: [captures.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "overflow-hidden rounded-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: `/wallpapers/${c.wall}.jpg`,
					alt: "",
					className: "aspect-[3/4] w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
					className: "px-1 py-1 text-xs text-ash",
					children: ["Kept ", new Date(c.at).toLocaleTimeString([], {
						hour: "numeric",
						minute: "2-digit"
					})]
				})]
			}, c.id)), WALLPAPERS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "overflow-hidden rounded-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: `/wallpapers/${w.id}.jpg`,
					alt: w.name,
					className: "aspect-[3/4] w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: "px-1 py-1 text-xs text-bone",
					children: w.name
				})]
			}, w.id))]
		})
	});
}
function Lens({ onClose }) {
	const wall = useLauncher((s) => s.wallpaper);
	const addCapture = useLauncher((s) => s.addCapture);
	const captures = useLauncher((s) => s.captures);
	const [flash, setFlash] = (0, import_react.useState)(false);
	const [picked, setPicked] = (0, import_react.useState)(wall);
	function shoot() {
		addCapture(picked);
		setFlash(true);
		navigator.vibrate?.(18);
		window.setTimeout(() => setFlash(false), 140);
	}
	const last = captures[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Lens",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-3 min-h-0 flex-1 overflow-hidden rounded-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: `/wallpapers/${picked}.jpg`,
						alt: "Viewfinder",
						className: "h-full w-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-3 border border-bone/40" }),
					flash ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-bone" }) : null
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-6 py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2",
						children: WALLPAPERS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": w.name,
							onClick: () => setPicked(w.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: `/wallpapers/${w.id}.jpg`,
								alt: "",
								className: cn("size-12 rounded-xl object-cover", picked === w.id && "ring-2 ring-accent")
							})
						}, w.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "Capture",
						onClick: shoot,
						className: "grid size-16 place-items-center rounded-full border-4 border-bone transition-transform duration-150 active:scale-[0.96]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-12 rounded-full bg-bone" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "size-12 overflow-hidden rounded-xl bg-bone/10",
						children: last ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: `/wallpapers/${last.wall}.jpg`,
							alt: "Last capture",
							className: "size-full object-cover"
						}) : null
					})
				]
			})]
		})
	});
}
function Choir({ onClose }) {
	const trackId = useLauncher((s) => s.trackId);
	const playing = useLauncher((s) => s.playing);
	const progress = useLauncher((s) => s.progress);
	const chorus = useLauncher((s) => s.chorus);
	const setProgress = useLauncher((s) => s.setProgress);
	const track = TRACKS.find((t) => t.id === trackId) ?? TRACKS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Choir",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col px-5 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid flex-1 place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-xs text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
								appId: "choir",
								scale: "lg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 font-display text-2xl text-balance text-bone",
								children: track.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-ash",
								children: chorus ? track.artist : "Chorus is veiled in settings"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"data-no-drag": true,
					"aria-label": "Hymn position",
					type: "range",
					min: 0,
					max: 100,
					value: Math.round(progress * 100),
					onChange: (e) => setProgress(Number(e.target.value) / 100),
					className: "w-full"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex items-center justify-center gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": "Previous",
							onClick: () => stepTrack(-1),
							className: "grid size-12 place-items-center text-bone",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": playing ? "Pause" : "Play",
							onClick: () => toggleChoir(),
							className: "grid size-16 place-items-center rounded-full bg-bone text-ink transition-transform duration-150 active:scale-[0.96]",
							children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": "Next",
							onClick: () => stepTrack(1),
							className: "grid size-12 place-items-center text-bone",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, {})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 flex flex-col",
					children: TRACKS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => playTrack(t.id),
						className: cn("flex items-center justify-between py-2 text-left", t.id === trackId ? "text-accent" : "text-bone"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm",
							children: t.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-ash",
							children: t.artist
						})]
					}, t.id))
				})
			]
		})
	});
}
function Pacts({ onClose }) {
	const now = useNow();
	if (!now) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Pacts",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 text-sm text-ash",
			children: "Opening the book."
		})
	});
	const year = now.getFullYear();
	const month = now.getMonth();
	const first = new Date(year, month, 1).getDay();
	const days = new Date(year, month + 1, 0).getDate();
	const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Pacts",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xl text-bone",
					children: now.toLocaleDateString([], {
						month: "long",
						year: "numeric"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-7 gap-1 text-center text-xs text-ash",
					children: [[
						"S",
						"M",
						"T",
						"W",
						"T",
						"F",
						"S"
					].map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: d }, d + i)), cells.map((d, i) => {
						if (!d) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}, `e${i}`);
						const marked = pactOn(new Date(year, month, d), now).length > 0;
						const today = d === now.getDate();
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("grid h-9 place-items-center rounded-full tabular-nums", today && "bg-accent text-ink", !today && marked && "text-accent", !today && !marked && "text-bone"),
							children: d
						}, d);
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 flex flex-col gap-3 pb-6",
					children: PACTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-20 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-accent",
								children: p.dayOffset === 0 ? "Today" : p.dayOffset === 1 ? "Tomorrow" : shiftDay(now, p.dayOffset).toLocaleDateString([], {
									month: "short",
									day: "numeric"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-ash tabular-nums",
								children: p.time
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-bone",
							children: p.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-ash",
							children: p.where
						})] })]
					}, p.id))
				})
			]
		})
	});
}
function Sigils({ onClose }) {
	const style = useLauncher((s) => s.iconStyle);
	const setIconStyle = useLauncher((s) => s.setIconStyle);
	const hidden = useLauncher((s) => s.hidden);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Sigils",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pb-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: PACKS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setIconStyle(p.id),
						className: cn("rounded-2xl border px-3 py-3 text-left", style === p.id ? "border-accent bg-accent/15" : "border-bone/10"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm text-bone",
							children: p.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs text-ash",
							children: p.line
						})]
					}, p.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-xs tracking-widest text-ash uppercase",
					children: "The pack, on the glass"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid grid-cols-4 gap-3",
					children: APPS.filter((a) => !hidden.includes(a.id)).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
							appId: a.id,
							scale: "md"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-full truncate text-center text-xs text-ash",
							children: a.name
						})]
					}, a.id))
				})
			]
		})
	});
}
function Ledger({ onClose }) {
	const cinders = useLauncher((s) => s.cinders);
	const ledger = useLauncher((s) => s.ledger);
	const collect = useLauncher((s) => s.collectTithe);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Ledger",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-ash uppercase",
					children: "On the book"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-5xl text-bone tabular-nums",
					children: formatNum(cinders)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-ash",
					children: "Cinders. Not coin. Mammon still cares."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => collect(8 + Math.floor(Math.random() * 33)),
					className: "mt-4 h-12 rounded-full bg-accent px-5 text-sm text-ink",
					children: "Collect a tithe"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 flex flex-col",
					children: ledger.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-bone/10 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-bone",
							children: line.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: cn("text-sm tabular-nums", line.delta < 0 ? "text-ember" : "text-gold"),
							children: [line.delta > 0 ? "+" : "", line.delta]
						})]
					}, line.id))
				})
			]
		})
	});
}
function Edicts({ onClose }) {
	const notices = useLauncher((s) => s.notices);
	const dismiss = useLauncher((s) => s.dismissNotice);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Edicts",
		onClose,
		children: notices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 text-sm text-ash",
			children: "Nothing announced. The pit is briefly polite."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-col gap-2 px-3",
			children: notices.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-bone/10 px-3 py-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-accent",
							children: n.when
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-bone",
							children: n.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-ash",
							children: n.body
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "Dismiss",
						onClick: () => dismiss(n.id),
						className: "text-ash",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
					})]
				})
			}, n.id))
		})
	});
}
function Scrolls({ onClose }) {
	const notes = useLauncher((s) => s.notes);
	const add = useLauncher((s) => s.addNote);
	const remove = useLauncher((s) => s.deleteNote);
	const [title, setTitle] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	const [writing, setWriting] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Scrolls",
		onClose,
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: () => setWriting((v) => !v),
			className: "px-3 text-sm text-accent",
			children: writing ? "Close" : "Inscribe"
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4",
			children: [
				writing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mb-4 flex flex-col gap-2",
					onSubmit: (e) => {
						e.preventDefault();
						if (!title.trim() && !body.trim()) return;
						add(title.trim() || "Untitled", body.trim());
						setTitle("");
						setBody("");
						setWriting(false);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							value: title,
							onChange: setTitle,
							placeholder: "Title"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							value: body,
							onChange: setBody,
							placeholder: "What should the glass remember?",
							area: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "h-11 rounded-full bg-accent text-sm text-ink",
							type: "submit",
							children: "Keep"
						})
					]
				}) : null,
				notes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-ash",
					children: "No scrolls yet."
				}) : null,
				notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 rounded-2xl border border-bone/10 px-3 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg text-bone",
							children: n.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": "Burn scroll",
							onClick: () => remove(n.id),
							className: "text-ash",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-pretty text-ash",
						children: n.body
					})]
				}, n.id))
			]
		})
	});
}
function Bazaar({ onClose }) {
	const wallpaper = useLauncher((s) => s.wallpaper);
	const setWallpaper = useLauncher((s) => s.setWallpaper);
	const style = useLauncher((s) => s.iconStyle);
	const setStyle = useLauncher((s) => s.setIconStyle);
	const pages = useLauncher((s) => s.pages);
	const addWidget = useLauncher((s) => s.addWidget);
	const placed = new Set(pages.flatMap((p) => p.flatMap((c) => c.kind === "widget" ? [c.widget] : [])));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Bazaar",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pb-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-ash uppercase",
					children: "Walls"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid grid-cols-3 gap-2",
					children: WALLPAPERS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setWallpaper(w.id),
						className: "text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: `/wallpapers/${w.id}.jpg`,
							alt: w.name,
							className: cn("aspect-[3/4] w-full rounded-2xl object-cover", wallpaper === w.id && "ring-2 ring-accent")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xs text-bone",
							children: w.name
						})]
					}, w.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xs tracking-widest text-ash uppercase",
					children: "Packs"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-col gap-2",
					children: PACKS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setStyle(p.id),
						className: "flex items-center justify-between rounded-2xl border border-bone/10 px-3 py-3 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm text-bone",
							children: p.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-ash",
							children: p.line
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-accent",
							children: style === p.id ? "Worn" : "Wear"
						})]
					}, p.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xs tracking-widest text-ash uppercase",
					children: "Widgets"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-col gap-2",
					children: WIDGETS.map((w) => {
						const on = placed.has(w.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							disabled: on,
							onClick: () => addWidget(0, w.id),
							className: "flex items-center justify-between rounded-2xl border border-bone/10 px-3 py-3 text-left disabled:opacity-60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm text-bone",
								children: w.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-ash",
								children: w.blurb
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-accent",
								children: on ? "On home" : "Place"
							})]
						}, w.id);
					})
				})
			]
		})
	});
}
function Wagers({ onClose }) {
	const [dice, setDice] = (0, import_react.useState)([5, 2]);
	const [rolling, setRolling] = (0, import_react.useState)(false);
	const [line, setLine] = (0, import_react.useState)("Last throw was five and two. The pit nodded, narrowly.");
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
				setLine(sum === 7 ? "Seven. The pit nods and pretends it meant to." : sum > 7 ? "The pit favors you. Don't thank it." : "The pit takes. Pay it in silence.");
				navigator.vibrate?.(12);
			}
		}, 70);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Wagers",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col items-center justify-center px-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-4",
					children: dice.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid size-24 place-items-center rounded-2xl border border-gold/50 bg-bone font-display text-5xl text-ink tabular-nums",
						children: d
					}, i))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-xs text-sm text-pretty text-ash",
					children: line
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: roll,
					className: "mt-6 h-12 rounded-full bg-accent px-8 text-sm text-ink transition-transform duration-150 active:scale-[0.96]",
					children: rolling ? "Falling" : "Throw the bones"
				})
			]
		})
	});
}
function Trials({ onClose }) {
	const trials = useLauncher((s) => s.trials);
	const walk = useLauncher((s) => s.walkCircle);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Trials",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col items-center justify-center px-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-ash uppercase",
					children: "Circles walked"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-7xl text-bone tabular-nums",
					children: trials
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-xs text-sm text-ash",
					children: "A circle is whatever you say it was. The pit does not own a pedometer."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: walk,
					className: "mt-6 h-12 rounded-full bg-accent px-6 text-sm text-ink transition-transform duration-150 active:scale-[0.96]",
					children: "Claim a circle"
				})
			]
		})
	});
}
function Vitae({ onClose }) {
	const humors = useLauncher((s) => s.humors);
	const stir = useLauncher((s) => s.stirHumors);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Vitae",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-ash",
					children: "Four humors, none of them a diagnosis. Stir them when the day feels wrong."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 flex flex-col gap-4",
					children: [
						"Blood",
						"Phlegm",
						"Choleric",
						"Melancholy"
					].map((name, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1 flex justify-between text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-bone",
							children: name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-ash tabular-nums",
							children: humors[i]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 overflow-hidden rounded-full bg-bone/10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-accent",
							style: { width: `${humors[i]}%` }
						})
					})] }, name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: stir,
					className: "mt-6 h-12 rounded-full bg-accent px-6 text-sm text-ink",
					children: "Stir the humors"
				})
			]
		})
	});
}
function Veil({ onClose }) {
	const veil = useLauncher((s) => s.veil);
	const setVeil = useLauncher((s) => s.setVeil);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Veil",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between rounded-2xl border border-bone/10 px-4 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-bone",
					children: "Silence the badges"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-ash",
					children: "Until you lift it. The pit can knock later."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					on: veil,
					label: "Veil",
					onClick: () => setVeil(!veil)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-pretty text-ash",
				children: "Counts come off the sigils. The edicts stay in their drawer. Nothing is deleted, only unshown."
			})]
		})
	});
}
function Torch({ onClose }) {
	const setTorch = useLauncher((s) => s.setTorch);
	(0, import_react.useEffect)(() => {
		setTorch(true);
		return () => setTorch(false);
	}, [setTorch]);
	function out() {
		setTorch(false);
		onClose();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		bare: true,
		title: "Torch",
		onClose: out,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: out,
			className: "torch-face flex h-full w-full flex-col items-center justify-end pb-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display tracking-widest text-ink uppercase",
				children: "Extinguish"
			})
		})
	});
}
function Confessional({ onClose }) {
	const whispers = useLauncher((s) => s.whispers);
	const add = useLauncher((s) => s.addWhisper);
	const remove = useLauncher((s) => s.deleteWhisper);
	const [body, setBody] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Activity, {
		title: "Confessional",
		onClose,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "px-4",
			onSubmit: (e) => {
				e.preventDefault();
				if (!body.trim()) return;
				add(body.trim());
				setBody("");
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				value: body,
				onChange: setBody,
				placeholder: "Say it once. The glass keeps it.",
				area: true
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "mt-2 h-11 rounded-full bg-accent px-5 text-sm text-ink",
				type: "submit",
				children: "Leave it"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 px-4",
			children: [whispers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-ash",
				children: "The booth is empty."
			}) : null, whispers.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2 flex items-start justify-between gap-3 rounded-2xl bg-bone/5 px-3 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-bone",
					children: w.body
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"aria-label": "Forget",
					onClick: () => remove(w.id),
					className: "text-ash",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
				})]
			}, w.id))]
		})]
	});
}
function Coffer({ onClose }) {
	const [id, setId] = (0, import_react.useState)(null);
	const file = FILES.find((f) => f.id === id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: file ? file.folder : "Coffer",
		onClose: file ? () => setId(null) : onClose,
		children: file ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-accent",
				children: file.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-pretty text-bone",
				children: file.body
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-3",
			children: FILES.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setId(f.id),
				className: "flex w-full flex-col px-2 py-3 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-ash",
					children: f.folder
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-bone",
					children: f.name
				})]
			}, f.id))
		})
	});
}
function Court({ onClose }) {
	const [id, setId] = (0, import_react.useState)(null);
	const person = COURT.find((c) => c.id === id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: person ? person.name : "Court",
		onClose: person ? () => setId(null) : onClose,
		children: person ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-accent uppercase",
					children: person.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 font-display text-3xl text-bone",
					children: person.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-pretty text-ash",
					children: person.line
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-3",
			children: COURT.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setId(c.id),
				className: "flex w-full items-center gap-3 px-2 py-2.5 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
					appId: "court",
					scale: "sm"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm text-bone",
					children: c.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-xs text-ash",
					children: c.title
				})] })]
			}, c.id))
		})
	});
}
function Horologe({ onClose }) {
	const now = useNow(200);
	const omen = now ? omenAt(now) : null;
	const time = now ? now.toLocaleTimeString([], {
		hour: "numeric",
		minute: "2-digit",
		second: "2-digit"
	}) : "—:—";
	const date = now ? now.toLocaleDateString([], {
		weekday: "long",
		month: "long",
		day: "numeric"
	}) : "";
	const ash = burnedPercent(now);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Horologe",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center px-5 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BurningClock, {
					detailed: true,
					className: "size-64"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 font-display text-2xl text-bone tabular-nums",
					children: time
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-ash",
					children: date
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-ember",
					children: [ash, "% of this day has burned away"]
				}),
				omen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 w-full rounded-3xl border border-bone/10 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-ash uppercase",
							children: "Keeping this hour"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-display text-2xl text-bone",
							children: omen.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-accent",
							children: omen.dominion
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-pretty text-ash",
							children: omen.line
						})
					]
				}) : null
			]
		})
	});
}
function Strife({ onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Strife",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeighingFace, { spacious: true })
	});
}
function Gehenna({ onClose }) {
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
	const [slot, setSlot] = (0, import_react.useState)(null);
	const [armed, setArmed] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: "Gehenna",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-6 px-4 pb-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xs tracking-widest text-ash uppercase",
					children: "Icon pack"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid grid-cols-2 gap-2",
					children: PACKS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setStyle(p.id),
						className: cn("rounded-2xl border px-3 py-3 text-left", style === p.id ? "border-accent" : "border-bone/10"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm text-bone",
							children: p.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-ash",
							children: p.line
						})]
					}, p.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xs tracking-widest text-ash uppercase",
					children: "Wallpaper"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid grid-cols-3 gap-2",
					children: WALLPAPERS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setWallpaper(w.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: `/wallpapers/${w.id}.jpg`,
							alt: w.name,
							className: cn("aspect-[3/4] w-full rounded-2xl object-cover", wallpaper === w.id && "ring-2 ring-accent")
						})
					}, w.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs tracking-widest text-ash uppercase",
							children: "Glass"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-bone",
								children: "Names under sigils"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								on: labels,
								label: "Show names",
								onClick: () => setLabels(!labels)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								"sm",
								"md",
								"lg"
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setScale(s),
								className: cn("h-10 rounded-full text-sm", scale === s ? "bg-accent text-ink" : "bg-bone/10 text-bone"),
								children: s === "sm" ? "Small" : s === "md" ? "Medium" : "Large"
							}, s))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2",
							children: ["ember", "gold"].map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setAccent(a),
								className: cn("h-10 rounded-full text-sm capitalize", accent === a ? "bg-accent text-ink" : "bg-bone/10 text-bone"),
								children: a
							}, a))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs tracking-widest text-ash uppercase",
						children: "Dock"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 grid grid-cols-5 gap-2",
						children: dock.map((id, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSlot(slot === i ? null : i),
							className: "flex flex-col items-center gap-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
								appId: id,
								scale: "sm"
							})
						}, id + i))
					}),
					slot != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid max-h-48 grid-cols-4 gap-2 overflow-y-auto",
						children: APPS.filter((a) => !hidden.includes(a.id)).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setDockSlot(slot, a.id);
								setSlot(null);
							},
							className: "flex flex-col items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
								appId: a.id,
								scale: "sm"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-full truncate text-center text-xs text-ash",
								children: a.name
							})]
						}, a.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-ash",
						children: "Tap a dock sigil, then a replacement."
					})
				] }),
				hidden.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xs tracking-widest text-ash uppercase",
					children: "Buried"
				}), hidden.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => restore(id),
					className: "flex w-full items-center justify-between py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-bone",
						children: appById(id)?.name ?? id
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-accent",
						children: "Restore"
					})]
				}, id))] }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xs tracking-widest text-ash uppercase",
					children: "Gestures"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-pretty text-ash",
					children: "Swipe across the glass to change pages. Swipe up for every sigil. Pull down from the sky for edicts. Press a sigil to move it, bury it, or bind it. This runs in the browser — add it to your home screen and it opens like a launcher."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => {
						if (!armed) {
							setArmed(true);
							return;
						}
						reset();
						setArmed(false);
					},
					className: "h-12 rounded-full border border-ember/50 text-sm text-ember",
					children: armed ? "Tap again to restore the original pit" : "Restore original home"
				})
			]
		})
	});
}
function Sin({ id, onClose }) {
	const copy = SIN_COPY[id];
	const app = appById(id);
	const marked = useLauncher((s) => s.sinsMarked.includes(id));
	const toggle = useLauncher((s) => s.toggleSin);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
		title: app.name,
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col px-5 py-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
					appId: id,
					scale: "lg"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-xs tracking-widest text-accent uppercase",
					children: copy.patron
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl text-bone",
					children: copy.dominion
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-pretty text-ash",
					children: copy.rite
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-bone",
					children: app.blurb
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => toggle(id),
					className: cn("mt-auto mb-6 h-12 rounded-full text-sm", marked ? "bg-bone text-ink" : "bg-accent text-ink"),
					children: marked ? "Marked. Tap to forget." : "Mark this one observed"
				})
			]
		})
	});
}
function Launcher() {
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
	const [page, setPage] = (0, import_react.useState)(0);
	const [dx, setDx] = (0, import_react.useState)(0);
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const [drawer, setDrawer] = (0, import_react.useState)(false);
	const [shade, setShade] = (0, import_react.useState)(false);
	const [app, setApp] = (0, import_react.useState)(null);
	const [folderId, setFolderId] = (0, import_react.useState)(null);
	const [menu, setMenu] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [cat, setCat] = (0, import_react.useState)("all");
	const now = useNow();
	const battery = useBattery();
	const layer = (0, import_react.useRef)(null);
	const origin = (0, import_react.useRef)(null);
	const lock = (0, import_react.useRef)(null);
	const suppress = (0, import_react.useRef)(false);
	const holdTimer = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!playing) return;
		const id = window.setInterval(() => tickChoir(), 1e3);
		return () => window.clearInterval(id);
	}, [playing]);
	(0, import_react.useEffect)(() => {
		function onKey(e) {
			if (e.key === "Escape") {
				if (app) setApp(null);
				else if (menu) setMenu(null);
				else if (folderId) setFolderId(null);
				else if (drawer) setDrawer(false);
				else if (shade) setShade(false);
				return;
			}
			if (app || drawer || shade || menu || folderId) return;
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA") return;
			if (e.key === "ArrowRight") setPage((p) => Math.min(pages.length - 1, p + 1));
			if (e.key === "ArrowLeft") setPage((p) => Math.max(0, p - 1));
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		app,
		drawer,
		shade,
		menu,
		folderId,
		pages.length
	]);
	const gestures = !app && !drawer && !shade && !menu && !folderId;
	const badges = {
		missives: threads.filter((t) => t.unread).length,
		edicts: notices.length,
		pacts: now ? pactOn(now, now).length : 0
	};
	function clearHold() {
		if (holdTimer.current != null) window.clearTimeout(holdTimer.current);
		holdTimer.current = null;
	}
	function openApp(id) {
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
	function onPointerDown(e) {
		if (!gestures) return;
		if (e.target.closest("[data-no-drag], input, textarea")) return;
		const top = layer.current?.getBoundingClientRect().top ?? 0;
		const empty = !e.target.closest("button");
		origin.current = {
			x: e.clientX,
			y: e.clientY,
			localY: e.clientY - top,
			empty
		};
		lock.current = null;
		setDragging(true);
		clearHold();
		if (empty) holdTimer.current = window.setTimeout(() => {
			suppress.current = true;
			setMenu({ type: "home" });
		}, 520);
	}
	function onPointerMove(e) {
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
			setDx(atStart || atEnd ? ox * .35 : ox);
			if (Math.abs(ox) > 16) suppress.current = true;
		}
	}
	function onPointerUp(e) {
		if (!origin.current) return;
		const ox = e.clientX - origin.current.x;
		const oy = e.clientY - origin.current.y;
		const localY = origin.current.localY;
		const height = layer.current?.clientHeight ?? 1;
		if (lock.current === "x") {
			if (ox < -56) setPage((p) => Math.min(pages.length - 1, p + 1));
			else if (ox > 56) setPage((p) => Math.max(0, p - 1));
		} else if (lock.current === "y" && oy < -64 && localY > height * .42) openDrawer();
		else if (lock.current === "y" && oy > 56 && localY < 72) setShade(true);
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
	const time = now ? now.toLocaleTimeString([], {
		hour: "numeric",
		minute: "2-digit"
	}) : "—:—";
	const folder = folderId ? pages.flatMap((p) => p).find((c) => c.kind === "folder" && c.id === folderId) : null;
	const folderCell = folder && folder.kind === "folder" ? folder : null;
	const q = query.trim().toLowerCase();
	const drawerApps = APPS.filter((a) => !hidden.includes(a.id)).filter((a) => q ? a.name.toLowerCase().includes(q) : cat === "all" || a.category === cat).sort((a, b) => a.name.localeCompare(b.name));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "stage",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "device",
			"data-accent": accent,
			"aria-label": "Gehenna launcher",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: `/wallpapers/${wallpaper}.jpg`,
					alt: "",
					draggable: false,
					className: "absolute inset-0 h-full w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "vignette pointer-events-none absolute inset-0" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none absolute inset-0 overflow-hidden",
					"aria-hidden": true,
					children: Array.from({ length: 7 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `mote mote-${i}` }, i))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex h-full flex-col",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setShade(true),
							className: "flex h-11 shrink-0 items-center justify-between px-4 pt-[max(0.25rem,env(safe-area-inset-top))] text-xs text-bone tabular-nums",
							"aria-label": "Open edicts",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: time
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [
									veil ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-3.5" }) : null,
									tether ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "size-3.5 text-ash" }),
									battery.charging ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BatteryCharging, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Battery, { className: "size-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: Math.round(battery.level * 100) })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							ref: layer,
							className: "flex min-h-0 flex-1 flex-col",
							onPointerDown,
							onPointerMove,
							onPointerUp,
							onPointerCancel: onPointerUp,
							onClickCapture: (e) => {
								if (suppress.current) {
									e.preventDefault();
									e.stopPropagation();
								}
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative min-h-0 flex-1 touch-none overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-full",
										style: {
											width: `${count * 100}%`,
											transform: `translate3d(calc(${pct}% + ${dx}px), 0, 0)`,
											transition: dragging ? "none" : "transform 220ms cubic-bezier(0.2, 0, 0, 1)"
										},
										children: pages.map((cells, pageIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
											className: "h-full overflow-y-auto scroll-none px-2.5 pt-1",
											style: { width: `${100 / count}%` },
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "home-grid",
												children: cells.map((cell, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
													cell,
													page: pageIndex,
													index,
													labels: showLabels,
													badge: badges,
													onOpenApp: openApp,
													onOpenFolder: setFolderId,
													onHoldApp: (appId) => setMenu({
														type: "app",
														appId,
														page: pageIndex,
														index
													}),
													onHoldWidget: () => setMenu({
														type: "widget",
														page: pageIndex,
														index
													})
												}, index))
											})
										}, pageIndex))
									})
								}),
								!hintSeen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "pb-1 text-center text-xs text-bone/80",
									children: "Swipe up for every sigil"
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center gap-1 py-1",
									children: pages.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										"aria-label": `Page ${i + 1}`,
										"aria-current": i === page,
										onClick: () => setPage(i),
										className: "grid h-6 w-6 place-items-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-1.5 rounded-full", i === page ? "w-5 bg-accent" : "w-1.5 bg-bone/40") })
									}, i))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid shrink-0 grid-cols-5 px-2 pb-[max(0.6rem,env(safe-area-inset-bottom))]",
									children: dock.map((id, slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DockIcon, {
										appId: id,
										badge: badges[id] ?? 0,
										onOpen: () => openApp(id),
										onHold: () => setMenu({
											type: "dock",
											slot
										})
									}, `${id}-${slot}`))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("absolute inset-0 z-20 flex flex-col bg-ink transition-transform duration-200", shade ? "translate-y-0" : "pointer-events-none -translate-y-full"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 pt-[max(0.8rem,env(safe-area-inset-top))]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex min-w-0 items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BurningClock, { className: "size-20 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-display text-2xl text-bone tabular-nums",
													children: time
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-ash",
													children: now ? now.toLocaleDateString([], {
														weekday: "long",
														month: "long",
														day: "numeric"
													}) : "Edicts"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-ember tabular-nums",
													children: now ? `${Math.round((now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) / 86400 * 100)}% of the day is ash` : "The day is listening"
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setShade(false),
										className: "mb-1 shrink-0 text-sm text-ash",
										children: "Close"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickRites, {})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 min-h-0 flex-1 overflow-y-auto px-4 pb-8",
								children: notices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-ash",
									children: "No edicts. The pit is briefly quiet."
								}) : notices.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-2 rounded-2xl border border-bone/10 bg-ink-2 px-3 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-accent",
												children: n.when
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-bone",
												children: n.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-ash",
												children: n.body
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											"aria-label": "Dismiss edict",
											onClick: () => dismissNotice(n.id),
											className: "text-ash",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
										})]
									})
								}, n.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("absolute inset-0 z-30 flex flex-col bg-ink transition-transform duration-200", drawer ? "translate-y-0" : "pointer-events-none translate-y-full"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 pt-[max(0.75rem,env(safe-area-inset-top))]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-3 h-1 w-10 rounded-full bg-bone/30" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 rounded-full border border-bone/15 bg-ink-2 px-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 text-ash" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: query,
													onChange: (e) => setQuery(e.target.value),
													placeholder: "Seek a sigil",
													"aria-label": "Seek a sigil",
													className: "h-11 w-full bg-transparent text-sm text-bone outline-none placeholder:text-ash"
												}),
												query ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													"aria-label": "Clear search",
													onClick: () => setQuery(""),
													className: "text-ash",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
												}) : null
											]
										}),
										q ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-3 flex gap-2 overflow-x-auto scroll-none pb-1",
											children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setCat(c.id),
												className: cn("h-8 shrink-0 rounded-full px-3 text-xs", cat === c.id ? "bg-accent text-ink" : "bg-bone/10 text-bone"),
												children: c.label
											}, c.id))
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "min-h-0 flex-1 overflow-y-auto px-3 pt-3 pb-6",
									children: drawerApps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "px-2 text-sm text-ash",
										children: "No sigil by that name."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-y-4",
										children: drawerApps.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
											appId: a.id,
											label: showLabels,
											badge: badges[a.id] ?? 0,
											onOpen: () => openApp(a.id),
											onHold: () => setMenu({
												type: "app",
												appId: a.id
											})
										}, a.id))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setDrawer(false),
									className: "pb-[max(0.8rem,env(safe-area-inset-bottom))] text-sm text-ash",
									children: "Close the drawer"
								})
							]
						}),
						folderCell ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute inset-0 z-30 flex items-center justify-center p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "absolute inset-0 bg-ink/55",
								"aria-label": "Close folder",
								onClick: () => setFolderId(null)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "panel relative w-full p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-center font-display text-xl text-bone",
									children: folderCell.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 grid grid-cols-3 gap-3",
									children: folderCell.appIds.filter((id) => !hidden.includes(id)).map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
										appId: id,
										label: true,
										badge: badges[id] ?? 0,
										onOpen: () => openApp(id),
										onHold: () => setMenu({
											type: "app",
											appId: id
										})
									}, id))
								})]
							})]
						}) : null,
						menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuSheet, {
							menu,
							page,
							onClose: () => setMenu(null),
							onOpenApp: openApp,
							onPin: (id) => pin(page, id),
							onUnpin: unpin,
							onHide: hideApp,
							onRemoveWidget: (p, i) => removeAt(p, i),
							onBind: (p, i) => makeFolder(p, i),
							onAddToFolder: addToFolder,
							onWallpaper: setWallpaper,
							onAddWidget: (id) => addWidget(page, id),
							onDock: () => {},
							setMenu
						}) : null,
						app ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityHost, {
							appId: app,
							onClose: () => setApp(null)
						}) : null
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "stage-mark",
			children: "GEHENNA"
		})]
	});
}
function Cell({ cell, page, index, labels, badge, onOpenApp, onOpenFolder, onHoldApp, onHoldWidget }) {
	if (cell.kind === "widget") {
		const spec = widgetSpec(cell.widget);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("h-full min-h-0", widgetSpan(cell.widget)),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WidgetFace, {
				id: cell.widget,
				page,
				index,
				onOpen: spec.opens ? () => onOpenApp(spec.opens) : void 0,
				onHold: onHoldWidget
			})
		});
	}
	if (cell.kind === "folder") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderTile, {
		name: cell.name,
		appIds: cell.appIds,
		labels,
		onOpen: () => onOpenFolder(cell.id),
		onHold: () => onHoldApp(cell.appIds[0] ?? "")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
		appId: cell.appId,
		label: labels,
		badge: badge[cell.appId] ?? 0,
		onOpen: () => onOpenApp(cell.appId),
		onHold: () => onHoldApp(cell.appId)
	});
}
function Tile({ appId, label, badge, onOpen, onHold }) {
	const app = appById(appId);
	const hold = useHold(onHold);
	if (!app) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		...hold.bind,
		onClick: () => {
			if (hold.held.current) return;
			onOpen();
		},
		className: "flex h-full flex-col items-center gap-1 pt-1 transition-transform duration-150 active:scale-[0.96]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
			appId,
			badge
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: label ? "icon-label w-full truncate px-0.5 text-center" : "sr-only",
			children: app.name
		})]
	});
}
function DockIcon({ appId, badge, onOpen, onHold }) {
	const hold = useHold(onHold);
	const app = appById(appId);
	if (!app) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...hold.bind,
		"aria-label": app.name,
		onClick: () => {
			if (hold.held.current) return;
			onOpen();
		},
		className: "grid h-14 place-items-center transition-transform duration-150 active:scale-[0.96]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
			appId,
			badge
		})
	});
}
function FolderTile({ name, appIds, labels, onOpen, onHold }) {
	const scale = useLauncher((s) => s.iconScale);
	const hold = useHold(onHold);
	const box = scale === "lg" ? "size-14" : scale === "sm" ? "size-10" : "size-12";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		...hold.bind,
		onClick: () => {
			if (hold.held.current) return;
			onOpen();
		},
		className: "flex h-full flex-col items-center gap-1 pt-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("grid grid-cols-2 gap-0.5 rounded-2xl bg-ink/55 p-1", box),
			children: appIds.slice(0, 4).map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, { appId: id }, id))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: labels ? "icon-label w-full truncate text-center" : "sr-only",
			children: name
		})]
	});
}
function Mini({ appId }) {
	const style = useLauncher((s) => s.iconStyle);
	if (!appById(appId)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("grid place-items-center rounded-sm bg-ink/80", style === "relic" ? "bg-bone text-ink" : style === "brand" ? "text-ember" : style === "cinder" ? "text-bone" : "text-gold"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sigil, {
			id: appId,
			className: "size-3"
		})
	});
}
function MenuSheet({ menu, page, onClose, onOpenApp, onPin, onUnpin, onHide, onRemoveWidget, onBind, onAddToFolder, onWallpaper, onAddWidget, setMenu }) {
	const pages = useLauncher((s) => s.pages);
	const dock = useLauncher((s) => s.dock);
	const hidden = useLauncher((s) => s.hidden);
	const setDockSlot = useLauncher((s) => s.setDockSlot);
	const folders = foldersIn(pages);
	if (menu.type === "home") {
		const placed = new Set(pages.flatMap((p) => p.flatMap((c) => c.kind === "widget" ? [c.widget] : [])));
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
			title: "The glass",
			onClose,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-1 text-xs tracking-widest text-ash uppercase",
					children: "Wallpaper"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-2 px-1",
					children: WALLPAPERS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => onWallpaper(w.id),
						className: "text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: `/wallpapers/${w.id}.jpg`,
							alt: w.name,
							className: "aspect-[3/4] w-full rounded-xl object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xs text-bone",
							children: w.name
						})]
					}, w.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 px-1 text-xs tracking-widest text-ash uppercase",
					children: "Place a widget"
				}),
				WIDGETS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
					label: w.name,
					detail: placed.has(w.id) ? "On home" : "Place",
					onClick: () => {
						if (!placed.has(w.id)) onAddWidget(w.id);
						onClose();
					}
				}, w.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
					label: "Open Sigils",
					onClick: () => onOpenApp("sigils")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
					label: "Open Gehenna",
					onClick: () => onOpenApp("gehenna")
				})
			]
		});
	}
	if (menu.type === "dock") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		title: "Dock",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-4 gap-3 px-1 pb-2",
			children: APPS.filter((a) => !hidden.includes(a.id)).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => {
					setDockSlot(menu.slot, a.id);
					onClose();
				},
				className: "flex flex-col items-center gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
					appId: a.id,
					scale: "sm"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-full truncate text-center text-xs text-ash",
					children: a.name
				})]
			}, a.id))
		})
	});
	if (menu.type === "widget") {
		const cell = pages[menu.page]?.[menu.index];
		const spec = cell && cell.kind === "widget" ? widgetSpec(cell.widget) : null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
			title: spec?.name ?? "Widget",
			onClose,
			children: [spec?.opens ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
				label: "Open",
				onClick: () => {
					onOpenApp(spec.opens);
				}
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
				label: "Remove widget",
				danger: true,
				onClick: () => {
					onRemoveWidget(menu.page, menu.index);
					onClose();
				}
			})]
		});
	}
	if (menu.type === "info") {
		const info = appById(menu.appId);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
			title: info?.name ?? "Sigil",
			onClose,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-3 text-sm text-pretty text-ash",
					children: info?.blurb
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-3 text-xs tracking-widest text-accent uppercase",
					children: info?.category
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
					label: "Back",
					onClick: () => setMenu({
						type: "app",
						appId: menu.appId
					})
				})
			]
		});
	}
	const info = appById(menu.appId);
	const home = isOnHome(pages, menu.appId);
	const inDock = dock.includes(menu.appId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
		title: info?.name ?? "Sigil",
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-2 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, { appId: menu.appId })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
				label: "Open",
				onClick: () => onOpenApp(menu.appId)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
				label: "About this sigil",
				onClick: () => setMenu({
					type: "info",
					appId: menu.appId
				})
			}),
			home ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
				label: "Remove from home",
				onClick: () => {
					onUnpin(menu.appId);
					onClose();
				}
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
				label: "Add to this page",
				detail: `Page ${page + 1}`,
				onClick: () => {
					onPin(menu.appId);
					onClose();
				}
			}),
			menu.page != null && menu.index != null && pages[menu.page]?.[menu.index]?.kind === "app" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
				label: "Bind into a folder",
				onClick: () => {
					onBind(menu.page, menu.index);
					onClose();
				}
			}) : null,
			folders.filter((f) => f.kind === "folder" && !f.appIds.includes(menu.appId)).map((f) => f.kind === "folder" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
				label: `Add to ${f.name}`,
				onClick: () => {
					onAddToFolder(f.id, menu.appId);
					onClose();
				}
			}, f.id) : null),
			menu.appId !== "gehenna" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetRow, {
				label: "Bury sigil",
				detail: inDock ? "Leaves the dock" : void 0,
				danger: true,
				onClick: () => {
					onHide(menu.appId);
					onClose();
				}
			}) : null
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Launcher, {});
}
//#endregion
export { Home as component };
