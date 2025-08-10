import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const prompts = pgTable("prompts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  content: text("content").notNull(),
  subject: varchar("subject"), // The detected subject category
  response: jsonb("response"),
  responseType: varchar("response_type"),
  duration: varchar("duration"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPromptSchema = createInsertSchema(prompts).pick({
  content: true,
  subject: true,
});

export const promptResponseSchema = z.object({
  type: z.enum(["text", "code", "3d", "json", "html"]),
  content: z.any(),
  duration: z.string().optional(),
});

export type InsertPrompt = z.infer<typeof insertPromptSchema>;
export type Prompt = typeof prompts.$inferSelect;
export type PromptResponse = z.infer<typeof promptResponseSchema>;

export const n8nConfigSchema = z.object({
  endpoint: z.string().url(),
  timeout: z.number().min(30000).max(600000).default(120000),
  enable3D: z.boolean().default(true),
});

export type N8nConfig = z.infer<typeof n8nConfigSchema>;

// Subject categories for themed backgrounds
export const subjectCategories = [
  "mathematics",
  "physics", 
  "chemistry",
  "biology",
  "history",
  "geography",
  "programming",
  "literature",
  "astronomy",
  "engineering",
  "economics",
  "psychology",
  "art",
  "music",
  "general"
] as const;

export type SubjectCategory = typeof subjectCategories[number];
export const subjectCategorySchema = z.enum(subjectCategories);

// Subject themes configuration
export const subjectThemes = {
  mathematics: {
    name: "الرياضيات",
    nameEn: "Mathematics",
    colors: {
      primary: "#3b82f6", // blue
      secondary: "#1e40af",
      accent: "#60a5fa",
      background: "linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #3b82f6 100%)"
    },
    icon: "📐",
    description: "الأرقام والمعادلات والهندسة"
  },
  physics: {
    name: "الفيزياء", 
    nameEn: "Physics",
    colors: {
      primary: "#10b981", // emerald
      secondary: "#047857",
      accent: "#34d399",
      background: "linear-gradient(135deg, #064e3b 0%, #047857 50%, #10b981 100%)"
    },
    icon: "⚛️",
    description: "القوانين الطبيعية والطاقة والحركة"
  },
  chemistry: {
    name: "الكيمياء",
    nameEn: "Chemistry", 
    colors: {
      primary: "#f59e0b", // amber
      secondary: "#d97706",
      accent: "#fbbf24",
      background: "linear-gradient(135deg, #92400e 0%, #d97706 50%, #f59e0b 100%)"
    },
    icon: "🧪",
    description: "العناصر والتفاعلات والمركبات"
  },
  biology: {
    name: "الأحياء",
    nameEn: "Biology",
    colors: {
      primary: "#22c55e", // green
      secondary: "#16a34a", 
      accent: "#4ade80",
      background: "linear-gradient(135deg, #14532d 0%, #16a34a 50%, #22c55e 100%)"
    },
    icon: "🧬",
    description: "الكائنات الحية والخلايا والجينات"
  },
  history: {
    name: "التاريخ",
    nameEn: "History",
    colors: {
      primary: "#92400e", // brown
      secondary: "#7c2d12",
      accent: "#a16207", 
      background: "linear-gradient(135deg, #451a03 0%, #7c2d12 50%, #92400e 100%)"
    },
    icon: "🏛️",
    description: "الأحداث والحضارات عبر الزمن"
  },
  geography: {
    name: "الجغرافيا",
    nameEn: "Geography",
    colors: {
      primary: "#0ea5e9", // sky
      secondary: "#0284c7",
      accent: "#38bdf8",
      background: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 50%, #0ea5e9 100%)"
    },
    icon: "🌍",
    description: "الكرة الأرضية والمناخ والبلدان"
  },
  programming: {
    name: "البرمجة",
    nameEn: "Programming",
    colors: {
      primary: "#8b5cf6", // violet
      secondary: "#7c3aed",
      accent: "#a78bfa",
      background: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #8b5cf6 100%)"
    },
    icon: "💻",
    description: "الخوارزميات والبرمجة والتطوير"
  },
  literature: {
    name: "الأدب",
    nameEn: "Literature",
    colors: {
      primary: "#ec4899", // pink
      secondary: "#db2777",
      accent: "#f472b6",
      background: "linear-gradient(135deg, #831843 0%, #db2777 50%, #ec4899 100%)"
    },
    icon: "📚",
    description: "الشعر والقصص والأدب"
  },
  astronomy: {
    name: "علم الفلك",
    nameEn: "Astronomy",
    colors: {
      primary: "#6366f1", // indigo
      secondary: "#4f46e5",
      accent: "#818cf8",
      background: "linear-gradient(135deg, #312e81 0%, #4f46e5 50%, #6366f1 100%)"
    },
    icon: "🌌",
    description: "النجوم والكواكب والفضاء"
  },
  engineering: {
    name: "الهندسة",
    nameEn: "Engineering",
    colors: {
      primary: "#64748b", // slate
      secondary: "#475569",
      accent: "#94a3b8",
      background: "linear-gradient(135deg, #334155 0%, #475569 50%, #64748b 100%)"
    },
    icon: "⚙️",
    description: "التصميم والبناء والتكنولوجيا"
  },
  economics: {
    name: "الاقتصاد",
    nameEn: "Economics",
    colors: {
      primary: "#eab308", // yellow
      secondary: "#ca8a04",
      accent: "#facc15",
      background: "linear-gradient(135deg, #713f12 0%, #ca8a04 50%, #eab308 100%)"
    },
    icon: "📈",
    description: "المال والأسواق والتجارة"
  },
  psychology: {
    name: "علم النفس",
    nameEn: "Psychology",
    colors: {
      primary: "#06b6d4", // cyan
      secondary: "#0891b2",
      accent: "#22d3ee",
      background: "linear-gradient(135deg, #164e63 0%, #0891b2 50%, #06b6d4 100%)"
    },
    icon: "🧠",
    description: "العقل والسلوك والشخصية"
  },
  art: {
    name: "الفن",
    nameEn: "Art",
    colors: {
      primary: "#f97316", // orange
      secondary: "#ea580c",
      accent: "#fb923c",
      background: "linear-gradient(135deg, #9a3412 0%, #ea580c 50%, #f97316 100%)"
    },
    icon: "🎨",
    description: "الرسم والنحت والإبداع"
  },
  music: {
    name: "الموسيقى",
    nameEn: "Music",
    colors: {
      primary: "#ef4444", // red
      secondary: "#dc2626",
      accent: "#f87171",
      background: "linear-gradient(135deg, #991b1b 0%, #dc2626 50%, #ef4444 100%)"
    },
    icon: "🎵",
    description: "الألحان والإيقاع والآلات الموسيقية"
  },
  general: {
    name: "عام",
    nameEn: "General",
    colors: {
      primary: "#6b7280", // gray
      secondary: "#4b5563",
      accent: "#9ca3af",
      background: "linear-gradient(135deg, #374151 0%, #4b5563 50%, #6b7280 100%)"
    },
    icon: "🎯",
    description: "مواضيع عامة ومتنوعة"
  }
} as const;

// History system schemas
export const historyEntrySchema = z.object({
  id: z.string(),
  prompt: z.string(),
  subject: subjectCategorySchema.optional(),
  response: promptResponseSchema,
  timestamp: z.number(),
  tags: z.array(z.string()).default([]),
  favorite: z.boolean().default(false),
  notes: z.string().default(""),
});

export const historyStatsSchema = z.object({
  totalEntries: z.number(),
  favoriteCount: z.number(),
  subjectBreakdown: z.record(z.number()),
  recentActivity: z.array(z.number()),
});

export const insertHistoryEntrySchema = historyEntrySchema.omit({ id: true, timestamp: true });
export type HistoryEntry = z.infer<typeof historyEntrySchema>;
export type InsertHistoryEntry = z.infer<typeof insertHistoryEntrySchema>;
export type HistoryStats = z.infer<typeof historyStatsSchema>;
