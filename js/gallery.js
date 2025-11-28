export class Gallery {
  render(list) {
    let html = "";

    list.forEach((game) => {
      html += `
        <div class="game-card" data-id="${game.id}">
          <img src="${game.thumbnail}" alt="">
          <h3>${game.title}</h3>
          <p>${game.short_description.substring(0, 50)}...</p>
        </div>
      `;
    });

    document.getElementById("gamesList").innerHTML = html;
  }
}
