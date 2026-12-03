import React from 'react';

interface QuetzalcoatlProps {
  className?: string;
}

/** Friendly, decorative feathered-serpent mascot drawn in the app's own style. */
export const Quetzalcoatl: React.FC<QuetzalcoatlProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 240 200" fill="none" role="img" aria-label="Quetzalcóatl, la serpiente emplumada">
    <ellipse cx="122" cy="178" rx="74" ry="10" fill="#17483D" fillOpacity=".1" />
    {/* Coiled body */}
    <path d="M52 145c-12-25 7-55 38-55 25 0 38 19 29 36-7 13-28 13-34 2-5-9 2-18 11-17" stroke="#176B55" strokeWidth="19" strokeLinecap="round" />
    <path d="M52 145c-12-25 7-55 38-55 25 0 38 19 29 36-7 13-28 13-34 2-5-9 2-18 11-17" stroke="#D7BD91" strokeWidth="2.5" strokeDasharray="2 8" strokeLinecap="round" />
    {/* Tail feathers */}
    <path d="M53 142 29 127l8 25-21 5 30 7 11-12" fill="#C66A45" />
    <path d="m53 142-24-2 8 12-21 5 30 7 11-12" fill="#E4A447" />
    <path d="m47 148-18-3 7 9-20 6 27 4" stroke="#176B55" strokeWidth="2" />
    {/* Neck and head */}
    <path d="M92 112c13-24 33-35 57-35 17 0 30 8 37 20l-15 21c-16 14-42 17-63 5" fill="#176B55" />
    <path d="M145 82c14-17 19-32 14-48 15 8 23 22 19 38 13-10 24-13 38-9-10 7-14 15-15 25" fill="#23866D" />
    <path d="M151 79c4-17 2-30-7-42 18 5 29 18 31 34 8-13 19-19 33-20-7 10-9 20-6 31" fill="#D9A441" />
    <path d="M157 77c13-15 18-29 16-42 13 11 18 25 13 40 12-8 23-9 36-4-11 5-18 13-21 24" fill="#C66A45" />
    {/* Snout */}
    <path d="M171 91c16-11 36-9 48 1l-7 21c-14 9-33 8-46-2" fill="#2B806A" />
    <path d="M205 99c7-2 13-1 17 2l-7 12c-5 2-10 1-14-2" fill="#E4A447" />
    <circle cx="188" cy="91" r="4.3" fill="#FFFCF5" />
    <circle cx="189" cy="91" r="2" fill="#202A24" />
    <circle cx="214" cy="102" r="1.7" fill="#17483D" />
    <path d="M195 111c6 3 12 3 18 0" stroke="#17483D" strokeWidth="2" strokeLinecap="round" />
    {/* Small feather scales */}
    <path d="m106 106 8 4-8 5m5-16 8 4-8 5m15-11 8 4-8 5m-33 36 8 4-8 5m21-4 8 4-8 5" stroke="#F5E9D2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
