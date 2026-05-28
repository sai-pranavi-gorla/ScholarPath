document.getElementById("total-scholarships").innerText = 3;

let savedScholarships =
    JSON.parse(localStorage.getItem("savedScholarships")) || [];

document.getElementById("saved-count").innerText =
    savedScholarships.length;

document.getElementById("pending-count").innerText = 3;
