// src/environment/environment.ts
var _host = typeof window !== "undefined" ? window.location.hostname : "localhost";
var environment = {
  production: false,
  apiUrl: `http://${_host}:5000/api`,
  apiBase: `http://${_host}:5000`
};

export {
  environment
};
//# sourceMappingURL=chunk-ISJUEPJY.js.map
