import type { IconName } from "@/app/data/lawFirm";

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className = "h-[46px] w-[46px]" }: IconProps) {
  switch (name) {
    case "chat":
      return (
        <svg
          className={className}
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M8 10h32v22H22l-8 7v-7H8z" />
          <path d="M16 19h16M16 25h10" />
        </svg>
      );
    case "doc":
      return (
        <svg
          className={className}
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M12 6h18l8 8v28H12z" />
          <path d="M30 6v8h8M18 24h14M18 31h14" />
        </svg>
      );
    case "pen":
      return (
        <svg
          className={className}
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M10 38l2-9L31 10l7 7-19 19z" />
          <path d="M27 14l7 7M8 42h32" />
        </svg>
      );
    case "hand":
      return (
        <svg
          className={className}
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M6 26l10-8 8 4 8-4 10 8" />
          <path d="M12 24l10 10c2 2 5 1 5-1M18 29l6 6c2 2 5 1 5-1l5-5" />
        </svg>
      );
    case "court":
      return (
        <svg
          className={className}
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M6 18L24 7l18 11zM10 20v16M19 20v16M29 20v16M38 20v16M6 40h36" />
        </svg>
      );
    case "gavel":
      return (
        <svg
          className={className}
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M24 12l8 8-8 8-8-8zM28 24l12 12M8 42h18" />
        </svg>
      );
    case "shield":
      return (
        <svg
          className={className}
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M24 6l15 6v12c0 9-6 15-15 18C15 39 9 33 9 24V12z" />
          <path d="M17 24l5 5 9-10" />
        </svg>
      );
    case "eye":
      return (
        <svg
          className={className}
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M4 24s8-12 20-12 20 12 20 12-8 12-20 12S4 24 4 24z" />
          <circle cx="24" cy="24" r="5" />
        </svg>
      );
    case "lock":
      return (
        <svg
          className={className}
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <rect x="10" y="21" width="28" height="20" />
          <path d="M16 21v-6a8 8 0 0116 0v6" />
        </svg>
      );
    case "star":
      return (
        <svg
          className={className}
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M24 6l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" />
        </svg>
      );
    case "ph":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" />
        </svg>
      );
    case "wa":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M4 20l1.3-4.2A8 8 0 1112 20a8 8 0 01-3.8-1z" />
          <path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .7c-1-.4-2-1.4-2.4-2.4l.7-1-1-2z" />
        </svg>
      );
    case "mail":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" />
          <path d="M3 6l9 7 9-7" />
        </svg>
      );
  }
}
