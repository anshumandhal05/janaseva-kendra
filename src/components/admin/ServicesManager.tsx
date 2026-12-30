"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Edit3,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import { formatINR } from "@/lib/kendra-status";
import {
  deleteServiceAction,
  retryServiceTranslationAction,
  toggleServiceFieldAction,
  updateServiceOrderAction,
} from "@/app/admin/actions";
import { useToast } from "@/components/ui/ToastProvider";
import { SERVICE_CATEGORIES, type Service } from "@/types/database";
import { ServiceFormModal } from "./ServiceFormModal";

interface ServicesManagerProps {
  initialServices: Service[];
}

function AdminServiceThumb({ service }: { service: Service }) {
  if (service.image_url) {
    return (
      <div className="relative h-12 w-16 rounded-lg overflow-hidden border border-[#DCE8E3] bg-[#E8F5F1] shrink-0">
        <Image
          src={service.image_url}
          alt={service.image_alt || service.name}
          fill
          sizes="64px"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div className="relative h-12 w-16 rounded-lg overflow-hidden border border-[#DCE8E3] bg-[#E8F5F1] flex items-center justify-center shrink-0">
      <Image
        src="/brand/logo-icon.jpg"
        alt="Placeholder"
        fill
        sizes="64px"
        className="object-contain p-1.5 opacity-80"
      />
    </div>
  );
}

export function ServicesManager({ initialServices }: ServicesManagerProps) {
  const router = useRouter();
  const { showToast } = useToast();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Service | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialServices.filter((s) => {
      const catOk = categoryFilter === "All" || s.category === categoryFilter;
      const qOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [initialServices, search, categoryFilter]);

  const handleToggle = async (
    service: Service,
    field: "is_active" | "is_featured"
  ) => {
    setBusyId(service.id);
    const res = await toggleServiceFieldAction(
      service.id,
      field,
      !service[field]
    );
    setBusyId(null);
    if (res.error) {
      showToast(res.error, "error");
    } else {
      showToast("Service updated", "success");
      router.refresh();
    }
  };

  const handleOrderChange = async (service: Service, newOrder: number) => {
    if (Number.isNaN(newOrder) || newOrder < 0) return;
    setBusyId(service.id);
    const res = await updateServiceOrderAction(service.id, newOrder);
    setBusyId(null);
    if (res.error) {
      showToast(res.error, "error");
    } else {
      showToast("Display order updated", "success");
      router.refresh();
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setBusyId(confirmDelete.id);
    const res = await deleteServiceAction(confirmDelete.id);
    setBusyId(null);
    setConfirmDelete(null);
    if (res.error) {
      showToast(res.error, "error");
    } else {
      showToast("Service deleted", "success");
      router.refresh();
    }
  };

  const handleRetryTranslation = async (service: Service) => {
    setBusyId(service.id);
    const res = await retryServiceTranslationAction(service.id);
    setBusyId(null);
    if (res.error) {
      showToast(res.error, "error");
    } else {
      showToast("Odia & Hindi translations updated!", "success");
      router.refresh();
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#073B4C]">
            Services Management
          </h1>
          <p className="text-sm text-[#5B6B72] mt-0.5">
            Add, edit, upload pictures, reorder, or toggle services shown on the public website.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-4 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] transition-colors shrink-0"
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Add Service</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 sm:max-w-md">
          <Search
            className="h-4 w-4 text-[#5B6B72] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services..."
            aria-label="Search services"
            className="w-full rounded-xl border border-[#DCE8E3] bg-white pl-10 pr-4 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by category"
          className="w-full sm:w-auto rounded-xl border border-[#DCE8E3] bg-white px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
        >
          <option value="All">All Categories</option>
          {SERVICE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#DCE8E3] bg-white p-10 text-center text-sm text-[#5B6B72]">
          No services match your current filter.
        </div>
      ) : (
        <>
          {/* Mobile Cards View */}
          <div className="md:hidden space-y-3">
            {filtered.map((service) => (
              <div
                key={service.id}
                className="rounded-2xl border border-[#DCE8E3] bg-white p-4 space-y-3 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <AdminServiceThumb service={service} />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-[#E8F5F1] px-2.5 py-0.5 text-[11px] font-medium text-[#073B4C] mb-1">
                      {service.category}
                    </span>
                    <h3 className="font-bold text-base text-[#073B4C] leading-snug">
                      {service.name}
                    </h3>
                    <p className="text-xs text-[#5B6B72] mt-0.5">
                      {service.processing_time} • {service.required_documents.length} docs
                    </p>
                    {(service.translation_status?.or === "failed" ||
                      service.translation_status?.hi === "failed" ||
                      service.translation_status?.or === "pending") && (
                      <button
                        type="button"
                        disabled={busyId === service.id}
                        onClick={() => handleRetryTranslation(service)}
                        className="mt-1 inline-flex items-center rounded-full bg-[#FFF1E6] border border-[#F58220]/40 px-2 py-0.5 text-[10px] font-semibold text-[#9A3412] hover:bg-[#F58220]/20"
                      >
                        Retry OR/HI Translation
                      </button>
                    )}
                  </div>
                  <span className="text-base font-bold text-[#073B4C] shrink-0">
                    {formatINR(service.price)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={busyId === service.id}
                    onClick={() => handleToggle(service, "is_active")}
                    className={`rounded-full px-3 min-h-[36px] text-xs font-semibold border transition-colors ${
                      service.is_active
                        ? "bg-[#EAF7EE] text-[#14532D] border-[#35B558]/40"
                        : "bg-slate-100 text-[#5B6B72] border-[#DCE8E3]"
                    }`}
                  >
                    {service.is_active ? "Active" : "Hidden"}
                  </button>

                  <button
                    type="button"
                    disabled={busyId === service.id}
                    onClick={() => handleToggle(service, "is_featured")}
                    className={`inline-flex items-center gap-1 rounded-full px-3 min-h-[36px] text-xs font-semibold border transition-colors ${
                      service.is_featured
                        ? "bg-[#FFF1E6] text-[#9A3412] border-[#F58220]/40"
                        : "bg-white text-[#5B6B72] border-[#DCE8E3]"
                    }`}
                  >
                    <Star
                      className={`h-3 w-3 ${
                        service.is_featured ? "fill-[#F58220] text-[#F58220]" : ""
                      }`}
                      aria-hidden="true"
                    />
                    <span>{service.is_featured ? "Featured" : "Not Featured"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#DCE8E3]/70">
                  <button
                    type="button"
                    onClick={() => setEditingService(service)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE8E3] bg-white min-h-[44px] text-sm font-semibold text-[#073B4C] hover:bg-[#E8F5F1]"
                  >
                    <Edit3 className="h-4 w-4" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(service)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 min-h-[44px] text-sm font-semibold text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block rounded-2xl border border-[#DCE8E3] bg-white overflow-x-auto shadow-xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DCE8E3] bg-[#F7FBF9] text-xs font-semibold uppercase tracking-wider text-[#5B6B72]">
                  <th className="py-3.5 px-4">Order</th>
                  <th className="py-3.5 px-4">Picture</th>
                  <th className="py-3.5 px-4">Service</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Docs</th>
                  <th className="py-3.5 px-4">Active</th>
                  <th className="py-3.5 px-4">Featured</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE8E3]">
                {filtered.map((service) => (
                  <tr key={service.id} className="hover:bg-[#F7FBF9]">
                    <td className="py-3 px-4">
                      <input
                        type="number"
                        min="0"
                        defaultValue={service.sort_order}
                        onBlur={(e) => {
                          const val = Number(e.target.value);
                          if (val !== service.sort_order) {
                            handleOrderChange(service, val);
                          }
                        }}
                        aria-label={`Sort order for ${service.name}`}
                        className="w-16 rounded-lg border border-[#DCE8E3] px-2 py-1 text-xs text-center"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <AdminServiceThumb service={service} />
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#073B4C]">{service.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <p className="text-xs text-[#5B6B72]">{service.processing_time}</p>
                        {service.translation_status?.or === "done" &&
                        service.translation_status?.hi === "done" ? (
                          <span className="rounded-full bg-[#EAF7EE] border border-[#35B558]/40 px-2 py-0.5 text-[10px] font-semibold text-[#14532D]">
                            OR/HI Ready
                          </span>
                        ) : (service.translation_status?.or === "failed" ||
                            service.translation_status?.hi === "failed" ||
                            service.translation_status?.or === "pending") ? (
                          <button
                            type="button"
                            disabled={busyId === service.id}
                            onClick={() => handleRetryTranslation(service)}
                            className="rounded-full bg-[#FFF1E6] border border-[#F58220]/40 px-2 py-0.5 text-[10px] font-semibold text-[#9A3412] hover:bg-[#F58220]/20"
                          >
                            Retry OR/HI
                          </button>
                        ) : null}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-block rounded-full bg-[#E8F5F1] px-2.5 py-0.5 text-xs font-medium text-[#073B4C]">
                        {service.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#073B4C]">
                      {formatINR(service.price)}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#5B6B72]">
                      {service.required_documents.length} items
                    </td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        disabled={busyId === service.id}
                        onClick={() => handleToggle(service, "is_active")}
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold border transition-colors ${
                          service.is_active
                            ? "bg-[#EAF7EE] text-[#14532D] border-[#35B558]/40"
                            : "bg-slate-100 text-[#5B6B72] border-[#DCE8E3]"
                        }`}
                      >
                        {service.is_active ? "Active" : "Hidden"}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        disabled={busyId === service.id}
                        onClick={() => handleToggle(service, "is_featured")}
                        aria-label={`Toggle featured for ${service.name}`}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold border transition-colors ${
                          service.is_featured
                            ? "bg-[#FFF1E6] text-[#9A3412] border-[#F58220]/40"
                            : "bg-white text-[#5B6B72] border-[#DCE8E3]"
                        }`}
                      >
                        <Star
                          className={`h-3 w-3 ${
                            service.is_featured ? "fill-[#F58220] text-[#F58220]" : ""
                          }`}
                          aria-hidden="true"
                        />
                        <span>{service.is_featured ? "Yes" : "No"}</span>
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingService(service)}
                          aria-label={`Edit ${service.name}`}
                          className="rounded-lg border border-[#DCE8E3] p-2 text-[#073B4C] hover:bg-[#E8F5F1]"
                        >
                          <Edit3 className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(service)}
                          aria-label={`Delete ${service.name}`}
                          className="rounded-lg border border-[#DCE8E3] p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {(showCreateModal || editingService) && (
        <ServiceFormModal
          service={editingService}
          onClose={() => {
            setShowCreateModal(false);
            setEditingService(null);
          }}
          onSaved={() => {
            setShowCreateModal(false);
            setEditingService(null);
            router.refresh();
          }}
        />
      )}

      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#073B4C]/60 p-4"
        >
          <div className="bg-white rounded-2xl border border-[#DCE8E3] max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold text-[#073B4C]">Delete Service?</h3>
            <p className="text-sm text-[#5B6B72]">
              Are you sure you want to permanently delete{" "}
              <strong className="text-[#102A33]">{confirmDelete.name}</strong>? This action cannot be undone.
            </p>
            <div className="grid grid-cols-2 sm:flex sm:justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="rounded-xl border border-[#DCE8E3] px-4 min-h-[44px] text-sm font-semibold text-[#073B4C] hover:bg-[#F7FBF9]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={busyId === confirmDelete.id}
                className="rounded-xl bg-red-600 px-4 min-h-[44px] text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {busyId === confirmDelete.id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
