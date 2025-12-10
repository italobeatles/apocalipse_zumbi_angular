import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { SurvivorsComponent } from './survivors/survivors.component';
import { InventoryComponent } from './inventory/inventory.component';
import { ReportsComponent } from './reports/reports.component';
import { TradeComponent } from './trade/trade.component';
import { DashboardComponent } from './dashboard/dashboard.component';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'sobreviventes', component: SurvivorsComponent },
  { path: 'inventario', component: InventoryComponent },
  { path: 'troca', component: TradeComponent },
  { path: 'relatorios', component: ReportsComponent },
];

@NgModule({
  declarations: [
    AppComponent,
    SurvivorsComponent,
    InventoryComponent,
    ReportsComponent,
    TradeComponent,
    DashboardComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
