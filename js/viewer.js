export class Viewer {
  show(data) {
    const panel = document.getElementById("detailsPanel");

    document.getElementById("detailsContent").innerHTML = `
      <img src="${data.thumbnail}" class="w-100">

      <h2>${data.title}</h2>
      <p><strong>Genre:</strong> ${data.genre}</p>
      <p><strong>Platform:</strong> ${data.platform}</p>
      <p><strong>Status:</strong> ${data.status}</p>
      <p>${data.description}</p>

      <a href="${data.game_url}" target="_blank" style="color:#6d5dfc;">
        ➤ Play Now
      </a>
    `;

    panel.classList.add("show");
  }

  hide() {
    document.getElementById("detailsPanel").classList.remove("show");
  }
}
