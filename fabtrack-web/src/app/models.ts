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
