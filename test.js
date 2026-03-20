// ── Test 1: Constant propagation ──
const API_BASE = "/api/v2";
const AUTH_URL = "https://auth.example.com";
const INTERNAL = "/internal/admin";
let version = "v3";

fetch(API_BASE + "/users");
axios.get(AUTH_URL + "/login");
fetch(INTERNAL);

// ── Test 2: Object map ──
const ROUTES = {
  users:   "/api/users",
  admin:   "/api/admin/panel",
  export:  "/api/users/export/csv",
  delete:  "/api/users/delete"
};

const apiEndpoints = {
  login:   "/auth/login",
  logout:  "/auth/logout",
  profile: "/api/me/profile"
};

// ── Test 3: String concat ──
const prefix = "/api";
const resource = "/orders";
var assembled = prefix + resource + "/all";
fetch("/api/" + version + "/settings");
fetch(["/internal", "/config", "/dump"].join(""));

// ── Test 4: Commented-out endpoints ──
// fetch('/api/v1/admin/users/export')
// axios.get('/debug/config?raw=true')
/* router.get('/internal/backdoor', handler) */
// const OLD_API = "https://legacy-api.corp.com/v1";

// ── Test 5: Aliased HTTP methods ──
const http = axios;
const call = fetch.bind(window);
http.get("/api/products");
call("/api/checkout");

// ── Test 6: Secrets ──
const awsKey = "AKIAIOSFODNN7EXAMPLE";
const stripeKey = "sk_live_abcdefghijklmnopqrstuvwx";
const jwtSecret = "jwt_secret = 'super_secret_key_12345'";
const dbUri = "mongodb://admin:password123@prod-db.example.com:27017/users";
const githubToken = "ghp_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
const openaiKey = "sk-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";

// ── Test 7: Obfuscated / packed ──
var _0x1234 = ["\x2F\x61\x70\x69\x2F\x73\x65\x63\x72\x65\x74", "\x2F\x61\x64\x6D\x69\x6E"];
fetch(String.fromCharCode(47,97,112,105,47,104,105,100,100,101,110));

// ── Test 8: JWT ──
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

// ── Test 9: Webpack module map ──
/*!*** ./src/admin/internal-api.js ****/
// CONCATENATED MODULE: ./src/components/AuthBypass.jsx

// ── Test 10: Parameters ──
fetch("/api/users", {
  method: "POST",
  data: { username: "test", password: "test", role: "admin", token: "abc" }
});

req.body.userId;
req.query.apiKey;

// ── Test: Environment blocks ──────────────────────────────────
if (process.env.NODE_ENV !== 'production') {
    const DEV_API = "https://dev-internal.corp.com/api";
    const DEBUG_TOKEN = "dev-secret-token-abc123";
    bypassAuth = false;
    rejectUnauthorized = false;
    fetch(DEV_API + "/admin/users");
}

if (window.__DEV__) {
    const STAGING_KEY = "sk_test_staging_abc123456789";
    skipSSL = true;
}

// ── Test: Prototype pollution sinks ──────────────────────────
function merge(target, src) {
    for (var key in src) {
        target[key] = src[key];
    }
}
var obj = {};
obj[userInput] = value;
obj.__proto__["isAdmin"] = true;
_.merge({}, JSON.parse(req.body));
Object.assign(config, req.query);

// ── Test: SSR hydration blobs ─────────────────────────────────
window.__NEXT_DATA__ = {"props":{"pageProps":{"user":{"id":1,"role":"admin","apiKey":"live-key-xyz789","token":"eyJhbGci"},"config":{"api_url":"/api/v3/internal","stripe_key":"sk_live_nextdata123456789012345"}}},"page":"/dashboard"};
window.__NUXT__ = {"data":[{"session":{"token":"nuxt-session-abc","password":"p@ssw0rd123"},"endpoints":{"/api/nuxt/internal":true}}]};

// ── Test: Dynamic imports ─────────────────────────────────────
const handler = require('./handlers/' + action);
const view    = await import(`./views/${pageName}.vue`);
const mod     = require(config.pluginPath);
React.lazy(() => import('./pages/' + currentRoute));
