import chickenTikka from "../assets/chicken-tikka.png";
import paneerTikka from "../assets/paneer-tikka.png";
import samosa from "../assets/samosa.png";
import butterChicken from "../assets/butter-chicken.png";
import dalMakhani from "../assets/dal-makhani.png";
import paneerButterMasala from "../assets/paneer-butter-masala.png";
import gulabJamun from "../assets/gulab-jamun.png";
import iceCream from "../assets/ice-cream.png";
import rasmalai from "../assets/rasmalai.png";
import frenchFries from "../assets/french-fries.png";
import garlicBread from "../assets/garlic-bread.png";
import onionRings from "../assets/onion-rings.png";

export const dishes = [
  {
    id: 1,
    name: "Chicken Tikka",
    description: "Tender chicken pieces marinated with spices and grilled.",
    mealType: "STARTER",
    cuisine: "Indian",
    type: "NON-VEG",
    image: chickenTikka,
    ingredients: [
      { name: "Chicken", quantity: "250g" },
      { name: "Yogurt", quantity: "100g" },
    ],
  },
  {
    id: 2,
    name: "Paneer Tikka",
    description: "Cottage cheese cubes marinated and grilled with spices.",
    mealType: "STARTER",
    cuisine: "Indian",
    type: "VEG",
    image: paneerTikka,
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Spices", quantity: "Mix" },
    ],
  },
  {
    id: 3,
    name: "Samosa",
    description: "Crispy fried pastry with spiced potato filling.",
    mealType: "STARTER",
    cuisine: "Indian",
    type: "VEG",
    image: samosa,
    ingredients: [
      { name: "Potato", quantity: "100g" },
      { name: "Pastry", quantity: "1 piece" },
    ],
  },
  {
    id: 4,
    name: "Butter Chicken",
    description: "Creamy tomato-based curry with tender chicken.",
    mealType: "MAIN COURSE",
    cuisine: "Indian",
    type: "NON-VEG",
    image: butterChicken,
    ingredients: [
      { name: "Chicken", quantity: "300g" },
      { name: "Butter", quantity: "50g" },
    ],
  },
  {
    id: 5,
    name: "Dal Makhani",
    description: "Slow-cooked black lentils with cream and butter.",
    mealType: "MAIN COURSE",
    cuisine: "Indian",
    type: "VEG",
    image: dalMakhani,
    ingredients: [
      { name: "Black Lentils", quantity: "200g" },
      { name: "Butter", quantity: "30g" },
    ],
  },
  {
    id: 6,
    name: "Paneer Butter Masala",
    description: "Rich tomato gravy with paneer cubes.",
    mealType: "MAIN COURSE",
    cuisine: "Indian",
    type: "VEG",
    image: paneerButterMasala,
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Cream", quantity: "50ml" },
    ],
  },
  {
    id: 7,
    name: "Gulab Jamun",
    description: "Sweet fried dumplings soaked in sugar syrup.",
    mealType: "DESSERT",
    cuisine: "Indian",
    type: "VEG",
    image: gulabJamun,
    ingredients: [
      { name: "Milk Solids", quantity: "100g" },
      { name: "Sugar Syrup", quantity: "200ml" },
    ],
  },
  {
    id: 8,
    name: "Ice Cream",
    description: "Creamy and cold dessert in various flavors.",
    mealType: "DESSERT",
    cuisine: "Indian",
    type: "VEG",
    image: iceCream,
    ingredients: [
      { name: "Milk", quantity: "100ml" },
      { name: "Sugar", quantity: "50g" },
    ],
  },
  {
  id: 9,
  name: "Rasmalai",
  description: "Soft paneer patties soaked in saffron-flavored milk.",
  mealType: "DESSERT",
  cuisine: "Indian",
  type: "VEG",
  image: require("../assets/rasmalai.png"), // replace rasgulla
  ingredients: [
    { name: "Chenna", quantity: "100g" },
    { name: "Milk", quantity: "150ml" },
    { name: "Saffron", quantity: "a few strands" },
      ],
  },
  {
    id: 10,
    name: "French Fries",
    description: "Crispy golden potato fries.",
    mealType: "SIDES",
    cuisine: "Indian",
    type: "VEG",
    image: frenchFries,
    ingredients: [
      { name: "Potatoes", quantity: "200g" },
      { name: "Oil", quantity: "For Frying" },
    ],
  },
  {
    id: 11,
    name: "Garlic Bread",
    description: "Toasted bread with garlic and butter.",
    mealType: "SIDES",
    cuisine: "Indian",
    type: "VEG",
    image: garlicBread,
    ingredients: [
      { name: "Bread", quantity: "2 slices" },
      { name: "Garlic Butter", quantity: "20g" },
    ],
  },
  {
    id: 12,
    name: "Onion Rings",
    description: "Crispy fried onion rings with seasoning.",
    mealType: "SIDES",
    cuisine: "Indian",
    type: "VEG",
    image: onionRings,
    ingredients: [
      { name: "Onion", quantity: "100g" },
      { name: "Batter", quantity: "50g" },
    ],
  },
];
