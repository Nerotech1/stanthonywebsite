import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

function formatDateForUrl(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const yearShort = String(date.getFullYear()).slice(2);
  return `${month}${day}${yearShort}`;
}

function formatDateISO(date: Date): string {
  return date.toISOString().split('T')[0];
}

async function fetchWithFallbacks(url: string): Promise<string | null> {
  const headers: Record<string, string> = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.5",
  };

  // Try direct fetch first
  try {
    const resp = await fetch(url, { headers, redirect: "follow" });
    if (resp.ok) {
      const text = await resp.text();
      // Check if it's a real page, not a Cloudflare challenge
      if (!text.includes("Checking connection") && text.includes("class=\"name\"")) {
        return text;
      }
    }
  } catch {
    // Fall through to archive
  }

  // Fallback to Wayback Machine
  try {
    const archiveUrl = `https://web.archive.org/web/2/${url}`;
    const resp = await fetch(archiveUrl, { headers, redirect: "follow" });
    if (resp.ok) {
      const text = await resp.text();
      if (text.includes("class=\"name\"")) {
        return text;
      }
    }
  } catch {
    // Fall through
  }

  // Try most recent archive
  try {
    const archiveUrl = `https://web.archive.org/web/${formatDateISO(new Date())}/${url}`;
    const resp = await fetch(archiveUrl, { headers, redirect: "follow" });
    if (resp.ok) {
      const text = await resp.text();
      if (text.includes("class=\"name\"")) {
        return text;
      }
    }
  } catch {
    // Fall through
  }

  return null;
}

interface Reading {
  type: string;
  reference: string;
  text: string;
}

function parseReadings(html: string): Reading[] {
  const readings: Reading[] = [];

  // Match sections: <h3 class="name">Title</h3> followed by content
  const sectionRegex = /<h3 class="name">(.*?)<\/h3>(.*?)(?=<h3 class="name">|<p>Lectionary|<div class="copyright|<\/article)/gs;
  const matches = [...html.matchAll(sectionRegex)];

  for (const match of matches) {
    const rawTitle = match[1].replace(/<[^>]+>/g, '').trim();
    const content = match[2];

    // Extract reference from the link
    let reference = '';
    const refMatch = content.match(/<a[^>]*>(.*?)<\/a>/);
    if (refMatch) {
      reference = refMatch[1].replace(/<[^>]+>/g, '').trim();
    }

    // Extract text content from paragraphs
    const paras = [...content.matchAll(/<p[^>]*>(.*?)<\/p>/gs)];
    let text = paras
      .map((p) => p[1].replace(/<[^>]+>/g, '').trim())
      .filter((t) => t.length > 0 && !t.startsWith("Lectionary"))
      .join('\n\n');

    if (!text) {
      // Try div verses
      const verses = [...content.matchAll(/<div[^>]*class="[^"]*verse[^"]*"[^>]*>(.*?)<\/div>/gs)];
      text = verses
        .map((v) => v[1].replace(/<[^>]+>/g, '').trim())
        .filter((t) => t.length > 0)
        .join('\n\n');
    }

    // Normalize the title to our type system
    let type = 'first';
    const lowerTitle = rawTitle.toLowerCase();
    if (lowerTitle.includes('reading 1') || lowerTitle.includes('first reading')) {
      type = 'first';
    } else if (lowerTitle.includes('psalm')) {
      type = 'psalm';
    } else if (lowerTitle.includes('reading 2') || lowerTitle.includes('second reading')) {
      type = 'second';
    } else if (lowerTitle.includes('alleluia') || lowerTitle.includes('verse before')) {
      type = 'alleluia';
    } else if (lowerTitle.includes('gospel')) {
      type = 'gospel';
    } else {
      continue;
    }

    if (reference || text) {
      readings.push({ type, reference, text });
    }
  }

  return readings;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const dateParam = url.searchParams.get('date');

    let date: Date;
    if (dateParam) {
      date = new Date(dateParam);
      if (isNaN(date.getTime())) {
        date = new Date();
      }
    } else {
      date = new Date();
    }

    const usccbUrl = `https://bible.usccb.org/bible/readings/${formatDateForUrl(date)}.cfm`;
    const html = await fetchWithFallbacks(usccbUrl);

    if (!html) {
      return new Response(
        JSON.stringify({ error: "Unable to fetch readings. Please try again later.", date: formatDateISO(date) }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const readings = parseReadings(html);

    if (readings.length === 0) {
      return new Response(
        JSON.stringify({ error: "No readings found for this date.", date: formatDateISO(date) }),
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Extract the day's title from the page
    let dayTitle = '';
    const titleMatch = html.match(/<h1[^>]*>(.*?)<\/h1>/);
    if (titleMatch) {
      dayTitle = titleMatch[1].replace(/<[^>]+>/g, '').trim();
    }

    return new Response(
      JSON.stringify({ date: formatDateISO(date), dayTitle, readings }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "An unexpected error occurred." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
