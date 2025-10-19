
import React from 'react';

const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9.93 2.23 12 6l2.07-3.77" />
    <path d="M3 10.5h3.5L8 14l1.5-3.5H13" />
    <path d="M18 10h2v2h-2z" />
    <path d="M13.5 18.5 15 22l1.5-3.5" />
    <path d="M2.23 9.93 6 12l-3.77 2.07" />
    <path d="M21.77 9.93 18 12l3.77 2.07" />
    <path d="M12 2v2" />
    <path d="m3.5 3.5 1.41 1.41" />
    <path d="M19.09 3.5 17.68 4.91" />
  </svg>
);

export default SparklesIcon;
