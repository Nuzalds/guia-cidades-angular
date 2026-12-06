import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CidadeService, InfoCidade } from './cidade.service';

@Component({
  selector: 'app-cidade',
  standalone: false,
  templateUrl: './cidade.html',
  styleUrl: './cidade.css'
})
export class Cidade implements OnInit {
  cidadeAtual?: InfoCidade;

  constructor(
    private route: ActivatedRoute,
    private cidadeService: CidadeService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('nome') || '';
      this.cidadeAtual = this.cidadeService.getCidade(slug);
    });
  }
}
