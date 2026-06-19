const cart = document.querySelector(".cart");
const form = document.querySelector("form");
const search = document.getElementById("search");

let allCharacters = [];

form.addEventListener("submit", handleSubmit);

fetchCharacters();

function handleSubmit(event) {
  event.preventDefault();
  filterCharacters();
}

async function fetchCharacters() {
  try {
    const response = await fetch("https://rickandmortyapi.com/api/character");
    const data = await response.json();

    allCharacters = data.results;
    displayCharacters(allCharacters);
  } catch (error) {
    console.error(error);
  }
}

function createCharacterCard(character) {
  const card = document.createElement("div");
  card.classList.add("cart1");

  const content = document.createElement("div");
  content.classList.add("cart2");

  const image = document.createElement("img");
  image.src = character.image;
  image.alt = character.name;

  const title = document.createElement("h2");
  title.textContent = character.name;

  content.appendChild(image);
  content.appendChild(title);

  card.appendChild(content);

  return card;
}

function displayCharacters(characters) {
  cart.replaceChildren();

  characters.forEach((character) => {
    const card = createCharacterCard(character);
    cart.appendChild(card);
  });
}

function filterCharacters() {
  const keyword = search.value.toLowerCase().trim();

  const filteredCharacters = allCharacters.filter((character) => {
    return character.name.toLowerCase().includes(keyword);
  });

  displayCharacters(filteredCharacters);
}