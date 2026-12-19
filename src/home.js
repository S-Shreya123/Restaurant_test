import restaurantImage from "./images/restaurant.jpg";

export function home()
{
    const content = document.querySelector("#content");
    const homecontent = document.createElement("div");
    console.log(content);
    const rest = document.createElement("h1");
    rest.textContent = 'The Golden Fork';
    const image = document.createElement("img");
    image.src = restaurantImage;
    image.alt = "Restaurant interior";
    const tagline = document.createElement("h2");
    tagline.textContent = "Good food. Great company.";
    const welcome = document.createElement("p");
    welcome.textContent = "Welcome to The Golden Fork, where fresh ingredients, authentic flavours, and warm hospitality come together.";
    const secline = document.createElement("p");
    secline.textContent = "Join us for a memorable dining experience!";

    homecontent.appendChild(rest);
    homecontent.appendChild(image);
    homecontent.appendChild(tagline);
    homecontent.appendChild(welcome);
    homecontent.appendChild(secline);
    content.appendChild(homecontent);
}