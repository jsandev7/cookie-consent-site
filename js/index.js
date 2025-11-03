const modal = document.querySelector(".modal");
const modalCloseBtn = document.querySelector(".modal-close-btn");

setTimeout(function () {
  console.log("Modal opened")
  modal.style.display = "inline"
}, 1500)

modalCloseBtn.addEventListener( 'click', () => {
  modal.style.display = "none"
});

const consentForm = document.querySelector("#consent-form")

consentForm.addEventListener( 'submit', (e) => {
  e.preventDefault();
})