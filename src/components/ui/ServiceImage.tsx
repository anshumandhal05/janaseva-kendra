import Image from "next/image";
import { ServiceIcon } from "@/lib/icons";

interface ServiceImageProps {
  imageUrl: string | null;
  imageAlt: string | null;
  serviceName: string;
  iconName: string;
  priority?: boolean;
  className?: string;
}

export function ServiceImage({
  imageUrl,
  imageAlt,
  serviceName,
  iconName,
  priority = false,
  className = "",
}: ServiceImageProps) {
  if (imageUrl) {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#E8F5F1] ${className}`}
      >
        <Image
          src={imageUrl}
          alt={imageAlt?.trim() || serviceName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#E8F5F1] via-[#F7FBF9] to-[#EAF7EE] flex items-center justify-center border-b border-[#DCE8E3] ${className}`}
    >
      <div className="flex items-center gap-3 px-4">
        <div className="relative h-12 w-12 rounded-xl bg-white border border-[#DCE8E3] p-1 shadow-xs overflow-hidden shrink-0">
          <Image
            src="/brand/logo-icon.jpg"
            alt="Anshuman Communication Janaseva Kendra logo"
            fill
            sizes="48px"
            className="object-contain p-0.5"
          />
        </div>
        <div className="h-10 w-10 rounded-xl bg-white/90 border border-[#DCE8E3] text-[#008C7A] flex items-center justify-center shrink-0">
          <ServiceIcon name={iconName} className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
