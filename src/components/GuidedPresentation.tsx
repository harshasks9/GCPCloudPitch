"use client";

import { useState, useEffect, useCallback } from "react";
import { GeneratedPresentation } from "@/lib/types";
import SlideRenderer from "./SlideRenderer";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  StickyNote,
  Grid3x3,
  X,
} from "lucide-react";

interface GuidedPresentationProps {
  presentation: GeneratedPresentation;
  onExit: () => void;
}

export default function GuidedPresentation({
  presentation,
  onExit,
}: GuidedPresentationProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const totalSlides = presentation.slides.length;

  const goNext = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  }, [currentSlide, totalSlides]);

  const goPrev = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
      if (e.key === "Escape") {
        if (showOverview) {
          setShowOverview(false);
        } else if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          onExit();
        }
      }
      if (e.key === "n" || e.key === "N") {
        setShowNotes((prev) => !prev);
      }
      if (e.key === "g" || e.key === "G") {
        setShowOverview((prev) => !prev);
      }
      if (e.key === "f" || e.key === "F") {
        setIsFullscreen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, onExit, showOverview, isFullscreen]);

  const slide = presentation.slides[currentSlide];
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div
      className={`${
        isFullscreen ? "fixed inset-0 z-50" : "h-screen"
      } bg-gcp-dark flex flex-col`}
    >
      {/* Slide overview modal */}
      {showOverview && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-8">
          <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-auto p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gcp-dark">
                Slide Overview
              </h3>
              <button
                onClick={() => setShowOverview(false)}
                className="p-2 hover:bg-gcp-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
              {presentation.slides.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setCurrentSlide(i);
                    setShowOverview(false);
                  }}
                  className={`text-left p-3 rounded-xl border-2 transition-all hover:shadow-lg ${
                    i === currentSlide
                      ? "border-gcp-blue-700 bg-gcp-blue-50"
                      : "border-gcp-gray-200 hover:border-gcp-blue"
                  }`}
                >
                  <div className="text-xs text-gcp-gray-500 mb-1">
                    {i + 1}
                  </div>
                  <div className="text-sm font-medium text-gcp-dark truncate">
                    {s.title}
                  </div>
                  <div className="text-xs text-gcp-gray-500 mt-1 capitalize">
                    {s.type}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Progress bar */}
      <div className="h-1 bg-gcp-gray-900">
        <div
          className="h-full bg-gcp-blue transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Top toolbar */}
      <div className="flex items-center justify-between px-6 py-3 bg-gcp-dark/90 backdrop-blur no-print">
        <div className="flex items-center gap-4">
          <button
            onClick={onExit}
            className="text-sm text-gcp-gray-300 hover:text-white transition-colors flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Exit
          </button>
          <span className="text-sm text-gcp-gray-500">
            {currentSlide + 1} / {totalSlides}
          </span>
        </div>

        <div className="text-sm text-gcp-gray-300 font-medium truncate max-w-md">
          {slide.title}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowOverview(true)}
            className={`p-2 rounded-lg transition-colors ${
              showOverview
                ? "bg-gcp-blue-700 text-white"
                : "text-gcp-gray-400 hover:text-white hover:bg-gcp-gray-700"
            }`}
            title="Slide overview (G)"
          >
            <Grid3x3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowNotes((prev) => !prev)}
            className={`p-2 rounded-lg transition-colors ${
              showNotes
                ? "bg-gcp-blue-700 text-white"
                : "text-gcp-gray-400 hover:text-white hover:bg-gcp-gray-700"
            }`}
            title="Speaker notes (N)"
          >
            <StickyNote className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsFullscreen((prev) => !prev)}
            className="p-2 text-gcp-gray-400 hover:text-white hover:bg-gcp-gray-700 rounded-lg transition-colors"
            title="Fullscreen (F)"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Slide area */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-6xl aspect-[16/9] relative">
            <div className="absolute inset-0 slide-transition">
              <SlideRenderer slide={slide} isActive={true} />
            </div>
          </div>
        </div>

        {/* Speaker notes panel */}
        {showNotes && (
          <div className="w-80 bg-gcp-gray-900 border-l border-gcp-gray-700 p-6 overflow-y-auto no-print">
            <h4 className="text-sm font-semibold text-gcp-gray-400 uppercase tracking-wider mb-4">
              Speaker Notes
            </h4>
            <div className="presenter-notes text-sm leading-relaxed">
              {slide.speakerNotes}
            </div>
            <div className="mt-6 pt-4 border-t border-gcp-gray-700">
              <h5 className="text-xs font-semibold text-gcp-gray-500 uppercase tracking-wider mb-2">
                Keyboard Shortcuts
              </h5>
              <div className="text-xs text-gcp-gray-500 space-y-1">
                <p>
                  <kbd className="px-1 bg-gcp-gray-700 rounded">→</kbd>{" "}
                  <kbd className="px-1 bg-gcp-gray-700 rounded">Space</kbd> Next
                  slide
                </p>
                <p>
                  <kbd className="px-1 bg-gcp-gray-700 rounded">←</kbd> Previous
                  slide
                </p>
                <p>
                  <kbd className="px-1 bg-gcp-gray-700 rounded">N</kbd> Toggle
                  notes
                </p>
                <p>
                  <kbd className="px-1 bg-gcp-gray-700 rounded">G</kbd> Slide
                  overview
                </p>
                <p>
                  <kbd className="px-1 bg-gcp-gray-700 rounded">F</kbd>{" "}
                  Fullscreen
                </p>
                <p>
                  <kbd className="px-1 bg-gcp-gray-700 rounded">Esc</kbd> Exit
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between px-6 py-4 bg-gcp-dark/90 backdrop-blur no-print">
        <button
          onClick={goPrev}
          disabled={currentSlide === 0}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed text-gcp-gray-300 hover:text-white hover:bg-gcp-gray-700 transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        {/* Slide indicators */}
        <div className="flex gap-1.5">
          {presentation.slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentSlide
                  ? "bg-gcp-blue w-6"
                  : i < currentSlide
                  ? "bg-gcp-blue/50"
                  : "bg-gcp-gray-600"
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          disabled={currentSlide === totalSlides - 1}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed text-gcp-gray-300 hover:text-white hover:bg-gcp-gray-700 transition-all"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
