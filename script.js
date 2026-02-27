let currentRole = "";
let courses = ["Java Programming", "UI/UX Design", "Machine Learning"];

function login() {
    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value;

    if (username === "") {
        alert("Enter username");
        return;
    }

    currentRole = role;

    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");

    document.getElementById("roleTitle").innerText = role.toUpperCase() + " PANEL";
    document.getElementById("roleDisplay").innerText = role.toUpperCase();
    document.getElementById("courseCount").innerText = courses.length;

    if (role === "admin") {
        document.getElementById("adminControls").classList.remove("hidden");
    }

    loadCourses();
}

function logout() {
    location.reload();
}

function showSection(section) {
    document.getElementById("homeSection").classList.add("hidden");
    document.getElementById("coursesSection").classList.add("hidden");

    if (section === "home") {
        document.getElementById("homeSection").classList.remove("hidden");
    } else {
        document.getElementById("coursesSection").classList.remove("hidden");
    }
}

function loadCourses() {
    const courseList = document.getElementById("courseList");
    courseList.innerHTML = "";
    document.getElementById("courseCount").innerText = courses.length;

    courses.forEach((course, index) => {
        let card = document.createElement("div");
        card.className = "course-card";
        card.innerHTML = `<h4>${course}</h4>`;

        if (currentRole === "student") {
            let enrollBtn = document.createElement("button");
            enrollBtn.innerText = "Enroll";
            enrollBtn.onclick = () => alert("Enrolled in " + course);
            card.appendChild(enrollBtn);
        }

        if (currentRole === "admin") {
            let deleteBtn = document.createElement("button");
            deleteBtn.innerText = "Delete";
            deleteBtn.onclick = () => {
                courses.splice(index, 1);
                loadCourses();
            };
            card.appendChild(deleteBtn);
        }

        courseList.appendChild(card);
    });
}

function addCourse() {
    const newCourse = document.getElementById("newCourse").value;

    if (newCourse === "") {
        alert("Enter course name");
        return;
    }

    courses.push(newCourse);
    document.getElementById("newCourse").value = "";
    loadCourses();
}