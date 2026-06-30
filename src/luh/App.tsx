import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { Login } from "./pages/Login";
import { Discover } from "./pages/Discover";
import { FeedPage } from "./pages/FeedPage";
import { Boards } from "./pages/Boards";
import { Bookings } from "./pages/Bookings";
import { BoutiqueProfile } from "./pages/BoutiqueProfile";
import { Boutiques } from "./pages/Boutiques";
import { Designers } from "./pages/Designers";
import { Messages } from "./pages/Messages";
import { MapView } from "./pages/MapView";
import { Notifications } from "./pages/Notifications";
import { Profile } from "./pages/Profile";
import { SearchResults } from "./pages/SearchResults";
import { Settings } from "./pages/Settings";
import { Stitching } from "./pages/Stitching";
import { Dashboard } from "./pages/business/Dashboard";
import { Orders } from "./pages/business/Orders";
import { Customers } from "./pages/business/Customers";
import { Staff } from "./pages/business/Staff";
import { Revenue } from "./pages/business/Revenue";
import { BusinessCalendar } from "./pages/business/BusinessCalendar";
import { BusinessProfile } from "./pages/business/BusinessProfile";
import { BusinessSettings } from "./pages/business/BusinessSettings";

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Login />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <AppShell>
            <Discover />
          </AppShell>
        }
      />
      <Route
        path="/search"
        element={
          <AppShell>
            <SearchResults />
          </AppShell>
        }
      />
      <Route
        path="/boutiques"
        element={
          <AppShell>
            <Boutiques />
          </AppShell>
        }
      />
      <Route
        path="/boutiques/:id"
        element={
          <AppShell>
            <BoutiqueProfile />
          </AppShell>
        }
      />
      <Route
        path="/map"
        element={
          <AppShell>
            <MapView />
          </AppShell>
        }
      />
      <Route
        path="/stitching"
        element={
          <AppShell>
            <Stitching generic />
          </AppShell>
        }
      />
      <Route
        path="/stitch/:postId"
        element={
          <AppShell>
            <Stitching />
          </AppShell>
        }
      />
      <Route
        path="/trending"
        element={
          <AppShell>
            <FeedPage mode="Trending" />
          </AppShell>
        }
      />
      <Route
        path="/following"
        element={
          <AppShell>
            <FeedPage mode="Following" />
          </AppShell>
        }
      />
      <Route
        path="/saved"
        element={
          <AppShell>
            <FeedPage mode="Saved" />
          </AppShell>
        }
      />
      <Route
        path="/boards"
        element={
          <AppShell>
            <Boards />
          </AppShell>
        }
      />
      <Route
        path="/reels"
        element={
          <AppShell>
            <FeedPage mode="Reels" />
          </AppShell>
        }
      />
      <Route
        path="/lookbook"
        element={
          <AppShell>
            <FeedPage mode="Lookbook" />
          </AppShell>
        }
      />
      <Route
        path="/designers"
        element={
          <AppShell>
            <Designers />
          </AppShell>
        }
      />
      <Route
        path="/bookings"
        element={
          <AppShell>
            <Bookings />
          </AppShell>
        }
      />
      <Route
        path="/messages"
        element={
          <AppShell>
            <Messages />
          </AppShell>
        }
      />
      <Route
        path="/notifications"
        element={
          <AppShell>
            <Notifications />
          </AppShell>
        }
      />
      <Route
        path="/profile"
        element={
          <AppShell>
            <Profile />
          </AppShell>
        }
      />
      <Route
        path="/settings"
        element={
          <AppShell>
            <Settings />
          </AppShell>
        }
      />
      <Route
        path="/business"
        element={
          <AppShell>
            <Dashboard />
          </AppShell>
        }
      />
      <Route
        path="/business/orders"
        element={
          <AppShell>
            <Orders />
          </AppShell>
        }
      />
      <Route
        path="/business/customers"
        element={
          <AppShell>
            <Customers />
          </AppShell>
        }
      />
      <Route
        path="/business/staff"
        element={
          <AppShell>
            <Staff />
          </AppShell>
        }
      />
      <Route
        path="/business/revenue"
        element={
          <AppShell>
            <Revenue />
          </AppShell>
        }
      />
      <Route
        path="/business/calendar"
        element={
          <AppShell>
            <BusinessCalendar />
          </AppShell>
        }
      />
      <Route
        path="/business/profile"
        element={
          <AppShell>
            <BusinessProfile />
          </AppShell>
        }
      />
      <Route
        path="/business/settings"
        element={
          <AppShell>
            <BusinessSettings />
          </AppShell>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
