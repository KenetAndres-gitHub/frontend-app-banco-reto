import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CuentaRequest, CuentaResponse } from '../models/cuenta.model';

@Injectable({ providedIn: 'root' })
export class CuentaService {
    private readonly endpoint = `${environment.apiUrl}/cuentas`;

    constructor(private readonly http: HttpClient) { }

    getAll(): Observable<CuentaResponse[]> {
        return this.http.get<CuentaResponse[]>(this.endpoint);
    }

    getById(numeroCuenta: string): Observable<CuentaResponse> {
        return this.http.get<CuentaResponse>(`${this.endpoint}/${numeroCuenta}`);
    }

    create(data: CuentaRequest): Observable<CuentaResponse> {
        return this.http.post<CuentaResponse>(this.endpoint, data);
    }

    update(numeroCuenta: string, data: CuentaRequest): Observable<CuentaResponse> {
        return this.http.put<CuentaResponse>(`${this.endpoint}/${numeroCuenta}`, data);
    }

    delete(numeroCuenta: string): Observable<void> {
        return this.http.delete<void>(`${this.endpoint}/${numeroCuenta}`);
    }
}
