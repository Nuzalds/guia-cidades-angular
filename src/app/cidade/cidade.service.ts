import { Injectable } from '@angular/core';

export interface InfoCidade {
  titulo: string;
  pais: string;
  imagem: string;
  descricao: string;
}

@Injectable({
  providedIn: 'root',
})
export class CidadeService {
  private dadosCidades: Record<string, InfoCidade> = {
    rio: {
      titulo: 'Rio de Janeiro',
      pais: 'Brasil',
      imagem:  'assets/rio.png',
      descricao:
        'Conhecida como a Cidade Maravilhosa, famosa pelo Cristo Redentor, Pão de Açúcar e pelas praias de Copacabana e Ipanema.',
    },
    ny: {
      titulo: 'New York',
      pais: 'Estados Unidos',
      imagem:  'assets/ny.png',
      descricao:
        'Uma das maiores metrópoles do mundo, lar da Estátua da Liberdade, Times Square, Central Park e Broadway.',
    },
    paris: {
      titulo: 'Paris',
      pais: 'França',
      imagem:  'assets/paris.png',
      descricao:
        'A Cidade Luz, mundialmente célebre pela Torre Eiffel, Museu do Louvre, Catedral de Notre-Dame e sua gastronomia.',
    },
  };

  getCidade(slug: string): InfoCidade | undefined {
    return this.dadosCidades[slug];
  }

  getCidades(): InfoCidade[] {
    return Object.values(this.dadosCidades);
  }
}
