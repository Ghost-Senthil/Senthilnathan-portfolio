import React from 'react';

export const SocialIcon: React.FC<{name: string; className?: string}> = ({
  name,
  className = 'w-4 h-4',
}) => {
  switch (name) {
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    default:
      return null;
  }
};

export const TechLogo: React.FC<{id: string; className?: string}> = ({
  id,
  className = 'w-10 h-10',
}) => {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M8 6l3 34 13 4 13-4 3-34H8z" />
          <path fill="#EF652A" d="M24 9v31.8l10.5-3.2L37 9H24z" />
          <path
            fill="#FFFFFF"
            d="M24 18.5h-6.6l-.4-4.5H24V9.5H12.2l1.2 13.5H24v-4.5zm0 11.8l-5.2-1.4-.3-3.7h-4.5l.6 7.2L24 35v-4.7z"
          />
          <path
            fill="#EBEBEB"
            d="M24 18.5V23h5.7l-.5 5.9-5.2 1.4V35l9.4-2.6 1.3-13.9H24zm0-9v4.5h11.1l.4-4.5H24z"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M8 6l3 34 13 4 13-4 3-34H8z" />
          <path fill="#33A9DC" d="M24 9v31.8l10.5-3.2L37 9H24z" />
          <path
            fill="#FFFFFF"
            d="M24 18.5H13.5l.4 4.5H24v-4.5zm0-9H12.7l.4 4.5H24V9.5zm0 20.8l-5.1-1.4-.3-3.7h-4.5l.6 7.2L24 35v-4.7z"
          />
          <path
            fill="#EBEBEB"
            d="M24 18.5V23h5.7l-.5 5.9-5.2 1.4V35l9.4-2.6 1.6-18.4H24z"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="4" fill="#F7DF1E" />
          <path
            fill="#0A0A0A"
            d="M20.8 33.8c0 2.5-1.5 3.7-3.7 3.7-2 0-3.2-1-3.8-2.3l2.6-1.6c.4.8.9 1.4 1.8 1.4.8 0 1.3-.3 1.3-1.6V24h2.8v9.8zm7.4 3.7c-2.9 0-4.8-1.4-5.7-3.2l2.6-1.5c.7 1.1 1.6 2 3.1 2 1.3 0 2.1-.6 2.1-1.5 0-1.1-.8-1.4-2.3-2.1l-.8-.3c-2.3-1-3.9-2.2-3.9-4.8 0-2.4 1.8-4.2 4.7-4.2 2 0 3.5.7 4.6 2.6l-2.5 1.6c-.6-1-1.2-1.4-2.1-1.4-.9 0-1.5.6-1.5 1.4 0 1 .6 1.4 2.1 2l.8.3c2.7 1.2 4.3 2.3 4.3 5 0 2.9-2.3 4.4-5.4 4.4z"
          />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <ellipse cx="24" cy="12" rx="14" ry="5.5" fill="#38BDF8" />
          <path
            fill="#0284C7"
            d="M10 12v9c0 3 6.3 5.5 14 5.5S38 24 38 21v-9c0 3-6.3 5.5-14 5.5S10 15 10 12z"
          />
          <path
            fill="#0369A1"
            d="M10 23v11c0 3 6.3 5.5 14 5.5S38 37 38 34V23c0 3-6.3 5.5-14 5.5S10 26 10 23z"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M23.8 6c-7.5 0-7 3.2-7 3.2v3.4h7.1v1.1H14s-4.7-.5-4.7 6.9c0 7.4 4.1 7.1 4.1 7.1h2.4v-3.4s-.1-4.1 4.1-4.1h7s3.9.1 3.9-3.8V10s.6-4-7-4zm-3.9 2.3a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z"
          />
          <path
            fill="#FFD43B"
            d="M24.2 42c7.5 0 7-3.2 7-3.2v-3.4h-7.1v-1.1H34s4.7.5 4.7-6.9c0-7.4-4.1-7.1-4.1-7.1h-2.4v3.4s.1 4.1-4.1 4.1h-7s-3.9-.1-3.9 3.8V38s-.6 4 7 4zm3.9-2.3a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z"
          />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="6" y="7" width="36" height="34" rx="8" fill="#7952B3" />
          <path
            fill="#FFFFFF"
            d="M17.5 14.5h7.6c3.2 0 5.3 1.6 5.3 4.3 0 1.9-1.1 3.3-2.9 3.9v.1c2.3.4 3.7 2 3.7 4.4 0 3.1-2.4 4.9-6 4.9h-7.7v-17.6zm3.8 7.2h3.1c1.5 0 2.4-.7 2.4-2s-.9-2-2.4-2h-3.1v4zm0 7.4h3.5c1.7 0 2.7-.8 2.7-2.2s-1-2.2-2.8-2.2h-3.4v4.4z"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            fill="#D4AF37"
            d="M24 5L8 14.2v18.6L24 42l16-9.2V14.2L24 5zm0 4.6l12 6.9v13.9l-12 6.9-12-6.9V16.5l12-6.9z"
          />
          <text
            x="24"
            y="28"
            textAnchor="middle"
            fill="#D4AF37"
            fontSize="11"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'reactjs':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="2.2">
            <ellipse cx="24" cy="24" rx="18" ry="7" />
            <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" />
            <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(120 24 24)" />
          </g>
        </svg>
      );
    default:
      return null;
  }
};
