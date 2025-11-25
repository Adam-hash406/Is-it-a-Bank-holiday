const BANK_HOLIDAYS_URL = "https://www.gov.uk/bank-holidays.json"; // Public JSON API

const nationSelect = document.getElementById("nation");
const searchInput = document.getElementById("search");
const fetchBtn = document.getElementById("fetchBtn");
const resultsEl = document.getElementById("results");
const detailsEl = document.getElementById("details");

// Utility: format date
function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return iso;
  }
}

// Render holidays list
function renderHolidays(holidays) {
  resultsEl.innerHTML = "";
  const title = document.createElement("h2");
  title.textContent = "Results";
  resultsEl.appendChild(title);

  const list = document.createElement("div");
  list.className = "results-list";

  holidays.forEach((h, idx) => {
    const card = document.createElement("div");
    card.className = "card";

    const left = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = h.title;
    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = `${formatDate(h.date)} • ${h.notes ? h.notes : "No notes"}${h.bunting ? " • 🎉 Bunting" : ""}`;

    left.appendChild(name);
    left.appendChild(meta);

    const btn = document.createElement("button");
    btn.className = "view-btn";
    btn.textContent = "View details";
    btn.addEventListener("click", () => renderDetails(h));

    card.appendChild(left);
    card.appendChild(btn);
    list.appendChild(card);
  });

  resultsEl.appendChild(list);
}

// Render details panel
function renderDetails(h) {
  detailsEl.innerHTML = "";
  const title = document.createElement("h2");
  title.textContent = "Holiday details";
  detailsEl.appendChild(title);

  const rows = [
    { label: "Title", value: h.title },
    { label: "Date", value: formatDate(h.date) },
    { label: "Nation", value: h.nation_pretty || h.nation || "Selected nation" },
    { label: "Notes", value: h.notes || "None" },
    { label: "Bunting", value: h.bunting ? "Yes" : "No" },
    { label: "Source URL", value: BANK_HOLIDAYS_URL }
  ];

  rows.forEach(r => {
    const row = document.createElement("div");
    row.className = "row";
    const l = document.createElement("div");
    l.className = "label";
    l.textContent = r.label;
    const v = document.createElement("div");
    v.textContent = r.value;
    row.appendChild(l);
    row.appendChild(v);
    detailsEl.appendChild(row);
  });
}

// Fetch holidays from GOV.UK API and filter
async function fetchHolidays() {
  resultsEl.innerHTML = "Loading...";
  detailsEl.innerHTML = "";

  try {
    const res = await fetch(BANK_HOLIDAYS_URL);
    const data = await res.json();

    const key = nationSelect.value; // "england-and-wales" | "scotland" | "northern-ireland"
    const division = data[key];
    if (!division) {
      resultsEl.innerHTML = "Nation not found in API response.";
      return;
    }

    // Attach nation field for display
    const nationPrettyMap = {
      "england-and-wales": "England and Wales",
      "scotland": "Scotland",
      "northern-ireland": "Northern Ireland"
    };

    let events = (division.events || []).map(e => ({
      ...e,
      nation: key,
      nation_pretty: nationPrettyMap[key]
    }));

    // Text search filter
    const q = searchInput.value.trim().toLowerCase();
    if (q) {
      events = events.filter(e =>
        (e.title || "").toLowerCase().includes(q) ||
        (e.notes || "").toLowerCase().includes(q)
      );
    }

    // Sort by date ascending
    events.sort((a, b) => new Date(a.date) - new Date(b.date));

    if (events.length === 0) {
      resultsEl.innerHTML = "No holidays match your search.";
      return;
    }

    renderHolidays(events);
  } catch (err) {
    console.error(err);
    resultsEl.innerHTML = "Error fetching data from GOV.UK.";
  }
}

// Multiple requests: click triggers, nation change, and search typing with debounce
fetchBtn.addEventListener("click", fetchHolidays);
nationSelect.addEventListener("change", fetchHolidays);

// Optional: live search debounce
let searchTimer;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(fetchHolidays, 400);
});

// Initial load
fetchHolidays();
