import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Ensure upload directory exists
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const JSON_DB_PATH = path.join(UPLOADS_DIR, "db.json");

// Define TypeScript interfaces for our entities
export interface IAdmin {
  id?: string;
  email: string;
  passwordHash: string;
}

export interface ISettings {
  id?: string;
  tagline: { en: string; ar: string };
  heroTitle: { en: string; ar: string };
  heroSubtext: { en: string; ar: string };
  logoUrl: string;
}

export interface IPortfolio {
  id?: string;
  title: { en: string; ar: string };
  category: "Identity" | "Logo" | "Social Media" | "Other";
  description: { en: string; ar: string };
  coverImage: string;
  gallery: string[];
  pdfUrl?: string;
  externalLink?: string;
  createdAt: Date;
  order: number;
}

export interface IService {
  id?: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  price?: string; // e.g., "Starting from $500"
}

export interface IAbout {
  id?: string;
  photoUrl: string;
  bio: { en: string; ar: string };
  skills: string[]; // List of skills
}

export interface IContactInfo {
  id?: string;
  whatsapp: string; // Phone number or wa.me format
  instagram: string; // Profile URL
  facebook: string; // Profile URL
  email: string; // Mailto address
}

export interface IMessage {
  id?: string;
  name: string;
  email: string;
  message: string;
  createdAt: Date;
  read: boolean;
}

// Check if we should use MongoDB or JSON-file fallback
const isMongoEnabled = !!process.env.MONGO_URI;

// --- MONGOOSE SCHEMAS & MODELS ---
let AdminModel: mongoose.Model<any>;
let SettingsModel: mongoose.Model<any>;
let PortfolioModel: mongoose.Model<any>;
let ServiceModel: mongoose.Model<any>;
let AboutModel: mongoose.Model<any>;
let ContactInfoModel: mongoose.Model<any>;
let MessageModel: mongoose.Model<any>;

if (isMongoEnabled) {
  const AdminSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
  });

  const SettingsSchema = new mongoose.Schema({
    tagline: { en: String, ar: String },
    heroTitle: { en: String, ar: String },
    heroSubtext: { en: String, ar: String },
    logoUrl: String,
  });

  const PortfolioSchema = new mongoose.Schema({
    title: { en: String, ar: String },
    category: { type: String, enum: ["Identity", "Logo", "Social Media", "Other"], required: true },
    description: { en: String, ar: String },
    coverImage: String,
    gallery: [String],
    pdfUrl: String,
    externalLink: String,
    createdAt: { type: Date, default: Date.now },
    order: { type: Number, default: 0 },
  });

  const ServiceSchema = new mongoose.Schema({
    title: { en: String, ar: String },
    description: { en: String, ar: String },
    price: String,
  });

  const AboutSchema = new mongoose.Schema({
    photoUrl: String,
    bio: { en: String, ar: String },
    skills: [String],
  });

  const ContactInfoSchema = new mongoose.Schema({
    whatsapp: String,
    instagram: String,
    facebook: String,
    email: String,
  });

  const MessageSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    read: { type: Boolean, default: false },
  });

  AdminModel = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);
  SettingsModel = mongoose.models.Settings || mongoose.model("Settings", SettingsSchema);
  PortfolioModel = mongoose.models.Portfolio || mongoose.model("Portfolio", PortfolioSchema);
  ServiceModel = mongoose.models.Service || mongoose.model("Service", ServiceSchema);
  AboutModel = mongoose.models.About || mongoose.model("About", AboutSchema);
  ContactInfoModel = mongoose.models.ContactInfo || mongoose.model("ContactInfo", ContactInfoSchema);
  MessageModel = mongoose.models.Message || mongoose.model("Message", MessageSchema);
}

// --- JSON FILE DATABASE IMPLEMENTATION ---
interface IJsonStore {
  admin: IAdmin[];
  settings: ISettings;
  portfolio: IPortfolio[];
  services: IService[];
  about: IAbout;
  contactInfo: IContactInfo;
  messages: IMessage[];
}

// Generate the initial hashed password for seed data
const GHAZAL_PW_HASH = bcrypt.hashSync("ghazal2026", 10);

const DEFAULT_JSON_STORE: IJsonStore = {
  admin: [
    {
      id: "admin-1",
      email: "mo7amedg7azal@gmail.com",
      passwordHash: GHAZAL_PW_HASH,
    },
  ],
  settings: {
    id: "settings-1",
    tagline: {
      en: "WE CRAFT TIMELESS VISUAL INTELLIGENCE",
      ar: "نصنع هوية بصرية متميزة تلائم المستقبل",
    },
    heroTitle: {
      en: "Ghazal Works Studio",
      ar: "ستوديو غزال للأعمال",
    },
    heroSubtext: {
      en: "An elite graphic design studio specializing in minimalist visual identity, luxury logo design, and high-impact social media assets for forward-thinking brands.",
      ar: "ستوديو تصميم متميز متخصص في الهويات البصرية البسيطة، تصميم الشعارات الفاخرة، ومحتوى شبكات التواصل الاجتماعي للعلامات التجارية الطموحة.",
    },
    logoUrl: "",
  },
  portfolio: [
    {
      id: "port-1",
      title: { en: "Royal Oud Perfumery", ar: "عطور العود الملكي" },
      category: "Identity",
      description: {
        en: "Complete visual identity and bespoke packaging design for a luxury Eastern fragrance house. Focused on high-contrast monogram elegance, deep amber notes, and fine gold foil typography.",
        ar: "هوية بصرية متكاملة وتصميم عبوات فاخرة لدار عطور شرقية راقية. يركز التصميم على الخطوط الأحادية عالية التباين، والدرجات الذهبية الفاخرة.",
      },
      coverImage: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=600&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?q=80&w=600&auto=format&fit=crop"
      ],
      createdAt: new Date("2026-05-15"),
      order: 1,
    },
    {
      id: "port-2",
      title: { en: "Hala Coffee Co.", ar: "قهوة هلا" },
      category: "Logo",
      description: {
        en: "Modern Arabic typography-focused logo for a premium specialty coffee roastery based in the Arabian Gulf. Built on sharp grid typography blending contemporary aesthetics with deep cultural roots.",
        ar: "شعار بأسلوب الحروفية العربية الحديثة لمحمصة قهوة مختصة في الخليج العربي. مبني على شبكة خطوط حادة تدمج الجماليات العصرية بالجذور الثقافية العميقة.",
      },
      coverImage: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?q=80&w=600&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=600&auto=format&fit=crop"
      ],
      createdAt: new Date("2026-05-20"),
      order: 2,
    },
    {
      id: "port-3",
      title: { en: "Zaman Cultural Campaign", ar: "حملة زمان الثقافية" },
      category: "Social Media",
      description: {
        en: "Creative art direction and social media layouts celebrating Middle Eastern heritage. A cohesive grid of editorial visual layouts that boosted engagement by 180% across primary channels.",
        ar: "الإخراج الفني والمنشورات الإبداعية لشبكات التواصل الاجتماعي للاحتفاء بالهوية الشرقية. تصميم شبكي يعتمد الأسلوب التحريري البسيط وحقق تفاعلاً تجاوز 180% عبر القنوات الرئيسية.",
      },
      coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=600&auto=format&fit=crop"
      ],
      createdAt: new Date("2026-05-25"),
      order: 3,
    }
  ],
  services: [
    {
      id: "service-1",
      title: { en: "Visual Identity Design", ar: "تصميم الهوية البصرية" },
      description: {
        en: "Comprehensive structural brand assets including typography pairings, official color palettes, design systems, layouts, brand guideline books, and digital/physical presentation templates.",
        ar: "أصول العلامة التجارية الشاملة والهيكلية بما في ذلك تناسق الخطوط، الألوان الرسمية، دليل الهوية الكامل، ونماذج العروض الرقمية والمطبوعة.",
      },
      price: "$2,500+",
    },
    {
      id: "service-2",
      title: { en: "Logo Design", ar: "تصميم الشعارات" },
      description: {
        en: "Bespoke, premium, minimalist logos crafted from comprehensive brand studies. Delivering maximum memorability, structural beauty, and scalability across any application.",
        ar: "شعارات فاخرة من الفئة الأولى، بسيطة ومستوحاة من دراسة السوق والمنافسين. نضمن لك تصميمًا يخلد في الذاكرة ويتلاءم مع كافة استخداماتك.",
      },
      price: "$1,200+",
    },
    {
      id: "service-3",
      title: { en: "Social Media Design", ar: "تصميم وسائل التواصل الاجتماعي" },
      description: {
        en: "Highly engaging, luxury-adjacent design packages for Instagram, LinkedIn, and Facebook campaigns. Custom grid systems, dynamic templates, and bespoke presentation layouts.",
        ar: "حزم تصميم مبتكرة وراقية ومخصصة لشبكات التواصل مثل انستغرام وفيسبوك. تشمل القوالب المخصصة، وتخطيطات المنشورات المترابطة والقصص الجذابة.",
      },
      price: "$800+",
    },
  ],
  about: {
    id: "about-1",
    photoUrl: "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?q=80&w=600&auto=format&fit=crop",
    bio: {
      en: "I am Mohamed Ghazal, a high-end visual designer with over 8 years of experience creating visual languages, identity frameworks, and brand solutions. Based in Egypt, I work globally with visionaries, lifestyle brands, and boutique startups looking to articulate luxury, performance, and cultural depth. My philosophy is rooted in precision, structural discipline, and editorial mastery.",
      ar: "أنا محمد غزال، مصمم بصري مستقل بخبرة تزيد عن 8 سنوات في صياغة اللغات البصرية العميقة، وبناء الهويات التجارية وحلول التصميم. أعمل من مصر مع العلامات التجارية الطموحة محلياً وعالمياً لنقش علاماتها بالتفرد والأصالة. فلسفتي في التصميم ترتكز على التباين الفني، والدقة الهندسية والأسلوب التحريري الأنيق.",
    },
    skills: ["Visual Identity System", "Typography Design", "Art Direction", "Packaging Design", "Vector Crafting", "Social Media Curation", "Print Consultation"],
  },
  contactInfo: {
    id: "contact-1",
    whatsapp: "https://wa.me/201012345678",
    instagram: "https://instagram.com/ghazal_works",
    facebook: "https://facebook.com/ghazalworksstudio",
    email: "mo7amedg7azal@gmail.com",
  },
  messages: [
    {
      id: "msg-1",
      name: "Rawan Al-Yousuf",
      email: "rawan@conceptboutique.com",
      message: "Hello G7azal, we loved your work on the Royal Oud identity. We would like to negotiate an identity redesign for our premium boutique in Dubai. Let us know your availability!",
      createdAt: new Date("2026-05-30"),
      read: false,
    },
  ],
};

// Reading and writing helpers for local DB
const readJsonDB = (): IJsonStore => {
  try {
    if (!fs.existsSync(JSON_DB_PATH)) {
      fs.writeFileSync(JSON_DB_PATH, JSON.stringify(DEFAULT_JSON_STORE, null, 2), "utf8");
      return DEFAULT_JSON_STORE;
    }
    const data = fs.readFileSync(JSON_DB_PATH, "utf8");
    const parsed = JSON.parse(data);
    // Parse date strings back to Date objects
    parsed.portfolio = parsed.portfolio.map((item: any) => ({
      ...item,
      createdAt: new Date(item.createdAt),
    }));
    parsed.messages = parsed.messages.map((item: any) => ({
      ...item,
      createdAt: new Date(item.createdAt),
    }));
    return parsed;
  } catch (err) {
    console.error("Error reading JSON Database fallback:", err);
    return DEFAULT_JSON_STORE;
  }
};

const writeJsonDB = (store: IJsonStore) => {
  try {
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(store, null, 2), "utf8");
  } catch (err) {
    console.error("Error writing JSON Database fallback:", err);
  }
};

// Database wrapper that exposes similar operations
export const db = {
  async connect(): Promise<void> {
    if (isMongoEnabled) {
      try {
        console.log("Connecting to MongoDB via MONGO_URI...");
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("Successfully connected to MongoDB.");
        
        // Seed Admin user in MongoDB if none exists
        const count = await AdminModel.countDocuments();
        if (count === 0) {
          await AdminModel.create({
            email: "mo7amedg7azal@gmail.com",
            passwordHash: GHAZAL_PW_HASH,
          });
          console.log("Seeded Admin user into MongoDB.");
        }

        // Seed default Settings
        const settingsCount = await SettingsModel.countDocuments();
        if (settingsCount === 0) {
          await SettingsModel.create(DEFAULT_JSON_STORE.settings);
        }

        // Seed default Services
        const resCount = await ServiceModel.countDocuments();
        if (resCount === 0) {
          await ServiceModel.insertMany(DEFAULT_JSON_STORE.services);
        }

        // Seed default About
        const aboutCount = await AboutModel.countDocuments();
        if (aboutCount === 0) {
          await AboutModel.create(DEFAULT_JSON_STORE.about);
        }

        // Seed default ContactInfo
        const contactInfoCount = await ContactInfoModel.countDocuments();
        if (contactInfoCount === 0) {
          await ContactInfoModel.create(DEFAULT_JSON_STORE.contactInfo);
        }

        // Seed default Portfolio
        const portfolioCount = await PortfolioModel.countDocuments();
        if (portfolioCount === 0) {
          await PortfolioModel.insertMany(DEFAULT_JSON_STORE.portfolio);
        }
      } catch (err) {
        console.error("MongoDB Connection Error! Falling back to JSON database.", err);
        // We will run in JSON file mode
      }
    } else {
      console.log("MONGO_URI not detected. Operating in persistent JSON File mode at:", JSON_DB_PATH);
      // Read/Write immediately to initialize
      readJsonDB();
    }
  },

  // ADMIN COLLECTION OPERATIONS
  Admin: {
    async findByEmail(email: string): Promise<IAdmin | null> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        const item = await AdminModel.findOne({ email }).lean();
        if (!item) return null;
        return { id: item._id.toString(), email: item.email, passwordHash: item.passwordHash };
      } else {
        const store = readJsonDB();
        const item = store.admin.find((a) => a.email.toLowerCase() === email.toLowerCase());
        return item || null;
      }
    },
  },

  // SETTINGS OPERATIONS
  Settings: {
    async get(): Promise<ISettings> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        const item = await SettingsModel.findOne().lean();
        if (item) {
          return {
            id: item._id.toString(),
            tagline: item.tagline,
            heroTitle: item.heroTitle,
            heroSubtext: item.heroSubtext,
            logoUrl: item.logoUrl || "",
          };
        }
      }
      const store = readJsonDB();
      return store.settings;
    },
    async update(data: Partial<ISettings>): Promise<ISettings> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        const current = await SettingsModel.findOne();
        if (current) {
          if (data.tagline) current.tagline = data.tagline;
          if (data.heroTitle) current.heroTitle = data.heroTitle;
          if (data.heroSubtext) current.heroSubtext = data.heroSubtext;
          if (data.logoUrl !== undefined) current.logoUrl = data.logoUrl;
          await current.save();
          return {
            id: current._id.toString(),
            tagline: current.tagline,
            heroTitle: current.heroTitle,
            heroSubtext: current.heroSubtext,
            logoUrl: current.logoUrl,
          };
        } else {
          const doc = await SettingsModel.create(data);
          return {
            id: doc._id.toString(),
            tagline: doc.tagline,
            heroTitle: doc.heroTitle,
            heroSubtext: doc.heroSubtext,
            logoUrl: doc.logoUrl || "",
          };
        }
      } else {
        const store = readJsonDB();
        store.settings = { ...store.settings, ...data };
        writeJsonDB(store);
        return store.settings;
      }
    },
  },

  // PORTFOLIO OPERATIONS
  Portfolio: {
    async find(query: { category?: string } = {}): Promise<IPortfolio[]> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        let filter: any = {};
        if (query.category && query.category !== "All") {
          filter.category = query.category;
        }
        const items = await PortfolioModel.find(filter).sort({ order: 1, createdAt: -1 }).lean();
        return items.map((item) => ({
          id: item._id.toString(),
          title: item.title,
          category: item.category,
          description: item.description,
          coverImage: item.coverImage,
          gallery: item.gallery || [],
          pdfUrl: item.pdfUrl,
          externalLink: item.externalLink,
          createdAt: item.createdAt,
          order: item.order || 0,
        }));
      } else {
        const store = readJsonDB();
        let items = store.portfolio;
        if (query.category && query.category !== "All") {
          items = items.filter((item) => item.category === query.category);
        }
        return [...items].sort((a, b) => a.order - b.order || b.createdAt.getTime() - a.createdAt.getTime());
      }
    },
    async findById(id: string): Promise<IPortfolio | null> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        try {
          const item = await PortfolioModel.findById(id).lean();
          if (!item) return null;
          return {
            id: item._id.toString(),
            title: item.title,
            category: item.category,
            description: item.description,
            coverImage: item.coverImage,
            gallery: item.gallery || [],
            pdfUrl: item.pdfUrl,
            externalLink: item.externalLink,
            createdAt: item.createdAt,
            order: item.order || 0,
          };
        } catch {
          return null;
        }
      } else {
        const store = readJsonDB();
        const item = store.portfolio.find((p) => p.id === id);
        return item || null;
      }
    },
    async create(data: Omit<IPortfolio, "id" | "createdAt">): Promise<IPortfolio> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        const item = await PortfolioModel.create({
          ...data,
          createdAt: new Date(),
        });
        return {
          id: item._id.toString(),
          title: item.title,
          category: item.category,
          description: item.description,
          coverImage: item.coverImage,
          gallery: item.gallery || [],
          pdfUrl: item.pdfUrl,
          externalLink: item.externalLink,
          createdAt: item.createdAt,
          order: item.order || 0,
        };
      } else {
        const store = readJsonDB();
        const newId = "port-" + Math.random().toString(36).substr(2, 9);
        const newItem: IPortfolio = {
          ...data,
          id: newId,
          createdAt: new Date(),
        };
        store.portfolio.push(newItem);
        writeJsonDB(store);
        return newItem;
      }
    },
    async update(id: string, data: Partial<IPortfolio>): Promise<IPortfolio | null> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        try {
          const item = await PortfolioModel.findByIdAndUpdate(id, data, { new: true }).lean();
          if (!item) return null;
          return {
            id: item._id.toString(),
            title: item.title,
            category: item.category,
            description: item.description,
            coverImage: item.coverImage,
            gallery: item.gallery || [],
            pdfUrl: item.pdfUrl,
            externalLink: item.externalLink,
            createdAt: item.createdAt,
            order: item.order || 0,
          };
        } catch {
          return null;
        }
      } else {
        const store = readJsonDB();
        const index = store.portfolio.findIndex((p) => p.id === id);
        if (index === -1) return null;
        store.portfolio[index] = { ...store.portfolio[index], ...data };
        writeJsonDB(store);
        return store.portfolio[index];
      }
    },
    async delete(id: string): Promise<boolean> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        try {
          const result = await PortfolioModel.findByIdAndDelete(id);
          return !!result;
        } catch {
          return false;
        }
      } else {
        const store = readJsonDB();
        const index = store.portfolio.findIndex((p) => p.id === id);
        if (index === -1) return false;
        store.portfolio.splice(index, 1);
        writeJsonDB(store);
        return true;
      }
    },
    async updateOrder(orderings: { id: string; order: number }[]): Promise<void> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        for (const ord of orderings) {
          try {
            await PortfolioModel.findByIdAndUpdate(ord.id, { order: ord.order });
          } catch (e) {
            console.error("Error updating portfolio order:", e);
          }
        }
      } else {
        const store = readJsonDB();
        for (const ord of orderings) {
          const item = store.portfolio.find((p) => p.id === ord.id);
          if (item) {
            item.order = ord.order;
          }
        }
        writeJsonDB(store);
      }
    }
  },

  // SERVICES OPERATIONS
  Service: {
    async find(): Promise<IService[]> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        const items = await ServiceModel.find().lean();
        return items.map((item) => ({
          id: item._id.toString(),
          title: item.title,
          description: item.description,
          price: item.price,
        }));
      } else {
        const store = readJsonDB();
        return store.services;
      }
    },
    async update(id: string, data: Partial<IService>): Promise<IService | null> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        try {
          const item = await ServiceModel.findByIdAndUpdate(id, data, { new: true }).lean();
          if (!item) return null;
          return {
            id: item._id.toString(),
            title: item.title,
            description: item.description,
            price: item.price,
          };
        } catch {
          return null;
        }
      } else {
        const store = readJsonDB();
        const index = store.services.findIndex((s) => s.id === id);
        if (index === -1) return null;
        store.services[index] = { ...store.services[index], ...data };
        writeJsonDB(store);
        return store.services[index];
      }
    },
  },

  // ABOUT OPERATIONS
  About: {
    async get(): Promise<IAbout> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        const item = await AboutModel.findOne().lean();
        if (item) {
          return {
            id: item._id.toString(),
            photoUrl: item.photoUrl,
            bio: item.bio,
            skills: item.skills || [],
          };
        }
      }
      const store = readJsonDB();
      return store.about;
    },
    async update(data: Partial<IAbout>): Promise<IAbout> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        const current = await AboutModel.findOne();
        if (current) {
          if (data.photoUrl !== undefined) current.photoUrl = data.photoUrl;
          if (data.bio) current.bio = data.bio;
          if (data.skills) current.skills = data.skills;
          await current.save();
          return {
            id: current._id.toString(),
            photoUrl: current.photoUrl,
            bio: current.bio,
            skills: current.skills,
          };
        } else {
          const doc = await AboutModel.create(data);
          return {
            id: doc._id.toString(),
            photoUrl: doc.photoUrl || "",
            bio: doc.bio || { en: "", ar: "" },
            skills: doc.skills || [],
          };
        }
      } else {
        const store = readJsonDB();
        store.about = { ...store.about, ...data };
        writeJsonDB(store);
        return store.about;
      }
    },
  },

  // CONTACT INFO OPERATIONS
  ContactInfo: {
    async get(): Promise<IContactInfo> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        const item = await ContactInfoModel.findOne().lean();
        if (item) {
          return {
            id: item._id.toString(),
            whatsapp: item.whatsapp,
            instagram: item.instagram,
            facebook: item.facebook,
            email: item.email,
          };
        }
      }
      const store = readJsonDB();
      return store.contactInfo;
    },
    async update(data: Partial<IContactInfo>): Promise<IContactInfo> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        const current = await ContactInfoModel.findOne();
        if (current) {
          if (data.whatsapp !== undefined) current.whatsapp = data.whatsapp;
          if (data.instagram !== undefined) current.instagram = data.instagram;
          if (data.facebook !== undefined) current.facebook = data.facebook;
          if (data.email !== undefined) current.email = data.email;
          await current.save();
          return {
            id: current._id.toString(),
            whatsapp: current.whatsapp,
            instagram: current.instagram,
            facebook: current.facebook,
            email: current.email,
          };
        } else {
          const doc = await ContactInfoModel.create(data);
          return {
            id: doc._id.toString(),
            whatsapp: doc.whatsapp || "",
            instagram: doc.instagram || "",
            facebook: doc.facebook || "",
            email: doc.email || "",
          };
        }
      } else {
        const store = readJsonDB();
        store.contactInfo = { ...store.contactInfo, ...data };
        writeJsonDB(store);
        return store.contactInfo;
      }
    },
  },

  // USER MESSAGES INBOX OPERATIONS
  Message: {
    async find(): Promise<IMessage[]> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        const items = await MessageModel.find().sort({ createdAt: -1 }).lean();
        return items.map((item) => ({
          id: item._id.toString(),
          name: item.name,
          email: item.email,
          message: item.message,
          createdAt: item.createdAt,
          read: item.read || false,
        }));
      } else {
        const store = readJsonDB();
        return [...store.messages].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      }
    },
    async create(data: Omit<IMessage, "id" | "createdAt" | "read">): Promise<IMessage> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        const item = await MessageModel.create({
          ...data,
          createdAt: new Date(),
          read: false,
        });
        return {
          id: item._id.toString(),
          name: item.name,
          email: item.email,
          message: item.message,
          createdAt: item.createdAt,
          read: item.read,
        };
      } else {
        const store = readJsonDB();
        const newId = "msg-" + Math.random().toString(36).substr(2, 9);
        const newItem: IMessage = {
          ...data,
          id: newId,
          createdAt: new Date(),
          read: false,
        };
        store.messages.push(newItem);
        writeJsonDB(store);
        return newItem;
      }
    },
    async markAsRead(id: string): Promise<IMessage | null> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        try {
          const item = await MessageModel.findByIdAndUpdate(id, { read: true }, { new: true }).lean();
          if (!item) return null;
          return {
            id: item._id.toString(),
            name: item.name,
            email: item.email,
            message: item.message,
            createdAt: item.createdAt,
            read: item.read,
          };
        } catch {
          return null;
        }
      } else {
        const store = readJsonDB();
        const index = store.messages.findIndex((m) => m.id === id);
        if (index === -1) return null;
        store.messages[index].read = true;
        writeJsonDB(store);
        return store.messages[index];
      }
    },
    async delete(id: string): Promise<boolean> {
      if (isMongoEnabled && mongoose.connection.readyState === 1) {
        try {
          const result = await MessageModel.findByIdAndDelete(id);
          return !!result;
        } catch {
          return false;
        }
      } else {
        const store = readJsonDB();
        const index = store.messages.findIndex((m) => m.id === id);
        if (index === -1) return false;
        store.messages.splice(index, 1);
        writeJsonDB(store);
        return true;
      }
    },
  },
};
