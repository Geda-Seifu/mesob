import type { Item } from "../lib/foods.ts";
import type { Cited } from "./types.ts";

export const KINDS = ["Breakfast", "Soup", "Salad or side", "Snack", "Main", "Sweet"] as const;
export type Kind = (typeof KINDS)[number];

/** One normal portion. Nutrition is added up from raw or dry ingredients, with the frying oil that stays in the food. */
export type Dish = {
  id: string;
  name: string;
  kind: Kind;
  line: string;
  items: Item[];
  /** A lighter way to order it or cook it. */
  lighter: string;
  /** Made with fish or meat stock that the ingredient list doesn't show. */
  stock?: true;
};

export type Country = {
  slug: string;
  name: string;
  line: string;
  /** The dish whose photo stands for the country. */
  cover: string;
  well: Cited;
  watch: Cited;
  /** The nearest thing on an Ethiopian table. */
  home: string;
  /** Recipes on this site from the same kitchen. */
  recipes: string[];
  dishes: Dish[];
};

export const COUNTRIES: Country[] = [
  {
    slug: "italy", name: "Italy", line: "Pasta, tomato, olive oil and few ingredients", cover: "pasta-pomodoro",
    well: { text: "Beans, vegetables and olive oil are everyday food, as in the Mediterranean diet that lowered strokes in a large trial.", s: ["med-cochrane"] },
    watch: { text: "Cheese adds up quickly. The restaurant versions of lasagne, risotto and pizza carry far more of it than a home plate." },
    home: "Pasta with tomato sauce is already an Ethiopian lunch. Minestrone is close to a vegetable shorba.",
    recipes: ["bolognese", "garlic-shrimp-pasta"],
    dishes: [
      { id: "minestrone", name: "Minestrone", kind: "Soup", line: "Thick vegetable soup with beans and pasta", items: [["white-beans", 80], ["tomatoes-tin", 100], ["courgette-raw", 50], ["carrot", 40], ["onion", 40], ["celery", 30], ["pasta-raw", 20], ["olive-oil", 9], ["parmesan", 5], ["salt", 1]], lighter: "Already light. Have it as the meal, with extra beans." },
      { id: "caprese", name: "Caprese salad", kind: "Salad or side", line: "Tomato, mozzarella and basil", items: [["tomato", 150], ["mozzarella", 100], ["olive-oil", 13.5], ["basil", 3], ["salt", 0.5]], lighter: "Share it, or use half the cheese and twice the tomato." },
      { id: "pasta-pomodoro", name: "Spaghetti al pomodoro", kind: "Main", line: "Spaghetti in plain tomato sauce", items: [["pasta-raw", 90], ["tomatoes-tin", 150], ["olive-oil", 13.5], ["parmesan", 10], ["garlic", 3], ["basil", 3], ["salt", 1.5]], lighter: "Less pasta, more sauce, and beans or tuna for protein." },
      { id: "pizza-margherita", name: "Pizza margherita", kind: "Main", line: "A whole thin pizza with tomato and mozzarella", items: [["flour", 165], ["mozzarella", 100], ["tomatoes-tin", 80], ["olive-oil", 9], ["basil", 3], ["salt", 4]], lighter: "Eat half with a large salad and take the rest home." },
      { id: "lasagne", name: "Lasagne", kind: "Main", line: "Layers of pasta, meat sauce and white sauce", items: [["mince-raw", 80], ["tomatoes-tin", 100], ["milk", 100], ["pasta-raw", 50], ["mozzarella", 30], ["onion", 20], ["parmesan", 10], ["flour", 8], ["butter", 8], ["olive-oil", 4.5], ["salt", 1]], lighter: "Swap half the mince for lentils and half the pasta for aubergine." },
      { id: "risotto", name: "Mushroom risotto", kind: "Main", line: "Creamy rice cooked slowly in stock", items: [["rice-raw", 80], ["mushrooms", 100], ["stock-chicken", 250], ["white-wine", 30], ["onion", 20], ["parmesan", 15], ["butter", 14], ["salt", 0.5]], lighter: "The stirring makes it creamy. Skip the butter at the end." },
      { id: "tiramisu", name: "Tiramisu", kind: "Sweet", line: "Coffee-soaked biscuits under sweet cream", items: [["cream-cheese", 40], ["sponge-fingers", 30], ["egg-raw", 25], ["cream", 15], ["sugar", 15], ["cocoa", 2]], lighter: "One spoon each around the table is the usual way." },
    ],
  },
  {
    slug: "greece", name: "Greece", line: "Beans, greens, yoghurt and plenty of olive oil", cover: "moussaka",
    well: { text: "Several main dishes hold no meat at all: beans, stuffed vegetables, greens. Olive oil takes the place of butter.", s: ["satfat-review"] },
    watch: { text: "Olive oil is good fat but still about 120 kcal a tablespoon, and the traditional dishes use two or more.", s: ["usda-sr"] },
    home: "Fasolada and gemista have no animal food, so they fit fasting days. Greek Orthodox cooks make them for the same reason.",
    recipes: ["greek-salad"],
    dishes: [
      { id: "avgolemono", name: "Avgolemono", kind: "Soup", line: "Chicken and rice soup with egg and lemon", items: [["stock-chicken", 350], ["chicken-raw", 80], ["egg-raw", 35], ["rice-raw", 25], ["lemon", 20], ["salt", 0.5]], lighter: "Already light. Egg makes it creamy without cream." },
      { id: "fasolada", name: "Fasolada", kind: "Main", line: "White bean stew with tomato and carrot", items: [["white-beans", 220], ["tomatoes-tin", 100], ["carrot", 50], ["onion", 40], ["celery", 30], ["olive-oil", 18]], lighter: "Halve the oil. The beans thicken the sauce by themselves." },
      { id: "moussaka", name: "Moussaka", kind: "Main", line: "Aubergine and lamb under a baked white sauce", items: [["aubergine-raw", 180], ["lamb-mince", 90], ["milk", 90], ["tomatoes-tin", 70], ["onion", 30], ["olive-oil", 18], ["egg-raw", 10], ["flour", 8], ["butter", 8], ["parmesan", 8], ["salt", 1.5]], lighter: "Bake the aubergine instead of frying it, and use lean beef." },
      { id: "souvlaki", name: "Pork souvlaki in pita", kind: "Main", line: "Grilled skewers with yoghurt sauce and tomato", items: [["pork-lean", 120], ["pita-white", 60], ["tomato", 50], ["greek-yoghurt-whole", 40], ["cucumber", 20], ["onion", 20], ["olive-oil", 9], ["salt", 1.5]], lighter: "Chicken is common too. Ask for extra salad and no fries inside." },
      { id: "gemista", name: "Gemista", kind: "Main", line: "Tomatoes and peppers stuffed with herbed rice", items: [["tomato", 200], ["potato-raw", 100], ["pepper", 75], ["rice-raw", 50], ["onion", 40], ["olive-oil", 18], ["parsley", 5], ["mint", 3], ["salt", 1.5]], lighter: "Leave out the potatoes baked around it." },
      { id: "spanakopita", name: "Spanakopita", kind: "Snack", line: "Spinach and feta in crisp pastry", items: [["spinach-raw", 120], ["feta", 50], ["filo", 50], ["spring-onion", 20], ["egg-raw", 15], ["olive-oil", 13.5]], lighter: "Pastry on top only, and brush it thinly with oil." },
      { id: "loukoumades", name: "Loukoumades", kind: "Sweet", line: "Fried dough balls in honey", items: [["flour", 50], ["honey", 25], ["oil", 13.5], ["walnuts", 5], ["sugar", 2]], lighter: "Four instead of a full plate, with cinnamon and less honey." },
    ],
  },
  {
    slug: "turkey", name: "Turkey", line: "Grills, lentil soup, yoghurt and vegetables in oil", cover: "adana-kebab",
    well: { text: "A bowl of lentil soup starts many meals, and yoghurt and raw salad come beside the meat." },
    watch: { text: "Kebab meat is fatty mince with salt in it. The bread under it soaks up the fat, so the plate is richer than it looks." },
    home: "Mercimek soup is misir wot without berbere, thinned into a soup.",
    recipes: [],
    dishes: [
      { id: "menemen", name: "Menemen", kind: "Breakfast", line: "Soft eggs cooked in tomato and pepper", items: [["tomato", 150], ["egg-raw", 100], ["pepper", 50], ["olive-oil", 9], ["salt", 1]], lighter: "One teaspoon of oil is enough. Eat it with one slice of bread." },
      { id: "simit", name: "Simit", kind: "Breakfast", line: "Bread ring covered in sesame", items: [["flour", 75], ["sesame", 12], ["sugar", 5], ["salt", 1.3]], lighter: "Add an egg, tomato and cucumber, and half a ring is enough." },
      { id: "lentil-soup", name: "Mercimek soup", kind: "Soup", line: "Smooth red lentil soup with lemon", items: [["lentils-red-raw", 50], ["onion", 30], ["carrot", 30], ["butter", 7], ["flour", 5], ["tomato-paste", 5], ["lemon", 10], ["salt", 1.3]], lighter: "Oil in place of butter, and no extra butter on top." },
      { id: "imam-bayildi", name: "İmam bayıldı", kind: "Main", line: "Aubergine stuffed with onion and tomato", items: [["aubergine-raw", 250], ["tomato", 100], ["onion", 80], ["olive-oil", 27], ["garlic", 5], ["parsley", 5], ["salt", 1.3]], lighter: "Bake the aubergine first, and it soaks up far less oil." },
      { id: "adana-kebab", name: "Adana kebab", kind: "Main", line: "Spiced lamb mince grilled on a skewer", items: [["lamb-mince", 150], ["tomato", 80], ["pita-white", 60], ["pepper-red", 30], ["onion", 30], ["parsley", 5], ["salt", 1.5]], lighter: "Order chicken şiş, and eat the salad before the bread." },
      { id: "lahmacun", name: "Lahmacun", kind: "Main", line: "Thin crisp bread with minced meat", items: [["flour", 70], ["lamb-mince", 50], ["tomato", 30], ["onion", 20], ["pepper-red", 20], ["parsley", 10], ["lemon", 10], ["salt", 1.2]], lighter: "One is a meal when you roll plenty of parsley and salad into it." },
      { id: "manti", name: "Mantı", kind: "Main", line: "Tiny meat dumplings under garlic yoghurt", items: [["yoghurt-plain", 120], ["flour", 70], ["mince-raw", 60], ["onion", 20], ["butter", 9.4], ["egg-raw", 10], ["garlic", 3], ["salt", 1.2]], lighter: "Ask for the hot butter on the side." },
      { id: "baklava", name: "Baklava", kind: "Sweet", line: "Two pieces of nut pastry in syrup", items: [["filo", 30], ["pistachios", 20], ["sugar", 20], ["ghee", 15]], lighter: "One piece with unsweetened tea." },
    ],
  },
  {
    slug: "lebanon", name: "Lebanon", line: "Small shared plates of legumes, herbs and grills", cover: "hummus-plate",
    well: { text: "Chickpeas, fava beans and lentils carry the table, with herbs by the handful instead of a leaf for decoration." },
    watch: { text: "Mezze keeps coming, and each small plate holds oil. The bread used as a spoon is easy to lose count of." },
    home: "Ful is on both tables, and shimbra is the base of hummus. Lebanese kibbeh is a meat and wheat ball, nothing to do with niter kibbeh.",
    recipes: [],
    dishes: [
      { id: "ful-medames", name: "Ful medames", kind: "Breakfast", line: "Warm fava beans with lemon and olive oil", items: [["ful-raw", 60], ["tomato", 40], ["lemon", 15], ["onion", 15], ["olive-oil", 13.5], ["parsley", 5], ["garlic", 3], ["cumin", 1], ["salt", 1.2]], lighter: "Half the oil and more tomato." },
      { id: "hummus-plate", name: "Hummus with bread", kind: "Salad or side", line: "Chickpea and sesame dip", items: [["chickpeas", 80], ["pita-white", 60], ["tahini", 20], ["lemon", 15], ["olive-oil", 9], ["salt", 0.8]], lighter: "Dip carrot and cucumber, and keep the bread to half a piece." },
      { id: "tabbouleh", name: "Tabbouleh", kind: "Salad or side", line: "Parsley salad with a little bulgur", items: [["tomato", 100], ["parsley", 60], ["bulgur", 20], ["lemon", 20], ["olive-oil", 18], ["spring-onion", 15], ["mint", 8], ["salt", 0.8]], lighter: "More lemon, less oil. The parsley should outweigh the wheat." },
      { id: "falafel-wrap", name: "Falafel wrap", kind: "Main", line: "Fried chickpea balls in flatbread", items: [["pita-white", 60], ["chickpeas-raw", 50], ["tomato", 50], ["lettuce", 36], ["pickles", 20], ["oil", 18], ["tahini", 15], ["parsley", 5], ["salt", 0.8]], lighter: "Two balls instead of four, and double the salad." },
      { id: "mujaddara", name: "Mujaddara", kind: "Main", line: "Lentils and rice under browned onions", items: [["onion", 100], ["lentils-raw", 50], ["rice-raw", 40], ["olive-oil", 18], ["cumin", 1], ["salt", 1.3]], lighter: "Two parts lentils to one of rice, and brown the onions in less oil." },
      { id: "shish-taouk", name: "Shish taouk with rice", kind: "Main", line: "Chicken skewers in garlic and lemon", items: [["chicken-breast-raw", 170], ["rice-raw", 60], ["yoghurt-plain", 30], ["lemon", 15], ["olive-oil", 9], ["garlic", 5], ["salt", 1.7]], lighter: "One of the leanest grills. Take salad in place of half the rice." },
      { id: "lebanese-kibbeh", name: "Kibbeh", kind: "Snack", line: "Three fried shells of bulgur and lamb", items: [["lamb-mince", 60], ["bulgur", 45], ["onion", 30], ["oil", 13.5], ["pine-nuts", 8], ["salt", 1.2]], lighter: "It is also baked in a tray, which needs far less oil." },
      { id: "muhallebi", name: "Muhallabia", kind: "Sweet", line: "Cold milk pudding with pistachio", items: [["milk", 200], ["sugar", 20], ["cornflour", 15], ["pistachios", 5]], lighter: "Half the sugar still sets the same." },
    ],
  },
  {
    slug: "india", name: "India", line: "Legumes, spices and many meatless dishes", cover: "biryani",
    well: { text: "Dal, a lentil dish, is daily food, and whole meals are built without meat. Spices do the work that salt does elsewhere." },
    watch: { text: "Restaurant curries lean on butter, cream and ghee, which are mostly saturated fat. Fried snacks come before the meal.", s: ["satfat-review"] },
    home: "Dal is kik or misir wot, and injera and dosa are both flat breads from fermented batter.",
    recipes: ["chana-masala"],
    dishes: [
      { id: "masala-dosa", name: "Masala dosa", kind: "Breakfast", line: "Crisp fermented pancake with potato", items: [["potato-raw", 150], ["rice-raw", 60], ["onion", 30], ["urad", 20], ["oil", 13.5], ["turmeric", 0.5], ["salt", 1.6]], lighter: "Plain dosa with a bowl of sambar, the lentil soup beside it." },
      { id: "samosa", name: "Samosa", kind: "Snack", line: "Two fried pastries with potato and peas", items: [["potato-raw", 90], ["flour", 45], ["peas", 20], ["oil", 16], ["salt", 1]], lighter: "Baked ones take up far less oil." },
      { id: "dal-rice", name: "Dal tadka with rice", kind: "Main", line: "Soft lentils finished with spiced ghee", items: [["lentils-red-raw", 60], ["rice-raw", 60], ["tomato", 50], ["onion", 30], ["ghee", 9], ["garlic", 4], ["ginger", 4], ["cumin", 1], ["salt", 1.5]], lighter: "More dal than rice, and oil in place of ghee." },
      { id: "palak-paneer", name: "Palak paneer", kind: "Main", line: "Fresh cheese in spinach sauce", items: [["spinach-raw", 200], ["fresh-cheese", 90], ["tomato", 50], ["onion", 40], ["cream", 15], ["oil", 9], ["garlic", 4]], lighter: "Leave out the cream. Yoghurt or tofu works too." },
      { id: "butter-chicken", name: "Butter chicken with naan", kind: "Main", line: "Chicken in a mild tomato and cream sauce", items: [["chicken-raw", 150], ["tomatoes-tin", 120], ["naan", 90], ["cream", 45], ["yoghurt-plain", 30], ["butter", 18.8], ["onion", 20], ["sugar", 3], ["salt", 1.2]], lighter: "Share it with a dal, and take plain roti." },
      { id: "biryani", name: "Chicken biryani", kind: "Main", line: "Spiced rice layered with chicken", items: [["chicken-raw", 130], ["rice-raw", 85], ["onion", 60], ["yoghurt-plain", 40], ["ghee", 13.5], ["ginger", 5], ["garlic", 5], ["mint", 3], ["salt", 1.8]], lighter: "Half a plate with cucumber raita, the yoghurt salad." },
      { id: "tandoori-chicken", name: "Tandoori chicken", kind: "Main", line: "Yoghurt-marinated chicken from a clay oven", items: [["chicken-raw", 200], ["yoghurt-plain", 50], ["onion", 30], ["cucumber", 30], ["lemon", 10], ["oil", 4.5], ["salt", 1.6]], lighter: "Already the light choice on the menu." },
      { id: "kheer", name: "Kheer", kind: "Sweet", line: "Rice pudding with cardamom", items: [["milk", 200], ["sugar", 18], ["rice-raw", 15], ["almonds", 5]], lighter: "A small bowl, sweetened mostly with raisins." },
    ],
  },
  {
    slug: "china", name: "China", line: "Rice, many vegetables and fast, hot cooking", cover: "mapo-tofu",
    well: { text: "Meat is often cut small and shared among vegetables, so a little goes far. Tofu appears beside it, not only instead of it." },
    watch: { text: "Soy sauce and pastes bring a lot of salt. WHO's limit is 5 g of salt a day, and one dish can use up half.", s: ["who-sodium"] },
    home: "Congee is a rice atmit, the thin porridge given to the sick. Stir-fried cabbage is close to tikil gomen cooked faster.",
    recipes: ["chicken-stir-fry"],
    dishes: [
      { id: "congee", name: "Congee with chicken", kind: "Breakfast", line: "Rice boiled to a soft porridge", items: [["stock-chicken", 200], ["chicken-breast-raw", 50], ["rice-raw", 45], ["spring-onion", 10], ["soy-sauce", 5], ["ginger", 3], ["salt", 0.5]], lighter: "Already light. Add an egg to stay full longer." },
      { id: "hot-sour-soup", name: "Hot and sour soup", kind: "Soup", line: "Tofu, egg and mushroom in peppery broth", items: [["stock-chicken", 300], ["tofu", 80], ["bamboo", 30], ["egg-raw", 25], ["shiitake", 20], ["vinegar", 15], ["soy-sauce", 10], ["cornflour", 6]], lighter: "Light in energy. The salt is the part to watch." },
      { id: "steamed-fish", name: "Steamed fish with ginger", kind: "Main", line: "Whole white fish with spring onion, and rice", items: [["fish-raw", 180], ["rice-raw", 60], ["spring-onion", 20], ["soy-sauce", 15], ["ginger", 10], ["oil", 9]], lighter: "One of the best orders. Spoon on only a little of the sauce." },
      { id: "mapo-tofu", name: "Mapo tofu with rice", kind: "Main", line: "Soft tofu and mince in chilli bean sauce", items: [["tofu", 180], ["rice-raw", 60], ["mince-raw", 40], ["oil", 13.5], ["bean-paste", 15], ["spring-onion", 10], ["soy-sauce", 5], ["cornflour", 4]], lighter: "Lift the tofu out of the oil that floats on top." },
      { id: "kung-pao", name: "Kung pao chicken with rice", kind: "Main", line: "Chicken, peanuts and dried chilli", items: [["chicken-breast-raw", 150], ["pepper-red", 60], ["rice-raw", 60], ["peanuts", 25], ["oil", 18], ["soy-sauce", 15], ["sugar", 6], ["cornflour", 5]], lighter: "Double the vegetables and half the peanuts and oil." },
      { id: "fried-rice", name: "Egg fried rice", kind: "Main", line: "Cold rice fried with egg and peas", items: [["egg-raw", 100], ["rice-raw", 90], ["peas", 30], ["oil", 18], ["spring-onion", 15], ["soy-sauce", 8], ["salt", 1]], lighter: "Plain rice is the lighter order next to other dishes." },
      { id: "jiaozi", name: "Jiaozi", kind: "Main", line: "Ten boiled dumplings with pork and cabbage", items: [["pork-mince", 80], ["chinese-cabbage", 80], ["flour", 75], ["soy-sauce", 12], ["spring-onion", 10], ["ginger", 4], ["sesame-oil", 4.5]], lighter: "Boiled or steamed, not pan-fried. Beef, chicken or egg fillings are common." },
      { id: "red-bean-soup", name: "Red bean soup", kind: "Sweet", line: "Sweet warm soup of small red beans", items: [["red-beans", 40], ["sugar", 20]], lighter: "A dessert with real fibre. Halve the sugar." },
    ],
  },
  {
    slug: "japan", name: "Japan", line: "Rice, fish, soya and seaweed in small dishes", cover: "sushi",
    well: { text: "Fish, soya and vegetables come in many small dishes. People in Japan who ate closest to the national food guide lived longer.", s: ["jp-guide"] },
    watch: { text: "Salt is the weak point. A bowl of ramen can hold the whole 5 g WHO sets for a day, nearly all of it in the broth.", s: ["who-sodium"] },
    home: "Shiro and miso are both savoury legume pastes. Dorayaki is a small sweet pancake sandwich.",
    recipes: ["salmon-rice-bowl"],
    dishes: [
      { id: "fish-breakfast", name: "Grilled fish breakfast", kind: "Breakfast", line: "Grilled fish, rice, miso soup and pickles", items: [["salmon-raw", 70], ["rice-raw", 60], ["tofu", 40], ["cucumber", 30], ["miso", 12], ["wakame", 5], ["salt", 0.5]], lighter: "Balanced already. Drink half of the soup to cut the salt.", stock: true },
      { id: "miso-soup", name: "Miso soup", kind: "Soup", line: "Fermented soya broth with tofu", items: [["tofu", 50], ["miso", 17], ["spring-onion", 5], ["wakame", 5]], lighter: "Very little energy, but salty. One bowl a day is plenty.", stock: true },
      { id: "sushi", name: "Sushi set", kind: "Main", line: "Eight pieces of rice with salmon and tuna", items: [["rice-raw", 70], ["salmon-raw", 50], ["tuna-raw", 50], ["soy-sauce", 10], ["vinegar", 10], ["sugar", 4], ["salt", 0.8]], lighter: "Plain fish pieces, no mayonnaise rolls. Dip the fish, not the rice." },
      { id: "ramen", name: "Shoyu ramen", kind: "Main", line: "Wheat noodles, pork and egg in soy broth", items: [["stock-chicken", 400], ["egg-noodles", 90], ["pork-shoulder", 60], ["egg-raw", 50], ["soy-sauce", 25], ["bamboo", 20], ["spring-onion", 10], ["lard", 8]], lighter: "Eat the noodles and toppings, and leave the broth." },
      { id: "soba", name: "Cold soba", kind: "Main", line: "Buckwheat noodles with a dipping sauce", items: [["soba", 250], ["soy-sauce", 15], ["spring-onion", 10], ["sugar", 4], ["nori", 2]], lighter: "Already light. Add egg or tofu for protein.", stock: true },
      { id: "tempura", name: "Tempura", kind: "Main", line: "Shrimp and vegetables in light batter", items: [["shrimp-raw", 80], ["sweet-potato-raw", 50], ["aubergine-raw", 40], ["flour", 40], ["oil", 22], ["egg-raw", 10], ["soy-sauce", 10]], lighter: "Share it as a side to soba or a fish set." },
      { id: "teriyaki", name: "Chicken teriyaki with rice", kind: "Main", line: "Chicken glazed in sweet soy sauce", items: [["chicken-raw", 150], ["rice-raw", 60], ["soy-sauce", 18], ["sake", 10], ["sugar", 8], ["oil", 4.5]], lighter: "Ask for the sauce on the side, and add vegetables." },
      { id: "dorayaki", name: "Dorayaki", kind: "Sweet", line: "Two small pancakes with red bean paste", items: [["flour", 30], ["sugar", 22], ["egg-raw", 20], ["red-beans", 15], ["honey", 5]], lighter: "Split one. The filling is beans, but sweetened ones." },
    ],
  },
  {
    slug: "korea", name: "Korea", line: "Rice bowls, grilled meat and fermented vegetables", cover: "bibimbap",
    well: { text: "Several vegetable side dishes arrive with every meal, so half the table is plants before the main dish is served." },
    watch: { text: "Kimchi, chilli paste and soy sauce are all salty, and they are eaten together." },
    home: "Bibimbap is a beyaynetu on rice: many small vegetable dishes in one round, eaten together.",
    recipes: [],
    dishes: [
      { id: "kimchi", name: "Kimchi", kind: "Salad or side", line: "Fermented cabbage with chilli", items: [["kimchi", 75]], lighter: "Almost no energy, but salty. A small dish is a portion." },
      { id: "gimbap", name: "Gimbap", kind: "Snack", line: "Rice, egg, beef and vegetables in seaweed", items: [["rice-raw", 70], ["beef-raw", 30], ["egg-raw", 30], ["carrot", 30], ["spinach-raw", 30], ["pickles", 20], ["sesame-oil", 4.5], ["nori", 5], ["salt", 0.8]], lighter: "A roll is a full lunch. Tuna with mayonnaise is the heavy version." },
      { id: "bibimbap", name: "Bibimbap", kind: "Main", line: "Rice with vegetables, beef, egg and chilli paste", items: [["rice-raw", 75], ["beef-raw", 60], ["spinach-raw", 60], ["egg-raw", 50], ["bean-sprouts", 50], ["carrot", 40], ["courgette-raw", 40], ["bean-paste", 15], ["sesame-oil", 9], ["sugar", 4], ["soy-sauce", 4]], lighter: "Less rice, and add the chilli paste by the spoon." },
      { id: "kimchi-stew", name: "Kimchi stew with rice", kind: "Main", line: "Kimchi, pork and tofu in a hot pot", items: [["kimchi", 150], ["tofu", 100], ["pork-shoulder", 60], ["rice-raw", 60], ["onion", 30], ["spring-onion", 10], ["sesame-oil", 4.5]], lighter: "Tuna or more tofu often takes the place of pork." },
      { id: "bulgogi", name: "Bulgogi with rice", kind: "Main", line: "Thin beef in a sweet soy marinade", items: [["steak-raw", 150], ["rice-raw", 60], ["onion", 40], ["lettuce", 36], ["soy-sauce", 18], ["sugar", 8], ["sesame-oil", 4.5], ["garlic", 5]], lighter: "Wrap it in lettuce leaves and take half the rice." },
      { id: "japchae", name: "Japchae", kind: "Main", line: "Glass noodles with vegetables and beef", items: [["glass-noodles", 60], ["spinach-raw", 50], ["beef-raw", 40], ["carrot", 40], ["mushrooms", 40], ["onion", 30], ["soy-sauce", 15], ["sesame-oil", 9], ["sugar", 6]], lighter: "Meant as a shared side. More vegetables than noodles." },
      { id: "tteokbokki", name: "Tteokbokki", kind: "Snack", line: "Chewy rice cakes in sweet chilli sauce", items: [["rice-raw", 90], ["egg-raw", 50], ["bean-paste", 20], ["spring-onion", 15], ["sugar", 10], ["soy-sauce", 5]], lighter: "Share it, with cabbage and egg added." },
      { id: "patbingsu", name: "Patbingsu", kind: "Sweet", line: "Shaved milk ice with sweet red beans", items: [["milk", 150], ["red-beans", 25], ["condensed-milk", 25], ["sugar", 12]], lighter: "One bowl is made for two." },
    ],
  },
  {
    slug: "thailand", name: "Thailand", line: "Sour, hot, salty and sweet on one plate", cover: "pad-thai",
    well: { text: "Lime, chilli and fresh herbs give the flavour, and soups and salads are full dishes of their own." },
    watch: { text: "Coconut milk is mostly saturated fat, and fish sauce is among the saltiest things in any kitchen.", s: ["satfat-review", "usda-sr"] },
    home: "Som tam is a salad pounded in a mortar, the same tool as a mukecha. Its heat will feel familiar.",
    recipes: ["thai-tofu-curry"],
    dishes: [
      { id: "tom-yum", name: "Tom yum", kind: "Soup", line: "Hot and sour shrimp soup", items: [["shrimp-raw", 120], ["mushrooms", 60], ["tomato", 50], ["lime-juice", 20], ["fish-sauce", 10], ["coriander", 5], ["chilli", 5]], lighter: "The clear version has no coconut or milk. Leave some broth." },
      { id: "tom-kha", name: "Tom kha gai", kind: "Soup", line: "Chicken soup with coconut milk", items: [["coconut-milk", 150], ["chicken-breast-raw", 100], ["mushrooms", 50], ["lime-juice", 15], ["fish-sauce", 8], ["coriander", 3], ["chilli", 3]], lighter: "Thin the coconut milk with stock, or order tom yum." },
      { id: "som-tam", name: "Som tam", kind: "Salad or side", line: "Pounded green papaya salad", items: [["papaya", 150], ["tomato", 50], ["fosolia-raw", 30], ["peanuts", 15], ["lime-juice", 15], ["fish-sauce", 10], ["sugar", 8], ["chilli", 3]], lighter: "Ask for less fish sauce and sugar. Add grilled chicken for a meal." },
      { id: "satay", name: "Chicken satay", kind: "Snack", line: "Skewers with peanut sauce", items: [["chicken-breast-raw", 120], ["coconut-milk", 40], ["cucumber", 30], ["peanut-butter", 25], ["sugar", 6], ["fish-sauce", 6], ["oil", 4.5]], lighter: "The chicken is lean. The sauce holds most of the energy." },
      { id: "pad-thai", name: "Pad thai", kind: "Main", line: "Rice noodles with shrimp, egg and peanuts", items: [["rice-noodles", 80], ["shrimp-raw", 80], ["egg-raw", 50], ["bean-sprouts", 50], ["oil", 18], ["peanuts", 15], ["sugar", 12], ["tamarind", 10], ["fish-sauce", 10], ["lime-juice", 10]], lighter: "More bean sprouts, fewer noodles, and no extra sugar at the table." },
      { id: "green-curry", name: "Green curry with rice", kind: "Main", line: "Chicken and aubergine in spiced coconut milk", items: [["coconut-milk", 150], ["chicken-raw", 130], ["aubergine-raw", 60], ["rice-raw", 60], ["chilli", 10], ["fish-sauce", 10], ["garlic", 5], ["ginger", 5], ["basil", 5], ["sugar", 5]], lighter: "Eat the pieces and leave half of the sauce." },
      { id: "pad-krapow", name: "Basil chicken with rice", kind: "Main", line: "Fast stir-fry with holy basil and a fried egg", items: [["chicken-raw", 140], ["rice-raw", 65], ["egg-raw", 50], ["oil", 18], ["basil", 10], ["garlic", 6], ["oyster-sauce", 8], ["chilli", 6], ["fish-sauce", 6], ["sugar", 4]], lighter: "A boiled egg instead of a fried one, and long beans in the pan." },
      { id: "mango-sticky-rice", name: "Mango sticky rice", kind: "Sweet", line: "Sweet coconut rice with ripe mango", items: [["mango", 130], ["coconut-milk", 80], ["sticky-rice", 60], ["sugar", 20], ["salt", 0.4]], lighter: "It is a meal's worth of energy. Share it, and take more mango." },
    ],
  },
  {
    slug: "mexico", name: "Mexico", line: "Maize, beans, chilli, lime and avocado", cover: "tacos-al-pastor",
    well: { text: "Beans and maize are the base of the everyday plate, and corn tortillas hold little fat or salt.", s: ["usda-sr"] },
    watch: { text: "Outside Mexico the dishes gain cheese, sour cream and fried shells. The street versions are lighter." },
    home: "Pozole is made from whole maize kernels, like nifro. A tortilla does the job of injera.",
    recipes: [],
    dishes: [
      { id: "huevos-rancheros", name: "Huevos rancheros", kind: "Breakfast", line: "Eggs on tortillas with salsa and beans", items: [["egg-raw", 100], ["tomato", 100], ["black-beans-tin", 80], ["corn-tortilla", 50], ["onion", 20], ["oil", 9], ["chilli", 5], ["salt", 0.6]], lighter: "Poach the eggs, and warm the tortillas instead of frying them." },
      { id: "pozole", name: "Pozole", kind: "Soup", line: "Maize and pork soup with raw toppings", items: [["stock-chicken", 200], ["hominy", 170], ["pork-shoulder", 100], ["cabbage-raw", 40], ["onion", 20], ["lime-juice", 10], ["oil", 4.5]], lighter: "Chicken is just as traditional. Pile on cabbage and radish." },
      { id: "guacamole", name: "Guacamole", kind: "Salad or side", line: "Mashed avocado with lime, and a tortilla", items: [["avocado", 100], ["tomato", 30], ["corn-tortilla", 25], ["onion", 15], ["lime-juice", 10], ["coriander", 4], ["chilli", 4], ["salt", 0.6]], lighter: "Good fat, but filling. Scoop it with vegetables, not crisps." },
      { id: "frijoles", name: "Pot beans", kind: "Salad or side", line: "Beans simmered with onion and garlic", items: [["black-beans", 60], ["onion", 20], ["oil", 4.5], ["garlic", 3], ["coriander", 3], ["salt", 1.2]], lighter: "Order these instead of refried beans." },
      { id: "tacos-al-pastor", name: "Tacos al pastor", kind: "Main", line: "Three small tacos with spiced pork and pineapple", items: [["pork-shoulder", 120], ["corn-tortilla", 75], ["pineapple", 40], ["onion", 20], ["lime-juice", 10], ["coriander", 5], ["oil", 4.5], ["salt", 1.2]], lighter: "Keep soft corn tortillas. Fish and chicken tacos are lighter still." },
      { id: "enchiladas", name: "Chicken enchiladas", kind: "Main", line: "Filled tortillas baked in sauce and cheese", items: [["tomatoes-tin", 120], ["chicken-raw", 100], ["corn-tortilla", 75], ["melting-cheese", 40], ["sour-cream", 20], ["onion", 20], ["oil", 9], ["chilli-powder", 3]], lighter: "Half the cheese, no sour cream, and beans on the side." },
      { id: "churros", name: "Churros", kind: "Sweet", line: "Fried dough sticks in sugar", items: [["flour", 45], ["sugar", 15], ["oil", 13.5], ["butter", 4.7], ["salt", 0.3]], lighter: "Two sticks, without the chocolate dip." },
    ],
  },
  {
    slug: "france", name: "France", line: "Butter in the north, olive oil in the south", cover: "ratatouille",
    well: { text: "Food from the south, such as ratatouille and niçoise salad, is vegetables, fish and olive oil. Meals are eaten slowly, in courses." },
    watch: { text: "Butter, cream and cheese are in the northern classics, and bacon hides in the stews. WHO links processed meat to bowel cancer.", s: ["satfat-review", "who-meat"] },
    home: "Bourguignon is a slow stew on an onion base, the same idea as a wot with wine in place of berbere.",
    recipes: ["steak-potatoes"],
    dishes: [
      { id: "croissant-coffee", name: "Croissant and milky coffee", kind: "Breakfast", line: "The café breakfast", items: [["croissant", 57], ["milk", 150]], lighter: "Bread with an egg fills you for longer. Keep the croissant for Sunday." },
      { id: "onion-soup", name: "Onion soup", kind: "Soup", line: "Browned onions under bread and cheese", items: [["onion", 250], ["stock-beef", 300], ["french-bread", 40], ["gruyere", 35], ["white-wine", 30], ["butter", 14.1], ["flour", 5]], lighter: "One thin slice of bread and half the cheese." },
      { id: "nicoise", name: "Niçoise salad", kind: "Salad or side", line: "Tuna, egg, green beans and olives", items: [["tomato", 80], ["tuna", 80], ["potato-raw", 80], ["fosolia-raw", 60], ["egg-raw", 50], ["lettuce", 36], ["olives", 22], ["olive-oil", 13.5]], lighter: "A full meal. Ask for the dressing on the side." },
      { id: "ratatouille", name: "Ratatouille", kind: "Main", line: "Summer vegetables stewed in olive oil", items: [["tomato", 150], ["aubergine-raw", 120], ["courgette-raw", 120], ["pepper-red", 80], ["onion", 50], ["olive-oil", 18], ["garlic", 5], ["salt", 1.3]], lighter: "Low in protein, so add eggs, beans or fish instead of more oil." },
      { id: "quiche", name: "Quiche lorraine", kind: "Main", line: "Egg and bacon tart", items: [["egg-raw", 50], ["cream", 45], ["flour", 35], ["bacon-raw", 35], ["butter", 18.8]], lighter: "Milk for half the cream, and leeks in place of bacon." },
      { id: "bourguignon", name: "Beef bourguignon", kind: "Main", line: "Beef stewed slowly in red wine", items: [["beef-raw", 180], ["red-wine", 120], ["carrot", 60], ["onion", 50], ["mushrooms", 50], ["bacon-raw", 15], ["olive-oil", 9], ["flour", 6], ["salt", 1]], lighter: "Leave out the bacon. Beef stock replaces the wine well." },
      { id: "mussels", name: "Mussels in white wine", kind: "Main", line: "A pot of mussels with herbs", items: [["mussels", 170], ["white-wine", 60], ["onion", 30], ["butter", 14.1], ["parsley", 5], ["garlic", 3]], lighter: "Lean and high in iron. Take bread or salad, not the fries." },
      { id: "crepe", name: "Crêpe with sugar", kind: "Sweet", line: "One thin pancake with butter", items: [["milk", 70], ["flour", 30], ["egg-raw", 20], ["sugar", 10], ["butter", 9.4]], lighter: "Fill it with fruit in place of butter and sugar." },
    ],
  },
  {
    slug: "united-states", name: "United States", line: "Big plates, grills, beans and baked comfort food", cover: "pancakes",
    well: { text: "Chili, bean stews and main-dish salads are home classics with plenty of protein." },
    watch: { text: "Portions are large and sweetness hides in sauces. On an ultra-processed diet, people ate about 500 kcal a day more.", s: ["upf-trial"] },
    home: "Chili with beans is a thick, mild cousin of a meat and bean wot.",
    recipes: ["homemade-burger"],
    dishes: [
      { id: "pancakes", name: "Pancakes with maple syrup", kind: "Breakfast", line: "A stack of three with butter", items: [["milk", 110], ["flour", 75], ["maple-syrup", 60], ["egg-raw", 25], ["butter", 18.8], ["sugar", 5], ["salt", 0.8]], lighter: "One or two, with fruit and a spoon of syrup." },
      { id: "clam-chowder", name: "Clam chowder", kind: "Soup", line: "Creamy soup of clams and potato", items: [["milk", 150], ["potato-raw", 100], ["clams", 60], ["cream", 45], ["onion", 30], ["bacon-raw", 10], ["flour", 8], ["butter", 7], ["salt", 1]], lighter: "The red Manhattan style uses tomato, not cream." },
      { id: "cobb-salad", name: "Cobb salad", kind: "Salad or side", line: "Chicken, egg, avocado, bacon and blue cheese", items: [["lettuce", 108], ["chicken-breast", 100], ["tomato", 80], ["egg", 50], ["avocado", 50], ["blue-cheese", 25], ["bacon", 17], ["olive-oil", 13.5], ["vinegar", 10]], lighter: "A salad in name only. Drop the bacon or the cheese." },
      { id: "mac-cheese", name: "Macaroni cheese", kind: "Main", line: "Pasta in cheddar sauce", items: [["milk", 130], ["pasta-raw", 80], ["cheddar", 60], ["butter", 11.75], ["flour", 8], ["salt", 0.4]], lighter: "A small side, or stir in broccoli and use less cheese." },
      { id: "fried-chicken", name: "Fried chicken", kind: "Main", line: "Two pieces with skin in seasoned flour", items: [["chicken-skin", 180], ["flour", 35], ["milk", 30], ["oil", 13.5], ["salt", 2]], lighter: "Oven-baked in the same coating, without the skin." },
      { id: "ribs", name: "Barbecue ribs", kind: "Main", line: "Half a rack of pork in sweet sauce", items: [["pork-ribs", 220], ["bbq-sauce", 50], ["salt", 1]], lighter: "Smoked chicken or turkey, with the sauce on the side." },
      { id: "chili", name: "Chili con carne", kind: "Main", line: "Beef and beans in spiced tomato", items: [["tomatoes-tin", 150], ["mince-raw", 110], ["kidney-tin", 100], ["onion", 40], ["oil", 6.75], ["chilli-powder", 4]], lighter: "Double the beans and halve the beef." },
      { id: "apple-pie", name: "Apple pie", kind: "Sweet", line: "One slice, both crusts", items: [["apple", 110], ["flour", 35], ["sugar", 22], ["butter", 18.8]], lighter: "One crust, or baked apple with cinnamon." },
    ],
  },
];

export const DISHES = COUNTRIES.flatMap((c) => c.dishes.map((d) => ({ ...d, country: c })));
