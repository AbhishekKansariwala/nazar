import type { SVGProps } from 'react';

/** Single-colour Nazar mark that follows `currentColor`. */
const SvgLogoMono = (props: SVGProps<SVGSVGElement>) => (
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
    <path
      d="M5 32C12.5 19.5 21.5 13.5 32 13.5S51.5 19.5 59 32c-7.5 12.5-16.5 18.5-27 18.5S12.5 44.5 5 32Z"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      fill="currentColor"
      d="M32 21a11 11 0 1 1 0 22 11 11 0 0 1 0-22Zm0 6.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"
    />
    <circle cx="54" cy="10" r="4" fill="currentColor" />
  </svg>
);

export default SvgLogoMono;
