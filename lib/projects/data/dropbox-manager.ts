import type { Project } from '../types'

export const dropboxManager: Project = {
  id: '01',
  slug: 'dropbox-manager',
  title: 'Data Manager',
  category: 'Sistemas',
  status: 'Em desenvolvimento',
  classification: 'professional',
  lifecycleStatus: 'in-development',
  publicationStatus: 'restricted',
  description: 'Desenvolvi uma aplicação web para pesquisar um acervo imobiliário, cruzar cadastros, auditar a organização das fotos e preparar pastas para produções audiovisuais.',
  technologies: ['Next.js', 'TypeScript', 'SQLite', 'Dropbox API', 'Google Sheets API'],
  coverImage: '/projects/dropbox-manager.svg',
  gallery: [],
  problem: 'Para encontrar imóveis para uma produção, a equipe precisava cruzar manualmente as pastas de fotos no Dropbox com os cadastros nas planilhas.',
  solution: 'Reuni a busca, a seleção de imóveis, a galeria e o preparo de Pastas JOB em um único fluxo.',
  architecture: [],
  responsibilities: ['Mapeei o fluxo de trabalho, desenvolvi a interface e as integrações e modelei os dados locais.'],
  outcomes: ['Validei o fluxo de Pastas JOB em testes com dados simulados.'],
  links: [],
  featured: true,
  caseStudy: {
    context: 'Projeto de uso interno para uma operação audiovisual. A equipe precisava localizar imóveis adequados para cada trabalho, reunir suas fotografias e identificar problemas de cadastro e organização.',
    contributions: [
      {
        area: 'Análise e desenvolvimento',
        description: 'Mapeei o fluxo de trabalho, desenvolvi a interface e as integrações, modelei os dados locais e implementei as regras de busca, seleção, auditoria e geração de Pastas JOB.',
      },
    ],
    problems: [
      {
        id: 'acervo-disperso',
        title: 'Encontrar e reunir imóveis para uma produção',
        description: 'A equipe consultava as fotografias no Dropbox e os cadastros comerciais no Google Sheets para montar cada seleção.',
        relatedSolutionIds: ['explorador', 'pastas-job'],
      },
    ],
    solutions: [
      {
        id: 'explorador',
        title: 'Busca, seleção e galeria',
        description: 'Reuni filtros por imóvel, bairro, metragem e características. A seleção permanece ao trocar filtros ou páginas. Usei snapshots para indexar o acervo e cruzar os resultados com os cadastros.',
        status: 'implemented',
        relatedProblemIds: ['acervo-disperso'],
      },
      {
        id: 'pastas-job',
        title: 'Prévia e acompanhamento de Pastas JOB',
        description: 'Separei a verificação do destino da cópia. A equipe pode revisar os imóveis, preparar um JOB novo ou existente e acompanhar o resultado por pasta. Validei esse fluxo com dependências simuladas.',
        status: 'validated',
        relatedProblemIds: ['acervo-disperso'],
        relatedResultIds: ['validacao-simulada'],
      },
    ],
    technologies: [
      { name: 'Next.js', purpose: 'Interface em Next.js 16 com React 19 e rotas no servidor.' },
      { name: 'TypeScript', purpose: 'Tipagem da aplicação.' },
      { name: 'SQLite', purpose: 'Índice de busca, cadastros importados e histórico operacional.' },
      { name: 'Dropbox API', purpose: 'Metadados, miniaturas e operações autorizadas sobre o acervo.' },
      { name: 'Google Sheets API', purpose: 'Importação e conciliação dos cadastros comerciais.' },
    ],
    results: [
      {
        id: 'validacao-simulada',
        title: 'Fluxo de Pastas JOB validado com dados simulados',
        description: 'Implementei a busca, a seleção de imóveis e a prévia de Pastas JOB. Validei o fluxo em testes com dados simulados.',
        validationStatus: 'verified',
      },
    ],
  },
}
