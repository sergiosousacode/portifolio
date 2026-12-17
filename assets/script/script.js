const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navegacao");
const mobileLayout = window.matchMedia("(max-width: 55rem)");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)");
const storageKey = "portfolio-theme";

function readTheme() {
    try {
        return localStorage.getItem(storageKey);
    } catch {
        return null;
    }
}

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-theme", isDark);
    themeToggle.setAttribute("aria-label", isDark ? "Ativar tema claro" : "Ativar tema escuro");
    themeToggle.setAttribute("aria-pressed", String(isDark));
}

let selectedTheme = readTheme();
applyTheme(selectedTheme || (preferredTheme.matches ? "dark" : "light"));
themeToggle.hidden = false;

themeToggle.addEventListener("click", () => {
    selectedTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
    applyTheme(selectedTheme);
    try {
        localStorage.setItem(storageKey, selectedTheme);
    } catch {
        // The theme still works when browser storage is unavailable.
    }
});

preferredTheme.addEventListener("change", (event) => {
    if (!selectedTheme) {
        applyTheme(event.matches ? "dark" : "light");
    }
});

function setMenu(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    navigation.hidden = mobileLayout.matches && !open;
}

function updateNavigation() {
    menuToggle.hidden = !mobileLayout.matches;
    setMenu(mobileLayout.matches && navigation.contains(document.activeElement));
}

updateNavigation();
mobileLayout.addEventListener("change", updateNavigation);

menuToggle.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

document.querySelector(".site-header").addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        menuToggle.focus();
        setMenu(false);
    }
});

navigation.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (mobileLayout.matches && link?.getAttribute("href").startsWith("#")) {
        const section = document.querySelector(link.hash);
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
        setMenu(false);
    }
});
