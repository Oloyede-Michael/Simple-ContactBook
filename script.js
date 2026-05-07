const contactForm = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get input values
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const address = document.getElementById("address").value;

    // Create contact card
    const contactCard = document.createElement("div");
    contactCard.classList.add("contact-card");

    contactCard.innerHTML = `
        <h3>${firstName} ${lastName}</h3>
        <p><strong>📞 Phone:</strong> ${phone}</p>
        <p><strong>📧 Email:</strong> ${email}</p>
        <p><strong>🏠 Address:</strong> ${address}</p>

        <button class="delete-btn">Delete</button>
    `;

    // Delete contact
    contactCard.querySelector(".delete-btn").addEventListener("click", () => {
        contactCard.remove();
    });

    // Add to contact list
    contactList.appendChild(contactCard);

    // Reset form
    contactForm.reset();
});