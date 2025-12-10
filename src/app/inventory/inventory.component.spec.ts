import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InventoryComponent } from './inventory.component';
import { ApiService } from '../services/api.service';
import { environment } from '../../environments/environment';

describe('InventoryComponent', () => {
  let component: InventoryComponent;
  let fixture: ComponentFixture<InventoryComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InventoryComponent],
      imports: [HttpClientTestingModule],
      providers: [ApiService]
    }).compileComponents();
    fixture = TestBed.createComponent(InventoryComponent);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('should fetch inventory', () => {
    const req = http.expectOne(`${environment.apiBaseUrl}/inventario`);
    req.flush([{ sobrevivente_nome: 'Ana', recurso: 'Agua', quantidade: 1 }]);
    expect(component.inventory.length).toBe(1);
  });
});
