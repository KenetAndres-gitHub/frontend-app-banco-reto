import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MovimientoRequest, MovimientoResponse } from '../models/movimiento.model';

@Injectable({ providedIn: 'root' })
export class MovimientoService {
    private readonly endpoint = `${environment.apiUrl}/movimientos`;

    constructor(private readonly http: HttpClient) { }

    registrar(data: MovimientoRequest): Observable<MovimientoResponse> {
        return this.http.post<MovimientoResponse>(this.endpoint, data);
    }
}
