export function Sigil({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <Mark id={id} />
    </svg>
  );
}

const ink = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Mark({ id }: { id: string }) {
  switch (id) {
    case "dial":
      return (
        <g {...ink}>
          <path d="M7 6.2c-2.2 2-3 5.2-1.6 8.2l2.2.8 1.5-3.2c.3-.8-.4-1.6-1.3-1.5" />
          <path d="M17 6.2c2.2 2 3 5.2 1.6 8.2l-2.2.8-1.5-3.2c-.3-.8.4-1.6 1.3-1.5" />
          <path d="M9.2 16.2c.9.8 1.8 1.2 2.8 1.2s1.9-.4 2.8-1.2" />
          <path d="M12 17.6v2.6M10.4 20.2h3.2" />
        </g>
      );
    case "missives":
      return (
        <g {...ink}>
          <path d="M4 7.2h16v11H4z" />
          <path d="M4.4 7.6 12 13.2l7.6-5.6" />
          <path d="M10.2 14.6h3.6M11.2 16.4h1.6" />
        </g>
      );
    case "grimoire":
      return (
        <g {...ink}>
          <path d="M5 4.2h6.2v15.6H6.2A1.2 1.2 0 0 1 5 18.6V4.2zM12.8 4.2H19v14.4a1.2 1.2 0 0 1-1.2 1.2h-5z" />
          <path d="M12 4.2v15.6M8 8.2h2.2M8 11h2.2M14.6 8.2H17M14.6 11H17" />
        </g>
      );
    case "atlas":
      return (
        <g {...ink}>
          <circle cx="12" cy="12" r="7.2" />
          <path d="M12 4.8v14.4M4.8 12h14.4" />
          <circle cx="15.2" cy="8.6" r="1.15" fill="currentColor" stroke="none" />
        </g>
      );
    case "reliquary":
      return (
        <g {...ink}>
          <path d="M4.4 4.6h15.2v14.8H4.4z" />
          <circle cx="12" cy="10" r="2.1" />
          <path d="M8.2 16.6c.7-1.8 2-2.6 3.8-2.6s3.1.8 3.8 2.6" />
        </g>
      );
    case "lens":
      return (
        <g {...ink}>
          <path d="M8 7.2h1.6l1-1.6h2.8l1 1.6H16.4A1.4 1.4 0 0 1 17.8 8.6v7.2a1.4 1.4 0 0 1-1.4 1.4H7.6A1.4 1.4 0 0 1 6.2 15.8V8.6A1.4 1.4 0 0 1 7.6 7.2H8z" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 8.6v1.3" />
        </g>
      );
    case "choir":
      return (
        <g {...ink}>
          <path d="M6 8.4h12v9.2H6z" />
          <path d="M12 8.4V4.6M9.6 4.6h4.8" />
          <path d="M8.2 12.2l1.2-2 1.3 3.2 1.2-2.2 1.3 2.6 1.1-1.6" />
          <path d="M8.4 15.6h7.2" />
        </g>
      );
    case "pacts":
      return (
        <g {...ink}>
          <path d="M6.2 4.4h11.6v15.2H6.2z" />
          <path d="M6.2 8h11.6M9 4.4V7M15 4.4V7M9 11.2h6M9 14h4.2" />
        </g>
      );
    case "sigils":
      return (
        <g {...ink}>
          <circle cx="12" cy="12" r="7.4" />
          <path d="M12 6.2 16.6 15.2H7.4z" />
          <circle cx="12" cy="12.2" r="0.9" fill="currentColor" stroke="none" />
        </g>
      );
    case "ledger":
      return (
        <g {...ink}>
          <path d="M6 5.2h12v13.6H6z" />
          <path d="M6 9h12M6 12.6h12M6 16.2h12M9.2 5.2v13.6" />
        </g>
      );
    case "edicts":
      return (
        <g {...ink}>
          <path d="M12 4.2 20 18.2H4z" />
          <path d="M12 9.2v4.2" />
          <circle cx="12" cy="15.6" r="0.7" fill="currentColor" stroke="none" />
        </g>
      );
    case "scrolls":
      return (
        <g {...ink}>
          <path d="M7 5.2h8.4c1.4 0 2.4 1 2.4 2.2S16.8 9.6 15.4 9.6H14v8.2c0 1-.8 1.8-1.8 1.8H8.2A2.2 2.2 0 0 1 6 17.4V7.4A2.2 2.2 0 0 1 8.2 5.2H7z" />
          <path d="M9.2 12.4h3.4M9.2 15h2.4" />
        </g>
      );
    case "bazaar":
      return (
        <g {...ink}>
          <path d="M4 10.4 12 4.6l8 5.8" />
          <path d="M5.4 10.4V19h13.2v-8.6M8.2 19v-4.6h3.2V19M12.6 19v-4.6h3.2V19" />
        </g>
      );
    case "wagers":
      return (
        <g {...ink}>
          <rect x="5.2" y="7.4" width="8.2" height="8.2" rx="1.2" transform="rotate(-18 9.3 11.5)" />
          <rect x="10.6" y="8.2" width="8.2" height="8.2" rx="1.2" transform="rotate(16 14.7 12.3)" />
          <path d="M8.4 10.2h.1M13.8 13.4h.1" strokeWidth="2.4" />
        </g>
      );
    case "trials":
      return (
        <g {...ink}>
          <path d="M7.2 16.8c.2-2.4 1.2-3.6 2.6-3.6 1 0 1.6.6 2 1.6" />
          <path d="M8.2 17.2c-1.2.2-2 .8-2.2 1.6M10.6 15.2c.6.8.8 1.6.6 2.6" />
          <path d="M13.2 8.4c.4-2.2 1.6-3.2 2.8-2.8 1 .3 1.4 1.2 1.4 2.2" />
          <path d="M14.2 8.2c-1 .6-1.6 1.4-1.6 2.4M17.2 8c.8.8.8 1.8.4 2.8" />
        </g>
      );
    case "vitae":
      return (
        <g {...ink}>
          <path d="M9 3.6h6v5.2c0 .4-.2.8-.5 1.1L12 12.2 9.5 9.9A1.6 1.6 0 0 1 9 8.8V3.6z" />
          <path d="M12 12.2v6.2M10.2 18.4h3.6M10.6 6.2h2.8" />
        </g>
      );
    case "veil":
      return (
        <g {...ink}>
          <path d="M15.2 4.2A6.6 6.6 0 1 0 18.8 15" />
          <path d="M14.2 8.2c.8 1.6.8 3.2 0 4.8M9.4 9.4c.6 1.4.6 2.8 0 4.2" />
        </g>
      );
    case "torch":
      return (
        <g {...ink}>
          <path d="M12 3.2c1.6 2.2 2.6 3.6 2.6 5.4a2.6 2.6 0 0 1-5.2 0c0-1.8 1-3.2 2.6-5.4z" />
          <path d="M12 11.2v6.2M10 17.4h4M10.6 19.6h2.8" />
        </g>
      );
    case "confessional":
      return (
        <g {...ink}>
          <path d="M5 4.4h14v15.2H5z" />
          <path d="M9 4.4v15.2M12 4.4v15.2M15 4.4v15.2" />
        </g>
      );
    case "coffer":
      return (
        <g {...ink}>
          <path d="M5 10.2h14V19H5z" />
          <path d="M6.2 10.2c.3-3 2.6-5 5.8-5s5.5 2 5.8 5" />
          <circle cx="12" cy="14.4" r="1.1" />
          <path d="M12 15.5v1.8" />
        </g>
      );
    case "court":
      return (
        <g {...ink}>
          <circle cx="8" cy="7.2" r="1.8" />
          <path d="M5.2 16.8c.4-2.6 1.8-4 2.8-4s2.4 1.4 2.8 4" />
          <path d="M16.2 5.2v2.4M14.6 16.8c.3-2.8 1.4-4.2 2.4-4.2s2.1 1.4 2.4 4.2" />
        </g>
      );
    case "horologe":
      return (
        <g {...ink}>
          <circle cx="12" cy="12" r="7.2" />
          <path d="M12 7.2v5l3.2 1.8M12 4.2 13.4 6" />
        </g>
      );
    case "gehenna":
      return (
        <g {...ink}>
          <path d="M5 18.6V10.2L12 5.2l7 5v8.4" />
          <path d="M9.2 18.6v-4.2h5.6v4.2" />
          <path d="M8.2 8.2 6.4 5.4M15.8 8.2l1.8-2.8" />
        </g>
      );
    case "pride":
      return (
        <g {...ink}>
          <path d="M5 15.2 8 8.4l2.4 3.2L12 6.2l1.6 5.4L16 8.4l3 6.8H5z" />
          <path d="M6.2 17.6h11.6" />
        </g>
      );
    case "greed":
      return (
        <g {...ink}>
          <path d="M8 8.2c0-2 1.6-3.4 4-3.4s4 1.4 4 3.4c0 2.6-2 4.2-4 6.6-2-2.4-4-4-4-6.6z" />
          <path d="M12 9.2v3.2M10.4 10.6h3.2" />
        </g>
      );
    case "lust":
      return (
        <g {...ink}>
          <path d="M7 9.2c0-2 1.4-3.4 3-3.4 1.2 0 2 .6 2 1.8 0-1.2.8-1.8 2-1.8 1.6 0 3 1.4 3 3.4 0 3.6-5 7.2-5 7.2S7 12.8 7 9.2z" />
        </g>
      );
    case "envy":
      return (
        <g {...ink}>
          <path d="M3.2 12S6.4 7.2 12 7.2 20.8 12 20.8 12 17.6 16.8 12 16.8 3.2 12 3.2 12z" />
          <circle cx="12" cy="12" r="2.1" />
          <circle cx="12.7" cy="11.6" r="0.6" fill="currentColor" stroke="none" />
        </g>
      );
    case "gluttony":
      return (
        <g {...ink}>
          <path d="M6.4 9.2c.4-2.6 2.6-4.4 5.6-4.4s5.2 1.8 5.6 4.4" />
          <path d="M5.2 11.2c1.2 4.6 3.8 7 6.8 7s5.6-2.4 6.8-7" />
          <path d="M8.4 12.4h.1M12 12.8h.1M15.6 12.4h.1" strokeWidth="2.2" />
        </g>
      );
    case "wrath":
      return (
        <g {...ink}>
          <path d="M6 5.2 18 18.8M18 5.2 6 18.8" />
          <path d="M6 5.2h3.2M18 5.2h-3.2M6 18.8h3.2M18 18.8h-3.2" />
        </g>
      );
    case "sloth":
      return (
        <g {...ink}>
          <path d="M6.2 16.8c1.2-3.4 3-5 5.8-5s4.6 1.6 5.8 5" />
          <path d="M8.4 8.4a3.6 3.6 0 1 1 5.4 3.1" />
          <path d="M14.2 11.2c1.6.2 2.8 1.2 3.4 2.6" />
        </g>
      );
    case "strife":
      return (
        <g {...ink}>
          <path d="M12 4.2v12.2M6.2 16.4h11.6" />
          <path d="M5.2 7.4h13.6" />
          <path d="M5.2 7.4 7.4 12.2h2.4L7.8 7.4M16.2 7.4 18.4 13.4h-4.2L16.2 7.4" />
        </g>
      );
    default:
      return <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.7" />;
  }
}
