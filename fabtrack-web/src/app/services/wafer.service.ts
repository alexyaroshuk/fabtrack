import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Wafer } from '../models';

@Injectable({ providedIn: 'root' })
export class WaferService {
  private http = inject(HttpClient);
  private url = `${environment.apiBase}/wafers`;

  getAll(): Observable<Wafer[]> {
    return this.http.get<Wafer[]>(this.url);
  }

  get(id: number): Observable<Wafer> {
    return this.http.get<Wafer>(`${this.url}/${id}`);
  }

  create(wafer: Partial<Wafer>): Observable<Wafer> {
    return this.http.post<Wafer>(this.url, wafer);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
