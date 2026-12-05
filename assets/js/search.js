const search = document.querySelector(".search");
const query = search.querySelector("input");
const status = search.querySelector('[role="status"]');
const results = search.querySelector("ul");

const normalize = (text) => text.normalize("NFKC").toLowerCase();

async function loadIndex() {
  status.textContent = "Loading search…";
  try {
    const response = await fetch(search.dataset.index);
    if (!response.ok) throw new Error(response.statusText);
    const entries = (await response.json()).map(({ title, text, url }) => ({
      title,
      url,
      normalizedTitle: normalize(title),
      haystack: normalize(title + " " + text),
    }));
    status.textContent = "";
    query.disabled = false;
    query.addEventListener("input", () => showResults(entries, query.value));
  } catch {
    status.textContent = "Search could not load. Reload the page to try again.";
  }
}

function showResults(entries, value) {
  const phrase = normalize(value.trim());
  results.replaceChildren();
  if (!phrase) {
    status.textContent = "";
    return;
  }

  const terms = phrase.split(/\s+/);
  const matches = entries.filter(({ haystack }) => terms.every((term) => haystack.includes(term)));
  matches.sort((a, b) => Number(b.normalizedTitle.includes(phrase)) - Number(a.normalizedTitle.includes(phrase)));
  status.textContent = matches.length === 1 ? "1 result" : `${matches.length} results`;
  for (const { title, url } of matches) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = url;
    link.textContent = title;
    item.append(link);
    results.append(item);
  }
}

loadIndex();
