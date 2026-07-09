'use client';

import React, { useState, useEffect } from 'react';
import { Policy, PolicySection } from '../types';
import { X, Plus, Trash2, CheckCircle, AlertCircle } from 'lucide-react';

interface PolicyFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (policy: Policy) => void;
  onDelete?: (id: string) => void;
  editingPolicy?: Policy | null;
}

const DEFAULT_SECTORS = [
  "Tech", "Economy", "Health", "Education", "Environment", "Social Development"
];

export default function PolicyFormModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  editingPolicy
}: PolicyFormModalProps) {
  const [title, setTitle] = useState('');
  const [sector, setSector] = useState('Tech');
  const [subsector, setSubsector] = useState('');
  const [agency, setAgency] = useState('');
  const [agencyFullName, setAgencyFullName] = useState('');
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [issuedDate, setIssuedDate] = useState('');
  const [status, setStatus] = useState<'active' | 'superseded' | 'archived'>('active');
  const [summary, setSummary] = useState('');
  const [referenceCode, setReferenceCode] = useState('');
  const [sections, setSections] = useState<PolicySection[]>([
    { title: 'Section 1 — Key Guidelines', paragraphs: [''] }
  ]);
  const [error, setError] = useState('');

  // Prefill when editing
  useEffect(() => {
    if (editingPolicy) {
      setTitle(editingPolicy.title);
      setSector(editingPolicy.sector);
      setSubsector(editingPolicy.subsector);
      setAgency(editingPolicy.agency);
      setAgencyFullName(editingPolicy.agencyFullName);
      setYear(editingPolicy.year);
      setIssuedDate(editingPolicy.issuedDate);
      setStatus(editingPolicy.status);
      setSummary(editingPolicy.summary);
      setReferenceCode(editingPolicy.referenceCode);
      setSections(editingPolicy.sections.length > 0 ? editingPolicy.sections : [
        { title: 'Section 1 — Key Guidelines', paragraphs: [''] }
      ]);
    } else {
      // Clear fields
      setTitle('');
      setSector('Tech');
      setSubsector('');
      setAgency('');
      setAgencyFullName('');
      setYear(new Date().getFullYear());
      setIssuedDate('');
      setStatus('active');
      setSummary('');
      setReferenceCode('');
      setSections([{ title: 'Section 1 — Key Guidelines', paragraphs: [''] }]);
    }
    setError('');
  }, [editingPolicy, isOpen]);

  if (!isOpen) return null;

  const handleAddSection = () => {
    setSections([...sections, { title: `Section ${sections.length + 1} — Title`, paragraphs: [''] }]);
  };

  const handleRemoveSection = (idx: number) => {
    setSections(sections.filter((_, i) => i !== idx));
  };

  const handleSectionTitleChange = (idx: number, val: string) => {
    const next = [...sections];
    next[idx].title = val;
    setSections(next);
  };

  const handleParagraphChange = (sectionIdx: number, pIdx: number, val: string) => {
    const next = [...sections];
    next[sectionIdx].paragraphs[pIdx] = val;
    setSections(next);
  };

  const handleAddParagraph = (sectionIdx: number) => {
    const next = [...sections];
    next[sectionIdx].paragraphs.push('');
    setSections(next);
  };

  const handleRemoveParagraph = (sectionIdx: number, pIdx: number) => {
    const next = [...sections];
    next[sectionIdx].paragraphs = next[sectionIdx].paragraphs.filter((_, i) => i !== pIdx);
    setSections(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !subsector || !agency || !agencyFullName || !issuedDate || !summary || !referenceCode) {
      setError('Please fill out all required fields.');
      return;
    }

    // Prepare policy ID
    const generatedId = editingPolicy?.id || title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const finalPolicy: Policy = {
      id: generatedId,
      title,
      sector,
      subsector,
      agency: agency.toUpperCase(),
      agencyFullName,
      year: Number(year),
      issuedDate,
      status,
      summary,
      referenceCode,
      sections: sections.filter(s => s.title && s.paragraphs.some(p => p.trim() !== '')),
      downloadCount: editingPolicy?.downloadCount ?? 0,
      verifiedDate: editingPolicy?.verifiedDate ?? new Date().toLocaleDateString('en-GB', {
        day: '2-digit', month: 'short', year: 'numeric'
      })
    };

    onSave(finalPolicy);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/55 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-green-900 px-6 py-4 text-white flex items-center justify-between">
          <h3 className="font-display font-bold text-lg">
            {editingPolicy ? 'Modify Government Policy' : 'Index New Verified Policy'}
          </h3>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-green-700 rounded-full text-green-100 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body - Scrollable */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-status-superseded text-sm p-4 rounded-xl flex items-start gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Core Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Title */}
            <div className="md:col-span-2 space-y-1">
              <label className="block text-xs font-mono uppercase tracking-wider text-ink-500 font-bold">
                Policy Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Nigeria Data Protection Act (NDPA), 2023"
                className="w-full border border-ink-200 focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2 text-sm outline-none text-ink-900"
                required
              />
            </div>

            {/* Sector */}
            <div className="space-y-1">
              <label className="block text-xs font-mono uppercase tracking-wider text-ink-500 font-bold">
                Sector *
              </label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full border border-ink-200 focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2 text-sm outline-none bg-white text-ink-900"
              >
                {DEFAULT_SECTORS.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Subsector */}
            <div className="space-y-1">
              <label className="block text-xs font-mono uppercase tracking-wider text-ink-500 font-bold">
                Subsector *
              </label>
              <input
                type="text"
                value={subsector}
                onChange={(e) => setSubsector(e.target.value)}
                placeholder="e.g. Data Privacy & Cybersecurity"
                className="w-full border border-ink-200 focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2 text-sm outline-none text-ink-900"
                required
              />
            </div>

            {/* Agency acronym */}
            <div className="space-y-1">
              <label className="block text-xs font-mono uppercase tracking-wider text-ink-500 font-bold">
                Agency Acronym *
              </label>
              <input
                type="text"
                value={agency}
                onChange={(e) => setAgency(e.target.value)}
                placeholder="e.g. NDPC"
                className="w-full border border-ink-200 focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2 text-sm outline-none text-ink-900"
                required
              />
            </div>

            {/* Agency Full Name */}
            <div className="space-y-1">
              <label className="block text-xs font-mono uppercase tracking-wider text-ink-500 font-bold">
                Agency Full Name *
              </label>
              <input
                type="text"
                value={agencyFullName}
                onChange={(e) => setAgencyFullName(e.target.value)}
                placeholder="e.g. Nigeria Data Protection Commission"
                className="w-full border border-ink-200 focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2 text-sm outline-none text-ink-900"
                required
              />
            </div>

            {/* Ref Code */}
            <div className="space-y-1">
              <label className="block text-xs font-mono uppercase tracking-wider text-ink-500 font-bold">
                Gazette Reference / Code *
              </label>
              <input
                type="text"
                value={referenceCode}
                onChange={(e) => setReferenceCode(e.target.value)}
                placeholder="e.g. FGN/ACT/2023/NDPA-08"
                className="w-full border border-ink-200 focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2 text-sm outline-none text-ink-900 font-mono"
                required
              />
            </div>

            {/* Issued Date */}
            <div className="space-y-1">
              <label className="block text-xs font-mono uppercase tracking-wider text-ink-500 font-bold">
                Issued Date *
              </label>
              <input
                type="text"
                value={issuedDate}
                onChange={(e) => setIssuedDate(e.target.value)}
                placeholder="e.g. 12 Jun 2023"
                className="w-full border border-ink-200 focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2 text-sm outline-none text-ink-900"
                required
              />
            </div>

            {/* Year */}
            <div className="space-y-1">
              <label className="block text-xs font-mono uppercase tracking-wider text-ink-500 font-bold">
                Year Issued *
              </label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="w-full border border-ink-200 focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2 text-sm outline-none text-ink-900"
                required
              />
            </div>

            {/* Status */}
            <div className="space-y-1">
              <label className="block text-xs font-mono uppercase tracking-wider text-ink-500 font-bold">
                Status *
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full border border-ink-200 focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2 text-sm outline-none bg-white text-ink-900"
              >
                <option value="active">Active</option>
                <option value="superseded">Superseded</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          {/* Plain language summary */}
          <div className="space-y-1">
            <label className="block text-xs font-mono uppercase tracking-wider text-ink-500 font-bold">
              Plain-Language Executive Summary (2-3 sentences) *
            </label>
            <textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Provide a simplified summary for public readability..."
              rows={3}
              className="w-full border border-ink-200 focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2 text-sm outline-none text-ink-900 leading-relaxed"
              required
            />
          </div>

          {/* Document Content Sections */}
          <div className="space-y-4 pt-4 border-t border-ink-900/10">
            <div className="flex items-center justify-between">
              <h4 className="font-display font-bold text-ink-900 text-sm">
                Gazette Document Structure
              </h4>
              <button
                type="button"
                onClick={handleAddSection}
                className="flex items-center gap-1 text-xs font-sans font-bold text-grass-600 hover:text-green-900"
              >
                <Plus className="w-4 h-4" />
                <span>ADD SECTION</span>
              </button>
            </div>

            <div className="space-y-4">
              {sections.map((section, sIdx) => (
                <div key={sIdx} className="border border-ink-200 p-4 rounded-xl bg-ink-100/50 space-y-3 relative">
                  {/* Remove Section button */}
                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSection(sIdx)}
                      className="absolute top-4 right-4 text-ink-500 hover:text-status-superseded transition-colors"
                      title="Remove section"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  {/* Section Title */}
                  <div className="space-y-1 max-w-[85%]">
                    <label className="block text-[10px] font-mono text-ink-500 font-bold uppercase">
                      Section Heading
                    </label>
                    <input
                      type="text"
                      value={section.title}
                      onChange={(e) => handleSectionTitleChange(sIdx, e.target.value)}
                      placeholder="e.g. Part I — Preliminary Provisions"
                      className="w-full border border-ink-200 bg-white rounded-lg px-2.5 py-1.5 text-xs outline-none font-bold text-ink-900"
                    />
                  </div>

                  {/* Paragraphs in Section */}
                  <div className="space-y-2.5 pt-1">
                    <label className="block text-[10px] font-mono text-ink-500 font-bold uppercase">
                      Paragraphs
                    </label>
                    {section.paragraphs.map((p, pIdx) => (
                      <div key={pIdx} className="flex gap-2 items-start">
                        <textarea
                          value={p}
                          onChange={(e) => handleParagraphChange(sIdx, pIdx, e.target.value)}
                          placeholder="Type paragraph text here..."
                          rows={2}
                          className="flex-1 border border-ink-200 bg-white rounded-lg px-2.5 py-1.5 text-xs outline-none text-ink-900"
                        />
                        {section.paragraphs.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveParagraph(sIdx, pIdx)}
                            className="p-1.5 text-ink-500 hover:text-status-superseded"
                            title="Remove paragraph"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => handleAddParagraph(sIdx)}
                      className="text-[10px] font-mono font-bold text-grass-600 hover:text-green-900 flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      <span>ADD PARAGRAPH</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </form>

        {/* Footer actions */}
        <div className="bg-ink-100 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            {editingPolicy && onDelete && (
              <button
                type="button"
                onClick={() => {
                  if (confirm(`Are you absolutely sure you want to delete ${policyNameForConfirm}?`)) {
                    onDelete(editingPolicy.id);
                    onClose();
                  }
                }}
                className="w-full sm:w-auto flex items-center justify-center gap-1 text-xs font-mono font-bold text-status-superseded hover:underline"
              >
                <Trash2 className="w-4 h-4" />
                <span>DELETE ENTIRE RECORD</span>
              </button>
            )}
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2 border border-ink-200 hover:border-ink-500 text-ink-500 hover:text-ink-900 rounded-full font-sans text-xs font-bold uppercase transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 sm:flex-none px-5 py-2 bg-green-900 hover:bg-green-700 text-white rounded-full font-sans text-xs font-bold uppercase tracking-wide transition-colors"
            >
              Save Policy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper to safely get policy title for confirm prompt
const policyNameForConfirm = "this policy";