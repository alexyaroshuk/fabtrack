// Shapes mirror the C# models in FabTrack.Api/Models.

export interface Defect {
  id: number;
  waferId: number;
  type: string;
  severity: number;     // 1-5
  locationX: number;
  locationY: number;
  notes?: string | null;
  loggedAt: string;
}

export interface Wafer {
  id: number;
  serialNumber: string;
  lotNumber: string;
  productionDate: string;
  status: string;       // InProgress | Passed | Scrapped
  defects: Defect[];
}

export const DEFECT_TYPES = ['Particle', 'Scratch', 'Pattern', 'Contamination', 'Edge', 'Other'];
export const WAFER_STATUSES = ['InProgress', 'Passed', 'Scrapped'];

// Shape of GET /api/stats/summary
export interface StatsSummary {
  totalWafers: number;
  totalDefects: number;
  defectsByType: Record<string, number>;
  defectsBySeverity: Record<string, number>;
  wafersByStatus: Record<string, number>;
}
