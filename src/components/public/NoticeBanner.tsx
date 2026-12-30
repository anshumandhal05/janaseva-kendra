import { Megaphone } from "lucide-react";
import type { SiteSettings } from "@/types/database";

interface NoticeBannerProps {
  settings: Pick<SiteSettings, "notice_text" | "notice_visible">;
}

export function NoticeBanner({ settings }: NoticeBannerProps) {
  if (!settings.notice_visible || !settings.notice_text.trim()) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Important Notice"
      className="bg-[#FFF1E6] border-b border-[#F58220]/35 text-[#102A33]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-2.5 text-sm">
        <Megaphone className="h-4 w-4 text-[#F58220] shrink-0" aria-hidden="true" />
        <p className="font-medium leading-snug">{settings.notice_text}</p>
      </div>
    </div>
  );
}
