import { Component, OnInit, signal, computed } from '@angular/core';
import { KeyValuePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WaferService } from '../../services/wafer.service';
import { DefectService } from '../../services/defect.service';
import { Wafer, Defect } from '../../models';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, KeyValuePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  wafers = signal<Wafer[]>([]);
  defects = signal<Defect[]>([]);

  totalWafers = computed(() => this.wafers().length);
  totalDefects = computed(() => this.defects().length);

  // Count of wafers in each status.
  byStatus = computed(() => {
    const map: Record<string, number> = {};
    for (const w of this.wafers()) map[w.status] = (map[w.status] ?? 0) + 1;
    return map;
  });

  // Count of defects at each severity 1-5.
  bySeverity = computed(() => {
    const rows = [1, 2, 3, 4, 5].map(s => ({
      severity: s,
      count: this.defects().filter(d => d.severity === s).length
    }));
    return rows;
  });

  constructor(private waferSvc: WaferService, private defectSvc: DefectService) {}

  ngOnInit() {
    this.waferSvc.getAll().subscribe(w => this.wafers.set(w));
    this.defectSvc.getAll().subscribe(d => this.defects.set(d));
  }
}
