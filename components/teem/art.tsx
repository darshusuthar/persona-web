// The drawn people and icons shared by the teem.fit sections (TeemPhases, TeemJourney).
// Faces repeat every 30, but each one on a page needs its own number (it names its clip path).
const SKIN = ['#f3c9a5', '#e0a57a', '#c68656', '#9a613a', '#f7d8bd'];
const HAIR = ['#2b2320', '#4a2f22', '#15161c', '#7a4a2a', '#3a3a44'];
const BG = ['#e6e1ff', '#ffe6d6', '#dcf3e7', '#ffeec9', '#dcebff', '#fbdde6'];
export const TOP = ['#5648D9', '#e8734a', '#2f9d6b', '#d99a1c', '#2f74c9', '#c94b77'];
export function Face({ i }: { i: number }) {
  const skin = SKIN[(i * 3) % 5], hair = HAIR[(i * 2) % 5], style = i % 5;
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <clipPath id={`tj${i}`}><circle cx="24" cy="24" r="24" /></clipPath>
      <g clipPath={`url(#tj${i})`}>
        <rect width="48" height="48" fill={BG[i % 6]} />
        {style === 1 ? <path d="M12 22c0-9 5-13 12-13s12 4 12 13v14H12z" fill={hair} /> : null}
        {style === 3 ? <circle cx="24" cy="8" r="5" fill={hair} /> : null}
        <path d="M7 50c0-11 7-15 17-15s17 4 17 15z" fill={TOP[(i + 2) % 6]} />
        <path d="M20 29h8v7a4 4 0 0 1-8 0z" fill={skin} />
        <ellipse cx="24" cy="23" rx="8.600" ry="9.800" fill={skin} />
        {style === 0 ? <path d="M14.800 22c-1-9 4-12.500 9.500-12.500S34 13 33.200 22c-1.500-4-3-6-5-6.500-3 1.500-8 1.500-11 .5-1.500 1.500-2 3.500-2.400 6z" fill={hair} /> : null}
        {style === 1 ? <path d="M15 23c0-8 4-12 9-12s9 4 9 12c-2-5-5-7-9-7.500-4 .5-7 2.500-9 7.500z" fill={hair} /> : null}
        {style === 2 ? <path d="M14.500 20c-2-3 0-7 3-7.500 1-3 5-4 7-2.500 3-1.500 6 0 6.500 2.500 3 1 4 4.500 2.500 7.500-2-2.500-4-4-9-4s-8 1.500-10 4z" fill={hair} /> : null}
        {style === 3 ? <path d="M15 22c0-7 4-10.500 9-10.500S33 15 33 22c-2-4-5-6-9-6s-7 2-9 6z" fill={hair} /> : null}
        {style === 4 ? <><path d="M15 20c0-6.500 4-9.500 9-9.500s9 3 9 9.500c-2-3-5-4-9-4s-7 1-9 4z" fill={hair} /><path d="M15.500 25c0 7 4 9.500 8.500 9.500s8.500-2.500 8.500-9.500c-1.500 2.500-4 3.500-8.500 3.500s-7-1-8.500-3.500z" fill={hair} /></> : null}
        <g fill="#2b2320"><circle cx="20.600" cy="23.500" r="1.100" /><circle cx="27.400" cy="23.500" r="1.100" /></g>
        <path d="M21.500 28.300q2.500 1.900 5 0" fill="none" stroke={style === 4 ? '#f3d9c6' : '#8a4a32'} strokeWidth="1.200" strokeLinecap="round" />
      </g>
    </svg>
  );
}
export const Ic = ({ d, fill }: { d: string; fill?: boolean }) => (
  <svg viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
export const I = {
  spark: 'M11 3.500l2 5.500 5.500 2-5.500 2-2 5.500-2-5.500-5.500-2 5.500-2zM18.500 15l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1z',
  video: 'M4 7.500a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM15 10.500l5-3v9l-5-3',
  text: 'M5 6h14M5 10.500h14M5 15h9',
  report: 'M6 3.500h8l4 4v13H6zM9 12.500l2 2 4-4',
  cms: 'M4 5h16v14H4zM4 9.500h16M9.500 9.500V19',
  lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',
  open: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 6.800-1.200',
  chat: 'M4 5.500h16v11h-9l-4 3.500v-3.500H4z',
  check: 'M5 12.500l4.500 4.500L19 7.500',
  filter: 'M4 6h16M7 12h10M10 18h4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c.6-4 3.500-6 7.500-6s6.900 2 7.500 6',
  again: 'M19.500 12a7.500 7.500 0 1 1-2.400-5.500M19.500 3.500v4.200h-4.200',
  mentor: 'M3 9.500L12 5l9 4.500-9 4.500zM7 11.800V16c1.400 1.300 3 2 5 2s3.600-.7 5-2v-4.200M21 9.500V15',
  star: 'M12 4l2.400 5 5.500.7-4 3.800 1 5.500-4.900-2.700L7.100 19l1-5.500-4-3.800 5.500-.7z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
};
