import { GameAPI } from "./api.js";
import { Gallery } from "./gallery.js";
import { Viewer } from "./viewer.js";

const api = new GameAPI();
const gallery = new Gallery();
const viewer = new Viewer();

const loader = document.getElementById("loader");
const menu = document.getElementById("categoryMenu");

menu.querySelectorAll("li").forEach((item) => {
  item.addEventListener("click", async () => {
    menu.querySelector(".active").classList.remove("active");
    item.classList.add("active");

    loader.classList.remove("hidden");

    const games = await api.fetchGames(item.dataset.type);
    gallery.render(games);

    loader.classList.add("hidden");

    enableCards();
  });
});

// initial load
(async () => {
  const games = await api.fetchGames("mmorpg");
  gallery.render(games);
  enableCards();
})();

function enableCards() {
  document.querySelectorAll(".game-card").forEach((card) => {
    card.addEventListener("click", async () => {
      loader.classList.remove("hidden");

      const data = await api.fetchDetails(card.dataset.id);
      viewer.show(data);

      loader.classList.add("hidden");
    });
  });

  document.getElementById("closePanel").onclick = () => viewer.hide();
}
