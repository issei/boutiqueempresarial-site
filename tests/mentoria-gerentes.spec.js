import { testarOferta } from './oferta-comum.js';

// docs/specs/pages/mentoria-gerentes.md §10.
testarOferta({
  slug: 'mentoria-gerentes',
  secao: 'aplicacao',
  titulo: 'Gerencie a sua área com segurança | Boutique Empresarial',
  h1: 'Gerencie a sua área com segurança e tenha os seus resultados reconhecidos pela diretoria.',
  ctas: [
    'Quero esse acompanhamento',
    'Quero ter meus resultados reconhecidos',
    'Quero gerenciar com segurança',
    'Quero esse acompanhamento',
    'Quero ter meus resultados reconhecidos',
    'Quero esse acompanhamento',
  ],
  enviar: 'Enviar aplicação',
  selects: [['#f-vinculo', 'vinculo'], ['#f-cargo', 'cargo'], ['#f-renda', 'faturamento_gerente']],
  aberta: { id: '#f-desafio', campo: 'maior_desafio_gerente_outro' },
  lista: 'maior_desafio_gerente',
  comparar: ['nome_completo', 'whatsapp', 'email', 'vinculo', 'cargo', 'faturamento_gerente', 'posicao',
    'maior_desafio_gerente', 'maior_desafio_gerente_outro', 'modelo_negocio', 'tamanho_equipe', 'faturamento_mensal', 'formulario'],
  agenda: 'O seu perfil tem o que a mentoria atende',
  analise: 'Recebemos a sua aplicação',
});
