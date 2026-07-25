const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
});

const inputs = document.querySelectorAll("input");

inputs.forEach((input) => {
  input.addEventListener("blur", (e) => {
    const errorElements = document.querySelectorAll(
      `[data-name="${e.target.name}"]`,
    );

    if (e.target.name === "Email Address") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(e.target.value)) {
        e.target.classList.add("red-border");
        e.target.placeholder = "email@example.com";
        errorElements.forEach((errorElement) => {
          errorElement.classList.remove("non-display");
        });
      } else {
        e.target.classList.remove("red-border");
        errorElements.forEach((errorElement) => {
          errorElement.classList.add("non-display");
        });
      }
      return;
    }

    if (!e.target.value) {
      e.target.classList.add("red-border");
      e.target.placeholder = "";

      errorElements.forEach((errorElement) => {
        errorElement.classList.remove("non-display");
      });
    } else {
      e.target.classList.remove("red-border");

      errorElements.forEach((errorElement) => {
        errorElement.classList.add("non-display");
      });
    }
  });
});
