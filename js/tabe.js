function openTab(evt, tabName) {
    let tabContent = document.querySelectorAll(".tab-content");
    let tabBtn = document.querySelectorAll(".tab-btn");

    tabContent.forEach(tab => {
        tab.style.display = "none";
    });

    tabBtn.forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.classList.add("active");
}

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("metro2033").style.display = "block";
});