const ROTATION_MS = 3000;
const TARGET_DATE = new Date("2027-03-04T09:27:00-03:00");
const units = ["days", "hours", "minutes", "seconds"].map((id) => document.querySelector(`#${id}`));

function updateCountdown() {
  const remaining = Math.max(0, TARGET_DATE.getTime() - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  const values = [
    Math.floor(totalSeconds / 86400),
    Math.floor((totalSeconds % 86400) / 3600),
    Math.floor((totalSeconds % 3600) / 60),
    totalSeconds % 60,
  ];

  units.forEach((unit, index) => {
    unit.textContent = String(values[index]).padStart(2, "0");
  });

}

updateCountdown();
window.setInterval(updateCountdown, 1000);

async function setBackground() {
  try {
    const response = await fetch("./images.json");
    if (!response.ok) {
      throw new Error(`Image manifest request failed: ${response.status}`);
    }

    const imagePaths = await response.json();
    if (!Array.isArray(imagePaths) || imagePaths.length === 0) {
      return;
    }

    const imageIndex = Math.floor(Math.random() * imagePaths.length);
    const imageUrl = new URL(imagePaths[imageIndex], document.baseURI);
    document.querySelector(".backdrop").style.backgroundImage = `url("${imageUrl.href}")`;

    window.setTimeout(setBackground, ROTATION_MS);
  } catch (error) {
    console.error(error);
  }
}

setBackground();
