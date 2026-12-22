// Brand marks come from Simple Icons (CC0), inlined at build time: no runtime requests.
import * as si from 'simple-icons';

export type Mark = { title: string; path: string };

const labels: Record<string, string> = { siApple: 'iOS' };

export const brand = (key: string): Mark | undefined => {
  const icon = (si as Record<string, { title: string; path: string } | undefined>)[key];
  return icon ? { title: labels[key] ?? icon.title, path: icon.path } : undefined;
};

// Simple line icons (24px grid, stroke) for UI affordances.
export const ui = {
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M8 10.5v6M8 7.5v.01M12 16.5v-6M12 13a2.5 2.5 0 0 1 5 0v3.5"/>',
  github: '<path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  whatsapp: '<path d="M4 20l1.3-3.8A8 8 0 1 1 8 18.9L4 20z"/><path d="M9 9.5c.3 2.4 2.1 4.2 4.5 4.6l1-1.2 2 .8-.4 1.6c-3.8.4-7.6-3.4-7.2-7.2l1.6-.4.8 2-1.3.8z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
};
