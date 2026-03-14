"use client";

import { useState } from "react";
import {
  CustomerContext,
  Industry,
  AudienceProfile,
  DigitalMaturity,
  DealStage,
  INDUSTRY_LABELS,
  AUDIENCE_LABELS,
  MATURITY_LABELS,
  DEAL_STAGE_LABELS,
  GEOGRAPHY_OPTIONS,
  PAIN_POINT_OPTIONS,
  COMPETITOR_OPTIONS,
} from "@/lib/types";

interface CustomerFormProps {
  onGenerate: (context: CustomerContext) => void;
  isGenerating: boolean;
}

export default function CustomerForm({ onGenerate, isGenerating }: CustomerFormProps) {
  const [formData, setFormData] = useState<CustomerContext>({
    customerName: "",
    geography: "Japan",
    industry: "financial-services",
    audienceProfile: "c-suite",
    meetingContext: "",
    currentCloudProvider: "None / Greenfield",
    digitalMaturity: "developing",
    painPoints: [],
    dealStage: "discovery",
    competitiveDisplacement: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(formData);
  };

  const togglePainPoint = (point: string) => {
    setFormData((prev) => ({
      ...prev,
      painPoints: prev.painPoints.includes(point)
        ? prev.painPoints.filter((p) => p !== point)
        : [...prev.painPoints, point],
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Customer Name */}
      <div>
        <label className="block text-sm font-medium text-gcp-gray-700 mb-2">
          Customer Name *
        </label>
        <input
          type="text"
          required
          value={formData.customerName}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, customerName: e.target.value }))
          }
          placeholder="e.g. Mitsubishi UFJ Financial Group"
          className="w-full px-4 py-3 rounded-lg border border-gcp-gray-300 focus:border-gcp-blue-700 focus:ring-2 focus:ring-gcp-blue-50 outline-none transition-all text-gcp-dark"
        />
      </div>

      {/* Geography & Industry */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gcp-gray-700 mb-2">
            Geography *
          </label>
          <select
            value={formData.geography}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, geography: e.target.value }))
            }
            className="w-full px-4 py-3 rounded-lg border border-gcp-gray-300 focus:border-gcp-blue-700 focus:ring-2 focus:ring-gcp-blue-50 outline-none transition-all text-gcp-dark bg-white"
          >
            {GEOGRAPHY_OPTIONS.map((geo) => (
              <option key={geo} value={geo}>
                {geo}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gcp-gray-700 mb-2">
            Industry *
          </label>
          <select
            value={formData.industry}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                industry: e.target.value as Industry,
              }))
            }
            className="w-full px-4 py-3 rounded-lg border border-gcp-gray-300 focus:border-gcp-blue-700 focus:ring-2 focus:ring-gcp-blue-50 outline-none transition-all text-gcp-dark bg-white"
          >
            {Object.entries(INDUSTRY_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Audience & Deal Stage */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gcp-gray-700 mb-2">
            Audience Profile *
          </label>
          <select
            value={formData.audienceProfile}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                audienceProfile: e.target.value as AudienceProfile,
              }))
            }
            className="w-full px-4 py-3 rounded-lg border border-gcp-gray-300 focus:border-gcp-blue-700 focus:ring-2 focus:ring-gcp-blue-50 outline-none transition-all text-gcp-dark bg-white"
          >
            {Object.entries(AUDIENCE_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gcp-gray-700 mb-2">
            Deal Stage *
          </label>
          <select
            value={formData.dealStage}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                dealStage: e.target.value as DealStage,
              }))
            }
            className="w-full px-4 py-3 rounded-lg border border-gcp-gray-300 focus:border-gcp-blue-700 focus:ring-2 focus:ring-gcp-blue-50 outline-none transition-all text-gcp-dark bg-white"
          >
            {Object.entries(DEAL_STAGE_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Digital Maturity & Current Provider */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gcp-gray-700 mb-2">
            Digital Maturity *
          </label>
          <select
            value={formData.digitalMaturity}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                digitalMaturity: e.target.value as DigitalMaturity,
              }))
            }
            className="w-full px-4 py-3 rounded-lg border border-gcp-gray-300 focus:border-gcp-blue-700 focus:ring-2 focus:ring-gcp-blue-50 outline-none transition-all text-gcp-dark bg-white"
          >
            {Object.entries(MATURITY_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gcp-gray-700 mb-2">
            Current Cloud Provider
          </label>
          <select
            value={formData.currentCloudProvider}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                currentCloudProvider: e.target.value,
              }))
            }
            className="w-full px-4 py-3 rounded-lg border border-gcp-gray-300 focus:border-gcp-blue-700 focus:ring-2 focus:ring-gcp-blue-50 outline-none transition-all text-gcp-dark bg-white"
          >
            {COMPETITOR_OPTIONS.map((comp) => (
              <option key={comp} value={comp}>
                {comp}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Pain Points */}
      <div>
        <label className="block text-sm font-medium text-gcp-gray-700 mb-3">
          Key Pain Points & Priorities
        </label>
        <div className="flex flex-wrap gap-2">
          {PAIN_POINT_OPTIONS.map((point) => (
            <button
              key={point}
              type="button"
              onClick={() => togglePainPoint(point)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                formData.painPoints.includes(point)
                  ? "bg-gcp-blue-700 text-white shadow-md"
                  : "bg-gcp-gray-100 text-gcp-gray-700 hover:bg-gcp-gray-300"
              }`}
            >
              {point}
            </button>
          ))}
        </div>
      </div>

      {/* Meeting Context */}
      <div>
        <label className="block text-sm font-medium text-gcp-gray-700 mb-2">
          Meeting Context
        </label>
        <textarea
          value={formData.meetingContext}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              meetingContext: e.target.value,
            }))
          }
          placeholder="e.g. Follow-up from Google Cloud Next keynote. CTO interested in Gemini for internal knowledge management. Budget cycle ends March 2026."
          rows={3}
          className="w-full px-4 py-3 rounded-lg border border-gcp-gray-300 focus:border-gcp-blue-700 focus:ring-2 focus:ring-gcp-blue-50 outline-none transition-all text-gcp-dark resize-none"
        />
      </div>

      {/* Competitive Notes */}
      <div>
        <label className="block text-sm font-medium text-gcp-gray-700 mb-2">
          Competitive Notes
        </label>
        <textarea
          value={formData.competitiveDisplacement}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              competitiveDisplacement: e.target.value,
            }))
          }
          placeholder="e.g. Currently running Redshift + SageMaker but frustrated with complexity. Evaluating Azure Fabric. Decision by Q2."
          rows={2}
          className="w-full px-4 py-3 rounded-lg border border-gcp-gray-300 focus:border-gcp-blue-700 focus:ring-2 focus:ring-gcp-blue-50 outline-none transition-all text-gcp-dark resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isGenerating || !formData.customerName}
        className="w-full py-4 px-6 bg-gcp-blue-700 text-white rounded-lg font-medium text-lg hover:bg-gcp-blue-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-3">
            <svg
              className="animate-spin h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Generating Presentation...
          </span>
        ) : (
          "Generate Presentation"
        )}
      </button>
    </form>
  );
}
