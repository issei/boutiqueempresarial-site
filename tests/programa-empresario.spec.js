import { testarOferta } from './oferta-comum.js';

// docs/specs/pages/programa-empresario.md §10.
testarOferta({
  slug: 'programa-empresario',
  secao: 'comecar',
  titulo: 'Sem depender de você para tudo | Boutique Empresarial',
  h1: 'A sua empresa funcionando sem depender de você para tudo.',
  ctas: [
    'Quero começar',
    'Quero a minha empresa sem depender de mim',
    'Quero parar de ser o ponto por onde tudo passa',
    'Quero o meu time resolvendo sem mim',
    'Quero começar o acompanhamento',
    'Quero começar',
  ],
  enviar: 'Enviar respostas',
  selects: [['#f-fat', 'faturamento_mensal'], ['#f-time', 'tamanho_equipe'], ['#f-seg', 'modelo_negocio']],
  aberta: { id: '#f-incomoda', campo: 'maior_problema_gestao_outro' },
  lista: 'maior_problema_gestao',
  comparar: ['nome_completo', 'whatsapp', 'email', 'faturamento_mensal', 'tamanho_equipe', 'modelo_negocio',
    'maior_problema_gestao', 'maior_problema_gestao_outro', 'posicao', 'vinculo', 'faturamento_gerente', 'formulario'],
  agenda: 'A sua empresa tem o perfil que o programa atende',
  analise: 'Recebemos as suas respostas',
});
