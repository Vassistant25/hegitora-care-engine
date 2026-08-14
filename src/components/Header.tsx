import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  MagnifyingGlass,
  CaretDown,
  List,
  X,
  User,
  SquaresFour,
  Compass,
  Heart,
  Bell,
  ClipboardText,
  List as ListIcon,
  Gear,
  HandCoins,
  HandHeart,
  ArrowRight,
  UserCircle,
} from "@phosphor-icons/react";
import { OS_NAME, BRAND_NAME, CUSTOMER_NAV, PROVIDER_NAV, LOCATION_PRESETS } from "../constants";

interface HeaderProps {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  role: "Customer" | "Provider" | "Admin";
  onRoleChange: (role: "Customer" | "Provider" | "Admin") => void;
}

export default function Header({ selectedLocation, onLocationChange, role, onRoleChange }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const navItems = role === "Provider" ? PROVIDER_NAV : CUSTOMER_NAV;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-100/60 bg-white/95 backdrop-blur-md">
      {/* HEGITORA OS Ecosystem Bar */}
      <div className="flex h-14 items-center justify-between px-4 lg:px-6">
        {/* Left: Brand */}
        <div className="flex items-center gap-2">
          <a href="#" className="flex items-center gap-1.5">
            <span className="text-sm font-semibold tracking-tight text-slate-800">{OS_NAME}</span>
            <span className="text-sm font-semibold tracking-tight text-emerald-600">/</span>
            <span className="text-sm font-semibold tracking-tight text-emerald-700">{BRAND_NAME}</span>
          </a>
          <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-700">
            Active
          </span>
        </div>

        {/* Center: Search (Desktop) */}
        <div className="hidden md:flex md:flex-1 md:max-w-md md:px-6">
          <div className={`relative w-full transition-all duration-200 ${searchFocused ? "scale-105" : ""}`}>
            <MagnifyingGlass className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search services..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </div>
        </div>

        {/* Right: Location + Role + Mobile trigger */}
        <div className="flex items-center gap-3">
          {/* Location Selector */}
          <div className="relative">
            <button
              onClick={() => setLocationOpen(!locationOpen)}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
            >
              <MapPin className="h-3.5 w-3.5 text-emerald-500" weight="fill" />
              <span className="hidden sm:inline max-w-[100px] truncate">{selectedLocation}</span>
              <span className="sm:hidden">{selectedLocation.split(" ")[0]}</span>
              <CaretDown className="h-3 w-3 text-slate-400" />
            </button>
            <AnimatePresence>
              {locationOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
                >
                  <div className="mb-1 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Popular Locations
                  </div>
                  {LOCATION_PRESETS.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        onLocationChange(loc);
                        setLocationOpen(false);
                      }}
                      className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        selectedLocation === loc
                          ? "bg-emerald-50 text-emerald-700 font-medium"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {loc}
                    </button>
                  ))}
                  <div className="mt-1 border-t border-slate-100 pt-1">
                    <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-emerald-600 hover:bg-emerald-50">
                      <ArrowRight className="h-3.5 w-3.5" />
                      Use my current location
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Role Switcher (Desktop) */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setRoleMenuOpen(!roleMenuOpen)}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-all hover:border-emerald-300 hover:bg-emerald-50"
            >
              <UserCircle className="h-3.5 w-3.5 text-emerald-500" />
              <span>{role}</span>
              <CaretDown className="h-3 w-3 text-slate-400" />
            </button>
            <AnimatePresence>
              {roleMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
                >
                  {(["Customer", "Provider", "Admin"] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        onRoleChange(r);
                        setRoleMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        role === r
                          ? "bg-emerald-50 text-emerald-700 font-medium"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {r === "Customer" && <User className="h-3.5 w-3.5" />}
                      {r === "Provider" && <HandHeart className="h-3.5 w-3.5" />}
                      {r === "Admin" && <Gear className="h-3.5 w-3.5" />}
                      {r}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <List className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
          >
            <div className="px-4 pb-4 pt-2">
              {/* Mobile Search */}
              <div className="relative mb-4">
                <MagnifyingGlass className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search services..."
                  className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              {/* Role Switcher Mobile */}
              <div className="mb-4 flex gap-2">
                {(["Customer", "Provider", "Admin"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      onRoleChange(r);
                    }}
                    className={`flex-1 rounded-lg px-3 py-2 text-center text-xs font-medium transition-colors ${
                      role === r
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              {/* Nav Items */}
              <div className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    disabled={!item.enabled}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
                  >
                    <span className="flex items-center gap-3">
                      {item.label === "Explore" && <Compass className="h-5 w-5 text-emerald-500" />}
                      {item.label === "My Orders" && <ClipboardText className="h-5 w-5 text-slate-400" />}
                      {item.label === "Favorites" && <Heart className="h-5 w-5 text-slate-400" />}
                      {item.label === "Notifications" && <Bell className="h-5 w-5 text-slate-400" />}
                      {item.label === "Dashboard" && <SquaresFour className="h-5 w-5 text-slate-400" />}
                      {item.label === "My Services" && <ListIcon className="h-5 w-5 text-slate-400" />}
                      {item.label === "Earnings" && <HandCoins className="h-5 w-5 text-slate-400" />}
                      {item.label === "Settings" && <Gear className="h-5 w-5 text-slate-400" />}
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-600">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}