import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportsComponent } from './reports.component';
import { ApiService } from '../services/api.service';
import { environment } from '../../environments/environment';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';

describe('ReportsComponent', () => {
  let component: ReportsComponent;
  let fixture: ComponentFixture<ReportsComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReportsComponent],
      imports: [HttpClientTestingModule],
      providers: [ApiService]
    }).compileComponents();
    fixture = TestBed.createComponent(ReportsComponent);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
  });

  it('should fetch report', () => {
    component.load();
    const req = http.expectOne(`${environment.apiBaseUrl}/relatorio-geral`);
    req.flush({ infectados: 0.1 });
    expect(component.reportData).toBeTruthy();
  });

  it('should export PDF and XLS when data is present', () => {
    component.reportData = { infectados: 0.1, saudaveis: 0.9 };
    expect(() => component.exportPdf()).not.toThrow();
    expect(() => component.exportXls()).not.toThrow();
  });
});
