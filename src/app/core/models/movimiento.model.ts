export interface MovimientoRequest {
    numeroCuenta: string;
    valor: number;
}

export interface MovimientoResponse {
    numeroCuenta: string;
    tipoMovimiento: string;
    valor: number;
    saldoDisponible: number;
    fecha: string;
}
