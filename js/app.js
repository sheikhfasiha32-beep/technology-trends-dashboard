
let allStories = [];
let currentCategory = "topstories";

const categories = {
    top: "topstories",
    new: "newstories",
    ask: "askstories",
    show: "showstories",
    jobs: "jobstories"
};

// Format time
function timeAgo(timestamp) {
    const seconds = Math.floor(Date.now() / 1000) - timestamp;

    if (seconds < 60) return "Just now";
    if (seconds < 3600) return Math.floor(seconds / 60) + " min ago";
    if (seconds < 86400) return Math.floor(seconds / 3600) + " hours ago";

    return Math.floor(seconds / 86400) + " days ago";
}

// Update dashboard statistics
function updateStats(stories) {
    const totalPoints = stories.reduce(
        (sum, story) => sum + (story.score || 0), 0
    );

    const totalComments = stories.reduce(
        (sum, story) => sum + (story.descendants || 0), 0
    );

    const averageScore = stories.length
        ? Math.round(totalPoints / stories.length)
        : 0;

    document.getElementById("totalStories").textContent = stories.length;
    document.getElementById("totalPoints").textContent = totalPoints.toLocaleString();
    document.getElementById("totalComments").textContent = totalComments.toLocaleString();
    document.getElementById("averageScore").textContent = averageScore;

    // Update story count if the element exists
    const storyCount = document.getElementById("storyCount");

    if (storyCount) {
        storyCount.textContent = `${stories.length} STORIES`;
    }
}

// Display stories
function displayStories(stories) {
    const container = document.getElementById("storiesList");
    const emptyState = document.getElementById("emptyState");

    container.replaceChildren();

    if (stories.length === 0) {
        emptyState.style.display = "block";
        return;
    }

    emptyState.style.display = "none";

    stories.forEach((story, index) => {
        const article = document.createElement("article");
        article.className = "story-item";

        const rank = document.createElement("div");
        rank.className = "story-rank";
        rank.textContent = String(index + 1).padStart(2, "0");

        const details = document.createElement("div");
        details.className = "story-details";

        const link = document.createElement("a");
        link.className = "story-title";
        link.textContent = story.title || "Untitled story";
        link.href = story.url || `https://news.ycombinator.com/item?id=${story.id}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const meta = document.createElement("div");
        meta.className = "story-meta";
        meta.textContent =
            `by ${story.by || "Unknown"} · ${timeAgo(story.time)} · ${story.descendants || 0} comments`;

        const score = document.createElement("div");
        score.className = "story-score";
        score.textContent = `▲ ${story.score || 0}`;

        details.append(link, meta);
        article.append(rank, details, score);
        container.appendChild(article);
    });
}

// Search stories
function applySearch() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const filtered = allStories.filter(story =>
        (story.title || "").toLowerCase().includes(search) ||
        (story.by || "").toLowerCase().includes(search)
    );

    displayStories(filtered);
}

// Load API data
async function loadDashboard() {
    const refreshBtn = document.getElementById("refreshBtn");
    const lastUpdated = document.getElementById("lastUpdated");

    refreshBtn.disabled = true;
    refreshBtn.textContent = "↻ Updating...";

    try {
        allStories = await getDashboardData(currentCategory);

        updateStats(allStories);
        displayStories(allStories);
        renderCharts(allStories);

        lastUpdated.textContent =
            `Last updated: ${new Date().toLocaleTimeString()}`;

    } catch (error) {
        console.error("Dashboard error:", error);

        document.getElementById("storiesList").textContent =
            "Unable to load stories. Please check your internet connection and try again.";

    } finally {
        refreshBtn.disabled = false;
        refreshBtn.textContent = "↻ Refresh";
    }
}

// Category filters
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.filter;
        currentCategory = categories[category] || "topstories";

        loadDashboard();
    });
});

// Refresh button
document.getElementById("refreshBtn")
    .addEventListener("click", loadDashboard);

// Search input
document.getElementById("searchInput")
    .addEventListener("input", applySearch);

// Initial dashboard load
loadDashboard();

// Automatically refresh every 5 minutes
setInterval(loadDashboard, 5 * 60 * 1000);
