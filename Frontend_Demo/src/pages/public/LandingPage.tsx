import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Compass,
  HardHat,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Button } from "@/components/common/Button";
import { CategoryIcon } from "@/components/common/Badges";
import { CATEGORY_META, DEMO_ACCOUNTS } from "@/utils/constants";
import { useAuthStore } from "@/stores/useAuthStore";
import { authService } from "@/api/services";
import { toast } from "sonner";
import type { IssueCategory, UserRole } from "@/types";

const CATEGORIES = Object.keys(CATEGORY_META) as IssueCategory[];

export function LandingPage() {
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const handleQuickDemo = async (role: UserRole) => {
    try {
      const res = await authService.demoLogin(role);
      setUser(res.data);
      toast.success(`Signed in as ${res.data.name} (${role} demo)`);
      navigate(
        role === "admin"
          ? "/admin"
          : role === "worker"
            ? "/worker"
            : "/citizen",
      );
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to launch demo.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0f12] text-[#f3f4f6] overflow-x-hidden">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0e0f12]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/">
            <BrandLogo />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-[#9ca3af]">
            <a href="#features" className="hover:text-white transition-colors">
              Platform
            </a>
            <a
              href="#how-it-works"
              className="hover:text-white transition-colors"
            >
              How it works
            </a>
            <a
              href="#categories"
              className="hover:text-white transition-colors"
            >
              Categories
            </a>
            <Link to="/explore" className="hover:text-white transition-colors">
              Explore Map
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/login">Sign in</Link>
            </Button>
            <Button variant="primary" size="sm" asChild>
              <Link to="/register">Get started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative gt-grid-bg border-b border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.12),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Frontend Interactive Demo • Simulated Civic Intelligence
              </span>
              <h1 className="mt-5 text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
                Public infrastructure intelligence built for{" "}
                <span className="text-emerald-400">verified resolution.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#9ca3af] max-w-2xl leading-relaxed">
                GroundTruth connects citizens, city administrators, and field
                crews in one unified operations platform—grouping duplicate
                reports into prioritized incidents, dispatching teams, and
                verifying every repair on the street.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => handleQuickDemo("citizen")}
                >
                  Report an Issue
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/explore">
                    <Compass className="h-4 w-4" />
                    Explore Incidents
                  </Link>
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#6b7280]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />3
                  role-based experiences
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  Interactive MapLibre operations map
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  Simulated duplicate-detection engine
                </span>
              </div>
            </motion.div>

            {/* Right Interactive Command Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="gt-card p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <div>
                    <div className="text-xs font-semibold text-[#f3f4f6]">
                      Launch a Demo Workspace
                    </div>
                    <div className="text-[11px] text-[#6b7280]">
                      One-click access with realistic local seed data
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live Mock
                  </span>
                </div>

                <div className="space-y-2.5">
                  {DEMO_ACCOUNTS.map((acct) => (
                    <button
                      key={acct.role}
                      type="button"
                      onClick={() => handleQuickDemo(acct.role)}
                      className="group flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#121419] p-3.5 text-left hover:border-emerald-400/45 hover:bg-[#161a20] transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#1c1f26] text-emerald-300 shrink-0">
                          {acct.role === "admin" ? (
                            <ShieldCheck className="h-4.5 w-4.5 text-rose-400" />
                          ) : acct.role === "worker" ? (
                            <HardHat className="h-4.5 w-4.5 text-amber-400" />
                          ) : (
                            <Users className="h-4.5 w-4.5 text-emerald-400" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#f3f4f6]">
                            {acct.label}
                          </div>
                          <div className="text-[11px] text-[#9ca3af] truncate">
                            {acct.description}
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] text-[#6b7280]">
                            {acct.email}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#6b7280] group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Strip */}
      <section className="border-b border-white/[0.06] bg-[#121418]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                value: "14,820",
                label: "Citizen reports indexed",
                sub: "Illustrative demo scale",
              },
              {
                value: "38%",
                label: "Duplicate clutter reduced",
                sub: "Via cluster grouping",
              },
              {
                value: "12.6 hrs",
                label: "Avg resolution SLA",
                sub: "High-priority dispatch",
              },
              {
                value: "4.6 / 5",
                label: "Citizen verification score",
                sub: "Closed-loop sign-off",
              },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-[#d1d5db]">
                  {stat.label}
                </div>
                <div className="text-[11px] text-[#6b7280]">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Overview */}
      <section
        id="features"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-400">
            Platform Capabilities
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Engineered for municipal speed and transparency
          </h2>
          <p className="mt-3 text-sm text-[#9ca3af]">
            Every role operates on shared incident truth—from citizen geo-tagged
            submissions to field crew completion photos and intelligence-ranked
            triage.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: <Brain className="h-5 w-5 text-violet-400" />,
              title: "Duplicate Cluster Intelligence",
              desc: "Simulates image recognition, PostGIS proximity search, and text embedding similarity to group duplicate reports without auto-merging.",
            },
            {
              icon: <Layers className="h-5 w-5 text-sky-400" />,
              title: "Live Operations Mapping",
              desc: "Toggle category layers, priority markers, and incident density heatmaps on an interactive MapLibre dark canvas.",
            },
            {
              icon: <ShieldCheck className="h-5 w-5 text-emerald-400" />,
              title: "Citizen-Verified Closures",
              desc: "Workers upload before/after repair evidence. Citizens confirm or dispute the fix before an incident truly closes.",
            },
          ].map((feat) => (
            <div key={feat.title} className="gt-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121419] mb-4">
                {feat.icon}
              </div>
              <h3 className="text-base font-semibold text-white">
                {feat.title}
              </h3>
              <p className="mt-2 text-sm text-[#9ca3af] leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-y border-white/[0.06] bg-[#121418]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-xl">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-400">
              Workflow
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              From report to verified repair in four steps
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                title: "Report & Pin",
                desc: "Citizens snap a photo, drop a GPS pin, and check nearby duplicates.",
              },
              {
                step: "02",
                title: "Triage & Score",
                desc: "Admins review severity scores, category confidence, and ranked matches.",
              },
              {
                step: "03",
                title: "Dispatch Crew",
                desc: "Field workers accept tickets, log notes, and upload before/after proof.",
              },
              {
                step: "04",
                title: "Verify Fix",
                desc: "Citizens inspect completion evidence and confirm or dispute resolution.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/8 bg-[#181a1f] p-5"
              >
                <div className="font-mono text-xs font-semibold text-emerald-400">
                  {item.step}
                </div>
                <h3 className="mt-2 text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#9ca3af] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section
        id="categories"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-400">
              Coverage
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Six tracked infrastructure categories
            </h2>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link to="/explore">
              <MapPin className="h-3.5 w-3.5" />
              View live map
            </Link>
          </Button>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => {
            const meta = CATEGORY_META[cat];
            return (
              <div key={cat} className="gt-card p-5 flex items-start gap-3.5">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-lg border shrink-0"
                  style={{
                    color: meta.color,
                    backgroundColor: meta.bgTint,
                    borderColor: meta.borderTint,
                  }}
                >
                  <CategoryIcon category={cat} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white">
                    {meta.label}
                  </h3>
                  <p className="mt-1 text-xs text-[#9ca3af] leading-relaxed">
                    {meta.description}
                  </p>
                  <div className="mt-2 text-[10px] font-medium uppercase tracking-wider text-[#6b7280]">
                    {meta.department}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-[#121418]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6b7280]">
          <BrandLogo />
          <p className="text-center">
            GroundTruth Frontend Demo — Uses simulated data & local storage. No
            live backend connected.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/login" className="hover:text-[#d1d5db]">
              Sign in
            </Link>
            <Link to="/explore" className="hover:text-[#d1d5db]">
              Explore Map
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
