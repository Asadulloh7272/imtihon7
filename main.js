import movies from "./movies.js";
let searchInput = document.querySelector("#searchInput");
let select = document.querySelectorAll("select");
let button = document.querySelector("button");
let cards = document.querySelector("#cards");

function createMovieCard(data) {
  cards.innerHTML = "";
  data.map((item) => {
    let card = document.createElement("div");
    card.innerHTML = `
      <img src="./deadpull.png" alt="">
      <br/>
      <p class="cardP">${item.Title}</p> <br/>
      <div class="cardInfo">
        <p style="text-align: center;">${item.imdb_rating}</p>
        <p style="text-align: center;">${item.movie_year}</p>
        <p style="text-align: center;">${Math.floor(item.runtime / 60)} soat ${item.runtime % 60} daqiqa</p>
      </div> <br/>
      <p class="cardCategory" style="color: white; text-align: center;">${item.Categories}</p> <br/>
      <button class="cardButton">More info</button>
    `;
    cards.append(card);
  });
}

button.addEventListener("click", (event) => {
  event.preventDefault();
  console.log("clicked");
  console.log("Select qiymati:", select[0].value);

  const filter = movies.filter(
    (item) =>
      String(item.Title).toLowerCase().includes(searchInput.value.toLowerCase()) &&
      (select[0].value === "All" || String(item.movie_year) === select[0].value)
  );

  if (select[1].value === "popular") {
    filter.sort((a, b) => b.imdb_rating - a.imdb_rating);
  } else if (select[1].value === "unpopular") {
    filter.sort((a, b) => a.imdb_rating - b.imdb_rating);
  }

  console.log("Filtered:", filter);

  createMovieCard(filter);
});

createMovieCard(movies);
