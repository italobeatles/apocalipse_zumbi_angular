import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Survivor {
  id?: number;
  nome: string;
  sexo: string;
  idade: number;
  latitude: number;
  longitude: number;
  zumbi?: boolean;
  recursos?: SurvivorResource[];
}

export interface SurvivorResource {
  id?: any;
  survivor?: Survivor;
  resource?: Resource;
  quantidade: number;
}

export interface Resource {
  id: number;
  descricao: string;
  pontos: number;
}

export interface TradeRequest {
  sobrevivente_origem: number;
  sobrevivente_destino: number;
  itens_origem: { idRecurso: number; quantidade: number }[];
  itens_destino: { idRecurso: number; quantidade: number }[];
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getSurvivors(): Observable<Survivor[]> {
    return this.http.get<Survivor[]>(`${this.baseUrl}/sobreviventes`);
  }

  createSurvivor(survivor: Survivor): Observable<Survivor> {
    return this.http.post<Survivor>(`${this.baseUrl}/sobreviventes`, survivor);
  }

  getInventory(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/inventario`);
  }

  trade(request: TradeRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/inventario/troca`, request);
  }

  report(): Observable<any> {
    return this.http.get(`${this.baseUrl}/relatorio-geral`);
  }
}
