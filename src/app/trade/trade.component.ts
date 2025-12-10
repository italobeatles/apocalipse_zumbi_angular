import { Component, OnInit } from '@angular/core';
import { ApiService, TradeRequest } from '../services/api.service';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-trade',
  templateUrl: './trade.component.html'
})
export class TradeComponent implements OnInit {
  loading = false;
  message?: string;
  error?: string;

  form!: FormGroup;
  sampleJson = '[{"idRecurso":1,"quantidade":1}]';

  constructor(private api: ApiService, private fb: FormBuilder) {
    this.form = this.buildForm();
  }

  ngOnInit(): void {}

  private buildForm() {
    return this.fb.group({
      sobrevivente_origem: [1, Validators.required],
      sobrevivente_destino: [2, Validators.required],
      itens_origem: [''],
      itens_destino: ['']
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.message = this.error = undefined;
    try {
      const itensOrigem = this.parseItems(this.form.value.itens_origem);
      const itensDestino = this.parseItems(this.form.value.itens_destino);
      const payload: TradeRequest = {
        sobrevivente_origem: this.form.value.sobrevivente_origem,
        sobrevivente_destino: this.form.value.sobrevivente_destino,
        itens_origem: itensOrigem,
        itens_destino: itensDestino,
      };
      this.api.trade(payload).subscribe({
        next: () => { this.message = 'Troca registrada'; this.loading = false; },
        error: err => { this.error = 'Falha ao registrar troca'; this.loading = false; console.error(err); }
      });
    } catch (e) {
      this.error = 'JSON de itens invalido';
      this.loading = false;
    }
  }

  private parseItems(raw: string): { idRecurso: number; quantidade: number }[] {
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error('Invalid JSON payload');
    }
    return parsed.map(item => ({
      idRecurso: Number(item.idRecurso),
      quantidade: Number(item.quantidade)
    }));
  }
}
