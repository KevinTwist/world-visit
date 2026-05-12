import { Component, OnInit } from '@angular/core';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {
  isDark: boolean;
  searchText = '';
  selectedContinent = 'all';

  chips = [
    { label: 'Todos', value: 'all' },
    { label: 'Europa', value: 'europe' },
    { label: 'Asia', value: 'asia' },
    { label: 'América', value: 'america' },
    { label: 'África', value: 'africa' }
  ];

  countries = [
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
      flag: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACiim4hGXmeV1_1V4j_jLmmFvE1_gZOWAy5cvJFpU1sKGECsMm8D7gUgCtsWZv4Gq-tBrh3ICS3VB_CVy1UsO5rdazZ12Z6Ypl4TIRcGEgGZOOXRkkdOAbWZhS3Y8GbvqVppD84vMkU3z8p45MY-uCtZmZLV6c3XZsjxUueigXC8fMvM9xbdtDIoP-i3IedL0FGTuZROV4d_a0EaC-MQKdFeAdXnBmP6bhehf1JMQ_BDntAkLrMa41DyyenN6jGaSIr9Glb6V8LsJ7',
      continent: 'asia',
      favorite: false,
      facts: [
        'Tokio es una de las megalópolis más grandes del mundo con más de 37 millones de habitantes.',
        'Japón tiene más de 6.800 islas, pero solo 430 están habitadas.',
        'Es el país con más premios Nobel en Asia.',
        'Cuenta con más de 5.5 millones de máquinas expendedoras de bebidas.'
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
      flag: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC0DMgUJXAOODQejfUNlc8VBh9rh4nw4i6Iu-Ftd7fQfrXc1E1R2pfk5GFG1r4soqvR_aVG6odxE5wsrIhafJ60ei2mQ3o5jjOe-VWKlczOCAX521uimvWoBO8JqlugkWJfOG0QxGif9XLSCxhRxpSC6AIrNYwwlLXFtu2EDtoXyNZSA7xB_NAhVKFp0JuRjbtAA6uIBBJDpAnPaZDloOhFOIwUQRxVgggMVONn2QjkMyI3cknBqN3CTVFs0P-sZ0TbcaWLj6v-7d7',
      continent: 'europe',
      favorite: true,
      facts: [
        'Italia tiene 58 sitios declarados Patrimonio de la Humanidad por la UNESCO.',
        'Roma, su capital, es la ciudad con más patrimonio de la humanidad en el mundo.',
        'La cocina italiana es una de las más influyentes del mundo.',
        'Italia es el país con más volcanes activos en Europa.'
      ]
    },
    {
      name: 'Canadá',
      officialName: 'Canadá',
      capital: 'Ottawa',
      region: 'Américas (Norteamérica)',
      population: '38.2 millones',
      language: 'Inglés, Francés',
      currency: 'Dólar canadiense (CAD)',
      domain: '.ca',
      timezone: 'UTC-08:00 a UTC-03:30',
      flag: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiCV4yJHYRlB34Pi21bTCfOEPC245xJJh-qAi6-FSOa2nDHy55MDBM5DDKLXMAk-tFrhnvkigHZrym9pRBi54x8fBmWRNQt0m2KhlWhzFNdswXr4lC3POT4MTdpNWjsq6_5YkiA6_ew_8WSMoYJpfzMgR6fgqVd0kfnDr5CiODJhBm8MZJQr-U7DykSPeT2y9v1tiZeXbJyqNT5LDYB8vMbakrmvGmlQ97Cw4nT_cofgLSPiKsapHKMzNS5KCBTQ7cYGCSvgrciTx9',
      continent: 'america',
      favorite: false,
      facts: [
        'Canadá es el segundo país más grande del mundo por superficie total.',
        'Aproximadamente el 90% de la población vive a menos de 100 km de la frontera con EE.UU.',
        'Es uno de los países con mayor puntuación en calidad de vida.',
        'El nombre "Canadá" proviene de una palabra iroquesa que significa "pueblo".'
      ]
    },
    {
      name: 'España',
      officialName: 'Reino de España',
      capital: 'Madrid',
      region: 'Europa',
      population: '47.4 millones',
      language: 'Español',
      currency: 'Euro (EUR)',
      domain: '.es',
      timezone: 'UTC+01:00',
      flag: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnxtTyjXJCmZqGQ4WF_s3Upr65jlnpQf0fY1lQPY0hXbka6viZ2ApA7gyIKMGOwNXnopFIfyMVmugMuOwd6_R5YCkdWwffkgB5L8fqQEgWWq7rW45egKt0GfMjxwsCgz3MDkxYEJmz1c9eqGKGXAQI41WDxFfrY2ouZE2YxPsQIiB8yTJj7UCkEOJ3DptlzxSMwQ-LGFrjHcrBQN4f8JK5YUoOHATb6O-XFwl9toacUfn4gJS4BWdkMjx1DC_J7v1BX7oNu6ooLdV2',
      continent: 'europe',
      favorite: false,
      facts: [
        'España tiene la tercera mayor cantidad de sitios patrimonio de la humanidad.',
        'Es el segundo país más visitado del mundo por turistas.',
        'La Sagrada Familia en Barcelona lleva más de 130 años en construcción.',
        'España fue el primer país donde se desapareció el sol (según la tradición).'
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
      flag: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXDYd-8A00VDljNbQYMRtyUTz5ai7pmH3Gkvb3xn4KiQzXcGUXCqGZD2tvkNtGzGQN4eHWHKBDMhfon0ykOrl96c85O6VOsopxkEEd8veKAMdQ1jNEpibhz2sk1oS1SKWFfOLgD0jKdcDOEOCmE-oBu3Vnzjmw1Ejie640ZrRrzjfla0BC2iG6-nv5RAeLT_vvd15qXT4Hz4w_Dvduthbu4sDiaACof6ccNBYxLloDazQAg6d1g99TgrY01X8BBe24JZpHs7rwcS4S',
      continent: 'america',
      favorite: false,
      facts: [
        'Brasil es el país más grande de América del Sur y el quinto más grande del mundo.',
        'Alberga alrededor del 60% de la selva amazónica.',
        'Es el único país de América donde el idioma oficial es el portugués.',
        'Contiene el 20% de toda la biodiversidad del planeta.'
      ]
    },
    {
      name: 'Australia',
      officialName: 'Mancomunidad de Australia',
      capital: 'Canberra',
      region: 'Oceanía',
      population: '25.7 millones',
      language: 'Inglés',
      currency: 'Dólar australiano (AUD)',
      domain: '.au',
      timezone: 'UTC+08:00 a UTC+11:00',
      flag: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRGOyu-inw5tLD1PbcN5Pv1d0Xi8G8dASCCLL4IZYREH683ILDkfNzncX2TUUqPptUwGgTWph-CegTlP77H7U0T4prq9UgOgOFqts0Za5yBRFLKKilt2l24ww95MThgeJgUhhl7yQpMRjDgKQ_dDQH5_mOJ3yAQZ6prd34AyiRIb637Sq-kOghpDlkxlm6Mwerl9Fz4X2C-LhMGb0p4gT5QX7D-RUIAxDXGvmmMlNUqDyfDO76OL4fBh6YOle56hTBv6NSGpBaLtfR',
      continent: 'oceania',
      favorite: false,
      facts: [
        'Australia es el país más pequeño del mundo en superficie terrestre.',
        'Tiene más de 10,000 playas, una para cada día del año.',
        'El koala y el ornitorrinco son endemic de Australia.',
        'La Gran Barrera de Coral es el organismo vivo más grande del mundo.'
      ]
    }
  ];

  constructor(private themeService: ThemeService) {
    this.themeService.darkMode$.subscribe(dark => {
      this.isDark = dark;
    });
    this.isDark = this.themeService.isDark;
  }

  ngOnInit() {}

  get filteredCountries() {
    return this.countries.filter(c => {
      const matchText = c.name.toLowerCase().includes(this.searchText.toLowerCase());
      const matchContinent = this.selectedContinent === 'all' || c.continent === this.selectedContinent;
      return matchText && matchContinent;
    });
  }

  selectContinent(value: string) {
    this.selectedContinent = value;
  }

  onSearch() {}

  toggleFavorite(country: any, event?: Event) {
    if (event) event.stopPropagation();
    country.favorite = !country.favorite;
  }

  toggleTheme() {
    this.themeService.toggle();
  }
}
