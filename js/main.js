const info_modal = document.querySelector("#info");
const buttons = document.querySelectorAll("button[data-filter]");
const closeModalBtn = document.querySelector("#info .close");

function openModal() {
    info_modal.showModal();
}

function closeModal() {
    info_modal.close();
}

buttons.forEach(function (button) {
    button.addEventListener("click", openModal);
});

closeModalBtn.addEventListener("click", closeModal);

// Nav Collapse
const nav = document.querySelector("nav div.sc");
const collapseNavBtn = document.querySelector("#collapse");
let isNavCollapsed = false;

collapseNavBtn.addEventListener("click", function () {
    isNavCollapsed = !isNavCollapsed;

    nav.style.display = isNavCollapsed ? "none" : "flex";
});

// Hide Every Section with Placeholder and their Nav Links