const activities = [
  {
    type: "meal",
    title: "Friday soup table",
    host: "Mara",
    place: "East Market",
    time: "Friday evening",
    summary: "Two open seats for a simple shared meal before a quiet walk home.",
    offer: "Offers lentil soup",
    seeking: "Welcomes bread or fruit"
  },
  {
    type: "study",
    title: "Porch study circle",
    host: "Jonah",
    place: "Maple Park",
    time: "Saturday morning",
    summary: "A gentle text discussion with room for newcomers and honest questions.",
    offer: "Offers notes and coffee",
    seeking: "Hopes for two readers"
  },
  {
    type: "walk",
    title: "River path pause",
    host: "Talia",
    place: "Canal Bridge",
    time: "Saturday afternoon",
    summary: "Slow walk, no agenda, benches nearby for anyone who wants to sit.",
    offer: "Offers a route",
    seeking: "Hopes for company"
  },
  {
    type: "service",
    title: "Neighbor pantry hour",
    host: "Isaac",
    place: "South Hall",
    time: "Saturday afternoon",
    summary: "Pack shelf-stable bags, then share tea with the volunteer team.",
    offer: "Offers supplies",
    seeking: "Needs helping hands"
  },
  {
    type: "music",
    title: "Living room harmonies",
    host: "Leah",
    place: "Old Town",
    time: "Saturday evening",
    summary: "Acoustic songs, low pressure, bring a voice or just listen.",
    offer: "Offers guitar",
    seeking: "Hopes for singers"
  },
  {
    type: "meal",
    title: "Potluck midpoint",
    host: "Ari",
    place: "Cedar Commons",
    time: "Friday evening",
    summary: "A half-way gathering for two neighborhoods with vegetarian options.",
    offer: "Offers a table",
    seeking: "Welcomes side dishes"
  }
];

const midpointPlaces = [
  "Cedar Commons",
  "Bridgeview Garden",
  "Maple Park Pavilion",
  "South Hall Courtyard",
  "Canal Bridge benches"
];

const activityGrid = document.querySelector("#activityGrid");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const midpointForm = document.querySelector("#midpointForm");
const midpointResult = document.querySelector("#midpointResult");
const postForm = document.querySelector("#postForm");
const formNote = document.querySelector("#formNote");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function renderActivities(filter = "all") {
  const visibleActivities = filter === "all"
    ? activities
    : activities.filter((activity) => activity.type === filter);

  activityGrid.innerHTML = visibleActivities.map((activity) => `
    <article class="activity-card">
      <div class="card-top">
        <span class="tag">${activity.type}</span>
        <span>${activity.time}</span>
      </div>
      <div>
        <h3>${escapeHtml(activity.title)}</h3>
        <p>${escapeHtml(activity.summary)}</p>
      </div>
      <p><strong>${escapeHtml(activity.host)}</strong> near ${escapeHtml(activity.place)}</p>
      <div class="swap-line">${escapeHtml(activity.offer)} • ${escapeHtml(activity.seeking)}</div>
    </article>
  `).join("");
}

function suggestMidpoint(firstArea, secondArea, activity) {
  const seed = `${firstArea}${secondArea}${activity}`.length;
  const place = midpointPlaces[seed % midpointPlaces.length];
  const first = firstArea.trim() || "your area";
  const second = secondArea.trim() || "their area";

  midpointResult.innerHTML = `
    <strong>${escapeHtml(place)}</strong> sits well between ${escapeHtml(first)} and ${escapeHtml(second)}.
    Suggested exchange: ${escapeHtml(activity.toLowerCase())} with a 50/50 travel split and a quiet backup spot nearby.
  `;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderActivities(button.dataset.filter);
  });
});

midpointForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(midpointForm);
  suggestMidpoint(data.get("firstArea"), data.get("secondArea"), data.get("activity"));
});

postForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(postForm);
  const offer = data.get("offer").trim();
  const seeking = data.get("seeking").trim();
  const window = data.get("window");

  activities.unshift({
    type: "meal",
    title: "New community invite",
    host: "You",
    place: "Flexible midpoint",
    time: window,
    summary: "A fresh exchange from the ConnectHub board.",
    offer: `Offers ${offer}`,
    seeking: `Hopes for ${seeking}`
  });

  renderActivities(document.querySelector(".chip.active").dataset.filter);
  formNote.textContent = "Invite added to the exchange board.";
  postForm.reset();
});

renderActivities();
suggestMidpoint("Northside", "Riverside", "Shared meal");
