import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { SurvivorsComponent } from './survivors.component';
import { ApiService } from '../services/api.service';
import { environment } from '../../environments/environment';

describe('SurvivorsComponent', () => {
  let component: SurvivorsComponent;
  let fixture: ComponentFixture<SurvivorsComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SurvivorsComponent],
      imports: [HttpClientTestingModule, ReactiveFormsModule],
      providers: [ApiService]
    }).compileComponents();
    fixture = TestBed.createComponent(SurvivorsComponent);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('should load survivors', () => {
    const req = http.expectOne(`${environment.apiBaseUrl}/sobreviventes`);
    req.flush([{ nome: 'Ana', sexo: 'F', idade: 20, latitude: 0, longitude: 0 }]);
    expect(component.survivors.length).toBe(1);
  });

  it('should create survivor and refresh list', () => {
    const load = http.expectOne(`${environment.apiBaseUrl}/sobreviventes`);
    load.flush([]);

    component.form.setValue({ nome: 'Novo', sexo: 'M', idade: 22, latitude: 1, longitude: 2 });
    component.submit();

    const create = http.expectOne(`${environment.apiBaseUrl}/sobreviventes`);
    expect(create.request.method).toBe('POST');
    create.flush({ id: 99 });

    const reload = http.expectOne(`${environment.apiBaseUrl}/sobreviventes`);
    reload.flush([{ nome: 'Novo', sexo: 'M', idade: 22, latitude: 1, longitude: 2 }]);

    expect(component.survivors.length).toBe(1);
  });
});
