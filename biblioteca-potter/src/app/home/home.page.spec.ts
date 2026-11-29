import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { HomePageModule } from './home.module';
import { HomePage } from './home.page';
import { Livro } from '../models/livro';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let httpMock: HttpTestingController;

  const mockLivros: Livro[] = [
    {
      number: 1,
      title: "Harry Potter and the Sorcerer's Stone",
      originalTitle: "Harry Potter and the Sorcerer's Stone",
      releaseDate: 'Jun 26, 1997',
      description: 'Um jovem bruxo descobre seu destino em Hogwarts.',
      pages: 223,
      cover: 'https://example.com/hp1.jpg',
      index: 0,
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePageModule, RouterModule.forRoot([])],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create without executing HTTP request on init', () => {
    expect(component).toBeTruthy();
    httpMock.expectNone('https://potterapi-fedeperin.vercel.app/en/books');
  });

  it('should extract 4-digit year from releaseDate', () => {
    expect(component.extrairAno('Jun 26, 1997')).toBe('1997');
    expect(component.extrairAno('1999-07-08')).toBe('1999');
    expect(component.extrairAno('')).toBe('');
  });

  it('should fetch books when buscarLivros is called and select a book', () => {
    component.buscarLivros();
    expect(component.loading).toBe(true);

    const req = httpMock.expectOne(
      'https://potterapi-fedeperin.vercel.app/en/books'
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockLivros);

    expect(component.loading).toBe(false);
    expect(component.livros.length).toBe(1);
    expect(component.errorMessage).toBeNull();

    component.selecionarLivro(mockLivros[0]);
    expect(component.livroSelecionado).toEqual(mockLivros[0]);
  });

  it('should set errorMessage when request fails', () => {
    component.buscarLivros();

    const req = httpMock.expectOne(
      'https://potterapi-fedeperin.vercel.app/en/books'
    );
    req.error(new ProgressEvent('error'));

    expect(component.loading).toBe(false);
    expect(component.livros).toEqual([]);
    expect(component.errorMessage).toBeTruthy();
  });
});
