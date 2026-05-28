function checkEligibility() {
    const degree = document.getElementById("degree").value.toLowerCase();
    const gender = document.getElementById("gender").value.toLowerCase();
    const marks = parseInt(document.getElementById("marks").value);
    const category = document.getElementById("category").value.toLowerCase();
    const income = parseInt(document.getElementById("income").value);

    let result = "";

    // NSP
    if (degree.includes("engineering") && marks >= 75 && income <= 250000) {
        result += "✅ NSP Scholarship<br>";
    }

    // AICTE Pragati
    if (gender === "female" && marks >= 70 && income <= 300000) {
        result += "✅ AICTE Pragati Scholarship<br>";
    }

    // UGC
    if (
        (degree.includes("engineering") ||
         degree.includes("bsc") ||
         degree.includes("btech")) &&
        marks >= 85
    ) {
        result += "✅ UGC Scholarship<br>";
    }

    // Reserved category support
    if (
        (category === "sc" || category === "st" || category === "obc") &&
        income <= 200000
    ) {
        result += "✅ Reserved Category Scholarship<br>";
    }

    if (result === "") {
        result = "❌ No matching scholarships found";
    }

    document.getElementById("result").innerHTML = result;
}