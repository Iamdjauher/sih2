import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Main pages
import Home from "./pages/Home";
import About from "./pages/About";
import Features from "./pages/Features";
import Contact from "./pages/Contact";
import ErrorPage from "./pages/ErrorPage";

// Auth pages
import UserLogin from "./pages/UserLogin";
import DriverLogin from "./pages/DriverLogin";

// User app pages
import UserHome from "./pages/user-app/UserHome";
import UserSearch from "./pages/user-app/UserSearch";
import UserNotifications from "./pages/user-app/UserNotifications";
import UserProfile from "./pages/user-app/UserProfile";
import RouteDetails from "./pages/user-app/RouteDetails";

// Driver app pages
import DriverDashboard from "./pages/driver-app/DriverDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <ThemeSwitcher />
      <BrowserRouter>
        <Routes>
          {/* Main website routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Auth routes */}
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/driver-login" element={<DriverLogin />} />
          
          {/* User app routes */}
          <Route path="/user-app/home" element={<UserHome />} />
          <Route path="/user-app/search" element={<UserSearch />} />
          <Route path="/user-app/notifications" element={<UserNotifications />} />
          <Route path="/user-app/profile" element={<UserProfile />} />
          <Route path="/user-app/route-details" element={<RouteDetails />} />
          
          {/* Driver app routes */}
          <Route path="/driver-app/dashboard" element={<DriverDashboard />} />
          
          {/* Catch-all route */}
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;