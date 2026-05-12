import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {
  isDark: boolean;

  favorites = [
    {
      name: 'Japón',
      officialName: 'Estado del Japón',
      capital: 'Tokio',
      region: 'Asia',
      population: '125.7 millones',
      language: 'Japonés',
      currency: 'Yen japonés (JPY)',
      domain: '.jp',
      timezone: 'UTC+09:00',
      flag: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADnzC-w9KS7-IhM3MaQ2HsUdszgE0BHwjUzO4O6xEfP76DR4DReCQWJ7rvxQHbgeQ8Gbxfgc8BFm4I-17_bQ2eqKs3x3huN6Irffx1i0Jjanr81LamafsriyOgZfhZ3nFRnWxiV1XMpAXmL566gmA0xnYbLkaI_2ucEbPhEU9TVhWyNEGhVHJMTOOes9F6VnEZaIUQcDG_deWLPhVT-nFsrtO6ozrojCac7_fQXqwIth1QakA-fOUpjVZdyzJJ6OJscYh_G4LtRYVe',
      continent: 'asia',
      favorite: true,
      stars: '4.9',
      type: 'País',
      facts: [
        'Cultura milenaria, templos serenos y vibrantes metrópolis futuristas.',
        'Tokio es una de las megalópolis más grandes del mundo con más de 37 millones de habitantes.',
        'Japón tiene más de 6.800 islas, pero solo 430 están habitadas.',
        'Es el país con más premios Nobel en Asia.'
      ]
    },
    {
      name: 'Italia',
      officialName: 'República Italiana',
      capital: 'Roma',
      region: 'Europa',
      population: '60.4 millones',
      language: 'Italiano',
      currency: 'Euro (EUR)',
      domain: '.it',
      timezone: 'UTC+01:00',
      flag: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcKdl1MkKrDQ4eW9CYO3fK_fv17r0gLfzffu9AQDT_kBaoWLUvUwIKjCjeiN3uoCHL5aNir8zjNCCANtFn2vnj4gWsNvc3x-wGmvnLCQeRTOz_cL-hC1qY94t2P4C7fL-zF-nLybeO-l7twKC8F-i0sBQw1Gj-oSeTt7h3TNfnx8SNv_atLttiK8TwUr-RjLDY-XVAUZCRoFi0H6xo0ErLXFdu8PVi4IduFMA0jQnekENyZ1MTBY_y94K5f4QJgCDmFoMloTXHm9-F',
      continent: 'europe',
      favorite: true,
      stars: '4.8',
      type: 'País',
      facts: [
        'Historia renacentista, gastronomía incomparable y paisajes mediterráneos.',
        'Italia tiene 58 sitios declarados Patrimonio de la Humanidad por la UNESCO.',
        'Roma, su capital, es la ciudad con más patrimonio de la humanidad en el mundo.',
        'Italia es el país con más volcanes activos en Europa.'
      ]
    },
    {
      name: 'Brasil',
      officialName: 'República Federativa do Brasil',
      capital: 'Brasília',
      region: 'Américas (Sudamérica)',
      population: '212.6 millones',
      language: 'Portugués',
      currency: 'Real brasileño (BRL)',
      domain: '.br',
      timezone: 'UTC-05:00 a UTC-02:00',
      flag: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP09EYDso0vyVulOPiQZRWGt9RZusV7sEEAcTupYc-1FhdTmbhw4KKWhGIlDHLXG01hhBHvkuy9PWyC4v-1bH2YJA3OleiYyYYiP0x2MtMUS4d2PDDEc5aToAn1WxcrWQbD_IxaeQmny8P1jTeVfDXp0Fzax4mnOj2tArbbTexXo4jUvagQfCwCRzhkK3SojycBo9Ei4xMZtbJ_ndn3AAjcpIHpfc8ctYD_5utyZhxxK5j1UD5AWW8SPccBtVSQuNW3iEMjbby-xcv',
      continent: 'america',
      favorite: true,
      stars: '4.7',
      type: 'Ciudad',
      facts: [
        'Arquitectura innovadora, lujo sin límites y oasis en medio del desierto.',
        'Brasil es el país más grande de América del Sur y el quinto más grande del mundo.',
        'Alberga alrededor del 60% de la selva amazónica.',
        'Contiene el 20% de toda la biodiversidad del planeta.'
      ]
    }
  ];

  filters = [
    { value: 'all', label: 'Todos' },
    { value: 'countries', label: 'Países' },
    { value: 'cities', label: 'Ciudades' },
    { value: 'experiences', label: 'Experiencias' }
  ];

  filter = 'all';

  constructor(private router: Router, private themeService: ThemeService) {
    this.themeService.darkMode$.subscribe(dark => {
      this.isDark = dark;
    });
    this.isDark = this.themeService.isDark;
  }

  setFilter(value: string) {
    this.filter = value;
  }

  get filteredFavorites() {
    if (this.filter === 'all') return this.favorites;
    if (this.filter === 'countries') return this.favorites.filter(f => f.type === 'País');
    if (this.filter === 'cities') return this.favorites.filter(f => f.type === 'Ciudad');
    if (this.filter === 'experiences') return this.favorites;
    return this.favorites;
  }

  viewDetails(item: any) {
    this.router.navigate(['/country', item.name]);
  }

  toggleFavorite(item: any, event?: Event) {
    if (event) event.stopPropagation();
    const idx = this.favorites.indexOf(item);
    if (idx > -1) {
      this.favorites.splice(idx, 1);
    }
  }

  searchDestinations() {
    this.router.navigate(['/tabs/tab1']);
  }

  toggleTheme() {
    this.themeService.toggle();
  }
}