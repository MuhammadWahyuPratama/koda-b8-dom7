const cart = document.querySelector(".cart");
const search = document.querySelector("#search");
const form = document.querySelector("form");

let allCharacters = [];


form.addEventListener("submit", (e) => {
  e.preventDefault();
});


fetch("https://rickandmortyapi.com/api/character")
  .then((res) => res.json())
  .then((data) => {
    allCharacters = data.results;

    renderData(allCharacters);
  })
  .catch((error) => {
    console.log("Error:", error);
  });


function renderData(data) {
  cart.innerHTML = "";

  data.forEach((character) => {
    cart.innerHTML += `
      <div class="cart1">
        <div class="cart2">
          <img src="${character.image}" alt="${character.name}">
          <h2>${character.name}</h2>
        </div>
      </div>
    `;
  });
}


search.addEventListener("input", () => {
  const keyword = search.value.toLowerCase();

  const filteredCharacters = allCharacters.filter((character) =>
    character.name.toLowerCase().includes(keyword)
  );

  renderData(filteredCharacters);
});