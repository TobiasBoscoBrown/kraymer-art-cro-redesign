import { useEffect, useState } from "react";
import { AnnouncementBar, Header, Footer, type View } from "./Chrome";
import ProductPage from "./ProductPage";
import Collection from "./Collection";
import Teardown from "./Teardown";

export default function App() {
  const [view, setView] = useState<View>("product");

  // Scroll to top on view change for a clean transition.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [view]);

  return (
    <div className="min-h-screen bg-ink text-white flex flex-col">
      <AnnouncementBar />
      <Header view={view} setView={setView} />
      <main className="flex-1 pb-24 lg:pb-0">
        {view === "product" && <ProductPage />}
        {view === "collection" && <Collection />}
        {view === "teardown" && <Teardown />}
      </main>
      <Footer />
    </div>
  );
}
