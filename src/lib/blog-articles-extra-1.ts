import type { BlogArticle } from "./blog-articles";

export const EXTRA_BLOG_ARTICLES_1: BlogArticle[] = [
  {
    slug: "understanding-cors-for-api-developers",
    title: "Understanding CORS for API Developers: Why Browser Requests Fail and How to Fix Them",
    description:
      "A practical breakdown of Cross-Origin Resource Sharing (CORS): simple vs. preflight OPTIONS requests, credentialed headers, and how to build a clean backend proxy when a third-party API does not send CORS headers.",
    date: "Dec 5, 2026",
    readTime: "12 min",
    category: "API Development",
    tags: ["cors", "browser security", "api proxy", "javascript"],
    author: "FreeAPI Hub Team",
    content: [
      {
        type: "paragraph",
        content:
          "Almost every frontend developer has hit the same wall: an API works flawlessly in curl or Postman, yet the moment you call it with fetch() from React or vanilla JavaScript, the browser blocks it with a red console error mentioning Access-Control-Allow-Origin. Cross-Origin Resource Sharing (CORS) is one of the most misunderstood parts of web development, and understanding how it actually works will save you hours of debugging.",
      },
      {
        type: "heading",
        content: "1. What Counts as a Cross-Origin Request?",
      },
      {
        type: "paragraph",
        content:
          "A web origin is the combination of three parts: scheme (http or https), host (domain), and port. If any one of those three differs between the page making the request and the API receiving it, the browser treats the call as cross-origin and enforces the Same-Origin Policy (SOP). For example, calling https://api.example.com from https://app.example.com, or calling http://localhost:8000 from http://localhost:3000, is cross-origin.",
      },
      {
        type: "callout",
        title: "Important Mental Model",
        content:
          "CORS is enforced by web browsers, not by curl, Python requests, or Node.js servers. That is why an API without CORS headers still works from your backend even when the browser refuses to expose the response to client-side JavaScript.",
      },
      {
        type: "heading",
        content: "2. Simple Requests vs. Preflight OPTIONS Requests",
      },
      {
        type: "paragraph",
        content:
          "Browsers split cross-origin requests into two categories. Simple requests (GET, HEAD, or POST with standard headers and plain content types like text/plain or application/x-www-form-urlencoded) are sent directly, and the browser checks the Access-Control-Allow-Origin response header before handing the body to your JavaScript.",
      },
      {
        type: "paragraph",
        content:
          "Anything outside those narrow rules triggers a preflight request. Adding an Authorization header, a custom X-API-Key header, or Content-Type: application/json causes the browser to send an HTTP OPTIONS request first. Only if the server responds with matching Access-Control-Allow-Origin, Access-Control-Allow-Methods, and Access-Control-Allow-Headers will the browser send your actual request.",
      },
      {
        type: "list",
        items: [
          "Access-Control-Allow-Origin: Either * (for public, non-credentialed APIs) or the exact requesting origin (e.g. https://freeapihub.cc)",
          "Access-Control-Allow-Methods: Comma-separated HTTP verbs the API permits (GET, POST, PUT, DELETE)",
          "Access-Control-Allow-Headers: Custom headers allowed in the actual request, such as Authorization and Content-Type",
          "Access-Control-Max-Age: How many seconds the browser may cache the preflight result to avoid repeated OPTIONS calls",
        ],
      },
      {
        type: "heading",
        content: "3. Why You Cannot Fix Third-Party CORS in Frontend Code",
      },
      {
        type: "paragraph",
        content:
          "Developers often try adding mode: 'no-cors' to fetch() hoping it will silence the error. It does silence the console error, but it returns an opaque response whose status is 0 and whose body JavaScript is forbidden from reading. Similarly, adding Access-Control-Allow-Origin to your client request headers does nothing because CORS headers are server response headers, not client request headers.",
      },
      {
        type: "heading",
        content: "4. The Production Fix: Build a Thin Backend Proxy",
      },
      {
        type: "paragraph",
        content:
          "When you consume a free public API that does not send CORS headers (or requires a secret API key you must hide from browsers), route the request through a lightweight server endpoint or edge worker on your own origin. Your frontend calls /api/proxy, and your server fetches the upstream API without browser CORS restrictions.",
      },
      {
        type: "code",
        language: "javascript",
        content: `// Example: Cloudflare Worker CORS proxy with allowlist and caching
const ALLOWED_HOSTS = new Set(["api.open-meteo.com", "api.frankfurter.app"]);

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = url.searchParams.get("url");

    if (!target) {
      return new Response("Missing url parameter", { status: 400 });
    }

    const parsed = new URL(target);
    if (!ALLOWED_HOSTS.has(parsed.hostname)) {
      return new Response("Upstream host not allowed", { status: 403 });
    }

    const upstream = await fetch(parsed.toString(), {
      headers: { Accept: "application/json" },
    });

    const headers = new Headers(upstream.headers);
    headers.set("Access-Control-Allow-Origin", "https://your-app.example");
    headers.set("Cache-Control", "public, max-age=300");

    return new Response(upstream.body, {
      status: upstream.status,
      headers,
    });
  },
};`,
      },
      {
        type: "paragraph",
        content:
          "Always restrict your proxy to an explicit allowlist of upstream domains. Leaving an open proxy on the public internet invites abuse and can get your server IP banned by upstream providers.",
      },
      {
        type: "heading",
        content: "5. Quick Checklist Before Integrating Any Public API",
      },
      {
        type: "list",
        items: [
          "Check the CORS badge on FreeAPI Hub before planning a frontend-only architecture",
          "Test with curl -I -H 'Origin: https://example.com' <endpoint> to inspect Access-Control-Allow-Origin directly",
          "Never use public third-party CORS proxies in production — they leak headers, add latency, and go down unpredictably",
          "If an API uses cookies or Authorization headers with credentials: 'include', Access-Control-Allow-Origin cannot be *",
        ],
      },
    ],
  },
  {
    slug: "api-caching-strategies-reduce-rate-limits",
    title: "API Caching Strategies: Cut External API Calls by 90% with HTTP Headers, Redis, and Edge Cache",
    description:
      "Learn how to stay well within free API rate limits using ETag validation, Cache-Control stale-while-revalidate, TTL memory/Redis caches, and request coalescing.",
    date: "Dec 2, 2026",
    readTime: "13 min",
    category: "API Architecture",
    tags: ["caching", "rate limits", "http headers", "performance"],
    author: "FreeAPI Hub Team",
    content: [
      {
        type: "paragraph",
        content:
          "Most free public APIs impose strict quotas — 60 requests per hour, 1,000 per day, or 10 per minute. If your application calls an upstream API every time a user loads a page, even a modest traffic spike will trigger HTTP 429 errors and break your UI. Well-designed caching solves two problems at once: it protects your rate-limit budget and cuts p95 response latency from hundreds of milliseconds to under 10 ms.",
      },
      {
        type: "heading",
        content: "1. Match Cache TTL to Data Volatility",
      },
      {
        type: "paragraph",
        content:
          "Before writing caching code, classify how fast the upstream data actually changes. Treating exchange rates updated once per business day the same as live stock ticks wastes quota and adds unnecessary complexity.",
      },
      {
        type: "list",
        items: [
          "Reference data (country codes, time zones, dictionary entries): cache for 24 hours to 30 days",
          "Daily feeds (ECB currency rates, daily astronomy photos): cache for 1 to 6 hours",
          "Near-real-time data (weather forecasts, news headlines): cache for 5 to 15 minutes",
          "User-specific or live market data: cache for 10 to 60 seconds with per-user or per-symbol keys",
        ],
      },
      {
        type: "heading",
        content: "2. Use Conditional Requests (ETag and If-None-Match)",
      },
      {
        type: "paragraph",
        content:
          "Many well-built APIs (including GitHub's REST API) return an ETag or Last-Modified header. When you send that ETag back in an If-None-Match header, the server responds with HTTP 304 Not Modified and an empty body if nothing changed. On several platforms, 304 responses do not even count against your hourly rate limit.",
      },
      {
        type: "code",
        language: "javascript",
        content: `const etagCache = new Map();

export async function fetchWithEtag(url) {
  const cached = etagCache.get(url);
  const headers = { Accept: "application/json" };

  if (cached?.etag) {
    headers["If-None-Match"] = cached.etag;
  }

  const res = await fetch(url, { headers });

  if (res.status === 304 && cached) {
    return cached.data;
  }

  if (!res.ok) {
    throw new Error(\`Upstream failed with status \${res.status}\`);
  }

  const data = await res.json();
  const etag = res.headers.get("etag");
  if (etag) {
    etagCache.set(url, { etag, data });
  }
  return data;
}`,
      },
      {
        type: "heading",
        content: "3. Prevent Cache Stampedes with Request Coalescing",
      },
      {
        type: "paragraph",
        content:
          "Suppose a cached weather forecast expires at 12:00:00 and 80 concurrent users request the same city at 12:00:01. Without protection, all 80 requests miss the cache simultaneously and fire 80 identical calls to the upstream API. Request coalescing (also called single-flight) stores the in-flight Promise in memory so all 80 callers share a single upstream request.",
      },
      {
        type: "code",
        language: "javascript",
        content: `const dataCache = new Map();
const inFlight = new Map();

export async function cachedFetch(key, fetcher, ttlMs = 300_000) {
  const now = Date.now();
  const hit = dataCache.get(key);
  if (hit && hit.expiresAt > now) {
    return hit.value;
  }

  if (inFlight.has(key)) {
    return inFlight.get(key);
  }

  const promise = fetcher()
    .then((value) => {
      dataCache.set(key, { value, expiresAt: Date.now() + ttlMs });
      return value;
    })
    .finally(() => {
      inFlight.delete(key);
    });

  inFlight.set(key, promise);
  return promise;
}`,
      },
      {
        type: "heading",
        content: "4. Serve Stale Data When Upstreams Fail",
      },
      {
        type: "paragraph",
        content:
          "In production, a stale-while-revalidate and stale-if-error strategy dramatically improves uptime. If you store both a soft expiry (when to refresh in the background) and a hard expiry (maximum acceptable staleness), your API proxy can keep serving the last known good response even when a free upstream API suffers a 20-minute outage.",
      },
      {
        type: "callout",
        title: "HTTP Header Shortcut for Edge CDNs",
        content:
          "If your proxy sits behind Cloudflare, Fastly, or Vercel Edge, return Cache-Control: public, s-maxage=300, stale-while-revalidate=600, stale-if-error=86400. The CDN handles shared caching globally without requiring a Redis cluster.",
      },
      {
        type: "heading",
        content: "5. Key Design Rules for Reliable Caching",
      },
      {
        type: "list",
        items: [
          "Normalize cache keys: sort query parameters and lowercase case-insensitive inputs like city names or currency codes",
          "Never cache 5xx errors or 429 responses; only cache 2xx responses (and optionally short-lived 404s)",
          "Add small random jitter (+/- 10%) to TTLs so thousands of keys do not expire at the exact same second",
          "Log cache hit ratio — a healthy API integration should exceed 85% to 95% cache hits",
        ],
      },
    ],
  },
  {
    slug: "build-currency-converter-frankfurter-api",
    title: "Build a Real-Time Currency Converter with the Free Frankfurter API (No API Key Required)",
    description:
      "Step-by-step JavaScript and Python tutorial using the open-source Frankfurter API backed by European Central Bank reference rates. Includes live conversion, historical trends, and caching.",
    date: "Nov 28, 2026",
    readTime: "11 min",
    category: "Tutorials",
    tags: ["currency api", "frankfurter api", "python tutorial", "javascript"],
    author: "FreeAPI Hub Team",
    content: [
      {
        type: "paragraph",
        content:
          "Most exchange-rate APIs require credit card signups or cap free accounts at 100 requests per month. The Frankfurter API (api.frankfurter.app) is a notable exception: it is open source, requires zero authentication, supports HTTPS and CORS out of the box, imposes no strict request quota for reasonable usage, and publishes official reference rates from the European Central Bank.",
      },
      {
        type: "heading",
        content: "1. Core Endpoints You Need to Know",
      },
      {
        type: "list",
        items: [
          "GET https://api.frankfurter.app/currencies — Lists all supported ISO 4217 currency codes and full names",
          "GET https://api.frankfurter.app/latest?from=USD&to=EUR,GBP,JPY — Latest reference rates for a base currency",
          "GET https://api.frankfurter.app/2026-01-15?from=USD&to=EUR — Historical rate for a specific date",
          "GET https://api.frankfurter.app/2026-10-01..2026-10-31?from=USD&to=EUR — Time-series data for charts",
        ],
      },
      {
        type: "heading",
        content: "2. Converting Currency in JavaScript",
      },
      {
        type: "paragraph",
        content:
          "Because Frankfurter supports CORS, you can call it directly from browser applications or from Node.js 18+ using the built-in fetch API. Notice how passing the amount parameter lets the API compute the converted figure directly, though fetching the unit rate and multiplying locally is even better when users type different amounts rapidly.",
      },
      {
        type: "code",
        language: "javascript",
        content: `export async function convertCurrency(amount, from = "USD", to = "EUR") {
  if (from === to) {
    return { amount, from, to, rate: 1, converted: amount, date: new Date().toISOString().slice(0, 10) };
  }

  const params = new URLSearchParams({ from, to });
  const response = await fetch(\`https://api.frankfurter.app/latest?\${params}\`);

  if (!response.ok) {
    throw new Error(\`Frankfurter API error: HTTP \${response.status}\`);
  }

  const data = await response.json();
  const rate = data.rates[to];
  if (typeof rate !== "number") {
    throw new Error(\`Unsupported target currency: \${to}\`);
  }

  return {
    amount,
    from,
    to,
    rate,
    converted: Number((amount * rate).toFixed(2)),
    date: data.date,
  };
}

// Usage example
convertCurrency(250, "USD", "JPY").then(console.log);`,
      },
      {
        type: "heading",
        content: "3. Fetching Historical Trends in Python",
      },
      {
        type: "paragraph",
        content:
          "For analytics dashboards or expense reconciliation tools, Frankfurter's date-range syntax returns a clean JSON dictionary keyed by ISO date. Here is a resilient Python client that computes the 30-day high, low, and average rate.",
      },
      {
        type: "code",
        language: "python",
        content: `import datetime
import requests


def get_30_day_summary(base: str = "USD", target: str = "EUR") -> dict:
    end_date = datetime.date.today()
    start_date = end_date - datetime.timedelta(days=30)
    url = f"https://api.frankfurter.app/{start_date}..{end_date}"

    resp = requests.get(
        url,
        params={"from": base.upper(), "to": target.upper()},
        timeout=10,
    )
    resp.raise_for_status()
    payload = resp.json()

    rates = [day_rates[target.upper()] for day_rates in payload["rates"].values()]
    return {
        "pair": f"{base.upper()}/{target.upper()}",
        "trading_days": len(rates),
        "min_rate": min(rates),
        "max_rate": max(rates),
        "avg_rate": round(sum(rates) / len(rates), 4),
    }


if __name__ == "__main__":
    print(get_30_day_summary("USD", "EUR"))`,
      },
      {
        type: "callout",
        title: "Know the ECB Update Schedule",
        content:
          "European Central Bank reference rates update once per working day around 16:00 CET (no updates on weekends or ECB holidays). Caching responses for 1 to 4 hours keeps your UI instantaneous while staying respectful to the public host.",
      },
      {
        type: "heading",
        content: "4. Production Tips and Limitations",
      },
      {
        type: "list",
        items: [
          "Frankfurter covers ~31 major fiat currencies tracked by the ECB; it does not include cryptocurrencies or minor exotic currencies",
          "Always handle the same-currency case (from === to) locally because Frankfurter returns HTTP 422 when base and target are identical",
          "Display the data.date field in your UI so users know the exact reference date of the exchange rate",
          "If you need high-volume institutional usage, Frankfurter can also be self-hosted via its official Docker image",
        ],
      },
    ],
  },
  {
    slug: "securing-api-keys-frontend-backend-guide",
    title: "How to Secure API Keys in Modern Web Apps: Environment Variables, Proxies, and Rotation",
    description:
      "Never leak an API key in client-side bundles or Git history again. Learn practical patterns for server-side proxies, scoped keys, secret scanning, and zero-downtime key rotation.",
    date: "Nov 24, 2026",
    readTime: "11 min",
    category: "API Security",
    tags: ["api security", "api keys", "backend proxy", "env variables"],
    author: "FreeAPI Hub Team",
    content: [
      {
        type: "paragraph",
        content:
          "Automated bots continuously scan public GitHub repositories and client-side JavaScript bundles for leaked API keys. Within minutes of an accidental commit, a leaked key can rack up thousands of dollars in unauthorized usage or exhaust your free-tier quota. Protecting API credentials is straightforward once you follow a few strict architectural rules.",
      },
      {
        type: "heading",
        content: "1. The Golden Rule: Anything Sent to the Browser Is Public",
      },
      {
        type: "paragraph",
        content:
          "Environment variables prefixed with NEXT_PUBLIC_, VITE_, or REACT_APP_ are inlined directly into the JavaScript shipped to every visitor's browser. Anyone opening DevTools Network or Sources can copy them in two seconds. Never put a secret API key in a client-side environment variable, even if you base64-encode or obfuscate it.",
      },
      {
        type: "callout",
        title: "Exception: Restricted Public Keys",
        content:
          "Some providers (such as Google Maps JavaScript API or Mapbox) issue publishable keys designed for browsers. Those are only safe when locked down in the provider dashboard with strict HTTP Referrer allowlists and per-day quota caps.",
      },
      {
        type: "heading",
        content: "2. Keep Secrets on the Server with a Proxy Route",
      },
      {
        type: "paragraph",
        content:
          "For any key that grants billable access or private data permissions, call the third-party API exclusively from your backend, serverless function, or edge worker. Your frontend calls your own endpoint, and the server attaches the secret key from a server-only environment variable.",
      },
      {
        type: "code",
        language: "javascript",
        content: `// Server-side route handler (e.g., Cloudflare Worker or Node API route)
export async function handleSearch(request, env) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") || "").trim().slice(0, 100);

  if (!query) {
    return Response.json({ error: "Query is required" }, { status: 400 });
  }

  // Secret key stays strictly on the server
  const upstream = await fetch(
    \`https://api.provider.example/v1/search?q=\${encodeURIComponent(query)}\`,
    {
      headers: {
        Authorization: \`Bearer \${env.PROVIDER_API_KEY}\`,
        Accept: "application/json",
      },
    }
  );

  const data = await upstream.json();
  return Response.json(data, {
    status: upstream.status,
    headers: { "Cache-Control": "public, max-age=120" },
  });
}`,
      },
      {
        type: "heading",
        content: "3. Prevent Accidental Git Leaks",
      },
      {
        type: "list",
        items: [
          "Add .env, .env.local, and .env.*.local to .gitignore before creating your first secret file",
          "Commit a .env.example file with empty placeholder values so teammates know which variables are required",
          "Enable GitHub Push Protection or pre-commit secret scanners like gitleaks so accidental commits are blocked locally",
          "If a secret is ever pushed to a public repo, rotate and revoke it immediately — simply deleting the commit does not erase it from Git history or bot caches",
        ],
      },
      {
        type: "heading",
        content: "4. Apply Least Privilege and Zero-Downtime Rotation",
      },
      {
        type: "paragraph",
        content:
          "When creating keys in a provider console, grant only the exact scopes required (for example, read-only access instead of admin) and create separate keys for development, staging, and production. To rotate keys without downtime, generate a second key, deploy it to your production secret store, verify live traffic uses the new key, and then revoke the old key 24 hours later.",
      },
    ],
  },
  {
    slug: "rest-vs-graphql-vs-grpc-comparison",
    title: "REST vs GraphQL vs gRPC: Choosing the Right API Paradigm for Your Architecture",
    description:
      "An engineering comparison of REST, GraphQL, and gRPC across payload efficiency, HTTP caching, type safety, browser support, and team maintenance overhead.",
    date: "Nov 19, 2026",
    readTime: "14 min",
    category: "API Architecture",
    tags: ["rest api", "graphql", "grpc", "system design"],
    author: "FreeAPI Hub Team",
    content: [
      {
        type: "paragraph",
        content:
          "When designing a new backend or evaluating public APIs, you will most often encounter three paradigms: REST, GraphQL, and gRPC. Each solves a different class of engineering problems, and picking the wrong one introduces friction that lingers for years. Here is a practical, hype-free guide to choosing the right tool for your use case.",
      },
      {
        type: "heading",
        content: "1. REST: Universal, Cache-Friendly, and Simple",
      },
      {
        type: "paragraph",
        content:
          "REST models resources as URLs (/users/42/orders) manipulated with standard HTTP verbs (GET, POST, PUT, PATCH, DELETE). Its biggest superpower is native compatibility with the entire web ecosystem: CDNs cache GET responses automatically, browsers inspect JSON payloads effortlessly, and OpenAPI specifications generate documentation and client SDKs in any language.",
      },
      {
        type: "list",
        items: [
          "Best for: Public APIs, CRUD services, content sites, and integrations consumed by diverse third-party clients",
          "Strengths: Zero special client runtime, native HTTP caching (ETag, Cache-Control), universally understood",
          "Trade-offs: Over-fetching unused fields or making multiple round-trips (N+1) for deeply nested screens",
        ],
      },
      {
        type: "heading",
        content: "2. GraphQL: Client-Driven Queries for Complex UIs",
      },
      {
        type: "paragraph",
        content:
          "GraphQL exposes a single strongly typed schema where clients request the exact fields they need in one query. This shines when mobile apps, web dashboards, and partner portals all render different slices of the same underlying graph.",
      },
      {
        type: "code",
        language: "graphql",
        content: `query RepoDashboard($owner: String!, $name: String!) {
  repository(owner: $owner, name: $name) {
    name
    stargazerCount
    primaryLanguage {
      name
    }
    issues(last: 5, states: OPEN) {
      nodes {
        title
        createdAt
      }
    }
  }
}`,
      },
      {
        type: "paragraph",
        content:
          "However, GraphQL shifts complexity onto the server. Because queries typically travel over HTTP POST, standard CDN caching does not work out of the box without persisted queries. You must also guard against expensive deeply nested queries using query-depth limits, cost analysis, and DataLoader batching to avoid N+1 database bottlenecks.",
      },
      {
        type: "heading",
        content: "3. gRPC: High-Throughput Service-to-Service Communication",
      },
      {
        type: "paragraph",
        content:
          "gRPC uses HTTP/2 transport and Protocol Buffers (binary serialization) defined in .proto files. Compared to JSON over HTTP/1.1, gRPC payloads are significantly smaller, faster to parse, and support bidirectional streaming natively. It is the gold standard for internal microservices written in Go, Rust, Java, or Python.",
      },
      {
        type: "list",
        items: [
          "Best for: Low-latency internal microservices, streaming telemetry, and polyglot backend fleets",
          "Strengths: Strict schema evolution, compact binary wire format, built-in deadlines and cancellation",
          "Trade-offs: Not directly callable from browsers without a gRPC-Web proxy; harder to debug with plain curl",
        ],
      },
      {
        type: "heading",
        content: "4. Decision Matrix for Engineering Teams",
      },
      {
        type: "callout",
        title: "Practical Default",
        content:
          "Default to REST + OpenAPI for public APIs and standard web backends. Reach for GraphQL when multiple frontend clients need flexible aggregation over a rich domain graph. Choose gRPC for internal high-throughput microservice meshes.",
      },
    ],
  },
];
