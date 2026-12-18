import type { BlogArticle } from "./blog-articles";

export const EXTRA_BLOG_ARTICLES_2: BlogArticle[] = [
  {
    slug: "api-pagination-patterns-cursor-vs-offset",
    title: "API Pagination Patterns Explained: Offset, Cursor, and Keyset Pagination in Practice",
    description:
      "Why offset pagination breaks on fast-moving datasets and how cursor pagination solves missing or duplicate records. Includes reusable async iterators in JavaScript and Python.",
    date: "Nov 14, 2026",
    readTime: "12 min",
    category: "API Development",
    tags: ["pagination", "cursor pagination", "rest api", "backend"],
    author: "FreeAPI Hub Team",
    content: [
      {
        type: "paragraph",
        content:
          "Any API endpoint returning a list — transactions, GitHub issues, social posts, or catalog items — must paginate its results. Yet pagination is a frequent source of subtle bugs: missing items, duplicate rows, and slow database queries that time out past page 500. Understanding the difference between offset and cursor pagination helps you both consume and design better APIs.",
      },
      {
        type: "heading",
        content: "1. Offset Pagination (?page=3&limit=20)",
      },
      {
        type: "paragraph",
        content:
          "Offset pagination maps directly to SQL LIMIT and OFFSET. It is intuitive and lets users jump straight to page 12. However, it has two serious flaws on dynamic datasets: first, if a new record is inserted while the user moves from page 1 to page 2, the last item of page 1 shifts down and appears again on page 2. Second, large offsets force databases to scan and discard hundreds of thousands of rows before returning 20 items.",
      },
      {
        type: "heading",
        content: "2. Cursor (Keyset) Pagination (?after=eyJpZCI6MTAwfQ&limit=20)",
      },
      {
        type: "paragraph",
        content:
          "Cursor pagination passes an opaque token pointing to the last item you received. On the backend, the query filters with a deterministic indexed comparison such as WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 21. Performance stays O(log N) whether you are on page 1 or page 10,000, and new inserts never cause duplicate rows.",
      },
      {
        type: "list",
        items: [
          "Fetch limit + 1 rows on the server so you know whether has_more is true without running an expensive COUNT(*)",
          "Encode cursors in URL-safe Base64 so clients treat them as opaque tokens rather than parsing internal IDs",
          "Always include a unique tie-breaker column (such as id) alongside timestamps so identical timestamps never skip rows",
        ],
      },
      {
        type: "heading",
        content: "3. Writing a Clean Auto-Paginator in JavaScript",
      },
      {
        type: "paragraph",
        content:
          "When consuming a cursor-paginated API, wrap the loop in an async generator so callers can iterate cleanly with for await...of while enforcing a safety cap on total pages.",
      },
      {
        type: "code",
        language: "javascript",
        content: `export async function* paginateCursor(baseUrl, { maxPages = 20 } = {}) {
  let cursor = null;

  for (let page = 0; page < maxPages; page++) {
    const url = new URL(baseUrl);
    if (cursor) url.searchParams.set("after", cursor);

    const res = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      throw new Error(\`Pagination failed on page \${page + 1}: HTTP \${res.status}\`);
    }

    const payload = await res.json();
    for (const item of payload.data) {
      yield item;
    }

    if (!payload.has_more || !payload.next_cursor) {
      break;
    }
    cursor = payload.next_cursor;
  }
}`,
      },
      {
        type: "callout",
        title: "Always Guard Against Infinite Loops",
        content:
          "Never write a while (nextCursor) loop without a maximum page limit or duplicate-cursor check. A buggy upstream API returning the same cursor twice can burn your entire daily rate limit in seconds.",
      },
    ],
  },
  {
    slug: "build-country-explorer-rest-countries-api",
    title: "Build a Country Data Explorer Using the Free REST Countries API in JavaScript and Python",
    description:
      "Use the free REST Countries v3.1 API with field filtering (?fields=) to build fast, lightweight country lookup tools covering capitals, currencies, languages, and time zones.",
    date: "Nov 9, 2026",
    readTime: "10 min",
    category: "Tutorials",
    tags: ["rest countries api", "free api tutorial", "javascript", "python"],
    author: "FreeAPI Hub Team",
    content: [
      {
        type: "paragraph",
        content:
          "Need ISO country codes, calling prefixes, currencies, flags, or population figures for a signup form or geography app? The open-source REST Countries v3.1 API (restcountries.com) delivers all of it for free, over HTTPS, with CORS enabled and no API key required.",
      },
      {
        type: "heading",
        content: "1. Always Use Field Filtering (?fields=)",
      },
      {
        type: "paragraph",
        content:
          "A full /v3.1/all response contains dozens of nested translations and coat-of-arms URLs for 250 countries, weighing several hundred kilobytes. In REST Countries v3.1, specifying ?fields=name,cca2,capital,region,population,currencies shrinks the payload by over 80% and speeds up parsing dramatically.",
      },
      {
        type: "code",
        language: "javascript",
        content: `const FIELDS = "name,cca2,capital,region,population,currencies,flags";

export async function searchCountries(query) {
  const endpoint = query.trim()
    ? \`https://restcountries.com/v3.1/name/\${encodeURIComponent(query.trim())}?fields=\${FIELDS}\`
    : \`https://restcountries.com/v3.1/all?fields=\${FIELDS}\`;

  const response = await fetch(endpoint);

  if (response.status === 404) {
    return [];
  }
  if (!response.ok) {
    throw new Error(\`REST Countries error: HTTP \${response.status}\`);
  }

  const countries = await response.json();
  return countries
    .map((c) => ({
      code: c.cca2,
      name: c.name.common,
      capital: c.capital?.[0] ?? "N/A",
      region: c.region,
      population: c.population,
      currencies: Object.keys(c.currencies ?? {}),
      flagSvg: c.flags?.svg ?? "",
    }))
    .sort((a, b) => b.population - a.population);
}`,
      },
      {
        type: "heading",
        content: "2. Querying by Region in Python",
      },
      {
        type: "code",
        language: "python",
        content: `import requests


def top_countries_in_region(region: str, limit: int = 5) -> list[dict]:
    url = f"https://restcountries.com/v3.1/region/{region}"
    resp = requests.get(
        url,
        params={"fields": "name,cca2,capital,population"},
        timeout=10,
    )
    resp.raise_for_status()
    countries = resp.json()

    ranked = sorted(countries, key=lambda c: c.get("population", 0), reverse=True)
    return [
        {
            "code": c["cca2"],
            "name": c["name"]["common"],
            "capital": (c.get("capital") or ["N/A"])[0],
            "population": c.get("population", 0),
        }
        for c in ranked[:limit]
    ]


if __name__ == "__main__":
    for row in top_countries_in_region("europe"):
        print(row)`,
      },
      {
        type: "callout",
        title: "Handle Missing Optional Fields Safely",
        content:
          "Not every territory has a capital city or currency (for example, Antarctica). Always use optional chaining (c.capital?.[0]) and fallback defaults so your UI never crashes on edge-case entries.",
      },
    ],
  },
  {
    slug: "http-status-codes-api-error-handling",
    title: "HTTP Status Codes and API Error Handling: Building Resilient Clients That Never Fail Silently",
    description:
      "Master 2xx, 4xx, and 5xx semantics, RFC 9457 Problem Details, AbortController timeouts, structured error classes, and graceful fallbacks for third-party API outages.",
    date: "Nov 4, 2026",
    readTime: "12 min",
    category: "API Development",
    tags: ["http status codes", "error handling", "resilience", "api client"],
    author: "FreeAPI Hub Team",
    content: [
      {
        type: "paragraph",
        content:
          "A surprisingly common bug in JavaScript applications is assuming fetch() rejects its Promise on HTTP 404 or 500 errors. It does not — fetch() only rejects on network failures or aborted requests. Without explicit status checks, timeouts, and retry classification, third-party API hiccups turn into cryptic JSON parse crashes.",
      },
      {
        type: "heading",
        content: "1. Classify Errors into Retryable vs. Non-Retryable",
      },
      {
        type: "list",
        items: [
          "400 Bad Request / 422 Unprocessable Entity: Your request payload is invalid — do not retry; fix the input",
          "401 Unauthorized / 403 Forbidden: Missing, expired, or under-scoped credentials — refresh token or alert ops",
          "404 Not Found: The requested resource does not exist — handle gracefully as an empty state",
          "429 Too Many Requests: Rate limit hit — honor the Retry-After header and apply exponential backoff",
          "500 / 502 / 503 / 504 Server Errors: Transient upstream failure — safe to retry idempotent requests with jitter",
        ],
      },
      {
        type: "heading",
        content: "2. Always Enforce Explicit Timeouts",
      },
      {
        type: "paragraph",
        content:
          "A hanging upstream API is often worse than a fast 503 because open connections pile up and exhaust worker concurrency. Use AbortSignal.timeout() in modern Node.js and browsers (or timeout= in Python requests) on every single external call.",
      },
      {
        type: "code",
        language: "javascript",
        content: `export class ApiError extends Error {
  constructor(message, { status, retryable, body }) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.retryable = retryable;
    this.body = body;
  }
}

export async function fetchJsonSafe(url, { timeoutMs = 8000, headers = {} } = {}) {
  const response = await fetch(url, {
    headers: { Accept: "application/json", ...headers },
    signal: AbortSignal.timeout(timeoutMs),
  });

  const text = await response.text();
  let parsed = null;
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    parsed = { raw: text.slice(0, 300) };
  }

  if (!response.ok) {
    const retryable = response.status === 429 || response.status >= 500;
    throw new ApiError(\`Request failed with HTTP \${response.status}\`, {
      status: response.status,
      retryable,
      body: parsed,
    });
  }

  return parsed;
}`,
      },
      {
        type: "heading",
        content: "3. Adopt RFC 9457 Problem Details for Your Own APIs",
      },
      {
        type: "paragraph",
        content:
          "If you build APIs for others, return consistent structured error payloads following RFC 9457 (application/problem+json) with type, title, status, detail, and instance fields. Predictable error shapes make client-side handling and observability dramatically cleaner.",
      },
    ],
  },
  {
    slug: "webhooks-vs-polling-real-time-apis",
    title: "Webhooks vs Polling: Designing Reliable Event-Driven API Integrations",
    description:
      "Compare short polling, long polling, Server-Sent Events, and webhooks. Learn how to verify HMAC signatures, enforce idempotency, and process webhook spikes with queues.",
    date: "Oct 29, 2026",
    readTime: "13 min",
    category: "API Architecture",
    tags: ["webhooks", "polling", "event driven", "hmac"],
    author: "FreeAPI Hub Team",
    content: [
      {
        type: "paragraph",
        content:
          "When your application needs to react to external events — a completed payment, a new GitHub release, or a finished media-processing job — you face a classic architectural choice: keep asking the API if anything changed (polling), or let the API call your server when something happens (webhooks).",
      },
      {
        type: "heading",
        content: "1. When Polling Makes Sense vs. When Webhooks Win",
      },
      {
        type: "list",
        items: [
          "Short polling works well for low-frequency checks (every 5-15 minutes), behind-the-firewall scripts, or APIs that do not offer webhooks",
          "Webhooks eliminate wasted requests and deliver sub-second notifications, making them ideal for payments, CI/CD, and async jobs",
          "Hybrid approach (best for mission-critical systems): use webhooks for instant delivery plus a periodic reconciliation poll to catch any missed events",
        ],
      },
      {
        type: "heading",
        content: "2. Always Verify Webhook HMAC Signatures",
      },
      {
        type: "paragraph",
        content:
          "A webhook endpoint is a public URL on the internet. Anyone who discovers it can POST forged JSON payloads claiming an invoice was paid. Always verify the provider's HMAC-SHA256 signature against the raw request body using a constant-time comparison function to prevent timing attacks.",
      },
      {
        type: "code",
        language: "javascript",
        content: `import crypto from "node:crypto";

export function verifyWebhookSignature(rawBody, signatureHeader, secret) {
  if (!signatureHeader) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(rawBody, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(\`sha256=\${expected}\`, "utf8");
  const receivedBuf = Buffer.from(signatureHeader, "utf8");

  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}`,
      },
      {
        type: "heading",
        content: "3. Respond Fast and Design for Duplicate Delivery",
      },
      {
        type: "paragraph",
        content:
          "Most webhook providers enforce a strict 3 to 10 second timeout. If your handler runs slow database migrations or calls another API before returning HTTP 200, the provider assumes delivery failed and retries — often sending the exact same event five times. Instead, validate the signature, enqueue the event payload to a background worker or queue, return 200 immediately, and deduplicate by storing each unique event_id in your database.",
      },
    ],
  },
  {
    slug: "testing-mocking-third-party-apis-guide",
    title: "Testing and Mocking Third-Party APIs: Reliable Tests Without Burning Quotas",
    description:
      "Stop flaky CI runs caused by external API rate limits and downtime. Learn how to mock HTTP responses with MSW and Python responses, simulate 429/503 faults, and validate contracts.",
    date: "Oct 22, 2026",
    readTime: "11 min",
    category: "Software Development",
    tags: ["api testing", "mocking", "msw", "ci cd"],
    author: "FreeAPI Hub Team",
    content: [
      {
        type: "paragraph",
        content:
          "Calling live third-party APIs inside your unit test suite is a recipe for pain: tests fail whenever an external host has a hiccup, CI runners share IPs that quickly trigger 429 rate limits, and edge cases like HTTP 503 or malformed JSON are nearly impossible to trigger on demand.",
      },
      {
        type: "heading",
        content: "1. Intercept Network Calls at the HTTP Boundary",
      },
      {
        type: "paragraph",
        content:
          "Rather than mocking internal helper functions (which hides bugs in URL construction, header formatting, and JSON parsing), intercept requests at the HTTP layer. In JavaScript and TypeScript, Mock Service Worker (MSW) intercepts real fetch() calls cleanly in both Node.js and browsers. In Python, the responses library does the same for requests.",
      },
      {
        type: "code",
        language: "python",
        content: `import pytest
import responses
import requests


@responses.activate
def test_handles_rate_limit_gracefully():
    responses.add(
        responses.GET,
        "https://api.frankfurter.app/latest",
        json={"message": "Too many requests"},
        status=429,
        headers={"Retry-After": "60"},
    )

    resp = requests.get("https://api.frankfurter.app/latest", timeout=5)
    assert resp.status_code == 429
    assert resp.headers["Retry-After"] == "60"`,
      },
      {
        type: "heading",
        content: "2. Test the Failure Paths You Actually Hit in Production",
      },
      {
        type: "list",
        items: [
          "HTTP 429 with and without a Retry-After header",
          "HTTP 502/503 returning an HTML proxy error page instead of JSON",
          "Network timeout exceeding your AbortController or requests timeout threshold",
          "Missing optional JSON properties or empty arrays returned by the upstream API",
        ],
      },
      {
        type: "heading",
        content: "3. Pair Unit Mocks with Scheduled Live Contract Checks",
      },
      {
        type: "paragraph",
        content:
          "The one weakness of mocks is drift: if a public API renames a JSON field, mocked unit tests still pass. Solve this by keeping your PR CI suite 100% mocked and fast, while running a separate daily scheduled smoke test against the live API endpoints to verify schema compatibility and alert you early when an upstream response shape changes.",
      },
    ],
  },
];
