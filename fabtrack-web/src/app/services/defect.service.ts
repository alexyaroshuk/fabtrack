import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Defect } from '../models';

@Injectable({ providedIn: 'root' })
export class DefectService {
  private http = inject(HttpClient);
  private url = `${environment.apiBase}/defects`;

  getAll(filter?: { type?: string; minSeverity?: number; waferId?: number }): Observable<Defect[]> {
    let params: Record<string, string> = {};
    if (filter?.type) params['type'] = filter.type;
    if (filter?.minSeverity != null) params['minSeverity'] = String(filter.minSeverity);
    if (filter?.waferId != null) params['waferId'] = String(filter.waferId);
    return this.http.get<Defect[]>(this.url, { params });
  }

  get(id: number): Observable<Defect> {
    return this.http.get<Defect>(`${this.url}/${id}`);
  }

  create(defect: Partial<Defect>): Observable<Defect> {
    return this.http.post<Defect>(this.url, defect);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
