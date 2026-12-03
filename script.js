const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");

menuButton.addEventListener("click", function () {
  navigation.classList.toggle("is-open");

  const isOpen = navigation.classList.contains("is-open");
  menuButton.setAttribute("aria-expanded", isOpen);
});
const bookingForm = document.querySelector("#booking-form");
const confirmation = document.querySelector("#booking-confirmation");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let valid = true;

    const fields = [
      { id: "namn", message: "Fyll i ditt namn" },
      { id: "epost", message: "Fyll i en giltig e-postadress" },
      { id: "datum", message: "Välj ett datum" },
      { id: "antal", message: "Ange antal personer (1–8)" },
    ];

    fields.forEach(function (item) {
      const field = document.getElementById(item.id);
      const oldError = field.nextElementSibling;

      if (oldError && oldError.classList.contains("error-message")) {
        oldError.remove();
      }

      field.classList.remove("input-error");

      if (!field.checkValidity()) {
        valid = false;
        field.classList.add("input-error");

        const error = document.createElement("p");
        error.className = "error-message";
        error.textContent = item.message;
        field.insertAdjacentElement("afterend", error);
      }
    });

    if (valid) {
      const namn = document.querySelector("#namn").value;
      const epost = document.querySelector("#epost").value;
      const datum = document.querySelector("#datum").value;
      const tid = document.querySelector("#tid").value;
      const antal = document.querySelector("#antal").value;

      bookingForm.hidden = true;
      confirmation.hidden = false;

      confirmation.textContent =
        `Tack ${namn}! Vi har tagit emot din bokning för ${antal} personer ` +
        `den ${datum} kl ${tid}. Du får en bekräftelse på ${epost}.`;
    }
  });
}
