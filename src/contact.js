export function contact() {
    const content = document.querySelector("#content");
    const contactcontent = document.createElement("div");

    const heading = document.createElement("h1");
    heading.textContent = "Contact Us";

    const address = document.createElement("p");
    address.textContent = "123 Food Street, Chennai";

    const phone = document.createElement("p");
    phone.textContent = "Phone: +91 98765 43210";

    const email = document.createElement("p");
    email.textContent = "Email: hello@goldenfork.com";

    contactcontent.appendChild(heading);
    contactcontent.appendChild(address);
    contactcontent.appendChild(phone);
    contactcontent.appendChild(email);
    content.appendChild(contactcontent);
}