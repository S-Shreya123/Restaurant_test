export function menu() {
    const content = document.querySelector("#content");
    const menucontent = document.createElement("div");

    const heading = document.createElement("h1");
    heading.textContent = "Our Menu";

    const item1 = document.createElement("h2");
    item1.textContent = "Margherita Pizza";

    const desc1 = document.createElement("p");
    desc1.textContent = "Classic pizza with fresh mozzarella, basil and tomato sauce.";

    const item2 = document.createElement("h2");
    item2.textContent = "Pasta Alfredo";

    const desc2 = document.createElement("p");
    desc2.textContent = "Creamy Alfredo pasta with parmesan and herbs.";

    menucontent.appendChild(heading);
    menucontent.appendChild(item1);
    menucontent.appendChild(desc1);
    menucontent.appendChild(item2);
    menucontent.appendChild(desc2);
    content.appendChild(menucontent);
}