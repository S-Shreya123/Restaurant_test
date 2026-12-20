/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/images/restaurant.jpg"
/*!***********************************!*\
  !*** ./src/images/restaurant.jpg ***!
  \***********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"cfc6e81146257cb1e1ee.jpg\";\n\n//# sourceURL=webpack://restaurant/./src/images/restaurant.jpg?\n}");

/***/ },

/***/ "./src/contact.js"
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   contact: () => (/* binding */ contact)\n/* harmony export */ });\nfunction contact() {\n    const content = document.querySelector(\"#content\");\n    const contactcontent = document.createElement(\"div\");\n\n    const heading = document.createElement(\"h1\");\n    heading.textContent = \"Contact Us\";\n\n    const address = document.createElement(\"p\");\n    address.textContent = \"123 Food Street, Chennai\";\n\n    const phone = document.createElement(\"p\");\n    phone.textContent = \"Phone: +91 98765 43210\";\n\n    const email = document.createElement(\"p\");\n    email.textContent = \"Email: hello@goldenfork.com\";\n\n    contactcontent.appendChild(heading);\n    contactcontent.appendChild(address);\n    contactcontent.appendChild(phone);\n    contactcontent.appendChild(email);\n    content.appendChild(contactcontent);\n}\n\n//# sourceURL=webpack://restaurant/./src/contact.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   home: () => (/* binding */ home)\n/* harmony export */ });\n/* harmony import */ var _images_restaurant_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/restaurant.jpg */ \"./src/images/restaurant.jpg\");\n\n\nfunction home()\n{\n    const content = document.querySelector(\"#content\");\n    const homecontent = document.createElement(\"div\");\n    console.log(content);\n    const rest = document.createElement(\"h1\");\n    rest.textContent = 'The Golden Fork';\n    const image = document.createElement(\"img\");\n    image.src = _images_restaurant_jpg__WEBPACK_IMPORTED_MODULE_0__;\n    image.alt = \"Restaurant interior\";\n    const tagline = document.createElement(\"h2\");\n    tagline.textContent = \"Good food. Great company.\";\n    const welcome = document.createElement(\"p\");\n    welcome.textContent = \"Welcome to The Golden Fork, where fresh ingredients, authentic flavours, and warm hospitality come together.\";\n    const secline = document.createElement(\"p\");\n    secline.textContent = \"Join us for a memorable dining experience!\";\n\n    homecontent.appendChild(rest);\n    homecontent.appendChild(image);\n    homecontent.appendChild(tagline);\n    homecontent.appendChild(welcome);\n    homecontent.appendChild(secline);\n    content.appendChild(homecontent);\n}\n\n//# sourceURL=webpack://restaurant/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _contact_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contact.js */ \"./src/contact.js\");\n\n\n\n\nconst content = document.querySelector(\"#content\");\nconst homepage = document.querySelector(\".home\");\nconst menupage = document.querySelector(\".menu\");\nconst contactpage = document.querySelector(\".contact\");\n\n(0,_home_js__WEBPACK_IMPORTED_MODULE_0__.home)();\nhomepage.addEventListener(\"click\",()=>{\n    content.innerHTML = \"\";\n    (0,_home_js__WEBPACK_IMPORTED_MODULE_0__.home)();\n});\nmenupage.addEventListener(\"click\",()=>{\n    content.innerHTML = \"\";\n    (0,_menu_js__WEBPACK_IMPORTED_MODULE_1__.menu)();\n});\ncontactpage.addEventListener(\"click\",()=>{\n    content.innerHTML = \"\";\n    (0,_contact_js__WEBPACK_IMPORTED_MODULE_2__.contact)();\n});\n\n//# sourceURL=webpack://restaurant/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   menu: () => (/* binding */ menu)\n/* harmony export */ });\nfunction menu() {\n    const content = document.querySelector(\"#content\");\n    const menucontent = document.createElement(\"div\");\n\n    const heading = document.createElement(\"h1\");\n    heading.textContent = \"Our Menu\";\n\n    const item1 = document.createElement(\"h2\");\n    item1.textContent = \"Margherita Pizza\";\n\n    const desc1 = document.createElement(\"p\");\n    desc1.textContent = \"Classic pizza with fresh mozzarella, basil and tomato sauce.\";\n\n    const item2 = document.createElement(\"h2\");\n    item2.textContent = \"Pasta Alfredo\";\n\n    const desc2 = document.createElement(\"p\");\n    desc2.textContent = \"Creamy Alfredo pasta with parmesan and herbs.\";\n\n    menucontent.appendChild(heading);\n    menucontent.appendChild(item1);\n    menucontent.appendChild(desc1);\n    menucontent.appendChild(item2);\n    menucontent.appendChild(desc2);\n    content.appendChild(menucontent);\n}\n\n//# sourceURL=webpack://restaurant/./src/menu.js?\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ const __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	const cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	const module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => {
/******/ 	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ };
/******/ 
/******/ /* webpack/runtime/publicPath */
/******/ (() => {
/******/ 	let scriptUrl;
/******/ 	if (typeof import.meta.url === "string") scriptUrl = import.meta.url
/******/ 	// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 	// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 	if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 	__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ })();
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 
