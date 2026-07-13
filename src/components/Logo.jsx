import './Logo.css'

/**
 * $NOISE brand logo — waveform mark + wordmark
 * @param {'full' | 'mark' | 'wordmark'} variant
 */
export default function Logo({
  variant = 'full',
  className = '',
  animated = true,
  size = 36,
}) {
  return (
    <span className={`noise-logo noise-logo--${variant} ${className}`} aria-label="$NOISE">
      {(variant === 'full' || variant === 'mark') && (
        <span
          className={`noise-logo__mark ${animated ? 'is-animated' : ''}`}
          style={{ width: size, height: size }}
        >
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="2" y="2" width="60" height="60" rx="16" className="noise-logo__tile" />
            <rect
              x="2.75"
              y="2.75"
              width="58.5"
              height="58.5"
              rx="15.25"
              className="noise-logo__ring"
            />
            <circle cx="32" cy="32" r="22" className="noise-logo__orbit noise-logo__orbit--outer" />
            <circle cx="32" cy="32" r="16" className="noise-logo__orbit noise-logo__orbit--inner" />
            <g className="noise-logo__bars" strokeLinecap="round">
              <line x1="16" y1="38" x2="16" y2="26" />
              <line x1="23" y1="42" x2="23" y2="22" />
              <line x1="30" y1="44" x2="30" y2="20" />
              <line x1="37" y1="40" x2="37" y2="24" />
              <line x1="44" y1="36" x2="44" y2="28" />
              <line x1="51" y1="34" x2="51" y2="30" />
            </g>
            <circle cx="32" cy="32" r="2.2" className="noise-logo__core" />
          </svg>
        </span>
      )}

      {(variant === 'full' || variant === 'wordmark') && (
        <span className="noise-logo__word">
          NOISE<span className="noise-logo__dollar">$</span>
        </span>
      )}
    </span>
  )
}
