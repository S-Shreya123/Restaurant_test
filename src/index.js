import {home} from "./home.js";
import {menu} from "./menu.js";
import {contact} from "./contact.js";

const content = document.querySelector("#content");
const homepage = document.querySelector(".home");
const menupage = document.querySelector(".menu");
const contactpage = document.querySelector(".contact");

home();
homepage.addEventListener("click",()=>{
    content.innerHTML = "";
    home();
});
menupage.addEventListener("click",()=>{
    content.innerHTML = "";
    menu();
});
contactpage.addEventListener("click",()=>{
    content.innerHTML = "";
    contact();
});