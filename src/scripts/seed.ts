import mongoose from "mongoose";
import { connectDB } from "../config/db";
import { initAuth } from "../lib/auth";
import { Product } from "../models/Product";
import { slugify } from "../utils/slugify";

const ADMIN_EMAIL = "admin@threadloom.dev";
const ADMIN_PASSWORD = "ThreadloomAdmin123!";
const ADMIN_NAME = "Threadloom Admin";

function img(photoId: string) {
  return `https://images.unsplash.com/photo-${photoId}?q=80&w=800&auto=format&fit=crop`;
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
    images: [img("1598032895397-b9472444bf93"), img("1776838103951-993ff1ffc916")],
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
    images: [img("1637069585336-827b298fe84a"), img("1645859610425-f0f4177df5f0")],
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
    images: [img("1675877879221-871aa9f7c314"), img("1713943189183-c5a9dde63b45")],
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
    images: [img("1614975059251-992f11792b9f"), img("1611246164691-97f352683561")],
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
    images: [img("1675379086716-95bf8a4d22f2"), img("1704775983224-43dae05da876")],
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
    images: [img("1542272604-787c3835535d"), img("1714143136372-ddaf8b606da7")],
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
    images: [img("1539533018447-63fcce2678e3"), img("1550872199-63f4382fe925")],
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
    images: [img("1573878591960-37c788c55728"), img("1600681103852-5f6df72461aa")],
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
    images: [img("1622973142313-d7f987732c97"), img("1657399274751-e5d98d2523cc")],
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
    images: [img("1762077656142-e359ebffb2f4"), img("1732279657430-3375a7cb205c")],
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
    images: [img("1774641374251-d2d965dbf542"), img("1765980641678-f28f49092350")],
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
    images: [img("1599012307605-23a0ebe4d321"), img("1520944105759-70085eb2ab66")],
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
    images: [img("1777811662707-95d400b6672b"), img("1758646483134-1a5cbc9aa349")],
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
    images: [img("1534233812932-59b8fa1b780c"), img("1777987601423-f350ac29b3e9")],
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
    images: [img("1608629601270-a0007becead3"), img("1542840410-51984f97783a")],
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
    images: [img("1624222247344-550fb60583dc"), img("1611937685025-8d1df67a80b6")],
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
    images: [img("1544816155-12df9643f363"), img("1630381260512-e3fe55c11973")],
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
    images: [img("1609362065704-0e1da86d582a"), img("1760551938129-01da7f950fe1")],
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
    images: [img("1567473810954-507d59716c25"), img("1599705709640-9f9eb5964485")],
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
    images: [img("1579014134953-1580d7f123f3"), img("1624538000860-24716b9050f2")],
  },
] as const;

async function ensureAdminUser(): Promise<string> {
  const auth = await initAuth();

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
