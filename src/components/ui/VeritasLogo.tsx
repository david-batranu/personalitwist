interface VeritasLogoProps {
  className?: string;
}

/**
 * Logo VERITAS: scut minimalist împărțit vertical —
 * jumătate luminos (claritate), jumătate umbrit (profunzime).
 */
export function VeritasLogo({ className = 'h-8 w-8' }: VeritasLogoProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Conturul scutului */}
      <path
        d="M18 3L5.5 7.8V17.4C5.5 25.1 10.7 31.3 18 33.5C25.3 31.3 30.5 25.1 30.5 17.4V7.8L18 3Z"
        className="fill-slate-900 dark:fill-slate-100"
      />
      {/* Jumătatea luminoasă */}
      <path
        d="M18 5.6V30.9C12.2 29 8 23.8 8 17.4V9.5L18 5.6Z"
        className="fill-white dark:fill-slate-900"
      />
      {/* Linia fină centrală + accent discret */}
      <path
        d="M18 5.6V30.9"
        stroke="currentColor"
        strokeWidth="1.2"
        className="text-slate-900/20 dark:text-white/25"
      />
      <circle
        cx="18"
        cy="17"
        r="2.4"
        className="fill-indigo-500 dark:fill-indigo-400"
      />
    </svg>
  );
}
