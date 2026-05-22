import { Component, OnInit, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { WaferService } from '../../services/wafer.service';
import { Wafer, WAFER_STATUSES } from '../../models';

@Component({
  selector: 'app-wafers',
  imports: [
    FormsModule, DatePipe, RouterLink,
    MatTableModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatSelectModule
  ],
  templateUrl: './wafers.html',
  styleUrl: './wafers.css'
})
export class Wafers implements OnInit {
  private svc = inject(WaferService);

  wafers = signal<Wafer[]>([]);
  loading = signal(false);
  statuses = WAFER_STATUSES;
  columns = ['serial', 'lot', 'produced', 'status', 'defects', 'actions'];

  // create-form model
  form = { serialNumber: '', lotNumber: '', status: 'InProgress' };

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.svc.getAll().subscribe({
      next: w => { this.wafers.set(w); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  add() {
    if (!this.form.serialNumber.trim()) return;
    const payload = {
      serialNumber: this.form.serialNumber.trim(),
      lotNumber: this.form.lotNumber.trim(),
      status: this.form.status,
      productionDate: new Date().toISOString()
    };
    this.svc.create(payload).subscribe(() => {
      this.form = { serialNumber: '', lotNumber: '', status: 'InProgress' };
      this.load();
    });
  }

  remove(w: Wafer, ev: Event) {
    ev.stopPropagation();
    if (!confirm(`Delete wafer ${w.serialNumber}?`)) return;
    this.svc.delete(w.id).subscribe(() => this.load());
  }
}
