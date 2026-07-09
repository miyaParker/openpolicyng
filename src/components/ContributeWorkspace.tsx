'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  UserIcon, 
  EnvelopeIcon, 
  DocumentPlusIcon, 
  ShieldCheckIcon, 
  ArrowUpTrayIcon, 
  SparklesIcon,
  CheckCircleIcon,
  CheckIcon,
  ChatBubbleBottomCenterTextIcon,
  CommandLineIcon,
  GlobeAltIcon,
  CpuChipIcon
} from '@heroicons/react/24/outline';
import gsap from 'gsap';
import { tintForIndex } from '../lib/cardTints';

interface ContributionRequest {
  id: string;
  contributorName: string;
  email: string;
  type: string;
  targetPolicy: string;
  details: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

export default function ContributeWorkspace({ 
  onSubmitSuccess 
}: { 
  onSubmitSuccess?: (req: ContributionRequest) => void 
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contribType, setContribType] = useState('summary');
  const [targetPolicy, setTargetPolicy] = useState('');
  const [details, setDetails] = useState('');
  const [activeTask, setActiveTask] = useState<string | null>(null);
  
  const [submittedRequest, setSubmittedRequest] = useState<ContributionRequest | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Suggested community tasks
  const COMMUNITY_TASKS = [
    {
      id: "t1",
      title: "Draft Plain Summary for NESREA Waste Control Regulation",
      sector: "Environment",
      reward: "Verified Contributor Stamp",
      complexity: "Medium",
      desc: "Simplify 48 pages of sanitation guidelines and ecotaxes into a 3-paragraph plain-language executive summary."
    },
    {
      id: "t2",
      title: "Audit Gazette Reference Code for National Health Policy 2016",
      sector: "Health",
      reward: "Reference Auditor Stamp",
      complexity: "Quick",
      desc: "Confirm that the listed reference code FMH/POL/2016/NHP-03 aligns with the official Federal Ministry of Health gazette index."
    },
    {
      id: "t3",
      title: "Translate NDPA 2023 Principles into Yoruba & Igbo Dialects",
      sector: "Tech / Localization",
      reward: "Localization Lead",
      complexity: "High",
      desc: "Help make digital privacy rights accessible to rural communities by translates core legal tenets into local languages."
    },
    {
      id: "t4",
      title: "Upload Missing Gazette: Nigeria StartUp Act 2022 Full Sections",
      sector: "Tech Corridor",
      reward: "Index Pioneer",
      complexity: "Medium",
      desc: "Locate and extract the text content of Part I-XII of the Nigeria StartUp Act to add to the OpenPolicy digital archive."
    }
  ];

  const handleSelectTask = (task: typeof COMMUNITY_TASKS[0]) => {
    setActiveTask(task.title);
    setTargetPolicy(task.title);
    setContribType(task.id === 't3' ? 'translation' : task.id === 't4' ? 'upload' : 'summary');
    
    // Smooth scroll to form
    document.getElementById('contribute-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !details || !targetPolicy) {
      alert("Kindly fill out all necessary fields to authenticate your submission.");
      return;
    }

    const newRequest: ContributionRequest = {
      id: `CTR-${Math.floor(100000 + Math.random() * 900000)}`,
      contributorName: name,
      email,
      type: contribType,
      targetPolicy,
      details,
      status: 'pending',
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit', month: 'short', year: 'numeric'
      })
    };

    // Save to local storage for administration viewing
    const stored = localStorage.getItem('openpolicy_contributions');
    let contributionsList = stored ? JSON.parse(stored) : [];
    contributionsList.unshift(newRequest);
    localStorage.setItem('openpolicy_contributions', JSON.stringify(contributionsList));

    setSubmittedRequest(newRequest);
    if (onSubmitSuccess) {
      onSubmitSuccess(newRequest);
    }

    // Reset fields
    setName('');
    setEmail('');
    setTargetPolicy('');
    setDetails('');
    setActiveTask(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-12 pb-16">
      
      {/* Editorial Header Section (Inspired by Swiss Modern layout) */}
      <div className="space-y-6 max-w-4xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 text-green-900 font-mono text-[11px] font-bold tracking-wider uppercase">
          <SparklesIcon className="w-4 h-4 animate-spin-slow" />
          <span>OpenPolicy Co-Authoring Workspace</span>
        </div>
        
        <h1 className="font-headline text-4xl sm:text-5xl lg:text-6.5xl text-ink-900 leading-[0.95] tracking-tight uppercase">
          Co-Author the future <br />
          <span className="text-grass-600">of public law.</span>
        </h1>
        
        <p className="font-sans text-lg text-ink-500 max-w-2xl leading-relaxed">
          OpenPolicy NG is an open-access registry built for citizens, by citizens. Help us democratize regulatory transparency by indexing missing statutes, translating laws, and drafting summaries.
        </p>
      </div>

      {/* Grid of outstanding tasks (Bento Style) */}
      <div className="space-y-6">
        <div className="flex items-baseline justify-between border-b border-ink-900/10 pb-3">
          <div>
            <h2 className="font-display font-bold text-xl md:text-2xl text-ink-900 tracking-tight uppercase">
              Outstanding Community Workload
            </h2>
            <p className="text-xs font-mono text-ink-500 mt-0.5">
              Select an ongoing task below to prefill your verified contribution ticket
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" ref={listRef}>
          {COMMUNITY_TASKS.map((task, idx) => (
            <div 
              key={task.id}
              onClick={() => handleSelectTask(task)}
              className={`p-6 rounded-2xl flex flex-col justify-between transition-all cursor-pointer ${
                activeTask === task.title
                  ? 'ring-2 ring-grass-500 bg-grass-100/50'
                  : `${tintForIndex(idx)} hover:shadow-md`
              }`}
            >
              <div className="space-y-4">
                {/* Number index */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-ink-500">
                    TASK 0{idx + 1}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full font-mono text-[9px] font-bold ${
                    task.complexity === 'Quick' ? 'bg-grass-100 text-green-900' :
                    task.complexity === 'Medium' ? 'bg-grass-100/70 text-green-900' :
                    'bg-red-50 text-status-superseded'
                  }`}>
                    {task.complexity}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="block font-mono text-[9px] font-bold text-grass-600 uppercase tracking-widest">
                    {task.sector}
                  </span>
                  <h4 className="font-sans font-extrabold text-sm text-ink-900 leading-tight">
                    {task.title}
                  </h4>
                  <p className="font-sans text-xs text-ink-500 leading-relaxed pt-1 line-clamp-3">
                    {task.desc}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-ink-100 mt-6 flex items-center justify-between text-[10px] font-mono">
                <span className="text-ink-500">REWARD:</span>
                <span className="font-bold text-green-900 bg-grass-100/70 px-2 py-0.5 rounded-full">
                  {task.reward}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contribution Form + Pledge Split Section */}
      <div id="contribute-form-anchor" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-6">
        
        {/* Left Side: Dynamic Contribution Submission Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 space-y-8 shadow-sm">
          
          {submittedRequest ? (
            <div className="space-y-6 text-center py-8">
              <div className="w-16 h-16 rounded-full bg-grass-100 text-grass-600 flex items-center justify-center mx-auto">
                <CheckCircleIcon className="w-10 h-10 text-green-900" />
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-2xl text-ink-900 uppercase">
                  Submission Authenticated
                </h3>
                <p className="font-sans text-sm text-ink-500 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-bold text-ink-900">{submittedRequest.contributorName}</span>! Your draft summary and audit guidelines have been locked into the open-policy verification queue.
                </p>
              </div>

              <div className="bg-ink-100 p-5 rounded-xl inline-block max-w-sm text-left space-y-3 font-mono text-xs">
                <div className="flex justify-between border-b border-ink-100 pb-2">
                  <span className="text-ink-500">REGISTRY TICKET:</span>
                  <span className="font-bold text-green-900">{submittedRequest.id}</span>
                </div>
                <div className="flex justify-between border-b border-ink-100 pb-2">
                  <span className="text-ink-500">CONTRIBUTOR:</span>
                  <span className="font-bold text-ink-900 truncate max-w-[150px]">{submittedRequest.contributorName}</span>
                </div>
                <div className="flex justify-between border-b border-ink-100 pb-2">
                  <span className="text-ink-500">AUDIT TARGET:</span>
                  <span className="font-bold text-ink-900 truncate max-w-[150px]">{submittedRequest.targetPolicy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-500">STATUS:</span>
                  <span className="font-bold text-brass-500 uppercase">{submittedRequest.status} FOR AUDIT</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => setSubmittedRequest(null)}
                  className="bg-green-900 hover:bg-green-700 text-white font-sans font-bold text-xs px-6 py-2.5 rounded-full uppercase tracking-wide transition-colors"
                >
                  Submit Another Contribution
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" ref={formRef}>
              <div className="space-y-2 border-b border-ink-900/10 pb-4">
                <h3 className="font-display font-extrabold text-2xl text-ink-900 uppercase">
                  Submit Contribution Ticket
                </h3>
                <p className="text-xs font-mono text-ink-500 uppercase tracking-wider">
                  Fill out your parameters to request a digital verification stamp
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-ink-500 font-bold">
                    Full Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-ink-500">
                      <UserIcon className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Chinua Adebayo"
                      className="w-full border border-ink-200 bg-white focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl pl-9 pr-3 py-2.5 text-sm outline-none text-ink-900"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-ink-500 font-bold">
                    Email Address *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-ink-500">
                      <EnvelopeIcon className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. chinua@openpolicy.ng"
                      className="w-full border border-ink-200 bg-white focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl pl-9 pr-3 py-2.5 text-sm outline-none text-ink-900"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Contribution Type */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-ink-500 font-bold">
                    Contribution Category *
                  </label>
                  <select
                    value={contribType}
                    onChange={(e) => setContribType(e.target.value)}
                    className="w-full border border-ink-200 bg-white focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2.5 text-sm outline-none text-ink-900"
                  >
                    <option value="summary">Draft Plain-Language Summary</option>
                    <option value="audit">Verify Gazette Reference Key</option>
                    <option value="upload">Index / Upload Missing Sections</option>
                    <option value="translation">Dialect Translation (Yoruba/Igbo/Hausa)</option>
                  </select>
                </div>

                {/* Target Policy */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-ink-500 font-bold">
                    Target Policy / Statute Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={targetPolicy}
                    onChange={(e) => setTargetPolicy(e.target.value)}
                    placeholder="e.g. Nigeria Startup Act 2022"
                    className="w-full border border-ink-200 bg-white focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2.5 text-sm outline-none text-ink-900"
                  />
                </div>
              </div>

              {/* Details & Copy */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-ink-500 font-bold">
                  Draft Content / Audit Findings / Supporting Reference Links *
                </label>
                <textarea
                  required
                  rows={6}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Paste your drafted summary sections, highlight reference errors, or input localized translations..."
                  className="w-full border border-ink-200 bg-white focus:border-grass-500 focus:ring-1 focus:ring-grass-500 rounded-xl px-3 py-2.5 text-sm outline-none text-ink-900 leading-relaxed"
                />
              </div>

              {/* Legal confirmation */}
              <div className="flex items-start gap-3 p-3 bg-ink-100 rounded-xl">
                <input
                  type="checkbox"
                  required
                  id="certify"
                  className="w-4.5 h-4.5 mt-0.5 text-grass-500 border-ink-200 rounded focus:ring-grass-500"
                />
                <label htmlFor="certify" className="text-xs text-ink-500 leading-relaxed">
                  I certify that the provided information matches official Federal Gazette parameters and does not contain unauthorized personal data or misrepresentations of federal law.
                </label>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full bg-green-900 hover:bg-green-700 text-white py-3.5 rounded-full font-sans font-black text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-md shadow-green-900/10"
              >
                <ArrowUpTrayIcon className="w-4 h-4" />
                <span>Submit Authenticated Contribution Ticket</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Side: The Pledge & Guidelines (Editorial Style) */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="bg-canvas-yellow rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="font-display font-extrabold text-xl text-ink-900 uppercase tracking-tight">
              Community Audit & Authoring Standards
            </h3>
            
            <p className="text-xs text-ink-500 leading-relaxed">
              Every submission is peer-reviewed by our decentralized committee of legal experts, academic researchers, and senior engineers to preserve the registry's deterministic credibility.
            </p>

            <div className="space-y-4 pt-4 border-t border-ink-100">
              
              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-grass-100 text-grass-600 flex items-center justify-center flex-shrink-0 font-mono text-xs font-bold mt-0.5">
                  1
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-ink-900">Deterministic Accuracy</h4>
                  <p className="text-[11px] text-ink-500 leading-normal mt-0.5">
                    Never extrapolate or insert speculative clauses. Summaries must strictly trace back to verified official gazette paragraphs.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-grass-100 text-grass-600 flex items-center justify-center flex-shrink-0 font-mono text-xs font-bold mt-0.5">
                  2
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-ink-900">Plain Language Focus</h4>
                  <p className="text-[11px] text-ink-500 leading-normal mt-0.5">
                    Avoid complex legal jargon where simple synonyms suffice. Write in active voice, keeping sentences shorter than 22 words.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-grass-100 text-grass-600 flex items-center justify-center flex-shrink-0 font-mono text-xs font-bold mt-0.5">
                  3
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-ink-900">Double Blind Validation</h4>
                  <p className="text-[11px] text-ink-500 leading-normal mt-0.5">
                    All submitted drafts require 2 independent community approvals before receiving the official green Verification Stamp.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Localization Callout Banner */}
          <div className="bg-gradient-to-br from-green-900 to-green-700 text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full pointer-events-none" />
            
            <span className="inline-block font-mono text-[9px] font-bold text-brass-100 bg-white/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
              Local Dialects Localization
            </span>
            
            <h4 className="font-display font-extrabold text-lg sm:text-xl uppercase tracking-tight leading-snug">
              Making law accessible in native dialects
            </h4>
            
            <p className="text-xs text-green-100 leading-relaxed opacity-90">
              Only 20% of Nigerians comfortably read complex English legal gazettes. Join our localization team to convert digital acts into Yoruba, Hausa, Pidgin, and Igbo.
            </p>

            <div className="pt-2">
              <button 
                onClick={() => {
                  setContribType('translation');
                  setTargetPolicy('Nigeria Data Protection Act 2023 - Dialect adaptation');
                  setDetails('I can assist in translating key chapters into...');
                  document.getElementById('contribute-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white hover:bg-grass-100 text-green-900 font-sans font-bold text-[11px] px-4 py-2.5 rounded-full uppercase tracking-wider transition-colors"
              >
                Join localization team
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}