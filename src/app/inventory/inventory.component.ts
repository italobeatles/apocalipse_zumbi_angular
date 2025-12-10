import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html'
})
export class InventoryComponent implements OnInit {
  inventory: any[] = [];
  loading = false;
  error?: string;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch(): void {
    this.loading = true;
    this.error = undefined;
    this.api.getInventory().subscribe({
      next: data => { this.inventory = data; this.loading = false; },
      error: err => { this.error = 'Erro ao carregar inventario'; this.loading = false; console.error(err); }
    });
  }
}
