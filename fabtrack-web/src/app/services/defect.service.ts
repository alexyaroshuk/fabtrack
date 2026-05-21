import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Defect } from '../models';

@Injectable({ providedIn: 'root' })
export class DefectService {
  private http = inject(HttpClient);
  private url = `${environment.apiBase}/defects`;

  getAll(filter?: { type?: string; minSeverity?: number }): Observable<Defect[]> {
    let params: Record<string, string> = {};
    if (filter?.type) params['type'] = filter.type;
    if (filter?.minSeverity != null) params['minSeverity'] = String(filter.minSeverity);
    return this.http.get<Defect[]>(this.url, { params });
  }
}
