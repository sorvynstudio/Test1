import { Injectable } from '@angular/core';

export interface Product {
  id: string;
  name: string;
  heroTitle: string;
  heroSubtitle: string;
  description: string;
  image: string;
  specs: string[];
  minQuantity: string;
  featured?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  readonly whatsappLink = 'https://wa.me/557399999999';
  readonly contactEmail = 'nacreparos@gmail.com';

  private readonly products: Product[] = [
    {
      id: 'df250',
      name: 'DF 250 Parcial',
      heroTitle: 'DF 250 Parcial',
      heroSubtitle: 'Reparo resistente para drivers DF 250, com resposta limpa e profissional.',
      description:
        'Reparo desenvolvido para a linha DF 250, ideal para reposi��ǜo com padrǜo profissional. Garante boa defini��ǜo nas frequǦncias mǸdias e excelente durabilidade.',
      image: 'assets/img/D_250x.png',
      specs: [
        'Aplica��ǜo: Driver DF 250',
        'Bobina: Kapton 1"',
        'Material da membrana: Fen��lico refor��ado',
        'Impedǽncia: 8 Ohms',
        'Uso indicado: MǸdio porte / sonoriza��ǜo geral',
      ],
  minQuantity: 'Quantidade m��nima: 5 pe��as',
  featured: false,
},
    {
      id: 'rt335',
      name: 'RT 335 Completo',
      heroTitle: 'RT 335 Completo',
      heroSubtitle: 'Conjunto completo para tweeter RT 335, com alta sensibilidade e defini��ǜo.',
      description:
        'Reparo completo para tweeter RT 335, indicado para quem busca alta defini��ǜo nas altas frequǦncias e excelente resposta em sistemas de sonoriza��ǜo profissional.',
      image: 'assets/img/D 300.png',
      specs: [
        'Tipo: Reparo completo para tweeter',
        'Aplica��ǜo: RT 335',
        'Impedǽncia: 8 Ohms',
        'Sensibilidade: Alta (alta frequǦncia)',
        'Constru��ǜo: Conjunto refor��ado de alta durabilidade',
      ],
      minQuantity: 'Quantidade m��nima: 10 pe��as',
    },
    {
      id: 'd200',
      name: 'D 200 Parcial',
      heroTitle: 'D 200 Parcial',
      heroSubtitle: 'Reparo parcial para drivers D 200, ideal para manuten��ǜo rǭpida e eficiente.',
      description:
        'Reparo parcial projetado para drivers D 200, mantendo o padrǜo de fǭbrica e oferecendo excelente custo-benef��cio para reposi��ǜo profissional.',
      image: 'assets/img/D 305.png',
      specs: [
        'Aplica��ǜo: Drivers linha D 200',
        'Material da membrana: Fen��lico refor��ado',
        'Impedǽncia: 8 Ohms',
        'Diǽmetro da bobina: 1"',
        'Uso indicado: Sistemas de som profissional',
      ],
      minQuantity: 'Quantidade m��nima: 5 pe��as',
    },
    {
      id: 'd300',
      name: 'D 300 Parcial',
      heroTitle: 'D 300 Parcial',
      heroSubtitle: 'Reparo parcial para drivers D 300 com resposta equilibrada.',
      description:
        'Reparo projetado para drivers D 300, mantendo a assinatura sonora original e garantindo durabilidade em aplica��ǜes profissionais.',
      image: 'assets/img/D 300.png',
      specs: [
        'Aplica��ǜo: Driver D 300',
        'Bobina: 1"',
        'Impedǽncia: 8 Ohms',
        'Material: Fen��lico refor��ado',
      ],
      minQuantity: 'Quantidade m��nima: 5 pe��as',
    },
    {
      id: 'd305',
      name: 'D 305 Parcial',
      heroTitle: 'D 305 Parcial',
      heroSubtitle: 'Reparo parcial confi��vel para drivers D 305.',
      description:
        'Reparo focado em reposi��ǜo rǭpida e com padrǜo de fǭbrica para a linha D 305, oferecendo estabilidade e boa defini��ǜo.',
      image: 'assets/img/D 305.png',
      specs: [
        'Aplica��ǜo: Driver D 305',
        'Bobina: 1"',
        'Impedǽncia: 8 Ohms',
        'Material: Fen��lico refor��ado',
      ],
      minQuantity: 'Quantidade m��nima: 5 pe��as',
    },
    {
      id: 'd400',
      name: 'D 400 Parcial',
      heroTitle: 'D 400 Parcial',
      heroSubtitle: 'Reparo robusto para drivers D 400.',
      description: 'Reparo projetado para repor drivers D 400 com alta durabilidade.',
      image: 'assets/img/D 400.png',
      specs: [
        'Aplica��ǜo: Driver D 400',
        'Bobina: 1.5"',
        'Impedǽncia: 8 Ohms',
        'Material: Fen��lico refor��ado',
      ],
      minQuantity: 'Quantidade m��nima: 5 pe��as',
    },
    {
      id: 'dc1500',
      name: 'DC 1500 Parcial',
      heroTitle: 'DC 1500 Parcial',
      heroSubtitle: 'Reparo projetado para a linha DC 1500, pronto para uso intenso.',
      description:
        'Reparo parcial para drivers DC 1500, constru��ǜo refor��ada para suportar aplica��ǜes de alta pot��ncia com fidelidade sonora.',
      image: 'assets/img/DC 1500.png',
      specs: [
        'Aplica��ǜo: Driver DC 1500',
        'Bobina: 2"',
        'Impedǽncia: 8 Ohms',
        'Material: Fen��lico refor��ado',
      ],
      minQuantity: 'Quantidade m��nima: 2 pe��as',
    },
    {
  id: '5hi_304_320',
  name: '5HI 304/320',
  heroTitle: '5HI 304/320',
  heroSubtitle: 'Reparo completo para drivers 5HI 304/320.',
  description:
    'Reparo desenvolvido para os modelos 5HI 304/320, focado em reposição rápida com padrão profissional e boa definição nas médias e agudas.',
  image: 'assets/img/5hi_304_320.png', // ajuste aqui
  specs: [
    'Aplicação: Drivers 5HI 304/320',
    'Bobina: 2"',
    'Impedância: 8 Ohms',
    'Material: Fenólico reforçado',
  ],
  minQuantity: 'Quantidade mínima: 5 peças',
},
  

    
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: string | null): Product | undefined {
    return this.products.find((product) => product.id === id);
  }

  getFeatured(): Product[] {
    return this.products.filter((product) => product.featured !== false);
  }

  getNonFeatured(): Product[] {
    return this.products.filter((product) => product.featured === false);
  }
}
