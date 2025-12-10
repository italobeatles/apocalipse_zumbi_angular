import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { ApiService } from '../services/api.service';
import { environment } from '../../environments/environment';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      imports: [HttpClientTestingModule],
      providers: [ApiService]
    }).compileComponents();
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
  });

  it('should load data and compute stats', () => {
    fixture.detectChanges();
    http.expectOne(`${environment.apiBaseUrl}/sobreviventes`).flush([
      { nome: 'Ana', sexo: 'F', idade: 21, latitude: 0, longitude: 0, zumbi: false },
      { nome: 'Bruno', sexo: 'M', idade: 30, latitude: 1, longitude: 1, zumbi: true }
    ]);
    http.expectOne(`${environment.apiBaseUrl}/inventario`).flush([
      { recurso: 'Agua', quantidade: 3 },
      { recurso: 'Comida', quantidade: 1 }
    ]);
    http.expectOne(`${environment.apiBaseUrl}/relatorio-geral`).flush({ infectados: 0.5 });

    expect(component.stats.survivors).toBe(2);
    expect(component.stats.infected).toBe(1);
    expect(component.resourceTotals[0].name).toBe('Agua');
    expect(component.reportData).toEqual({ infectados: 0.5 });
  });
});
