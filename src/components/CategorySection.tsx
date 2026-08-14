import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scissors,
  Sparkle,
  PaintBrush,
  Palette,
  Motorcycle,
  ShoppingBag,
  TShirt,
  Toolbox,
  Storefront,
  Broom,
  Wrench,
  Car,
  ForkKnife,
  Truck,
  DotsThree,
  X,
  Plus,
  Star,
  ShieldCheck,
} from "@phosphor-icons/react";
import { CATEGORIES, BRAND_NAME } from "../constants";
import type { Category } from "../types";

const iconMap: Record<string, React.ElementType> = {
  Scissors,
  Sparkle,
  PaintBrush,
  Palette,
  Motorcycle,
  ShoppingBag,
  TShirt,
  Toolbox,
  Storefront,
  Broom,
  Wrench,
  Car,
  ForkKnife,
  Truck,
  DotsThree,
};

interface CategorySectionProps {
  onCategorySelect: (category: Category) => void;
}

export default function CategorySection({ onCategorySelect }: CategorySectionProps) {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [adminMode, setAdminMode] = useState(false);
  const [categories, setCategories] = useState<Category[]>(CATEGORIES);

  const filteredCategories = activeFilter
    ? categories.filter((c) => c.id === activeFilter || c.active)
    : categories.filter((c) => c.active);

  const handleToggleActive = (id: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  };

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* Section Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Explore {BRAND_NAME}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Find the service you need from {categories.filter((c) => c.active).length} categories
            </p>
          </div>
          <button
            onClick={() => setAdminMode(!adminMode)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              adminMode
                ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                : "border-slate-200 text-slate-500 hover:bg-slate-50"
            }`}
          >
            {adminMode ? "Done" : "Admin"}
          </button>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || DotsThree;
            return (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                onClick={() => onCategorySelect(category)}
                className={`group relative flex flex-col items-center gap-2 rounded-2xl border p-5 text-center transition-all hover:shadow-md ${
                  activeFilter === category.id
                    ? "border-emerald-400 bg-emerald-50 shadow-sm"
                    : "border-slate-100 bg-white hover:border-emerald-200 hover:bg-emerald-50/30"
                }`}
              >
                {/* Admin toggle */}
                {adminMode && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleActive(category.id);
                    }}
                    className={`absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      category.active
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-red-50 text-red-400"
                    }`}
                  >
                    {category.active ? <ShieldCheck className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                  </button>
                )}

                {/* Icon */}
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                    activeFilter === category.id
                      ? "bg-emerald-200 text-emerald-700"
                      : "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                {/* Label */}
                <span className="text-sm font-medium text-slate-800">{category.name}</span>
                <span className="text-[10px] leading-tight text-slate-400 line-clamp-2">
                  {category.description}
                </span>

                {/* Inactive overlay */}
                {!category.active && (
                  <div className="absolute inset-0 rounded-2xl bg-white/60 backdrop-blur-[1px]" />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Admin category add placeholder */}
        {adminMode && (
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-4 text-sm font-medium text-slate-400 transition-colors hover:border-emerald-300 hover:text-emerald-600"
          >
            <Plus className="h-5 w-5" />
            Add New Category
          </motion.button>
        )}
      </div>
    </section>
  );
}