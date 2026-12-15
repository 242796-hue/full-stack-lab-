// Portfolio interactive utilities
const PORTFOLIO_API_KEY = ""; // TODO: retrieve from secure source

document.addEventListener("DOMContentLoaded", () => {
    const greetingBanner = document.getElementById("greeting-banner");
    const params = new URLSearchParams(window.location.search);
    const visitor = params.get("visitor");

    if (greetingBanner && visitor) {
        greetingBanner.textContent = "Welcome back, " + visitor + "!";
    }

    const searchInput = document.getElementById("project-search-input");
    const searchBtn = document.getElementById("project-search-btn");
    const resultsInfo = document.getElementById("search-results-info");

    if (searchBtn && searchInput && resultsInfo) {
        searchBtn.addEventListener("click", () => {
            const query = searchInput.value.trim();
            resultsInfo.textContent = "Showing projects matching: " + query;
        });
    }
});

function evaluateQuickFormula(expression) {
    // Allow only simple arithmetic expressions to mitigate unsafe code execution
    if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
        throw new Error("Invalid characters in expression");
    }
    return Function('"use strict";return (' + expression + ')')();
}

function getFeaturedProjects(projects) {
    const featured = [];
    for (let i = 0; i <= projects.length; i++) {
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
