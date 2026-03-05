import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ReporteResponse } from '../models/reporte.model';

@Injectable({ providedIn: 'root' })
export class ReporteService {
    private readonly endpoint = `${environment.apiUrl}/reportes`;

    constructor(private readonly http: HttpClient) { }

    generar(fechaInicio: string, fechaFin: string, cliente: string): Observable<ReporteResponse[]> {
        const params = new HttpParams()
            .set('fechaInicio', fechaInicio)
            .set('fechaFin', fechaFin)
            .set('cliente', cliente);

        return this.http.get<ReporteResponse[]>(this.endpoint, { params });
    }
}
