// BASE_URL may or may not end in "/", depending on how BASE_PATH was set.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Internal link that works at "/" and under a sub-path such as "/livs-website/". */
export const withBase = (path = '') => `${base}/${path}`;
