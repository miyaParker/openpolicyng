'use client';

import React, { useState } from 'react';
import { Policy } from '../types';
import { Download, Printer, ZoomIn, ZoomOut, FileText, CheckCircle2, Info } from 'lucide-react';

interface PdfViewerProps {
  policy: Policy;
  onDownload: () => void;
}

export default function PdfViewer({ policy, onDownload }: PdfViewerProps) {
  const [zoom, setZoom] = useState<number>(100);
  const [activeTab, setActiveTab] = useState<'document' | 'metadata'>('document');

  const handlePrint = () => {
    window.print();
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 10, 150));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 10, 80));
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      {/* Top Bar Controls */}
      <div className="bg-green-900 px-4 md:px-5 py-3 text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-brass-500" />
          <span className="font-mono text-xs text-green-100 font-semibold tracking-wider">
            {policy.referenceCode}
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleZoomOut}
            className="p-1.5 hover:bg-green-700 rounded text-green-100 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs text-green-100 px-1 select-none">
            {zoom}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-1.5 hover:bg-green-700 rounded text-green-100 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <span className="h-4 w-px bg-green-700 mx-1" />
          <button
            onClick={handlePrint}
            className="p-1.5 hover:bg-green-700 rounded text-green-100 transition-colors"
            title="Print Gazette Document"
          >
            <Printer className="w-4 h-4" />
          </button>
          <button
            onClick={onDownload}
            className="flex items-center gap-1.5 bg-brass-500 hover:bg-brass-500/90 text-white font-sans font-bold text-xs px-3 py-1.5 rounded-full transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">DOWNLOAD PDF</span>
          </button>
        </div>
      </div>

      {/* Main Reader Wrapper */}
      <div className="bg-ink-100 p-3 sm:p-6 md:p-8 flex justify-center min-h-[500px]">
        {/* Paper Container */}
        <div 
          className="bg-white border border-ink-200/80 shadow-[0_8px_30px_rgba(21,36,32,0.04)] w-full max-w-3xl rounded-sm transition-all duration-200 p-6 sm:p-12 md:p-16 relative"
          style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
        >
          {/* Official Flag Accent Stripe on top of paper */}
          <div className="absolute top-0 left-0 right-0 h-1.5 flex">
            <div className="w-1/3 h-full bg-[#008751]" />
            <div className="w-1/3 h-full bg-white" />
            <div className="w-1/3 h-full bg-[#008751]" />
          </div>

          {/* Letterhead Header */}
          <div className="border-b-[3px] border-double border-ink-900 pb-6 text-center">
            {/* Coat of arms placeholder */}
            <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center border border-dashed border-ink-900 rounded-full font-mono text-xs text-ink-900 bg-ink-100/30 p-1">
              <span className="text-center scale-[0.75] font-extrabold leading-tight">FEDERAL REPUBLIC OF NIGERIA</span>
            </div>
            
            <h1 className="font-display font-bold text-xl md:text-2xl text-ink-900 tracking-tight uppercase">
              Official Gazette Extraordinary
            </h1>
            <p className="font-mono text-[10px] text-ink-500 uppercase mt-1 tracking-wider">
              Published by Authority of the Federal Government of Nigeria
            </p>
            
            <div className="flex justify-between font-mono text-[10px] text-ink-500 border-t border-ink-200 mt-4 pt-2 px-2">
              <span>Ref: {policy.referenceCode}</span>
              <span className="font-bold text-ink-900">{policy.issuedDate.toUpperCase()}</span>
              <span>Lagos, Nigeria</span>
            </div>
          </div>

          {/* Document Content */}
          <div className="mt-8 space-y-6 md:space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="font-display font-extrabold text-lg md:text-xl text-ink-900 leading-tight">
                {policy.title}
              </h2>
              <div className="inline-flex items-center gap-1 bg-grass-100 text-grass-600 font-mono text-[10px] font-bold px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" />
                <span>OFFICIAL STATUTORY DOCUMENT</span>
              </div>
            </div>

            {/* Plain language summary callout */}
            <div className="bg-canvas-peach/50 border border-brass-500/20 p-4 rounded-xl text-sm text-ink-900 leading-relaxed font-sans">
              <div className="flex items-center gap-2 font-display font-bold text-brass-500 text-xs uppercase tracking-wider mb-1.5">
                <Info className="w-4 h-4" />
                <span>Executive Summary (Plain Language)</span>
              </div>
              <p className="text-ink-900 font-medium">
                {policy.summary}
              </p>
            </div>

            {/* Statutory content */}
            <div className="space-y-8 font-sans text-sm md:text-base leading-relaxed text-ink-900">
              {policy.sections.map((section, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="font-display font-extrabold text-base text-ink-900 border-b border-ink-200 pb-1.5 pt-2 uppercase">
                    {section.title}
                  </h3>
                  <div className="space-y-3">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-justify indent-6">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Official Signature Footnote */}
          <div className="mt-16 pt-8 border-t border-ink-200 flex flex-col sm:flex-row items-center justify-between text-xs text-ink-500 font-mono gap-4">
            <div className="text-center sm:text-left">
              <p className="font-bold text-ink-900">VERIFIED BY COMMISSION SECRETARY</p>
              <p className="text-[10px] mt-0.5">Registry Date: {policy.verifiedDate}</p>
            </div>
            <div className="text-center sm:text-right">
              <p className="font-bold text-ink-900">OFFICIAL REPRODUCTION</p>
              <p className="text-[10px] mt-0.5">Page 1 of 1 · OpenPolicy NG</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile-Friendly Prompt */}
      <div className="bg-ink-100 p-4 border-t border-ink-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-500 sm:hidden">
        <span className="font-mono text-center sm:text-left">
          Handling inline PDFs can be unpredictable on mobile.
        </span>
        <button
          onClick={onDownload}
          className="w-full bg-brass-500 hover:bg-brass-500/95 text-white py-2.5 px-4 font-sans font-bold uppercase rounded-full flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>Download Gazette PDF</span>
        </button>
      </div>
    </div>
  );
}