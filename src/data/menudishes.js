import image1 from '../assets/images/chicken-biriyani.png'
import image2 from '../assets/images/butter-chicken.png'
import image3 from '../assets/images/paneer-tikka.png'
import image4 from '../assets/images/mutton-biriyani.png'
import image5 from '../assets/images/chicken65.png'
import image6 from '../assets/images/veg-spring-rolls.png'
import image7 from '../assets/images/gobi-manchurian.png'
import image8 from '../assets/images/fish-fingers.png'
import image9 from '../assets/images/mutton-seekh-kebab.png'
import image10 from '../assets/images/hara-bhara-kebab.png'
import image11 from '../assets/images/paneer-butter-masala.png'
import image12 from '../assets/images/kadai-chicken.png'
import image14 from '../assets/images/mutton-rogan-josh.png'
import image15 from '../assets/images/chettinad-fish-curry.png'
import image16 from '../assets/images/mixed-veg-kuruma.png'
import image17 from '../assets/images/veg-biriyani.png'
import image18 from '../assets/images/jeera-rice.png'
import image19 from '../assets/images/butter-naan.png'
import image20 from '../assets/images/malabar-paratha.png'
import image21 from '../assets/images/gulab-jaman.png'
import image22 from '../assets/images/rasmalai.png'
import image23 from '../assets/images/payasam.png'

export const menu = [
  { id: 9, name: "Paneer Tikka", category: "starters", description: "Char-grilled paneer marinated in spiced yogurt", price: 220, veg: true, spicy: 2, image: image3 },
  { id: 10, name: "Chicken 65", category: "starters", description: "Crispy fried chicken tossed with curry leaves and chillies", price: 240, veg: false, spicy: 3, image: image5 },
  { id: 11, name: "Veg Spring Rolls", category: "starters", description: "Crisp rolls filled with seasoned vegetables", price: 160, veg: true, spicy: 1, image: image6 },
  { id: 12, name: "Gobi Manchurian", category: "starters", description: "Cauliflower florets in a tangy, spicy sauce", price: 180, veg: true, spicy: 2, image: image7 },
  { id: 13, name: "Fish Fingers", category: "starters", description: "Golden fried fish strips with mint dip", price: 260, veg: false, spicy: 1, image: image8 },
  { id: 14, name: "Mutton Seekh Kebab", category: "starters", description: "Minced mutton skewers grilled over charcoal", price: 300, veg: false, spicy: 3, image: image9 },
  { id: 15, name: "Hara Bhara Kebab", category: "starters", description: "Spinach and green pea patties, lightly fried", price: 170, veg: true, spicy: 1, image: image10 },

  { id: 16, name: "Butter Chicken", category: "mainCourse", description: "Tender chicken in a creamy tomato gravy", price: 320, veg: false, spicy: 1, image: image2 },
  { id: 17, name: "Paneer Butter Masala", category: "mainCourse", description: "Soft paneer cubes in a rich buttery gravy", price: 280, veg: true, spicy: 1, image: image11 },
  { id: 18, name: "Kadai Chicken", category: "mainCourse", description: "Chicken cooked with peppers and freshly ground spices", price: 330, veg: false, spicy: 3, image: image12 },
  { id: 19, name: "Mutton Rogan Josh", category: "mainCourse", description: "Slow-cooked mutton in a Kashmiri-style gravy", price: 380, veg: false, spicy: 2, image: image14 },
  { id: 20, name: "Chettinad Fish Curry", category: "mainCourse", description: "Fish simmered in a peppery coconut-free Chettinad masala", price: 350, veg: false, spicy: 3, image: image15 },
  { id: 21, name: "Mixed Veg Kurma", category: "mainCourse", description: "Seasonal vegetables in a mild coconut gravy", price: 220, veg: true, spicy: 1, image: image16 },

  { id: 22, name: "Chicken Biryani", category: "riceAndBreads", description: "Fragrant basmati rice layered with spiced chicken", price: 300, veg: false, spicy: 2, image: image1 },
  { id: 23, name: "Veg Biryani", category: "riceAndBreads", description: "Basmati rice with vegetables, herbs and whole spices", price: 240, veg: true, spicy: 2, image: image17 },
  { id: 24, name: "Mutton Biryani", category: "riceAndBreads", description: "Dum-cooked rice with tender mutton pieces", price: 380, veg: false, spicy: 2, image: image4 },
  { id: 25, name: "Jeera Rice", category: "riceAndBreads", description: "Basmati rice tempered with cumin", price: 150, veg: true, spicy: 0, image: image18 },
  { id: 26, name: "Butter Naan", category: "riceAndBreads", description: "Soft tandoor-baked bread brushed with butter", price: 50, veg: true, spicy: 0, image: image19 },
  { id: 27, name: "Malabar Parotta", category: "riceAndBreads", description: "Flaky layered bread, served hot", price: 40, veg: true, spicy: 0, image: image20 },

  { id: 28, name: "Gulab Jamun", category: "dessertsAndDrinks", description: "Warm milk dumplings soaked in sugar syrup", price: 90, veg: true, spicy: 0, image: image21 },
  { id: 29, name: "Rasmalai", category: "dessertsAndDrinks", description: "Soft cheese patties in chilled saffron milk", price: 110, veg: true, spicy: 0, image: image22 },
  { id: 30, name: "Payasam", category: "dessertsAndDrinks", description: "Traditional sweet pudding with nuts and cardamom", price: 100, veg: true, spicy: 0, image: image23 },
];

export default menu
