/* Minimal, well-commented logic for menu search and UI controls */

const dateInput = document.getElementById("menuDate");
const mealSelect = document.getElementById("mealTime");
const viewBtn = document.getElementById("viewMenuBtn");
const todayBtn = document.getElementById("todayBtn");
const resultCard = document.getElementById("resultCard");
const resultHeader = document.getElementById("resultHeader");
const resultBody = document.getElementById("resultBody");
const resultLoading = document.getElementById("resultLoading");
const modeToggle = document.getElementById("modeToggle");
const modeIcon = document.getElementById("modeIcon");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

const mealLabels = {
  breakfast: "☀️ Breakfast",
  lunch: "🍱 Lunch",
  snacks: "🧃 Snacks",
  dinner: "🌙 Dinner"
};

const todayISO = () => new Date().toISOString().split("T")[0];

const formatDate = (isoDate) => {
  const [year, month, day] = isoDate.split("-");
  return `${day}-${month}-${year}`;
};

const getDayName = (isoDate) => {
  const date = new Date(`${isoDate}T00:00:00`);
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[date.getDay()];
};

const setDarkMode = (enabled) => {
  document.body.classList.toggle("dark", enabled);
  modeIcon.textContent = enabled ? "☀️" : "🌙";
  localStorage.setItem("tce-dark-mode", enabled ? "1" : "0");
};

const showResult = () => {
  resultCard.classList.add("show");
  resultCard.scrollIntoView({ behavior: "smooth", block: "start" });
};

const renderMenu = (date, meal, items) => {
  resultHeader.textContent = `${getDayName(date)} • ${formatDate(date)} • ${mealLabels[meal]}`;

  if (!items || items.length === 0) {
    resultBody.textContent = "No menu available for selected date and meal.";
    return;
  }

  const pills = document.createElement("div");
  pills.className = "pills";
  items.forEach((item) => {
    const pill = document.createElement("span");
    pill.className = "pill";
    pill.textContent = item;
    pills.appendChild(pill);
  });

  resultBody.innerHTML = "";
  resultBody.appendChild(pills);
};

const performSearch = () => {
  const selectedDate = dateInput.value;
  const selectedMeal = mealSelect.value;

  if (!selectedDate) {
    return;
  }

  resultCard.classList.add("loading");
  resultLoading.style.display = "flex";
  resultBody.innerHTML = "";
  resultHeader.textContent = "";

  setTimeout(() => {
    const entry = messMenu.find((menu) => menu.date === selectedDate);
    const items = entry ? entry[selectedMeal] : [];

    resultCard.classList.remove("loading");
    resultLoading.style.display = "none";

    renderMenu(selectedDate, selectedMeal, items);
    showResult();
  }, 600);
};

window.addEventListener("load", () => {
  dateInput.value = todayISO();
  const savedMode = localStorage.getItem("tce-dark-mode");
  setDarkMode(savedMode === "1");
});

modeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark");
  setDarkMode(!isDark);
});

todayBtn.addEventListener("click", () => {
  dateInput.value = todayISO();
  mealSelect.value = "lunch";
  performSearch();
});

viewBtn.addEventListener("click", performSearch);

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
