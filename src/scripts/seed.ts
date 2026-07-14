import mongoose from "mongoose";
import { connectDB } from "../config/db";
import { initAuth } from "../lib/auth";
import { Product } from "../models/Product";
import { slugify } from "../utils/slugify";

const ADMIN_EMAIL = "admin@threadloom.dev";
const ADMIN_PASSWORD = "ThreadloomAdmin123!";
const ADMIN_NAME = "Threadloom Admin";

function img(tags: string, lock: number) {
  return `https://loremflickr.com/800/1000/${tags}?lock=${lock}`;
}

const PRODUCTS = [
  {
    title: "Oxford Weave Button-Down",
    brand: "Norrland Studio",
    category: "men",
    subCategory: "shirts",
    price: 68,
    stock: 40,
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Sky Blue"],
    shortDescription: "A crisp Oxford shirt built for daily rotation.",
    description:
      "Woven from brushed cotton Oxford cloth for a soft hand-feel that softens with every wash. Mother-of-pearl buttons, a single chest pocket, and a slightly relaxed collar roll keep it easy to dress up or down. Machine washable.",
    images: [img("mensshirt,oxford", 1), img("mensshirt,collar", 2)],
  },
  {
    title: "Straight-Leg Selvedge Jeans",
    brand: "Solstice Denim",
    category: "men",
    subCategory: "jeans",
    price: 118,
    stock: 35,
    sizes: ["30", "32", "34", "36"],
    colors: ["Indigo", "Black"],
    shortDescription: "13oz selvedge denim cut in a classic straight leg.",
    description:
      "Woven on vintage shuttle looms for a heavier, more durable weave, then cut in a straight leg that sits at the natural waist. Rigid at first wear, softening into a fit that molds to you over the first few months.",
    images: [img("mensjeans,denim", 3), img("denim,texture", 4)],
  },
  {
    title: "Quilted Field Jacket",
    brand: "Alder Trailworks",
    category: "men",
    subCategory: "jackets",
    price: 189,
    stock: 22,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Olive", "Charcoal"],
    shortDescription: "A quilted, weather-resistant jacket for cold mornings.",
    description:
      "A four-pocket field jacket in a quilted, water-resistant nylon shell over a lightweight synthetic fill. Corduroy collar, brass zip and snap closure, and a boxy fit made for layering over sweaters.",
    images: [img("fieldjacket,mensfashion", 5), img("jacket,outdoor", 6)],
  },
  {
    title: "Merino Crewneck Sweater",
    brand: "Marchetti Atelier",
    category: "men",
    subCategory: "sweaters",
    price: 89,
    stock: 30,
    sizes: ["S", "M", "L"],
    colors: ["Camel", "Navy"],
    shortDescription: "Fine-gauge merino wool, breathable and non-itch.",
    description:
      "Knit from 100% extra-fine merino wool in a fine 12-gauge for a lightweight layer that regulates temperature without bulk. Ribbed cuffs, hem, and collar hold their shape wash after wash.",
    images: [img("menssweater,knitwear", 7), img("sweater,wool", 8)],
  },
  {
    title: "Silk Wrap Blouse",
    brand: "Norrland Studio",
    category: "women",
    subCategory: "tops",
    price: 74,
    stock: 28,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Ivory", "Blush"],
    shortDescription: "A fluid silk-blend blouse with a self-tie wrap front.",
    description:
      "Cut from a silk-viscose blend with a soft drape, finished with a self-tie wrap front and dropped shoulder seams. Fully lined at the bodice. Hand wash cold or dry clean.",
    images: [img("womensblouse,silk", 9), img("blouse,fashion", 10)],
  },
  {
    title: "High-Rise Wide-Leg Jeans",
    brand: "Solstice Denim",
    category: "women",
    subCategory: "jeans",
    price: 108,
    stock: 33,
    sizes: ["24", "26", "28", "30", "32"],
    colors: ["Light Wash", "Black"],
    shortDescription: "A high-rise, wide-leg jean with a clean vintage taper.",
    description:
      "Rigid cotton denim cut with a high rise through the waist and a wide leg that skims from hip to hem. Button-fly closure and a raw hem finish for a lived-in, vintage feel.",
    images: [img("womensjeans,denim", 11), img("denim,wideleg", 12)],
  },
  {
    title: "Wool-Blend Tailored Coat",
    brand: "Marchetti Atelier",
    category: "women",
    subCategory: "coats",
    price: 245,
    stock: 18,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Camel", "Black"],
    shortDescription: "A tailored double-breasted coat in a wool-blend melton.",
    description:
      "Structured through the shoulder with a double-breasted front, notch lapel, and a fully lined interior. The wool-blend melton holds a crisp silhouette while staying soft to the touch.",
    images: [img("womenscoat,wool", 13), img("coat,tailored", 14)],
  },
  {
    title: "Pleated Midi Skirt",
    brand: "Rowan & Ash",
    category: "women",
    subCategory: "skirts",
    price: 66,
    stock: 26,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Terracotta", "Black"],
    shortDescription: "A fine-pleated midi skirt with a fluid, swishy movement.",
    description:
      "Fine, permanent pleats built into a lightweight woven fabric that moves with every step. Elasticated back waistband for comfort, fully lined, hits mid-calf on most heights.",
    images: [img("womensskirt,midi", 15), img("skirt,pleated", 16)],
  },
  {
    title: "Organic Cotton Graphic Tee",
    brand: "Terra Kids Co.",
    category: "kids",
    subCategory: "tops",
    price: 24,
    stock: 50,
    sizes: ["2T", "3T", "4T", "5", "6"],
    colors: ["Yellow", "Sky Blue"],
    shortDescription: "A soft, GOTS-certified organic cotton tee.",
    description:
      "Made from 100% organic cotton jersey, pre-shrunk and garment-washed for softness from the first wear. Reinforced shoulder seams for durability through active play. Machine washable.",
    images: [img("kidstshirt,cotton", 17), img("kidsclothing,tshirt", 18)],
  },
  {
    title: "Fleece-Lined Puffer Vest",
    brand: "Terra Kids Co.",
    category: "kids",
    subCategory: "outerwear",
    price: 52,
    stock: 34,
    sizes: ["4", "5", "6", "7", "8"],
    colors: ["Red", "Navy"],
    shortDescription: "A packable puffer vest with a brushed fleece lining.",
    description:
      "Lightweight synthetic-fill puffer vest with a brushed fleece interior for warmth without weight. Full-zip front, elasticated armholes, and a zip pocket for small treasures.",
    images: [img("kidsvest,puffer", 19), img("kidsjacket,winter", 20)],
  },
  {
    title: "Corduroy Overalls",
    brand: "Rowan & Ash",
    category: "kids",
    subCategory: "bottoms",
    price: 44,
    stock: 27,
    sizes: ["2T", "3T", "4T", "5"],
    colors: ["Mustard", "Forest"],
    shortDescription: "Wide-wale corduroy overalls with adjustable straps.",
    description:
      "Wide-wale cotton corduroy with adjustable elastic straps and side-button closures for easy changing. A reinforced front pocket holds up to daily wear.",
    images: [img("kidsoveralls,corduroy", 21), img("kidsfashion,overalls", 22)],
  },
  {
    title: "Waterproof Hiking Boots",
    brand: "Alder Trailworks",
    category: "footwear",
    subCategory: "boots",
    price: 154,
    stock: 24,
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Brown", "Black"],
    shortDescription: "Full-grain leather boots with a waterproof membrane.",
    description:
      "Full-grain leather uppers over a waterproof-breathable membrane and a lugged rubber outsole for grip on wet trails. Cushioned footbed and a padded collar for all-day wear.",
    images: [img("hikingboots,leather", 23), img("boots,outdoor", 24)],
  },
  {
    title: "Low-Top Canvas Sneakers",
    brand: "Solstice Denim",
    category: "footwear",
    subCategory: "sneakers",
    price: 62,
    stock: 45,
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["White", "Black"],
    shortDescription: "A classic low-top canvas sneaker with a vulcanized sole.",
    description:
      "Heavyweight cotton canvas upper over a vulcanized rubber sole for flexibility that holds up to daily wear. Metal eyelets and a cushioned insole for all-day comfort.",
    images: [img("canvassneakers,shoes", 25), img("sneakers,casual", 26)],
  },
  {
    title: "Leather Chelsea Boots",
    brand: "Marchetti Atelier",
    category: "footwear",
    subCategory: "boots",
    price: 172,
    stock: 20,
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Black", "Chestnut"],
    shortDescription: "Elastic-sided Chelsea boots in full-grain leather.",
    description:
      "Full-grain leather Chelsea boots with elasticated side panels and a pull tab for an easy, sock-like fit. Leather-lined footbed and a stacked block heel with a rubber-topped sole.",
    images: [img("chelseaboots,leather", 27), img("boots,formal", 28)],
  },
  {
    title: "Suede Chukka Boots",
    brand: "Norrland Studio",
    category: "footwear",
    subCategory: "boots",
    price: 128,
    stock: 26,
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Sand", "Grey"],
    shortDescription: "Two-eyelet suede chukka boots on a crepe sole.",
    description:
      "Soft suede uppers built on a classic two-eyelet chukka last, finished with a natural crepe sole for cushioning and a slight platform lift.",
    images: [img("chukkaboots,suede", 29), img("suedeboots,fashion", 30)],
  },
  {
    title: "Full-Grain Leather Belt",
    brand: "Kinfolk Goods",
    category: "accessories",
    subCategory: "belts",
    price: 48,
    stock: 40,
    sizes: ["S", "M", "L"],
    colors: ["Brown", "Black"],
    shortDescription: "A full-grain leather belt with a solid brass buckle.",
    description:
      "Cut from a single piece of full-grain vegetable-tanned leather, 3.5mm thick, with a solid brass roller buckle. Develops a natural patina with age and wear.",
    images: [img("leatherbelt,accessory", 31), img("belt,leathergoods", 32)],
  },
  {
    title: "Canvas Tote Bag",
    brand: "Kinfolk Goods",
    category: "accessories",
    subCategory: "bags",
    price: 58,
    stock: 38,
    sizes: ["One Size"],
    colors: ["Natural", "Black"],
    shortDescription: "A heavyweight canvas tote with leather handles.",
    description:
      "16oz cotton canvas construction with a flat base for structure, an interior zip pocket, and vegetable-tanned leather handles that darken beautifully over time.",
    images: [img("totebag,canvas", 33), img("tote,accessory", 34)],
  },
  {
    title: "Merino Wool Scarf",
    brand: "Rowan & Ash",
    category: "accessories",
    subCategory: "scarves",
    price: 42,
    stock: 32,
    sizes: ["One Size"],
    colors: ["Charcoal", "Rust"],
    shortDescription: "A lofty merino scarf, woven for warmth without bulk.",
    description:
      "Woven from lambswool-merino blend yarn on a traditional loom, then fringed by hand at both ends. Warm enough for winter without the bulk of a heavier knit.",
    images: [img("woolscarf,knit", 35), img("scarf,accessory", 36)],
  },
  {
    title: "Polarized Aviator Sunglasses",
    brand: "Norrland Studio",
    category: "accessories",
    subCategory: "sunglasses",
    price: 89,
    stock: 29,
    sizes: ["One Size"],
    colors: ["Gold/Green", "Black/Grey"],
    shortDescription: "Classic aviators with polarized, UV400 lenses.",
    description:
      "A timeless aviator silhouette in a lightweight metal frame, fitted with polarized UV400 lenses that cut glare without distorting color. Includes a hard case and cleaning cloth.",
    images: [img("sunglasses,aviator", 37), img("sunglasses,fashion", 38)],
  },
  {
    title: "Minimalist Leather Wallet",
    brand: "Kinfolk Goods",
    category: "accessories",
    subCategory: "wallets",
    price: 38,
    stock: 44,
    sizes: ["One Size"],
    colors: ["Black", "Cognac"],
    shortDescription: "A slim bifold wallet in vegetable-tanned leather.",
    description:
      "A slim four-card bifold cut from vegetable-tanned leather, hand-stitched with waxed thread. Slides flat into a front pocket and ages into a deep, individual patina.",
    images: [img("leatherwallet,accessory", 39), img("wallet,leathergoods", 40)],
  },
] as const;

async function ensureAdminUser(): Promise<string> {
  const auth = initAuth();

  try {
    const result = await auth.api.signUpEmail({
      body: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD, name: ADMIN_NAME },
    });
    console.log(`Created admin user (${ADMIN_EMAIL})`);
    return result.user.id;
  } catch {
    const existing = await mongoose.connection.db
      ?.collection("user")
      .findOne({ email: ADMIN_EMAIL });
    if (!existing) {
      throw new Error("Admin user does not exist and could not be created");
    }
    console.log(`Admin user already exists (${ADMIN_EMAIL})`);
    return existing._id.toString();
  }
}

async function main() {
  await connectDB();
  await Product.init();

  const adminId = await ensureAdminUser();

  const existingCount = await Product.countDocuments({});
  if (existingCount > 0) {
    await Product.deleteMany({});
    console.log(`Cleared ${existingCount} existing product(s)`);
  }

  const docs = PRODUCTS.map((p) => ({
    ...p,
    slug: slugify(p.title),
    ownerId: adminId,
  }));

  await Product.insertMany(docs);
  console.log(`Seeded ${docs.length} products`);

  console.log("\nDemo admin credentials:");
  console.log(`  email:    ${ADMIN_EMAIL}`);
  console.log(`  password: ${ADMIN_PASSWORD}`);

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
