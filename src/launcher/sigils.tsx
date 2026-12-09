export function Sigil({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <Mark id={id} />
    </svg>
  );
}

function Mark({ id }: { id: string }) {
  switch (id) {
    case "dial":
      return (
        <path
          fill="currentColor"
          d="M6.2 4.4h3.1c.7 0 1.2.5 1.2 1.2v4.6c0 .6-.4 1-1 1.1H8.5l-1.4 2V11H6.6c-.8 0-1.4-.6-1.4-1.4V5.6c0-.7.4-1.2 1-1.2zm8.2 0h3.1c.6 0 1 .5 1 1.2v4c0 .8-.6 1.4-1.4 1.4h-.2v2l-1.5-2h-.9c-.6 0-1.1-.5-1.1-1.1V5.6c0-.7.5-1.2 1.2-1.2zM9.3 9.8h5.4v1.5H9.3z"
        />
      );
    case "missives":
      return (
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M3.4 6.2h17.2v11.6H3.4V6.2zm1.5 1.5 7.1 5.2 7.1-5.2v1.7l-7.1 5.2-7.1-5.2V7.7z"
        />
      );
    case "grimoire":
      return (
        <path
          fill="currentColor"
          d="M4.2 5.2c0-.7.6-1.2 1.3-1.2h5.6v15.2H5.5c-.7 0-1.3-.6-1.3-1.3V5.2zM12.9 4h5.9c.7 0 1.2.5 1.2 1.2v12.7c0 .7-.5 1.3-1.2 1.3h-5.9V4z"
        />
      );
    case "atlas":
      return <path fill="currentColor" d="M12 2.2 15.1 8.9 22 12l-6.9 3.1L12 21.8 8.9 15.1 2 12l6.9-3.1L12 2.2z" />;
    case "reliquary":
      return (
        <g fill="currentColor">
          <path
            fillRule="evenodd"
            d="M4.2 4.4h15.6v15.2H4.2V4.4zm1.7 1.7v11.8h12.2V6.1H5.9z"
          />
          <path d="M7.3 15.4 10.2 11.4l2 2.1 1.5-1.5 2.9 3.4H7.3z" />
        </g>
      );
    case "lens":
      return (
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M8 6.2h1.8l1.1-1.6h2.2L14.2 6.2H16.6c.8 0 1.4.6 1.4 1.4v8.8c0 .8-.6 1.4-1.4 1.4H7.4c-.8 0-1.4-.6-1.4-1.4V7.6c0-.8.6-1.4 1.4-1.4H8zm4 2.2a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z"
        />
      );
    case "choir":
      return (
        <g fill="currentColor">
          <circle cx="8" cy="16.6" r="2.3" />
          <circle cx="16.1" cy="14.4" r="2.3" />
          <rect x="9.9" y="4.4" width="1.6" height="12.1" />
          <rect x="15.2" y="3" width="1.6" height="11.3" />
          <path d="M11.5 4.4h3.7l1.6-1.2v2.2l-5.3 1.4V4.4z" />
        </g>
      );
    case "pacts":
      return (
        <path
          fill="currentColor"
          d="M8 3.2h1.7V5h4.6V3.2H16V5h1.8c.8 0 1.4.6 1.4 1.4v12c0 .8-.6 1.4-1.4 1.4H6.2c-.8 0-1.4-.6-1.4-1.4V6.4C4.8 5.6 5.4 5 6.2 5H8V3.2zm-1.6 6.2h11.2v1.5H6.4V9.4z"
        />
      );
    case "sigils":
      return (
        <path
          fill="currentColor"
          d="m12 1.8 1.7 6.2 6.4-2.2-4.2 5 6.3.8-5.1 3.6 2.4 6-5.5-3.4-5.5 3.4 2.4-6L2 11.6l6.3-.8-4.2-5L10.3 8 12 1.8z"
        />
      );
    case "ledger":
      return (
        <g fill="currentColor">
          <ellipse cx="12" cy="7" rx="6.2" ry="2.4" />
          <path d="M5.8 7.2v3c0 1.4 2.8 2.5 6.2 2.5s6.2-1.1 6.2-2.5v-3c-1.2 1-3.4 1.6-6.2 1.6s-5-.6-6.2-1.6z" />
          <path d="M5.8 11.5v3c0 1.4 2.8 2.5 6.2 2.5s6.2-1.1 6.2-2.5v-3c-1.2 1-3.4 1.6-6.2 1.6s-5-.6-6.2-1.6z" />
        </g>
      );
    case "edicts":
      return (
        <path
          fill="currentColor"
          d="M12 3.1a1 1 0 0 1 1 1v.5c2.7.6 4.6 2.7 4.6 5.5V14l1.5 2.3H4.9L6.4 14v-3.9c0-2.8 1.9-4.9 4.6-5.5V4.1a1 1 0 0 1 1-1zM10.1 17.4a1.9 1.9 0 0 0 3.8 0h-3.8z"
        />
      );
    case "scrolls":
      return (
        <path
          fill="currentColor"
          d="M7.2 4.2h8.8A2.4 2.4 0 0 1 18.4 6.6 2.4 2.4 0 0 1 16 9H14.8v7.6c0 1.2-1 2.2-2.2 2.2H7.4A3.2 3.2 0 0 1 4.2 15.6V7.4a3.2 3.2 0 0 1 3-3.2zm.1 2.2c-.7 0-1.2.5-1.2 1.1v.5h1.3V6.4z"
        />
      );
    case "bazaar":
      return <path fill="currentColor" d="M3 10.2 12 3.4l9 6.8v1.5H3v-1.5zm1.3 2.3h15.4V20H4.3v-7.5z" />;
    case "wagers":
      return (
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M6 4.4h12A1.6 1.6 0 0 1 19.6 6v12a1.6 1.6 0 0 1-1.6 1.6H6A1.6 1.6 0 0 1 4.4 18V6A1.6 1.6 0 0 1 6 4.4zM7.2 8.2a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm7.6 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0zM11 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0zM7.2 15.8a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm7.6 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0z"
        />
      );
    case "trials":
      return (
        <g fill="currentColor">
          <ellipse cx="8.5" cy="8" rx="2.1" ry="3.2" transform="rotate(-16 8.5 8)" />
          <circle cx="6.4" cy="4.1" r=".7" />
          <circle cx="8.2" cy="3.3" r=".7" />
          <circle cx="9.9" cy="3.9" r=".7" />
          <ellipse cx="15.6" cy="16.2" rx="2.1" ry="3.2" transform="rotate(14 15.6 16.2)" />
          <circle cx="13.4" cy="12.2" r=".7" />
          <circle cx="15.2" cy="11.4" r=".7" />
          <circle cx="16.9" cy="12" r=".7" />
        </g>
      );
    case "vitae":
      return (
        <path fill="currentColor" d="M12 2.4s5.8 6.2 5.8 9.8a5.8 5.8 0 0 1-11.6 0c0-3.6 5.8-9.8 5.8-9.8z" />
      );
    case "veil":
      return <path fill="currentColor" d="M14.4 3.1a7.6 7.6 0 1 0 5.4 12.9A6.3 6.3 0 0 1 14.4 3.1z" />;
    case "torch":
      return (
        <path
          fill="currentColor"
          d="M12 2c2.4 2.8 4.8 4.8 4.8 8.2 0 2.7-2.1 4.8-4.8 4.8S7.2 12.9 7.2 10.2C7.2 6.8 9.6 4.8 12 2zM10.5 14.6h3V18h2.3v1.7H8.2V18h2.3v-3.4z"
        />
      );
    case "confessional":
      return (
        <g fill="currentColor">
          <rect x="9" y="2.5" width="6" height="9.4" rx="3" />
          <path d="M7.1 10.2a4.9 4.9 0 0 0 9.8 0h-1.7a3.2 3.2 0 0 1-6.4 0H7.1z" />
          <rect x="11.1" y="15.2" width="1.8" height="3.2" />
          <rect x="8.1" y="18.4" width="7.8" height="1.6" rx=".4" />
        </g>
      );
    case "coffer":
      return (
        <path
          fill="currentColor"
          d="M4 10.4h16v8.4H4v-8.4zm.4 0C4.6 7.3 7.8 5 12 5s7.4 2.3 7.6 5.4H4.4z"
        />
      );
    case "court":
      return (
        <g fill="currentColor">
          <circle cx="8" cy="7.2" r="2.2" />
          <circle cx="16" cy="7.6" r="2" />
          <path d="M3.5 18.6c.5-3.3 2.6-4.9 4.6-4.9s4.1 1.6 4.6 4.9H3.5zm8.6 0c.4-2.5 1.8-4 3.7-4.4 1.7.2 3.1 1.5 3.9 4.4h-7.6z" />
        </g>
      );
    case "horologe":
      return (
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M12 3.1a8.9 8.9 0 1 0 0 17.8 8.9 8.9 0 0 0 0-17.8zm.8 4.2v4.2l2.7 1.6-.8 1.3-3.5-2.1V7.3h1.6z"
        />
      );
    case "gehenna":
      return (
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="m12 2.2 2.1 1.8h2.6l.2 2.6 2.2 1.4-.8 2.5 1.6 2.1-2 1.8.2 2.6H14.7L13 19.6 12 21.8l-1-2.2-2.4-1.2H6.1l.2-2.6-2-1.8 1.6-2.1-.8-2.5 2.2-1.4.2-2.6h2.6L12 2.2zm0 6.2a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z"
        />
      );
    case "pride":
      return (
        <path
          fill="currentColor"
          d="m3.6 16.2 2.5-8 3.3 3.2L12 4.8l2.6 6.6 3.3-3.2 2.5 8H3.6zm.5 1.4h15.8V20H4.1v-2.4z"
        />
      );
    case "greed":
      return <path fill="currentColor" d="M6.2 4h11.6L21 10.2 12 20.6 3 10.2 6.2 4z" />;
    case "lust":
      return (
        <path
          fill="currentColor"
          d="M12 19.6S5.2 15.4 5.2 11a3.7 3.7 0 0 1 6.8-2 3.7 3.7 0 0 1 6.8 2c0 4.4-6.8 8.6-6.8 8.6z"
        />
      );
    case "envy":
      return (
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M2.4 12C4.8 8 8.1 6 12 6s7.2 2 9.6 6c-2.4 4-5.7 6-9.6 6s-7.2-2-9.6-6zM12 14.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8z"
        />
      );
    case "gluttony":
      return (
        <path
          fill="currentColor"
          d="M6.8 4h10.4l-.9 5.4a4.3 4.3 0 0 1-3.5 3.5V16.2h3.2V18H8v-1.8h3.2v-3.3A4.3 4.3 0 0 1 7.7 9.4L6.8 4z"
        />
      );
    case "wrath":
      return (
        <g fill="currentColor">
          <rect x="10.7" y="2.2" width="2.6" height="16" rx=".5" transform="rotate(42 12 12)" />
          <rect x="10.7" y="2.2" width="2.6" height="16" rx=".5" transform="rotate(-42 12 12)" />
        </g>
      );
    case "sloth":
      return (
        <g fill="currentColor">
          <path d="M13.6 3.2a5.8 5.8 0 1 0 3.8 10.1A5 5 0 0 1 13.6 3.2z" />
          <path d="M4.6 18.2h8.8a2.3 2.3 0 0 0 .3-4.6 2.8 2.8 0 0 0-5.3-1 2.4 2.4 0 0 0-3.8.3 2.1 2.1 0 0 0 0 5.3z" />
        </g>
      );
    case "strife":
      return (
        <g fill="currentColor">
          <rect x="11.15" y="3" width="1.7" height="14" />
          <rect x="5" y="16.5" width="14" height="1.8" rx=".3" />
          <rect x="4" y="5.2" width="16" height="1.5" rx=".2" />
          <path d="M4.2 7.1h6.2L9.3 10.8a2.7 2.7 0 0 1-5.1 0L4.2 7.1zm9.4 0h6.2l-1.1 3.7a2.7 2.7 0 0 1-5.1 0l.1-3.7z" />
        </g>
      );
    default:
      return <circle cx="12" cy="12" r="5" fill="currentColor" />;
  }
}
