"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, MessageSquare, Phone, Trash2 } from "lucide-react";
import {
  deleteEnquiryAction,
  updateEnquiryStatusAction,
} from "@/app/admin/actions";
import { useToast } from "@/components/ui/ToastProvider";
import type { Enquiry, EnquiryStatus } from "@/types/database";

interface EnquiriesManagerProps {
  initialEnquiries: Enquiry[];
}

export function EnquiriesManager({ initialEnquiries }: EnquiriesManagerProps) {
  const router = useRouter();
  const { showToast } = useToast();

  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (statusFilter === "all") return initialEnquiries;
    return initialEnquiries.filter((e) => e.status === statusFilter);
  }, [initialEnquiries, statusFilter]);

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    setBusyId(id);
    const res = await updateEnquiryStatusAction(id, status);
    setBusyId(null);
    if (res.error) {
      showToast(res.error, "error");
    } else {
      showToast(`Marked as ${status}`, "success");
      router.refresh();
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    const res = await deleteEnquiryAction(id);
    setBusyId(null);
    if (res.error) {
      showToast(res.error, "error");
    } else {
      showToast("Enquiry deleted", "success");
      router.refresh();
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#073B4C]">Enquiries</h1>
          <p className="text-sm text-[#5B6B72] mt-0.5">
            Track customer enquiries submitted through the website.
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
          {(["all", "new", "contacted", "completed"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`shrink-0 rounded-full px-4 min-h-[40px] text-xs font-semibold capitalize transition-colors ${
                statusFilter === tab
                  ? "bg-[#073B4C] text-white"
                  : "bg-white border border-[#DCE8E3] text-[#102A33] hover:bg-[#E8F5F1]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#DCE8E3] bg-white p-10 text-center space-y-2">
          <MessageSquare
            className="h-10 w-10 text-[#5B6B72] mx-auto"
            aria-hidden="true"
          />
          <p className="text-base font-semibold text-[#073B4C]">
            No enquiries found
          </p>
          <p className="text-sm text-[#5B6B72]">
            Customer enquiries submitted from the public form will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#DCE8E3] bg-white p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-[#073B4C]">{item.name}</span>
                  <a
                    href={`tel:${item.phone}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#073B4C] bg-[#E8F5F1] border border-[#008C7A]/25 rounded-full px-2.5 min-h-[28px] hover:underline"
                  >
                    <Phone className="h-3 w-3 text-[#008C7A] shrink-0" aria-hidden="true" />
                    <span>{item.phone}</span>
                  </a>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                      item.status === "completed"
                        ? "bg-[#EAF7EE] text-[#14532D] border border-[#35B558]/40"
                        : item.status === "contacted"
                          ? "bg-[#FFF1E6] text-[#9A3412] border border-[#F58220]/40"
                          : "bg-[#E8F5F1] text-[#073B4C] border border-[#DCE8E3]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="text-sm text-[#102A33] break-words">
                  Service: <strong>{item.service_name}</strong>
                </p>
                {item.message && (
                  <p className="text-sm text-[#5B6B72] break-words">{item.message}</p>
                )}
                <p className="text-xs text-[#5B6B72]/80">
                  {new Date(item.created_at).toLocaleString("en-IN", {
                    timeZone: "Asia/Kolkata",
                  })}
                </p>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#DCE8E3]">
                <button
                  type="button"
                  disabled={busyId === item.id || item.status === "contacted"}
                  onClick={() => handleStatusChange(item.id, "contacted")}
                  className="flex-1 sm:flex-none rounded-xl border border-[#F58220]/40 bg-[#FFF1E6] px-3 min-h-[44px] text-xs font-semibold text-[#9A3412] hover:bg-[#F58220]/20 disabled:opacity-50"
                >
                  Mark Contacted
                </button>
                <button
                  type="button"
                  disabled={busyId === item.id || item.status === "completed"}
                  onClick={() => handleStatusChange(item.id, "completed")}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 rounded-xl border border-[#35B558]/40 bg-[#EAF7EE] px-3 min-h-[44px] text-xs font-semibold text-[#14532D] hover:bg-[#35B558]/20 disabled:opacity-50"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Completed</span>
                </button>
                <button
                  type="button"
                  disabled={busyId === item.id}
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete enquiry"
                  className="rounded-xl border border-red-200 bg-white min-h-[44px] min-w-[44px] flex items-center justify-center text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
