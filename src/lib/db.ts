import "server-only";
import { mkdirSync } from "node:fs";
import { dirname, isAbsolute, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { Pool } from "pg";

export type Product = {
  id: number;
  name: string;
  category: string;
  unit: string;
  price: number;
  mrp: number;
  emoji: string;
  color: string;
  badge: string;
  rating: number;
  stock: number;
};

type ProductSeed = Omit<Product, "id">;
const productSeeds: ProductSeed[] = [
  { name: "Red tomatoes", category: "Vegetables", unit: "500 g", price: 28, mrp: 35, emoji: "🍅", color: "#fff0e9", badge: "Farm fresh", rating: 4.8, stock: 50 },
  { name: "Potatoes", category: "Vegetables", unit: "1 kg", price: 35, mrp: 42, emoji: "🥔", color: "#f7efdf", badge: "Everyday low price", rating: 4.7, stock: 50 },
  { name: "Red onions", category: "Vegetables", unit: "1 kg", price: 39, mrp: 49, emoji: "🧅", color: "#f5e9ef", badge: "Kitchen staple", rating: 4.7, stock: 50 },
  { name: "Fresh spinach", category: "Vegetables", unit: "1 bunch", price: 25, mrp: 30, emoji: "🥬", color: "#e9f5e8", badge: "Picked today", rating: 4.8, stock: 30 },
  { name: "Carrots", category: "Vegetables", unit: "500 g", price: 32, mrp: 40, emoji: "🥕", color: "#fff1e4", badge: "Farm fresh", rating: 4.7, stock: 40 },
  { name: "Cucumber", category: "Vegetables", unit: "500 g", price: 30, mrp: 39, emoji: "🥒", color: "#e9f5e8", badge: "Picked today", rating: 4.6, stock: 40 },
  { name: "Green capsicum", category: "Vegetables", unit: "500 g", price: 45, mrp: 55, emoji: "🫑", color: "#e9f5e8", badge: "Farm fresh", rating: 4.6, stock: 30 },
  { name: "Cauliflower", category: "Vegetables", unit: "1 pc", price: 39, mrp: 49, emoji: "🥦", color: "#f0f5e9", badge: "Picked today", rating: 4.5, stock: 25 },
  { name: "Broccoli", category: "Vegetables", unit: "1 pc", price: 69, mrp: 85, emoji: "🥦", color: "#e9f5e8", badge: "Fresh pick", rating: 4.7, stock: 25 },
  { name: "Green peas", category: "Vegetables", unit: "500 g", price: 55, mrp: 69, emoji: "🫛", color: "#eff5e2", badge: "Sweet & fresh", rating: 4.6, stock: 30 },
  { name: "Garlic", category: "Vegetables", unit: "200 g", price: 34, mrp: 42, emoji: "🧄", color: "#f7f3eb", badge: "Kitchen staple", rating: 4.7, stock: 30 },
  { name: "Ginger", category: "Vegetables", unit: "200 g", price: 28, mrp: 35, emoji: "🫚", color: "#f6eee4", badge: "Fresh pick", rating: 4.7, stock: 25 },
  { name: "Green chillies", category: "Vegetables", unit: "100 g", price: 15, mrp: 20, emoji: "🌶️", color: "#eff5e2", badge: "A little heat", rating: 4.5, stock: 30 },
  { name: "Lemons", category: "Vegetables", unit: "4 pcs", price: 25, mrp: 32, emoji: "🍋", color: "#fff8d7", badge: "Fresh pick", rating: 4.6, stock: 35 },
  { name: "Brinjal", category: "Vegetables", unit: "500 g", price: 35, mrp: 45, emoji: "🍆", color: "#f2eafa", badge: "Picked today", rating: 4.5, stock: 25 },
  { name: "Lady finger", category: "Vegetables", unit: "500 g", price: 39, mrp: 49, emoji: "🥬", color: "#e9f5e8", badge: "Farm fresh", rating: 4.6, stock: 25 },
  { name: "Pumpkin", category: "Vegetables", unit: "500 g", price: 29, mrp: 36, emoji: "🎃", color: "#fff1e4", badge: "Fresh pick", rating: 4.5, stock: 25 },
  { name: "Green beans", category: "Vegetables", unit: "500 g", price: 45, mrp: 55, emoji: "🫛", color: "#e9f5e8", badge: "Picked today", rating: 4.6, stock: 25 },
  { name: "Sweet corn", category: "Vegetables", unit: "2 pcs", price: 35, mrp: 44, emoji: "🌽", color: "#fff8d7", badge: "Farm fresh", rating: 4.7, stock: 25 },
  { name: "Coriander leaves", category: "Vegetables", unit: "1 bunch", price: 12, mrp: 15, emoji: "🌿", color: "#e9f5e8", badge: "Picked today", rating: 4.8, stock: 30 },
  { name: "Bananas", category: "Fruits", unit: "6 pcs", price: 48, mrp: 60, emoji: "🍌", color: "#fff8d7", badge: "Fresh pick", rating: 4.8, stock: 40 },
  { name: "Red apples", category: "Fruits", unit: "4 pcs", price: 129, mrp: 159, emoji: "🍎", color: "#fff0e9", badge: "Farm fresh", rating: 4.8, stock: 30 },
  { name: "Alphonso mangoes", category: "Fruits", unit: "500 g", price: 149, mrp: 199, emoji: "🥭", color: "#fff1e4", badge: "Season special", rating: 4.7, stock: 20 },
  { name: "Full cream milk", category: "Dairy", unit: "1 L", price: 68, mrp: 72, emoji: "🥛", color: "#eaf5fc", badge: "Daily essential", rating: 4.8, stock: 60 },
  { name: "Toned milk", category: "Dairy", unit: "1 L", price: 58, mrp: 62, emoji: "🥛", color: "#eaf5fc", badge: "Daily essential", rating: 4.7, stock: 60 },
  { name: "Farm eggs", category: "Dairy", unit: "6 pcs", price: 59, mrp: 72, emoji: "🥚", color: "#f7efdf", badge: "Farm fresh", rating: 4.9, stock: 40 },
  { name: "Salted butter", category: "Dairy", unit: "100 g", price: 58, mrp: 62, emoji: "🧈", color: "#fff8d7", badge: "Daily essential", rating: 4.8, stock: 35 },
  { name: "Sandwich bread", category: "Dairy", unit: "400 g", price: 65, mrp: 79, emoji: "🍞", color: "#f7efdf", badge: "Baked fresh", rating: 4.8, stock: 35 },
  { name: "Salted potato chips", category: "Snacks", unit: "52 g", price: 20, mrp: 25, emoji: "🥔", color: "#fff1e4", badge: "Snack time", rating: 4.6, stock: 50 },
  { name: "Orange juice", category: "Drinks", unit: "1 L", price: 99, mrp: 120, emoji: "🧃", color: "#fff1e4", badge: "Real fruit", rating: 4.5, stock: 30 },
  { name: "Dish wash liquid", category: "Household", unit: "500 ml", price: 89, mrp: 110, emoji: "🧼", color: "#eaf5ed", badge: "Home essential", rating: 4.9, stock: 30 },
  { name: "Aloe face wash", category: "Personal care", unit: "100 ml", price: 119, mrp: 149, emoji: "🧴", color: "#eef5e8", badge: "Daily care", rating: 4.7, stock: 25 },
  { name: "Wireless earbuds", category: "Electronics", unit: "1 pc", price: 999, mrp: 1499, emoji: "🎧", color: "#f0f1f2", badge: "Quick tech", rating: 4.6, stock: 12 },
  { name: "USB-C fast charger", category: "Electronics", unit: "1 pc", price: 499, mrp: 699, emoji: "🔌", color: "#f0f1f2", badge: "Everyday tech", rating: 4.7, stock: 15 },
  { name: "Power bank 10,000 mAh", category: "Electronics", unit: "1 pc", price: 1299, mrp: 1699, emoji: "🔋", color: "#f0f1f2", badge: "Top pick", rating: 4.6, stock: 10 },
  { name: "Bluetooth speaker", category: "Electronics", unit: "1 pc", price: 899, mrp: 1199, emoji: "🔊", color: "#f0f1f2", badge: "Good sound", rating: 4.5, stock: 10 },
  { name: "LED desk lamp", category: "Electronics", unit: "1 pc", price: 699, mrp: 899, emoji: "💡", color: "#fff8d7", badge: "Home tech", rating: 4.7, stock: 10 },
];

// Broad demo catalog based on the requested quick-commerce aisles. Prices and
// stock are illustrative and are not live store availability.
const addedProducts: Array<[string, string, string, number, string]> = [
  ["Sweet potato", "Vegetables", "500 g", 39, "🍠"], ["Beetroot", "Vegetables", "500 g", 32, "🫜"], ["Radish", "Vegetables", "500 g", 28, "🥕"], ["Turnip", "Vegetables", "500 g", 35, "🥕"],
  ["French beans", "Vegetables", "500 g", 45, "🫛"], ["Cluster beans", "Vegetables", "250 g", 32, "🫛"], ["Broad beans", "Vegetables", "250 g", 38, "🫛"], ["Green cabbage", "Vegetables", "1 pc", 35, "🥬"],
  ["Red capsicum", "Vegetables", "250 g", 55, "🫑"], ["Yellow capsicum", "Vegetables", "250 g", 59, "🫑"], ["Bottle gourd", "Vegetables", "1 pc", 39, "🥒"], ["Ridge gourd", "Vegetables", "500 g", 40, "🥒"],
  ["Snake gourd", "Vegetables", "500 g", 39, "🥒"], ["Bitter gourd", "Vegetables", "500 g", 42, "🥒"], ["Ash gourd", "Vegetables", "500 g", 35, "🥒"], ["Ivy gourd (tindora)", "Vegetables", "250 g", 35, "🥒"],
  ["Mint leaves", "Vegetables", "1 bunch", 15, "🌿"], ["Curry leaves", "Vegetables", "1 bunch", 12, "🌿"], ["Methi leaves", "Vegetables", "1 bunch", 20, "🌿"], ["Dill leaves", "Vegetables", "1 bunch", 20, "🌿"],
  ["Amaranth leaves", "Vegetables", "1 bunch", 20, "🌿"], ["Spring onions", "Vegetables", "1 bunch", 25, "🧅"], ["Lettuce", "Vegetables", "1 pc", 49, "🥬"], ["Parsley", "Vegetables", "1 bunch", 35, "🌿"], ["Celery", "Vegetables", "1 bunch", 49, "🌿"], ["Basil", "Vegetables", "1 bunch", 35, "🌿"],
  ["Raw banana", "Vegetables", "2 pcs", 25, "🍌"], ["Raw mango", "Vegetables", "500 g", 45, "🥭"], ["Raw papaya", "Vegetables", "1 pc", 39, "🥭"], ["Drumstick", "Vegetables", "250 g", 35, "🥒"], ["Coconut", "Vegetables", "1 pc", 38, "🥥"], ["Yam (suran)", "Vegetables", "500 g", 49, "🥔"], ["Colocasia (arbi)", "Vegetables", "500 g", 45, "🥔"], ["Fresh tamarind", "Vegetables", "200 g", 35, "🫘"],
  ["Zucchini", "Vegetables", "500 g", 65, "🥒"], ["Cherry tomatoes", "Vegetables", "200 g", 59, "🍅"], ["Baby corn", "Vegetables", "200 g", 45, "🌽"], ["Button mushrooms", "Vegetables", "200 g", 59, "🍄"], ["Oyster mushrooms", "Vegetables", "200 g", 89, "🍄"], ["Asparagus", "Vegetables", "200 g", 129, "🥦"], ["Leeks", "Vegetables", "250 g", 69, "🧅"],
  ["Cut mixed vegetables", "Vegetables", "250 g", 49, "🥗"], ["Peeled garlic", "Vegetables", "100 g", 35, "🧄"], ["Fresh sprouts", "Vegetables", "200 g", 35, "🌱"], ["Salad mix", "Vegetables", "200 g", 59, "🥗"], ["Soup vegetable mix", "Vegetables", "250 g", 55, "🥣"], ["Organic carrots", "Vegetables", "500 g", 59, "🥕"], ["Organic tomatoes", "Vegetables", "500 g", 55, "🍅"], ["Organic spinach", "Vegetables", "1 bunch", 39, "🥬"],
  ["Oranges", "Fruits", "4 pcs", 69, "🍊"], ["Pomegranate", "Fruits", "2 pcs", 99, "🍎"], ["Green grapes", "Fruits", "500 g", 79, "🍇"], ["Black grapes", "Fruits", "500 g", 89, "🍇"], ["Papaya", "Fruits", "1 pc", 59, "🍈"], ["Watermelon", "Fruits", "1 pc", 99, "🍉"], ["Muskmelon", "Fruits", "1 pc", 69, "🍈"],
  ["Robusta bananas", "Fruits", "6 pcs", 45, "🍌"], ["Yelakki bananas", "Fruits", "6 pcs", 59, "🍌"], ["Red bananas", "Fruits", "6 pcs", 69, "🍌"], ["Green apples", "Fruits", "4 pcs", 119, "🍏"], ["Mosambi (sweet lime)", "Fruits", "4 pcs", 65, "🍊"],
  ["Pineapple", "Fruits", "1 pc", 79, "🍍"], ["Guava", "Fruits", "500 g", 59, "🍐"], ["Kiwi", "Fruits", "3 pcs", 99, "🥝"], ["Pear", "Fruits", "500 g", 89, "🍐"], ["Plum", "Fruits", "500 g", 99, "🍑"], ["Strawberries", "Fruits", "200 g", 119, "🍓"], ["Blueberries", "Fruits", "125 g", 199, "🫐"], ["Dragon fruit", "Fruits", "1 pc", 99, "🐉"], ["Avocado", "Fruits", "1 pc", 89, "🥑"], ["Custard apple", "Fruits", "500 g", 99, "🍈"], ["Dates", "Fruits", "250 g", 99, "🌴"], ["Cut fruit bowl", "Fruits", "200 g", 79, "🍉"], ["Seasonal fruit basket", "Fruits", "1 basket", 299, "🧺"], ["Dry fruit mix", "Fruits", "200 g", 199, "🥜"],
  ["Floor cleaner", "Household", "1 L", 149, "🧴"], ["Toilet cleaner", "Household", "500 ml", 99, "🧴"], ["Bathroom cleaner", "Household", "500 ml", 119, "🧴"], ["Glass cleaner", "Household", "500 ml", 99, "🧴"], ["Drain cleaner", "Household", "500 ml", 129, "🧴"], ["Dishwash bar", "Household", "1 pc", 25, "🧼"], ["Dishwash gel", "Household", "500 ml", 99, "🧼"], ["Dishwasher tablets", "Household", "10 pcs", 199, "🧼"],
  ["Detergent powder", "Household", "1 kg", 119, "🧺"], ["Liquid detergent", "Household", "1 L", 179, "🧺"], ["Detergent bars", "Household", "4 pcs", 45, "🧼"], ["Fabric softener", "Household", "1 L", 129, "🧴"], ["Stain remover", "Household", "500 ml", 149, "🧴"], ["Bleach", "Household", "500 ml", 69, "🧴"], ["Phenyl", "Household", "1 L", 99, "🧴"], ["Disinfectant spray", "Household", "500 ml", 149, "🧴"], ["Hand sanitizer", "Household", "250 ml", 99, "🧴"], ["Naphthalene balls", "Household", "100 g", 39, "⚪"],
  ["Broom", "Household", "1 pc", 149, "🧹"], ["Floor mop", "Household", "1 pc", 249, "🧹"], ["Dustpan", "Household", "1 pc", 59, "🧹"], ["Scrub pads", "Household", "3 pcs", 39, "🧽"], ["Kitchen sponges", "Household", "2 pcs", 35, "🧽"], ["Cleaning brushes", "Household", "1 pc", 69, "🧹"], ["Cleaning wipes", "Household", "30 pcs", 99, "🧻"], ["Microfiber cloth", "Household", "1 pc", 79, "🧽"], ["Cleaning gloves", "Household", "1 pair", 69, "🧤"], ["Bucket", "Household", "1 pc", 199, "🪣"], ["Bathroom mug", "Household", "1 pc", 49, "🥤"],
  ["Facial tissues", "Household", "100 pulls", 79, "🧻"], ["Toilet paper", "Household", "2 rolls", 99, "🧻"], ["Kitchen rolls", "Household", "2 rolls", 119, "🧻"], ["Paper napkins", "Household", "100 pcs", 49, "🧻"], ["Garbage bags", "Household", "30 pcs", 99, "🗑️"], ["Aluminium foil", "Household", "9 m", 99, "📦"], ["Cling wrap", "Household", "20 m", 89, "📦"], ["Butter paper", "Household", "10 m", 69, "📦"], ["Disposable cups", "Household", "25 pcs", 79, "🥤"], ["Disposable plates", "Household", "25 pcs", 99, "🍽️"], ["Disposable spoons", "Household", "25 pcs", 49, "🥄"], ["Zip pouches", "Household", "10 pcs", 69, "📦"],
  ["Mosquito coils", "Household", "10 pcs", 59, "🦟"], ["Mosquito liquid refill", "Household", "1 refill", 99, "🦟"], ["Mosquito repellent spray", "Household", "150 ml", 149, "🦟"], ["Cockroach and ant control", "Household", "1 pc", 129, "🪳"], ["Room freshener", "Household", "250 ml", 149, "🌸"], ["Toilet freshener", "Household", "1 pc", 99, "🌸"], ["Car freshener", "Household", "1 pc", 149, "🚗"], ["Matchbox pack", "Household", "10 boxes", 25, "🔥"], ["Scented candles", "Household", "2 pcs", 99, "🕯️"], ["Gas lighter", "Household", "1 pc", 99, "🔥"], ["AA batteries", "Household", "4 pcs", 99, "🔋"], ["LED bulb", "Household", "1 pc", 99, "💡"], ["Extension board", "Household", "1 pc", 399, "🔌"], ["Power plug", "Household", "1 pc", 99, "🔌"], ["Adhesive tape", "Household", "1 pc", 35, "📦"], ["Glue stick", "Household", "1 pc", 49, "🖇️"], ["Clothes hangers", "Household", "5 pcs", 129, "👕"], ["Clothespins", "Household", "12 pcs", 49, "📌"], ["Laundry basket", "Household", "1 pc", 399, "🧺"], ["Incense sticks", "Pooja", "1 pack", 45, "🪔"], ["Dhoop sticks", "Pooja", "1 pack", 49, "🪔"], ["Camphor", "Pooja", "50 g", 69, "🪔"], ["Lamp oil", "Pooja", "500 ml", 99, "🪔"], ["Pooja wicks", "Pooja", "1 pack", 35, "🪔"], ["Pooja flowers", "Pooja", "1 pack", 49, "💐"], ["Flower garland", "Pooja", "1 pc", 69, "💐"], ["Kumkum", "Pooja", "1 pack", 25, "🔴"], ["Turmeric powder", "Pooja", "100 g", 35, "🟡"], ["Sandalwood paste", "Pooja", "1 pack", 49, "🪔"], ["Pooja thali set", "Pooja", "1 set", 249, "🪔"],
  ["Notebook", "Stationery & pets", "1 pc", 49, "📓"], ["Ball pens", "Stationery & pets", "5 pcs", 49, "🖊️"], ["USB cable", "Stationery & pets", "1 pc", 199, "🔌"], ["Pet food", "Stationery & pets", "500 g", 199, "🐾"], ["Pet treats", "Stationery & pets", "100 g", 99, "🐾"], ["Potato chips - masala", "Snacks", "52 g", 20, "🥔"], ["Cream and onion chips", "Snacks", "52 g", 20, "🥔"], ["Tomato chips", "Snacks", "52 g", 20, "🥔"], ["Cheese chips", "Snacks", "52 g", 20, "🥔"], ["Banana chips", "Snacks", "150 g", 59, "🍌"], ["Sweet potato chips", "Snacks", "100 g", 59, "🍠"], ["Nachos", "Snacks", "150 g", 69, "🌮"], ["Microwave popcorn", "Snacks", "3 packs", 99, "🍿"], ["Corn puffs", "Snacks", "60 g", 20, "🌽"], ["Bhujia", "Snacks", "200 g", 55, "🥨"], ["Sev", "Snacks", "200 g", 49, "🥨"], ["Mixture namkeen", "Snacks", "200 g", 59, "🥨"], ["Roasted peanuts", "Snacks", "200 g", 59, "🥜"], ["Khakhra", "Snacks", "200 g", 79, "🫓"], ["Murukku", "Snacks", "200 g", 69, "🥨"], ["Papad", "Snacks", "200 g", 59, "🫓"], ["Roasted makhana", "Snacks", "100 g", 99, "🍿"], ["Tea biscuits", "Snacks", "250 g", 35, "🍪"], ["Digestive biscuits", "Snacks", "250 g", 59, "🍪"], ["Cream biscuits", "Snacks", "150 g", 30, "🍪"], ["Butter cookies", "Snacks", "200 g", 89, "🍪"], ["Rusk toast", "Snacks", "200 g", 49, "🍞"], ["Chocolate cake", "Snacks", "1 pc", 99, "🍰"], ["Chocolate bar", "Snacks", "1 pc", 40, "🍫"], ["Assorted candies", "Snacks", "100 g", 49, "🍬"], ["Gulab jamun tin", "Snacks", "500 g", 149, "🍮"], ["Instant noodles", "Snacks", "4 packs", 60, "🍜"], ["Pasta", "Snacks", "500 g", 79, "🍝"], ["Instant soup", "Snacks", "1 pack", 35, "🥣"], ["Poha", "Snacks", "500 g", 59, "🍚"], ["Ready-to-eat meal", "Snacks", "1 pack", 129, "🍱"], ["Frozen samosa", "Snacks", "400 g", 129, "🥟"], ["Frozen fries", "Snacks", "400 g", 129, "🍟"], ["Frozen momos", "Snacks", "400 g", 149, "🥟"], ["Almonds", "Snacks", "200 g", 199, "🥜"], ["Cashews", "Snacks", "200 g", 229, "🥜"], ["Walnuts", "Snacks", "200 g", 249, "🥜"], ["Raisins", "Snacks", "200 g", 99, "🍇"], ["Chia seeds", "Snacks", "200 g", 129, "🌱"], ["Trail mix", "Snacks", "200 g", 179, "🥜"], ["Protein bar", "Snacks", "1 pc", 69, "🍫"], ["Granola bar", "Snacks", "1 pc", 49, "🍫"], ["Roasted chana", "Snacks", "200 g", 49, "🥜"], ["Puffed rice", "Snacks", "200 g", 35, "🍚"], ["Soft drink", "Drinks", "750 ml", 45, "🥤"], ["Coconut water", "Drinks", "1 pc", 45, "🥥"], ["Energy drink", "Drinks", "250 ml", 99, "🥤"], ["Iced tea", "Drinks", "500 ml", 49, "🧋"], ["Cold coffee", "Drinks", "250 ml", 45, "🥤"], ["Lassi", "Drinks", "200 ml", 30, "🥛"], ["Buttermilk", "Drinks", "200 ml", 20, "🥛"], ["Packaged water", "Drinks", "1 L", 20, "💧"], ["Chocolate spread", "Snacks", "350 g", 199, "🍫"], ["Fruit jam", "Snacks", "250 g", 99, "🍓"], ["Honey", "Snacks", "250 g", 149, "🍯"], ["Mayonnaise", "Snacks", "250 g", 99, "🥫"], ["Tomato ketchup", "Snacks", "500 g", 99, "🍅"], ["Salsa dip", "Snacks", "250 g", 99, "🥫"], ["Ice cream tub", "Snacks", "500 ml", 199, "🍨"], ["Ice cream cone", "Snacks", "1 pc", 49, "🍦"], ["Kulfi", "Snacks", "1 pc", 35, "🍦"], ["Dessert cup", "Snacks", "1 pc", 79, "🍮"],  ["Coriander powder", "Masala, Oil & More", "100 g", 55, "🌿"], ["Cumin powder", "Masala, Oil & More", "100 g", 65, "🌿"], ["Cumin seeds", "Masala, Oil & More", "100 g", 45, "🌿"], ["Turmeric spice powder", "Masala, Oil & More", "100 g", 39, "🟡"],
  ["Kashmiri chilli powder", "Masala, Oil & More", "100 g", 79, "🌶️"], ["Red chilli powder", "Masala, Oil & More", "100 g", 59, "🌶️"], ["Garam masala", "Masala, Oil & More", "100 g", 69, "🌿"], ["Sambar powder", "Masala, Oil & More", "100 g", 59, "🌿"],
  ["Black pepper powder", "Masala, Oil & More", "50 g", 49, "🌿"], ["Mustard seeds", "Masala, Oil & More", "100 g", 35, "🌿"], ["Fennel seeds", "Masala, Oil & More", "100 g", 49, "🌿"], ["Green cardamom", "Masala, Oil & More", "50 g", 99, "🌿"],
  ["Cinnamon sticks", "Masala, Oil & More", "50 g", 45, "🌿"], ["Kitchen king masala", "Masala, Oil & More", "100 g", 65, "🌿"], ["Sunflower oil", "Masala, Oil & More", "1 L", 149, "🫒"], ["Groundnut oil", "Masala, Oil & More", "1 L", 189, "🫒"],
  ["Mustard oil", "Masala, Oil & More", "1 L", 179, "🫒"], ["Olive oil", "Masala, Oil & More", "500 ml", 299, "🫒"], ["Pure ghee", "Masala, Oil & More", "500 ml", 299, "🧈"], ["Iodized salt", "Masala, Oil & More", "1 kg", 25, "🧂"],
  ["White sugar", "Masala, Oil & More", "1 kg", 49, "🧂"], ["Jaggery powder", "Masala, Oil & More", "500 g", 59, "🟤"],  ["Lay's Classic Salted Chips", "Snacks", "52 g", 20, "🥔"], ["Lay's Magic Masala Chips", "Snacks", "52 g", 20, "🌶️"], ["Lay's American Style Cream & Onion", "Snacks", "52 g", 20, "🧅"], ["Lay's Spanish Tomato Tango", "Snacks", "52 g", 20, "🍅"],
  ["Bingo Mad Angles", "Snacks", "72 g", 20, "🔺"], ["Bingo Tedhe Medhe", "Snacks", "60 g", 20, "🥨"], ["Pringles Original", "Snacks", "107 g", 99, "🥔"], ["Uncle Chipps Classic Salted", "Snacks", "55 g", 20, "🥔"], ["Balaji Masala Wafers", "Snacks", "150 g", 45, "🌶️"], ["Haldiram's Aloo Chips", "Snacks", "150 g", 49, "🥔"],
  ["Tapioca chips", "Snacks", "150 g", 59, "🍘"], ["Jackfruit chips", "Snacks", "100 g", 69, "🍈"], ["Ragi chips", "Snacks", "100 g", 59, "🌾"], ["Beetroot chips", "Snacks", "100 g", 59, "🟣"],
  ["Kurkure Masala Munch", "Snacks", "75 g", 20, "🌶️"], ["Kurkure Green Chutney", "Snacks", "75 g", 20, "🌿"], ["Kurkure Solid Masti", "Snacks", "75 g", 20, "🔥"], ["Cheetos Crunchy Puffs", "Snacks", "50 g", 30, "🧀"], ["Doritos Nacho Cheese", "Snacks", "100 g", 49, "🔺"], ["Tortilla chips", "Snacks", "150 g", 69, "🌽"], ["Corn rings", "Snacks", "60 g", 20, "⭕"], ["Puffcorn", "Snacks", "60 g", 25, "🍿"], ["Caramel popcorn", "Snacks", "80 g", 49, "🍿"], ["Cheese popcorn", "Snacks", "80 g", 49, "🧀"], ["Peri peri popcorn", "Snacks", "80 g", 49, "🍿"],
  ["Haldiram's Aloo Bhujia", "Snacks", "200 g", 65, "🥨"], ["Haldiram's Bhujia Sev", "Snacks", "200 g", 65, "🥨"], ["Moong dal namkeen", "Snacks", "200 g", 55, "🫘"], ["Khatta Meetha Mixture", "Snacks", "200 g", 59, "🥨"], ["Navratan Mixture", "Snacks", "200 g", 79, "🥜"], ["Punjabi Tadka Mixture", "Snacks", "200 g", 69, "🌶️"], ["Kaju Mixture", "Snacks", "200 g", 99, "🥜"], ["Chana Jor Garam", "Snacks", "200 g", 49, "🫘"], ["Lasooni Sev", "Snacks", "200 g", 59, "🧄"],
  ["Chakli", "Snacks", "200 g", 69, "🥨"], ["Kodubale", "Snacks", "200 g", 69, "🥨"], ["Nippattu", "Snacks", "200 g", 69, "🫓"], ["Thengolu", "Snacks", "200 g", 69, "🥨"], ["Ribbon Pakoda", "Snacks", "200 g", 69, "🥨"], ["Kara Boondi", "Snacks", "200 g", 59, "🥨"], ["Mysore Pak", "Snacks", "250 g", 149, "🍮"], ["Thepla", "Snacks", "4 pcs", 59, "🫓"], ["Mathri", "Snacks", "200 g", 59, "🥨"], ["Namak Para", "Snacks", "200 g", 49, "🥨"], ["Fafda", "Snacks", "200 g", 59, "🥨"], ["Gathiya", "Snacks", "200 g", 55, "🥨"], ["Dalmoth", "Snacks", "200 g", 59, "🥜"],
  ["Masala peanuts", "Snacks", "200 g", 59, "🥜"], ["Peanut Chikki", "Snacks", "200 g", 79, "🥜"], ["Til Chikki", "Snacks", "200 g", 89, "🌰"], ["Dry Fruit Chikki", "Snacks", "200 g", 129, "🥜"], ["Plain Makhana", "Snacks", "80 g", 99, "🍿"], ["Peri Peri Makhana", "Snacks", "80 g", 109, "🌶️"], ["Cheese Makhana", "Snacks", "80 g", 109, "🧀"], ["Plain Papad", "Snacks", "200 g", 49, "🫓"], ["Masala Papad", "Snacks", "200 g", 59, "🌶️"], ["Rice Papad", "Snacks", "200 g", 49, "🍚"], ["Sabudana Papad", "Snacks", "200 g", 59, "⚪"],
  ["Parle-G Biscuits", "Snacks", "250 g", 30, "🍪"], ["Marie Gold Biscuits", "Snacks", "250 g", 40, "🍪"], ["Good Day Butter Cookies", "Snacks", "200 g", 40, "🍪"], ["Good Day Cashew Cookies", "Snacks", "200 g", 50, "🍪"], ["Good Day Pista Badam Cookies", "Snacks", "200 g", 50, "🍪"], ["Britannia 50-50 Biscuits", "Snacks", "200 g", 35, "🍪"], ["Monaco Biscuits", "Snacks", "200 g", 30, "🍪"], ["Krackjack Biscuits", "Snacks", "200 g", 35, "🍪"], ["Hide & Seek Cookies", "Snacks", "120 g", 35, "🍪"], ["Milk Bikis Biscuits", "Snacks", "150 g", 30, "🍪"], ["Tiger Glucose Biscuits", "Snacks", "200 g", 25, "🍪"], ["Oreo Original Cookies", "Snacks", "120 g", 30, "🍪"], ["Bourbon Cream Biscuits", "Snacks", "150 g", 35, "🍪"], ["Jim Jam Biscuits", "Snacks", "150 g", 35, "🍪"], ["Dark Fantasy Choco Fills", "Snacks", "75 g", 40, "🍫"], ["Sunfeast Cream Biscuits", "Snacks", "150 g", 30, "🍪"],
  ["Ragi Biscuits", "Snacks", "200 g", 59, "🌾"], ["Oats Cookies", "Snacks", "200 g", 69, "🌾"], ["Multigrain Biscuits", "Snacks", "200 g", 69, "🌾"], ["Sugar-Free Biscuits", "Snacks", "150 g", 79, "🍪"], ["High-Protein Cookies", "Snacks", "150 g", 99, "💪"], ["Khari Puff", "Snacks", "200 g", 59, "🥐"], ["Cake Slices", "Snacks", "2 pcs", 69, "🍰"], ["Chocolate Muffins", "Snacks", "2 pcs", 79, "🧁"], ["Brownie Bites", "Snacks", "4 pcs", 99, "🍫"], ["Butter Croissant", "Snacks", "1 pc", 59, "🥐"], ["Chocolate Doughnuts", "Snacks", "2 pcs", 89, "🍩"], ["Veg Puffs", "Snacks", "2 pcs", 49, "🥐"],
  ["Cadbury Dairy Milk", "Snacks", "1 pc", 40, "🍫"], ["Cadbury 5 Star", "Snacks", "1 pc", 20, "🍫"], ["Cadbury Perk", "Snacks", "1 pc", 10, "🍫"], ["KitKat Chocolate", "Snacks", "1 pc", 25, "🍫"], ["Nestle Munch", "Snacks", "1 pc", 10, "🍫"], ["Snickers Bar", "Snacks", "1 pc", 50, "🍫"], ["Bounty Chocolate", "Snacks", "1 pc", 60, "🍫"], ["Ferrero Rocher 3 Pack", "Snacks", "3 pcs", 149, "🍫"], ["Lindt Dark Chocolate", "Snacks", "100 g", 199, "🍫"], ["Toblerone Chocolate", "Snacks", "100 g", 199, "🍫"], ["Eclairs Candy Pack", "Snacks", "100 g", 35, "🍬"], ["Kismi Toffee Pack", "Snacks", "100 g", 35, "🍬"], ["Pulse Candy Pack", "Snacks", "100 g", 35, "🍬"], ["Mentos Mint Roll", "Snacks", "1 pc", 20, "🍬"], ["Polo Mint Roll", "Snacks", "1 pc", 20, "🍬"], ["Center Fresh Gum", "Snacks", "1 pc", 10, "🍬"], ["Boomer Bubble Gum", "Snacks", "1 pc", 10, "🍬"], ["Alpenliebe Candy Pack", "Snacks", "100 g", 35, "🍬"], ["Fox's Mints", "Snacks", "1 tin", 99, "🍬"], ["Fruit Lollipops", "Snacks", "10 pcs", 30, "🍭"], ["Mixed Fruit Jelly", "Snacks", "100 g", 49, "🍮"], ["Gummy Bears", "Snacks", "100 g", 59, "🐻"], ["Marshmallows", "Snacks", "100 g", 69, "☁️"], ["Chocolate Gift Pack", "Snacks", "1 box", 299, "🎁"],
  ["Maggi Masala Noodles", "Snacks", "4 pack", 60, "🍜"], ["Sunfeast Yippee Noodles", "Snacks", "4 pack", 60, "🍜"], ["Top Ramen Noodles", "Snacks", "4 pack", 60, "🍜"], ["Ching's Hakka Noodles", "Snacks", "150 g", 35, "🍜"], ["Knorr Cup Noodles", "Snacks", "1 cup", 45, "🍜"], ["Instant Cup Noodles", "Snacks", "1 cup", 35, "🍜"], ["Weikfield Pasta", "Snacks", "500 g", 89, "🍝"], ["Del Monte Pasta", "Snacks", "500 g", 99, "🍝"], ["Instant Upma Mix", "Snacks", "200 g", 59, "🥣"], ["Idli Mix", "Snacks", "500 g", 79, "🥣"], ["Dosa Mix", "Snacks", "500 g", 89, "🥣"], ["Pav Bhaji Mix", "Snacks", "100 g", 49, "🍲"], ["Vada Mix", "Snacks", "200 g", 59, "🥣"], ["MTR Ready Meal", "Snacks", "300 g", 99, "🍱"], ["Gits Ready Meal", "Snacks", "300 g", 99, "🍱"], ["Haldiram's Ready Meal", "Snacks", "300 g", 119, "🍱"], ["ITC Kitchens of India Meal", "Snacks", "285 g", 149, "🍱"], ["Frozen Spring Rolls", "Snacks", "400 g", 129, "🥟"], ["Aloo Tikki", "Snacks", "400 g", 99, "🥔"], ["Chicken Nuggets", "Snacks", "400 g", 179, "🍗"], ["Cheese Balls", "Snacks", "150 g", 99, "🧀"], ["Popcorn Chicken", "Snacks", "400 g", 199, "🍗"], ["Frozen Paratha", "Snacks", "5 pcs", 99, "🫓"],
  ["RiteBite Protein Bar", "Snacks", "1 pc", 69, "💪"], ["Yoga Bar Muesli Bar", "Snacks", "1 pc", 49, "🌾"], ["Kellogg's Granola Bar", "Snacks", "1 pc", 49, "🌾"], ["Nakpro Protein Bar", "Snacks", "1 pc", 79, "💪"], ["Quaker Oats Bar", "Snacks", "1 pc", 45, "🌾"], ["Pistachios", "Snacks", "200 g", 249, "🥜"], ["Dried Figs", "Snacks", "200 g", 199, "🟤"], ["Pumpkin Seeds", "Snacks", "100 g", 99, "🌱"], ["Sunflower Seeds", "Snacks", "100 g", 79, "🌻"], ["Flax Seeds", "Snacks", "100 g", 69, "🌱"], ["Dry Fruit Laddus", "Snacks", "200 g", 149, "🟤"],
  ["Coca-Cola Soft Drink", "Drinks", "750 ml", 45, "🥤"], ["Thums Up Soft Drink", "Drinks", "750 ml", 45, "🥤"], ["Pepsi Soft Drink", "Drinks", "750 ml", 45, "🥤"], ["Sprite Soft Drink", "Drinks", "750 ml", 45, "🥤"], ["Limca Soft Drink", "Drinks", "750 ml", 45, "🥤"], ["Fanta Orange Drink", "Drinks", "750 ml", 45, "🥤"], ["Mountain Dew Soft Drink", "Drinks", "750 ml", 45, "🥤"], ["Mirinda Orange Drink", "Drinks", "750 ml", 45, "🥤"],
  ["Real Fruit Juice", "Drinks", "1 L", 99, "🧃"], ["Tropicana Juice", "Drinks", "1 L", 99, "🧃"], ["B Natural Juice", "Drinks", "1 L", 99, "🧃"], ["Paper Boat Aamras", "Drinks", "200 ml", 35, "🥭"], ["Paper Boat Jamun Drink", "Drinks", "200 ml", 35, "🫐"], ["Paper Boat Aam Panna", "Drinks", "200 ml", 35, "🥭"], ["Minute Maid Juice", "Drinks", "1 L", 99, "🧃"], ["Red Bull Energy Drink", "Drinks", "250 ml", 125, "⚡"], ["Monster Energy Drink", "Drinks", "350 ml", 125, "⚡"], ["Gatorade Sports Drink", "Drinks", "500 ml", 60, "💧"], ["ORS Hydration Drink", "Drinks", "200 ml", 25, "💧"], ["Nescafe Ready Coffee", "Drinks", "1 bottle", 45, "☕"], ["Sleepy Owl Cold Coffee", "Drinks", "200 ml", 99, "☕"], ["Starbucks Frappuccino Can", "Drinks", "250 ml", 199, "☕"], ["Amul Kool Flavoured Milk", "Drinks", "200 ml", 30, "🥛"], ["Cavin's Milkshake", "Drinks", "200 ml", 30, "🥛"], ["Club Soda", "Drinks", "750 ml", 25, "💧"], ["Tonic Water", "Drinks", "300 ml", 45, "🥤"], ["Party Mocktail Mix", "Drinks", "750 ml", 99, "🍹"],
  ["Amul Vanilla Ice Cream", "Snacks", "500 ml", 149, "🍨"], ["Kwality Walls Magnum", "Snacks", "1 pc", 80, "🍦"], ["Baskin Robbins Ice Cream Tub", "Snacks", "500 ml", 299, "🍨"], ["Havmor Ice Cream", "Snacks", "500 ml", 149, "🍨"], ["Naturals Tender Coconut Ice Cream", "Snacks", "500 ml", 249, "🍨"], ["Hangyo Ice Cream Cup", "Snacks", "100 ml", 40, "🍦"], ["Mother Dairy Ice Cream", "Snacks", "500 ml", 149, "🍨"], ["Vadilal Ice Cream Family Pack", "Snacks", "750 ml", 199, "🍨"], ["Sugar-Free Ice Cream", "Snacks", "500 ml", 199, "🍨"], ["Vegan Frozen Dessert", "Snacks", "500 ml", 249, "🍨"], ["Rasgulla Tin", "Snacks", "1 tin", 149, "🍮"], ["Kheer Cup", "Snacks", "150 g", 59, "🍮"], ["Custard Dessert Cup", "Snacks", "150 g", 49, "🍮"], ["Fruit Jelly Cup", "Snacks", "100 g", 39, "🍮"], ["Chocolate Pudding Cup", "Snacks", "150 g", 59, "🍮"],
  ["Chocolate Syrup", "Snacks", "350 g", 129, "🍫"], ["Schezwan Sauce", "Snacks", "250 g", 79, "🌶️"], ["Yellow Mustard Sauce", "Snacks", "250 g", 99, "🟡"], ["Hummus Dip", "Snacks", "200 g", 99, "🥣"], ["Cheese Dip", "Snacks", "200 g", 99, "🧀"], ["Mint Chutney", "Snacks", "200 g", 59, "🌿"], ["Coconut Chutney", "Snacks", "200 g", 59, "🥥"], ["Diwali Snacks Gift Box", "Snacks", "1 box", 399, "🎁"], ["Diwali Sweets and Dry Fruit Hamper", "Snacks", "1 hamper", 799, "🎁"], ["Holi Snack Pack", "Snacks", "1 pack", 199, "🎨"], ["IPL Party Snack Pack", "Snacks", "1 pack", 249, "🏏"], ["Rakhi Gift Snack Box", "Snacks", "1 box", 299, "🎁"],
];
for (const [name, category, unit, price, emoji] of addedProducts) {
  const color = category === "Fruits" ? "#fff3e6" : category === "Vegetables" ? "#edf5e8" : category === "Snacks" ? "#fff1e4" : "#f0f1f2";
  productSeeds.push({ name, category, unit, price, mrp: Math.ceil(price * 1.2), emoji, color, badge: "Demo price", rating: 4.6, stock: 30 });
}

const globalForDb = globalThis as typeof globalThis & {
  dashBasketDb?: DatabaseSync;
  dashBasketPgPool?: Pool;
  dashBasketPgInit?: Promise<void>;
};

function initializeDatabase() {
  const configuredPath = process.env.DATABASE_PATH || "./data/dashbasket.sqlite";
  const databasePath = configuredPath === ":memory:" ? configuredPath : isAbsolute(configuredPath) ? configuredPath : resolve(/*turbopackIgnore: true*/ process.cwd(), configuredPath);
  if (databasePath !== ":memory:") mkdirSync(dirname(databasePath), { recursive: true });

  const db = new DatabaseSync(databasePath);
  db.exec("PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;");
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, unit TEXT NOT NULL,
      price INTEGER NOT NULL, mrp INTEGER NOT NULL, emoji TEXT NOT NULL, color TEXT NOT NULL,
      badge TEXT NOT NULL, rating REAL NOT NULL, stock INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT, order_code TEXT NOT NULL UNIQUE, customer_name TEXT NOT NULL,
      phone TEXT NOT NULL, address TEXT NOT NULL, subtotal INTEGER NOT NULL, delivery_fee INTEGER NOT NULL,
      total INTEGER NOT NULL, payment_method TEXT NOT NULL DEFAULT 'cash_on_delivery',
      status TEXT NOT NULL DEFAULT 'received', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT, order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL REFERENCES products(id), product_name TEXT NOT NULL, unit TEXT NOT NULL,
      unit_price INTEGER NOT NULL, quantity INTEGER NOT NULL, line_total INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_products_category ON products(category, active);
    CREATE INDEX IF NOT EXISTS idx_orders_phone ON orders(phone, created_at);
  `);
  try {
    db.exec("ALTER TABLE orders ADD COLUMN payment_method TEXT NOT NULL DEFAULT 'cash_on_delivery'");
  } catch (error) {
    if (!(error instanceof Error) || !error.message.toLowerCase().includes("duplicate column")) throw error;
  }

  const existing = db.prepare("SELECT id FROM products WHERE name = ? LIMIT 1");
  const insert = db.prepare(`INSERT INTO products (name, category, unit, price, mrp, emoji, color, badge, rating, stock)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  db.exec("BEGIN IMMEDIATE");
  try {
    for (const item of productSeeds) {
      if (!existing.get(item.name)) insert.run(item.name, item.category, item.unit, item.price, item.mrp, item.emoji, item.color, item.badge, item.rating, item.stock);
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  return db;
}

function getSqliteDatabase() {
  globalForDb.dashBasketDb ??= initializeDatabase();
  return globalForDb.dashBasketDb;
}

async function initializePostgres(pool: Pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
      name TEXT NOT NULL UNIQUE, category TEXT NOT NULL, unit TEXT NOT NULL,
      price INTEGER NOT NULL, mrp INTEGER NOT NULL, emoji TEXT NOT NULL, color TEXT NOT NULL,
      badge TEXT NOT NULL, rating DOUBLE PRECISION NOT NULL, stock INTEGER NOT NULL DEFAULT 0,
      active BOOLEAN NOT NULL DEFAULT TRUE
    );
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
      order_code TEXT NOT NULL UNIQUE, customer_name TEXT NOT NULL,
      phone TEXT NOT NULL, address TEXT NOT NULL, subtotal INTEGER NOT NULL,
      delivery_fee INTEGER NOT NULL, total INTEGER NOT NULL,
      payment_method TEXT NOT NULL DEFAULT 'cash_on_delivery',
      status TEXT NOT NULL DEFAULT 'received', created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
      order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL REFERENCES products(id), product_name TEXT NOT NULL,
      unit TEXT NOT NULL, unit_price INTEGER NOT NULL, quantity INTEGER NOT NULL,
      line_total INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_products_category ON products(category, active);
    CREATE INDEX IF NOT EXISTS idx_orders_phone ON orders(phone, created_at);
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method TEXT NOT NULL DEFAULT 'cash_on_delivery';
  `);

  const values: Array<string | number> = [];
  const rows = productSeeds.map((item, index) => {
    const offset = index * 10;
    values.push(item.name, item.category, item.unit, item.price, item.mrp, item.emoji, item.color, item.badge, item.rating, item.stock);
    return `(${Array.from({ length: 10 }, (_, column) => `$${offset + column + 1}`).join(", ")})`;
  });
  await pool.query(`INSERT INTO products (name, category, unit, price, mrp, emoji, color, badge, rating, stock)
    VALUES ${rows.join(", ")} ON CONFLICT (name) DO NOTHING`, values);
}

async function getPostgresPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is required for PostgreSQL.");
  globalForDb.dashBasketPgPool ??= new Pool({ connectionString, max: 5, idleTimeoutMillis: 30_000, connectionTimeoutMillis: 10_000 });
  globalForDb.dashBasketPgInit ??= initializePostgres(globalForDb.dashBasketPgPool).catch((error) => {
    globalForDb.dashBasketPgInit = undefined;
    throw error;
  });
  await globalForDb.dashBasketPgInit;
  return globalForDb.dashBasketPgPool;
}

export async function getProducts(filters: { category?: string; query?: string } = {}): Promise<Product[]> {
  if (process.env.DATABASE_URL) {
    const pool = await getPostgresPool();
    const conditions = ["active = TRUE"];
    const values: string[] = [];
    if (filters.category && filters.category !== "All") { values.push(filters.category); conditions.push(`category = $${values.length}`); }
    if (filters.query) {
      values.push(`%${filters.query}%`);
      conditions.push(`(name ILIKE $${values.length} OR category ILIKE $${values.length})`);
    }
    const result = await pool.query<Product>(`SELECT id, name, category, unit, price, mrp, emoji, color, badge, rating, stock FROM products WHERE ${conditions.join(" AND ")} ORDER BY id`, values);
    return result.rows;
  }

  const conditions = ["active = 1"];
  const params: string[] = [];
  if (filters.category && filters.category !== "All") { conditions.push("category = ?"); params.push(filters.category); }
  if (filters.query) { conditions.push("(name LIKE ? OR category LIKE ?)"); params.push(`%${filters.query}%`, `%${filters.query}%`); }
  return getSqliteDatabase().prepare(`SELECT id, name, category, unit, price, mrp, emoji, color, badge, rating, stock FROM products WHERE ${conditions.join(" AND ")} ORDER BY id`).all(...params) as Product[];
}

export type OrderLineInput = { productId: number; quantity: number };
export type CreateOrderInput = { orderCode: string; customerName: string; phone: string; address: string; paymentMethod: "cash_on_delivery"; items: OrderLineInput[] };
export type CreatedOrder = { subtotal: number; deliveryFee: number; total: number };

function getSqliteProduct(id: number) {
  return getSqliteDatabase().prepare("SELECT id, name, category, unit, price, mrp, emoji, color, badge, rating, stock FROM products WHERE id = ? AND active = 1").get(id) as Product | undefined;
}

function calculateTotals(lines: Array<{ product: Product; quantity: number }>): CreatedOrder {
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const deliveryFee = subtotal >= 199 ? 0 : 25;
  return { subtotal, deliveryFee, total: subtotal + deliveryFee };
}

export async function createOrder(input: CreateOrderInput): Promise<CreatedOrder> {
  if (process.env.DATABASE_URL) {
    const pool = await getPostgresPool();
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const ids = input.items.map((item) => item.productId);
      const selected = await client.query<Product>(`SELECT id, name, category, unit, price, mrp, emoji, color, badge, rating, stock
        FROM products WHERE id = ANY($1::integer[]) AND active = TRUE ORDER BY id FOR UPDATE`, [ids]);
      const byId = new Map(selected.rows.map((product) => [product.id, product]));
      const lines = input.items.map(({ productId, quantity }) => {
        const product = byId.get(productId);
        if (!product) throw new Error("PRODUCT_NOT_FOUND");
        if (product.stock < quantity) throw new Error(`OUT_OF_STOCK:${product.name}`);
        return { product, quantity, lineTotal: product.price * quantity };
      });
      const totals = calculateTotals(lines);
      const order = await client.query<{ id: number }>(`INSERT INTO orders
        (order_code, customer_name, phone, address, subtotal, delivery_fee, total, payment_method)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
      [input.orderCode, input.customerName, input.phone, input.address, totals.subtotal, totals.deliveryFee, totals.total, input.paymentMethod]);
      for (const line of lines) {
        await client.query(`INSERT INTO order_items (order_id, product_id, product_name, unit, unit_price, quantity, line_total)
          VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [order.rows[0].id, line.product.id, line.product.name, line.product.unit, line.product.price, line.quantity, line.lineTotal]);
        const updated = await client.query("UPDATE products SET stock = stock - $1 WHERE id = $2 AND stock >= $1", [line.quantity, line.product.id]);
        if (updated.rowCount !== 1) throw new Error(`OUT_OF_STOCK:${line.product.name}`);
      }
      await client.query("COMMIT");
      return totals;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  const db = getSqliteDatabase();
  const lines = input.items.map(({ productId, quantity }) => {
    const product = getSqliteProduct(productId);
    if (!product) throw new Error("PRODUCT_NOT_FOUND");
    if (product.stock < quantity) throw new Error(`OUT_OF_STOCK:${product.name}`);
    return { product, quantity, lineTotal: product.price * quantity };
  });
  const totals = calculateTotals(lines);
  db.exec("BEGIN IMMEDIATE");
  try {
    const order = db.prepare(`INSERT INTO orders (order_code, customer_name, phone, address, subtotal, delivery_fee, total, payment_method)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(input.orderCode, input.customerName, input.phone, input.address, totals.subtotal, totals.deliveryFee, totals.total, input.paymentMethod);
    const orderId = Number(order.lastInsertRowid);
    const insertItem = db.prepare(`INSERT INTO order_items (order_id, product_id, product_name, unit, unit_price, quantity, line_total)
      VALUES (?, ?, ?, ?, ?, ?, ?)`);
    const decreaseStock = db.prepare("UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?");
    for (const line of lines) {
      insertItem.run(orderId, line.product.id, line.product.name, line.product.unit, line.product.price, line.quantity, line.lineTotal);
      const updated = decreaseStock.run(line.quantity, line.product.id, line.quantity);
      if (Number(updated.changes) !== 1) throw new Error(`OUT_OF_STOCK:${line.product.name}`);
    }
    db.exec("COMMIT");
    return totals;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export const orderStatuses = ["received", "confirmed", "packing", "out_for_delivery", "delivered", "cancelled"] as const;
export type OrderStatus = typeof orderStatuses[number];
export type AdminOrder = {
  id: number;
  code: string;
  customerName: string;
  phone: string;
  address: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: string;
  status: OrderStatus;
  createdAt: string;
  items: Array<{ name: string; unit: string; quantity: number; unitPrice: number; lineTotal: number }>;
};

function nextStatuses(status: OrderStatus): OrderStatus[] {
  if (status === "received") return ["confirmed", "cancelled"];
  if (status === "confirmed") return ["packing", "cancelled"];
  if (status === "packing") return ["out_for_delivery", "cancelled"];
  if (status === "out_for_delivery") return ["delivered"];
  return [];
}

export async function getAdminOrders(): Promise<AdminOrder[]> {
  if (process.env.DATABASE_URL) {
    const pool = await getPostgresPool();
    const orders = await pool.query<Omit<AdminOrder, "items" | "code" | "customerName" | "deliveryFee" | "paymentMethod" | "createdAt"> & {
      order_code: string; customer_name: string; delivery_fee: number; payment_method: string; created_at: Date | string;
    }>(`SELECT id, order_code, customer_name, phone, address, subtotal, delivery_fee, total, payment_method, status, created_at
      FROM orders ORDER BY created_at DESC LIMIT 100`);
    const itemRows = await pool.query<{ order_id: number; product_name: string; unit: string; quantity: number; unit_price: number; line_total: number }>(
      `SELECT oi.order_id, oi.product_name, oi.unit, oi.quantity, oi.unit_price, oi.line_total
       FROM order_items oi JOIN orders o ON o.id = oi.order_id ORDER BY o.created_at DESC, oi.id`);
    const itemsByOrder = new Map<number, AdminOrder["items"]>();
    for (const item of itemRows.rows) {
      const items = itemsByOrder.get(item.order_id) || [];
      items.push({ name: item.product_name, unit: item.unit, quantity: item.quantity, unitPrice: item.unit_price, lineTotal: item.line_total });
      itemsByOrder.set(item.order_id, items);
    }
    return orders.rows.map((order) => ({
      id: order.id, code: order.order_code, customerName: order.customer_name, phone: order.phone,
      address: order.address, subtotal: order.subtotal, deliveryFee: order.delivery_fee,
      total: order.total, paymentMethod: order.payment_method, status: order.status,
      createdAt: new Date(order.created_at).toISOString(), items: itemsByOrder.get(order.id) || [],
    }));
  }

  const db = getSqliteDatabase();
  const orders = db.prepare(`SELECT id, order_code, customer_name, phone, address, subtotal, delivery_fee, total, payment_method, status, created_at
    FROM orders ORDER BY created_at DESC, id DESC LIMIT 100`).all() as Array<{
      id: number; order_code: string; customer_name: string; phone: string; address: string; subtotal: number;
      delivery_fee: number; total: number; payment_method: string; status: OrderStatus; created_at: string;
    }>;
  const getItems = db.prepare("SELECT product_name, unit, quantity, unit_price, line_total FROM order_items WHERE order_id = ? ORDER BY id");
  return orders.map((order) => ({
    id: order.id, code: order.order_code, customerName: order.customer_name, phone: order.phone,
    address: order.address, subtotal: order.subtotal, deliveryFee: order.delivery_fee,
    total: order.total, paymentMethod: order.payment_method, status: order.status,
    createdAt: order.created_at, items: (getItems.all(order.id) as Array<{ product_name: string; unit: string; quantity: number; unit_price: number; line_total: number }>).map((item) => ({
      name: item.product_name, unit: item.unit, quantity: item.quantity, unitPrice: item.unit_price, lineTotal: item.line_total,
    })),
  }));
}

export async function updateOrderStatus(code: string, status: OrderStatus): Promise<AdminOrder> {
  if (process.env.DATABASE_URL) {
    const pool = await getPostgresPool();
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const orderResult = await client.query<{ id: number; status: OrderStatus }>("SELECT id, status FROM orders WHERE order_code = $1 FOR UPDATE", [code]);
      const order = orderResult.rows[0];
      if (!order) throw new Error("ORDER_NOT_FOUND");
      if (order.status !== status && !nextStatuses(order.status).includes(status)) throw new Error("INVALID_STATUS_TRANSITION");
      if (status === "cancelled" && order.status !== "cancelled") {
        await client.query(`UPDATE products p SET stock = p.stock + oi.quantity
          FROM order_items oi WHERE oi.order_id = $1 AND p.id = oi.product_id`, [order.id]);
      }
      await client.query("UPDATE orders SET status = $1 WHERE id = $2", [status, order.id]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  } else {
    const db = getSqliteDatabase();
    db.exec("BEGIN IMMEDIATE");
    try {
      const order = db.prepare("SELECT id, status FROM orders WHERE order_code = ?").get(code) as { id: number; status: OrderStatus } | undefined;
      if (!order) throw new Error("ORDER_NOT_FOUND");
      if (order.status !== status && !nextStatuses(order.status).includes(status)) throw new Error("INVALID_STATUS_TRANSITION");
      if (status === "cancelled" && order.status !== "cancelled") {
        const items = db.prepare("SELECT product_id, quantity FROM order_items WHERE order_id = ?").all(order.id) as Array<{ product_id: number; quantity: number }>;
        const restore = db.prepare("UPDATE products SET stock = stock + ? WHERE id = ?");
        for (const item of items) restore.run(item.quantity, item.product_id);
      }
      db.prepare("UPDATE orders SET status = ? WHERE id = ?").run(status, order.id);
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  }
  const updated = (await getAdminOrders()).find((order) => order.code === code);
  if (!updated) throw new Error("ORDER_NOT_FOUND");
  return updated;
}
