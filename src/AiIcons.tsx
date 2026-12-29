import type { AiToolItem } from './projects'

export function AiToolIcon({ id, size = 18 }: { id: AiToolItem['id']; size?: number }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  switch (id) {
    case 'chatgpt':
      return (
        <svg {...props}>
          <path d="M12 3a4.5 4.5 0 0 1 4.1 2.65A4.5 4.5 0 0 1 20.5 11a4.5 4.5 0 0 1-1.9 5.95A4.5 4.5 0 0 1 12 21a4.5 4.5 0 0 1-4.1-2.65A4.5 4.5 0 0 1 3.5 13a4.5 4.5 0 0 1 1.9-5.95A4.5 4.5 0 0 1 12 3Z" />
          <polygon points="12 8.5 15 10.25 15 13.75 12 15.5 9 13.75 9 10.25" />
        </svg>
      )
    case 'claude':
      return (
        <svg {...props}>
          <path d="M12 2v20M4.93 4.93l14.14 14.14M2 12h20M4.93 19.07L19.07 4.93" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'gemini':
      return (
        <svg {...props}>
          <path d="M12 2C12 7.5 16.5 12 22 12c-5.5 0-10 4.5-10 10 0-5.5-4.5-10-10-10 5.5 0 10-4.5 10-10Z" />
        </svg>
      )
    case 'antigravity':
      return (
        <svg {...props}>
          <path d="M4 19 12 4l8 15" />
          <path d="M7.5 14h9" />
          <circle cx="12" cy="4" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'grok':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="m7 17 10-10" />
          <path d="M15 9.5V15h-5.5" />
        </svg>
      )
    case 'midjourney':
      return (
        <svg {...props}>
          <path d="M4 17c4 0 5-9 8-12 1.5 4 4.5 7 8 10" />
          <path d="M3 19.5c4-1 13-1 18 0" />
          <path d="M12 5v11" />
        </svg>
      )
    case 'nanobanana':
      return (
        <svg {...props}>
          <path d="M6 17c5 1 10.5-3 12-10-1.5 1-3 1.5-4.5 1.5-1.5 4.5-4.5 6.5-7.5 8.5Z" />
          <path d="M18 7l1.5-2" />
        </svg>
      )
    case 'seedance':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M7 14c1.5-3 3.5-3 5 0s3.5 3 5 0" />
        </svg>
      )
    case 'runway':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <polygon points="10 9.5 15.5 12 10 14.5" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'kling':
      return (
        <svg {...props}>
          <path d="M6 4v16" />
          <path d="M18 5 9.5 12 18 19" />
          <circle cx="18" cy="5" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="18" cy="19" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      )
  }
}
