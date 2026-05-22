import { Component, OnInit, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { DefectService } from '../../services/defect.service';
import { Defect, DEFECT_TYPES } from '../../models';

@Component({
  selector: 'app-defects',
  imports: [
    FormsModule, DatePipe, RouterLink,
    MatTableModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatSelectModule
  ],
  templateUrl: './defects.html',
  styleUrl: './defects.css'
})
export class Defects implements OnInit {
  private svc = inject(DefectService);

  defects = signal<Defect[]>([]);
  loading = signal(false);
  defectTypes = DEFECT_TYPES;
  columns = ['wafer', 'type', 'severity', 'location', 'loggedAt', 'actions'];

  // filter model ('' = any)
  filterType = '';
  filterMinSeverity = 0;

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    const filter: { type?: string; minSeverity?: number } = {};
    if (this.filterType) filter.type = this.filterType;
    if (this.filterMinSeverity > 0) filter.minSeverity = this.filterMinSeverity;
    this.svc.getAll(filter).subscribe({
      next: d => { this.defects.set(d); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  clear() {
    this.filterType = '';
    this.filterMinSeverity = 0;
    this.load();
  }

  remove(id: number) {
    this.svc.delete(id).subscribe(() => this.load());
  }
}
