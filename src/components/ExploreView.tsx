import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlass,
  MapPin,
  Star,
  X,
  Handshake,
  Lightning,
  Sparkle,
  EnvelopeSimple,
  CheckCircle,
  ShoppingBag,
  HandHeart,
} from "@phosphor-icons/react";
import { TRUST_BENEFITS, CATEGORIES, BRAND_NAME } from "../constants";
import type { Category } from "../types";

interface ExploreViewProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: Category | null;
  onClearCategory: () => void;
  providerModalOpen: boolean;
  onProviderModalClose: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  MagnifyingGlass,
  Handshake,
  Lightning,
  Sparkle,
};

export default function ExploreView({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onClearCategory,
  providerModalOpen,
  onProviderModalClose,
}: ExploreViewProps) {
  const [providerEmail, setProviderEmail] = useState("");
  const [providerSubmitted, setProviderSubmitted] = useState(false);
  const [rateFilter, setRateFilter] = useState<number | null>(null);

  const handleProviderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (providerEmail) {
      setProviderSubmitted(true);
    }
  };

  return (
    <>
      {/* Trust Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Local services, made easier.
            </h2>
            <p className="mt-2 text-slate-500">
              Everything you need, right in your neighborhood.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {TRUST_BENEFITS.map((benefit, i) => {
              const Icon = iconMap[benefit.icon] || Sparkle;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm transition-all hover:shadow-md"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-500">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore / Filter View */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {selectedCategory ? selectedCategory.name : "All Services"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {selectedCategory
                ? `Showing results for "${selectedCategory.name}"`
                : "Browse all available services near you"}
            </p>
          </div>

          {/* Filter Bar */}
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:max-w-xs">
              <MagnifyingGlass className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter services..."
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {selectedCategory && (
              <button
                onClick={onClearCategory}
                className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-100"
              >
                {selectedCategory.name}
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            <select
              value={rateFilter ?? ""}
              onChange={(e) => setRateFilter(e.target.value ? Number(e.target.value) : null)}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            >
              <option value="">All Ratings</option>
              <option value="4">4★ & above</option>
              <option value="3">3★ & above</option>
              <option value="2">2★ & above</option>
            </select>
          </div>

          {/* Empty State */}
          <motion.div
            layout
            className="rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-50">
              <ShoppingBag className="h-8 w-8 text-slate-300" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-slate-700">
              {selectedCategory
                ? `No services found in "${selectedCategory.name}"`
                : "No services found"}
            </h3>
            <p className="mb-4 text-sm text-slate-400">
              {selectedCategory
                ? "Services in this category are coming soon. Check back later or explore other categories."
                : "Choose a location to discover services near you."}
            </p>
            <button className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700">
              <MapPin className="h-4 w-4" />
              {selectedCategory ? "Explore other categories" : "Set your location"}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Provider Onboarding Modal */}
      <AnimatePresence>
        {providerModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
            onClick={onProviderModalClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >
              <button
                onClick={onProviderModalClose}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <HandHeart className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Join HEGITORA Care
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Grow your business by reaching more customers in your community.
                  Sign up for early access and we will notify you when onboarding opens.
                </p>
              </div>

              {providerSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
                    <CheckCircle className="h-7 w-7 text-emerald-600" weight="fill" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-900">You are on the list!</h4>
                  <p className="mt-2 text-sm text-slate-500">
                    We will notify you at {providerEmail} when HEGITORA Care launches for providers.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleProviderSubmit} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Business name
                    </label>
                    <input
                      type="text"
                      placeholder="Your business name"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Email address
                    </label>
                    <input
                      type="email"
                      value={providerEmail}
                      onChange={(e) => setProviderEmail(e.target.value)}
                      placeholder="you@business.com"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    <EnvelopeSimple className="h-4 w-4" />
                    Get Early Access
                  </button>
                  <p className="text-center text-[11px] text-slate-400">
                    No spam — we will only contact you about HEGITORA Care updates.
                  </p>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}