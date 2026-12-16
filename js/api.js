
const API_BASE = "https://hacker-news.firebaseio.com/v0";

// Fetch story IDs from Hacker News
async function getStoryIds(type = "topstories") {
    const response = await fetch(`${API_BASE}/${type}.json`);

    if (!response.ok) {
        throw new Error("Unable to fetch story IDs");
    }

    return await response.json();
}

// Fetch individual story details
async function getStoryDetails(id) {
    const response = await fetch(`${API_BASE}/item/${id}.json`);

    if (!response.ok) {
        throw new Error("Unable to fetch story details");
    }

    return await response.json();
}

// Fetch multiple stories
async function getStories(type = "topstories", limit = 30) {
    const ids = await getStoryIds(type);

    const selectedIds = ids.slice(0, limit);

    const stories = await Promise.all(
        selectedIds.map(id => getStoryDetails(id))
    );

    return stories.filter(story =>
        story && story.type === "story"
    );
}

// Get all dashboard data
async function getDashboardData(type = "topstories") {
    return await getStories(type, 30);
}
