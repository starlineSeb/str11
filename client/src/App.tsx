import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import About from "./pages/About";
import AdminPanel from "./pages/AdminPanel";
import Contact from "./pages/Contact";
import CustomPortfolioPage from "./pages/CustomPortfolioPage";
import Home from "./pages/Home";
import Investment from "./pages/Investment";
import Journal from "./pages/Journal";
import PhotographyPortfolio from "./pages/PhotographyPortfolio";
import Portfolio from "./pages/Portfolio";
import VideographyPortfolio from "./pages/VideographyPortfolio";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/portfolio"} component={Portfolio} />
      <Route path={"/portfolio/photography"} component={PhotographyPortfolio} />
      <Route path={"/wedding-photography-portfolio"} component={PhotographyPortfolio} />
      <Route path={"/portfolio/videography"} component={VideographyPortfolio} />
      <Route path={"/wedding-videography-portfolio"} component={VideographyPortfolio} />
      <Route path={"/portfolio/:slug"}>
        {(params) => <CustomPortfolioPage key={params.slug} slug={params.slug} />}
      </Route>
      <Route path={"/admin"} component={AdminPanel} />
      <Route path={"/admin-panel"} component={AdminPanel} />
      <Route path={"/about"} component={About} />
      <Route path={"/journal"} component={Journal} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/pricing"} component={Investment} />
      <Route path={"/investment"} component={Investment} />
      <Route path={"/collections"} component={Investment} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

