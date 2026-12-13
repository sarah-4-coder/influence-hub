import { Link } from "react-router-dom";
import { SiteHeader, usePageMeta } from "@/components/site/SiteChrome";

const NotFound = () => {
  usePageMeta("Page not found | Dotfluence", "This page doesn’t exist.");
  return (
    <div className="site-creator">
      <SiteHeader />
      <main className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-5xl font-extrabold">Page not <em>found</em></h1>
        <p className="mt-4 text-[#6a6175]">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/influencer" className="creator-button min-h-12 px-5">I’m a creator</Link>
          <Link to="/agency" className="creator-ghost !min-h-12">I’m a brand</Link>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
