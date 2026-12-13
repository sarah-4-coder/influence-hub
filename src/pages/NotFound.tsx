import { Link } from "react-router-dom";
import { PageShell, usePageMeta } from "@/components/site/Layout";

const NotFound = () => {
  usePageMeta("Page not found | Dotfluence", "This page doesn’t exist.");
  return (
    <PageShell audience="home">
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-5xl font-extrabold">Page not <em className="creator-gradient-text">found</em></h1>
        <p className="mt-4 text-[var(--muted)]">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/creators" className="creator-button">I’m a creator</Link>
          <Link to="/brands" className="brand-button">I’m a brand or agency</Link>
        </div>
      </section>
    </PageShell>
  );
};

export default NotFound;
