
// Copyright otomatis mengikuti tahun sekarang
document.getElementById("year").textContent =
    new Date().getFullYear();

// Animasi saat elemen masuk ke layar
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(
    ".project-card, .tool-item, .section-heading"
).forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(element);
});

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".show").forEach((element) => {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
    });
});

const style = document.createElement("style");
style.textContent = `
    .show {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);


// Copyright otomatis untuk semua halaman
const currentYear = new Date().getFullYear();

document.querySelectorAll("#year, .current-year").forEach(element => {
    element.textContent = currentYear;
});


/* ===================================
   DARK MODE / LIGHT MODE
=================================== */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle?.querySelector("i");

// Ambil tema yang tersimpan
let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("portfolio-theme") || "light";
} catch (error) {
    console.warn("Theme storage unavailable.");
}

// Terapkan tema
function applyTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    if (themeIcon) {
        themeIcon.className = isDark
            ? "fas fa-sun"
            : "fas fa-moon";
    }

    if (themeToggle) {
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Aktifkan mode siang" : "Aktifkan mode malam"
        );

        themeToggle.title = isDark
            ? "Switch to Light Mode"
            : "Switch to Dark Mode";
    }
}

// Tema awal
applyTheme(savedTheme);

// Klik tombol tema
themeToggle?.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("dark-mode")
        ? "light"
        : "dark";

    applyTheme(newTheme);

    try {
        localStorage.setItem("portfolio-theme", newTheme);
    } catch (error) {
        console.warn("Unable to save theme.");
    }
});

