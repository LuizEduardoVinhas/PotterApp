import { ChangeDetectorRef, Component } from '@angular/core';
import { Livro } from '../models/livro';
import { LivrosService } from '../services/livros.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  livros: Livro[] = [];
  livroSelecionado: Livro | null = null;
  loading = false;
  errorMessage: string | null = null;

  constructor(
    private livrosService: LivrosService,
    private cdr: ChangeDetectorRef
  ) {}

  buscarLivros(): void {
    this.loading = true;
    this.errorMessage = null;
    this.livroSelecionado = null;

    this.livrosService.getLivros().subscribe({
      next: (dados) => {
        this.livros = dados;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.livros = [];
        this.errorMessage =
          'Não foi possível carregar os livros. Tente novamente mais tarde.';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  selecionarLivro(livro: Livro): void {
    this.livroSelecionado = livro;
  }

  extrairAno(releaseDate: string): string {
    if (!releaseDate) {
      return '';
    }
    const match = releaseDate.match(/\b\d{4}\b/);
    return match ? match[0] : '';
  }
}
