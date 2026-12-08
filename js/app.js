const $ = selector => document.querySelector(selector);
const status = $("#selection-status");

// Basic hamburger menu: expand/collapse the simple list.
$("#basic-toggle").addEventListener("click", () => {
  const menu = $("#basic-menu");
  const opening = menu.hidden;
  menu.hidden = !opening;
  $("#basic-toggle").setAttribute("aria-expanded", String(opening));
  $("#basic-toggle").innerHTML = opening
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
  $("#basic-close").style.display = opening ? "block" : "none";
});
$("#basic-close").addEventListener("click", () => {
  $("#basic-menu").hidden = true;
  $("#basic-toggle").setAttribute("aria-expanded", "false");
  $("#basic-toggle").innerHTML = '<i class="fa-solid fa-bars"></i>';
  $("#basic-close").style.display = "none";
});

function openPremiumMenu() {
  $("#premium-nav").hidden = false;
  $("#premium-closed").hidden = true;
  $("#premium-toggle").setAttribute("aria-expanded", "true");
}
function closePremiumMenu() {
  $("#premium-nav").hidden = true;
  $("#premium-closed").hidden = false;
  $("#premium-toggle").setAttribute("aria-expanded", "false");
}
$("#premium-toggle").addEventListener("click", closePremiumMenu);
$("#premium-open").addEventListener("click", openPremiumMenu);

// Navigation item selection and active-state highlight.
document.querySelectorAll(".premium-link[data-page]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    document.querySelectorAll(".premium-link[data-page]").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    status.textContent = `${link.dataset.page} selected.`;
  });
});
document.querySelectorAll(".basic-menu a").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    document.querySelectorAll(".basic-menu a").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    status.textContent = `${link.textContent.trim()} selected in Basic menu.`;
  });
});

// Dark mode toggle changes the whole page and both menu previews.
$("#dark-toggle").addEventListener("change", event => {
  document.body.classList.toggle("dark", event.target.checked);
  status.textContent = event.target.checked ? "Dark mode enabled." : "Dark mode disabled.";
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    $("#basic-menu").hidden = true;
    $("#basic-toggle").setAttribute("aria-expanded", "false");
    $("#basic-toggle").innerHTML = '<i class="fa-solid fa-bars"></i>';
    $("#basic-close").style.display = "none";
    closePremiumMenu();
  }
});

// Start with the premium menu expanded, matching the video's showcased state.
openPremiumMenu();
