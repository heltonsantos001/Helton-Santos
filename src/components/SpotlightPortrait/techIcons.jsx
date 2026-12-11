import { useId } from 'react'

/**
 * Renders the recognizable official brand SVG icon for each supported technology.
 */
export function TechIcon({ id, className = 'h-5 w-5' }) {
  const uid = useId().replace(/:/g, '')

  switch (id) {
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M13.65 18.4c.38.62.87 1.08 1.74 1.08.73 0 1.2-.36 1.2-.87 0-.6-.48-.82-1.29-1.17l-.44-.19c-1.28-.54-2.13-1.23-2.13-2.67 0-1.33 1.01-2.34 2.6-2.34 1.13 0 1.94.39 2.52 1.42l-1.38.89c-.3-.55-.63-.76-1.14-.76-.52 0-.85.33-.85.76 0 .53.33.75 1.1 1.08l.44.19c1.5.64 2.35 1.3 2.35 2.78 0 1.59-1.25 2.47-2.93 2.47-1.64 0-2.7-.78-3.22-1.81l1.43-.86Zm-6.29.15c.27.49.52.9 1.11.9.57 0 .93-.22.93-1.09v-5.91h1.74v5.94c0 1.8-1.06 2.62-2.6 2.62-1.39 0-2.2-.72-2.61-1.59l1.43-.87Z"
            fill="#111827"
          />
        </svg>
      )

    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path
            d="M10.7 13.78H8.37v6.65H6.59v-6.65H4.27v-1.46h6.43v1.46Zm1.25 4.89c.34.2.72.36 1.14.47.42.12.83.17 1.22.17.44 0 .78-.07 1.03-.21.25-.14.38-.36.38-.66 0-.21-.08-.38-.23-.52-.15-.14-.4-.27-.75-.4l-.93-.37c-.76-.29-1.31-.64-1.65-1.06-.34-.41-.5-.92-.5-1.52 0-.69.26-1.25.79-1.68.52-.43 1.21-.64 2.07-.64.45 0 .87.04 1.27.13.4.08.76.21 1.08.37l-.52 1.37c-.27-.14-.57-.25-.88-.32-.31-.08-.63-.12-.95-.12-.39 0-.7.07-.93.22-.23.14-.34.34-.34.61 0 .23.09.42.26.57.17.15.46.3.87.46l.87.34c.74.29 1.29.63 1.65 1.04.35.4.53.92.53 1.54 0 .74-.27 1.33-.81 1.77-.54.44-1.31.66-2.3.66-.48 0-.96-.06-1.44-.17a4.9 4.9 0 0 1-1.24-.47l.53-1.41Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M11.9 2C6.9 2 7.2 4.16 7.2 4.16v2.24h4.8v.67H5.3S2 6.7 2 11.75c0 5.06 2.88 4.88 2.88 4.88h1.72v-2.35s-.09-2.88 2.84-2.88h4.9s2.75.04 2.75-2.66V4.66S17.51 2 11.9 2Zm-2.71 1.54a.88.88 0 1 1 0 1.77.88.88 0 0 1 0-1.77Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c5 0 4.7-2.16 4.7-2.16v-2.24H12v-.67h6.7s3.3.37 3.3-4.68c0-5.06-2.88-4.88-2.88-4.88H17.4v2.35s.09 2.88-2.84 2.88H9.66s-2.75-.04-2.75 2.66v4.08S6.49 22 12.1 22Zm2.71-1.54a.88.88 0 1 1 0-1.77.88.88 0 0 1 0 1.77Z"
            fill="#FFD43B"
          />
        </svg>
      )

    case 'csharp':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 1.8 20.8 6.9v10.2L12 22.2 3.2 17.1V6.9L12 1.8Z"
            fill="#68217A"
          />
          <path
            d="M12 1.8 20.8 6.9v10.2L12 22.2V1.8Z"
            fill="#9B4F96"
            opacity="0.35"
          />
          <path
            d="M10.7 15.1c-1.8 0-3.1-1.26-3.1-3.1s1.3-3.1 3.1-3.1c1.1 0 1.98.47 2.48 1.29l-1.31.76a1.3 1.3 0 0 0-1.17-.64c-.94 0-1.58.7-1.58 1.69s.64 1.69 1.58 1.69c.52 0 .93-.23 1.2-.68l1.31.76c-.52.86-1.4 1.33-2.51 1.33Zm4.17-1.64-.14.94h-.95l.14-.94h-.84v-.86h.97l.17-1.17h-.86v-.86h.99l.15-.97h.95l-.15.97h.86l.15-.97h.94l-.14.97h.67v.86h-.8l-.17 1.17h.7v.86h-.83Zm-.18-2.03-.17 1.17h.86l.17-1.17h-.86Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <g fill="none" stroke="#0EA5E9" strokeWidth="1.35">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      )

    case 'dotnet':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="1.5" y="4" width="21" height="16" rx="4" fill="#512BD4" />
          <circle cx="5.2" cy="15.3" r="1.05" fill="#FFFFFF" />
          <path
            d="M7.5 16.2V8.2h1.45l2.95 5.1V8.2h1.35v8h-1.43l-2.97-5.15v5.15H7.5Zm7.2 0v-8h4.55v1.3h-3.15v2h2.78v1.26h-2.78v2.14h3.25v1.3H14.7Zm5.6-6.7h-1.6V8.2h4.6v1.3h-1.6v6.7h-1.4V9.5Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2 20.6 7v10L12 22l-8.6-5V7L12 2Z"
            fill="#3C873A"
          />
          <path
            d="M12 18.2c-.34 0-.67-.09-.96-.26l-2.3-1.36c-.34-.19-.17-.26-.06-.3.46-.16.55-.19 1.04-.47.05-.03.12-.02.17.01l1.77 1.05c.06.03.15.03.21 0l6.89-3.98a.22.22 0 0 0 .1-.18V7.75a.22.22 0 0 0-.1-.18L11.87 3.6a.22.22 0 0 0-.21 0L4.77 7.57a.22.22 0 0 0-.1.18v7.96c0 .07.04.14.1.18l1.88 1.08c1.02.51 1.65-.09 1.65-.7V8.42c0-.11.09-.2.2-.2h.88c.11 0 .2.09.2.2v7.85c0 1.37-.74 2.15-2.04 2.15-.4 0-.71 0-1.59-.43l-1.8-1.03A1.75 1.75 0 0 1 3.3 15.5V7.54c0-.62.34-1.2.88-1.51l6.89-3.98c.53-.3 1.22-.3 1.75 0l6.89 3.98c.54.31.88.89.88 1.51v7.96c0 .62-.34 1.2-.88 1.51l-6.89 3.98c-.26.15-.54.21-.82.21Z"
            fill="#FFFFFF"
            opacity="0.92"
          />
        </svg>
      )

    case 'tailwindcss':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 6c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.91.23 1.56.89 2.28 1.62C13.65 11.81 15 13.2 18 13.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.91-.23-1.56-.89-2.28-1.62C16.35 7.39 15 6 12 6Zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.91.23 1.56.89 2.28 1.62 1.17 1.19 2.52 2.58 5.52 2.58 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.91-.23-1.56-.89-2.28-1.62C10.35 14.59 9 13.2 6 13.2Z"
            fill="#06B6D4"
          />
        </svg>
      )

    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M16.9 4.1c-1.5-.8-3.3-.6-4.9.1-1.6-.7-3.4-.9-4.9-.1-2.5 1.3-3.4 4.8-2.6 8 .5 2 1.8 3.5 3.4 3.7.7.1 1.2-.2 1.5-.8.2.8.5 2.4.9 3.6.3 1 .9 1.6 1.8 1.6 1 0 1.4-.7 1.4-1.8 0-1.2-.4-2.8-.4-3.7.4.3.9.4 1.5.2 1.8-.4 3.3-2.1 3.9-4.6.8-3.1-.1-5.4-1.6-6.2Z"
            fill="#336791"
          />
          <circle cx="9.6" cy="9.1" r="1.05" fill="#FFFFFF" />
          <circle cx="14.4" cy="9.1" r="1.05" fill="#FFFFFF" />
          <path
            d="M11 11.7c0 1.2.4 2.7 1 3.7.6-1 1-2.5 1-3.7"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M19.8 15.6c-1.1-.6-2.4-.7-3.4-.2.4-.8.5-1.9.1-3-.6-1.9-2.5-3.9-5.4-5.2-1.8-.8-3.6-1.1-4.8-1-.3 0-.5.2-.5.4.1.7.8 1.5 1.7 2.1-1 .4-2 .1-2.8-.5-.2-.2-.5-.1-.6.1-.4.9-.2 2.2.7 3.3.7.8 1.8 1.4 3.1 1.7 1.8.4 3.4.3 4.8-.1 1 .8 1.9 1.7 2.4 2.7.2.4.6.6 1 .5.8-.1 1.6-.4 2.4-.2.6.1 1.1.4 1.5.7.2.2.5.1.6-.1.2-.4-.1-1-.8-1.2Z"
            fill="#00758F"
          />
          <path
            d="M3.5 18.2c2.5-1 5.8-1 8.8.1 2.5.9 5 .8 7.8-.4"
            fill="none"
            stroke="#F29111"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-supa`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3ECF8E" />
              <stop offset="100%" stopColor="#16A34A" />
            </linearGradient>
          </defs>
          <path
            d="M13.55 21.15c-.55.7-1.67.32-1.69-.57l-.2-10.22h7.74c1.4 0 2.18 1.61 1.32 2.71l-7.17 8.08Z"
            fill={`url(#${uid}-supa)`}
          />
          <path
            d="M10.45 2.85c.55-.7 1.67-.32 1.69.57l.12 10.22H4.6c-1.4 0-2.18-1.61-1.32-2.71l7.17-8.08Z"
            fill="#3ECF8E"
          />
        </svg>
      )

    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g fill="#2496ED">
            <rect x="4.5" y="10" width="2.5" height="2.2" rx="0.3" />
            <rect x="7.5" y="10" width="2.5" height="2.2" rx="0.3" />
            <rect x="10.5" y="10" width="2.5" height="2.2" rx="0.3" />
            <rect x="13.5" y="10" width="2.5" height="2.2" rx="0.3" />
            <rect x="7.5" y="7.2" width="2.5" height="2.2" rx="0.3" />
            <rect x="10.5" y="7.2" width="2.5" height="2.2" rx="0.3" />
            <rect x="13.5" y="7.2" width="2.5" height="2.2" rx="0.3" />
            <rect x="10.5" y="4.4" width="2.5" height="2.2" rx="0.3" />
            <path d="M21.4 12.1c-.5-.4-1.6-.6-2.5-.4-.2-1-.9-1.8-1.6-2.3l-.3-.2-.2.3c-.4.6-.5 1.5-.4 2.2.1.6.3 1.1.7 1.5-.5.3-1.2.4-2 .4H2.6l-.1.5c-.2 1.6.3 3.2 1.3 4.3 1.2 1.3 2.9 1.9 5.1 1.9 4.9 0 8.6-2.3 10.3-6.5.7 0 2.1 0 2.8-1.4l.1-.2-.7-.1Z" />
          </g>
        </svg>
      )

    case 'linux':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.4c-2.2 0-3.7 1.7-3.7 4.2 0 1.4-.4 2.3-1.3 3.6-1.1 1.6-1.8 3.3-1.8 5.2 0 2.3 1.2 4 3.2 4.6h7.2c2-.6 3.2-2.3 3.2-4.6 0-1.9-.7-3.6-1.8-5.2-.9-1.3-1.3-2.2-1.3-3.6 0-2.5-1.5-4.2-3.7-4.2Z"
            fill="#1E293B"
          />
          <ellipse cx="12" cy="14.5" rx="3.9" ry="4.7" fill="#FFFFFF" />
          <circle cx="10.4" cy="6.2" r="0.9" fill="#FFFFFF" />
          <circle cx="13.6" cy="6.2" r="0.9" fill="#FFFFFF" />
          <circle cx="10.5" cy="6.2" r="0.4" fill="#0F172A" />
          <circle cx="13.5" cy="6.2" r="0.4" fill="#0F172A" />
          <path d="M10.1 8c.6.8 3.2.8 3.8 0-.4-.7-1.2-1.1-1.9-1.1-.7 0-1.5.4-1.9 1.1Z" fill="#F59E0B" />
          <path d="M6.4 19.6c0-.8.9-1.3 2-1.1.9.2 1.6.8 1.5 1.4-.1.6-1.1.9-2.2.8-.9-.1-1.3-.5-1.3-1.1Zm11.2 0c0-.8-.9-1.3-2-1.1-.9.2-1.6.8-1.5 1.4.1.6 1.1.9 2.2.8.9-.1 1.3-.5 1.3-1.1Z" fill="#F59E0B" />
        </svg>
      )

    case 'cloudflare':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M16.6 17.5H6.1a3.6 3.6 0 0 1-.4-7.18 5.2 5.2 0 0 1 9.93-1.25 3.65 3.65 0 0 1 1.57-.35 3.7 3.7 0 0 1 3.65 3.12A2.95 2.95 0 0 1 19.8 17.5h-3.2Z"
            fill="#F38020"
          />
          <path
            d="M18.9 12.1a2.7 2.7 0 0 1 2.9 2.7 2.7 2.7 0 0 1-2.7 2.7h-2.5l1.2-5.3c.35-.08.73-.1 1.1-.1Z"
            fill="#FAAE40"
          />
        </svg>
      )

    case 'aws':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M6.3 12.6H4.7l-.4 1.3H2.8L4.8 8h1.4l2 5.9H6.7l-.4-1.3Zm-.4-1.2-.5-1.8-.5 1.8h1Zm4.1 2.5L8.6 8h1.5l.8 3.9L11.8 8h1.3l.9 3.9.8-3.9h1.5l-1.4 5.9h-1.4l-.9-3.8-.9 3.8H10Zm6.8-1.6c.5.3 1.1.5 1.7.5.6 0 1-.2 1-.5s-.3-.5-1-.7c-1-.3-1.8-.8-1.8-1.8 0-1.1.9-1.9 2.3-1.9.7 0 1.4.2 1.9.4l-.4 1.2c-.5-.2-1-.4-1.5-.4-.6 0-.9.2-.9.5s.3.4 1 .7c1.1.3 1.8.8 1.8 1.8 0 1.2-.9 2-2.4 2-.8 0-1.6-.2-2.2-.5l.5-1.3Z"
            fill="#232F3E"
          />
          <path
            d="M4.3 16.5c3.9 2.6 9.5 3.1 14.3 1.1.7-.3 1.3-.7 1.8-1.1"
            fill="none"
            stroke="#FF9900"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path d="m18.8 15.6 2.5-.2-.9 2.3" fill="#FF9900" />
        </svg>
      )

    case 'nginx':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2 20.7 7v10L12 22l-8.7-5V7L12 2Z" fill="#009639" />
          <path
            d="M8.4 16.4V7.6h1.7l3.8 5.6V7.6h1.7v8.8h-1.7l-3.8-5.6v5.6H8.4Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M21.4 11 13 2.6a1.45 1.45 0 0 0-2.05 0L9.2 4.35l2.2 2.2a1.72 1.72 0 0 1 2.18 2.19l2.12 2.12a1.72 1.72 0 1 1-1.03 1.03l-1.98-1.98v5.2a1.72 1.72 0 1 1-1.42-.05V9.77a1.72 1.72 0 0 1-.93-2.26L8.18 5.36 2.6 10.95a1.45 1.45 0 0 0 0 2.05L11 21.4a1.45 1.45 0 0 0 2.05 0l8.35-8.35a1.45 1.45 0 0 0 0-2.05Z"
            fill="#F05032"
          />
        </svg>
      )

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.36 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.4 9.4 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z"
            fill="#181717"
          />
        </svg>
      )

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M17.55 2.2 8.7 10.28 4.65 7.2 3 8.05v7.9l1.65.85 4.05-3.08 8.85 8.08L21 20.1V3.9l-3.45-1.7Zm-.15 5.1v9.4L11.4 12l6-4.7Z"
            fill="#007ACC"
          />
        </svg>
      )

    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#FF6C37" />
          <path
            d="m14.8 7.6-5.9 5.9 1.6 1.6 5.9-5.9a1.13 1.13 0 0 0-1.6-1.6ZM7.4 14.9l1.7 1.7-2.6.9.9-2.6Z"
            fill="#FFFFFF"
          />
          <circle cx="15.9" cy="8.1" r="1.2" fill="#FFFFFF" />
        </svg>
      )

    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M8.5 2h3.5v6.6H8.5a3.3 3.3 0 1 1 0-6.6Z" fill="#F24E1E" />
          <path d="M12 2h3.5a3.3 3.3 0 0 1 0 6.6H12V2Z" fill="#FF7262" />
          <path d="M12 8.6h3.5a3.3 3.3 0 1 1 0 6.6H12V8.6Z" fill="#1ABCFE" />
          <path d="M8.5 8.6H12v6.6H8.5a3.3 3.3 0 1 1 0-6.6Z" fill="#A259FF" />
          <path d="M8.5 15.2H12v3.3a3.3 3.3 0 1 1-3.5-3.3Z" fill="#0ACF83" />
        </svg>
      )

    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-vite-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#41D1FF" />
              <stop offset="100%" stopColor="#BD34FE" />
            </linearGradient>
            <linearGradient id={`${uid}-vite-bolt`} x1="0%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FFEA83" />
              <stop offset="100%" stopColor="#FFA800" />
            </linearGradient>
          </defs>
          <path
            d="M21.5 4.7 12.6 20.6a.7.7 0 0 1-1.22 0L2.5 4.7a.7.7 0 0 1 .74-1.02l8.76 1.56a.7.7 0 0 0 .25 0l8.51-1.56a.7.7 0 0 1 .74 1.02Z"
            fill={`url(#${uid}-vite-bg)`}
          />
          <path
            d="m15.7 2.8-5.95 1.16a.35.35 0 0 0-.28.32l-.37 6.18a.35.35 0 0 0 .43.36l1.66-.38c.15-.04.3.1.27.25l-.5 2.43c-.03.16.12.29.27.24l1.02-.31c.15-.05.3.09.27.24l-.78 3.76c-.05.24.27.37.41.16l.09-.14 5.02-10.02c.09-.17-.05-.36-.23-.33l-1.71.33c-.16.03-.3-.11-.25-.27l1.12-3.88c.05-.16-.09-.31-.25-.27Z"
            fill={`url(#${uid}-vite-bolt)`}
          />
        </svg>
      )

    case 'github-actions':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#2088FF" />
          <circle cx="8" cy="8.5" r="1.6" fill="#FFFFFF" />
          <circle cx="16" cy="8.5" r="1.6" fill="#FFFFFF" />
          <circle cx="12" cy="15.8" r="1.8" fill="#FFFFFF" />
          <path
            d="M8 10.1v2.2c0 .9.7 1.6 1.6 1.6h.9m5.5-3.8v2.2c0 .9-.7 1.6-1.6 1.6h-.9"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'npm':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="7" width="20" height="10" rx="2" fill="#CB3837" />
          <path
            d="M4.5 9.5h4.2v4.8H7.4v-3.5H6.1v3.5H4.5V9.5Zm5.5 0h4.2v4.8h-1.4v1.3h-1.4v-1.3H10V9.5Zm1.4 1.3v2.2h1.4v-2.2h-1.4Zm4.1-1.3h4v4.8h-1.3v-3.5h-.9v3.5h-1.1v-3.5h-.7v3.5h-1.3V9.5h1.3Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M9.4 16.4c-1.8.5-3.4.3-3.4-.3 0-.4.9-.8 2.2-1-.6-.3-.8-.5-.8-.7 0-.5 1.3-.9 3-1.1-.4-.2-.5-.4-.5-.6 0-.4.9-.7 2-.8 2.1-.2 4.5.1 4.5.7 0 .3-.7.6-1.7.8.9.2 1.5.5 1.5.8 0 .7-2.6 1.2-5.4 1.2h-.1c-.4 0-.9 0-1.3-.1Z"
            fill="#007396"
            opacity="0.22"
          />
          <path
            d="M8.5 13.4c-.6.2-1 .5-.9.8.2.5 1.9.9 4.2.8 2.3-.1 4.2-.6 4.1-1.1 0-.3-.5-.5-1.2-.6"
            fill="none"
            stroke="#007396"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M9.1 16c-.5.2-.8.4-.7.7.2.4 1.6.7 3.5.6 1.9-.1 3.4-.5 3.3-.9 0-.2-.4-.4-.9-.5M7.2 18.8c3.1 1 7.3 1 9.6-.2"
            fill="none"
            stroke="#007396"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M16.1 12.2c1.1-.4 2.1.1 2.1 1 0 .9-1 1.6-2.3 1.7"
            fill="none"
            stroke="#007396"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M12.4 3.2c1.3 1.4-1 2.6-.7 4 .2.8 1 1.3 1 2.2 0 .6-.5 1.2-1.1 1.5.3-.6.3-1.2-.2-1.8-.6-.8-1.4-1.4-1.3-2.5.1-1.2 1.4-2.1 2.3-3.4Zm2.2 2c.7.9-.5 1.7-.3 2.7.1.6.7 1 .7 1.7 0 .5-.4.9-.9 1.2.2-.5.2-.9-.1-1.4-.5-.6-1-.9-.9-1.8.1-.9.9-1.5 1.5-2.4Z"
            fill="#E76F00"
          />
        </svg>
      )

    case 'express':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="4" fill="#111827" />
          <path
            d="M5.8 15.6V8.4h4.7v1.25H7.25v1.65h2.9v1.2h-2.9v1.85h3.35v1.25H5.8Zm6.1 0 2.35-3.65-2.2-3.55h1.6l1.45 2.45 1.45-2.45h1.55l-2.2 3.55 2.35 3.65h-1.6l-1.58-2.6-1.6 2.6H11.9Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'html':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M3.5 2.5h17l-1.55 17.3L12 21.8l-6.95-2L3.5 2.5Z" fill="#E34F26" />
          <path d="M12 3.9v16.4l5.6-1.56L18.92 3.9H12Z" fill="#EF652A" />
          <path
            d="M12 9.4H8.6l-.22-2.4H12V4.7H5.9l.63 7.05H12V9.4Zm0 6.13-.01.01-2.54-.68-.16-1.82H6.95l.3 3.55 4.74 1.32h.01v-2.38Z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.4v2.35h2.98l-.28 3.1-2.7.73v2.38l4.75-1.32.55-6.15.1-1.09H12Zm0-4.7V7h5.81l.21-2.3H12Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'css':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M3.5 2.5h17l-1.55 17.3L12 21.8l-6.95-2L3.5 2.5Z" fill="#1572B6" />
          <path d="M12 3.9v16.4l5.6-1.56L18.92 3.9H12Z" fill="#33A9DC" />
          <path
            d="M12 9.4H8.15l.2 2.35H12V9.4Zm0-4.7H5.9l.22 2.3H12V4.7Zm0 10.83-.01.01-2.54-.68-.16-1.82H6.95l.3 3.55 4.74 1.32h.01v-2.38Z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.4v2.35h2.98l-.28 3.1-2.7.73v2.38l4.75-1.32.55-6.15.1-1.09H12Zm0-4.7V7h5.81l.21-2.3H12Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-next-line`} x1="55%" y1="52%" x2="82%" y2="88%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${uid}-next-bar`} x1="65%" y1="30%" x2="65%" y2="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10" fill="#111827" />
          <path
            d="M16.9 18.2 9.9 8.2H8.4v7.6h1.3V9.9l6.2 8.9c.35-.18.68-.38 1-.6Z"
            fill={`url(#${uid}-next-line)`}
          />
          <rect x="14.4" y="8.2" width="1.3" height="6.8" fill={`url(#${uid}-next-bar)`} />
        </svg>
      )

    default:
      return null
  }
}
