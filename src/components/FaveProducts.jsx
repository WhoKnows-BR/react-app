import samsung from "./img/products/samsung.webp";
import ipad from "./img/products/ipad.webp";
import iphone from "./img/products/iphone.webp";
import samcharge from "./img/products/samcharge.webp"
import pixelbuds from "./img/products/pixelbuds.webp"

const Favourites = [
    {
        productName: "Generic Charger",
        img: samcharge,
        description: "A cheap charger to keep your phone topped up through the day!",
        type: "Charger",
        price: "£10",
    },
    {
        productName: "Google Pixel Buds",
        img: pixelbuds,
        description: "Bluetooth earbuds to listen to your favourite songs while on the go!",
        type: "Earphones",
        price: "£80",
    },
    {
        productName: "iPhone 17",
        img: iphone,
        description: "A modern, sleek apple-made phone that everybody wants!",
        type: "Smartphone",
        price: "£800",
    },
    {
        productName: "Samsung S26",
        img: samsung,
        description: "A flagship phone with strong processing at a premium price!",
        type: "Smartphone",
        price: "£880",
    },
    {
        productName: "iPad",
        img: ipad,
        description: "An iPad that covers all your media needs. Books. Movies. Art.",
        type: "Tablet",
        price: "£300",
    },
];

export default Favourites;
