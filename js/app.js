function updateStatus(id, status) {
    document.getElementById(id).innerText = status;
    localStorage.setItem(id, status);
}

window.onload = function () {
    const statuses = ["status1", "status2", "status3"];

    statuses.forEach((id) => {
        const savedStatus = localStorage.getItem(id);

        if (savedStatus) {
            document.getElementById(id).innerText = savedStatus;
        }
    });
};