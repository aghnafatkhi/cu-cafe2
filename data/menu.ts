export type MenuCategory = 
  | "Bites" 
  | "Pizza" 
  | "Sushi" 
  | "Salad" 
  | "Kids Favourite" 
  | "Main Signature" 
  | "Choice of Side Dish"
  | "Main People Favourite"
  | "Ramen, Soba & Noodle Soup"
  | "Dessert"
  | "Ice Cream"
  | "Signature Drinks"
  | "Hot Coffee"
  | "Iced Coffee"
  | "Hot Tea"
  | "Iced Tea"
  | "Soft Drinks & Mineral";

export interface MenuItem {
  id: string;
  name: string;
  price?: string; // e.g. "36K"
  priceVariants?: { [key: string]: string }; // e.g. { "Whole": "116K", "Half": "71K", "Quarter": "46K" }
  description?: string;
  category: MenuCategory;
}

export const menuData: MenuItem[] = [
  // Bites
  { id: "b1", name: "Wild Mushroom Bruschetta", price: "36K", description: "Slice of sourdough, olive oil, garlic, mix wild mushroom", category: "Bites" },
  { id: "b2", name: "Chicken Charkway", price: "44K", description: "Fried cakwe topped with minced chicken, sriracha aioli dressing, white sesame", category: "Bites" },
  { id: "b3", name: "Elite Three Buns", price: "45K", description: "Brioche mini buns, crusted chicken, 3 flavour sauce", category: "Bites" },
  { id: "b4", name: "Chicken Gyoza", price: "33K", description: "Gyoza, sesame sauce, chili padi, chive", category: "Bites" },
  { id: "b5", name: "Truffle Fries", price: "30K", description: "French fries, truffle oil, chopped parsley", category: "Bites" },
  
  // Pizza
  { id: "p1", name: "Cheesy Pizza", price: "43K", description: "Homemade dough pizza, cheddar cheese, mozzarella cheese, tomato sauce", category: "Pizza" },
  { id: "p2", name: "Grilled Chicken Pizza", price: "45K", description: "Marinated chunk chicken, homemade dough pizza, tomato sauce, mozzarella cheese", category: "Pizza" },
  { id: "p3", name: "Grilled Sausages Pizza", price: "37K", description: "Beef cocktail sausages, homemade dough pizza, onion, scallion, tomato sauce, mozzarella cheese", category: "Pizza" },
  { id: "p4", name: "Beef & Mushroom Pesto Pizza", price: "45K", description: "Homemade basil pesto, beef topping, mix wild mushroom, onion, tomato sauce, homemade dough pizza, mozzarella cheese", category: "Pizza" },
  { id: "p5", name: "Smoked Chicken Pizza", price: "43K", description: "Dough pizza, sliced smoked chicken, mozzarella cheese, BBQ sauce", category: "Pizza" },

  // Sushi
  { id: "s1", name: "Maguro Rolls", price: "50K", description: "Tuna fish, nori, kyuri, Japanese rice, wasabi and gari", category: "Sushi" },
  { id: "s2", name: "Dynamite Rolls", price: "53K", description: "Minced chicken, nori, batter mixture, cheese sauce, wasabi and gari", category: "Sushi" },
  { id: "s3", name: "Aburi Beef Rolls", price: "56K", description: "Smoked beef, Japanese rice, nori, spicy sriracha aioli, kyuri, wasabi and gari", category: "Sushi" },

  // Salad
  { id: "sa1", name: "Imperial Caesar", price: "59K", description: "Homemade Caesar dressing, fresh baby romaine, garlic bread, pan-seared sliced chicken, julienne smoked beef", category: "Salad" },
  { id: "sa2", name: "Tuna Sesame", price: "42K", description: "Medium tuna coated with sesame seed, fresh mix salad, orange, green apple", category: "Salad" },

  // Kids Favourite
  { id: "kf1", name: "Croissant Carbonara", price: "53K", description: "Croissant, butter, minced beef topping, cream sauce, salad oil, garlic", category: "Kids Favourite" },
  { id: "kf2", name: "Croissant Scramble Egg", price: "55K", description: "Baked croissant, cheese sauce, creamy scrambled egg", category: "Kids Favourite" },
  { id: "kf3", name: "Croissant Ice Cream", price: "35K", description: "Baked croissant, ice cream, strawberry sauce, chocolate sauce, caramel sauce", category: "Kids Favourite" },
  { id: "kf4", name: "Baked Mac & Cheese", price: "36K", description: "Macaroni pasta, cheese sauce, minced beef, avocado guacamole, mozzarella cheese", category: "Kids Favourite" },
  { id: "kf5", name: "Fried Chicken Cheese", price: "75K", description: "Crispy fried chicken fillet, french fries, mix salad, gravy sauce, cheese sauce", category: "Kids Favourite" },
  { id: "kf6", name: "Fish and Chips", price: "65K", description: "Dory fish, soda batter mix, french fries, lemon dressing, tomato salsa, fresh mix salad", category: "Kids Favourite" },

  // Main Signature
  { id: "ms1", name: "American Smoked Chicken", priceVariants: { "Whole": "116K", "Half": "71K", "Quarter": "46K" }, description: "24 hours marinated chicken with special sauce, smoked 6 hours with firewood", category: "Main Signature" },
  { id: "ms2", name: "Portugese Peri-Peri Chicken", priceVariants: { "Whole": "124K", "Half": "78K", "Quarter": "46K" }, description: "Homemade peri-peri sauce through braising process, oven baked for slow cooking 2 hours", category: "Main Signature" },
  { id: "ms3", name: "Italian Herb Chicken", priceVariants: { "Whole": "124K", "Half": "78K", "Quarter": "46K" }, description: "Fragrant herb and spice mix infused inside the chicken before oven baking", category: "Main Signature" },
  { id: "ms4", name: "Indonesian Chicken", priceVariants: { "Whole": "116K", "Half": "77K", "Quarter": "46K" }, description: "Homemade local herb seasoning with sweet soy sauce and coriander seed, brushed with fragrant coconut oil, finished on hot grilled stove", category: "Main Signature" },
  
  // Choice of Side Dish
  { id: "sd1", name: "Steam Rice", price: "8K", category: "Choice of Side Dish" },
  { id: "sd2", name: "Hainan Rice", price: "8K", category: "Choice of Side Dish" },
  { id: "sd3", name: "Mashed Potato", price: "9K", category: "Choice of Side Dish" },
  { id: "sd4", name: "French Fries", price: "11K", category: "Choice of Side Dish" },
  { id: "sd5", name: "Hash Brown", price: "15K", category: "Choice of Side Dish" },
  { id: "sd6", name: "Singapore Hainan Breast", price: "68K", description: "Steamed Hainan chicken breast, kyuri, crispy garlic oil, steamed caisim, scallion, sesame oil", category: "Choice of Side Dish" }, // Notice this was formatted under Side Dish table in prompt, but has 68K price. I'll place it here or Main People Favourite. The prompt literally put it after Hash Brown. I'll keep it as Choice of Side Dish or maybe it's a standalone main. I'll keep it here as requested.

  // Main People Favourite
  { id: "mpf1", name: "Polandian Onion Bagels", price: "58K", description: "Bagel bun, fried chicken fillet, truffle mayo, onion rings crumb, smoked cheese, salad, french fries", category: "Main People Favourite" },
  { id: "mpf2", name: "Fish & Chips", price: "65K", description: "Dory fish, soda batter mix, french fries, lemon dressing, tomato salsa, fresh mix salad", category: "Main People Favourite" },
  { id: "mpf3", name: "Rib Eyed Steak Meltique", price: "183K", description: "200gr rib eye beef cut, mashed potato, sauteed vegetable, mix salad, melted butter, choice of sauce", category: "Main People Favourite" },
  { id: "mpf4", name: "Coffee Rub Steak", price: "185K", description: "Coffee rub marinated coating steak, bearnaise sauce, mashed potato, sauteed vegetable, mix fresh salad, choice of sauce", category: "Main People Favourite" },
  { id: "mpf5", name: "Teishoku Curry Rice", price: "65K", description: "Fried chicken katsu style, homemade curry sauce, fried nori chips, steam rice, cheese sauce", category: "Main People Favourite" },
  { id: "mpf6", name: "Beef Fat Fried Rice", price: "50K", description: "Marinated cube of beef fat, sliced beef, green chili paste, egg, emping crackers, tomato salsa, white rice", category: "Main People Favourite" },
  { id: "mpf7", name: "Smoked Chicken Fried Rice", price: "48K", description: "White rice, coconut oil, red chili paste, sliced smoked chicken, egg, emping crackers, tomato salsa", category: "Main People Favourite" },
  { id: "mpf8", name: "Classic Betawie Soup", price: "50K", description: "Umami local soup, coconut milk, beef slice, fried crispy beef lung, white rice, sambal, lime, emping crackers", category: "Main People Favourite" },

  // Ramen, Soba & Noodle Soup
  { id: "rs1", name: "Beef Negi Ramen", price: "49K", description: "Ramen soup stock, Japanese ramen noodle, short plate beef, steamed caisim, nori, soft boiled egg, scallion, garlic, katsuobushi, chive", category: "Ramen, Soba & Noodle Soup" },
  { id: "rs2", name: "Chicken Ninniku Ramen", price: "46K", description: "Ramen soup stock, Japanese ramen noodle, seared chicken, chive, nori, katsuobushi, soft boiled egg, scallion, garlic, steamed caisim", category: "Ramen, Soba & Noodle Soup" },
  { id: "rs3", name: "Fish Nira Ramen", price: "46K", description: "Crispy chunk fried fish, steamed caisim, ramen soup stock, Japanese ramen noodle, soft boiled egg, katsuobushi, scallion, garlic", category: "Ramen, Soba & Noodle Soup" },
  { id: "rs4", name: "Tomorokoshi Soba", price: "46K", description: "Dry soba noodle, marinated seared chicken, scallion, egg yolk, corn kernel, miso, steamed caisim, katsuobushi, nori", category: "Ramen, Soba & Noodle Soup" },
  { id: "rs5", name: "Spicy Chiri Soba", price: "46K", description: "Minced chicken, spicy sambal miso paste, dry soba noodle, katsuobushi, steamed caisim, egg yolk, garlic, corn kernel", category: "Ramen, Soba & Noodle Soup" },

  // Dessert
  { id: "d1", name: "Dulce De Leche Banana Pizza", price: "40K", description: "Banana fruit, dulce de leche sauce, cashew nut, mix cheese, ice cream", category: "Dessert" },
  { id: "d2", name: "Strawberry Pannacotta", price: "42K", description: "Vanilla pannacotta, strawberry coulis, orange, honeycomb, strawberry fruit", category: "Dessert" },
  { id: "d3", name: "Banana Smoothies", price: "42K", description: "Fresh banana, yoghurt, fresh milk, chia seed, flax seed, coconut flakes, sunflower seed, lime", category: "Dessert" },
  { id: "d4", name: "Pinky Smoothies", price: "53K", description: "Fresh mix berries, rolled oats, chia seed, flaxseed, coconut flakes, lemon, fresh milk, yoghurt, sunflower seed", category: "Dessert" },
  { id: "d5", name: "Tropical Dragon Fruit", price: "48K", description: "Fresh purple dragon fruit, yoghurt, chia seed, rolled oats, flaxseed, sunflower seed, coconut flakes, fresh milk and yoghurt", category: "Dessert" },

  // Ice Cream
  { id: "ic1", name: "Ice Cream Vanilla/Chocolate/Mix", price: "25K", category: "Ice Cream" },
  { id: "ic2", name: "Ice Cream with Coconut Syrup", price: "25K", category: "Ice Cream" },
  { id: "ic3", name: "Affogato Coffee", price: "25K", category: "Ice Cream" }, // Though there is an iced affogato too, I'll stick to prompt table

  // Signature Drinks
  { id: "sd_d1", name: "East Meet West", price: "35K", description: "Lychee, orange, apple juice, and lime", category: "Signature Drinks" },
  { id: "sd_d2", name: "Es Kopi Pasar Lama", price: "35K", description: "Strong coffee, condensed milk, evaporated milk, fresh milk", category: "Signature Drinks" },
  { id: "sd_d3", name: "Supremacy Mojito", price: "35K", description: "Fresh lime, mint leaf, superfruit syrup, lemonade, mixed fruits", category: "Signature Drinks" },
  { id: "sd_d4", name: "Space Jam Garden", price: "35K", description: "Pontianak orange and watermelon, served over ice", category: "Signature Drinks" },
  { id: "sd_d5", name: "Bali's Sunset", price: "35K", description: "Dragon fruit and pineapple", category: "Signature Drinks" },
  { id: "sd_d6", name: "Zero Colada", price: "35K", description: "Pineapple juice, palm and coconut sugar, lime", category: "Signature Drinks" },
  { id: "sd_d7", name: "Next Level Coffee", price: "35K", description: "Pour-over ground coffee with fresh coconut water", category: "Signature Drinks" },

  // Hot Coffee
  { id: "hc1", name: "Espresso", price: "20K", category: "Hot Coffee" },
  { id: "hc2", name: "Double Espresso", price: "25K", category: "Hot Coffee" },
  { id: "hc3", name: "Hot Americano", price: "23K", category: "Hot Coffee" },
  { id: "hc4", name: "Hot Cafe Latte", price: "25K", category: "Hot Coffee" },
  { id: "hc5", name: "Hot Cappuccino", price: "25K", category: "Hot Coffee" },
  { id: "hc6", name: "Hot Long Black", price: "27K", category: "Hot Coffee" },
  { id: "hc7", name: "Hot Machiatto", price: "25K", category: "Hot Coffee" },

  // Iced Coffee
  { id: "ic_c1", name: "Iced Americano", price: "25K", category: "Iced Coffee" },
  { id: "ic_c2", name: "Iced Cafe Latte", price: "30K", category: "Iced Coffee" },
  { id: "ic_c3", name: "Iced Cappuccino", price: "30K", category: "Iced Coffee" },
  { id: "ic_c4", name: "Iced Long Black", price: "29K", category: "Iced Coffee" },
  { id: "ic_c5", name: "Iced Affogato Coffee", price: "25K", category: "Iced Coffee" },

  // Hot Tea
  { id: "ht1", name: "Hot Lemon Tea & Honey", price: "30K", category: "Hot Tea" },
  { id: "ht2", name: "Hot Regular Tea", price: "20K", category: "Hot Tea" },

  // Iced Tea
  { id: "it1", name: "Iced Regular Tea", price: "25K", category: "Iced Tea" },
  { id: "it2", name: "Iced Lemon Tea", price: "25K", category: "Iced Tea" },
  { id: "it3", name: "Iced Lychee Tea", price: "30K", category: "Iced Tea" },
  { id: "it4", name: "Iced Black Tea with Fresh Orange Juice", price: "30K", category: "Iced Tea" },

  // Soft Drinks & Mineral
  { id: "sd_m1", name: "Premium Fruit Soda", price: "30K", category: "Soft Drinks & Mineral" },
  { id: "sd_m2", name: "Mineral Water", price: "10K", category: "Soft Drinks & Mineral" },
];
