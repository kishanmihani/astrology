import { ObjectId } from "mongodb";
import { blogCategories, blogPosts as seedBlogPosts } from "../data/blogs";
import { getDatabase } from "./mongodb";

const BLOGS_COLLECTION = "blogs";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDateParts(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || "").trim());
  const date = match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date();
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;

  const day = String(safeDate.getDate()).padStart(2, "0");
  const month = MONTH_NAMES[safeDate.getMonth()] || "Dec";
  const year = String(safeDate.getFullYear());
  const iso = `${year}-${String(safeDate.getMonth() + 1).padStart(2, "0")}-${day}`;

  return {
    day,
    month,
    year,
    dateDisplay: `${Number(day)} ${month} ${year}`,
    publishedDate: iso,
  };
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

function isValidImagePath(value) {
  if (!value) return true;
  return (
    value.startsWith("/") ||
    value.startsWith("https://") ||
    value.startsWith("http://")
  );
}

function serializeBlog(doc) {
  const { _id, ...rest } = doc;
  return {
    id: _id ? _id.toString() : rest.slug,
    ...rest,
  };
}

function buildSeedDocuments() {
  const now = new Date();
  return seedBlogPosts.map((post, index) => {
    const monthIndex = MONTH_NAMES.indexOf(post.month);
    const monthNum = monthIndex >= 0 ? String(monthIndex + 1).padStart(2, "0") : "12";
    const dayNum = String(post.day).padStart(2, "0");
    const publishedDate = `${post.year}-${monthNum}-${dayNum}`;
    return {
      slug: post.slug,
      title: post.title,
      day: dayNum,
      month: post.month,
      year: post.year,
      dateDisplay: post.dateDisplay,
      publishedDate,
      author: post.author,
      category: post.category,
      readTime: post.readTime,
      bannerImage: post.bannerImage,
      bannerAlt: post.bannerAlt,
      secondaryImage: post.secondaryImage,
      secondaryAlt: post.secondaryAlt,
      excerpt: post.excerpt,
      tipsTitle: post.tipsTitle,
      tips: post.tips,
      fullContent: post.fullContent,
      status: "published",
      createdAt: new Date(now.getTime() - index * 60000),
      updatedAt: new Date(now.getTime() - index * 60000),
    };
  });
}

async function ensureSeeded(collection) {
  const count = await collection.countDocuments();
  if (count === 0) {
    await collection.insertMany(buildSeedDocuments());
  }
}

export function validateBlogPayload(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Invalid blog payload.");
  }

  const title = typeof input.title === "string" ? input.title.trim() : "";
  if (title.length < 3) {
    throw new Error("Blog title must be at least 3 characters.");
  }

  const excerpt = typeof input.excerpt === "string" ? input.excerpt.trim() : "";
  if (excerpt.length < 10) {
    throw new Error("Blog excerpt must be at least 10 characters.");
  }

  const category =
    typeof input.category === "string" && blogCategories.includes(input.category.trim())
      ? input.category.trim()
      : "Astrology Tips";

  const author =
    typeof input.author === "string" && input.author.trim()
      ? input.author.trim()
      : "Pandit Krishna Sharma";

  const readTime =
    typeof input.readTime === "string" && input.readTime.trim()
      ? input.readTime.trim()
      : "5 min read";

  const bannerImage =
    typeof input.bannerImage === "string" && input.bannerImage.trim()
      ? input.bannerImage.trim()
      : "/services/astrology-hero-bg.jpg";

  const secondaryImage =
    typeof input.secondaryImage === "string" && input.secondaryImage.trim()
      ? input.secondaryImage.trim()
      : "/services/astrology-why-art.jpg";

  if (!isValidImagePath(bannerImage) || !isValidImagePath(secondaryImage)) {
    throw new Error("Image paths must start with / or https://.");
  }

  const tipsTitle =
    typeof input.tipsTitle === "string" && input.tipsTitle.trim()
      ? input.tipsTitle.trim()
      : "Key Takeaways";

  const rawTips = Array.isArray(input.tips)
    ? input.tips
    : typeof input.tips === "string"
      ? input.tips.split("\n")
      : [];
  const tips = rawTips.map((item) => String(item).trim()).filter(Boolean);

  const rawContent = Array.isArray(input.fullContent)
    ? input.fullContent
    : typeof input.fullContent === "string"
      ? input.fullContent.split(/\n\s*\n|\n/)
      : [];
  const fullContent = rawContent.map((item) => String(item).trim()).filter(Boolean);

  const status = input.status === "draft" ? "draft" : "published";
  const dateParts = formatDateParts(input.publishedDate);
  const slug = slugify(input.slug || title) || `blog-${Date.now()}`;

  return {
    slug,
    title,
    ...dateParts,
    author,
    category,
    readTime,
    bannerImage,
    bannerAlt:
      typeof input.bannerAlt === "string" && input.bannerAlt.trim()
        ? input.bannerAlt.trim()
        : title,
    secondaryImage,
    secondaryAlt:
      typeof input.secondaryAlt === "string" && input.secondaryAlt.trim()
        ? input.secondaryAlt.trim()
        : title,
    excerpt,
    tipsTitle,
    tips: tips.length > 0 ? tips : ["Practical Vedic guidance for daily harmony."],
    fullContent: fullContent.length > 0 ? fullContent : [excerpt],
    status,
  };
}

export async function readBlogs({ includeDrafts = false } = {}) {
  try {
    const db = await getDatabase();
    const collection = db.collection(BLOGS_COLLECTION);
    await ensureSeeded(collection);

    const query = includeDrafts ? {} : { status: { $ne: "draft" } };
    const docs = await collection
      .find(query)
      .sort({ publishedDate: -1, createdAt: -1 })
      .toArray();

    return docs.map(serializeBlog);
  } catch (error) {
    console.error("Failed to read blogs from MongoDB, using fallback seed.", error);
    return seedBlogPosts.map((post) => ({
      id: post.slug,
      status: "published",
      ...post,
    }));
  }
}

async function generateUniqueSlug(collection, baseSlug, excludeId = null) {
  let candidate = baseSlug;
  let counter = 1;
  while (true) {
    const query = excludeId
      ? { slug: candidate, _id: { $ne: excludeId } }
      : { slug: candidate };
    const existing = await collection.findOne(query, { projection: { _id: 1 } });
    if (!existing) return candidate;
    counter += 1;
    candidate = `${baseSlug}-${counter}`;
  }
}

export async function createBlog(input) {
  const data = validateBlogPayload(input);
  const db = await getDatabase();
  const collection = db.collection(BLOGS_COLLECTION);
  await ensureSeeded(collection);

  const uniqueSlug = await generateUniqueSlug(collection, data.slug);
  const now = new Date();

  const doc = {
    ...data,
    slug: uniqueSlug,
    createdAt: now,
    updatedAt: now,
  };

  const result = await collection.insertOne(doc);
  return serializeBlog({ ...doc, _id: result.insertedId });
}

function buildIdFilter(idOrSlug) {
  if (ObjectId.isValid(idOrSlug)) {
    return { $or: [{ _id: new ObjectId(idOrSlug) }, { slug: idOrSlug }] };
  }
  return { slug: idOrSlug };
}

export async function updateBlog(idOrSlug, input) {
  const data = validateBlogPayload(input);
  const db = await getDatabase();
  const collection = db.collection(BLOGS_COLLECTION);
  await ensureSeeded(collection);

  const existing = await collection.findOne(buildIdFilter(idOrSlug));
  if (!existing) {
    throw new Error("Blog post not found.");
  }

  const uniqueSlug = await generateUniqueSlug(collection, data.slug, existing._id);
  const updatedDoc = {
    ...data,
    slug: uniqueSlug,
    updatedAt: new Date(),
  };

  await collection.updateOne({ _id: existing._id }, { $set: updatedDoc });
  return serializeBlog({ ...existing, ...updatedDoc });
}

export async function deleteBlog(idOrSlug) {
  const db = await getDatabase();
  const collection = db.collection(BLOGS_COLLECTION);
  await ensureSeeded(collection);

  const result = await collection.deleteOne(buildIdFilter(idOrSlug));
  if (result.deletedCount === 0) {
    throw new Error("Blog post not found.");
  }

  return true;
}
