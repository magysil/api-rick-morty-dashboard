// DOM Elements Reference
const container = document.getElementById("characters");
const loader = document.getElementById("loader");
const noResults = document.getElementById("no-results");
const searchInput = document.getElementById("search");
const btnLoadMore = document.getElementById("btn-load-more");
const btnRandom = document.getElementById("btn-random");
const scanResultsCount = document.getElementById("scan-results-count");
const characterDetailsModal = new bootstrap.Modal(document.getElementById("characterDetailsModal"));
const modalBody = document.getElementById("modalBody");

// State variables
let currentPage = 1;
let currentCharacters = [];
let nameFilter = "";
let speciesFilter = "";
let genderFilter = "";
let statusFilter = "";
let debounceTimer;

// Translations helper
function translateStatus(status) {
  const map = {
    "alive": "Vivo",
    "dead": "Muerto",
    "unknown": "Desconocido"
  };
  return map[status.toLowerCase()] || status;
}

function translateGender(gender) {
  const map = {
    "female": "Femenino",
    "male": "Masculino",
    "genderless": "Sin género",
    "unknown": "Desconocido"
  };
  return map[gender.toLowerCase()] || gender;
}

// Construct API request URL based on filters
function buildApiUrl(page = 1) {
  let url = `https://rickandmortyapi.com/api/character/?page=${page}`;
  if (nameFilter) url += `&name=${encodeURIComponent(nameFilter)}`;
  if (statusFilter) url += `&status=${encodeURIComponent(statusFilter)}`;
  if (speciesFilter) url += `&species=${encodeURIComponent(speciesFilter)}`;
  if (genderFilter) url += `&gender=${encodeURIComponent(genderFilter)}`;
  return url;
}

// Async search & fetch function
async function fetchCharacters(page = 1, append = false) {
  loader.classList.remove("d-none");
  noResults.classList.add("d-none");
  if (!append) {
    container.innerHTML = "";
    btnLoadMore.classList.add("d-none");
  }

  const url = buildApiUrl(page);

  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      // If API returns 404, it means no characters match the search criteria
      if (response.status === 404) {
        handleNoResults();
        return;
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    loader.classList.add("d-none");

    if (data.results && data.results.length > 0) {
      if (append) {
        currentCharacters = [...currentCharacters, ...data.results];
      } else {
        currentCharacters = data.results;
      }
      
      renderCharacters(data.results, append);
      scanResultsCount.textContent = `Registros detectados: ${data.info.count} especímenes en el cuadrante`;
      
      // Control display of load more button
      if (data.info.next) {
        btnLoadMore.classList.remove("d-none");
      } else {
        btnLoadMore.classList.add("d-none");
      }
    } else {
      handleNoResults();
    }
  } catch (error) {
    console.error("Error fetching Rick & Morty characters:", error);
    loader.classList.add("d-none");
    handleNoResults();
  }
}

// Render characters list to grid
function renderCharacters(list, append = false) {
  if (!append) {
    container.innerHTML = "";
  }

  list.forEach(char => {
    const col = document.createElement("div");
    col.className = "col";

    const statusClass = char.status.toLowerCase();
    const translatedStatusVal = translateStatus(char.status);
    const translatedGenderVal = translateGender(char.gender);

    col.innerHTML = `
      <div class="card h-100 character-card shadow" data-id="${char.id}" style="cursor: pointer;">
        <div class="position-relative">
          <img src="${char.image}" class="card-img-top" alt="${char.name}" loading="lazy">
          <span class="position-absolute top-0 end-0 m-3 badge badge-status ${statusClass}">${translatedStatusVal}</span>
        </div>
        <div class="card-body d-flex flex-column justify-content-between p-3">
          <div>
            <h5 class="card-title-sci mb-1">${char.name}</h5>
            <p class="text-muted small mb-2"><i class="fa-solid fa-fingerprint me-1 text-success"></i> ID #${char.id}</p>
            <div class="d-flex flex-wrap gap-1 mb-2">
              <span class="badge bg-dark border border-secondary text-light small">${char.species}</span>
              <span class="badge bg-dark border border-secondary text-info small">${translatedGenderVal}</span>
            </div>
          </div>
          <div class="pt-2 border-top border-secondary-subtle">
            <span class="text-muted small d-block">Ubicación detectada:</span>
            <span class="text-light small fw-medium">${char.location.name}</span>
          </div>
        </div>
      </div>
    `;

    // Attach scan modal action on click
    col.querySelector(".character-card").addEventListener("click", () => {
      openScannerDetails(char.id);
    });

    container.appendChild(col);
  });
}

// Handle empty results screen
function handleNoResults() {
  scanResultsCount.textContent = "Registros detectados: 0 especímenes";
  btnLoadMore.classList.add("d-none");
  if (container.children.length === 0) {
    noResults.classList.remove("d-none");
  }
}

// Fetch single character details and launch scanning modal
async function openScannerDetails(id) {
  modalBody.innerHTML = `
    <div class="text-center py-5">
      <div class="spinner-border text-success" role="status"></div>
      <p class="text-success mt-2">REALIZANDO ANÁLISIS DE ADN MULTIVERSAL...</p>
    </div>
  `;
  characterDetailsModal.show();

  try {
    const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
    if (!res.ok) throw new Error("Character details not found");
    const char = await res.json();
    
    const statusClass = char.status.toLowerCase();
    const statusVal = translateStatus(char.status);
    const genderVal = translateGender(char.gender);
    const typeVal = char.type ? char.type : "Ninguno registrado";

    modalBody.innerHTML = `
      <div class="row g-4 align-items-center">
        <!-- Character Avatar column -->
        <div class="col-lg-5 text-center">
          <div class="position-relative d-inline-block">
            <img src="${char.image}" class="img-fluid rounded border border-success" alt="${char.name}" style="box-shadow: 0 0 20px rgba(57, 255, 20, 0.4); max-height: 300px;">
            <div class="position-absolute bottom-0 start-50 translate-middle-x mb-2">
              <span class="badge badge-status ${statusClass} px-3 py-2 fs-6 shadow-lg">${statusVal}</span>
            </div>
          </div>
        </div>
        <!-- Character telemetry details -->
        <div class="col-lg-7 text-start">
          <h2 class="text-success mb-3 heading-multiverse" style="font-size: 1.8rem;">${char.name}</h2>
          <div class="p-3 rounded-3" style="background-color: rgba(22, 27, 34, 0.7); border: 1px solid #1f2835;">
            <table class="table table-borderless table-dark m-0 bg-transparent text-light">
              <tbody>
                <tr>
                  <td class="text-muted ps-0 py-1 small fw-semibold" style="width: 40%;">ID DEL SUJETO:</td>
                  <td class="py-1 text-success fw-bold">#${char.id}</td>
                </tr>
                <tr>
                  <td class="text-muted ps-0 py-1 small fw-semibold">ESPECIE:</td>
                  <td class="py-1">${char.species}</td>
                </tr>
                <tr>
                  <td class="text-muted ps-0 py-1 small fw-semibold">GÉNERO:</td>
                  <td class="py-1">${genderVal}</td>
                </tr>
                <tr>
                  <td class="text-muted ps-0 py-1 small fw-semibold">SUB-TIPO:</td>
                  <td class="py-1 text-info italic">${typeVal}</td>
                </tr>
                <tr>
                  <td class="text-muted ps-0 py-1 small fw-semibold">ORIGEN:</td>
                  <td class="py-1">${char.origin.name}</td>
                </tr>
                <tr>
                  <td class="text-muted ps-0 py-1 small fw-semibold">ÚLTIMA UBICACIÓN:</td>
                  <td class="py-1 text-warning">${char.location.name}</td>
                </tr>
                <tr>
                  <td class="text-muted ps-0 py-1 small fw-semibold">APARICIÓN EN EPISODIOS:</td>
                  <td class="py-1"><span class="badge bg-success text-dark fw-bold">${char.episode.length} episodios</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div class="mt-4 p-2 bg-dark rounded border border-success text-center small text-success animate-pulse">
            <i class="fa-solid fa-satellite-dish me-2"></i> ESCANEO COMPLETADO: ADN TELETRANSPORTADO CON ÉXITO
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    console.error("Error fetching detailed spec:", error);
    modalBody.innerHTML = `
      <div class="text-center py-4">
        <i class="fa-solid fa-circle-exclamation text-danger display-4 mb-2"></i>
        <p class="text-danger">FALLO EN EL SENSOR INTERDIMENSIONAL. Telemetría ilegible.</p>
      </div>
    `;
  }
}

// Reset filters and fetch first page
function resetAndFetch() {
  currentPage = 1;
  fetchCharacters(1, false);
}

// Teleport / Viaje Aleatorio interdimensional
async function teleportRandom() {
  // Add body flash effect
  document.body.classList.add("flash-effect");
  
  // Audio indicator would be nice, but simple flash styling does the sci-fi trick
  setTimeout(() => {
    document.body.classList.remove("flash-effect");
  }, 500);

  // Generates a random character ID between 1 and 826
  const randomId = Math.floor(Math.random() * 826) + 1;
  openScannerDetails(randomId);
}

// Event Listeners initialization
function initEventListeners() {
  // Input search debounced
  searchInput.addEventListener("input", (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      nameFilter = e.target.value.trim();
      resetAndFetch();
    }, 450);
  });

  // Species filter select dropdown
  document.getElementById("filter-species").addEventListener("change", (e) => {
    speciesFilter = e.target.value;
    resetAndFetch();
  });

  // Gender filter select dropdown
  document.getElementById("filter-gender").addEventListener("change", (e) => {
    genderFilter = e.target.value;
    resetAndFetch();
  });

  // Status buttons filters
  const statusButtons = document.querySelectorAll(".btn-filter-status");
  statusButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      statusButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      statusFilter = btn.getAttribute("data-status");
      resetAndFetch();
    });
  });

  // Pagination Load More
  btnLoadMore.addEventListener("click", () => {
    currentPage++;
    fetchCharacters(currentPage, true);
  });

  // Random teleport button
  btnRandom.addEventListener("click", teleportRandom);
}

// Bootstrap application
document.addEventListener("DOMContentLoaded", () => {
  initEventListeners();
  fetchCharacters(1, false);
});