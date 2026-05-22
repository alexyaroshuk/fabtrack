import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { StatsSummary } from '../models';

@Injectable({ providedIn: 'root' })
export class StatsService {
  private http = inject(HttpClient);

  summary(): Observable<StatsSummary> {
    return this.http.get<StatsSummary>(`${environment.apiBase}/stats/summary`);
  }
}
