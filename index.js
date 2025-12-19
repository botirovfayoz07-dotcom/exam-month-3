const countries = document.getElementById("countries");
const searchInput = document.getElementById("searchInput");
const regionSelect = document.getElementById("regionSelect");
const themeToggle = document.getElementById("themeToggle");

let allCountries = [];

async function fetchCountries() {
  const res = await fetch("https://restcountries.com/v3.1/region/europe");
  const data = await res.json();
  allCountries = data;
  renderCountries(allCountries);
}

function renderCountries(list) {
  countries.innerHTML = "";

  list.forEach(country => {
    countries.innerHTML += `
      <div class="card">
        <img src="${country.flags.svg}">
        <div class="card-content">
          <h4>${country.name.common}</h4>
          <p><b>Population:</b> ${country.population.toLocaleString()}</p>
          <p><b>Region:</b> ${country.region}</p>
          <p><b>Capital:</b> ${country.capital ? country.capital[0] : "N/A"}</p>
        </div>
      </div>
    `;
  });
}
// selectni ishga tushurish uchun
async function getCountriesByRegion(region) {
  try {
    let req = await fetch(`https://restcountries.com/v3.1/region/${region}`);
    let res = await req.json();
    countryRegions = res;
    renderCountries(countryRegions);
  } catch (err) {
    console.log(err);
  }
}

getCountriesByRegion("europe");

regionSelect.addEventListener("change", (e) => {
  let region = e.target.value;
  getCountriesByRegion(region);
});

function filterCountries() {
  const search = searchInput.value.toLowerCase();
  const region = regionSelect.value;

  const filtered = countryRegions.filter(country => {
    const name = country.name.common.toLowerCase();
    const matchesSearch = name.includes(search);
    const matchesRegion = country.region === region;
    return matchesSearch && matchesRegion;
  });

  renderCountries(filtered);
}

searchInput.addEventListener("input", filterCountries);
regionSelect.addEventListener("change", filterCountries);

function loadTheme() {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "Light Mode";
  }
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? " Light Mode" : " Dark Mode";
});

loadTheme();
fetchCountries();
