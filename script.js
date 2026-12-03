
const $ = id => document.getElementById(id);

function load(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

let habits = load("lifeTrackHabits");
let goals = load("lifeTrackGoals");
let activities = load("lifeTrackActivities");
let journals = load("lifeTrackJournals");

function save() {
    localStorage.setItem("lifeTrackHabits", JSON.stringify(habits));
    localStorage.setItem("lifeTrackGoals", JSON.stringify(goals));
    localStorage.setItem("lifeTrackActivities", JSON.stringify(activities));
    localStorage.setItem("lifeTrackJournals", JSON.stringify(journals));
}

function id() {
    return Date.now() + Math.random();
}

function safe(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function today() {
    return new Date().toLocaleDateString("en-CA");
}

function showDate() {
    $("currentDate").textContent = new Date().toLocaleDateString("en-NG", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// HABITS

function renderHabits() {
    const list = $("habitList");
    const date = today();

    $("habitCount").textContent = habits.length;

    $("completedCount").textContent =
        habits.filter(h => h.completedDate === date).length;

    if (!habits.length) {
        list.innerHTML = '<p class="empty">No habits yet. Add your first habit.</p>';
        return;
    }

    list.innerHTML = habits.map(h => `
        <div class="item ${h.completedDate === date ? "done" : ""}">
            <span>${safe(h.name)}</span>
            <div class="item-actions">
                <button class="small-btn" onclick="toggleHabit(${h.id})">
                    ${h.completedDate === date ? "Undo" : "Done"}
                </button>
                <button class="small-btn delete-btn" onclick="deleteHabit(${h.id})">×</button>
            </div>
        </div>
    `).join("");
}

$("habitForm").addEventListener("submit", e => {
    e.preventDefault();

    const name = $("habitInput").value.trim();
    if (!name) return;

    habits.push({
        id: id(),
        name,
        completedDate: ""
    });

    $("habitInput").value = "";
    update();
});

function toggleHabit(habitId) {
    habits = habits.map(h => h.id === habitId ? {
        ...h,
        completedDate: h.completedDate === today() ? "" : today()
    } : h);

    update();
}

function deleteHabit(habitId) {
    habits = habits.filter(h => h.id !== habitId);
    update();
}

// GOALS

function renderGoals() {
    $("goalCount").textContent = goals.filter(g => !g.done).length;

    if (!goals.length) {
        $("goalList").innerHTML = '<p class="empty">No goals created yet.</p>';
        return;
    }

    $("goalList").innerHTML = goals.map(g => `
        <div class="item">
            <div class="goal-content">
                <span>${safe(g.name)}</span>
                <div class="progress-track">
                    <div class="progress-fill" style="width:${g.done ? 100 : 0}%"></div>
                </div>
                <small>${g.done ? "Completed" : "In progress"}</small>
            </div>
            <div class="item-actions">
                <button class="small-btn" onclick="toggleGoal(${g.id})">
                    ${g.done ? "Undo" : "Finish"}
                </button>
                <button class="small-btn delete-btn" onclick="deleteGoal(${g.id})">×</button>
            </div>
        </div>
    `).join("");
}

$("goalForm").addEventListener("submit", e => {
    e.preventDefault();

    const name = $("goalInput").value.trim();
    if (!name) return;

    goals.push({
        id: id(),
        name,
        done: false
    });

    $("goalInput").value = "";
    update();
});

function toggleGoal(goalId) {
    goals = goals.map(g => g.id === goalId ? {...g, done: !g.done} : g);
    update();
}

function deleteGoal(goalId) {
    goals = goals.filter(g => g.id !== goalId);
    update();
}

// ACTIVITIES

function renderActivities() {
    $("activityCount").textContent = activities.length;

    if (!activities.length) {
        $("activityList").innerHTML = '<p class="empty">No activities recorded yet.</p>';
        return;
    }

    $("activityList").innerHTML = activities.map(a => `
        <div class="item">
            <span>
                ${safe(a.name)}
                <br><small style="color:#8998b0">${safe(a.date)}</small>
            </span>
            <button class="small-btn delete-btn" onclick="deleteActivity(${a.id})">×</button>
        </div>
    `).join("");
}

$("activityForm").addEventListener("submit", e => {
    e.preventDefault();

    const name = $("activityInput").value.trim();
    if (!name) return;

    activities.unshift({
        id: id(),
        name,
        date: today()
    });

    $("activityInput").value = "";
    update();
});

function deleteActivity(activityId) {
    activities = activities.filter(a => a.id !== activityId);
    update();
}

// JOURNAL

function renderJournals() {
    if (!journals.length) {
        $("journalList").innerHTML = '<p class="empty">Your journal entries will appear here.</p>';
        return;
    }

    $("journalList").innerHTML = journals.map(j => `
        <div class="item journal-entry">
            <strong>${safe(j.title)}</strong>
            <p>${safe(j.content).replace(/\n/g, "<br>")}</p>
            <small style="color:#8998b0">${safe(j.date)}</small>
            <br>
            <button class="small-btn delete-btn" onclick="deleteJournal(${j.id})">Delete</button>
        </div>
    `).join("");
}

$("journalForm").addEventListener("submit", e => {
    e.preventDefault();

    const title = $("journalTitle").value.trim();
    const content = $("journalContent").value.trim();

    if (!title || !content) return;

    journals.unshift({
        id: id(),
        title,
        content,
        date: today()
    });

    $("journalTitle").value = "";
    $("journalContent").value = "";
    update();
});

function deleteJournal(journalId) {
    journals = journals.filter(j => j.id !== journalId);
    update();
}

// UPDATE EVERYTHING

function update() {
    save();
    renderHabits();
    renderGoals();
    renderActivities();
    renderJournals();
}

showDate();
update();
