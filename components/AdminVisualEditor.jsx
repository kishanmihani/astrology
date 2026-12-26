"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Plus, Trash2 } from "lucide-react";

const IMAGE_KEY_NAMES = new Set(["src", "image", "cityBackdrop"]);
const LONG_TEXT_KEYS = new Set([
  "description",
  "answer",
  "quote",
  "subtitle",
  "metaDescription",
  "whatsappMessage",
  "eyebrow",
  "note",
]);
const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i;
const IMAGE_EXT_RE = /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i;

function humanizeKey(key) {
  if (key === "src") return "Image URL / Path";
  if (key === "videoUrl") return "Video URL";
  if (key === "cityBackdrop") return "City Backdrop Image";
  if (key === "metaTitle") return "SEO Title";
  if (key === "metaDescription") return "SEO Description";
  if (key === "whatsappLink") return "WhatsApp Link";
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]+/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());
}

function isImageField(key, value) {
  if (typeof value !== "string") return false;
  if (IMAGE_KEY_NAMES.has(key)) return true;
  return (
    value.startsWith("/api/media/") ||
    (value.startsWith("/") && IMAGE_EXT_RE.test(value))
  );
}

function isColorField(key, value, parentKey) {
  if (typeof value !== "string") return false;
  if (parentKey === "theme" && HEX_COLOR_RE.test(value)) return true;
  return /color/i.test(key) && HEX_COLOR_RE.test(value);
}

function isLongText(key, value) {
  if (typeof value !== "string") return false;
  return LONG_TEXT_KEYS.has(key) || value.includes("\n") || value.length > 72;
}

function createEmptyClone(template) {
  if (Array.isArray(template)) return template.length ? [createEmptyClone(template[0])] : [];
  if (template !== null && typeof template === "object") {
    const out = {};
    for (const [k, v] of Object.entries(template)) {
      out[k] = createEmptyClone(v);
    }
    return out;
  }
  if (typeof template === "number") return 0;
  if (typeof template === "boolean") return false;
  return "";
}

function ImageField({ label, value, onChange }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Upload failed.");
      }
      onChange(result.url);
    } catch (err) {
      setUploadError(err.message || "Could not upload image.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="admin-field admin-image-field">
      <span className="admin-field-label">{label}</span>
      <div className="admin-image-row">
        <div className="admin-image-preview">
          {value ? (
            <img src={value} alt={label} />
          ) : (
            <span className="admin-image-empty">No image</span>
          )}
        </div>
        <div className="admin-image-controls">
          <input
            type="text"
            value={value}
            placeholder="/services/example.jpg or upload an image"
            onChange={(event) => onChange(event.target.value)}
          />
          <div className="admin-image-actions">
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              hidden
              onChange={handleFileChange}
            />
            <button
              type="button"
              className="button admin-button-secondary admin-upload-btn"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
            >
              <ImagePlus size={15} aria-hidden="true" />
              <span>{uploading ? "Uploading to MongoDB…" : "Upload Image"}</span>
            </button>
            {value && (
              <button
                type="button"
                className="admin-link-btn"
                onClick={() => onChange("")}
              >
                Clear
              </button>
            )}
          </div>
          {uploadError && <p className="admin-field-error">{uploadError}</p>}
        </div>
      </div>
    </div>
  );
}

function EditorNode({ fieldKey, parentKey, value, onChange, depth = 0, readOnlySlug = false }) {
  const label = humanizeKey(fieldKey);

  if (readOnlySlug && fieldKey === "slug" && depth === 1) {
    return (
      <label className="admin-field">
        <span className="admin-field-label">{label} (URL slug — locked)</span>
        <input type="text" value={String(value ?? "")} disabled />
      </label>
    );
  }

  if (isImageField(fieldKey, value)) {
    return <ImageField label={label} value={value} onChange={onChange} />;
  }

  if (isColorField(fieldKey, value, parentKey)) {
    return (
      <div className="admin-field">
        <span className="admin-field-label">{label}</span>
        <div className="admin-color-row">
          <input
            type="color"
            className="admin-color-swatch"
            value={HEX_COLOR_RE.test(value) ? value : "#000000"}
            onChange={(event) => onChange(event.target.value)}
          />
          <input
            type="text"
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />
        </div>
      </div>
    );
  }

  if (typeof value === "string") {
    if (isLongText(fieldKey, value)) {
      return (
        <label className="admin-field">
          <span className="admin-field-label">{label}</span>
          <textarea
            className="admin-visual-textarea"
            rows={value.includes("\n") ? Math.max(3, value.split("\n").length + 1) : 3}
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />
        </label>
      );
    }
    return (
      <label className="admin-field">
        <span className="admin-field-label">{label}</span>
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    );
  }

  if (typeof value === "number") {
    return (
      <label className="admin-field">
        <span className="admin-field-label">{label}</span>
        <input
          type="number"
          value={Number.isFinite(value) ? value : 0}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </label>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="admin-field admin-checkbox-field">
        <input
          type="checkbox"
          checked={value}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className="admin-field-label">{label}</span>
      </label>
    );
  }

  if (Array.isArray(value)) {
    const canRemove = value.length > 1;
    function updateItem(index, nextItem) {
      const next = [...value];
      next[index] = nextItem;
      onChange(next);
    }
    function moveItem(index, delta) {
      const target = index + delta;
      if (target < 0 || target >= value.length) return;
      const next = [...value];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      onChange(next);
    }
    function removeItem(index) {
      if (!canRemove) return;
      onChange(value.filter((_, idx) => idx !== index));
    }
    function addItem() {
      const template = value.length ? value[value.length - 1] : "";
      onChange([...value, createEmptyClone(template)]);
    }

    return (
      <section className="admin-group admin-array-group">
        <div className="admin-group-header">
          <h3 className="admin-group-title">
            {label} <span className="admin-count">{value.length}</span>
          </h3>
          <button
            type="button"
            className="admin-mini-btn admin-mini-btn--add"
            onClick={addItem}
          >
            <Plus size={14} aria-hidden="true" />
            <span>Add Item</span>
          </button>
        </div>
        <div className="admin-array-list">
          {value.map((item, idx) => (
            <div className="admin-array-item" key={idx}>
              <div className="admin-array-item-bar">
                <span className="admin-array-item-num">#{idx + 1}</span>
                <div className="admin-array-item-actions">
                  <button
                    type="button"
                    className="admin-icon-btn"
                    title="Move up"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                  >
                    <ArrowUp size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="admin-icon-btn"
                    title="Move down"
                    disabled={idx === value.length - 1}
                    onClick={() => moveItem(idx, 1)}
                  >
                    <ArrowDown size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="admin-icon-btn admin-icon-btn--danger"
                    title="Remove item"
                    disabled={!canRemove}
                    onClick={() => removeItem(idx)}
                  >
                    <Trash2 size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
              <EditorNode
                fieldKey={`item`}
                parentKey={fieldKey}
                value={item}
                depth={depth + 1}
                readOnlySlug={false}
                onChange={(next) => updateItem(idx, next)}
              />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value);
    const inner = (
      <div className="admin-object-fields">
        {entries.map(([k, v]) => (
          <EditorNode
            key={k}
            fieldKey={k}
            parentKey={fieldKey}
            value={v}
            depth={depth + 1}
            readOnlySlug={readOnlySlug}
            onChange={(nextVal) => onChange({ ...value, [k]: nextVal })}
          />
        ))}
      </div>
    );

    if (depth === 0) {
      return inner;
    }

    return (
      <section className={`admin-group${depth > 1 ? " admin-group--nested" : ""}`}>
        {fieldKey !== "item" && (
          <h3 className="admin-group-title">{label}</h3>
        )}
        {inner}
      </section>
    );
  }

  return null;
}

export default function AdminVisualEditor({
  data,
  rootKey,
  onChange,
  readOnlySlug = false,
}) {
  if (data === null || data === undefined) {
    return null;
  }

  return (
    <div className="admin-visual-editor">
      <EditorNode
        fieldKey={rootKey}
        parentKey=""
        value={data}
        depth={0}
        readOnlySlug={readOnlySlug}
        onChange={onChange}
      />
    </div>
  );
}
