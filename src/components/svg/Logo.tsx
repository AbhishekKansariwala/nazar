import { type SVGProps, useId } from 'react';

/**
 * The Nazar mark: an almond "eye" outline around an aurora iris,
 * with a single data point orbiting the lens.
 */
const SvgLogo = (props: SVGProps<SVGSVGElement>) => {
  const id = useId().replace(/:/g, '');
  const iris = `nz-iris-${id}`;
  const rim = `nz-rim-${id}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Nazar"
      {...props}
    >
      <defs>
        <linearGradient id={iris} x1="20" y1="20" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5A4" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id={rim} x1="4" y1="32" x2="60" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5A4" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <path
        d="M5 32C12.5 19.5 21.5 13.5 32 13.5S51.5 19.5 59 32c-7.5 12.5-16.5 18.5-27 18.5S12.5 44.5 5 32Z"
        stroke={`url(#${rim})`}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="11" fill={`url(#${iris})`} />
      <circle cx="32" cy="32" r="4.5" fill="var(--nz-logo-pupil, #1B1B3A)" />
      <circle cx="35.6" cy="28.4" r="2" fill="#FFFFFF" />
      <circle cx="54" cy="10" r="4" fill="#7C3AED" />
    </svg>
  );
};

export default SvgLogo;
