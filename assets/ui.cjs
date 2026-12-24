'use strict';
// Delvane's line icons share a 24-unit grid. Text or an accessible name lives on the control.
const paths={
  screen:'M4 4h16a1 1 0 0 1 1 1v12H3V5a1 1 0 0 1 1-1ZM2 20h20M10 8l4 2.5L10 13Z',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c5 5 5 15 0 20C7 17 7 7 12 2Z',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4.5 2.6C12 12.5 12 13 12 14M12 17h.01',
  home:'M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z',
  building:'M3 21h18M5 21V4h10v17m0-12h5v12M8 8h1m2 0h1m-4 4h1m2 0h1m-4 4h1m2 0h1',
  key:'M14 12a5.5 5.5 0 1 0-2-2l-9 9v2h4v-3h3v-2Z M17 7h.1',
  bell:'M4 17h16l-2-3V9a6 6 0 0 0-12 0v5ZM10 20q2 2 4 0M12 2v1',
  chat:'M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9l-5 3v-4a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3ZM8 9h8m-8 4h5',
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M7 3v4m10-4v4M7 14h2m3 0h1m3 0h1m-10 3h2m3 0h1',
  today:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M7 3v4m10-4v4M7 14h4v3H7Z',
  tasks:'M3 6l2 2 3-4m3 2h10M3 12l2 2 3-4m3 2h10M3 18l2 2 3-4m3 2h10',
  clean:'M10 10V4a2 2 0 0 1 4 0v6M4 21l1-8q0-3 3-3h8q3 0 3 3l1 8ZM5 14h14M9 18v3m5-3v3',
  time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2',
  history:'M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2',
  door:'M12 4h8v16h-8M3 12h12m-5-5 5 5-5 5',
  exit:'M12 4H4v16h8M9 12h12m-5-5 5 5-5 5',
  people:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 20q0-6 7-6t7 6M16 5q6 3 0 6m2 4q4 1 4 5',
  id:'M10 5V2h4v3M4 5h16v16H4ZM15 11a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM7 18q5-6 10 0',
  sync:'M3 11a9 9 0 0 1 16-5l2 3h-6m6 0V3M21 13A9 9 0 0 1 5 18l-2-3h6m-6 0v6',
  check:'m4 12 5 5L20 6',
  arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
  play:'M7 4v16l13-8Z',search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  bed:'M3 20V6m18 14v-7q0-3-3-3h-7v6M3 16h18M8 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  mail:'M3 5h18v14H3ZM3 6l9 7 9-7',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
  layers:'m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  inbox:'M3 4h18v16H3ZM3 13h5l2 3h4l2-3h5',
  price:'M3 3h10l9 9-10 10-9-9ZM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
  bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',
  settings:'M3 6h4m4 0h10M3 18h10m4 0h4M7 4h4v4H7ZM13 16h4v4h-4Z',
  menu:'M3 8h18M3 16h18',close:'M5 5l14 14m0-14L5 19',
  spark:'m10 3 2 7 7 2-7 2-2 7-2-7-6-2 6-2ZM19 2v5m-2.5-2.5h5'
};
const icon=name=>`<svg class="line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const capture=(name,en)=>'assets/app-screens/light-'+name+'-'+(en?'en':'hu')+'.webp';
module.exports={icon,capture};
