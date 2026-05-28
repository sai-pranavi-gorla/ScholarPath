const savedList = document.getElementById("saved-list");

let savedScholarships = JSON.parse(localStorage.getItem("savedScholarships")) || [];

if (savedScholarships.length === 0) {
    savedList.innerHTML = "<h3>No saved scholarships yet.</h3>";
} else {
    savedScholarships.forEach((scholarship, index) => {
        savedList.innerHTML += `
            <div class="scholarship-card">
                <h3>${scholarship.name}</h3>
                <p><strong>Amount:</strong> ${scholarship.amount}</p>
                <p><strong>Deadline:</strong> ${scholarship.deadline}</p>
                <p><strong>Eligibility:</strong> ${scholarship.eligibility}</p>

                <a href="${scholarship.link}" target="_blank" class="apply-btn">
                    Apply
                </a>

                <button onclick="removeScholarship(${index})" class="remove-btn">
                    Remove
                </button>
            </div>
        `;
    });
}

function removeScholarship(index) {
    savedScholarships.splice(index, 1);
    localStorage.setItem("savedScholarships", JSON.stringify(savedScholarships));
    location.reload();
}