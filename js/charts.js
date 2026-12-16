
let popularityChart = null;
let engagementChart = null;

function renderCharts(stories) {
    if (typeof Chart === "undefined" || stories.length === 0) {
        return;
    }

    if (popularityChart) popularityChart.destroy();
    if (engagementChart) engagementChart.destroy();

    const topStories = [...stories]
        .sort((a, b) => (b.score || 0) - (a.score || 0))
        .slice(0, 7);

    const popularCanvas = document.getElementById("popularityChart");
    const engagementCanvas = document.getElementById("engagementChart");

    if (!popularCanvas || !engagementCanvas) return;

    popularityChart = new Chart(popularCanvas, {
        type: "bar",
        data: {
            labels: topStories.map(story =>
                story.title.length > 25
                    ? story.title.substring(0, 25) + "..."
                    : story.title
            ),
            datasets: [{
                label: "Story Points",
                data: topStories.map(story => story.score || 0),
                backgroundColor: [
                    "#21e6a1",
                    "#21d6c5",
                    "#42e8ef",
                    "#55d9a8",
                    "#c2f970",
                    "#27bfa2",
                    "#36c9d8"
                ],
                borderRadius: 7,
                borderSkipped: false
            }]
        },
        options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: { color: "rgba(255,255,255,0.07)" },
                    ticks: { color: "#91a99c" }
                },
                y: {
                    grid: { display: false },
                    ticks: { color: "#d8eee2" }
                }
            }
        }
    });

    const mostDiscussed = [...stories]
        .sort((a, b) => (b.descendants || 0) - (a.descendants || 0))
        .slice(0, 5);

    engagementChart = new Chart(engagementCanvas, {
        type: "bar",
        data: {
            labels: mostDiscussed.map(story =>
                story.title.length > 20
                    ? story.title.substring(0, 20) + "..."
                    : story.title
            ),
            datasets: [{
                label: "Comments",
                data: mostDiscussed.map(story => story.descendants || 0),
                backgroundColor: "#21d6c5",
                borderRadius: 7
            }]
        },
        options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: { color: "rgba(255,255,255,0.07)" },
                    ticks: { color: "#91a99c" }
                },
                y: {
                    grid: { display: false },
                    ticks: { color: "#d8eee2" }
                }
            }
        }
    });
}
