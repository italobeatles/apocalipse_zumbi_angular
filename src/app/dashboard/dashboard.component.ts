import { Component, OnInit } from '@angular/core';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApiService, Survivor } from '../services/api.service';

interface DashboardStats {
  survivors: number;
  infected: number;
  safe: number;
  items: number;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  loading = false;
  error?: string;
  survivors: Survivor[] = [];
  inventory: any[] = [];
  reportData: any;

  stats: DashboardStats = { survivors: 0, infected: 0, safe: 0, items: 0 };
  resourceTotals: { name: string; total: number }[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = undefined;
    forkJoin({
      survivors: this.api.getSurvivors(),
      inventory: this.api.getInventory(),
      report: this.api.report().pipe(catchError(() => of(null)))
    }).subscribe({
      next: ({ survivors, inventory, report }) => {
        this.survivors = survivors || [];
        this.inventory = inventory || [];
        this.reportData = report;
        this.computeStats();
        this.loading = false;
      },
      error: err => {
        this.error = 'Falha ao carregar dashboard';
        this.loading = false;
        console.error(err);
      }
    });
  }

  private computeStats(): void {
    const infected = this.survivors.filter(s => s.zumbi).length;
    const safe = this.survivors.length - infected;
    const items = this.inventory.reduce((sum, item) => sum + Number(item.quantidade || 0), 0);
    this.stats = {
      survivors: this.survivors.length,
      infected,
      safe,
      items
    };

    const grouped: Record<string, number> = {};
    this.inventory.forEach(item => {
      const key = item.recurso || item.id_recurso || 'Recurso';
      grouped[key] = (grouped[key] || 0) + Number(item.quantidade || 0);
    });
    this.resourceTotals = Object.entries(grouped)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);
  }
}
