"use client";

import { useState } from "react";
import { ServiceCard } from "@/components/sections/ServiceCard";
import {
  serviceCategories,
  services,
  type ServiceCategory,
} from "@/data/services";
import { cn } from "@/lib/cn";

export function ServiceCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<
    "semua" | ServiceCategory
  >("semua");

  const filteredServices =
    selectedCategory === "semua"
      ? services
      : services.filter((service) => service.category === selectedCategory);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter kategori layanan"
        className="flex flex-wrap items-center gap-2.5"
      >
        {serviceCategories.map((category) => {
          const isActive = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-2 font-display text-sm font-semibold transition-all duration-200",
                isActive
                  ? "border-brand-orange bg-brand-orange text-white shadow-sm shadow-brand-orange/25"
                  : "border-border-subtle bg-white text-text-secondary hover:border-brand-orange hover:bg-brand-orange-tint/50 hover:text-brand-orange-text"
              )}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredServices.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </div>
  );
}
