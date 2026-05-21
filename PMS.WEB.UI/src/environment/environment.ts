// Dynamically resolve the backend host so this works both on localhost
// AND on any device accessing the dev server over the local network
// (e.g. a phone connecting via the PC's LAN IP).
const _host = typeof window !== 'undefined' ? window.location.hostname : 'localhost';

export const environment = {
  production: false,
  apiUrl:  `http://${_host}:5000/api`,
  apiBase: `http://${_host}:5000`,
};
