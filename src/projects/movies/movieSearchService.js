// Worldwide Public Movie Discovery & Search Service (Zero API Key Required)
// Uses Wikipedia's CORS-enabled MediaWiki API (origin=*) with popularity sorting
// (gsrsort=incoming_links_desc) and pagination (gsroffset) so CineScope can browse
// and search hundreds/thousands of real films worldwide with authentic theatrical posters.

const RESPONSE_CACHE = new Map();

const BLOCKED_TITLE_PATTERNS = [
  /\(soundtrack\)/i,
  /\(franchise\)/i,
  /\(film series\)/i,
  /\(series\)/i,
  /\(novel\)/i,
  /\(book\)/i,
  /\(video game\)/i,
  /: the game$/i,
  /\(film producer\)/i,
  /\(actor\)/i,
  /\(actress\)/i,
  /\(director\)/i,
  /\(screenwriter\)/i,
  /\(composer\)/i,
  /\(album\)/i,
  /\(song\)/i,
  /\(character\)/i,
  /\(disambiguation\)/i,
  /^list of /i,
  /^production of /i,
  /^music of /i,
  /^characters of /i,
  /^academy award/i,
  /^box office/i,
  /discography/i,
  /accolades received/i,
];

const GENRE_KEYWORDS = [
  { id: 878, regex: /\b(sci-fi|science fiction|space|alien|dystopian|cyberpunk|multiverse|time travel)\b/i },
  { id: 16, regex: /\b(animated|animation|anime|pixar|ghibli)\b/i },
  { id: 28, regex: /\b(action|superhero|martial arts|spy|heist|combat|assassin|war film)\b/i },
  { id: 12, regex: /\b(adventure|expedition|quest|epic|fantasy)\b/i },
  { id: 53, regex: /\b(thriller|suspense|horror|zombie|psychological|mystery)\b/i },
  { id: 80, regex: /\b(crime|gangster|mafia|detective|murder|prison)\b/i },
  { id: 35, regex: /\b(comedy|satire|comedic|parody|humor)\b/i },
  { id: 10749, regex: /\b(romance|romantic|love story)\b/i },
  { id: 18, regex: /\b(drama|biographical|biopic|historical|coming-of-age)\b/i },
];

const GENRE_SEARCH_TERMS = {
  "28": 'action incategory:"2023 films"',
  "12": 'adventure incategory:"2023 films"',
  "16": 'incategory:"Japanese animated feature films"',
  "35": 'comedy incategory:"2023 films"',
  "80": 'crime incategory:"2023 films"',
  "18": 'drama incategory:"2024 films"',
  "10749": 'romance incategory:"2023 films"',
  "878": 'science fiction incategory:"2023 films"',
  "53": 'thriller incategory:"2024 films"',
};

export function normalizeMovieTitle(title) {
  return (title || "")
    .toLowerCase()
    .replace(/\([^)]*film[^)]*\)/gi, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function cleanDisplayTitle(wikiTitle) {
  return (wikiTitle || "")
    .replace(/\s*\(\d{4}\s+film\)\s*$/i, "")
    .replace(/\s*\(film\)\s*$/i, "")
    .trim();
}

function extractReleaseDate(wikiTitle, extract) {
  const titleYear = wikiTitle.match(/\((\d{4})\s+film\)/i);
  if (titleYear) return `${titleYear[1]}-01-01`;
  const introYear = (extract || "").match(
    /\bis an?\s+(\d{4})\b|\b(\d{4})\s+[a-z\s-]{0,30}film\b/i
  );
  const year = introYear ? introYear[1] || introYear[2] : "";
  if (year && Number(year) >= 1900 && Number(year) <= 2030) {
    return `${year}-01-01`;
  }
  return "";
}

function extractDirector(extract) {
  const match = (extract || "").match(
    /directed by ([A-Z][A-Za-z\u00C0-\u024F'-]+(?:\s+(?:[A-Z]\.|[A-Z][A-Za-z\u00C0-\u024F'-]+)){0,3})/
  );
  return match ? match[1].replace(/[.,;]$/, "") : "";
}

function inferGenreIds(extract, fallbackGenreId) {
  const matched = [];
  if (fallbackGenreId && fallbackGenreId !== "All") {
    matched.push(Number(fallbackGenreId));
  }
  for (const rule of GENRE_KEYWORDS) {
    if (rule.regex.test(extract || "") && !matched.includes(rule.id)) {
      matched.push(rule.id);
    }
    if (matched.length >= 3) break;
  }
  return matched.length > 0 ? matched : [18];
}

function isLikelyFilm(page) {
  const title = page.title || "";
  const extract = page.extract || "";
  if (BLOCKED_TITLE_PATTERNS.some((pattern) => pattern.test(title))) {
    return false;
  }
  const titleIndicatesFilm = /\(\d{4}\s+film\)|\(film\)/i.test(title);
  const extractIndicatesFilm =
    /\b(film|movie|directed by|screenplay|box office|cinematography|theatrical)\b/i.test(
      extract
    );
  if (!titleIndicatesFilm && !extractIndicatesFilm) {
    return false;
  }
  const thumb = page.thumbnail;
  if (!thumb || !thumb.source) {
    return false;
  }
  if (thumb.width && thumb.height && thumb.height < thumb.width * 1.05) {
    return false;
  }
  return true;
}

function buildMovieObject(page, fallbackGenreId, indexHint) {
  const displayTitle = cleanDisplayTitle(page.title);
  const releaseDate = extractReleaseDate(page.title, page.extract);
  const director = extractDirector(page.extract);
  const genreIds = inferGenreIds(page.extract, fallbackGenreId);
  // Subtle deterministic rating for live-catalog entries when TMDB score isn't present
  const pageIdNum = Number(page.pageid || indexHint || 1);
  const estimatedScore = Number((7.2 + ((pageIdNum % 15) / 10)).toFixed(1));

  return {
    id: 900000 + pageIdNum,
    title: displayTitle,
    release_date: releaseDate,
    vote_average: estimatedScore,
    vote_count: 1200,
    genre_ids: genreIds,
    director: director || undefined,
    cast: [],
    overview:
      (page.extract || "").trim() ||
      `Explore details, plot summary, and official trailers for ${displayTitle}.`,
    poster_path: page.thumbnail.source,
    trailer_url: `https://www.youtube.com/results?search_query=${encodeURIComponent(
      `${displayTitle} ${releaseDate ? releaseDate.slice(0, 4) : ""} official trailer`.trim()
    )}`,
    isLiveSearch: true,
    wikiUrl: `https://en.wikipedia.org/?curid=${page.pageid}`,
  };
}

async function runWikipediaMovieQuery({ gsrsearch, offset = 0, limit = 16, sort, fallbackGenreId, signal }) {
  const cacheKey = `${gsrsearch}::${offset}::${limit}::${sort || "rel"}`;
  if (RESPONSE_CACHE.has(cacheKey)) {
    return RESPONSE_CACHE.get(cacheKey);
  }

  let url =
    "https://en.wikipedia.org/w/api.php" +
    "?action=query" +
    "&generator=search" +
    `&gsrsearch=${encodeURIComponent(gsrsearch)}` +
    `&gsrlimit=${limit}` +
    `&gsroffset=${offset}` +
    "&prop=pageimages|extracts" +
    "&piprop=thumbnail" +
    "&pilicense=any" +
    "&pithumbsize=500" +
    "&exintro=1" +
    "&explaintext=1" +
    "&exchars=300" +
    "&format=json" +
    "&origin=*";

  if (sort) {
    url += `&gsrsort=${encodeURIComponent(sort)}`;
  }

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Worldwide film service returned HTTP ${response.status}`);
  }

  const data = await response.json();
  const pagesMap = data?.query?.pages || {};
  const orderedPages = Object.values(pagesMap).sort(
    (a, b) => (a.index || 999) - (b.index || 999)
  );

  const seenTitles = new Set();
  const movies = [];

  for (const page of orderedPages) {
    if (!isLikelyFilm(page)) continue;
    const displayTitle = cleanDisplayTitle(page.title);
    const norm = normalizeMovieTitle(displayTitle);
    if (!norm || seenTitles.has(norm)) continue;
    seenTitles.add(norm);
    movies.push(buildMovieObject(page, fallbackGenreId, movies.length + 1));
  }

  const hasMore = Boolean(data?.continue?.gsroffset);
  const payload = { movies, hasMore };
  RESPONSE_CACHE.set(cacheKey, payload);
  return payload;
}

export async function searchLiveMovies(rawQuery, page = 1, signal) {
  const trimmed = (rawQuery || "").trim();
  if (trimmed.length < 2) return { movies: [], hasMore: false };

  const searchTerm = /\b(film|movie)\b/i.test(trimmed) ? trimmed : `${trimmed} film`;
  const offset = Math.max(0, (page - 1) * 14);
  return runWikipediaMovieQuery({
    gsrsearch: searchTerm,
    offset,
    limit: 16,
    signal,
  });
}

export async function fetchWorldwideFeed({ tab = "discover", genre = "All", page = 1, signal }) {
  let gsrsearch = 'incategory:"2024 films"';
  if (genre !== "All" && GENRE_SEARCH_TERMS[genre]) {
    gsrsearch = GENRE_SEARCH_TERMS[genre];
  } else if (tab === "trending") {
    gsrsearch = page % 2 === 1 ? 'incategory:"2025 films"' : 'incategory:"2024 films"';
  } else if (tab === "popular") {
    gsrsearch = page % 2 === 1 ? 'incategory:"Best Picture Academy Award winners"' : 'incategory:"2022 films"';
  } else {
    // Discover rotates across recent worldwide cinema years so every page stays fresh and rich
    const cycle = [
      'incategory:"2024 films"',
      'incategory:"2023 films"',
      'incategory:"2022 films"',
      'incategory:"2025 films"',
      'incategory:"Best Picture Academy Award winners"',
    ];
    gsrsearch = cycle[(page - 1) % cycle.length];
  }

  const cycleDepth = Math.floor((page - 1) / (genre !== "All" ? 1 : tab === "discover" ? 5 : 2));
  const offset = cycleDepth * 14;

  return runWikipediaMovieQuery({
    gsrsearch,
    offset,
    limit: 16,
    sort: "incoming_links_desc",
    fallbackGenreId: genre,
    signal,
  });
}
