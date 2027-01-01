import Index from "./pages/Index";

export default function App() {
  if (window.location.pathname !== "/") {
    return <main className="missing"><h1>Page not found</h1><a href="/">Return home ↗</a></main>;
  }
  return <Index />;
}
