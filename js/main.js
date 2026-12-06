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