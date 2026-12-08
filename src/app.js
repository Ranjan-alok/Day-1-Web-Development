import { fetchCharacters } from "@/services/api.js";
import { validateSearchInput } from "@/utils/validation.js";
import { showToast } from "@/ui/toast.js";
import { showLoading, hideLoading } from "@/ui/loading.js";
import { config } from "@/config/config.js";
import "@/style.css";

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const cardContainer = document.getElementById("cardContainer");
const resultCount = document.getElementById("resultCount");

document.title = config.appName;

let requestId = 0;

function createCharacterCard(character) {
  const card = document.createElement("article");
  card.className = "card";

  const image = document.createElement("img");
  image.src = character.image;
  image.alt = `${character.name}`;
  image.loading = "lazy";
  image.referrerPolicy = "no-referrer";
  image.addEventListener("error", () => {
    image.hidden = true;
  }, { once: true });

  const title = document.createElement("h3");
  title.textContent = character.name;

  const species = document.createElement("p");
  species.textContent = `Species: ${character.species}`;

  const status = document.createElement("p");
  status.textContent = `Status: ${character.status}`;

  const location = document.createElement("p");
  location.textContent = `Location: ${character.location.name}`;

  card.append(image, title, species, status, location);
  return card;
}

function displayCharacters(characters) {
  cardContainer.replaceChildren();
  resultCount.textContent = `${characters.length} result${characters.length === 1 ? "" : "s"}`;

  if (characters.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No matching records found. Try another search.";
    cardContainer.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  characters.forEach((character) => fragment.appendChild(createCharacterCard(character)));
  cardContainer.appendChild(fragment);
  showToast(`${characters.length} records loaded successfully!`, "success");
}

async function loadCharacters(search = "") {
  const currentRequest = ++requestId;
  searchBtn.disabled = true;
  resetBtn.disabled = true;
  showLoading();
  cardContainer.replaceChildren();
  resultCount.textContent = "";

  try {
    const characters = await fetchCharacters(search);
    if (currentRequest !== requestId) return;
    displayCharacters(characters);
  } catch (error) {
    if (currentRequest !== requestId) return;
    cardContainer.replaceChildren();
    resultCount.textContent = "";
    showToast(error instanceof Error ? error.message : "Unable to fetch data.", "error");
    console.error("Unable to load collection:", error);
  } finally {
    if (currentRequest === requestId) {
      hideLoading();
      searchBtn.disabled = false;
      resetBtn.disabled = false;
    }
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const validation = validateSearchInput(searchInput.value);

  // Empty search is allowed as the browse-all action only when the user presses Reset.
  if (!validation.valid) {
    showToast(validation.message, "error");
    searchInput.focus();
    return;
  }

  loadCharacters(validation.value);
});

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  loadCharacters();
});

loadCharacters();