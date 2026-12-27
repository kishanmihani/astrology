import { ObjectId } from "mongodb";
import { getDatabase } from "./mongodb";

const SEO_COLLECTION = "page_seo_sections";

export function normalizePagePath(pathValue) {
  const raw = String(pathValue || "/").trim();
  if (!raw || raw === "/") return "/";
  const withLeadingSlash = raw.startsWith("/") ? raw : `/${raw}`;
  return withLeadingSlash.replace(/\/+$/, "") || "/";
}

function serializeSection(doc) {
  const { _id, ...rest } = doc;
  return {
    id: _id.toString(),
    ...rest,
  };
}

export function validateSeoPayload(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Invalid SEO section payload.");
  }

  const pagePath = normalizePagePath(input.pagePath);
  const heading = typeof input.heading === "string" ? input.heading.trim() : "";
  if (heading.length < 3) {
    throw new Error("SEO heading must be at least 3 characters.");
  }

  const rawParagraphs = Array.isArray(input.paragraphs)
    ? input.paragraphs
    : typeof input.paragraphs === "string"
      ? input.paragraphs.split(/\n\s*\n|\n/)
      : [];
  const paragraphs = rawParagraphs.map((p) => String(p).trim()).filter(Boolean);
  if (paragraphs.length === 0) {
    throw new Error("Please enter at least one SEO paragraph.");
  }

  const eyebrow =
    typeof input.eyebrow === "string" ? input.eyebrow.trim().slice(0, 80) : "";

  const status = input.status === "draft" ? "draft" : "published";
  const parsedOrder = Number(input.order);
  const order = Number.isFinite(parsedOrder) ? parsedOrder : 1;

  return {
    pagePath,
    eyebrow,
    heading,
    paragraphs,
    status,
    order,
  };
}

export async function readSeoSections({ pagePath, includeDrafts = false } = {}) {
  try {
    const db = await getDatabase();
    const collection = db.collection(SEO_COLLECTION);

    const query = {};
    if (pagePath && pagePath !== "all") {
      query.pagePath = normalizePagePath(pagePath);
    }
    if (!includeDrafts) {
      query.status = { $ne: "draft" };
    }

    const docs = await collection
      .find(query)
      .sort({ order: 1, createdAt: 1 })
      .toArray();

    return docs.map(serializeSection);
  } catch (error) {
    console.error("Failed to read SEO sections from MongoDB.", error);
    return [];
  }
}

export async function createSeoSection(input) {
  const data = validateSeoPayload(input);
  const db = await getDatabase();
  const collection = db.collection(SEO_COLLECTION);

  const now = new Date();
  const doc = {
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  const result = await collection.insertOne(doc);
  return serializeSection({ ...doc, _id: result.insertedId });
}

export async function updateSeoSection(id, input) {
  if (!ObjectId.isValid(id)) {
    throw new Error("SEO section not found.");
  }

  const data = validateSeoPayload(input);
  const db = await getDatabase();
  const collection = db.collection(SEO_COLLECTION);

  const objectId = new ObjectId(id);
  const existing = await collection.findOne({ _id: objectId });
  if (!existing) {
    throw new Error("SEO section not found.");
  }

  const updatedDoc = {
    ...data,
    updatedAt: new Date(),
  };

  await collection.updateOne({ _id: objectId }, { $set: updatedDoc });
  return serializeSection({ ...existing, ...updatedDoc });
}

export async function deleteSeoSection(id) {
  if (!ObjectId.isValid(id)) {
    throw new Error("SEO section not found.");
  }

  const db = await getDatabase();
  const collection = db.collection(SEO_COLLECTION);

  const result = await collection.deleteOne({ _id: new ObjectId(id) });
  if (result.deletedCount === 0) {
    throw new Error("SEO section not found.");
  }

  return true;
}
