export class GameAPI {
  constructor() {
    this.key = "761b8a3226msh868f0d927cb6ea4p117ef0jsn46d63d281712";
    this.host = "free-to-play-games-database.p.rapidapi.com";
  }

  async fetchGames(category) {
    const res = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`,
      {
        headers: {
          "X-RapidAPI-Key": this.key,
          "X-RapidAPI-Host": this.host,
        },
      }
    );
    return res.json();
  }

  async fetchDetails(id) {
    const res = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,
      {
        headers: {
          "X-RapidAPI-Key": this.key,
          "X-RapidAPI-Host": this.host,
        },
      }
    );
    return res.json();
  }
}
