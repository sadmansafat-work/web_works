const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("backdrop");
const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");

function toggleMenu(isOpen) {
  sidebar.classList.toggle("open", isOpen);
  backdrop.classList.toggle("open", isOpen);
  sidebar.setAttribute("aria-hidden", String(!isOpen));
  openMenu.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("locked", isOpen);

  if (isOpen) {
    closeMenu.focus();
  } else {
    openMenu.focus();
  }
}

openMenu.addEventListener("click", () => toggleMenu(true));
closeMenu.addEventListener("click", () => toggleMenu(false));
backdrop.addEventListener("click", () => toggleMenu(false));

sidebar.querySelectorAll("nav a, .sidebar-premium a").forEach(link => {
  link.addEventListener("click", () => toggleMenu(false));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && sidebar.classList.contains("open")) {
    toggleMenu(false);
  }
});

// Filter products by category.
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.selected")?.classList.remove("selected");
    button.classList.add("selected");

    const category = button.dataset.filter;

    document.querySelectorAll(".product-card").forEach(card => {
      card.hidden = category !== "সব" && card.dataset.category !== category;
    });
  });
});

// Update the cart count and show a confirmation.
let cartCount = 0;
let toastTimer;

document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    cartCount += 1;
    document.getElementById("cartCount").textContent = cartCount;

    const productName = button.closest(".product-card")
      .querySelector("h3").textContent;
    const toast = document.getElementById("toast");

    toast.textContent = productName + " কার্টে যোগ হয়েছে";
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  });
});

// Premium upgrade popup.
const upgradePopup = document.getElementById("upgradePopup");
const closeUpgrade = document.getElementById("closeUpgrade");
const upgradeLater = document.getElementById("upgradeLater");
const upgradeLink = document.getElementById("upgradeLink");

function showUpgradePopup() {
  upgradePopup.classList.add("show");
  upgradePopup.setAttribute("aria-hidden", "false");
  closeUpgrade.focus();
}

function hideUpgradePopup() {
  upgradePopup.classList.remove("show");
  upgradePopup.setAttribute("aria-hidden", "true");
}

window.addEventListener("load", () => {
  window.setTimeout(showUpgradePopup, 700);
});

closeUpgrade.addEventListener("click", hideUpgradePopup);
upgradeLater.addEventListener("click", hideUpgradePopup);

upgradePopup.addEventListener("click", event => {
  if (event.target === upgradePopup) {
    hideUpgradePopup();
  }
});

upgradeLink.addEventListener("click", hideUpgradePopup);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && upgradePopup.classList.contains("show")) {
    hideUpgradePopup();
  }
});
