"use client";

import { useState } from "react";
import { GeneratedPresentation, Slide } from "@/lib/types";
import SlideRenderer from "./SlideRenderer";
import {
  ChevronRight,
  Play,
  Download,
  ArrowLeft,
  FileText,
  Presentation,
  BookOpen,
  Lightbulb,
  Building2,
  Map,
  MessageCircle,
} from "lucide-react";
import GoogleCloudLogo from "./GoogleCloudLogo";

interface InteractiveBrowserProps {
  presentation: GeneratedPresentation;
  onStartPresentation: () => void;
  onBack: () => void;
  onDownloadPdf: () => void;
  isDownloading: boolean;
}

const SECTION_ICONS: Record<string, typeof FileText> = {
  cover: Presentation,
  narrative: Lightbulb,
  "deep-dive": BookOpen,
  architecture: Map,
  "case-study": Building2,
  closing: MessageCircle,
};

export default function InteractiveBrowser({
  presentation,
  onStartPresentation,
  onBack,
  onDownloadPdf,
  isDownloading,
}: InteractiveBrowserProps) {
  const [selectedSlide, setSelectedSlide] = useState<Slide | null>(null);

  const sections = [
    {
      label: "Opening",
      slides: presentation.slides.filter(
        (s) => s.type === "cover" || (s.type === "narrative" && presentation.slides.indexOf(s) < 4)
      ),
    },
    {
      label: "Platform Deep Dives",
      slides: presentation.slides.filter((s) => s.type === "deep-dive"),
    },
    {
      label: "Architecture",
      slides: presentation.slides.filter((s) => s.type === "architecture"),
    },
    {
      label: "Customer Evidence",
      slides: presentation.slides.filter((s) => s.type === "case-study"),
    },
    {
      label: "Strategy & Close",
      slides: presentation.slides.filter(
        (s) =>
          (s.type === "narrative" && presentation.slides.indexOf(s) >= 4) ||
          s.type === "closing"
      ),
    },
  ];

  if (selectedSlide) {
    return (
      <div className="min-h-screen bg-gcp-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gcp-gray-200 sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedSlide(null)}
                className="flex items-center gap-2 text-gcp-gray-700 hover:text-gcp-blue-700 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Overview
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onStartPresentation}
                className="flex items-center gap-2 px-4 py-2 bg-gcp-blue-700 text-white rounded-lg text-sm font-medium hover:bg-gcp-blue-900 transition-colors"
              >
                <Play className="w-4 h-4" />
                Present
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto p-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="aspect-[16/9]">
              <SlideRenderer slide={selectedSlide} isActive={true} />
            </div>
          </div>

          {/* Speaker notes below */}
          <div className="mt-6 bg-white rounded-xl p-6 border border-gcp-gray-200">
            <h3 className="text-sm font-semibold text-gcp-gray-500 uppercase tracking-wider mb-3">
              Speaker Notes
            </h3>
            <p className="text-gcp-gray-700 leading-relaxed">
              {selectedSlide.speakerNotes}
            </p>
          </div>

          {/* Products referenced */}
          {selectedSlide.products && selectedSlide.products.length > 0 && (
            <div className="mt-6 bg-white rounded-xl p-6 border border-gcp-gray-200">
              <h3 className="text-sm font-semibold text-gcp-gray-500 uppercase tracking-wider mb-4">
                Products Referenced
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedSlide.products.map((product, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 bg-gcp-gray-50 rounded-lg"
                  >
                    <div className="w-2 h-2 rounded-full bg-gcp-blue-700 mt-2 shrink-0" />
                    <div>
                      <h4 className="font-medium text-gcp-dark">
                        {product.name}
                      </h4>
                      <p className="text-sm text-gcp-gray-700 mt-1">
                        {product.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation between slides */}
          <div className="mt-6 flex justify-between">
            {(() => {
              const idx = presentation.slides.findIndex(
                (s) => s.id === selectedSlide.id
              );
              return (
                <>
                  {idx > 0 ? (
                    <button
                      onClick={() =>
                        setSelectedSlide(presentation.slides[idx - 1])
                      }
                      className="flex items-center gap-2 px-4 py-2 text-gcp-gray-700 hover:text-gcp-blue-700 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      {presentation.slides[idx - 1].title}
                    </button>
                  ) : (
                    <div />
                  )}
                  {idx < presentation.slides.length - 1 ? (
                    <button
                      onClick={() =>
                        setSelectedSlide(presentation.slides[idx + 1])
                      }
                      className="flex items-center gap-2 px-4 py-2 text-gcp-gray-700 hover:text-gcp-blue-700 transition-colors"
                    >
                      {presentation.slides[idx + 1].title}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div />
                  )}
                </>
              );
            })()}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gcp-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gcp-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gcp-gray-700 hover:text-gcp-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <GoogleCloudLogo className="h-7" />
            <div className="h-6 w-px bg-gcp-gray-300" />
            <span className="text-sm font-medium text-gcp-gray-700">
              {presentation.title}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onDownloadPdf}
              disabled={isDownloading}
              className="flex items-center gap-2 px-4 py-2 border border-gcp-gray-300 text-gcp-gray-700 rounded-lg text-sm font-medium hover:bg-gcp-gray-50 transition-colors disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              {isDownloading ? "Generating PDF..." : "Download PDF"}
            </button>
            <button
              onClick={onStartPresentation}
              className="flex items-center gap-2 px-5 py-2 bg-gcp-blue-700 text-white rounded-lg text-sm font-medium hover:bg-gcp-blue-900 transition-colors shadow-md"
            >
              <Play className="w-4 h-4" />
              Start Presentation
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Summary card */}
        <div className="bg-gradient-to-r from-gcp-blue-900 to-gcp-blue-700 rounded-2xl p-8 mb-8 text-white">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold mb-3">{presentation.title}</h1>
            <p className="text-lg opacity-90 mb-4">
              {presentation.slides.length} slides tailored for{" "}
              {presentation.customerContext.customerName} in{" "}
              {presentation.customerContext.geography}
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                {presentation.customerContext.industry.replace("-", " ")}
              </span>
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                {presentation.customerContext.audienceProfile.replace("-", " ")}
              </span>
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                {presentation.customerContext.dealStage.replace("-", " ")}
              </span>
            </div>
          </div>
        </div>

        {/* Sections */}
        {sections.map((section, sectionIdx) => (
          <div key={sectionIdx} className="mb-8">
            <h2 className="text-xl font-bold text-gcp-dark mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-gcp-blue-50 flex items-center justify-center text-gcp-blue-700 text-sm font-bold">
                {sectionIdx + 1}
              </span>
              {section.label}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.slides.map((slide) => {
                const Icon = SECTION_ICONS[slide.type] || FileText;
                return (
                  <button
                    key={slide.id}
                    onClick={() => setSelectedSlide(slide)}
                    className="text-left bg-white rounded-xl border border-gcp-gray-200 p-5 hover:border-gcp-blue-700 hover:shadow-lg transition-all group"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-gcp-blue-50 flex items-center justify-center text-gcp-blue-700 group-hover:bg-gcp-blue-700 group-hover:text-white transition-all">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium text-gcp-gray-500 uppercase tracking-wider">
                        {slide.type.replace("-", " ")}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gcp-dark mb-2 group-hover:text-gcp-blue-700 transition-colors">
                      {slide.title}
                    </h3>
                    {slide.content.headline && (
                      <p className="text-sm text-gcp-gray-500 line-clamp-2">
                        {slide.content.headline}
                      </p>
                    )}
                    <div className="mt-3 flex items-center text-sm text-gcp-blue-700 opacity-0 group-hover:opacity-100 transition-opacity">
                      View slide
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
