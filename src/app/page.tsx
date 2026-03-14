"use client";

import { useState } from "react";
import { CustomerContext, GeneratedPresentation } from "@/lib/types";
import { generatePresentation } from "@/lib/generate-presentation";
import { generatePdf } from "@/lib/generate-pdf";
import CustomerForm from "@/components/CustomerForm";
import GuidedPresentation from "@/components/GuidedPresentation";
import InteractiveBrowser from "@/components/InteractiveBrowser";
import GoogleCloudLogo from "@/components/GoogleCloudLogo";

type ViewMode = "form" | "interactive" | "presentation";

export default function Home() {
  const [viewMode, setViewMode] = useState<ViewMode>("form");
  const [presentation, setPresentation] =
    useState<GeneratedPresentation | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleGenerate = async (context: CustomerContext) => {
    setIsGenerating(true);
    // Simulate brief processing delay for UX
    await new Promise((resolve) => setTimeout(resolve, 800));
    const result = generatePresentation(context);
    setPresentation(result);
    setIsGenerating(false);
    setViewMode("interactive");
  };

  const handleDownloadPdf = async () => {
    if (!presentation) return;
    setIsDownloading(true);
    try {
      const blob = await generatePdf(presentation);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${presentation.customerContext.customerName.replace(/\s+/g, "_")}_Google_Cloud_Presentation.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF generation failed:", err);
    }
    setIsDownloading(false);
  };

  // Guided presentation mode (full screen)
  if (viewMode === "presentation" && presentation) {
    return (
      <GuidedPresentation
        presentation={presentation}
        onExit={() => setViewMode("interactive")}
      />
    );
  }

  // Interactive browser mode
  if (viewMode === "interactive" && presentation) {
    return (
      <InteractiveBrowser
        presentation={presentation}
        onStartPresentation={() => setViewMode("presentation")}
        onBack={() => setViewMode("form")}
        onDownloadPdf={handleDownloadPdf}
        isDownloading={isDownloading}
      />
    );
  }

  // Form mode (default)
  return (
    <div className="min-h-screen bg-gcp-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gcp-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
          <GoogleCloudLogo className="h-8" />
          <div className="h-6 w-px bg-gcp-gray-300" />
          <span className="text-sm font-medium text-gcp-gray-700">
            AI & Data Portfolio Presentation
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10">
        {/* Hero */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gcp-dark mb-3">
            Create Your Customer Presentation
          </h1>
          <p className="text-lg text-gcp-gray-700 max-w-2xl">
            Generate a tailored Google Cloud AI & Data presentation for your
            customer meeting. Fill in the context below and we&apos;ll create a
            dynamic, executive-ready narrative.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gcp-gray-200 p-8">
          <CustomerForm onGenerate={handleGenerate} isGenerating={isGenerating} />
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-white rounded-xl p-5 border border-gcp-gray-200">
            <div className="w-10 h-10 rounded-lg bg-gcp-blue-50 flex items-center justify-center text-gcp-blue-700 mb-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <h3 className="font-semibold text-gcp-dark mb-1">
              Industry-Tailored
            </h3>
            <p className="text-sm text-gcp-gray-700">
              Content automatically adapts to your customer&apos;s industry, with
              relevant case studies and product positioning.
            </p>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gcp-gray-200">
            <div className="w-10 h-10 rounded-lg bg-gcp-green/10 flex items-center justify-center text-gcp-green mb-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8" />
                <path d="M12 17v4" />
              </svg>
            </div>
            <h3 className="font-semibold text-gcp-dark mb-1">
              Two Presentation Modes
            </h3>
            <p className="text-sm text-gcp-gray-700">
              Browse interactively or present in full-screen guided mode with
              speaker notes and keyboard navigation.
            </p>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gcp-gray-200">
            <div className="w-10 h-10 rounded-lg bg-gcp-yellow/10 flex items-center justify-center text-gcp-yellow mb-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <h3 className="font-semibold text-gcp-dark mb-1">
              PDF Export
            </h3>
            <p className="text-sm text-gcp-gray-700">
              Download a professionally formatted PDF to share before or after
              your meeting.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
