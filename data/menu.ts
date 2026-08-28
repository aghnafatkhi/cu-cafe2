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

export const FOOD_CATEGORIES: MenuCategory[] = [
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
];

export const BEVERAGE_CATEGORIES: MenuCategory[] = [
  "Signature Drinks",
  "Hot Coffee",
  "Iced Coffee",
  "Hot Tea",
  "Iced Tea",
  "Soft Drinks & Mineral",
];

export const CATEGORY_DISPLAY_NAMES: Partial<Record<MenuCategory, string>> = {
  "Grill / Indonesian": "Grill & Nusantara",
  "Ramen, Soba & Noodle": "Mie, Ramen & Soba",
  "Noodle Family": "Bakmi",
  "Kids Meals": "Paket Anak",
  "Kids Favourite": "Menu Anak",
  "Snack Bites & Mix Platter": "Snack & Platter",
};

export interface CategoryMeta {
  note?: string;
}

export const categoryMeta: Partial<Record<MenuCategory, CategoryMeta>> = {
  "Steak & Beef": {
    note: "Pilihan saus: BBQ Sauce · Black Pepper · Mushroom Creamy · Lemon Butter · Cheese · Mushroom Gravy (Extra sauce +15K)",
  },
  "Homemade Pizza": {
    note: "Additional Extra Cheese +20K",
  },
  "Soup": {
    note: "Disajikan dengan nasi putih dan sambal",
  },
  "Pasta": {
    note: "Pilihan pasta: Spaghetti atau Penne",
  },
};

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
    description: "Ayam dimarinasi selama 24 jam dengan bumbu saus peri-peri khas, dipanggang empuk.",
  },
  {
    id: "italian-herb-chicken",
    name: "Italian Herb Chicken",
    category: "Main Signature",
    priceVariants: { "Whole": "130K", "Half": "85K", "Quarter": "57K" },
    description: "Ayam panggang dengan racikan herba Italia aromatik dan rempah pilihan.",
  },
  {
    id: "american-smoked-chicken",
    name: "American Smoked Chicken",
    category: "Main Signature",
    priceVariants: { "Whole": "120K", "Half": "80K", "Quarter": "53.5K" },
    description: "Ayam dimarinasi 24 jam lalu diasap perlahan selama 6 jam dengan kayu bakar pilihan.",
  },
  {
    id: "indonesian-chicken",
    name: "Indonesian Chicken",
    category: "Main Signature",
    priceVariants: { "Whole": "120K", "Half": "80K", "Quarter": "53.5K" },
    description: "Ayam panggang dengan bumbu rempah Nusantara, kecap manis gurih, dan minyak kelapa.",
  },

  // ==========================================
  // 02. STEAK & BEEF
  // ==========================================
  {
    id: "rib-eyed-steak-meltique",
    name: "Rib Eyed Steak Meltique",
    category: "Steak & Beef",
    price: "195K",
    description: "Rib eye 200 g dengan mashed potato, sayuran tumis, salad segar, melted butter, dan pilihan saus.",
  },
  {
    id: "coffee-rub-steak",
    name: "Coffee Rub Steak",
    category: "Steak & Beef",
    price: "190K",
    description: "Steak dengan baluran coffee rub khas, mashed potato, sayuran tumis, salad segar, dan pilihan saus.",
  },
  {
    id: "sirloin-steak-meltique",
    name: "Sirloin Steak Meltique",
    category: "Steak & Beef",
    price: "195K",
    description: "Sirloin meltique dengan mashed potato, sayuran tumis, salad segar, dan pilihan saus.",
  },

  // ==========================================
  // 03. GRILL / INDONESIAN
  // ==========================================
  {
    id: "grilled-ribs-cabe-ijo",
    name: "Grilled Ribs Cabe Ijo",
    category: "Grill / Indonesian",
    price: "125K",
    description: "Iga bakar dengan sambal cabai hijau, emping renyah, nasi Hainan, dan kuah kaldu segar.",
  },
  {
    id: "daging-bakar-sambal-matah",
    name: "Daging Bakar Sambal Matah",
    category: "Grill / Indonesian",
    price: "57.5K",
    description: "Daging sapi panggang dengan sambal matah khas Bali, selada air, dan acar segar.",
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
    description: "Saus krim gurih dengan smoked beef atau sosis sapi dan taburan keju parmesan.",
  },
  {
    id: "pasta-aglio-olio",
    name: "Aglio Olio",
    category: "Pasta",
    price: "68K",
    description: "Tumisan bawang putih wangi, olive oil, parmesan, dan potongan chili padi.",
  },
  {
    id: "pasta-chicken-pesto",
    name: "Chicken Pesto",
    category: "Pasta",
    price: "68K",
    description: "Saus pesto daun basil segar dengan potongan ayam dan taburan keju parmesan.",
  },
  {
    id: "pasta-bolognese-beef",
    name: "Bolognese Beef",
    category: "Pasta",
    price: "68K",
    description: "Saus bolognese klasik dengan daging sapi cincang dan taburan keju parmesan.",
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
    description: "Pizza dengan adonan homemade, saus pesto basil, mozzarella leleh, potongan daging sapi, dan jamur.",
  },
  {
    id: "sambal-roa-pizza",
    name: "Sambal Roa Pizza",
    category: "Homemade Pizza",
    price: "57K",
    description: "Pizza dengan adonan homemade, mozzarella leleh, saus tomat, katsuobushi, dan sambal roa khas Manado.",
  },
  {
    id: "basil-tuna-pizza",
    name: "Basil Tuna Pizza",
    category: "Homemade Pizza",
    price: "57K",
    description: "Pizza dengan adonan homemade, mozzarella, daun basil segar, saus tomat, dan suwiran tuna.",
  },
  {
    id: "cheesy-pizza",
    name: "Cheesy Pizza",
    category: "Homemade Pizza",
    price: "57K",
    description: "Pizza klasik dengan limpahan keju mozzarella leleh dan saus tomat homemade.",
  },
  {
    id: "grilled-chicken-pizza",
    name: "Grilled Chicken Pizza",
    category: "Homemade Pizza",
    price: "57K",
    description: "Pizza dengan topping ayam marinasi panggang, saus tomat, dan keju mozzarella.",
  },
  {
    id: "smoked-chicken-pizza",
    name: "Smoked Chicken Pizza",
    category: "Homemade Pizza",
    price: "57K",
    description: "Pizza dengan ayam asap, saus BBQ gurih, saus tomat homemade, dan keju mozzarella.",
  },
  {
    id: "dulce-de-leche-banana-pizza",
    name: "Dulce De Leche Banana",
    category: "Homemade Pizza",
    price: "53.5K",
    description: "Pizza manis dengan karamel dulce de leche, pisang, taburan kacang, kayu manis, dan es krim vanilla.",
  },
  {
    id: "grilled-sausaged-pizza",
    name: "Grilled Sausaged Pizza",
    category: "Homemade Pizza",
    price: "53.5K",
    description: "Pizza dengan sosis sapi cocktail, bawang bombay karamel, saus tomat, dan keju mozzarella.",
  },

  // ==========================================
  // 09. NORI ROLLS
  // ==========================================
  {
    id: "aburi-beef-rolls",
    name: "Aburi Beef Rolls",
    category: "Nori Rolls",
    price: "56K",
    description: "Roll nori isi daging sapi asap dan nasi Jepang dengan siraman saus pedas bakar.",
  },
  {
    id: "dynamite-rolls",
    name: "Dynamite Rolls",
    category: "Nori Rolls",
    price: "53K",
    description: "Roll nori isi ayam cincang krispi dengan limpahan saus keju gurih.",
  },
  {
    id: "maguro-rolls",
    name: "Maguro Rolls",
    category: "Nori Rolls",
    price: "50K",
    description: "Roll nori isi potongan tuna segar dan nasi Jepang, disajikan dengan wasabi dan gari.",
  },
  {
    id: "smoked-chicken-rolls",
    name: "Smoked Chicken Rolls",
    category: "Nori Rolls",
    price: "45K",
    description: "Roll nori isi ayam asap dan nasi Jepang dengan sentuhan saus pedas.",
  },
  {
    id: "cheese-rolls",
    name: "Cheese Rolls",
    category: "Nori Rolls",
    price: "40K",
    description: "Roll nori dengan siraman saus keju gurih dan topping ayam cincang.",
  },

  // ==========================================
  // 10. SOUP
  // ==========================================
  {
    id: "oxtail-soup",
    name: "Oxtail Soup",
    category: "Soup",
    price: "125K",
  },
  {
    id: "rawon-soup",
    name: "Rawon Soup",
    category: "Soup",
    price: "60K",
  },
  {
    id: "coto-makassar",
    name: "Coto Makassar",
    category: "Soup",
    price: "65K",
  },
  {
    id: "classic-soto-betawi",
    name: "Classic Soto Betawi",
    category: "Soup",
    price: "66K",
    description: "Soto Betawi kuah santan gurih dengan irisan daging sapi, paru renyah, emping, sambal, dan perasan jeruk nipis.",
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
    description: "Sayur caisim kukus segar dengan telur orak-arik dan siraman saus gravy gurih.",
  },
  {
    id: "butter-pan-seared-mix-vegetable",
    name: "Butter Pan Seared Mix Vegetable",
    category: "Salad & Vegetable",
    price: "30K",
    description: "Aneka jamur, buncis muda, dan jagung muda yang ditumis dengan butter bawang putih wangi.",
  },

  // ==========================================
  // 12. SANDWICH & BURGER
  // ==========================================
  {
    id: "truffle-cream-mushroom-burger",
    name: "Truffle Cream Mushroom Burger",
    category: "Sandwich & Burger",
    price: "75K",
    description: "Roti brioche dengan beef patty homemade, saus jamur truffle, onion ring krispi, dan kentang goreng.",
  },
  {
    id: "crispy-tuna-sandwich",
    name: "Crispy Tuna Sandwich",
    category: "Sandwich & Burger",
    price: "50K",
    description: "Roti panggang krispi isi tuna lezat, saus pesto basil, saus keju, dan kentang goreng.",
  },
  {
    id: "croque-monsieur",
    name: "Croque Monsieur",
    category: "Sandwich & Burger",
    price: "50K",
    description: "Roti panggang isi ayam krispi, keju lumer, saus gravy gurih, salad segar, dan kentang goreng.",
  },

  // ==========================================
  // 13. OPEN TOAST
  // ==========================================
  {
    id: "cheesy-toast",
    name: "Cheesy Toast",
    category: "Open Toast",
    price: "30K",
    description: "Roti panggang dengan keju lumer dan telur mata sapi.",
  },
  {
    id: "vegetable-toast",
    name: "Vegetable Toast",
    category: "Open Toast",
    price: "30K",
    description: "Roti panggang dengan sayuran segar, keju, dan telur mata sapi.",
  },
  {
    id: "pesto-toast",
    name: "Pesto Toast",
    category: "Open Toast",
    price: "30K",
    description: "Roti panggang dengan tumisan jamur, keju, telur mata sapi, dan saus pesto basil.",
  },
  {
    id: "smoked-chicken-toast",
    name: "Smoked Chicken Toast",
    category: "Open Toast",
    price: "30K",
    description: "Roti panggang dengan ayam asap, saus BBQ gurih, keju, dan telur mata sapi.",
  },
  {
    id: "seafood-toast",
    name: "Seafood Toast",
    category: "Open Toast",
    price: "30K",
    description: "Roti panggang dengan kani stick, baby crab renyah, nori, keju, dan telur mata sapi.",
  },

  // ==========================================
  // 14. APPETIZER
  // ==========================================
  {
    id: "wild-mushroom-bruschetta",
    name: "Wild Mushroom Bruschetta",
    category: "Appetizer",
    price: "36K",
    description: "Roti sourdough panggang dengan olive oil, onion puree, dan tumisan aneka jamur.",
  },
  {
    id: "croissant-tuna",
    name: "Croissant Tuna",
    category: "Appetizer",
    price: "50K",
    description: "Croissant mentega renyah dengan isian tuna gurih dan salad segar.",
  },
  {
    id: "korean-gimmari",
    name: "Korean Gimmari",
    category: "Appetizer",
    price: "28K",
    description: "Gorengan gulungan rumput laut krispi khas Korea dengan isian bihun kenyal.",
  },
  {
    id: "truffle-fries",
    name: "Truffle Fries",
    category: "Appetizer",
    price: "30K",
    description: "Kentang goreng renyah dengan aroma minyak truffle dan taburan peterseli segar.",
  },
  {
    id: "grilled-corn-ribs",
    name: "Grilled Corn Ribs",
    category: "Appetizer",
    price: "25K",
    description: "Potongan jagung bakar berkaramel dengan olesan saus BBQ manis gurih.",
  },
  {
    id: "spicy-baby-crab",
    name: "Spicy Baby Crab",
    category: "Appetizer",
    price: "27K",
    description: "Baby crab goreng krispi dengan minyak cabai kering aromatik dan perasan jeruk nipis.",
  },
  {
    id: "pempek",
    name: "Pempek",
    category: "Appetizer",
    price: "56K",
    description: "Piring campur pempek kapal selam, lenjer, adaan, dan krispi dengan kuah cuko autentik.",
  },
  {
    id: "elite-three-buns",
    name: "Elite Three Buns",
    category: "Appetizer",
    price: "45K",
    description: "Tiga roti brioche mini dengan ayam renyah dan aneka saus pilihan.",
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
    description: "Kuah kaldu bening dengan bakso ikan kenyal, bihun, jamur kuping, dan daun bawang.",
  },
  {
    id: "ngohiong-chicken",
    name: "Ngohiong Chicken",
    category: "Appetizer",
    price: "30K",
    description: "Ayam gulung bumbu ngohiong khas aromatik dengan cocolan chili oil pedas gurih.",
  },
  {
    id: "suikiaw-soup",
    name: "Suikiaw Soup",
    category: "Appetizer",
    price: "25K",
    description: "Pangsit suikiaw ayam lembut dalam kuah kaldu ayam hangat, minyak bawang putih goreng, dan daun bawang.",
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
    description: "Kombinasi kentang goreng, onion ring, ikan krispi, ayam krispi, dan sosis gurih.",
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
    description: "Pannacotta vanilla lembut dengan strawberry coulis segar, madu sarang lebah, dan buah strawberry.",
  },
  {
    id: "banana-smoothies",
    name: "Banana Smoothies",
    category: "Dessert",
    price: "42K",
    description: "Smoothies pisang segar, yoghurt, susu segar, chia seed, flax seed, kelapa parut panggang, dan perasan jeruk nipis.",
  },
  {
    id: "pinky-smoothies",
    name: "Pinky Smoothies",
    category: "Dessert",
    price: "53K",
    description: "Smoothies aneka berry segar, oat, chia seed, flax seed, kelapa parut panggang, yoghurt, dan susu segar.",
  },
  {
    id: "tropical-dragon-fruit",
    name: "Tropical Dragon Fruit",
    category: "Dessert",
    price: "48K",
    description: "Smoothies buah naga merah segar, oat, chia seed, biji bunga matahari, yoghurt, dan susu segar.",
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
    description: "Perpaduan rasa buah leci, jeruk segar, jus apel, dan perasan jeruk nipis dingin.",
  },
  {
    id: "sd-es-kopi-pasar-lama",
    name: "Es Kopi Pasar Lama",
    category: "Signature Drinks",
    price: "35K",
    description: "Kopi racikan pekat dengan kombinasi susu kental manis, susu evaporasi, dan susu segar.",
  },
  {
    id: "sd-supremacy-mojito",
    name: "Supremacy Mojito",
    category: "Signature Drinks",
    price: "35K",
    description: "Minuman soda mojito segar dengan daun mint, jeruk nipis, sirup superfruit, dan potongan buah.",
  },
  {
    id: "sd-space-jam-garden",
    name: "Space Jam Garden",
    category: "Signature Drinks",
    price: "35K",
    description: "Kombinasi dingin menyegarkan antara jeruk Pontianak manis dan semangka segar.",
  },
  {
    id: "sd-balis-sunset",
    name: "Bali's Sunset",
    category: "Signature Drinks",
    price: "35K",
    description: "Perpaduan jus buah naga merah dan nanas tropis segar disajikan dingin.",
  },
  {
    id: "sd-zero-colada",
    name: "Zero Colada",
    category: "Signature Drinks",
    price: "35K",
    description: "Jus nanas tropis dipadu gula kelapa, gula aren, dan kesegaran jeruk nipis.",
  },
  {
    id: "sd-next-level-coffee",
    name: "Next Level Coffee",
    category: "Signature Drinks",
    price: "35K",
    description: "Kopi tubruk pour-over dengan seduhan air kelapa muda segar alami.",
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
