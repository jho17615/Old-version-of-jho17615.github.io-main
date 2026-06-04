// 포트폴리오 필터 + 페이지네이션
const ITEMS_PER_PAGE = 3;
let currentPage = 1;
let currentFilter = "all";

function getAllCards() {
  return Array.from(document.querySelectorAll(".portfolio-row > div"));
}

function getFilteredCards() {
  return getAllCards().filter(card => {
    if (currentFilter === "all") return true;
    return (card.dataset.category || "").includes(currentFilter);
  });
}

window.setFilter = function(filter) {
  currentFilter = filter;
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("w3-black", btn.dataset.filter === filter);
    btn.classList.toggle("w3-white", btn.dataset.filter !== filter);
  });
  showPage(1);
};

function showPage(page) {
  const allCards = getAllCards();
  const filtered = getFilteredCards();
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  currentPage = Math.max(1, Math.min(page, totalPages));

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  allCards.forEach(card => card.style.display = "none");
  filtered.slice(start, start + ITEMS_PER_PAGE).forEach(card => card.style.display = "flex");

  renderPagination(totalPages);
  equalizeCardContent();
}

function renderPagination(totalPages) {
  const bar = document.querySelector(".w3-bar");
  if (!bar) return;
  bar.innerHTML = "";

  const prev = document.createElement("a");
  prev.href = "javascript:void(0)";
  prev.className = "w3-bar-item w3-button w3-hover-black";
  prev.textContent = "«";
  prev.onclick = () => showPage(currentPage - 1);
  bar.appendChild(prev);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("a");
    btn.href = "javascript:void(0)";
    btn.className = "w3-bar-item w3-button w3-hover-black" + (i === currentPage ? " w3-black" : "");
    btn.textContent = i;
    const p = i;
    btn.onclick = () => showPage(p);
    bar.appendChild(btn);
  }

  const next = document.createElement("a");
  next.href = "javascript:void(0)";
  next.className = "w3-bar-item w3-button w3-hover-black";
  next.textContent = "»";
  next.onclick = () => showPage(currentPage + 1);
  bar.appendChild(next);
}

// 현재 페이지의 카드 높이 통일
function equalizeCardContent() {
  const visibleContents = Array.from(
    document.querySelectorAll(".portfolio-row > div > .w3-container")
  ).filter(el => el.parentElement.style.display !== "none");

  visibleContents.forEach(el => el.style.height = "auto");
  let maxH = 0;
  visibleContents.forEach(el => { maxH = Math.max(maxH, el.offsetHeight); });
  visibleContents.forEach(el => { el.style.height = maxH + "px"; });
}

window.addEventListener("load", () => showPage(1));
window.addEventListener("resize", () => showPage(currentPage));

// Sidebar open
function w3_open() {
  document.getElementById("mySidebar").style.display = "block";
  document.getElementById("myOverlay").style.display = "block";
}

// Sidebar close
function w3_close() {
  document.getElementById("mySidebar").style.display = "none";
  document.getElementById("myOverlay").style.display = "none";
}
document.addEventListener("DOMContentLoaded", () => {
  const gt = document.querySelector(".go-to");

  if (gt) {
    gt.addEventListener("click", () => {
      window.open(
        "https://github.com/jho17615/-AI-vision-safety-detection",
        "_blank"
      );
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const todoElements = document.querySelectorAll(".go-to-todo");

  todoElements.forEach((el) => {
    el.addEventListener("click", () => {
      open("TodoList/index.html", "_blank");
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const todoElements = document.querySelectorAll(".go-to-d");

  todoElements.forEach((e2) => {
    e2.addEventListener("click", () => {
      window.open(
        "https://github.com/jho17615/-MFC-Machine-Vision-Product-Defect-Detector",
        "_blank"
      );
    });
  });
});
