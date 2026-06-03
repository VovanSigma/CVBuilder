export function initThemeBtn(themeBtn) {
    const savedTheme = localStorage.getItem("theme");

    if (themeBtn && savedTheme === "dark") {
        document.body.classList.add("dark");
        themeBtn.textContent = "☀️ Світла тема";
    }

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            themeBtn.textContent = "☀️ Світла тема";
            localStorage.setItem("theme", "dark");
        } else {
            themeBtn.textContent = "🌙 Темна тема";
            localStorage.setItem("theme", "light");
        }
    });
}