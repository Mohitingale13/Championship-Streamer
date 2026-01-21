import { Switch, Route } from "wouter";
import { useEffect, useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Loader from "@/pages/Loader";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import SportsList from "@/pages/SportsList";
import SportDetails from "@/pages/SportDetails";
import Rules from "@/pages/Rules";
import AdminDashboard from "@/pages/Admin";
import Staff from "@/pages/Staff";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/sports" component={SportsList} />
      <Route path="/sports/:id" component={SportDetails} />
      <Route path="/staff" component={Staff} />
      <Route path="/rules" component={Rules} />
      <Route path="/admin" component={AdminDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 8000); // match loader animation

    return () => clearTimeout(timer);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />

        {/* 🔑 THIS IS THE KEY */}
        {loading ? <Loader /> : <Router />}

      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
