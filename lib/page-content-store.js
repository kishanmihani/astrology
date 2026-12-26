import { servicePages } from "../data/service-pages";
import {
  astrologyLocations,
  astrologyLocationsBySlug,
  cityToSlug,
} from "../data/astrology-locations";
import {
  vastuLocations,
  vastuLocationsBySlug,
} from "../data/vastu-locations";
import {
  palmReadingLocations,
  palmReadingLocationsBySlug,
} from "../data/palm-reading-locations";
import { getDatabase } from "./mongodb";

const PAGE_COLLECTION = "page_content";

export const SERVICE_SLUGS = ["astrology", "vastu", "palm-reading"];

const locationListsByService = {
  astrology: astrologyLocations,
  vastu: vastuLocations,
  "palm-reading": palmReadingLocations,
};

const locationMapsByService = {
  astrology: astrologyLocationsBySlug,
  vastu: vastuLocationsBySlug,
  "palm-reading": palmReadingLocationsBySlug,
};

function isValidImageOrUrl(value) {
  if (typeof value !== "string") return false;
  if (value === "") return true;
  return (
    value.startsWith("/") ||
    value.startsWith("https://") ||
    value.startsWith("http://")
  );
}

function validateUrlsRecursively(node, path = "data") {
  if (Array.isArray(node)) {
    node.forEach((item, idx) => validateUrlsRecursively(item, `${path}[${idx}]`));
    return;
  }

  if (node !== null && typeof node === "object") {
    for (const [key, val] of Object.entries(node)) {
      if (
        (key === "src" ||
          key === "image" ||
          key === "cityBackdrop" ||
          key === "videoUrl") &&
        val !== undefined &&
        val !== null &&
        !isValidImageOrUrl(val)
      ) {
        throw new Error(`${path}.${key} must be a valid local path or HTTP(S) URL.`);
      }
      validateUrlsRecursively(val, `${path}.${key}`);
    }
  }
}

export function getDefaultServicePageData(slug) {
  const data = servicePages[slug];
  if (!data) return null;
  const defaultClosingImage = "/astrology-banner-background.png";
  return {
    ...data,
    closing: {
      ...data.closing,
      image: data.closing.image || defaultClosingImage,
    },
  };
}

export function getDefaultLocationPageData(service, slug) {
  const normalized = cityToSlug(slug);
  const data = locationMapsByService[service]?.[normalized];
  if (!data) return null;
  const defaultClosingImage =
    service === "palm-reading"
      ? "/services/palm-why-art.jpg"
      : "/astrology-cta-1366x500.png";
  return {
    ...data,
    closing: {
      ...data.closing,
      image: data.closing.image || defaultClosingImage,
    },
  };
}

export function listEditablePages() {
  return {
    services: SERVICE_SLUGS.map((slug) => ({
      slug,
      label:
        slug === "palm-reading"
          ? "Palm Reading"
          : slug.charAt(0).toUpperCase() + slug.slice(1),
      href: `/${slug}`,
    })),
    locations: {
      astrology: astrologyLocations.map((loc) => ({
        slug: loc.slug,
        name: loc.name,
        href: `/astrology/${loc.slug}`,
      })),
      vastu: vastuLocations.map((loc) => ({
        slug: loc.slug,
        name: loc.name,
        href: `/vastu/${loc.slug}`,
      })),
      "palm-reading": palmReadingLocations.map((loc) => ({
        slug: loc.slug,
        name: loc.name,
        href: `/palm-reading/${loc.slug}`,
      })),
    },
  };
}

async function getPageCollection() {
  const db = await getDatabase();
  return db.collection(PAGE_COLLECTION);
}

export async function readServicePageContent(slug) {
  const fallback = getDefaultServicePageData(slug);
  if (!fallback) {
    throw new Error("Unknown service page.");
  }

  const docId = `service:${slug}`;
  const collection = await getPageCollection();
  const existing = await collection.findOne({ _id: docId });

  if (!existing) {
    await collection.updateOne(
      { _id: docId },
      {
        $setOnInsert: {
          kind: "service",
          slug,
          data: fallback,
          updatedAt: new Date(),
        },
      },
      { upsert: true },
    );
    return fallback;
  }

  return {
    ...fallback,
    ...existing.data,
    closing: {
      ...fallback.closing,
      ...(existing.data?.closing || {}),
    },
  };
}

export async function updateServicePageContent(slug, data) {
  const fallback = getDefaultServicePageData(slug);
  if (!fallback) {
    throw new Error("Unknown service page.");
  }
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Page content must be an object.");
  }

  validateUrlsRecursively(data, `service.${slug}`);

  const docId = `service:${slug}`;
  const cleanData = { ...data, slug };
  const collection = await getPageCollection();
  await collection.updateOne(
    { _id: docId },
    {
      $set: {
        kind: "service",
        slug,
        data: cleanData,
        updatedAt: new Date(),
      },
    },
    { upsert: true },
  );

  return cleanData;
}

export async function readLocationPageContent(service, slug) {
  const normalized = cityToSlug(slug);
  const fallback = getDefaultLocationPageData(service, normalized);
  if (!fallback) {
    return null;
  }

  const docId = `location:${service}:${normalized}`;
  const collection = await getPageCollection();
  const existing = await collection.findOne({ _id: docId });

  if (!existing) {
    await collection.updateOne(
      { _id: docId },
      {
        $setOnInsert: {
          kind: "location",
          service,
          slug: normalized,
          data: fallback,
          updatedAt: new Date(),
        },
      },
      { upsert: true },
    );
    return fallback;
  }

  return {
    ...fallback,
    ...existing.data,
    closing: {
      ...fallback.closing,
      ...(existing.data?.closing || {}),
    },
  };
}

export async function updateLocationPageContent(service, slug, data) {
  const normalized = cityToSlug(slug);
  const fallback = getDefaultLocationPageData(service, normalized);
  if (!fallback) {
    throw new Error("Unknown location page.");
  }
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Page content must be an object.");
  }

  validateUrlsRecursively(data, `location.${service}.${normalized}`);

  const docId = `location:${service}:${normalized}`;
  const cleanData = { ...data, slug: normalized };
  const collection = await getPageCollection();
  await collection.updateOne(
    { _id: docId },
    {
      $set: {
        kind: "location",
        service,
        slug: normalized,
        data: cleanData,
        updatedAt: new Date(),
      },
    },
    { upsert: true },
  );

  return cleanData;
}

export async function readAllLocationsForService(service) {
  const defaults = locationListsByService[service];
  if (!defaults) return [];
  try {
    const collection = await getPageCollection();
    const docs = await collection
      .find({ kind: "location", service })
      .toArray();
    const bySlug = new Map(docs.map((doc) => [doc.slug, doc.data]));
    return defaults.map((loc) => bySlug.get(loc.slug) || loc);
  } catch {
    return defaults;
  }
}

export async function safeReadServicePageContent(slug) {
  try {
    return await readServicePageContent(slug);
  } catch (error) {
    console.error(`Failed to read MongoDB service page "${slug}":`, error);
    return getDefaultServicePageData(slug);
  }
}

export async function safeReadLocationPageContent(service, slug) {
  const fallback = getDefaultLocationPageData(service, slug);
  if (!fallback) return null;
  try {
    return (await readLocationPageContent(service, slug)) || fallback;
  } catch (error) {
    console.error(
      `Failed to read MongoDB location page "${service}/${slug}":`,
      error,
    );
    return fallback;
  }
}

export async function seedAllDefaultPages() {
  const collection = await getPageCollection();
  let count = 0;

  for (const slug of SERVICE_SLUGS) {
    const fallback = getDefaultServicePageData(slug);
    await collection.updateOne(
      { _id: `service:${slug}` },
      {
        $setOnInsert: {
          kind: "service",
          slug,
          data: fallback,
          updatedAt: new Date(),
        },
      },
      { upsert: true },
    );
    count += 1;
  }

  for (const service of SERVICE_SLUGS) {
    const list = locationListsByService[service] || [];
    for (const loc of list) {
      const fallback = getDefaultLocationPageData(service, loc.slug);
      await collection.updateOne(
        { _id: `location:${service}:${loc.slug}` },
        {
          $setOnInsert: {
            kind: "location",
            service,
            slug: loc.slug,
            data: fallback,
            updatedAt: new Date(),
          },
        },
        { upsert: true },
      );
      count += 1;
    }
  }

  return count;
}
