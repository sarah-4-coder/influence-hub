import { ArrowRight, BarChart3, Megaphone, Sparkles, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import { ScoreForm } from "@/components/site/ScoreForm";
import { SiteFooter, SiteHeader, usePageMeta } from "@/components/site/SiteChrome";
import { platformLinks } from "@/lib/platformLinks";

/** Home: two clear paths, one for creators and one for brands and agencies. */
const Welcome = () => {
  usePageMeta("Dotfluence | Instagram creators and brands, together",
    "Creators get a free Instagram score, AI growth tips and a media kit. Brands and agencies run Instagram campaigns and pay after the content is live.");
  return (
    <div className="site-creator flex min-h-screen flex-col">
      <SiteHeader>
        <a className="creator-ghost" href={platformLinks.creator.login}>Log in</a>
      </SiteHeader>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-6 pt-4 sm:px-6 sm:pt-8">
        <h1 className="max-w-3xl text-[clamp(2.2rem,6.5vw,4.2rem)] font-extrabold leading-[1.03]">
          Where Instagram creators <em className="creator-gradient-text">grow</em> and brands find them.
        </h1>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_1fr]">
          <section aria-labelledby="creator-path" className="creator-card flex flex-col p-6 sm:p-8">
            <span className="creator-chip w-fit"><Sparkles className="size-4" aria-hidden="true" /> For creators · free</span>
            <h2 id="creator-path" className="mt-4 text-3xl font-extrabold leading-tight">Get your Instagram <em>score</em></h2>
            <p className="mt-2 text-[#6a6175]">Your score out of 100, weekly AI tips and a media kit brands can book you from.</p>
            <ScoreForm className="mt-6" id="home-handle" />
            <Link to="/influencer" className="mt-auto inline-flex items-center gap-1.5 pt-4 font-bold text-[#8134af]">How it works for creators <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </section>
          <section aria-labelledby="brand-path" className="flex flex-col rounded-[28px] bg-[#050505] p-6 text-[#f5f7fb] sm:p-8" style={{ background: "radial-gradient(500px 300px at 100% 0, #3b82f633, transparent), #050505" }}>
            <span className="w-fit rounded-full border border-[#3b82f64d] bg-[#3b82f61a] px-3 py-1 text-sm font-semibold text-[#bfdbfe]">For brands and agencies</span>
            <h2 id="brand-path" className="mt-4 font-outfit text-3xl font-semibold leading-tight tracking-[-0.04em]">Run Instagram campaigns, pay after</h2>
            <ul className="mt-5 space-y-3 text-[#c7cede]">
              <li className="flex gap-3"><BarChart3 className="mt-0.5 size-5 shrink-0 text-[#60a5fa]" aria-hidden="true" /> Creators with real numbers from Instagram’s official API</li>
              <li className="flex gap-3"><Megaphone className="mt-0.5 size-5 shrink-0 text-[#60a5fa]" aria-hidden="true" /> Briefs, applications, content review in one workspace</li>
              <li className="flex gap-3"><Wallet className="mt-0.5 size-5 shrink-0 text-[#60a5fa]" aria-hidden="true" /> Your first campaign is free. Nothing to pay up front</li>
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <a className="brand-button" href={platformLinks.brand.signup}>Create a brand account</a>
              <Link className="inline-flex min-h-12 items-center gap-1.5 rounded-xl border border-white/20 px-4 font-semibold" to="/agency">Learn more <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Welcome;
