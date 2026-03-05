import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ClienteRequest, ClienteResponse } from '../models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClienteService {
    private readonly endpoint = `${environment.apiUrl}/clientes`;

    constructor(private readonly http: HttpClient) { }

    getAll(): Observable<ClienteResponse[]> {
        return this.http.get<ClienteResponse[]>(this.endpoint);
    }

    getById(clienteid: string): Observable<ClienteResponse> {
        return this.http.get<ClienteResponse>(`${this.endpoint}/${clienteid}`);
    }

    create(data: ClienteRequest): Observable<ClienteResponse> {
        return this.http.post<ClienteResponse>(this.endpoint, data);
    }

    update(clienteid: string, data: ClienteRequest): Observable<ClienteResponse> {
        return this.http.put<ClienteResponse>(`${this.endpoint}/${clienteid}`, data);
    }

    delete(clienteid: string): Observable<void> {
        return this.http.delete<void>(`${this.endpoint}/${clienteid}`);
    }
}
