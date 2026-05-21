import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WaferService } from '../../services/wafer.service';
import { Wafer } from '../../models';

@Component({
  selector: 'app-wafers',
  imports: [FormsModule, DatePipe, RouterLink],
  templateUrl: './wafers.html',
  styleUrl: './wafers.css'
})
export class Wafers implements OnInit {
  wafers = signal<Wafer[]>([]);
  loading = signal(false);

  // create-form model
  form = { serialNumber: '', lotNumber: '', status: 'InProgress' };
  statuses = ['InProgress', 'Passed', 'Scrapped'];

  constructor(private svc: WaferService) {}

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

  remove(w: Wafer) {
    if (!confirm(`Delete wafer ${w.serialNumber}?`)) return;
    this.svc.delete(w.id).subscribe(() => this.load());
  }
}
