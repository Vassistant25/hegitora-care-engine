import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlass,
  MapPin,
  ArrowRight,
  Sparkle,
  Storefront,
  X,
  CaretDown,
  User,
  HandHeart,
} from "@phosphor-icons/react";
import { LOCATION_PRESETS, BRAND_NAME } from "../constants";

interface HeroProps {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  onSearch: (query: string) => void;
  onCustomerCTA: () => void;
  onProviderCTA: () => void;
}

export default function Hero({
  selectedLocation,
  onLocationChange,
  onSearch,
  onCustomerCTA,
  onProviderCTA,
}: HeroProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationOpen, setLocationOpen] = useState(false);
  const [locationInput, setLocationInput] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleLocationSelect = (loc: string) => {
    onLocationChange(loc);
    setLocationOpen(false);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-slate-50 pb-16 pt-10 md:pb-20 md:pt-16">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-100/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-emerald-50/50 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center md:mb-12"
        >
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            What do you need today?
          </h1>
          <p className="mx-auto max-w-lg text-base text-slate-600 md:text-lg">
            Discover trusted local services, businesses, and products around you.
          </p>
        </motion.div>

        {/* Search + Location Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mx-auto mb-8 max-w-2xl md:mb-10"
        >
          <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
            {/* Search Input */}
            <div className="relative flex-1">
              <MagnifyingGlass className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for a service..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-base text-slate-800 shadow-sm placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {/* Location Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLocationOpen(!locationOpen)}
                className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-emerald-300 hover:bg-emerald-50 sm:w-auto"
              >
                <MapPin className="h-4 w-4 text-emerald-500" weight="fill" />
                <span className="max-w-[120px] truncate">{selectedLocation}</span>
                <CaretDown className="h-3.5 w-3.5 text-slate-400" />
              </button>
              <AnimatePresence>
                {locationOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full z-40 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
                  >
                    {/* Custom location input */}
                    <div className="relative mb-2">
                      <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={locationInput}
                        onChange={(e) => setLocationInput(e.target.value)}
                        placeholder="Type a location..."
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
                      />
                    </div>
                    <div className="mb-1 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Popular
                    </div>
                    {LOCATION_PRESETS.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => handleLocationSelect(loc)}
                        className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                          selectedLocation === loc
                            ? "bg-emerald-50 text-emerald-700 font-medium"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        {loc}
                      </button>
                    ))}
                    <div className="mt-1 border-t border-slate-100 pt-1">
                      <button
                        onClick={() => {
                          handleLocationSelect("Use Current Location");
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-emerald-600 hover:bg-emerald-50"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                        Use my current location
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>

        {/* CTA Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2"
        >
          {/* Customer CTA */}
          <button
            onClick={onCustomerCTA}
            className="group relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-6 text-left shadow-sm transition-all hover:shadow-md hover:border-emerald-300"
          >
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-50/50 blur-xl transition-all group-hover:bg-emerald-100/50" />
            <div className="relative">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <MagnifyingGlass className="h-5 w-5" />
              </div>
              <h3 className="mb-1 text-lg font-semibold text-slate-900">Find a Service</h3>
              <p className="mb-3 text-sm text-slate-500">
                Browse trusted local providers and services near you.
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 group-hover:gap-2 transition-all">
                Browse services <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </button>

          {/* Provider CTA */}
          <button
            onClick={onProviderCTA}
            className="group relative overflow-hidden rounded-2xl border border-emerald-600 bg-emerald-600 p-6 text-left shadow-sm transition-all hover:shadow-md hover:bg-emerald-700"
          >
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-400/20 blur-xl transition-all" />
            <div className="relative">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <Storefront className="h-5 w-5" />
              </div>
              <h3 className="mb-1 text-lg font-semibold text-white">Join {BRAND_NAME}</h3>
              <p className="mb-3 text-sm text-emerald-100">
                List your business and reach more customers in your community.
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-white group-hover:gap-2 transition-all">
                Get started <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}