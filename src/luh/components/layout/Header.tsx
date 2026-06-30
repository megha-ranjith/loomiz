import {
  Bell,
  Heart,
  MapPin,
  Search,
  SlidersHorizontal,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLuhStore } from "../../store/useLuhStore";
import { Button } from "../ui/Button";
import { useState } from "react";

export function Header() {
  const { profile, searchQuery, setSearchQuery, notifications, logout } =
    useLuhStore();
  const navigate = useNavigate();
  const unread = notifications.some((item) => !item.read);
  const [isHovered, setIsHovered] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-20 z-40 border-b border-line/70 bg-pearl/90 px-4 py-4 backdrop-blur-md md:px-8 xl:ml-64 animate-fade-in">
      <div className="mx-auto flex max-w-[1540px] items-center gap-4">
        {/* Search Bar with Animation */}
        <div className="relative min-w-0 flex-1 group">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/60 transition-all duration-300 group-focus-within:text-gold group-focus-within:scale-110"
            size={19}
          />
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter")
                navigate(
                  `/search?q=${encodeURIComponent(searchQuery || "kurthi")}`,
                );
            }}
            placeholder="Search kurthi, bridal, boutiques, designers..."
            className="h-12 w-full rounded-full border border-line bg-white px-12 text-sm text-ink shadow-sm placeholder:text-charcoal/45 transition-all duration-300 focus:border-gold focus:shadow-lg focus:shadow-gold/10"
            aria-label="Search Luh Style"
          />
        </div>

        {/* Location Button */}
        <Button
          variant="secondary"
          className="hidden shrink-0 md:inline-flex hover-lift"
        >
          <MapPin size={17} />
          <span className="max-w-[100px] truncate">{profile.location}</span>
        </Button>

        {/* Filter Button */}
        <Button
          variant="ghost"
          className="h-11 w-11 px-0 hover-lift"
          aria-label="Open filters"
        >
          <SlidersHorizontal
            size={19}
            className="transition-transform duration-300 hover:rotate-90"
          />
        </Button>

        {/* Saved Button */}
        <Button
          variant="ghost"
          className="h-11 w-11 px-0 hover-lift"
          aria-label="Saved inspiration"
        >
          <Heart
            size={19}
            className="transition-transform duration-300 hover:scale-110"
          />
        </Button>

        {/* Notifications Button */}
        <Button
          variant="ghost"
          className="relative h-11 w-11 px-0 hover-lift"
          aria-label="Notifications"
        >
          <Bell
            size={19}
            className="transition-transform duration-300 hover:rotate-12"
          />
          {unread && (
            <span className="absolute right-2 top-2 h-2 w-2 animate-pulse-soft rounded-full bg-gold shadow-lg shadow-gold/50" />
          )}
        </Button>

        {/* Profile Avatar with Dropdown */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <img
            src={profile.avatar}
            alt={profile.name}
            className="h-11 w-11 cursor-pointer rounded-full object-cover ring-2 ring-champagne/70 transition-all duration-300 hover:ring-gold hover:shadow-lg hover:shadow-gold/20"
          />

          {/* Dropdown Menu */}
          {isHovered && (
            <div className="absolute right-0 top-14 w-48 rounded-xl border border-line bg-white p-2 shadow-xl animate-scale-in">
              <div className="border-b border-line px-3 py-2">
                <p className="text-sm font-semibold text-ink">{profile.name}</p>
                <p className="text-xs text-charcoal/60">{profile.email}</p>
              </div>
              <div className="mt-2 space-y-1">
                <button
                  onClick={() => navigate("/profile")}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-charcoal transition-colors hover:bg-champagne/10"
                >
                  View Profile
                </button>
                <button
                  onClick={() => navigate("/settings")}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-charcoal transition-colors hover:bg-champagne/10"
                >
                  Settings
                </button>
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
