'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  DocumentTextIcon,
  ArrowRightIcon,
  MagnifyingGlassPlusIcon,
  MagnifyingGlassMinusIcon,
  ArrowsPointingOutIcon,
} from '@heroicons/react/24/outline';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import nigeriaMapData from '@svg-maps/nigeria';
import { tintForIndex } from '../lib/cardTints';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface SvgMapLocation {
  id: string;
  name: string;
  path: string;
}

interface SvgMapData {
  label: string;
  viewBox: string;
  locations: SvgMapLocation[];
}

const nigeriaMap = nigeriaMapData as unknown as SvgMapData;

interface StatePolicyData {
  id: string;
  name: string;
  capital: string;
  zone: string;
  policiesCount: number;
  featuredPolicy: string;
  agency: string;
  description: string;
  complianceRate: string;
  recentUpdate: string;
  policiesList: { title: string; type: string; year: number; ref: string }[];
}

const STATE_DATA: StatePolicyData[] = [
  {
    id: "lagos",
    name: "Lagos State",
    capital: "Ikeja",
    zone: "South West",
    policiesCount: 8,
    featuredPolicy: "Lagos Smart City & Personal Data Privacy Regulation",
    agency: "LASG / LSETF",
    description: "Lagos State pioneers digital services regulation, promoting cybersecurity guidelines for tech startups and standardizing data governance for millions of urban residents.",
    complianceRate: "92%",
    recentUpdate: "Lagos StartUp Act adaptation completed in March 2026.",
    policiesList: [
      { title: "Lagos State Smart City Initiative Framework", type: "Regulation", year: 2025, ref: "LASG/REG/2025/SC-09" },
      { title: "LSDPR (Lagos Data Protection Regulation)", type: "Statute", year: 2024, ref: "LASG/ACT/2024/DPR-02" },
      { title: "E-Commerce Startups Security Mandate", type: "Directive", year: 2026, ref: "LSETF/DIR/2026/SEC-04" }
    ]
  },
  {
    id: "fct",
    name: "Abuja (FCT)",
    capital: "Garki",
    zone: "North Central",
    policiesCount: 12,
    featuredPolicy: "Federal Capital Territory Smart Land Administration Act",
    agency: "FCTA / AGIS",
    description: "As the administrative seat of power, the FCT coordinates federal policy alignment, pioneering transparent land registration systems and digital governance standards.",
    complianceRate: "95%",
    recentUpdate: "AGIS land registration database automated with cryptographic timestamps.",
    policiesList: [
      { title: "FCT Smart Land Administration Act", type: "Act", year: 2024, ref: "FCTA/ACT/2024/LAA-11" },
      { title: "Municipal Waste Control & Green Zone Mandate", type: "Regulation", year: 2025, ref: "FCTA/REG/2025/ENV-01" },
      { title: "Federal Civil Service Digital Integration Program", type: "Policy", year: 2026, ref: "FGN/POL/2026/FED-08" }
    ]
  },
  {
    id: "kano",
    name: "Kano State",
    capital: "Kano",
    zone: "North West",
    policiesCount: 6,
    featuredPolicy: "Kano Agri-Tech Support and Seed Quality Act",
    agency: "KASG / KADP",
    description: "Northern commerce giant, Kano, actively legislates for digitized farming cooperatives, seed quality guarantees, and rural medical center grants.",
    complianceRate: "84%",
    recentUpdate: "KADP mobile farming registry launched with over 400,000 farmers.",
    policiesList: [
      { title: "Kano Agricultural Extension Service Directive", type: "Policy", year: 2024, ref: "KASG/POL/2024/AGR-03" },
      { title: "Northern Trade Corridor Digital Invoicing Act", type: "Regulation", year: 2025, ref: "KASG/ACT/2025/TRD-12" },
      { title: "Kano Maternal Health Care Subvention Policy", type: "Directive", year: 2023, ref: "KASG/DIR/2023/HLT-02" }
    ]
  },
  {
    id: "rivers",
    name: "Rivers State",
    capital: "Port Harcourt",
    zone: "South South",
    policiesCount: 7,
    featuredPolicy: "Rivers State Eco-Sanitation & Gas Flare Advisory",
    agency: "RSG / PHCCIMA",
    description: "A hub of industrial petroleum operations, Rivers focuses regulatory energy on carbon tracking, eco-remediation guidelines, and host community investment trusts.",
    complianceRate: "88%",
    recentUpdate: "Mandated host community trust registrations synchronized with federal laws.",
    policiesList: [
      { title: "Rivers State Eco-Sanitation & Carbon Auditing", type: "Statute", year: 2025, ref: "RSG/REG/2025/ENV-04" },
      { title: "Port Harcourt Industrial Port Safety Protocol", type: "Directive", year: 2024, ref: "RSG/DIR/2024/SAF-01" },
      { title: "RSG Host Community Trust Integration Rules", type: "Policy", year: 2026, ref: "RSG/POL/2026/HCT-02" }
    ]
  },
  {
    id: "enugu",
    name: "Enugu State",
    capital: "Enugu",
    zone: "South East",
    policiesCount: 5,
    featuredPolicy: "Enugu SME Tech Grants & Basic Education Charter",
    agency: "ENSG / SME-Agency",
    description: "Enugu State drives regional innovation with focused policies on technology-driven vocational education, SME funding access, and agricultural value chain support.",
    complianceRate: "89%",
    recentUpdate: "Enugu Digital SME hubs inaugurated in 3 zones as of January 2026.",
    policiesList: [
      { title: "Enugu Basic Education Digital Charter", type: "Charter", year: 2025, ref: "ENSG/CHA/2025/EDU-10" },
      { title: "Enugu SME Technology Transition Act", type: "Act", year: 2024, ref: "ENSG/ACT/2024/SME-03" },
      { title: "Enugu Agrarian Cooperative Funding Directive", type: "Directive", year: 2026, ref: "ENSG/DIR/2026/AGR-07" }
    ]
  },
  {
    id: "oyo",
    name: "Oyo State",
    capital: "Ibadan",
    zone: "South West",
    policiesCount: 6,
    featuredPolicy: "Oyo Agribusiness Innovation Corridor Policy",
    agency: "OYSG / OYSADA",
    description: "Pioneering state-level agricultural industrialization. Oyo works closely with research institutes to legislate for modern mechanical farming and seed technology.",
    complianceRate: "90%",
    recentUpdate: "OYSADA mechanical farm leasing regulations validated.",
    policiesList: [
      { title: "Oyo Agribusiness Value Chain Act", type: "Act", year: 2024, ref: "OYSG/ACT/2024/AGR-08" },
      { title: "Ibadan Urban Planning & Greenbelt Initiative", type: "Regulation", year: 2025, ref: "OYSG/REG/2025/URB-03" }
    ]
  },
  {
    id: "borno",
    name: "Borno State",
    capital: "Maiduguri",
    zone: "North East",
    policiesCount: 4,
    featuredPolicy: "Borno Reconstruction & Green Agriculture Charter",
    agency: "BOSG / SEMA",
    description: "Emphasizes community resilience, agricultural reconstruction in safe corridors, and integration of humanitarian registry frameworks.",
    complianceRate: "80%",
    recentUpdate: "Borno Green Agriculture seed hubs launched with local partners.",
    policiesList: [
      { title: "Borno Resettlement & Agriculture Support Initiative", type: "Policy", year: 2025, ref: "BOSG/POL/2025/RES-01" },
      { title: "Borno Solar Irrigation and Power Subvention Program", type: "Directive", year: 2026, ref: "BOSG/DIR/2026/SOL-04" }
    ]
  }
];

const STATE_DATA_BY_ID = new Map(STATE_DATA.map((s) => [s.id, s]));

const POLICY_DETAILS: Record<string, string> = {
  "Lagos State Smart City Initiative Framework": "Establishes municipal IoT standards, public-private connectivity frameworks, and sensor-grid privacy guardrails for metropolitan Lagos.",
  "LSDPR (Lagos Data Protection Regulation)": "Imposes strict client-data processing audits on financial institutions and SaaS operators registered within Lagos state territory.",
  "E-Commerce Startups Security Mandate": "Secures peer-to-peer payment gateways with cryptographic validation guidelines under the Lagos State Employment Trust Fund directives.",
  "FCT Smart Land Administration Act": "Automates spatial mapping, electronic land deeds, and property transfer tax tracking using encrypted decentralized ledgers.",
  "Municipal Waste Control & Green Zone Mandate": "Defines biological waste sorting boundaries, industrial landfill taxes, and subnational greenbelt preservation rules for Abuja municipal council.",
  "Federal Civil Service Digital Integration Program": "Provides structural retraining mandates and digital infrastructure checklists for 42 federal ministries, departments, and agencies.",
  "Kano Agricultural Extension Service Directive": "Provides subventions and mobile SMS-based price index tracking for smallholder cooperatives across Kano's agricultural hubs.",
  "Northern Trade Corridor Digital Invoicing Act": "Standardizes electronic tax clearance certificates and cross-border commercial waybills for heavy transit vehicles.",
  "Kano Maternal Health Care Subvention Policy": "Allocates state grants and safety compliance registers to primary health centers targeting rural infant medicine distribution.",
  "Rivers State Eco-Sanitation & Carbon Auditing": "Applies rigorous biological safety standards and carbon footprint audit logs for offshore and onshore petroleum servicing organizations.",
  "Port Harcourt Industrial Port Safety Protocol": "Outlines terminal safety regulations, hazardous cargo container manifests, and emergency spill containment drills.",
  "RSG Host Community Trust Integration Rules": "Binds oil production operators to community developmental investment trusts under local statutory compliance audits.",
  "Enugu Basic Education Digital Charter": "Coordinates primary school computer literacy curriculum guidelines, tech hardware grants, and state-wide teacher training pipelines.",
  "Enugu SME Technology Transition Act": "Creates dedicated SME micro-lending corridors with zero-percent interest rates for registered tech services and manufacturing startups.",
  "Enugu Agrarian Cooperative Funding Directive": "Enforces state-backed credit checks and fertilizer subvention distribution trackers for rural farming syndicates.",
  "Oyo Agribusiness Value Chain Act": "Directs investment capital towards state-vetted cold-storage logistics, seed research hubs, and mechanized farm equipment cooperatives.",
  "Ibadan Urban Planning & Greenbelt Initiative": "Regulates residential zoning, municipal drainage infrastructure, and green zone offsets to prevent flood risks in the capital.",
  "Borno Resettlement & Agriculture Support Initiative": "Establishes secure, state-patrolled farming zones and seed-bank subventions to rehabilitate displaced agricultural workforces.",
  "Borno Solar Irrigation and Power Subvention Program": "Distributes solar-powered water pumps and off-grid mini-grid installations to primary crop cultivation networks in safe corridors."
};

export default function NigeriaMap({ onSelectPolicyState }: { onSelectPolicyState?: (query: string) => void }) {
  const [selectedState, setSelectedState] = useState<StatePolicyData>(STATE_DATA[0]);
  const [markers, setMarkers] = useState<Record<string, { x: number; y: number }>>({});
  const [zoom, setZoom] = useState(1);
  const svgRef = useRef<SVGSVGElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const zoomIn = () => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)));
  const zoomOut = () => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)));
  const resetZoom = () => setZoom(1);
  const selectState = (state: StatePolicyData) => setSelectedState(state);

  const knownIds = useMemo(() => new Set(STATE_DATA.map((s) => s.id)), []);

  // Entrance animation: header, then the map/panel grid, as the section scrolls into view.
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        });
      }
      if (gridRef.current) {
        gsap.from(gridRef.current.children, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Derive marker positions from the real state path geometry once the SVG has mounted.
  useEffect(() => {
    if (!svgRef.current) return;
    const next: Record<string, { x: number; y: number }> = {};
    STATE_DATA.forEach((state) => {
      const pathEl = svgRef.current!.querySelector<SVGPathElement>(`#state-${state.id}`);
      if (pathEl) {
        const box = pathEl.getBBox();
        next[state.id] = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      }
    });
    setMarkers(next);
  }, []);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, [selectedState]);

  useEffect(() => {
    gsap.fromTo('.map-pin-pulse',
      { scale: 0.8, opacity: 0.3 },
      { scale: 1.4, opacity: 1, duration: 1.8, repeat: -1, yoyo: true, ease: 'power1.inOut' }
    );
  }, [markers]);

  return (
    <section ref={sectionRef} className="w-full min-h-screen flex flex-col justify-center bg-green-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-grass-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-grass-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Title, map (~70%), and state detail list (~30%) all on one row — the title stays
          narrow and left-aligned so the map remains the visually dominant, centered
          element instead of sharing space with a floating card on top of it. */}
      <div
        ref={gridRef}
        className="w-full mt-20 pb-28 md:pb-40 px-8 sm:px-12 lg:px-20 xl:px-32 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Narrow title column — kept deliberately compact so it doesn't compete with
              the map for visual weight, and pinned to the top of the row rather than
              vertically centered against the taller map/detail columns. */}
          <div ref={headerRef} className="lg:col-span-2 self-start space-y-3">
            <h2 className="font-headline text-5xl lg:text-6xl text-white leading-[0.95] tracking-tight uppercase">
              Regional Policy Adaptations
            </h2>
            <p className="font-sans text-sm text-white/60 leading-relaxed">
              Click a state hub to explore its adaptative statutes and compliance data.
            </p>
          </div>

          {/* Map column */}
          <div className="lg:col-span-7 relative min-h-[420px] sm:min-h-[560px] lg:min-h-[680px]">
            <div
              className="w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
              style={{ transform: `scale(${zoom})` }}
            >
              <svg
                ref={svgRef}
                viewBox={nigeriaMap.viewBox}
                className="w-full h-full max-w-none select-none"
              >
                {nigeriaMap.locations.map((location) => {
                  const isKnown = knownIds.has(location.id);
                  const isActive = selectedState.id === location.id;
                  return (
                    <path
                      key={location.id}
                      id={`state-${location.id}`}
                      d={location.path}
                      onClick={() => {
                        const match = STATE_DATA_BY_ID.get(location.id);
                        if (match) selectState(match);
                      }}
                      className={`transition-colors duration-300 ${isKnown ? 'cursor-pointer hover:brightness-95' : ''}`}
                      fill={isActive ? '#3fae54' : isKnown ? '#cfe6c4' : 'transparent'}
                      stroke="rgba(255,255,255,0.6)"
                      strokeWidth={0.6}
                    />
                  );
                })}

                {STATE_DATA.map((state) => {
                  const pos = markers[state.id];
                  if (!pos) return null;
                  const isActive = selectedState.id === state.id;

                  return (
                    <g key={state.id} className="cursor-pointer group" onClick={() => selectState(state)}>
                      {isActive && (
                        <circle cx={pos.x} cy={pos.y} r={10} fill="rgba(63, 174, 84, 0.35)" className="map-pin-pulse" />
                      )}
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isActive ? 5 : 3.5}
                        fill={isActive ? '#3fae54' : '#16281f'}
                        fillOpacity={isActive ? 1 : 0.4}
                        stroke="#ffffff"
                        strokeWidth={1}
                        className="transition-all duration-300 group-hover:scale-125"
                      />
                      {isActive && (
                        <text
                          x={pos.x + 8}
                          y={pos.y + 3}
                          fill="#16281f"
                          fontSize="9"
                          fontWeight="bold"
                          stroke="#ffffff"
                          strokeWidth={3}
                          paintOrder="stroke"
                          className="pointer-events-none"
                        >
                          {state.name.replace(' State', '').replace(' (FCT)', '')}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Zoom controls */}
            <div className="absolute bottom-0 left-0 flex flex-col gap-2 z-10">
              <button
                onClick={resetZoom}
                title="Reset view"
                className="w-10 h-10 rounded-full bg-white/35 backdrop-blur-2xl border border-white/70 shadow-md flex items-center justify-center text-green-900 hover:bg-grass-100 transition-colors"
              >
                <ArrowsPointingOutIcon className="w-4 h-4" />
              </button>
              <button
                onClick={zoomIn}
                title="Zoom in"
                className="w-10 h-10 rounded-full bg-white/35 backdrop-blur-2xl border border-white/70 shadow-md flex items-center justify-center text-green-900 hover:bg-grass-100 transition-colors"
              >
                <MagnifyingGlassPlusIcon className="w-4 h-4" />
              </button>
              <button
                onClick={zoomOut}
                title="Zoom out"
                className="w-10 h-10 rounded-full bg-white/35 backdrop-blur-2xl border border-white/70 shadow-md flex items-center justify-center text-green-900 hover:bg-grass-100 transition-colors"
              >
                <MagnifyingGlassMinusIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Detail column: plain text against the section's own dark bg, no card/border/blur */}
          <div className="lg:col-span-3 self-start space-y-8">

            <div ref={cardRef} className="space-y-8">
              <div>
                <span className="block text-[11px] font-mono tracking-widest uppercase font-bold text-grass-100">
                  {selectedState.zone}
                </span>
                <h3 className="font-headline text-3xl text-white tracking-tight uppercase mt-1">
                  {selectedState.name}
                </h3>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="font-headline text-5xl text-white">{selectedState.policiesCount}</div>
                  <div className="text-sm text-white/60 mt-1">Active guidelines</div>
                </div>
                <div>
                  <div className="font-headline text-3xl text-white">{selectedState.capital}</div>
                  <div className="text-sm text-white/60 mt-1">State capital</div>
                </div>
                <div>
                  <div className="font-headline text-3xl text-white">{selectedState.complianceRate}</div>
                  <div className="text-sm text-white/60 mt-1">Compliance index</div>
                </div>
              </div>

              {onSelectPolicyState && (
                <button
                  onClick={() => onSelectPolicyState(selectedState.name)}
                  className="inline-flex items-center justify-center gap-1 bg-white hover:bg-grass-100 text-green-900 font-sans font-bold text-xs px-4 py-2.5 rounded-full transition-colors"
                >
                  <span>Explore State Policies</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </button>
              )}

              <div className="space-y-3 pt-6 border-t border-white/15">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-bold text-sm text-white">Gazette Documents</h4>
                  <span className="font-mono text-[10px] font-bold text-white/60">{selectedState.policiesList.length}</span>
                </div>

                <div className="space-y-3">
                  {selectedState.policiesList.slice(0, 3).map((pol, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 cursor-pointer group"
                      onClick={() => onSelectPolicyState && onSelectPolicyState(pol.title)}
                    >
                      <DocumentTextIcon className="w-4 h-4 text-grass-100 flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <span className="block font-mono text-[8px] font-bold text-grass-100 uppercase tracking-wider leading-none mb-1">
                          {pol.type} · {pol.ref}
                        </span>
                        <h5 className="font-sans font-bold text-xs text-white leading-tight group-hover:text-grass-100 transition-colors">
                          {pol.title}
                        </h5>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

