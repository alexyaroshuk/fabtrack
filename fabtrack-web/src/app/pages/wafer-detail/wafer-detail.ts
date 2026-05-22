import { Component, OnInit, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { WaferService } from '../../services/wafer.service';
import { DefectService } from '../../services/defect.service';
import { Wafer, DEFECT_TYPES } from '../../models';
import { DefectMap } from '../../components/defect-map/defect-map';

@Component({
  selector: 'app-wafer-detail',
  imports: [
    FormsModule, DatePipe, RouterLink, DefectMap,
    MatCardModule, MatTableModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatSelectModule
  ],
  templateUrl: './wafer-detail.html',
  styleUrl: './wafer-detail.css'
})
export class WaferDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private waferSvc = inject(WaferService);
  private defectSvc = inject(DefectService);

  wafer = signal<Wafer | null>(null);
  loading = signal(true);
  defectTypes = DEFECT_TYPES;
  columns = ['type', 'severity', 'location', 'loggedAt', 'actions'];

  // log-defect form model
  form = { type: 'Particle', severity: 3, locationX: 150, locationY: 150, notes: '' };

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.load(id);
  }

  load(id: number) {
    this.loading.set(true);
    this.waferSvc.get(id).subscribe({
      next: w => { this.wafer.set(w); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  addDefect() {
    const w = this.wafer();
    if (!w) return;
    this.defectSvc.create({ ...this.form, waferId: w.id }).subscribe(() => {
      this.form = { type: 'Particle', severity: 3, locationX: 150, locationY: 150, notes: '' };
      this.load(w.id);
    });
  }

  removeDefect(id: number) {
    const w = this.wafer();
    if (!w) return;
    this.defectSvc.delete(id).subscribe(() => this.load(w.id));
  }
}
