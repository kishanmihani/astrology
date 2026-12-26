import { adminUi, siteContent } from "../data/content";
import { getDatabase } from "./mongodb";

const CONTENT_COLLECTION = "site_content";
const CONTENT_DOCUMENT_ID = "main";
const hexColorPattern = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

function matchesShape(value, template, path) {
  if (Array.isArray(template)) {
    if (!Array.isArray(value) || value.length === 0) {
      throw new Error(`${path} must be a non-empty array.`);
    }

    value.forEach((item, index) => {
      matchesShape(item, template[0], `${path}[${index}]`);
    });
    return;
  }

  if (template !== null && typeof template === "object") {
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
      throw new Error(`${path} must be an object.`);
    }

    for (const [key, nestedTemplate] of Object.entries(template)) {
      if (!Object.hasOwn(value, key)) {
        throw new Error(`${path}.${key} is required.`);
      }
      matchesShape(value[key], nestedTemplate, `${path}.${key}`);
    }
    return;
  }

  if (typeof value !== typeof template) {
    throw new Error(`${path} must be a ${typeof template}.`);
  }
}

function validateSection(section, value) {
  if (!Object.hasOwn(siteContent, section)) {
    throw new Error("Unknown content section.");
  }

  matchesShape(value, siteContent[section], section);

  if (section === "theme") {
    for (const [key, color] of Object.entries(value)) {
      if (!hexColorPattern.test(color)) {
        throw new Error(`theme.${key} must be a 3, 6, or 8 digit hex color.`);
      }
    }
  }

  if (section === "images") {
    const imageEntries = [
      value.hero,
      value.about,
      ...value.media,
    ];
    for (const image of imageEntries) {
      if (!image.src.startsWith("/") && !image.src.startsWith("https://")) {
        throw new Error("Image paths must be local paths or HTTPS URLs.");
      }
    }
  }

  if (section === "media") {
    for (const item of value.items) {
      if (
        item.videoUrl &&
        !item.videoUrl.startsWith("/") &&
        !item.videoUrl.startsWith("https://")
      ) {
        throw new Error("Video links must be local paths or HTTPS URLs.");
      }
    }
  }

  if (section === "navigation") {
    for (const item of value) {
      if (
        !item.href.startsWith("#") &&
        !item.href.startsWith("/") &&
        !item.href.startsWith("https://")
      ) {
        throw new Error("Navigation links must be local paths or HTTPS URLs.");
      }
    }
  }
}

function validateWholeContent(content) {
  if (content === null || typeof content !== "object" || Array.isArray(content)) {
    throw new Error("Saved site content must be an object.");
  }

  for (const section of adminUi.sections) {
    if (!Object.hasOwn(content, section.key)) {
      throw new Error(`Saved content is missing the ${section.key} section.`);
    }
    validateSection(section.key, content[section.key]);
  }

  if (content.images.media.length !== content.media.items.length) {
    throw new Error("Saved media items and media images must have matching lengths.");
  }
}

async function getContentCollection() {
  const db = await getDatabase();
  return db.collection(CONTENT_COLLECTION);
}

export async function readSiteContent() {
  const collection = await getContentCollection();
  const existing = await collection.findOne({ _id: CONTENT_DOCUMENT_ID });

  if (!existing) {
    await collection.updateOne(
      { _id: CONTENT_DOCUMENT_ID },
      {
        $setOnInsert: {
          content: siteContent,
          updatedAt: new Date(),
        },
      },
      { upsert: true },
    );
    const seeded = await collection.findOne({ _id: CONTENT_DOCUMENT_ID });
    if (seeded?.content) {
      validateWholeContent(seeded.content);
      return seeded.content;
    }
    return siteContent;
  }

  validateWholeContent(existing.content);
  return existing.content;
}

export async function updateSiteContent(section, value) {
  if (!adminUi.sections.some((item) => item.key === section)) {
    throw new Error("Unknown content section.");
  }

  validateSection(section, value);
  const currentContent = await readSiteContent();
  const updatedContent = { ...currentContent, [section]: value };

  if (updatedContent.images.media.length !== updatedContent.media.items.length) {
    throw new Error("Media items and media images must have matching lengths.");
  }

  const collection = await getContentCollection();
  await collection.updateOne(
    { _id: CONTENT_DOCUMENT_ID },
    {
      $set: {
        content: updatedContent,
        updatedAt: new Date(),
      },
    },
    { upsert: true },
  );

  return updatedContent;
}
