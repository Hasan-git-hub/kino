// const API_KEY = "c65fcde9";
const cardsEl = document.querySelector(".cards");
const searchEl = document.querySelector(".search");

let debounceTimer;

async function fetchMovies(query) {
  try {
    showLoading();

    const { data } = await axios.get(
      `https://www.omdbapi.com/?apikey=c65fcde9&s=${query}`
    );

    if (data.Response === "False") {
      renderError(data.Error);
      return;
    }

    renderMovies(data.Search);
  } catch (error) {
    renderError("Something went wrong");
  }
}

function renderMovies(movies) {
  cardsEl.innerHTML = "";

  movies.forEach(({ Title, Year, Poster, imdbID }) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="img-wrapper">
        <img src="${Poster !== "N/A" ? Poster : ""}" alt="${Title}">
      </div>
      <div class="card-body">
        <h3>${Title}</h3>
        <span>${Year}</span>
        <small>${imdbID}</small>
      </div>
    `;

    cardsEl.appendChild(card);
  });
}

function renderError(message) {
  cardsEl.innerHTML = `<p class="error">${message}</p>`;
}

function showLoading() {
  cardsEl.innerHTML = `<p class="loading">Loading...</p>`;
}

searchEl.addEventListener("input", (e) => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    const value = e.target.value.trim();
    if (value) fetchMovies(value);
  }, 500);
});

fetchMovies("shrek");
