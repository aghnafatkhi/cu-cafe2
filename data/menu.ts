export const MENU_CATEGORIES = [
  "Main Signature",
  "Steak & Beef",
  "Grill / Indonesian",
  "Fried Rice",
  "Pasta",
  "Ramen, Soba & Noodle",
  "Noodle Family",
  "Homemade Pizza",
  "Nori Rolls",
  "Soup",
  "Salad & Vegetable",
  "Sandwich & Burger",
  "Open Toast",
  "Appetizer",
  "Snack Bites & Mix Platter",
  "Kids Meals",
  "Kids Favourite",
  "Side Dish",
  "Dessert",
  "Ice Cream",
  "Signature Drinks",
  "Hot Coffee",
  "Iced Coffee",
  "Hot Tea",
  "Iced Tea",
  "Soft Drinks & Mineral",
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export interface MenuItemAddon {
  name: string;
  price: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price?: string;
  priceVariants?: Record<string, string>;
  description?: string;
  addons?: MenuItemAddon[];
  options?: string[];
  note?: string;
}

export const menuData: MenuItem[] = [
  // ==========================================
  // 01. MAIN SIGNATURE
  // ==========================================
  {
    id: "portuguese-peri-peri-chicken",
    name: "Portuguese Peri Peri Chicken",
    category: "Main Signature",
    priceVariants: { "Whole": "130K", "Half": "85K", "Quarter": "57K" },
    description: "Ayam dimarinasi selama 24 jam dengan saus peri-peri khas.",
  },
  {
    id: "italian-herb-chicken",
    name: "Italian Herb Chicken",
    category: "Main Signature",
    priceVariants: { "Whole": "130K", "Half": "85K", "Quarter": "57K" },
    description: "Ayam dengan campuran herbs dan spices, kemudian dipanggang.",
  },
  {
    id: "american-smoked-chicken",
    name: "American Smoked Chicken",
    category: "Main Signature",
    priceVariants: { "Whole": "120K", "Half": "80K", "Quarter": "53.5K" },
    description: "Ayam dimarinasi 24 jam lalu diasap selama sekitar 6 jam menggunakan kayu bakar.",
  },
  {
    id: "indonesian-chicken",
    name: "Indonesian Chicken",
    category: "Main Signature",
    priceVariants: { "Whole": "120K", "Half": "80K", "Quarter": "53.5K" },
    description: "Ayam dengan bumbu rempah lokal, kecap manis, ketumbar dan minyak kelapa sebelum dipanggang.",
  },

  // ==========================================
  // 02. STEAK & BEEF
  // ==========================================
  {
    id: "rib-eyed-steak-meltique",
    name: "Rib Eyed Steak Meltique",
    category: "Steak & Beef",
    price: "195K",
    description: "200gr rib eye, mashed potato, sautéed vegetables, fresh salad, melted butter dan pilihan saus.",
    options: ["Pilihan saus: BBQ Sauce, Black Pepper, Mushroom Creamy, Lemon Butter, Cheese, Mushroom Gravy (Extra Sauce +15K)"],
  },
  {
    id: "coffee-rub-steak",
    name: "Coffee Rub Steak",
    category: "Steak & Beef",
    price: "190K",
    description: "Steak dengan coffee rub, mashed potato, sayuran, salad dan pilihan saus.",
    options: ["Pilihan saus: BBQ Sauce, Black Pepper, Mushroom Creamy, Lemon Butter, Cheese, Mushroom Gravy (Extra Sauce +15K)"],
  },
  {
    id: "sirloin-steak-meltique",
    name: "Sirloin Steak Meltique",
    category: "Steak & Beef",
    price: "195K",
    description: "Sirloin meltique, mashed potato, sayuran, salad dan pilihan saus.",
    options: ["Pilihan saus: BBQ Sauce, Black Pepper, Mushroom Creamy, Lemon Butter, Cheese, Mushroom Gravy (Extra Sauce +15K)"],
  },

  // ==========================================
  // 03. GRILL / INDONESIAN
  // ==========================================
  {
    id: "grilled-ribs-cabe-ijo",
    name: "Grilled Ribs Cabe Ijo",
    category: "Grill / Indonesian",
    price: "125K",
    description: "Grilled ribs dengan sambal cabai hijau, emping, nasi Hainan dan clear soup.",
  },
  {
    id: "daging-bakar-sambal-matah",
    name: "Daging Bakar Sambal Matah",
    category: "Grill / Indonesian",
    price: "57.5K",
    description: "Daging sapi panggang dengan sambal matah, watercress dan acar.",
  },

  // ==========================================
  // 04. FRIED RICE
  // ==========================================
  {
    id: "prawn-fried-rice",
    name: "Prawn Fried Rice",
    category: "Fried Rice",
    price: "55K",
  },
  {
    id: "butter-chicken-fried-rice",
    name: "Butter Chicken Fried Rice",
    category: "Fried Rice",
    price: "47.5K",
  },
  {
    id: "sambal-matah-fried-rice",
    name: "Sambal Matah Fried Rice",
    category: "Fried Rice",
    price: "40K",
  },
  {
    id: "smoked-chicken-fried-rice",
    name: "Smoked Chicken Fried Rice",
    category: "Fried Rice",
    price: "52.5K",
  },
  {
    id: "ngohiong-fried-rice",
    name: "Ngohiong Fried Rice",
    category: "Fried Rice",
    price: "40K",
  },
  {
    id: "oxtail-fried-rice",
    name: "Oxtail Fried Rice",
    category: "Fried Rice",
    price: "75K",
  },
  {
    id: "beef-fat-fried-rice",
    name: "Beef Fat Fried Rice",
    category: "Fried Rice",
    price: "57.5K",
  },
  {
    id: "tomyam-fried-rice",
    name: "Tomyam Fried Rice",
    category: "Fried Rice",
    price: "50K",
  },
  {
    id: "nasi-goreng-aceh",
    name: "Nasi Goreng Aceh",
    category: "Fried Rice",
    price: "50K",
  },
  {
    id: "sambal-roa-fried-rice",
    name: "Sambal Roa Fried Rice",
    category: "Fried Rice",
    price: "50K",
  },
  {
    id: "padang-fried-rice",
    name: "Padang Fried Rice",
    category: "Fried Rice",
    price: "48K",
  },
  {
    id: "teri-kacang-fried-rice",
    name: "Teri Kacang Fried Rice",
    category: "Fried Rice",
    price: "49K",
  },
  {
    id: "balachan-fried-rice",
    name: "Balachan Fried Rice",
    category: "Fried Rice",
    price: "65K",
  },
  {
    id: "japanese-hamburg-fried-rice",
    name: "Japanese Hamburg Fried Rice",
    category: "Fried Rice",
    price: "80K",
  },

  // ==========================================
  // 05. PASTA
  // ==========================================
  {
    id: "pasta-carbonara",
    name: "Pasta Carbonara",
    category: "Pasta",
    price: "69K",
    description: "Saus krim, smoked beef/beef sausage dan parmesan. Pilihan pasta: Spaghetti atau Penne.",
  },
  {
    id: "pasta-aglio-olio",
    name: "Aglio Olio",
    category: "Pasta",
    price: "68K",
    description: "Bawang putih, olive oil, parmesan dan chili padi. Pilihan pasta: Spaghetti atau Penne.",
  },
  {
    id: "pasta-chicken-pesto",
    name: "Chicken Pesto",
    category: "Pasta",
    price: "68K",
    description: "Basil pesto, ayam dan parmesan. Pilihan pasta: Spaghetti atau Penne.",
  },
  {
    id: "pasta-bolognese-beef",
    name: "Bolognese Beef",
    category: "Pasta",
    price: "68K",
    description: "Saus bolognese, minced beef dan parmesan. Pilihan pasta: Spaghetti atau Penne.",
  },

  // ==========================================
  // 06. RAMEN, SOBA & NOODLE
  // ==========================================
  {
    id: "chicken-ninniku-ramen",
    name: "Chicken Ninniku Ramen",
    category: "Ramen, Soba & Noodle",
    price: "50K",
  },
  {
    id: "tomyam-ramen",
    name: "Tomyam Ramen",
    category: "Ramen, Soba & Noodle",
    price: "47K",
  },
  {
    id: "katsu-curry-ramen",
    name: "Katsu Curry Ramen",
    category: "Ramen, Soba & Noodle",
    price: "46K",
  },
  {
    id: "fish-nira-ramen",
    name: "Fish Nira Ramen",
    category: "Ramen, Soba & Noodle",
    price: "46K",
  },
  {
    id: "beef-negi-ramen",
    name: "Beef Negi Ramen",
    category: "Ramen, Soba & Noodle",
    price: "49K",
  },
  {
    id: "spicy-chiri-soba",
    name: "Spicy Chiri Soba",
    category: "Ramen, Soba & Noodle",
    price: "46K",
  },
  {
    id: "tomorokoshi-soba",
    name: "Tomorokoshi Soba",
    category: "Ramen, Soba & Noodle",
    price: "46K",
  },
  {
    id: "mie-goreng-sambal-roa",
    name: "Mie Goreng Sambal Roa",
    category: "Ramen, Soba & Noodle",
    price: "70K",
  },
  {
    id: "mie-goreng-aceh",
    name: "Mie Goreng Aceh",
    category: "Ramen, Soba & Noodle",
    price: "70K",
  },
  {
    id: "beef-rice-noodle",
    name: "Beef Rice Noodle",
    category: "Ramen, Soba & Noodle",
    price: "55K",
  },

  // ==========================================
  // 07. NOODLE FAMILY
  // ==========================================
  {
    id: "bakmi-dry-noodle",
    name: "Bakmi Dry Noodle",
    category: "Noodle Family",
    price: "35K",
    addons: [
      { name: "Charsiu Chicken", price: "12K" },
      { name: "Crispy Fish", price: "11K" },
      { name: "Mushroom", price: "10K" },
    ],
  },

  // ==========================================
  // 08. HOMEMADE PIZZA
  // ==========================================
  {
    id: "beef-mushroom-pesto-pizza",
    name: "Beef & Mushroom Pesto Pizza",
    category: "Homemade Pizza",
    price: "63.5K",
    description: "Basil pesto, homemade dough, tomato sauce, mozzarella, beef topping dan mushroom.",
    note: "Additional Extra Cheese +20K",
  },
  {
    id: "sambal-roa-pizza",
    name: "Sambal Roa Pizza",
    category: "Homemade Pizza",
    price: "57K",
    description: "Homemade dough, mozzarella, tomato sauce, katsuobushi dan sambal roa.",
    note: "Additional Extra Cheese +20K",
  },
  {
    id: "basil-tuna-pizza",
    name: "Basil Tuna Pizza",
    category: "Homemade Pizza",
    price: "57K",
    description: "Homemade dough, mozzarella, basil leaf, tomato sauce dan tuna.",
    note: "Additional Extra Cheese +20K",
  },
  {
    id: "cheesy-pizza",
    name: "Cheesy Pizza",
    category: "Homemade Pizza",
    price: "57K",
    description: "Homemade dough, mozzarella dan tomato sauce.",
    note: "Additional Extra Cheese +20K",
  },
  {
    id: "grilled-chicken-pizza",
    name: "Grilled Chicken Pizza",
    category: "Homemade Pizza",
    price: "57K",
    description: "Marinated chicken, homemade dough, tomato sauce dan mozzarella.",
    note: "Additional Extra Cheese +20K",
  },
  {
    id: "smoked-chicken-pizza",
    name: "Smoked Chicken Pizza",
    category: "Homemade Pizza",
    price: "57K",
    description: "Homemade dough, tomato sauce, mozzarella, smoked chicken dan BBQ sauce.",
    note: "Additional Extra Cheese +20K",
  },
  {
    id: "dulce-de-leche-banana-pizza",
    name: "Dulce De Leche Banana",
    category: "Homemade Pizza",
    price: "53.5K",
    description: "Homemade dough, caramel/dulce de leche, vanilla ice cream, nuts, cinnamon dan banana.",
    note: "Additional Extra Cheese +20K",
  },
  {
    id: "grilled-sausaged-pizza",
    name: "Grilled Sausaged Pizza",
    category: "Homemade Pizza",
    price: "53.5K",
    description: "Beef cocktail sausage, homemade dough, onion, tomato sauce dan mozzarella.",
    note: "Additional Extra Cheese +20K",
  },

  // ==========================================
  // 09. NORI ROLLS
  // ==========================================
  {
    id: "aburi-beef-rolls",
    name: "Aburi Beef Rolls",
    category: "Nori Rolls",
    price: "56K",
    description: "Smoked beef, Japanese rice, nori dan spicy sauce.",
  },
  {
    id: "dynamite-rolls",
    name: "Dynamite Rolls",
    category: "Nori Rolls",
    price: "53K",
    description: "Minced chicken, nori, batter mixture dan cheese sauce.",
  },
  {
    id: "maguro-rolls",
    name: "Maguro Rolls",
    category: "Nori Rolls",
    price: "50K",
    description: "Tuna, nori, Japanese rice, wasabi dan gari.",
  },
  {
    id: "smoked-chicken-rolls",
    name: "Smoked Chicken Rolls",
    category: "Nori Rolls",
    price: "45K",
    description: "Smoked chicken, Japanese rice, wasabi, gari dan spicy sauce.",
  },
  {
    id: "cheese-rolls",
    name: "Cheese Rolls",
    category: "Nori Rolls",
    price: "40K",
    description: "Cheese sauce dan minced chicken topping.",
  },

  // ==========================================
  // 10. SOUP
  // ==========================================
  {
    id: "oxtail-soup",
    name: "Oxtail Soup",
    category: "Soup",
    price: "125K",
    description: "Disajikan dengan nasi putih dan sambal.",
  },
  {
    id: "rawon-soup",
    name: "Rawon Soup",
    category: "Soup",
    price: "60K",
    description: "Disajikan dengan nasi putih dan sambal.",
  },
  {
    id: "coto-makassar",
    name: "Coto Makassar",
    category: "Soup",
    price: "65K",
    description: "Disajikan dengan nasi putih dan sambal.",
  },
  {
    id: "classic-soto-betawi",
    name: "Classic Soto Betawi",
    category: "Soup",
    price: "66K",
    description: "Kuah santan, irisan daging sapi, paru sapi renyah, sambal, jeruk nipis dan emping. Disajikan dengan nasi putih.",
  },

  // ==========================================
  // 11. SALAD & VEGETABLE
  // ==========================================
  {
    id: "tuna-sesame",
    name: "Tuna Sesame",
    category: "Salad & Vegetable",
    price: "42K",
  },
  {
    id: "imperial-caesar-salad",
    name: "Imperial Caesar Salad",
    category: "Salad & Vegetable",
    price: "59K",
  },
  {
    id: "caisim-with-gravy-sauce",
    name: "Caisim with Gravy Sauce",
    category: "Salad & Vegetable",
    price: "35K",
    description: "Steamed caisim, scrambled egg dan gravy sauce.",
  },
  {
    id: "butter-pan-seared-mix-vegetable",
    name: "Butter Pan Seared Mix Vegetable",
    category: "Salad & Vegetable",
    price: "30K",
    description: "Wild mushroom, baby bean, baby corn dan garlic butter.",
  },

  // ==========================================
  // 12. SANDWICH & BURGER
  // ==========================================
  {
    id: "truffle-cream-mushroom-burger",
    name: "Truffle Cream Mushroom Burger",
    category: "Sandwich & Burger",
    price: "75K",
    description: "Brioche bun, onion ring, homemade beef patty dan french fries.",
  },
  {
    id: "crispy-tuna-sandwich",
    name: "Crispy Tuna Sandwich",
    category: "Sandwich & Burger",
    price: "50K",
    description: "Crispy toast, tuna filling, basil pesto, cheese sauce dan french fries.",
  },
  {
    id: "croque-monsieur",
    name: "Croque Monsieur",
    category: "Sandwich & Burger",
    price: "50K",
    description: "Toast bread, crispy chicken, gravy sauce, cheese sauce, salad dan french fries.",
  },

  // ==========================================
  // 13. OPEN TOAST
  // ==========================================
  {
    id: "cheesy-toast",
    name: "Cheesy Toast",
    category: "Open Toast",
    price: "30K",
    description: "Roti panggang dengan keju dan telur mata sapi.",
  },
  {
    id: "vegetable-toast",
    name: "Vegetable Toast",
    category: "Open Toast",
    price: "30K",
    description: "Roti panggang dengan sayuran, keju dan telur mata sapi.",
  },
  {
    id: "pesto-toast",
    name: "Pesto Toast",
    category: "Open Toast",
    price: "30K",
    description: "Roti panggang dengan jamur, keju, telur mata sapi dan pesto.",
  },
  {
    id: "smoked-chicken-toast",
    name: "Smoked Chicken Toast",
    category: "Open Toast",
    price: "30K",
    description: "Roti panggang dengan ayam asap, saus BBQ, keju dan telur mata sapi.",
  },
  {
    id: "seafood-toast",
    name: "Seafood Toast",
    category: "Open Toast",
    price: "30K",
    description: "Roti panggang dengan kani stick, baby crab, nori, keju dan telur mata sapi.",
  },

  // ==========================================
  // 14. APPETIZER
  // ==========================================
  {
    id: "wild-mushroom-bruschetta",
    name: "Wild Mushroom Bruschetta",
    category: "Appetizer",
    price: "36K",
    description: "Sourdough, olive oil, onion puree dan wild mushroom.",
  },
  {
    id: "croissant-tuna",
    name: "Croissant Tuna",
    category: "Appetizer",
    price: "50K",
    description: "Croissant dengan tuna topping dan fresh salad.",
  },
  {
    id: "korean-gimmari",
    name: "Korean Gimmari",
    category: "Appetizer",
    price: "28K",
    description: "Fried seaweed rolls.",
  },
  {
    id: "truffle-fries",
    name: "Truffle Fries",
    category: "Appetizer",
    price: "30K",
    description: "French fries, truffle oil dan parsley.",
  },
  {
    id: "grilled-corn-ribs",
    name: "Grilled Corn Ribs",
    category: "Appetizer",
    price: "25K",
    description: "Corn ribs dengan BBQ sauce.",
  },
  {
    id: "spicy-baby-crab",
    name: "Spicy Baby Crab",
    category: "Appetizer",
    price: "27K",
    description: "Baby crab, dried chili oil dan fresh lime.",
  },
  {
    id: "pempek",
    name: "Pempek",
    category: "Appetizer",
    price: "56K",
    description: "Variasi pempek kapal selam, lenjer, adaan dan crispy, disajikan dengan cuko.",
  },
  {
    id: "elite-three-buns",
    name: "Elite Three Buns",
    category: "Appetizer",
    price: "45K",
    description: "Brioche mini buns dengan crusted chicken dan beberapa pilihan saus.",
  },
  {
    id: "bakwan-malang",
    name: "Bakwan Malang",
    category: "Appetizer",
    price: "40K",
  },
  {
    id: "tekwan",
    name: "Tekwan",
    category: "Appetizer",
    price: "36K",
    description: "Clear broth dengan bihun, jamur dan fishball.",
  },
  {
    id: "ngohiong-chicken",
    name: "Ngohiong Chicken",
    category: "Appetizer",
    price: "30K",
    description: "Ngohiong chicken dengan chili oil.",
  },
  {
    id: "suikiaw-soup",
    name: "Suikiaw Soup",
    category: "Appetizer",
    price: "25K",
    description: "Chicken suikiaw dengan kuah kaldu ayam, minyak bawang putih goreng dan daun bawang.",
  },

  // ==========================================
  // 15. SNACK BITES & MIX PLATTER
  // ==========================================
  {
    id: "garlic-fried-casava",
    name: "Garlic Fried Casava",
    category: "Snack Bites & Mix Platter",
    price: "30K",
  },
  {
    id: "mix-platter-1",
    name: "Mix Platter 1",
    category: "Snack Bites & Mix Platter",
    price: "52.5K",
    description: "French fries, onion ring, crispy fish, crispy chicken dan sosis.",
  },
  {
    id: "pisang-goreng",
    name: "Pisang Goreng",
    category: "Snack Bites & Mix Platter",
    price: "35K",
  },
  {
    id: "mix-platter-2",
    name: "Mix Platter 2",
    category: "Snack Bites & Mix Platter",
    price: "100K",
  },
  {
    id: "mix-fritters",
    name: "Mix Fritters",
    category: "Snack Bites & Mix Platter",
    price: "30K",
  },
  {
    id: "mix-platter-3",
    name: "Mix Platter 3",
    category: "Snack Bites & Mix Platter",
    price: "55K",
  },
  {
    id: "tempe-mendoan",
    name: "Tempe Mendoan",
    category: "Snack Bites & Mix Platter",
    price: "30K",
  },
  {
    id: "bala-bala",
    name: "Bala-Bala",
    category: "Snack Bites & Mix Platter",
    price: "30K",
  },

  // ==========================================
  // 16. KIDS MEALS
  // ==========================================
  {
    id: "kids-paket-1",
    name: "Paket 1 (Chicken Katsu)",
    category: "Kids Meals",
    price: "60K",
  },
  {
    id: "kids-paket-2",
    name: "Paket 2 (Mini Burger)",
    category: "Kids Meals",
    price: "60K",
  },
  {
    id: "kids-paket-3",
    name: "Paket 3 (Fried Chicken Cheese)",
    category: "Kids Meals",
    price: "60K",
  },
  {
    id: "kids-paket-4",
    name: "Paket 4 (Spaghetti Bolognese)",
    category: "Kids Meals",
    price: "60K",
  },

  // ==========================================
  // 17. KIDS FAVOURITE
  // ==========================================
  {
    id: "baked-mac-n-cheese",
    name: "Baked Mac N Cheese",
    category: "Kids Favourite",
    price: "42K",
  },
  {
    id: "croissant-carbonara",
    name: "Croissant Carbonara",
    category: "Kids Favourite",
    price: "53K",
  },
  {
    id: "fish-and-chips",
    name: "Fish and Chips",
    category: "Kids Favourite",
    price: "75K",
  },
  {
    id: "fried-chicken-cheese-kids",
    name: "Fried Chicken Cheese",
    category: "Kids Favourite",
    price: "80K",
  },
  {
    id: "teishoku-curry-rice",
    name: "Teishoku Curry Rice",
    category: "Kids Favourite",
    price: "65K",
  },

  // ==========================================
  // 18. SIDE DISH
  // ==========================================
  {
    id: "steam-rice",
    name: "Steam Rice",
    category: "Side Dish",
    price: "8K",
  },
  {
    id: "hainan-rice",
    name: "Hainan Rice",
    category: "Side Dish",
    price: "8K",
  },
  {
    id: "mashed-potato",
    name: "Mashed Potato",
    category: "Side Dish",
    price: "11K",
  },
  {
    id: "french-fries",
    name: "French Fries",
    category: "Side Dish",
    price: "15K",
  },
  {
    id: "extra-sauteed-vegetable",
    name: "Extra Sauteed Vegetable",
    category: "Side Dish",
    price: "15K",
  },

  // ==========================================
  // 19. DESSERT (Untouched)
  // ==========================================
  {
    id: "strawberry-pannacotta",
    name: "Strawberry Pannacotta",
    category: "Dessert",
    price: "42K",
    description: "Vanilla pannacotta, strawberry coulis, orange, honeycomb, strawberry fruit",
  },
  {
    id: "banana-smoothies",
    name: "Banana Smoothies",
    category: "Dessert",
    price: "42K",
    description: "Fresh banana, yoghurt, fresh milk, chia seed, flax seed, coconut flakes, sunflower seed, lime",
  },
  {
    id: "pinky-smoothies",
    name: "Pinky Smoothies",
    category: "Dessert",
    price: "53K",
    description: "Fresh mix berries, rolled oats, chia seed, flaxseed, coconut flakes, lemon, fresh milk, yoghurt, sunflower seed",
  },
  {
    id: "tropical-dragon-fruit",
    name: "Tropical Dragon Fruit",
    category: "Dessert",
    price: "48K",
    description: "Fresh purple dragon fruit, yoghurt, chia seed, rolled oats, flaxseed, sunflower seed, coconut flakes, fresh milk and yoghurt",
  },

  // ==========================================
  // 20. ICE CREAM (Untouched)
  // ==========================================
  {
    id: "ice-cream-flavor",
    name: "Ice Cream Vanilla/Chocolate/Mix",
    category: "Ice Cream",
    price: "25K",
  },
  {
    id: "ice-cream-coconut",
    name: "Ice Cream with Coconut Syrup",
    category: "Ice Cream",
    price: "25K",
  },
  {
    id: "ice-cream-affogato",
    name: "Affogato Coffee",
    category: "Ice Cream",
    price: "25K",
  },

  // ==========================================
  // 21. SIGNATURE DRINKS (Untouched)
  // ==========================================
  {
    id: "sd-east-meet-west",
    name: "East Meet West",
    category: "Signature Drinks",
    price: "35K",
    description: "Lychee, orange, apple juice, and lime",
  },
  {
    id: "sd-es-kopi-pasar-lama",
    name: "Es Kopi Pasar Lama",
    category: "Signature Drinks",
    price: "35K",
    description: "Strong coffee, condensed milk, evaporated milk, fresh milk",
  },
  {
    id: "sd-supremacy-mojito",
    name: "Supremacy Mojito",
    category: "Signature Drinks",
    price: "35K",
    description: "Fresh lime, mint leaf, superfruit syrup, lemonade, mixed fruits",
  },
  {
    id: "sd-space-jam-garden",
    name: "Space Jam Garden",
    category: "Signature Drinks",
    price: "35K",
    description: "Pontianak orange and watermelon, served over ice",
  },
  {
    id: "sd-balis-sunset",
    name: "Bali's Sunset",
    category: "Signature Drinks",
    price: "35K",
    description: "Dragon fruit and pineapple",
  },
  {
    id: "sd-zero-colada",
    name: "Zero Colada",
    category: "Signature Drinks",
    price: "35K",
    description: "Pineapple juice, palm and coconut sugar, lime",
  },
  {
    id: "sd-next-level-coffee",
    name: "Next Level Coffee",
    category: "Signature Drinks",
    price: "35K",
    description: "Pour-over ground coffee with fresh coconut water",
  },

  // ==========================================
  // 22. HOT COFFEE (Untouched)
  // ==========================================
  {
    id: "hc-espresso",
    name: "Espresso",
    category: "Hot Coffee",
    price: "20K",
  },
  {
    id: "hc-double-espresso",
    name: "Double Espresso",
    category: "Hot Coffee",
    price: "25K",
  },
  {
    id: "hc-hot-americano",
    name: "Hot Americano",
    category: "Hot Coffee",
    price: "23K",
  },
  {
    id: "hc-hot-cafe-latte",
    name: "Hot Cafe Latte",
    category: "Hot Coffee",
    price: "25K",
  },
  {
    id: "hc-hot-cappuccino",
    name: "Hot Cappuccino",
    category: "Hot Coffee",
    price: "25K",
  },
  {
    id: "hc-hot-long-black",
    name: "Hot Long Black",
    category: "Hot Coffee",
    price: "27K",
  },
  {
    id: "hc-hot-machiatto",
    name: "Hot Machiatto",
    category: "Hot Coffee",
    price: "25K",
  },

  // ==========================================
  // 23. ICED COFFEE (Untouched)
  // ==========================================
  {
    id: "ic-iced-americano",
    name: "Iced Americano",
    category: "Iced Coffee",
    price: "25K",
  },
  {
    id: "ic-iced-cafe-latte",
    name: "Iced Cafe Latte",
    category: "Iced Coffee",
    price: "30K",
  },
  {
    id: "ic-iced-cappuccino",
    name: "Iced Cappuccino",
    category: "Iced Coffee",
    price: "30K",
  },
  {
    id: "ic-iced-long-black",
    name: "Iced Long Black",
    category: "Iced Coffee",
    price: "29K",
  },
  {
    id: "ic-iced-affogato-coffee",
    name: "Iced Affogato Coffee",
    category: "Iced Coffee",
    price: "25K",
  },

  // ==========================================
  // 24. HOT TEA (Untouched)
  // ==========================================
  {
    id: "ht-hot-lemon-tea-honey",
    name: "Hot Lemon Tea & Honey",
    category: "Hot Tea",
    price: "30K",
  },
  {
    id: "ht-hot-regular-tea",
    name: "Hot Regular Tea",
    category: "Hot Tea",
    price: "20K",
  },

  // ==========================================
  // 25. ICED TEA (Untouched)
  // ==========================================
  {
    id: "it-iced-regular-tea",
    name: "Iced Regular Tea",
    category: "Iced Tea",
    price: "25K",
  },
  {
    id: "it-iced-lemon-tea",
    name: "Iced Lemon Tea",
    category: "Iced Tea",
    price: "25K",
  },
  {
    id: "it-iced-lychee-tea",
    name: "Iced Lychee Tea",
    category: "Iced Tea",
    price: "30K",
  },
  {
    id: "it-iced-black-tea-orange",
    name: "Iced Black Tea with Fresh Orange Juice",
    category: "Iced Tea",
    price: "30K",
  },

  // ==========================================
  // 26. SOFT DRINKS & MINERAL (Untouched)
  // ==========================================
  {
    id: "sd-premium-fruit-soda",
    name: "Premium Fruit Soda",
    category: "Soft Drinks & Mineral",
    price: "30K",
  },
  {
    id: "sd-mineral-water",
    name: "Mineral Water",
    category: "Soft Drinks & Mineral",
    price: "10K",
  },
];
