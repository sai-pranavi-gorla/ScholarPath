const scholarships = [
    {
        name: "NSP Scholarship",
        amount: "₹50,000",
        deadline: "30 June 2026",
        eligibility: "Engineering Students",
        link: "https://scholarships.gov.in"
    },
    {
        name: "AICTE Pragati Scholarship",
        amount: "₹75,000",
        deadline: "15 July 2026",
        eligibility: "Female Students",
        link: "https://www.aicte-india.org"
    },
    {
        name: "UGC Scholarship",
        amount: "₹45,000",
        deadline: "25 July 2026",
        eligibility: "Undergraduate / Postgraduate Students",
        link: "https://www.ugc.gov.in"
    }
];

const scholarshipList = document.getElementById("scholarship-list");

scholarships.forEach((scholarship) => {
    scholarshipList.innerHTML += `
        <div class="scholarship-card">
            <h3>${scholarship.name}</h3>
            <p><strong>Amount:</strong> ${scholarship.amount}</p>
            <p><strong>Deadline:</strong> ${scholarship.deadline}</p>
            <p><strong>Eligibility:</strong> ${scholarship.eligibility}</p>

            <a href="${scholarship.link}" target="_blank" class="apply-btn">Apply</a>
            <button onclick='saveScholarship(${JSON.stringify(scholarship)})' class="save-btn">
                Save
            </button>
        </div>
    `;
});

function saveScholarship(scholarship) {
    let saved = JSON.parse(localStorage.getItem("savedScholarships")) || [];

    const alreadySaved = saved.some(item => item.name === scholarship.name);

    if (alreadySaved) {
        alert("Scholarship already saved!");
        return;
    }

    saved.push(scholarship);
    localStorage.setItem("savedScholarships", JSON.stringify(saved));

    alert("Scholarship saved successfully!");
}