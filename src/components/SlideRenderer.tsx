"use client";

import { Slide } from "@/lib/types";
import {
  Brain,
  Database,
  Cloud,
  Cpu,
  Leaf,
  Shield,
  Sparkles,
  LayoutGrid,
  Bot,
  GitBranch,
  MessageSquare,
  Activity,
  TrendingUp,
  BarChart3,
  Zap,
  Target,
  Package,
  Layers,
  Calendar,
  Headphones,
  MapPin,
  User,
  Globe,
  Trophy,
  CheckCircle2,
  ArrowRight,
  Building2,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  brain: Brain,
  database: Database,
  cloud: Cloud,
  cpu: Cpu,
  leaf: Leaf,
  shield: Shield,
  sparkles: Sparkles,
  "layout-grid": LayoutGrid,
  bot: Bot,
  "git-branch": GitBranch,
  "message-square": MessageSquare,
  activity: Activity,
  "trending-up": TrendingUp,
  "bar-chart": BarChart3,
  zap: Zap,
  target: Target,
  package: Package,
  layers: Layers,
  calendar: Calendar,
  headphones: Headphones,
  "map-pin": MapPin,
  user: User,
  globe: Globe,
  trophy: Trophy,
};

function getIcon(iconName: string, className = "w-6 h-6") {
  const IconComponent = ICON_MAP[iconName];
  if (IconComponent) {
    return <IconComponent className={className} />;
  }
  return <Sparkles className={className} />;
}

interface SlideRendererProps {
  slide: Slide;
  isActive?: boolean;
}

export default function SlideRenderer({ slide, isActive = true }: SlideRendererProps) {
  if (!isActive) return null;

  return (
    <div className="w-full h-full flex flex-col">
      {slide.type === "cover" && <CoverSlide slide={slide} />}
      {slide.type === "narrative" && <NarrativeSlide slide={slide} />}
      {slide.type === "deep-dive" && <DeepDiveSlide slide={slide} />}
      {slide.type === "architecture" && <ArchitectureSlide slide={slide} />}
      {slide.type === "case-study" && <CaseStudySlide slide={slide} />}
      {slide.type === "closing" && <ClosingSlide slide={slide} />}
    </div>
  );
}

function CoverSlide({ slide }: { slide: Slide }) {
  return (
    <div className="h-full flex flex-col justify-center items-center text-center bg-gradient-to-br from-gcp-blue-900 via-gcp-blue-700 to-gcp-blue text-white p-12 rounded-2xl relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-4xl">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Cloud className="w-10 h-10" />
          <span className="text-xl font-medium opacity-90">Google Cloud</span>
        </div>

        <h1 className="text-5xl font-bold mb-4 leading-tight">{slide.title}</h1>
        {slide.subtitle && (
          <p className="text-xl opacity-90 mb-8">{slide.subtitle}</p>
        )}
        {slide.content.headline && (
          <p className="text-2xl font-medium text-gcp-yellow mb-12">
            {slide.content.headline}
          </p>
        )}

        {slide.content.stats && (
          <div className="flex justify-center gap-12 mt-8">
            {slide.content.stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="flex items-center justify-center mb-2">
                  {stat.icon && getIcon(stat.icon, "w-5 h-5 opacity-80")}
                </div>
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function NarrativeSlide({ slide }: { slide: Slide }) {
  return (
    <div className="h-full flex flex-col p-10 bg-white rounded-2xl">
      <h2 className="text-3xl font-bold text-gcp-dark mb-2">{slide.title}</h2>
      {slide.content.headline && (
        <p className="text-xl text-gcp-blue-700 font-medium mb-6">
          {slide.content.headline}
        </p>
      )}

      {slide.content.body && (
        <p className="text-lg text-gcp-gray-700 mb-8 leading-relaxed max-w-4xl">
          {slide.content.body}
        </p>
      )}

      <div className="flex-1 flex flex-col md:flex-row gap-8">
        {/* Bullets */}
        {slide.content.bullets && (
          <div className="flex-1">
            <ul className="space-y-4">
              {slide.content.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gcp-green mt-0.5 shrink-0" />
                  <span className="text-gcp-gray-700">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Stats */}
        {slide.content.stats && (
          <div className="flex flex-col gap-4 min-w-[200px]">
            {slide.content.stats.map((stat, i) => (
              <div
                key={i}
                className="bg-gcp-blue-50 rounded-xl p-5 text-center"
              >
                <div className="flex items-center justify-center mb-2 text-gcp-blue-700">
                  {stat.icon && getIcon(stat.icon, "w-6 h-6")}
                </div>
                <div className="text-2xl font-bold text-gcp-blue-900">
                  {stat.value}
                </div>
                <div className="text-sm text-gcp-gray-700">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Capabilities grid */}
        {slide.content.capabilities && !slide.content.bullets && (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {slide.content.capabilities.map((cap, i) => (
              <div
                key={i}
                className="bg-gcp-gray-50 rounded-xl p-5 border border-gcp-gray-100 hover:border-gcp-blue hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-gcp-blue-50 flex items-center justify-center text-gcp-blue-700">
                    {getIcon(cap.icon, "w-5 h-5")}
                  </div>
                  <h4 className="font-medium text-gcp-dark">{cap.name}</h4>
                </div>
                <p className="text-sm text-gcp-gray-700 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function DeepDiveSlide({ slide }: { slide: Slide }) {
  return (
    <div className="h-full flex flex-col p-10 bg-white rounded-2xl">
      <h2 className="text-3xl font-bold text-gcp-dark mb-2">{slide.title}</h2>
      {slide.content.headline && (
        <p className="text-xl text-gcp-blue-700 font-medium mb-4">
          {slide.content.headline}
        </p>
      )}
      {slide.content.body && (
        <p className="text-base text-gcp-gray-700 mb-8 leading-relaxed max-w-4xl">
          {slide.content.body}
        </p>
      )}

      {/* Capabilities */}
      {slide.content.capabilities && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {slide.content.capabilities.map((cap, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-gcp-gray-50 to-white rounded-xl p-6 border border-gcp-gray-100 hover:border-gcp-blue-700 hover:shadow-lg transition-all group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gcp-blue-50 flex items-center justify-center text-gcp-blue-700 group-hover:bg-gcp-blue-700 group-hover:text-white transition-all">
                  {getIcon(cap.icon, "w-6 h-6")}
                </div>
                <h4 className="text-lg font-medium text-gcp-dark">
                  {cap.name}
                </h4>
              </div>
              <p className="text-sm text-gcp-gray-700 leading-relaxed">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Products */}
      {slide.products && (
        <div className="mt-auto">
          <h4 className="text-sm font-medium text-gcp-gray-500 mb-3 uppercase tracking-wider">
            Key Products
          </h4>
          <div className="flex flex-wrap gap-2">
            {slide.products.map((product, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-gcp-blue-50 text-gcp-blue-700 rounded-full text-sm font-medium"
              >
                {product.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ArchitectureSlide({ slide }: { slide: Slide }) {
  const layers = [
    {
      name: "Data Sources",
      color: "bg-gcp-red",
      items: ["IoT / Edge", "Applications", "SaaS", "On-Premises"],
    },
    {
      name: "Ingestion",
      color: "bg-gcp-yellow",
      items: ["Pub/Sub", "Dataflow", "Transfer Service", "Cloud Storage"],
    },
    {
      name: "Storage & Processing",
      color: "bg-gcp-blue",
      items: ["BigQuery", "Cloud Spanner", "Bigtable", "AlloyDB"],
    },
    {
      name: "AI / ML",
      color: "bg-gcp-green",
      items: ["Vertex AI", "Gemini", "Model Garden", "Agent Builder"],
    },
    {
      name: "Analytics & Insights",
      color: "bg-purple-500",
      items: ["Looker", "BigQuery Studio", "Dataplex", "Connected Sheets"],
    },
  ];

  return (
    <div className="h-full flex flex-col p-10 bg-white rounded-2xl">
      <h2 className="text-3xl font-bold text-gcp-dark mb-2">{slide.title}</h2>
      {slide.content.headline && (
        <p className="text-xl text-gcp-blue-700 font-medium mb-6">
          {slide.content.headline}
        </p>
      )}

      {/* Architecture diagram */}
      <div className="flex-1 flex flex-col justify-center gap-3">
        {layers.map((layer, i) => (
          <div key={i} className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
            <div className={`w-40 shrink-0 ${layer.color} text-white rounded-lg px-4 py-3 text-center font-medium text-sm`}>
              {layer.name}
            </div>
            <ArrowRight className="w-5 h-5 text-gcp-gray-300 shrink-0" />
            <div className="flex-1 flex flex-wrap gap-2">
              {layer.items.map((item, j) => (
                <span
                  key={j}
                  className="px-4 py-2 bg-gcp-gray-50 border border-gcp-gray-200 rounded-lg text-sm text-gcp-gray-700 hover:border-gcp-blue hover:bg-gcp-blue-50 transition-all cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Architecture bullets */}
      {slide.content.bullets && (
        <div className="mt-6 pt-6 border-t border-gcp-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {slide.content.bullets.map((bullet, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-gcp-gray-700">
                <CheckCircle2 className="w-4 h-4 text-gcp-green mt-0.5 shrink-0" />
                <span>{bullet}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CaseStudySlide({ slide }: { slide: Slide }) {
  const cs = slide.content.caseStudy;
  if (!cs) return null;

  return (
    <div className="h-full flex flex-col p-10 bg-white rounded-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Building2 className="w-8 h-8 text-gcp-blue-700" />
        <div>
          <h2 className="text-3xl font-bold text-gcp-dark">{cs.company}</h2>
          <p className="text-gcp-gray-500">{cs.industry}</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Challenge */}
        <div className="bg-gcp-red/5 rounded-xl p-6 border border-gcp-red/10">
          <h3 className="text-lg font-semibold text-gcp-red mb-3 flex items-center gap-2">
            <Target className="w-5 h-5" />
            Challenge
          </h3>
          <p className="text-gcp-gray-700 leading-relaxed">{cs.challenge}</p>
        </div>

        {/* Solution */}
        <div className="bg-gcp-blue-50 rounded-xl p-6 border border-gcp-blue/10">
          <h3 className="text-lg font-semibold text-gcp-blue-700 mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Solution
          </h3>
          <p className="text-gcp-gray-700 leading-relaxed">{cs.solution}</p>
        </div>

        {/* Results */}
        <div className="bg-gcp-green/5 rounded-xl p-6 border border-gcp-green/10">
          <h3 className="text-lg font-semibold text-gcp-green mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Results
          </h3>
          <ul className="space-y-3">
            {cs.results.map((result, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-gcp-green mt-0.5 shrink-0" />
                <span className="text-gcp-gray-700 text-sm">{result}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Products Used */}
      <div className="mt-6 pt-4 border-t border-gcp-gray-100">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gcp-gray-500">
            Products Used:
          </span>
          <div className="flex flex-wrap gap-2">
            {cs.productsUsed.map((product, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-gcp-blue-50 text-gcp-blue-700 rounded-full text-sm font-medium"
              >
                {product}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ClosingSlide({ slide }: { slide: Slide }) {
  return (
    <div className="h-full flex flex-col justify-center items-center text-center bg-gradient-to-br from-gcp-dark via-gcp-gray-900 to-gcp-blue-900 text-white p-12 rounded-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gcp-blue/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gcp-green/10 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-3xl">
        <Cloud className="w-16 h-16 mx-auto mb-8 text-gcp-blue" />
        <h2 className="text-4xl font-bold mb-4">{slide.title}</h2>
        {slide.content.headline && (
          <p className="text-xl opacity-90 mb-6">{slide.content.headline}</p>
        )}
        {slide.content.body && (
          <p className="text-lg opacity-80 mb-10 leading-relaxed">
            {slide.content.body}
          </p>
        )}

        {slide.content.cta && (
          <div className="bg-gcp-blue-700 text-white px-8 py-4 rounded-xl text-lg font-medium mb-10 inline-block shadow-lg">
            {slide.content.cta}
          </div>
        )}

        {slide.content.stats && (
          <div className="flex justify-center gap-12">
            {slide.content.stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="flex items-center justify-center mb-2 text-gcp-blue">
                  {stat.icon && getIcon(stat.icon, "w-5 h-5")}
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm opacity-70">{stat.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
