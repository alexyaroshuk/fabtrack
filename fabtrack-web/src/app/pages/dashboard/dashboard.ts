import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';
import { StatsService } from '../../services/stats.service';
import { StatsSummary } from '../../models';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  private stats = inject(StatsService);

  summary = signal<StatsSummary | null>(null);

  // defects-by-type bar chart
  typeChartType: ChartType = 'bar';
  typeChartData = signal<ChartConfiguration<'bar'>['data']>({ labels: [], datasets: [] });

  // defects-by-severity doughnut chart
  sevChartType: ChartType = 'doughnut';
  sevChartData = signal<ChartConfiguration<'doughnut'>['data']>({ labels: [], datasets: [] });

  chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true, position: 'bottom' } }
  };

  ngOnInit() {
    this.stats.summary().subscribe(s => {
      this.summary.set(s);

      const types = Object.keys(s.defectsByType);
      this.typeChartData.set({
        labels: types,
        datasets: [{
          data: types.map(t => s.defectsByType[t]),
          label: 'Defects',
          backgroundColor: '#3f6fd1'
        }]
      });

      const sevs = ['1', '2', '3', '4', '5'];
      this.sevChartData.set({
        labels: sevs.map(s => 'Severity ' + s),
        datasets: [{
          data: sevs.map(k => s.defectsBySeverity[k] ?? 0),
          backgroundColor: ['#27ae60', '#7bc043', '#e0a800', '#e8743b', '#c0392b']
        }]
      });
    });
  }

  statusEntries() {
    const s = this.summary();
    return s ? Object.entries(s.wafersByStatus) : [];
  }
}
