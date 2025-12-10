import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { TradeComponent } from './trade.component';
import { ApiService } from '../services/api.service';
import { environment } from '../../environments/environment';

describe('TradeComponent', () => {
  let component: TradeComponent;
  let fixture: ComponentFixture<TradeComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TradeComponent],
      imports: [HttpClientTestingModule, ReactiveFormsModule],
      providers: [ApiService]
    }).compileComponents();
    fixture = TestBed.createComponent(TradeComponent);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
  });

  it('should call trade endpoint', () => {
    component.ngOnInit();
    component.form.patchValue({
      sobrevivente_origem: 1,
      sobrevivente_destino: 2,
      itens_origem: '[{"idRecurso":1,"quantidade":1}]',
      itens_destino: '[{"idRecurso":1,"quantidade":1}]',
    });
    component.submit();
    const req = http.expectOne(`${environment.apiBaseUrl}/inventario/troca`);
    req.flush({});
    expect(component.message).toBe('Troca registrada');
  });

  it('should handle invalid json gracefully', () => {
    component.ngOnInit();
    component.form.patchValue({
      sobrevivente_origem: 1,
      sobrevivente_destino: 2,
      itens_origem: '{notjson}',
      itens_destino: ''
    });
    component.submit();
    expect(component.error).toContain('invalido');
  });
});
