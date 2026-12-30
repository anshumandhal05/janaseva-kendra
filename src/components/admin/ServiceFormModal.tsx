"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  ImagePlus,
  Loader2,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import { AVAILABLE_ICON_NAMES } from "@/lib/icons";
import { createClient } from "@/lib/supabase/client";
import { serviceSchema } from "@/lib/validations";
import { SERVICE_CATEGORIES, type Service } from "@/types/database";
import {
  cleanupUnusedServiceImageAction,
  createServiceAction,
  updateServiceAction,
} from "@/app/admin/actions";
import { useToast } from "@/components/ui/ToastProvider";

interface ServiceFormModalProps {
  service: Service | null;
  onClose: () => void;
  onSaved: () => void;
}

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ServiceFormModal({
  service,
  onClose,
  onSaved,
}: ServiceFormModalProps) {
  const { showToast } = useToast();
  const isEditing = Boolean(service);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState(service?.name ?? "");
  const [slug, setSlug] = useState(service?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(service));
  const [category, setCategory] = useState(
    service?.category ?? SERVICE_CATEGORIES[0]
  );
  const [shortDescription, setShortDescription] = useState(
    service?.short_description ?? ""
  );
  const [fullDescription, setFullDescription] = useState(
    service?.full_description ?? ""
  );
  const [price, setPrice] = useState(String(service?.price ?? 0));
  const [priceNote, setPriceNote] = useState(service?.price_note ?? "");
  const [processingTime, setProcessingTime] = useState(
    service?.processing_time ?? ""
  );
  const [documents, setDocuments] = useState<string[]>(
    service?.required_documents.length ? service.required_documents : [""]
  );
  const [importantNotes, setImportantNotes] = useState(
    service?.important_notes ?? ""
  );
  const [icon, setIcon] = useState(service?.icon ?? "FileText");

  const [imageUrl, setImageUrl] = useState<string | null>(
    service?.image_url ?? null
  );
  const [imagePath, setImagePath] = useState<string | null>(
    service?.image_path ?? null
  );
  const [imageAlt, setImageAlt] = useState<string>(service?.image_alt ?? "");
  const [tempUploadedPaths, setTempUploadedPaths] = useState<string[]>([]);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const [isActive, setIsActive] = useState(service?.is_active ?? true);
  const [isFeatured, setIsFeatured] = useState(service?.is_featured ?? false);
  const [sortOrder, setSortOrder] = useState(String(service?.sort_order ?? 0));

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const handleNameChange = (val: string) => {
    setName(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  };

  const handleFileUpload = async (file: File) => {
    setUploadError("");

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      const msg = "Please select a JPG, PNG, or WebP image.";
      setUploadError(msg);
      showToast(msg, "error");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      const msg = "Image must be 5 MB or smaller.";
      setUploadError(msg);
      showToast(msg, "error");
      return;
    }

    setUploadingImage(true);
    try {
      const supabase = createClient();
      const ext =
        file.type === "image/png"
          ? "png"
          : file.type === "image/webp"
            ? "webp"
            : "jpg";
      const safePrefix = slugify(slug || name || "service") || "service";
      const uniqueName = `${safePrefix}-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}.${ext}`;
      const storagePath = `services/${uniqueName}`;

      const { error: uploadErr } = await supabase.storage
        .from("service-images")
        .upload(storagePath, file, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadErr) {
        setUploadError(uploadErr.message);
        showToast(`Upload failed: ${uploadErr.message}`, "error");
        setUploadingImage(false);
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from("service-images")
        .getPublicUrl(storagePath);

      // Clean up any previous unsaved temp upload from this modal session
      if (imagePath && tempUploadedPaths.includes(imagePath)) {
        await cleanupUnusedServiceImageAction(imagePath);
      }

      setTempUploadedPaths((prev) => [...prev, storagePath]);
      setImageUrl(publicUrlData.publicUrl);
      setImagePath(storagePath);
      if (!imageAlt.trim() && name.trim()) {
        setImageAlt(`${name.trim()} service at Anshuman Communication`);
      }
      showToast("Picture uploaded! Click Save to keep changes.", "success");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Upload failed";
      setUploadError(msg);
      showToast(msg, "error");
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleRemoveImage = async () => {
    setUploadError("");
    if (imagePath && tempUploadedPaths.includes(imagePath)) {
      await cleanupUnusedServiceImageAction(imagePath);
    }
    setImageUrl(null);
    setImagePath(null);
    setImageAlt("");
  };

  const handleCancel = async () => {
    // Clean up any unsaved uploaded images if admin cancels
    for (const tempPath of tempUploadedPaths) {
      if (tempPath !== service?.image_path) {
        await cleanupUnusedServiceImageAction(tempPath);
      }
    }
    onClose();
  };

  const addDocumentRow = () => setDocuments((prev) => [...prev, ""]);

  const updateDocumentRow = (idx: number, val: string) => {
    setDocuments((prev) => prev.map((d, i) => (i === idx ? val : d)));
  };

  const removeDocumentRow = (idx: number) => {
    setDocuments((prev) =>
      prev.length > 1 ? prev.filter((_, i) => i !== idx) : [""]
    );
  };

  const moveDocumentRow = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= documents.length) return;
    setDocuments((prev) => {
      const next = [...prev];
      const temp = next[idx];
      next[idx] = next[target];
      next[target] = temp;
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadingImage) return;
    setErrors({});

    const cleanedDocs = documents.map((d) => d.trim()).filter(Boolean);
    const payload = {
      name,
      slug,
      category,
      short_description: shortDescription,
      full_description: fullDescription,
      price: Number(price),
      price_note: priceNote,
      processing_time: processingTime,
      required_documents: cleanedDocs,
      important_notes: importantNotes,
      icon,
      image_url: imageUrl,
      image_path: imagePath,
      image_alt: imageUrl ? imageAlt.trim() || null : null,
      is_active: isActive,
      is_featured: isFeatured,
      sort_order: Number(sortOrder) || 0,
    };

    const parsed = serviceSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setSaving(true);
    const result =
      isEditing && service
        ? await updateServiceAction(service.id, parsed.data)
        : await createServiceAction(parsed.data);

    setSaving(false);

    if (result.error) {
      showToast(result.error, "error");
      return;
    }

    // Remove any intermediate temp uploads that were replaced before saving
    for (const tempPath of tempUploadedPaths) {
      if (tempPath !== imagePath) {
        await cleanupUnusedServiceImageAction(tempPath);
      }
    }

    showToast(
      isEditing ? "Service updated successfully" : "Service created successfully",
      "success"
    );
    onSaved();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-service-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#073B4C]/60 backdrop-blur-xs p-0 sm:p-4"
    >
      <div className="bg-white rounded-t-2xl sm:rounded-2xl border border-[#DCE8E3] shadow-xl max-w-3xl w-full max-h-[92dvh] flex flex-col overflow-hidden">
        <div className="bg-white border-b border-[#DCE8E3] px-4 sm:px-6 py-4 flex items-center justify-between gap-3 shrink-0">
          <h2
            id="admin-service-modal-title"
            className="text-base sm:text-lg font-bold text-[#073B4C] truncate"
          >
            {isEditing ? `Edit: ${service?.name}` : "Add New Service"}
          </h2>
          <button
            type="button"
            onClick={handleCancel}
            disabled={uploadingImage || saving}
            aria-label="Close modal"
            className="rounded-xl min-h-[44px] min-w-[44px] flex items-center justify-center text-[#5B6B72] hover:bg-[#E8F5F1] hover:text-[#073B4C] disabled:opacity-40 shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          id="admin-service-form"
          onSubmit={handleSubmit}
          className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto flex-1"
          noValidate
        >
          {/* Service Picture Upload Section */}
          <div className="rounded-2xl border border-[#DCE8E3] bg-[#F7FBF9] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-sm font-bold text-[#073B4C]">
                Service Picture
              </label>
              <span className="text-[11px] text-[#5B6B72]">
                JPG, PNG, WebP • Max 5 MB
              </span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileUpload(file);
              }}
              className="sr-only"
            />

            {imageUrl ? (
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full max-w-sm rounded-xl overflow-hidden border border-[#DCE8E3] bg-white">
                  <Image
                    src={imageUrl}
                    alt={imageAlt || name || "Service preview"}
                    fill
                    sizes="384px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={uploadingImage || saving}
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#008C7A] bg-white px-3.5 min-h-[40px] text-xs font-semibold text-[#073B4C] hover:bg-[#E8F5F1] disabled:opacity-50"
                  >
                    {uploadingImage ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{uploadingImage ? "Uploading..." : "Replace Picture"}</span>
                  </button>
                  <button
                    type="button"
                    disabled={uploadingImage || saving}
                    onClick={handleRemoveImage}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 min-h-[40px] text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove Picture</span>
                  </button>
                </div>
              </div>
            ) : (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleFileUpload(file);
                }}
                className={`rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                  isDragging
                    ? "border-[#008C7A] bg-[#E8F5F1]"
                    : "border-[#DCE8E3] bg-white"
                }`}
              >
                <ImagePlus
                  className="h-8 w-8 text-[#008C7A] mx-auto mb-2"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-[#102A33] font-medium">
                  Drag and drop an image here, or tap to upload
                </p>
                <p className="text-xs text-[#5B6B72] mt-1">
                  Use a clear JPG, PNG or WebP image. Recommended size: 1200 × 750 px.
                </p>
                <button
                  type="button"
                  disabled={uploadingImage || saving}
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-4 min-h-[44px] text-xs sm:text-sm font-semibold text-white hover:bg-[#0B4F6C] disabled:opacity-50"
                >
                  {uploadingImage ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{uploadingImage ? "Uploading..." : "Upload Picture"}</span>
                </button>
              </div>
            )}

            {uploadError && (
              <p role="alert" className="text-xs text-red-600 font-medium">
                {uploadError}
              </p>
            )}

            <div>
              <label className="block text-xs font-medium text-[#5B6B72] mb-1">
                Image Alt Text
              </label>
              <input
                type="text"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="PAN card service at Anshuman Communication"
                className="w-full rounded-xl border border-[#DCE8E3] bg-white px-3.5 min-h-[44px] text-base sm:text-sm text-[#102A33] focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#102A33] mb-1.5">
                Service Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#102A33] mb-1.5">
                URL Slug <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(e.target.value);
                }}
                className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm font-mono focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
              {errors.slug && (
                <p className="mt-1 text-xs text-red-600">{errors.slug}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#102A33] mb-1.5">
                Category <span className="text-red-600">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[#DCE8E3] bg-white px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              >
                {SERVICE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#102A33] mb-1.5">
                Price (₹) <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
              {errors.price && (
                <p className="mt-1 text-xs text-red-600">{errors.price}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#102A33] mb-1.5">
                Sort Order
              </label>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#102A33] mb-1.5">
                Price Note
              </label>
              <input
                type="text"
                value={priceNote}
                onChange={(e) => setPriceNote(e.target.value)}
                placeholder="e.g. Government fee extra"
                className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#102A33] mb-1.5">
                Processing Time <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={processingTime}
                onChange={(e) => setProcessingTime(e.target.value)}
                placeholder="e.g. 7–10 working days"
                className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
              {errors.processing_time && (
                <p className="mt-1 text-xs text-red-600">{errors.processing_time}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#102A33] mb-1.5">
              Short Description <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
            />
            {errors.short_description && (
              <p className="mt-1 text-xs text-red-600">{errors.short_description}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#102A33] mb-1.5">
              Full Description <span className="text-red-600">*</span>
            </label>
            <textarea
              rows={3}
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
              className="w-full rounded-xl border border-[#DCE8E3] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
            />
            {errors.full_description && (
              <p className="mt-1 text-xs text-red-600">{errors.full_description}</p>
            )}
          </div>

          {/* Required Documents Editor */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-sm font-medium text-[#102A33]">
                Required Documents <span className="text-red-600">*</span>
              </label>
              <button
                type="button"
                onClick={addDocumentRow}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#E8F5F1] border border-[#008C7A]/30 px-3 min-h-[40px] text-xs font-semibold text-[#073B4C] hover:bg-[#008C7A] hover:text-white transition-colors shrink-0"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Document</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-xl bg-[#F7FBF9] p-2 sm:p-0 sm:bg-transparent border border-[#DCE8E3] sm:border-0"
                >
                  <input
                    type="text"
                    value={doc}
                    onChange={(e) => updateDocumentRow(idx, e.target.value)}
                    placeholder={`Document ${idx + 1} (e.g. Aadhaar Card)`}
                    className="w-full sm:flex-1 rounded-xl border border-[#DCE8E3] bg-white px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
                  />
                  <div className="flex items-center justify-end gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveDocumentRow(idx, -1)}
                      disabled={idx === 0}
                      aria-label="Move document up"
                      className="rounded-xl border border-[#DCE8E3] bg-white min-h-[40px] min-w-[40px] flex items-center justify-center text-[#073B4C] hover:bg-[#E8F5F1] disabled:opacity-40"
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveDocumentRow(idx, 1)}
                      disabled={idx === documents.length - 1}
                      aria-label="Move document down"
                      className="rounded-xl border border-[#DCE8E3] bg-white min-h-[40px] min-w-[40px] flex items-center justify-center text-[#073B4C] hover:bg-[#E8F5F1] disabled:opacity-40"
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeDocumentRow(idx)}
                      aria-label="Remove document"
                      className="rounded-xl border border-red-200 bg-white min-h-[40px] min-w-[40px] flex items-center justify-center text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {errors.required_documents && (
              <p className="mt-1 text-xs text-red-600">
                {errors.required_documents}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#102A33] mb-1.5">
                Important Notes
              </label>
              <input
                type="text"
                value={importantNotes}
                onChange={(e) => setImportantNotes(e.target.value)}
                placeholder="Any special eligibility or verification note"
                className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#102A33] mb-1.5">
                Placeholder Icon (used if no picture)
              </label>
              <select
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-full rounded-xl border border-[#DCE8E3] bg-white px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              >
                {AVAILABLE_ICON_NAMES.map((iconName) => (
                  <option key={iconName} value={iconName}>
                    {iconName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-6 pt-1">
            <label className="inline-flex items-center gap-2.5 min-h-[44px] text-sm font-medium text-[#102A33] cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="h-5 w-5 rounded border-[#DCE8E3] text-[#008C7A] focus:ring-[#008C7A]"
              />
              <span>Active (visible on public website)</span>
            </label>

            <label className="inline-flex items-center gap-2.5 min-h-[44px] text-sm font-medium text-[#102A33] cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="h-5 w-5 rounded border-[#DCE8E3] text-[#F58220] focus:ring-[#F58220]"
              />
              <span>Featured in Hero & Popular badge</span>
            </label>
          </div>
        </form>

        <div className="bg-white border-t border-[#DCE8E3] px-4 sm:px-6 py-3 grid grid-cols-2 sm:flex sm:items-center sm:justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCancel}
            disabled={uploadingImage || saving}
            className="rounded-xl border border-[#DCE8E3] bg-white px-4 min-h-[44px] text-sm font-semibold text-[#073B4C] hover:bg-[#F7FBF9] disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="admin-service-form"
            disabled={uploadingImage || saving}
            className="rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] disabled:opacity-60 transition-colors"
          >
            {uploadingImage
              ? "Uploading..."
              : saving
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create Service"}
          </button>
        </div>
      </div>
    </div>
  );
}
