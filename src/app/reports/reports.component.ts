import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html'
})
export class ReportsComponent {
  reportData: any;
  loading = false;
  error?: string;

  constructor(private api: ApiService) {}

  load(): void {
    this.loading = true;
    this.error = undefined;
    this.api.report().subscribe({
      next: data => { this.reportData = data; this.loading = false; },
      error: err => { this.error = 'Erro ao carregar relatorio'; this.loading = false; console.error(err); }
    });
  }

  exportXls(): void {
    if (!this.reportData) { return; }
    const dataset = Array.isArray(this.reportData) ? this.reportData : [this.reportData];
    const ws = XLSX.utils.json_to_sheet(dataset);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Relatorio');
    XLSX.writeFile(wb, 'relatorio.xlsx');
  }

  exportPdf(): void {
    if (!this.reportData) { return; }
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text('Relatorio Geral', 10, 15);
    const lines = this.formatReportEntries();
    lines.forEach((line, idx) => {
      doc.text(`${line.label}: ${line.value}`, 10, 30 + idx * 8);
    });
    doc.save('relatorio.pdf');
  }

  private formatReportEntries(): { label: string; value: string }[] {
    if (!this.reportData) {
      return [];
    }
    if (Array.isArray(this.reportData)) {
      return this.reportData.map((value: any, idx: number) => ({
        label: `Item ${idx + 1}`,
        value: typeof value === 'object' ? JSON.stringify(value) : String(value)
      }));
    }
    return Object.keys(this.reportData).map(key => ({
      label: key,
      value: typeof this.reportData[key] === 'object'
        ? JSON.stringify(this.reportData[key])
        : String(this.reportData[key])
    }));
  }
}
