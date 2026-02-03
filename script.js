const colorModes = [
  "monochrome",
  "monochrome-dark",
  "monochrome-light",
  "analogic",
  "complement",
  "analogic-complement",
  "triad",
  "quad",
];

const seedColor = document.getElementById("header__seed-color");
const schemePicker = document.getElementById("header__palette-scheme");
const schemeGeneratorBtn = document.getElementById("header__scheme-btn");
const copiedMessage = document.getElementById("clipboard-message");
const mainColorsContainer = document.getElementById("main__colors-container");

let seedColorValue = "F55A5A";
let selectedScheme = "monochrome";

document.addEventListener("DOMContentLoaded", () => {
  schemePicker.innerHTML = colorModes
    .map((mode) => {
      const toUpperCase = mode.charAt(0).toUpperCase() + mode.slice(1);
      return `
      <option value="${mode}">${toUpperCase}</option>
    `;
    })
    .join("");
});

seedColor.addEventListener("input", () => {
  seedColorValue = seedColor.value.slice(1);
});

schemePicker.addEventListener("change", (e) => {
  selectedScheme = e.target.value;
});

schemeGeneratorBtn.addEventListener("click", () => {
  fetch(
    `https://www.thecolorapi.com/scheme?hex=${seedColorValue}&mode=${selectedScheme}&count=6`,
  )
    .then((response) => response.json())
    .then((data) => {
      const colors = data.colors
        .map((color) => {
          return `
          <div class="main__generated-color">
            <div class="main__color-value" style="--swatch: ${color.hex.value}"></div>
            <p class="main__color-code" data-color=${color.hex.value}>${color.hex.value}</p> 
          </div>
          `;
        })
        .join("");

      mainColorsContainer.innerHTML = colors;
    });
});

document
  .getElementById("main__colors-container")
  .addEventListener("click", (e) => {
    if (e.target.dataset.color) {
      navigator.clipboard.writeText(e.target.dataset.color);

      copiedMessage.classList.add("display-message");

      setTimeout(() => {
        copiedMessage.classList.add("fade-out");
      }, 1000);

      setTimeout(() => {
        copiedMessage.classList.remove("display-message", "fade-out");
      }, 2000);
    }
  });
