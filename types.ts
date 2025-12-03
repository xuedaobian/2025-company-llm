export interface Release {
  date: string; // Using string for display flexibility (e.g. "Jan 20", "April")
  monthOrder: number; // 1-12 for sorting
  title: string;
  description?: string;
  tags?: string[];
}

export interface CompanyData {
  id: string;
  name: string;
  description: string;
  colorClass: string;
  releases: Release[];
}

export interface TimelineItem {
  companyId: string;
  companyName: string;
  colorClass: string;
  release: Release;
}

export enum ViewMode {
  GRID = 'GRID',
  TIMELINE = 'TIMELINE'
}