export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  views: number;
  category: string;
  summary: string;
  tags: string[];
  featured: boolean;
  internal: boolean;
}

export interface BlogCategory {
  name: string;
  count: number;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "understanding-cors-for-api-developers",
    title: "Understanding CORS for API Developers: Why Browser Requests Fail and How to Fix Them",
    date: "Dec 5, 2026",
    readTime: "12 min",
    views: 1420,
    category: "API Development",
    summary:
      "A practical breakdown of Cross-Origin Resource Sharing (CORS): simple vs. preflight OPTIONS requests, credentialed headers, and how to build a clean backend proxy when a third-party API does not send CORS headers.",
    tags: ["cors", "browser security", "api proxy", "javascript"],
    featured: true,
    internal: true,
  },
  {
    slug: "api-caching-strategies-reduce-rate-limits",
    title: "API Caching Strategies: Cut External API Calls by 90% with HTTP Headers, Redis, and Edge Cache",
    date: "Dec 2, 2026",
    readTime: "13 min",
    views: 1180,
    category: "API Architecture",
    summary:
      "Learn how to stay well within free API rate limits using ETag validation, Cache-Control stale-while-revalidate, TTL memory/Redis caches, and request coalescing.",
    tags: ["caching", "rate limits", "http headers", "performance"],
    featured: true,
    internal: true,
  },
  {
    slug: "build-currency-converter-frankfurter-api",
    title: "Build a Real-Time Currency Converter with the Free Frankfurter API (No API Key Required)",
    date: "Nov 28, 2026",
    readTime: "11 min",
    views: 980,
    category: "Tutorials",
    summary:
      "Step-by-step JavaScript and Python tutorial using the open-source Frankfurter API backed by European Central Bank reference rates. Includes live conversion, historical trends, and caching.",
    tags: ["currency api", "frankfurter api", "python tutorial", "javascript"],
    featured: false,
    internal: true,
  },
  {
    slug: "securing-api-keys-frontend-backend-guide",
    title: "How to Secure API Keys in Modern Web Apps: Environment Variables, Proxies, and Rotation",
    date: "Nov 24, 2026",
    readTime: "11 min",
    views: 910,
    category: "API Security",
    summary:
      "Never leak an API key in client-side bundles or Git history again. Learn practical patterns for server-side proxies, scoped keys, secret scanning, and zero-downtime key rotation.",
    tags: ["api security", "api keys", "backend proxy", "env variables"],
    featured: false,
    internal: true,
  },
  {
    slug: "rest-vs-graphql-vs-grpc-comparison",
    title: "REST vs GraphQL vs gRPC: Choosing the Right API Paradigm for Your Architecture",
    date: "Nov 19, 2026",
    readTime: "14 min",
    views: 870,
    category: "API Architecture",
    summary:
      "An engineering comparison of REST, GraphQL, and gRPC across payload efficiency, HTTP caching, type safety, browser support, and team maintenance overhead.",
    tags: ["rest api", "graphql", "grpc", "system design"],
    featured: false,
    internal: true,
  },
  {
    slug: "api-pagination-patterns-cursor-vs-offset",
    title: "API Pagination Patterns Explained: Offset, Cursor, and Keyset Pagination in Practice",
    date: "Nov 14, 2026",
    readTime: "12 min",
    views: 760,
    category: "API Development",
    summary:
      "Why offset pagination breaks on fast-moving datasets and how cursor pagination solves missing or duplicate records. Includes reusable async iterators in JavaScript and Python.",
    tags: ["pagination", "cursor pagination", "rest api", "backend"],
    featured: false,
    internal: true,
  },
  {
    slug: "build-country-explorer-rest-countries-api",
    title: "Build a Country Data Explorer Using the Free REST Countries API in JavaScript and Python",
    date: "Nov 9, 2026",
    readTime: "10 min",
    views: 730,
    category: "Tutorials",
    summary:
      "Use the free REST Countries v3.1 API with field filtering (?fields=) to build fast, lightweight country lookup tools covering capitals, currencies, languages, and time zones.",
    tags: ["rest countries api", "free api tutorial", "javascript", "python"],
    featured: false,
    internal: true,
  },
  {
    slug: "http-status-codes-api-error-handling",
    title: "HTTP Status Codes and API Error Handling: Building Resilient Clients That Never Fail Silently",
    date: "Nov 4, 2026",
    readTime: "12 min",
    views: 690,
    category: "API Development",
    summary:
      "Master 2xx, 4xx, and 5xx semantics, RFC 9457 Problem Details, AbortController timeouts, structured error classes, and graceful fallbacks for third-party API outages.",
    tags: ["http status codes", "error handling", "resilience", "api client"],
    featured: false,
    internal: true,
  },
  {
    slug: "webhooks-vs-polling-real-time-apis",
    title: "Webhooks vs Polling: Designing Reliable Event-Driven API Integrations",
    date: "Oct 29, 2026",
    readTime: "13 min",
    views: 650,
    category: "API Architecture",
    summary:
      "Compare short polling, long polling, Server-Sent Events, and webhooks. Learn how to verify HMAC signatures, enforce idempotency, and process webhook spikes with queues.",
    tags: ["webhooks", "polling", "event driven", "hmac"],
    featured: false,
    internal: true,
  },
  {
    slug: "testing-mocking-third-party-apis-guide",
    title: "Testing and Mocking Third-Party APIs: Reliable Tests Without Burning Quotas",
    date: "Oct 22, 2026",
    readTime: "11 min",
    views: 610,
    category: "Software Development",
    summary:
      "Stop flaky CI runs caused by external API rate limits and downtime. Learn how to mock HTTP responses with MSW and Python responses, simulate 429/503 faults, and validate contracts.",
    tags: ["api testing", "mocking", "msw", "ci cd"],
    featured: false,
    internal: true,
  },
  {
    slug: "how-to-choose-the-right-api",
    title: "How to Choose the Right API for Your Project: A Developer's Decision Framework",
    date: "Jun 10, 2026",
    readTime: "12 min",
    views: 1350,
    category: "API Development",
    summary:
      "A practical framework for evaluating and selecting APIs. Learn how to assess documentation quality, rate limits, authentication, reliability, and total cost of ownership before committing.",
    tags: ["api selection", "developer guide", "api evaluation"],
    featured: false,
    internal: true,
  },
  {
    slug: "rest-api-authentication-explained",
    title: "Understanding REST API Authentication: API Keys, OAuth 2.0, and JWT Compared",
    date: "Jun 8, 2026",
    readTime: "14 min",
    views: 1290,
    category: "API Security",
    summary:
      "A deep dive into the three most common API authentication methods. Learn how each works, when to use them, and see working code examples in Python and JavaScript.",
    tags: ["api authentication", "oauth", "jwt", "api keys"],
    featured: false,
    internal: true,
  },
  {
    slug: "api-rate-limiting-best-practices",
    title: "API Rate Limiting Best Practices: How to Handle 429 Errors Gracefully",
    date: "Jun 5, 2026",
    readTime: "11 min",
    views: 1120,
    category: "API Development",
    summary:
      "Rate limits are a reality of working with APIs. Learn proven strategies for handling rate limits, implementing exponential backoff, and building resilient integrations.",
    tags: ["rate limiting", "error handling", "api resilience"],
    featured: false,
    internal: true,
  },
  {
    slug: "build-weather-app-free-api-tutorial",
    title: "Build a Weather App with Free APIs: A Complete Step-by-Step Tutorial",
    date: "Jun 3, 2026",
    readTime: "15 min",
    views: 1040,
    category: "Tutorials",
    summary:
      "Learn to build a fully functional weather application using the free Open-Meteo API. No API key required. Includes geocoding, forecasts, and error handling in Python and JavaScript.",
    tags: ["weather api", "open-meteo", "python tutorial", "javascript"],
    featured: false,
    internal: true,
  },
  {
    slug: "free-vs-paid-apis-guide",
    title: "Free vs Paid APIs: When to Upgrade and What to Consider Before Paying",
    date: "Jun 1, 2026",
    readTime: "10 min",
    views: 890,
    category: "API Architecture",
    summary:
      "Free APIs are great for prototypes, but production applications need reliability. Learn the key differences, hidden costs, and decision criteria for upgrading to paid API plans.",
    tags: ["free api", "paid api", "api pricing", "production"],
    featured: false,
    internal: true,
  },
];

const categoryCounts = BLOG_POSTS.reduce<Record<string, number>>((acc, post) => {
  acc[post.category] = (acc[post.category] || 0) + 1;
  return acc;
}, {});

export const BLOG_CATEGORIES: BlogCategory[] = Object.entries(categoryCounts)
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count);

export const TRENDING_POSTS = [...BLOG_POSTS]
  .sort((a, b) => b.views - a.views)
  .slice(0, 5);

export const POPULAR_TAGS = Array.from(
  new Set(BLOG_POSTS.flatMap((post) => post.tags))
).slice(0, 14);
