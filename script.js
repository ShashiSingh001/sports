// Sample Data

const matches = [
    { team1: "India", team2: "Australia", score: "250/6 - 245/8", status: "India won by 5 runs" },
    { team1: "Brazil", team2: "Argentina", score: "2 - 1", status: "Full Time" }
];

const news = [
    "Virat Kohli scores century in thrilling match!",
    "Messi leads Argentina to victory!",
    "Olympics 2028 preparations underway."
];

const points = [
    { team: "India", matches: 5, points: 8 },
    { team: "Australia", matches: 5, points: 6 },
    { team: "England", matches: 5, points: 4 }
];

// Show Section Function

function showSection(sectionId) {
    document.querySelectorAll('.content').forEach(section => {
        section.classList.add('hidden');
    });

    document.getElementById(sectionId).classList.remove('hidden');
}

// Load Matches

function loadMatches() {
    const matchList = document.getElementById("matchList");
    matches.forEach(match => {
        const div = document.createElement("div");
        div.classList.add("card");
        div.innerHTML = `
            <h3>${match.team1} vs ${match.team2}</h3>
            <p><strong>Score:</strong> ${match.score}</p>
            <p><strong>Status:</strong> ${match.status}</p>
        `;
        matchList.appendChild(div);
    });
}

// Load News

function loadNews() {
    const newsList = document.getElementById("newsList");
    news.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("card");
        div.innerHTML = `<p>${item}</p>`;
        newsList.appendChild(div);
    });
}

// Load Points Table

function loadPoints() {
    const table = document.getElementById("pointsTable");
    points.forEach(team => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${team.team}</td>
            <td>${team.matches}</td>
            <td>${team.points}</td>
        `;
        table.appendChild(row);
    });
}

// Initialize App

loadMatches();
loadNews();
loadPoints();