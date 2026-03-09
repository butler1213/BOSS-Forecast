/**
 * Expense Analytics Dashboard — App Shell
 * Design: Strategic Forecasting Atlas
 * Layout: Fixed dark sidebar + main scrollable content area
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Overview from "./pages/Overview";
import Historical from "./pages/Historical";
import Current2026 from "./pages/Current2026";
import Forecast from "./pages/Forecast";
import Pillars from "./pages/Pillars";
import Teams from "./pages/Teams";
import Sidebar from "./components/Sidebar";

function Router() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Switch>
          <Route path="/" component={Overview} />
          <Route path="/historical" component={Historical} />
          <Route path="/2026" component={Current2026} />
          <Route path="/forecast" component={Forecast} />
          <Route path="/pillars" component={Pillars} />
          <Route path="/teams" component={Teams} />
          <Route path="/404" component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
