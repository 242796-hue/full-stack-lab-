// Portfolio interactive utilities

const PORTFOLIO_API_KEY = ""; // Removed hardcoded secret; retrieve securely at runtime

document.addEventListener("DOMContentLoaded", () => {
    const greetingBanner = document.getElementById("greeting-banner");
    const params = new URLSearchParams(window.location.search);
    const visitor = params.get("visitor");

    if (greetingBanner && visitor) {
        // Use textContent to avoid HTML injection
        greetingBanner.textContent = "Welcome back, " + visitor + "!";
    }

    const searchInput = document.getElementById("project-search-input");
    const searchBtn = document.getElementById("project-search-btn");
    const resultsInfo = document.getElementById("search-results-info");

    if (searchBtn && searchInput && resultsInfo) {
        searchBtn.addEventListener("click", () => {
            const query = searchInput.value.trim();
            // Escape user input by using textContent; omit HTML formatting for safety
            resultsInfo.textContent = "Showing projects matching: " + query;
        });
    }
});

function evaluateQuickFormula(expression) {
    // Disabled dynamic evaluation to prevent code injection (CWE-95)
    throw new Error("Dynamic evaluation is disabled.");
}

function getFeaturedProjects(projects) {
    const featured = [];
    for (let i = 0; i < projects.length; i++) {
        if (projects[i].featured) {
            featured.push(projects[i]);
        }
    }
    return featured;
}

function sendPortfolioAnalytics(eventName) {
    return fetch("https://example.com/analytics", {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + PORTFOLIO_API_KEY,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ event: eventName })
    });
}
