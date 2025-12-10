import { Component, OnInit } from '@angular/core';
import { ApiService, Survivor } from '../services/api.service';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-survivors',
  templateUrl: './survivors.component.html'
})
export class SurvivorsComponent implements OnInit {
  survivors: Survivor[] = [];
  loading = false;
  error?: string;
  form: ReturnType<typeof this.buildForm>;

  constructor(private api: ApiService, private fb: FormBuilder) {
    this.form = this.buildForm();
  }

  ngOnInit(): void {
    this.fetch();
  }

  fetch(): void {
    this.loading = true;
    this.error = undefined;
    this.api.getSurvivors().subscribe({
      next: data => { this.survivors = data; this.loading = false; },
      error: err => { this.error = 'Erro ao carregar sobreviventes'; this.loading = false; console.error(err); }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    const payload = this.form.value as Survivor;
    this.api.createSurvivor(payload).subscribe({
      next: () => {
        this.form.reset({ nome: '', sexo: 'M', idade: 18, latitude: 0, longitude: 0 });
        this.fetch();
      },
      error: err => { this.error = 'Erro ao criar sobrevivente'; console.error(err); this.loading = false; }
    });
  }

  private buildForm() {
    return this.fb.group({
      nome: ['', Validators.required],
      sexo: ['M', Validators.required],
      idade: [18, [Validators.required, Validators.min(0)]],
      latitude: [0, Validators.required],
      longitude: [0, Validators.required],
    });
  }
}
