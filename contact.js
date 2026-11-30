const contactForm = document.getElementById("contactForm");
const formResult = document.getElementById("form-result");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    //!!!EMPTY FIELD MESSAGE!!!//
    if (!name || !email || !subject || !message) {

        formResult.style.color = "#e05040";
        formResult.textContent = "Please complete all of the required fields.";

        return;
    }

    //!!!EMAIL VALIDATION!!!//
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formResult.style.color = "#e05040";
        formResult.textContent = "Please enter a real valid email address.";

        return;
    }

    //!!!VALID EMAIL MESSAGE!!!//
    formResult.style.color = "#45a59d";
    formResult.textContent =
        "Thank you, " + name + "! Your message has been sent to the sea successfully!";

    contactForm.reset();

});
