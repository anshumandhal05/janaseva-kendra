"use client";

import React, { useState } from "react";
import type { Service, SiteSettings } from "@/types/database";
import { ServicesSection } from "./ServicesSection";
import { EnquirySection } from "./EnquirySection";

interface PublicHomeClientProps {
  settings: SiteSettings;
  services: Service[];
  middleSections?: React.ReactNode;
}

export function PublicHomeClient({
  settings,
  services,
  middleSections,
}: PublicHomeClientProps) {
  const [selectedServiceName, setSelectedServiceName] = useState<string>(
    services[0]?.name || "General Enquiry"
  );

  return (
    <>
      <ServicesSection
        services={services}
        onSelectServiceForEnquiry={(name) => setSelectedServiceName(name)}
      />
      {middleSections}
      <EnquirySection
        settings={settings}
        services={services}
        selectedServiceName={selectedServiceName}
        onSelectServiceName={setSelectedServiceName}
      />
    </>
  );
}
