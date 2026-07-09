export interface PolicySection {
  title: string;
  paragraphs: string[];
}

export interface Policy {
  id: string; // reference code, e.g. "NDPA-2023"
  title: string;
  sector: string;
  subsector: string;
  agency: string;
  agencyFullName: string;
  year: number;
  issuedDate: string;
  status: 'active' | 'superseded' | 'archived';
  summary: string;
  sections: PolicySection[];
  pdfUrl?: string;
  downloadCount: number;
  verifiedDate: string;
  referenceCode: string;
}

export interface SectorCount {
  name: string;
  count: number;
  iconName: string; // lucide icon identifier
}
