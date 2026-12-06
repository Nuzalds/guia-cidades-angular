import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  DetachedRouteHandle,
  RouteReuseStrategy,
} from '@angular/router';

/**
 * Não reutiliza componentes entre navegações.
 *
 * Sem isso, ao navegar de uma cidade para outra (ex.: /cidade/paris
 * para /cidade/rio), o Angular reaproveitava a mesma instância do
 * componente Cidade e o conteúdo ficava preso na primeira cidade
 * visitada, mesmo com a URL mudando. Com esta estratégia, cada
 * navegação cria uma instância nova do componente e o ngOnInit
 * lê o parâmetro atual da rota.
 */
@Injectable({ providedIn: 'root' })
export class NoReuseStrategy implements RouteReuseStrategy {
  shouldDetach(_route: ActivatedRouteSnapshot): boolean {
    return false;
  }

  store(
    _route: ActivatedRouteSnapshot,
    _handle: DetachedRouteHandle | null,
  ): void {}

  shouldAttach(_route: ActivatedRouteSnapshot): boolean {
    return false;
  }

  retrieve(_route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    return null;
  }

  shouldReuseRoute(): boolean {
    return false;
  }
}
