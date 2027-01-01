
const API_URL = "http://localhost:8080/api/posts";

let allPosts = [];
let filteredPosts = [];

let likesChart = null;
let postsChart = null;
let dailyEngagementChart = null;
let comparisonChart = null;

// Get numeric values safely
function getNumber(value) {
    return Number(value) || 0;
}

// Format numbers
function formatNumber(value) {
    return getNumber(value).toLocaleString("en-IN");
}

// Format percentage
function formatPercentage(value) {
    return `${getNumber(value).toFixed(2)}%`;
}

// Calculate Engagement Rate
function calculateEngagementRate(post) {
    const likes = getNumber(post.likes);
    const comments = getNumber(post.comments);
    const shares = getNumber(post.shares);
    const reach = getNumber(post.reach);

    if (reach === 0) {
        return 0;
    }

    return ((likes + comments + shares) / reach) * 100;
}

// Prevent HTML injection when displaying text
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}

// Load posts from backend
async function loadPosts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch posts from backend.");
        }

        allPosts = await response.json();

        applyFilters();

    } catch (error) {
        console.error("Error:", error);

        alert(
            "Unable to connect to backend. Please start Spring Boot and try again."
        );
    }
}

// Apply platform and date filters
function applyFilters() {
    const selectedPlatform =
        document.getElementById("platformFilter").value;

    const startDate =
        document.getElementById("startDate").value;

    const endDate =
        document.getElementById("endDate").value;

    if (startDate && endDate && startDate > endDate) {
        alert("From Date cannot be later than To Date.");
        return;
    }

    filteredPosts = allPosts.filter(post => {
        const platformMatch =
            selectedPlatform === "all" ||
            post.platform === selectedPlatform;

        const postDate = post.publishedDate
            ? String(post.publishedDate).substring(0, 10)
            : "";

        const startMatch =
            !startDate || (postDate && postDate >= startDate);

        const endMatch =
            !endDate || (postDate && postDate <= endDate);

        return platformMatch && startMatch && endMatch;
    });

    updateDashboard(filteredPosts);
}

// Reset filters
function resetFilters() {
    document.getElementById("platformFilter").value = "all";
    document.getElementById("startDate").value = "";
    document.getElementById("endDate").value = "";

    applyFilters();
}

// Update all dashboard sections
function updateDashboard(posts) {
    updateOverallAnalytics(posts);
    updatePlatformAnalytics(posts);
    updateTopPerformingPost(posts);
    updateEngagementComparison(posts);
    updateBestPerformingPlatform(posts);
    updateAnalyticsSummary(posts);
    updatePostsTable(posts);
    updateLikesChart(posts);
    updatePostsChart(posts);
    updateDailyAnalytics(posts);
}

// Overall Analytics
function updateOverallAnalytics(posts) {
    const totalPosts = posts.length;

    const totalLikes = posts.reduce(
        (sum, post) => sum + getNumber(post.likes), 0
    );

    const totalComments = posts.reduce(
        (sum, post) => sum + getNumber(post.comments), 0
    );

    const totalShares = posts.reduce(
        (sum, post) => sum + getNumber(post.shares), 0
    );

    const totalReach = posts.reduce(
        (sum, post) => sum + getNumber(post.reach), 0
    );

    const engagementRate = totalReach > 0
        ? ((totalLikes + totalComments + totalShares) / totalReach) * 100
        : 0;

    document.getElementById("totalPosts").textContent =
        formatNumber(totalPosts);

    document.getElementById("totalLikes").textContent =
        formatNumber(totalLikes);

    document.getElementById("totalComments").textContent =
        formatNumber(totalComments);

    document.getElementById("totalReach").textContent =
        formatNumber(totalReach);

    document.getElementById("overallEngagementRate").textContent =
        formatPercentage(engagementRate);
}

// Platform Analytics
function updatePlatformAnalytics(posts) {
    const container = document.getElementById("platformAnalytics");

    const platforms = [...new Set(posts.map(post => post.platform))];

    if (platforms.length === 0) {
        container.innerHTML = "<p>No platform data available.</p>";
        return;
    }

    container.innerHTML = platforms.map(platform => {
        const platformPosts = posts.filter(
            post => post.platform === platform
        );

        const likes = platformPosts.reduce(
            (sum, post) => sum + getNumber(post.likes), 0
        );

        const comments = platformPosts.reduce(
            (sum, post) => sum + getNumber(post.comments), 0
        );

        const shares = platformPosts.reduce(
            (sum, post) => sum + getNumber(post.shares), 0
        );

        const reach = platformPosts.reduce(
            (sum, post) => sum + getNumber(post.reach), 0
        );

        const rate = reach > 0
            ? ((likes + comments + shares) / reach) * 100
            : 0;

        return `
            <div class="platform-card">
                <h3>${escapeHTML(platform)}</h3>
                <p>Total Posts: ${formatNumber(platformPosts.length)}</p>
                <p>Total Likes: ${formatNumber(likes)}</p>
                <p>Total Comments: ${formatNumber(comments)}</p>
                <p>Total Shares: ${formatNumber(shares)}</p>
                <p>Total Reach: ${formatNumber(reach)}</p>
                <p>Engagement Rate: <strong>${formatPercentage(rate)}</strong></p>
            </div>
        `;
    }).join("");
}

// Feature 1: Top Performing Post
function updateTopPerformingPost(posts) {
    const captionElement = document.getElementById("topPostCaption");
    const platformElement = document.getElementById("topPostPlatform");
    const typeElement = document.getElementById("topPostType");
    const rateElement = document.getElementById("topPostRate");

    if (posts.length === 0) {
        captionElement.textContent = "No posts available";
        platformElement.textContent = "-";
        typeElement.textContent = "-";
        rateElement.textContent = "0%";
        return;
    }

    const topPost = [...posts].sort(
        (a, b) => calculateEngagementRate(b) - calculateEngagementRate(a)
    )[0];

    captionElement.textContent = topPost.caption || "Untitled Post";
    platformElement.textContent = topPost.platform || "-";
    typeElement.textContent = topPost.postType || "-";

    rateElement.textContent =
        formatPercentage(calculateEngagementRate(topPost));
}

// Feature 2: Engagement Comparison
function updateEngagementComparison(posts) {
    const platforms = [...new Set(posts.map(post => post.platform))];

    const likes = [];
    const comments = [];
    const shares = [];

    platforms.forEach(platform => {
        const platformPosts = posts.filter(
            post => post.platform === platform
        );

        likes.push(
            platformPosts.reduce(
                (sum, post) => sum + getNumber(post.likes), 0
            )
        );

        comments.push(
            platformPosts.reduce(
                (sum, post) => sum + getNumber(post.comments), 0
            )
        );

        shares.push(
            platformPosts.reduce(
                (sum, post) => sum + getNumber(post.shares), 0
            )
        );
    });

    if (comparisonChart) {
        comparisonChart.destroy();
    }

    comparisonChart = new Chart(
        document.getElementById("comparisonChart"),
        {
            type: "bar",
            data: {
                labels: platforms,
                datasets: [
                    {
                        label: "Likes",
                        data: likes
                    },
                    {
                        label: "Comments",
                        data: comments
                    },
                    {
                        label: "Shares",
                        data: shares
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        }
    );
}

// Feature 3: Best Performing Platform
function updateBestPerformingPlatform(posts) {
    const nameElement = document.getElementById("bestPlatformName");
    const rateElement = document.getElementById("bestPlatformRate");

    const platforms = [...new Set(posts.map(post => post.platform))];

    if (platforms.length === 0) {
        nameElement.textContent = "No platform data available";
        rateElement.textContent = "0%";
        return;
    }

    const platformResults = platforms.map(platform => {
        const platformPosts = posts.filter(
            post => post.platform === platform
        );

        const engagements = platformPosts.reduce(
            (sum, post) =>
                sum +
                getNumber(post.likes) +
                getNumber(post.comments) +
                getNumber(post.shares),
            0
        );

        const reach = platformPosts.reduce(
            (sum, post) => sum + getNumber(post.reach), 0
        );

        const rate = reach > 0
            ? (engagements / reach) * 100
            : 0;

        return {
            platform,
            rate
        };
    });

    platformResults.sort((a, b) => b.rate - a.rate);

    nameElement.textContent = platformResults[0].platform;
    rateElement.textContent =
        formatPercentage(platformResults[0].rate);
}

// Feature 4: Analytics Summary
function updateAnalyticsSummary(posts) {
    const totalEngagements = posts.reduce(
        (sum, post) =>
            sum +
            getNumber(post.likes) +
            getNumber(post.comments) +
            getNumber(post.shares),
        0
    );

    const totalLikes = posts.reduce(
        (sum, post) => sum + getNumber(post.likes), 0
    );

    const totalShares = posts.reduce(
        (sum, post) => sum + getNumber(post.shares), 0
    );

    const totalReach = posts.reduce(
        (sum, post) => sum + getNumber(post.reach), 0
    );

    const averageLikes = posts.length > 0
        ? totalLikes / posts.length
        : 0;

    const averageReach = posts.length > 0
        ? totalReach / posts.length
        : 0;

    document.getElementById("totalEngagements").textContent =
        formatNumber(totalEngagements);

    document.getElementById("averageLikes").textContent =
        formatNumber(Math.round(averageLikes));

    document.getElementById("averageReach").textContent =
        formatNumber(Math.round(averageReach));

    document.getElementById("totalShares").textContent =
        formatNumber(totalShares);

    let summary = "No posts are available for the selected filters.";

    if (posts.length > 0) {
        const averageRate = totalReach > 0
            ? (totalEngagements / totalReach) * 100
            : 0;

        summary =
            `You have ${posts.length} posts with ` +
            `${formatNumber(totalEngagements)} total engagements. ` +
            `The average likes per post is ${formatNumber(Math.round(averageLikes))}, ` +
            `and the average reach per post is ${formatNumber(Math.round(averageReach))}. ` +
            `The overall engagement rate is ${formatPercentage(averageRate)}.`;
    }

    document.getElementById("analyticsSummaryText").textContent = summary;
}

// Recent Posts Table
function updatePostsTable(posts) {
    const tableBody = document.getElementById("postsTableBody");

    if (posts.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="8">No posts found.</td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = posts.map(post => `
        <tr>
            <td>${escapeHTML(post.platform)}</td>
            <td>${escapeHTML(post.postType)}</td>
            <td>${escapeHTML(post.caption)}</td>
            <td>${formatNumber(post.likes)}</td>
            <td>${formatNumber(post.comments)}</td>
            <td>${formatNumber(post.shares)}</td>
            <td>${formatNumber(post.reach)}</td>
            <td>${formatPercentage(calculateEngagementRate(post))}</td>
        </tr>
    `).join("");
}

// Existing Chart 1: Likes by Platform
function updateLikesChart(posts) {
    const platforms = [...new Set(posts.map(post => post.platform))];

    const likes = platforms.map(platform => {
        return posts
            .filter(post => post.platform === platform)
            .reduce((sum, post) => sum + getNumber(post.likes), 0);
    });

    if (likesChart) {
        likesChart.destroy();
    }

    likesChart = new Chart(
        document.getElementById("likesChart"),
        {
            type: "bar",
            data: {
                labels: platforms,
                datasets: [{
                    label: "Total Likes",
                    data: likes
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        }
    );
}

// Existing Chart 2: Post Distribution
function updatePostsChart(posts) {
    const platforms = [...new Set(posts.map(post => post.platform))];

    const counts = platforms.map(platform => {
        return posts.filter(
            post => post.platform === platform
        ).length;
    });

    if (postsChart) {
        postsChart.destroy();
    }

    postsChart = new Chart(
        document.getElementById("postsChart"),
        {
            type: "doughnut",
            data: {
                labels: platforms,
                datasets: [{
                    label: "Number of Posts",
                    data: counts
                }]
            },
            options: {
                responsive: true
            }
        }
    );
}

// Existing Daily Analytics Chart
function updateDailyAnalytics(posts) {
    const dailyData = {};

    posts.forEach(post => {
        if (!post.publishedDate) {
            return;
        }

        const date = String(post.publishedDate).substring(0, 10);

        if (!dailyData[date]) {
            dailyData[date] = {
                likes: 0,
                comments: 0,
                reach: 0
            };
        }

        dailyData[date].likes += getNumber(post.likes);
        dailyData[date].comments += getNumber(post.comments);
        dailyData[date].reach += getNumber(post.reach);
    });

    const dates = Object.keys(dailyData).sort();

    const likes = dates.map(date => dailyData[date].likes);
    const comments = dates.map(date => dailyData[date].comments);
    const reach = dates.map(date => dailyData[date].reach);

    if (dailyEngagementChart) {
        dailyEngagementChart.destroy();
    }

    dailyEngagementChart = new Chart(
        document.getElementById("dailyEngagementChart"),
        {
            type: "line",
            data: {
                labels: dates,
                datasets: [
                    {
                        label: "Likes",
                        data: likes,
                        tension: 0.3
                    },
                    {
                        label: "Comments",
                        data: comments,
                        tension: 0.3
                    },
                    {
                        label: "Reach",
                        data: reach,
                        tension: 0.3
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        }
    );
}

// Feature 5: Export CSV Report
function exportCSV() {
    if (filteredPosts.length === 0) {
        alert("No data available to export.");
        return;
    }

    const headers = [
        "Platform",
        "Post Type",
        "Caption",
        "Published Date",
        "Likes",
        "Comments",
        "Shares",
        "Reach",
        "Impressions",
        "Engagement Rate"
    ];

    const rows = filteredPosts.map(post => [
        post.platform,
        post.postType,
        post.caption,
        post.publishedDate,
        getNumber(post.likes),
        getNumber(post.comments),
        getNumber(post.shares),
        getNumber(post.reach),
        getNumber(post.impressions),
        formatPercentage(calculateEngagementRate(post))
    ]);

    const csvContent = [headers, ...rows]
        .map(row =>
            row.map(value =>
                `"${String(value ?? "").replace(/"/g, '""')}"`
            ).join(",")
        )
        .join("\n");

    downloadFile(
        "\uFEFF" + csvContent,
        "social-media-analytics-report.csv",
        "text/csv;charset=utf-8;"
    );
}

// Export Excel-compatible report
function exportExcel() {
    if (filteredPosts.length === 0) {
        alert("No data available to export.");
        return;
    }

    const headers = [
        "Platform",
        "Post Type",
        "Caption",
        "Published Date",
        "Likes",
        "Comments",
        "Shares",
        "Reach",
        "Impressions",
        "Engagement Rate"
    ];

    const rows = filteredPosts.map(post => [
        post.platform,
        post.postType,
        post.caption,
        post.publishedDate,
        getNumber(post.likes),
        getNumber(post.comments),
        getNumber(post.shares),
        getNumber(post.reach),
        getNumber(post.impressions),
        formatPercentage(calculateEngagementRate(post))
    ]);

    const tableRows = [headers, ...rows].map(row => `
        <tr>
            ${row.map(value =>
                `<td>${escapeHTML(value)}</td>`
            ).join("")}
        </tr>
    `).join("");

    const excelContent = `
        <html>
        <head>
            <meta charset="UTF-8">
        </head>
        <body>
            <table border="1">
                ${tableRows}
            </table>
        </body>
        </html>
    `;

    downloadFile(
        "\uFEFF" + excelContent,
        "social-media-analytics-report.xls",
        "application/vnd.ms-excel;charset=utf-8;"
    );
}

// Download helper
function downloadFile(content, filename, contentType) {
    const blob = new Blob([content], {
        type: contentType
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

// Event Listeners
document.getElementById("platformFilter")
    .addEventListener("change", applyFilters);

document.getElementById("startDate")
    .addEventListener("change", applyFilters);

document.getElementById("endDate")
    .addEventListener("change", applyFilters);

document.getElementById("resetFilters")
    .addEventListener("click", resetFilters);

document.getElementById("exportCSV")
    .addEventListener("click", exportCSV);

document.getElementById("exportExcel")
    .addEventListener("click", exportExcel);

// Start Dashboard
loadPosts();
