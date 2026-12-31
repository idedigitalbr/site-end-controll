function bootstrapSolutions() {
  const sourceServicesData = [
    {
      id: 0,
      title: '1. Gerenciamento de Projetos',
      shortTitle: '1. Gerenciamento<br>de Projetos',
      ring: 'outer',
      angle: -90, // Top (12:00)
      desc: 'Gestão end-to-end de projetos complexos de engenharia, garantindo prazo, orçamento, qualidade e conformidade com normas.',
      topics: [
        'Planejamento e controle físico-financeiro',
        'Gestão de riscos e suprimentos',
        'Supervisão técnica de campo',
        'Garantia de qualidade (QA/QC)'
      ],
      image: './assets/Paginas/SOLUCOES/05-gerenciamento-de-projetos/S2 CARD/endcontrol-institucional-lideranca-gestao-projetos-escritorio.webp',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>`
    },
    {
      id: 1,
      title: '2. Inspeção em Obras de Artes Especiais',
      shortTitle: '2. Inspeção em<br>Obras de Artes<br>Especiais',
      ring: 'outer',
      angle: -30, // Upper Right Outer (2:00)
      desc: 'Avaliações técnicas especializadas em Obras de Arte Especiais (pontes, viadutos, passarelas), com foco em segurança e durabilidade.',
      topics: [
        'Inspeções visuais e instrumentadas',
        'Mapeamento de danos e anomalias',
        'Relatórios técnicos e pareceres',
        'Suporte à gestão de ativos'
      ],
      image: './assets/Paginas/SOLUCOES/02-obras-artes-especiais/S2 CARD/obras_arte_especiais_06.webp',
      url: '2-solucao-inspecao-em-obras-de-artes-especiais.html',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20"/><path d="M4 20v-4"/><path d="M8 20v-8"/><path d="M12 20V8"/><path d="M16 20v-8"/><path d="M20 20v-4"/><path d="M4 16l4-4 4 0 4 0 4 4"/><path d="M8 12l4-4 4 4"/></svg>`
    },
    {
      id: 2,
      title: '3. Ensaios Não Destrutivos (ENDs)',
      shortTitle: '3. Ensaios Não<br>Destrutivos (ENDs)',
      ring: 'outer',
      angle: 30, // Lower Right Outer (4:00)
      desc: 'Técnicas avançadas para detecção de descontinuidades em materiais e soldas, garantindo segurança operacional sem comprometer os componentes.',
      topics: [
        'Ultrassom convencional e Phased Array',
        'Partículas magnéticas e líquido penetrante',
        'Radiografia e gamagrafia industrial',
        'Emissão acústica e TOFD'
      ],
      image: './assets/Paginas/SOLUCOES/03-ensaios-nao-destrutivos/S2 CARD/endcontrol-ensaios-nao-destrutivos-ultrassom-medicao-espessura-naval.webp',
      url: '3-solucao-ensaios-nao-destrutivos-ends.html',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="15" r="2"/><path d="M9 8h6"/><path d="M9 5.5h6"/></svg>`
    },
    {
      id: 3,
      title: '4. Engenharia de Soldagem',
      shortTitle: '4. Engenharia<br>de Soldagem',
      ring: 'outer',
      angle: 90, // Bottom Outer (6:00)
      desc: 'Qualificação de procedimentos de soldagem (EPS/RQPS) e soldadores conforme normas ASME, AWS e ISO, com suporte de engenheiros especialistas.',
      topics: [
        'Elaboração de EPS, RQPS e RQS',
        'Supervisão e inspeção de soldagem (IE-N1/N2)',
        'Consultoria em metalurgia e soldabilidade',
        'Definição de consumíveis e tratamento térmico'
      ],
      image: './assets/Paginas/SOLUCOES/04-engenharia-de-soldagem/S2 CARD/endcontrol-engenharia-soldagem-qualificacao-soldadores-eps-rqps.webp',
      url: '4-solucao-engenharia-de-soldagem.html',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/></svg>`
    },
    {
      id: 4,
      title: '5. Engenharia de Integridade Estrutural',
      shortTitle: '5. Engenharia de<br>Integridade<br>Estrutural',
      ring: 'outer',
      angle: 150, // Lower Left Outer (8:00)
      desc: 'Análise técnica de estruturas metálicas, civis e de concreto armado, com laudos e recomendações para manutenção preventiva e preditiva.',
      topics: [
        'Avaliação de vida útil remanescente',
        'Análise de corrosão e fadiga',
        'Laudos de integridade estrutural',
        'Monitoramento de deformações'
      ],
      image: './assets/Paginas/SOLUCOES/01-integridade-estrutural/S2 CARD/endcontrol-integridade-estrutural-aquisicao-dados-planta-industrial.webp',
      url: '1-solucao-engenharia-de-integridade-estrutural.html',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
    },
    {
      id: 5,
      title: '6. Soluções Tecnológicas Integradas',
      shortTitle: '6. Soluções<br>Tecnológicas<br>Integradas',
      ring: 'outer',
      angle: 210, // Upper Left Outer (10:00)
      desc: 'Inovação aplicada em campo com tecnologias proprietárias como o RaptorScan, drones e softwares para gestão de integridade.',
      topics: [
        'RaptorScan — crawler de inspeção',
        'Drones para inspeção em altura',
        'Software de gestão de ativos',
        'Digitalização e modelagem 3D'
      ],
      image: './assets/Paginas/SOLUCOES/07-solucoes-tecnologicas/S2 CARD/endcontrol-consultoria-tecnica-demonstracao-scanner-ultrassom-tubos.webp',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`
    },
    {
      id: 6,
      title: '7. Inspeção e Adequação Normativa',
      shortTitle: '7. Inspeção e<br>Adequação<br>Normativa',
      ring: 'inner',
      angle: -60, // Upper Right Inner (1:00)
      desc: 'Inspeção de segurança em vasos de pressão, caldeiras, tubulações e tanques conforme a NR-13 e normas internacionais aplicáveis.',
      topics: [
        'Inspeção inicial, periódica e extraordinária',
        'Elaboração de prontuários e PAR',
        'Cálculo de pressão máxima de trabalho (PMTA)',
        'Recomendações para adequação normativa'
      ],
      image: './assets/Paginas/SOLUCOES/08-adequacao-normativa/S2 CARD/endcontrol-inspecao-altura-nr35-escada-tanque-industrial.webp',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>`
    },
    {
      id: 7,
      title: '8. Calibração de Instrumentos',
      shortTitle: '8. Calibração<br>de Instrumentos',
      ring: 'inner',
      angle: 0, // Right Inner (3:00)
      desc: 'Serviços de calibração de manômetros, termômetros, blocos padrão e instrumentação industrial com rastreabilidade RBC/INMETRO.',
      topics: [
        'Calibração de instrumentos de pressão e temperatura',
        'Emissão de certificados rastreáveis RBC',
        'Ajuste e manutenção preventiva de medidores',
        'Atendimento in-loco e laboratório'
      ],
      image: './assets/Paginas/SOLUCOES/09-calibracao-instrumentos/S2 CARD/endcontrol-calibracao-manometros-pressao-em-campo-nr13.webp',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l3-3"/><path d="M8 16a5 5 0 0 1 0-7"/></svg>`
    },
    {
      id: 8,
      title: '9. Trepanação (Hot Tapping)',
      shortTitle: '9. Trepanação<br>(Hot Tapping)',
      ring: 'inner',
      angle: 60, // Lower Right Inner (5:00)
      desc: 'Perfuração sob pressão em tubulações e dutos em operação, permitindo derivações e intervenções sem parada de produção.',
      topics: [
        'Perfuração em carga (Hot Tapping)',
        'Bloqueio temporário de tubulações (Line Stop)',
        'Soldagem de sapatas e trepanos',
        'Procedimentos operacionais de alta segurança'
      ],
      image: './assets/Paginas/SOLUCOES/10-hot-tapping/S2 CARD/trepanacao-hot-tapping-valvula-bloqueio.webp',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="3" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="21"/><line x1="3" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="21" y2="12"/></svg>`
    },
    {
      id: 9,
      title: '10. Certificação de Matéria-Prima',
      shortTitle: '10. Certificação<br>de Matéria-Prima',
      ring: 'inner',
      angle: 120, // Lower Left Inner (7:00)
      desc: 'Verificação e validação da conformidade de materiais metálicos e poliméricos por ensaios químicos, mecânicos e metalográficos.',
      topics: [
        'Análise química por espectrometria de emissão óptica',
        'Ensaios mecânicos de tração, impacto e dureza',
        'Análise metalográfica e caracterização de microestrutura',
        'Emissão de laudos de conformidade com normas'
      ],
      image: './assets/Paginas/SOLUCOES/11-certificacao-materia-prima/S2 CARD/endcontrol-laboratorio-ensaio-dureza-digimess-certificacao-materiais.webp',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`
    },
    {
      id: 10,
      title: '11. Consultoria e Assessoria Técnica',
      shortTitle: '11. Consultoria<br>e Assessoria<br>Técnica',
      ring: 'inner',
      angle: 180, // Left Inner (9:00)
      desc: 'Assessoria especializada para solução de problemas complexos de engenharia, falhas de componentes e otimização de processos.',
      topics: [
        'Análise de falhas de componentes e equipamentos',
        'Pareceres técnicos e perícias de engenharia',
        'Auditorias de processos e fornecedores',
        'Treinamentos e capacitação técnica'
      ],
      image: './assets/Paginas/SOLUCOES/12-consultoria-assessoria/S2 CARD/endcontrol-consultoria-tecnica-demonstracao-scanner-ultrassom-tubos.webp',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
    },
    {
      id: 11,
      title: '12. Elaboração de Projetos Mecânicos',
      shortTitle: '12. Elaboração<br>de Projetos<br>Mecânicos',
      ring: 'inner',
      angle: 240, // Upper Left Inner (11:00)
      desc: 'Desenvolvimento de projetos mecânicos, estruturais e de tubulação, com análises de elementos finitos e soluções customizadas.',
      topics: [
        'Projetos de tubulação e plantas industriais',
        'Análise por elementos finitos (FEA)',
        'Modelagem 3D e detalhamento técnico',
        'Projetos de modificação e retrofitting'
      ],
      image: './assets/Paginas/SOLUCOES/06-projetos-mecanicos/S2 CARD/endcontrol-equipe-escritorio-projetos-mecanicos-engenharia.webp',
      ctaText: 'Saiba Mais',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
    }
  ];

  const serviceRoutePaths = [
    '/5-solucao-gerenciamento-de-projetos.html',
    '/2-solucao-inspecao-em-obras-de-artes-especiais.html',
    '/3-solucao-ensaios-nao-destrutivos-ends.html',
    '/4-solucao-engenharia-de-soldagem.html',
    '/1-solucao-engenharia-de-integridade-estrutural.html',
    '/7-solucao-solucoes-tecnologicas-integradas.html',
    '/8-solucao-inspecao-e-adequacao-normativa.html',
    '/9-solucao-calibracao-de-instrumentos.html',
    '/10-solucao-trepanacao-hot-tapping.html',
    '/11-solucao-certificacao-de-materia-prima.html',
    '/12-solucao-consultoria-e-assessoria-tecnica.html',
    '/6-solucao-elaboracao-de-projetos-mecanicos.html'
  ];
  const solutionContentElement = document.getElementById('cms-public-solutions');
  let publishedSolutionOverrides = {};

  if (solutionContentElement) {
    try {
      publishedSolutionOverrides = JSON.parse(solutionContentElement.textContent || '{}');
    } catch (error) {
      console.error('[cms] Não foi possível ler os conteúdos publicados das soluções.', error);
    }
  }

  sourceServicesData.forEach((service, index) => {
    service.cmsRoutePath = serviceRoutePaths[index];
  });

  function escapeHtmlText(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character]);
  }

  function formatShortTitle(title, reference) {
    const words = title.trim().split(/\s+/).filter(Boolean);
    const referenceLineCount = (reference.match(/<br\s*\/?\s*>/gi) || []).length + 1;
    const lineCount = Math.min(referenceLineCount, words.length);
    let nextWord = 0;

    return Array.from({ length: lineCount }, (_, lineIndex) => {
      const linesRemaining = lineCount - lineIndex;
      const wordsRemaining = words.length - nextWord;
      const wordsForLine = Math.ceil(wordsRemaining / linesRemaining);
      const line = words.slice(nextWord, nextWord + wordsForLine).map(escapeHtmlText).join(' ');
      nextWord += wordsForLine;
      return line;
    }).join('<br>');
  }

  const serviceCategories = [
    { tag: 'INTEGRIDADE', category: 'INTEGRIDADE E CONFIABILIDADE', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` },
    { tag: 'OAE', category: 'INFRAESTRUTURA & ESTRUTURAS ESPECIAIS', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20"/><path d="M4 20v-4"/><path d="M8 20v-8"/><path d="M12 20V8"/><path d="M16 20v-8"/><path d="M20 20v-4"/><path d="M4 16l4-4 4 0 4 0 4 4"/><path d="M8 12l4-4 4 4"/></svg>` },
    { tag: 'END', category: 'INTEGRIDADE E CONFIABILIDADE', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M3 10h18M5 10v11M19 10v11M9 10v11M15 10v11M12 2l10 5H2l10-5z"/></svg>` },
    { tag: 'SOLDAGEM', category: 'QUALIFICAÇÃO & CONFORMIDADE', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/></svg>` },
    { tag: 'GESTÃO', category: 'GESTÃO & GOVERNANÇA TÉCNICA', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/></svg>` },
    { tag: 'PROJETOS', category: 'ENGENHARIA MECÂNICA & MODELAGEM', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>` },
    { tag: 'TECNOLOGIA', category: 'INOVAÇÃO & DIAGNÓSTICO', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>` },
    { tag: 'NR-13', category: 'CONFORMIDADE & NORMAS REGULAMENTADORAS', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>` },
    { tag: 'CALIBRAÇÃO', category: 'METROLOGIA & RASTREABILIDADE RBC', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l3-3"/><path d="M8 16a5 5 0 0 1 0-7"/></svg>` },
    { tag: 'HOT TAPPING', category: 'INTERVENÇÃO EM CARGA', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="3" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="21"/></svg>` },
    { tag: 'MATERIAIS', category: 'CONTROLE DE QUALIDADE & LABORATÓRIO', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>` },
    { tag: 'CONSULTORIA', category: 'ASSESSORIA TÉCNICA ESPECIALIZADA', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>` }
  ];

  const defaultServiceOrder = [4, 1, 2, 3, 0, 11, 5, 6, 7, 8, 9, 10];
  const orderElement = document.getElementById('cms-home-service-order');
  const publishedRoutesElement = document.getElementById('cms-published-routes');
  let configuredServiceOrder = null;
  let publishedRoutes = null;

  if (orderElement) {
    try {
      const candidate = JSON.parse(orderElement.textContent || 'null');
      if (Array.isArray(candidate) && candidate.length === sourceServicesData.length &&
        candidate.every(id => Number.isInteger(id) && id >= 0 && id < sourceServicesData.length) &&
        new Set(candidate).size === sourceServicesData.length) {
        configuredServiceOrder = candidate;
      }
    } catch (error) {
      console.error('[cms] Não foi possível ler a ordem das soluções da Home.', error);
    }
  }

  if (publishedRoutesElement) {
    try {
      const candidate = JSON.parse(publishedRoutesElement.textContent || 'null');
      if (Array.isArray(candidate) && candidate.every(route => typeof route === 'string' && route.startsWith('/'))) {
        publishedRoutes = new Set(candidate);
      }
    } catch (error) {
      console.error('[cms] Não foi possível ler as páginas publicadas.', error);
    }
  }

  const serviceOrder = (configuredServiceOrder || defaultServiceOrder).filter(sourceIndex => {
    const route = serviceRoutePaths[sourceIndex];
    return !publishedRoutes || publishedRoutes.has(route);
  });
  const serviceCategoryBySourceIndex = new Map(defaultServiceOrder.map((sourceIndex, index) => [sourceIndex, serviceCategories[index]]));
  const serviceIconBySourceIndex = new Map(defaultServiceOrder.map((sourceIndex, index) => [
    sourceIndex,
    ['shield', 'landmark', 'scan-line', 'flame', 'clipboard-list', 'share-2', 'file-text', 'gauge', 'crosshair', 'award', 'message-square', 'settings'][index]
  ]));
  if (serviceOrder.length === 0) {
    const solutionsSection = document.getElementById('solucoes');
    if (solutionsSection) solutionsSection.hidden = true;
    return;
  }

  const highlightCardElement = document.getElementById('highlightCard');
  let homeSolutionCardsByRoute = new Map();
  const rawSolutionsCardsAttr = highlightCardElement?.getAttribute('data-cms-solutions-cards');
  if (rawSolutionsCardsAttr) {
    try {
      const parsedCards = JSON.parse(rawSolutionsCardsAttr);
      if (Array.isArray(parsedCards)) {
        parsedCards.forEach(item => {
          if (item && typeof item.routePath === 'string') {
            homeSolutionCardsByRoute.set(item.routePath, item);
          }
        });
      }
    } catch (error) {
      console.error('[cms] Não foi possível ler os cards das soluções da Home.', error);
    }
  }

  const RING_SIZE = 6;
  const servicesData = serviceOrder.map((sourceIndex, stepIndex) => {
    const sourceService = sourceServicesData[sourceIndex];
    const ringIndex = stepIndex < RING_SIZE ? 0 : 1;
    const cardOverride = homeSolutionCardsByRoute.get(sourceService.cmsRoutePath);
    const publishedContent = publishedSolutionOverrides[sourceService.cmsRoutePath];
    const publishedTitle = typeof publishedContent?.title === 'string' ? publishedContent.title.trim() : '';
    const originalTitle = sourceService.title.replace(/^\d+\.\s*/, '');
    const cardTitleOverride = typeof cardOverride?.title === 'string' ? cardOverride.title.trim() : '';
    const title = (cardTitleOverride || publishedTitle || originalTitle).replace(/^\d+\.\s*/, '');
    const shortTitle = (cardTitleOverride || publishedTitle)
      ? formatShortTitle(title, sourceService.shortTitle)
      : sourceService.shortTitle.replace(/^\d+\.\s*/, '');
    const desc = (typeof cardOverride?.desc === 'string' && cardOverride.desc.trim())
      ? cardOverride.desc.trim()
      : (typeof publishedContent?.summary === 'string' && publishedContent.summary.trim()
        ? publishedContent.summary.trim()
        : sourceService.desc);
    const topics = Array.isArray(cardOverride?.topics) && cardOverride.topics.length > 0
      ? cardOverride.topics.map(t => String(t))
      : [...sourceService.topics];
    const cardImageOverride = typeof cardOverride?.image === 'string' && cardOverride.image.trim()
      ? cardOverride.image.trim()
      : '';
    const image = cardImageOverride || (typeof publishedContent?.imageUrl === 'string'
      && (publishedContent.imageUrl === '/assets/cms/empty-image.svg' || /^\/media\/[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(?:jpe?g|png|webp|gif|avif)$/i.test(publishedContent.imageUrl))
      ? publishedContent.imageUrl
      : sourceService.image);
    const imageAlt = (typeof cardOverride?.imageAlt === 'string' && cardOverride.imageAlt.trim())
      ? cardOverride.imageAlt.trim()
      : (typeof publishedContent?.imageAltText === 'string' && publishedContent.imageAltText.trim()
        ? publishedContent.imageAltText.trim()
        : title);
    const objectPosition = typeof cardOverride?.objectPosition === 'string' ? cardOverride.objectPosition : '';
    const meta = serviceCategoryBySourceIndex.get(sourceIndex) || { tag: 'END', category: 'INTEGRIDADE E CONFIABILIDADE', icon: '' };
    const tag = (typeof cardOverride?.tag === 'string' && cardOverride.tag.trim()) ? cardOverride.tag.trim() : meta.tag;
    const category = (typeof cardOverride?.category === 'string' && cardOverride.category.trim()) ? cardOverride.category.trim() : meta.category;
    const ctaText = (typeof cardOverride?.ctaText === 'string' && cardOverride.ctaText.trim()) ? cardOverride.ctaText.trim() : sourceService.ctaText;

    return {
      ...sourceService,
      tag,
      category,
      categoryIcon: meta.icon,
      iconName: serviceIconBySourceIndex.get(sourceIndex) || 'shield',
      id: stepIndex,
      title,
      shortTitle,
      desc,
      topics,
      ctaText,
      image,
      imageAlt,
      objectPosition,
      url: sourceService.cmsRoutePath.replace(/^\/+/, ''),
      ring: ringIndex === 0 ? 'outer' : 'inner',
      // Inner ring is staggered 30deg from the outer ring (see the source
      // data angles: outer -90/-30/30..., inner -60/0/60...), otherwise
      // inner nodes line up radially behind outer ones.
      angle: ringIndex === 0
        ? -90 + stepIndex * 60
        : -60 + (stepIndex - RING_SIZE) * 60
    };
  });

  const RADAR_CONFIG = Object.freeze({
    transitionDuration: 1600,
    autoAdvanceInterval: 5000,
    hoverResumeDelay: 2000,
    manualResumeDelay: 10000,
    approachStartRatio: 0.56,
    easing: 'cubic-bezier(0.45, 0, 0.2, 1)'
  });

  servicesData.forEach((service, stepIndex) => {
    service.stepIndex = stepIndex;
    service.ringIndex = stepIndex < RING_SIZE ? 0 : 1;
    service.positionInRing = stepIndex % RING_SIZE;
  });

  const cardImage = document.getElementById('cardImage');
  const cardTitle = document.getElementById('cardTitle');
  const cardDesc = document.getElementById('cardDesc');
  const cardList = document.getElementById('cardList');
  const cardCta = document.getElementById('cardCta');
  const cardCounter = document.getElementById('cardCounter');
  const cardImageTag = document.getElementById('cardImageTag');
  const cardCategoryLabel = document.getElementById('cardCategoryLabel');
  const cardCategoryIcon = document.getElementById('cardCategoryIcon');
  const highlightCard = document.getElementById('highlightCard');
  const cardProgress = document.getElementById('cardProgress');
  const solutionsMainContent = document.querySelector('.solucoes-main-content');
  const radarCardConnector = document.getElementById('radarCardConnector');
  const radarCardConnectorPath = document.getElementById('radarCardConnectorPath');
  const radarNodesLayer = document.getElementById('radarNodesLayer');
  const radarConnectionsLayer = document.getElementById('radarConnectionsLayer');
  const orbitalDiagram = document.getElementById('orbitalDiagram');
  const orbitalCenterLogo = document.querySelector('.orbital-center-logo');
  const radarSweep = document.getElementById('radarSweep');
  const RadarProgress = window.RadarProgress;

  if (!cardImage || !cardTitle || !cardDesc || !cardList || !cardCta || !highlightCard || !cardProgress || !radarConnectionsLayer || !orbitalDiagram || !orbitalCenterLogo || !radarSweep || !RadarProgress) {
    return;
  }

  // Render 12 Service Nodes dynamically with exact polar coordinates
  const nodesContainer = radarNodesLayer || orbitalDiagram;
  nodesContainer.innerHTML = ''; // Clean slate

  servicesData.forEach((s, index) => {
    const nodeEl = document.createElement('div');
    // Compact radar geometry: smaller rings keep the card and diagram balanced.
    const ringRadiusPercent = s.ringIndex === 0 ? 45 : 26;
    const angleRad = (s.angle * Math.PI) / 180;
    const leftPercent = 50 + ringRadiusPercent * Math.cos(angleRad);
    const topPercent = 50 + ringRadiusPercent * Math.sin(angleRad);

    const labelPlacement = RadarProgress.getLabelPlacement(s.angle);
    nodeEl.className = 'service-node node-ring-' + s.ring +
      ' label-pos-' + labelPlacement + ' label-ring-' + s.ring;
    nodeEl.id = `node-${index}`;
    nodeEl.dataset.index = index;
    nodeEl.dataset.step = String(index + 1);
    nodeEl.dataset.angle = String(s.angle);
    nodeEl.dataset.ring = s.ring;
    nodeEl.dataset.tooltip = s.title;
    nodeEl.title = s.title;
    nodeEl.setAttribute('role', 'button');
    nodeEl.setAttribute('tabindex', '0');
    nodeEl.setAttribute('aria-label', s.title);
    nodeEl.style.left = `${leftPercent}%`;
    nodeEl.style.top = `${topPercent}%`;

    const labelLines = s.shortTitle.split('<br>').map(line => `<span class="label-line">${line}</span>`).join('');

    nodeEl.innerHTML = `
      <div class="service-node-icon">
        <i class="service-node-lucide" data-lucide="${s.iconName}" aria-hidden="true"></i>
      </div>
      <span class="service-node-label">${labelLines}</span>
    `;

    nodesContainer.appendChild(nodeEl);
  });

  const serviceNodes = document.querySelectorAll('.service-node');

  function updateRadarCardConnector(index = selectedIndex) {
    if (!radarCardConnector || !radarCardConnectorPath || !solutionsMainContent) return;

    if (window.innerWidth < 992) {
      radarCardConnector.classList.remove('is-visible');
      return;
    }

    const outerCircle = orbitalDiagram.querySelector('.radar-circle-outer');
    const card = document.getElementById('highlightCard');
    if (!outerCircle || !card || !servicesData[index]) {
      radarCardConnector.classList.remove('is-visible');
      return;
    }

    const containerRect = solutionsMainContent.getBoundingClientRect();
    const circleRect = outerCircle.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const circleCenterX = circleRect.left + circleRect.width / 2;
    const circleCenterY = circleRect.top + circleRect.height / 2;
    const circleRadius = Math.min(circleRect.width, circleRect.height) / 2;
    // O conector é estrutural e permanece fixo; somente o conteúdo do card muda.
    const circlePointX = circleCenterX + circleRadius;
    const circlePointY = circleCenterY;
    const cardIsRight = cardRect.left >= circlePointX;
    const startX = circlePointX - containerRect.left;
    const endX = (cardIsRight ? cardRect.left : cardRect.right) - containerRect.left;
    const startY = circlePointY - containerRect.top;
    const endY = cardRect.top + cardRect.height / 2 - containerRect.top;
    const width = Math.max(containerRect.width, 1);
    const height = Math.max(containerRect.height, 1);

    radarCardConnector.setAttribute('viewBox', `0 0 ${width} ${height}`);
    radarCardConnectorPath.setAttribute(
      'd',
      `M ${startX.toFixed(2)} ${startY.toFixed(2)} L ${endX.toFixed(2)} ${endY.toFixed(2)}`
    );

    const connectorDot = document.getElementById('radarConnectorNodeDot');
    if (connectorDot) {
      const dotProgress = 0.68;
      const dotX = startX + (endX - startX) * dotProgress;
      const dotY = startY + (endY - startY) * dotProgress;
      connectorDot.setAttribute('cx', dotX.toFixed(2));
      connectorDot.setAttribute('cy', dotY.toFixed(2));
    }

    radarCardConnector.classList.toggle('is-visible', endX > startX + 8);
  }

  const labelPlacementClasses = [
    'label-pos-left',
    'label-pos-right',
    'label-pos-top',
    'label-pos-bottom'
  ];

  function setLabelPlacement(node, placement) {
    labelPlacementClasses.forEach(className => node.classList.remove(className));
    node.classList.add('label-pos-' + placement);
  }

  function adjustLabelPlacements() {
    serviceNodes.forEach((node, index) => {
      const service = servicesData[index];
      const preferredPlacement = RadarProgress.getLabelPlacement(service.angle);
      setLabelPlacement(node, preferredPlacement);
    });
  }

  adjustLabelPlacements();
  window.requestAnimationFrame(adjustLabelPlacements);

  let measuredAngles = servicesData.map(service => RadarProgress.normalizeAngle(service.angle + 90));
  let measuredRadii = servicesData.map(service => {
    if (service.angle === -90 && service.ringIndex === 0) return 146;
    return service.ringIndex === 0 ? 190 : 110;
  });

  function measureRadarMetrics() {
    const centerRect = orbitalCenterLogo.getBoundingClientRect();
    const diagramRect = orbitalDiagram.getBoundingClientRect();
    const width = diagramRect.width || orbitalDiagram.offsetWidth || 500;
    const height = diagramRect.height || orbitalDiagram.offsetHeight || 500;
    const center = {
      x: (centerRect.left && centerRect.right) ? (centerRect.left + centerRect.width / 2) : (diagramRect.left + width / 2),
      y: (centerRect.top && centerRect.bottom) ? (centerRect.top + centerRect.height / 2) : (diagramRect.top + height / 2)
    };
    const centerLogoRadius = Math.max(centerRect.width || 140, centerRect.height || 140) / 2;
    const maxRadius = Math.min(width, height) * 0.45;

    measuredAngles = [];
    measuredRadii = [];

    serviceNodes.forEach((node, index) => {
      const icon = node.querySelector('.service-node-icon');
      const label = node.querySelector('.service-node-label');
      const iconRect = icon?.getBoundingClientRect() || node.getBoundingClientRect();
      const angle = RadarProgress.getDomAngle(center, {
        x: iconRect.left + iconRect.width / 2,
        y: iconRect.top + iconRect.height / 2
      });

      const targets = [iconRect];
      if (label) {
        targets.push(label.getBoundingClientRect());
      }

      let safeRadius = RadarProgress.getSafeSweepRadius(center, targets, {
        safetyGap: 16,
        minRadius: centerLogoRadius + 10,
        maxRadius
      });

      // Strict boundary protection for Item 0 (12:00 position with label below icon):
      // The beam must NEVER cross or pass behind the label / title
      const service = servicesData[index];
      if (service.angle === -90 && service.ringIndex === 0) {
        const theoreticalMax = Math.min(width, height) * 0.28;
        if (!safeRadius || safeRadius > theoreticalMax || !Number.isFinite(safeRadius)) {
          safeRadius = theoreticalMax;
        }
      }

      node.dataset.angle = angle.toFixed(2);
      node.dataset.radius = safeRadius.toFixed(2);
      servicesData[index].measuredAngle = angle;
      servicesData[index].measuredRadius = safeRadius;

      measuredAngles.push(angle);
      measuredRadii.push(safeRadius);
    });

    return { measuredAngles, measuredRadii };
  }

  function measureRadarAngles() {
    return measureRadarMetrics().measuredAngles;
  }

  function polarPoint(service) {
    const radiusPercent = service.ringIndex === 0 ? 45 : 26;
    const radius = radiusPercent * 5;
    const angleRad = (service.angle * Math.PI) / 180;

    return {
      x: 250 + radius * Math.cos(angleRad),
      y: 250 + radius * Math.sin(angleRad),
      radius
    };
  }

  function polarPointAt(service, angle) {
    const point = polarPoint(service);
    const angleRad = (angle * Math.PI) / 180;

    return {
      x: 250 + point.radius * Math.cos(angleRad),
      y: 250 + point.radius * Math.sin(angleRad)
    };
  }

  function getConnectionInsetDegrees(service) {
    const point = polarPoint(service);
    const icon = serviceNodes[service.stepIndex]?.querySelector('.service-node-icon');
    const centerRect = orbitalDiagram.getBoundingClientRect();
    const iconDiameter = icon
      ? Math.max(icon.getBoundingClientRect().width, icon.getBoundingClientRect().height)
      : 46;
    const viewBoxScale = Math.max(centerRect.width, centerRect.height, 1) / 500;
    return RadarProgress.getConnectionInsetDegrees({
      iconDiameter,
      viewBoxScale,
      ringRadius: point.radius
    });
  }

  function getRadarArcGeometry(from, to) {
    // Conecta o traçado ao centro dos ícones; a camada dos ícones cobre a ponta.
    const angles = RadarProgress.getSafeArcAngles(from.angle, to.angle, {
      insetDegrees: 0
    });
    const start = polarPointAt(from, angles.startAngle);
    const end = polarPointAt(to, angles.endAngle);
    const radius = polarPoint(from).radius.toFixed(2);

    return {
      d: `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`,
      start,
      end
    };
  }

  const radarSvg = document.querySelector('.radar-trail-svg');
  const radarGradientDefs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  radarSvg?.prepend(radarGradientDefs);

  function createConnectionGradient(connection, state) {
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    const gradientId = 'radar-connection-gradient-' +
      connection.fromStepIndex + '-' + connection.toStepIndex;
    const existingGradient = document.getElementById(gradientId);
    if (existingGradient) return 'url(#' + gradientId + ')';

    const stops = RadarProgress.getConnectionGradientStops(0.82);
    const vector = RadarProgress.getConnectionGradientVector(
      connection.gradientStart,
      connection.gradientEnd
    );

    gradient.setAttribute('id', gradientId);
    gradient.setAttribute('x1', String(vector.x1));
    gradient.setAttribute('y1', String(vector.y1));
    gradient.setAttribute('x2', String(vector.x2));
    gradient.setAttribute('y2', String(vector.y2));
    gradient.setAttribute('gradientUnits', vector.gradientUnits);

    stops.forEach(([offset, opacity]) => {
      const stop = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
      stop.setAttribute('offset', offset);
      stop.setAttribute('stop-color', '#0070e0');
      stop.setAttribute('stop-opacity', opacity);
      gradient.appendChild(stop);
    });

    radarGradientDefs?.appendChild(gradient);
    return 'url(#' + gradientId + ')';
  }

  const connectionDefinitions = RadarProgress.buildConnections(servicesData);
  const connectionElements = connectionDefinitions.map(connection => {
    const from = servicesData[connection.fromStepIndex];
    const to = servicesData[connection.toStepIndex];
    const geometry = getRadarArcGeometry(from, to);
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');

    path.setAttribute('class', 'radar-connection is-future');
    path.setAttribute('d', geometry.d);
    path.setAttribute('pathLength', '1');
    path.dataset.from = String(connection.fromStepIndex);
    path.dataset.to = String(connection.toStepIndex);
    path.dataset.ring = String(connection.ringIndex);
    path.dataset.closing = String(connection.isClosing);
    path.dataset.gradientId = 'radar-connection-gradient-' +
      connection.fromStepIndex + '-' + connection.toStepIndex;
    radarConnectionsLayer.appendChild(path);

    return {
      ...connection,
      path,
      gradientStart: geometry.start,
      gradientEnd: geometry.end
    };
  });

  function getConnectionForTarget(index) {
    const incomingConnection = connectionElements.find(connection =>
      connection.toStepIndex === index && !connection.isClosing
    );

    if (incomingConnection) return incomingConnection;

    return connectionElements.find(connection =>
      connection.isClosing && connection.fromStepIndex === activeIndex
    ) || null;
  }

  function clearConnectionLoading() {
    connectionElements.forEach(connection => {
      connection.path.classList.remove('is-loading');
      connection.path.style.removeProperty('--radar-loading-duration');
    });
    delete orbitalDiagram.dataset.loadingStep;
  }

  function setConnectionLoading(index, duration = RADAR_CONFIG.autoAdvanceInterval) {
    clearConnectionLoading();

    const loadingConnection = getConnectionForTarget(index);
    if (!loadingConnection) return false;

    loadingConnection.path.style.setProperty('--radar-loading-duration', `${Math.max(0, duration)}ms`);
    loadingConnection.path.classList.add('is-loading');
    orbitalDiagram.dataset.loadingStep = String(index + 1);
    return true;
  }

  function setNextConnectionLoading(duration = RADAR_CONFIG.autoAdvanceInterval) {
    return setConnectionLoading((activeIndex + 1) % servicesData.length, duration);
  }

  // Build card progress dots
  cardProgress.innerHTML = '';
  servicesData.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'card-progress-dot';
    dot.dataset.index = i;
    dot.setAttribute('type', 'button');
    dot.setAttribute('aria-label', `Selecionar solução ${i + 1}`);
    dot.addEventListener('click', () => { goToService(i); handleManualInteraction(); });
    cardProgress.appendChild(dot);
  });
  const progressDots = document.querySelectorAll('.card-progress-dot');

  const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
  const arrowSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;

  // Default active index = 0 ("1. Engenharia de Integridade Estrutural")
  let activeIndex = 0;
  let selectedIndex = activeIndex;
  let cycleTimer = null;
  let resumeTimer = null;
  let approachTimer = null;
  let sweepAnimation = null;
  let sweepTargetIndex = null;
  let currentSweepAngle = measuredAngles[activeIndex];
  let autoPlayEnabled = true;
  let resizeFrame = null;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isTransitioning = false;

  // Interaction and pause state management
  let isHovered = false;
  let manualPauseUntil = 0;
  let isRadarVisible = true;
  const isInlineEditing = () => document.documentElement.dataset.ecIeEditing === 'true';

  function syncEditablePrimarySlide() {
    if (!servicesData[0]) return;
    if (highlightCard.hasAttribute('data-ec-solutions-key') || highlightCard.hasAttribute('data-cms-solutions-cards')) return;
    const currentSrc = cardImage.getAttribute('src');
    if (currentSrc) servicesData[0].image = currentSrc;
    if (cardImage.alt) servicesData[0].imageAlt = cardImage.alt;
    servicesData[0].objectPosition = cardImage.style.objectPosition || '';
    if (cardTitle?.textContent?.trim()) servicesData[0].title = cardTitle.textContent.trim();
    if (cardDesc?.textContent?.trim()) servicesData[0].desc = cardDesc.textContent.trim();
    if (cardImageTag?.textContent?.trim()) servicesData[0].tag = cardImageTag.textContent.trim();
    if (cardCategoryLabel?.textContent?.trim()) servicesData[0].category = cardCategoryLabel.textContent.trim();
  }

  function updateRadarStates(displayIndex = activeIndex) {
    const progressState = RadarProgress.getProgressState(servicesData, displayIndex);
    orbitalDiagram.dataset.currentStep = String(displayIndex + 1);

    serviceNodes.forEach((node, index) => {
      const state = progressState.nodes[index].state;

      node.classList.toggle('is-completed', state === 'completed');
      node.classList.toggle('is-active', state === 'active');
      node.classList.toggle('is-next', state === 'next');
      node.classList.toggle('is-inactive', state === 'inactive');

      if (state === 'active') {
        node.setAttribute('aria-current', 'true');
        node.setAttribute('aria-pressed', 'true');
      } else {
        node.removeAttribute('aria-current');
        node.setAttribute('aria-pressed', 'false');
      }
    });

    connectionElements.forEach((connection, index) => {
      const state = RadarProgress.getConnectionVisualState(
        progressState.connections[index],
        displayIndex
      );
      connection.path.classList.toggle('is-completed', state === 'completed');
      connection.path.classList.toggle('is-current', state === 'current');
      connection.path.classList.toggle('is-future', state === 'future');
      connection.path.setAttribute('stroke', createConnectionGradient(connection, state));
    });
  }

  function updatePagination(index) {
    progressDots.forEach((d, i) => {
      const isCurrent = i === index;
      d.classList.toggle('active', isCurrent);
      if (isCurrent) {
        d.setAttribute('aria-current', 'true');
      } else {
        d.removeAttribute('aria-current');
      }
    });
  }

  function updateSelectedNode(index) {
    serviceNodes.forEach((node, nodeIndex) => {
      node.classList.toggle('is-selected', nodeIndex === index);
    });
  }

  const topicIcons = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12h2l1-3 2 6 1.5-3H16"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="3" x2="12" y2="9"/><line x1="12" y1="15" x2="12" y2="21"/><line x1="4.22" y1="7.5" x2="9.42" y2="10.5"/><line x1="14.58" y1="13.5" x2="19.78" y2="16.5"/><line x1="4.22" y1="16.5" x2="9.42" y2="13.5"/><line x1="14.58" y1="10.5" x2="19.78" y2="7.5"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="17" y1="5" x2="17" y2="19"/><line x1="7" y1="5" x2="7" y2="19"/><line x1="22" y1="9" x2="22" y2="15"/><line x1="2" y1="9" x2="2" y2="15"/></svg>`
  ];

  function renderCardContent(data, index) {
    highlightCard.dataset.activeSolutionRoute = data.cmsRoutePath || '';
    if (cardImage.dataset.ecRepositioning !== 'true') {
      if (cardImage.getAttribute('src') !== data.image) cardImage.src = data.image;
      cardImage.alt = data.image === '/assets/cms/empty-image.svg' ? '' : data.imageAlt || data.title;
      cardImage.style.objectPosition = data.objectPosition || '';
    }
    cardImage.dataset.ecSolImage = data.cmsRoutePath || '';

    if (cardTitle.dataset.ecInlineActive !== 'true') {
      cardTitle.textContent = data.title;
    }
    cardTitle.dataset.ecSolField = 'title';

    if (cardDesc.dataset.ecInlineActive !== 'true') {
      cardDesc.textContent = data.desc;
    }
    cardDesc.dataset.ecSolField = 'desc';

    if (cardImageTag) {
      if (cardImageTag.dataset.ecInlineActive !== 'true') {
        cardImageTag.textContent = data.tag || 'END';
      }
      cardImageTag.dataset.ecSolField = 'tag';
    }
    if (cardCategoryLabel) {
      if (cardCategoryLabel.dataset.ecInlineActive !== 'true') {
        cardCategoryLabel.textContent = data.category || 'INTEGRIDADE E CONFIABILIDADE';
      }
      cardCategoryLabel.dataset.ecSolField = 'category';
    }
    if (cardCategoryIcon && data.categoryIcon) cardCategoryIcon.innerHTML = data.categoryIcon;

    const activeTopicEl = cardList.querySelector('[data-ec-inline-active="true"]');
    if (!activeTopicEl) {
      cardList.innerHTML = data.topics.map((t, i) =>
        `<li data-ec-sol-topic-row="${i}"><span class="card-list-icon">${topicIcons[i % topicIcons.length]}</span><span class="card-list-text" data-ec-sol-field="topic" data-ec-sol-topic-idx="${i}">${escapeHtmlText(t)}</span></li>`
      ).join('');
    }

    const activeCtaEl = cardCta.querySelector('[data-ec-inline-active="true"]');
    if (!activeCtaEl) {
      cardCta.innerHTML = `<span class="card-cta-label" data-ec-sol-field="ctaText">${escapeHtmlText(data.ctaText)}</span> ${arrowSvg}`;
    }
    cardCta.href = data.url || '1-solucao-engenharia-de-integridade-estrutural.html';
    window.requestAnimationFrame(() => updateRadarCardConnector(index));
    window.dispatchEvent(new CustomEvent('ec-solucoes-slide-change', {
      detail: { routePath: data.cmsRoutePath || '', index }
    }));
  }

  function updateCard(index, animate = true) {
    const data = servicesData[index];
    const totalCount = servicesData.length;
    const formattedCounter = `${String(index + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`;

    if (cardCounter) {
      cardCounter.textContent = formattedCounter;
    }

    if (animate && !isTransitioning) {
      isTransitioning = true;
      highlightCard.classList.add('is-transitioning');
      cardImage.style.transition = 'opacity 0.2s ease';
      cardImage.style.opacity = '0.3';
      setTimeout(() => {
        renderCardContent(data, index);
        const onReady = () => {
          cardImage.style.opacity = '1';
          setTimeout(() => {
            highlightCard.classList.remove('is-transitioning');
            isTransitioning = false;
          }, 60);
        };
        cardImage.onload = onReady;
        if (cardImage.complete) onReady();
      }, 260);
    } else {
      renderCardContent(data, index);
    }
  }

  highlightCard.__ecUpdateSolutionCards = function (items) {
    if (!Array.isArray(items)) return;
    const byRoute = new Map(items.filter(it => it && typeof it.routePath === 'string').map(it => [it.routePath, it]));
    servicesData.forEach((service, idx) => {
      const override = byRoute.get(service.cmsRoutePath);
      if (!override) return;
      if (typeof override.tag === 'string' && override.tag.trim()) service.tag = override.tag.trim();
      if (typeof override.category === 'string' && override.category.trim()) service.category = override.category.trim();
      if (typeof override.title === 'string' && override.title.trim()) {
        service.title = override.title.trim();
        service.shortTitle = formatShortTitle(service.title, sourceServicesData[serviceOrder[idx]]?.shortTitle || service.shortTitle);
        const nodeEl = serviceNodes[idx];
        if (nodeEl) {
          nodeEl.dataset.tooltip = service.title;
          nodeEl.title = service.title;
          nodeEl.setAttribute('aria-label', service.title);
          const labelSpan = nodeEl.querySelector('.service-node-label');
          if (labelSpan) {
            labelSpan.innerHTML = service.shortTitle.split('<br>').map(line => `<span class="label-line">${line}</span>`).join('');
          }
        }
      }
      if (typeof override.desc === 'string' && override.desc.trim()) service.desc = override.desc.trim();
      if (Array.isArray(override.topics) && override.topics.length > 0) service.topics = override.topics.map(t => String(t));
      if (typeof override.ctaText === 'string' && override.ctaText.trim()) service.ctaText = override.ctaText.trim();
      if (typeof override.image === 'string' && override.image.trim()) service.image = override.image.trim();
      if (typeof override.imageAlt === 'string') service.imageAlt = override.imageAlt;
      service.objectPosition = typeof override.objectPosition === 'string' ? override.objectPosition : '';
    });
    const currentIdx = Number.isInteger(selectedIndex) ? selectedIndex : activeIndex;
    if (servicesData[currentIdx]) {
      renderCardContent(servicesData[currentIdx], currentIdx);
    }
  };

  function previewService(index) {
    if (!Number.isInteger(index) || index < 0 || index >= servicesData.length) return;
    if (activeIndex === 0 && index !== 0) {
      syncEditablePrimarySlide();
    }

    selectedIndex = index;
    updateSelectedNode(index);
    updateRadarStates(index);
    updatePagination(index);
    updateCard(index, true);
    window.requestAnimationFrame(() => updateRadarCardConnector(index));
  }

  function clearTransientNodeStates(preserveConnectionLoading = false) {
    serviceNodes.forEach(node => {
      node.classList.remove('is-departing', 'is-approaching');
    });
    if (!preserveConnectionLoading) {
      clearConnectionLoading();
    }
    delete orbitalDiagram.dataset.targetStep;
  }

  function setSweepRadius(radius) {
    const numericRadius = Number(radius) || measuredRadii[activeIndex] || 0;
    if (numericRadius > 0) {
      radarSweep.style.setProperty('--sweep-radius', `${numericRadius.toFixed(2)}px`);
    }
  }

  function setSweepAngle(angle) {
    currentSweepAngle = Number(angle) || 0;
    radarSweep.style.transform = `rotate(${currentSweepAngle}deg)`;
  }

  function readRenderedSweepAngle() {
    const transform = window.getComputedStyle(radarSweep).transform;
    if (!transform || transform === 'none') return currentSweepAngle;

    const matrix = new DOMMatrixReadOnly(transform);
    let renderedAngle = RadarProgress.normalizeAngle(Math.atan2(matrix.b, matrix.a) * 180 / Math.PI);

    while (renderedAngle - currentSweepAngle > 180) renderedAngle -= 360;
    while (renderedAngle - currentSweepAngle < -180) renderedAngle += 360;
    return renderedAngle;
  }

  function stopSweepAtCurrentPosition() {
    if (!sweepAnimation) return;

    const renderedAngle = readRenderedSweepAngle();
    const animationToCancel = sweepAnimation;
    sweepAnimation = null;
    animationToCancel.cancel();
    setSweepAngle(renderedAngle);
  }

  function commitService(index) {
    activeIndex = index;
    selectedIndex = index;
    updateSelectedNode(index);
    sweepTargetIndex = null;
    clearTimeout(approachTimer);
    clearTransientNodeStates();
    if (measuredRadii[activeIndex] > 0) {
      setSweepRadius(measuredRadii[activeIndex]);
    }
    updateRadarStates();
    updatePagination(activeIndex);
    updateCard(activeIndex, true);
    window.requestAnimationFrame(() => updateRadarCardConnector(activeIndex));

    if (autoPlayEnabled && !isInlineEditing() && !isHovered && performance.now() >= manualPauseUntil && !reducedMotionQuery.matches) {
      scheduleNextSweep();
    }
  }

  function moveSweepTo(index, direction = 'nearest', isAutomatic = false) {
    if (!Number.isInteger(index) || index < 0 || index >= servicesData.length) return;
    if (index === activeIndex && sweepTargetIndex === null) return;
    if (index === sweepTargetIndex) return;

    clearTimeout(cycleTimer);
    clearTimeout(approachTimer);
    stopSweepAtCurrentPosition();
    const keepScheduledLoading = isAutomatic && Boolean(
      getConnectionForTarget(index)?.path.classList.contains('is-loading')
    );
    clearTransientNodeStates(keepScheduledLoading);

    const targetRadius = measuredRadii[index];
    if (targetRadius > 0) {
      setSweepRadius(targetRadius);
    }

    if (reducedMotionQuery.matches) {
      setSweepAngle(measuredAngles[index]);
      commitService(index);
      return;
    }

    if (!keepScheduledLoading) {
      setConnectionLoading(index, RADAR_CONFIG.transitionDuration);
    }

    sweepTargetIndex = index;
    orbitalDiagram.dataset.targetStep = String(index + 1);
    serviceNodes[activeIndex]?.classList.add('is-departing');

    const fromAngle = currentSweepAngle;
    const toAngle = direction === 'forward'
      ? RadarProgress.getForwardAngle(fromAngle, measuredAngles[index])
      : direction === 'backward'
        ? RadarProgress.getBackwardAngle(fromAngle, measuredAngles[index])
        : RadarProgress.getNearestAngle(fromAngle, measuredAngles[index]);

    approachTimer = window.setTimeout(() => {
      serviceNodes[index]?.classList.add('is-approaching');
    }, RADAR_CONFIG.transitionDuration * RADAR_CONFIG.approachStartRatio);

    sweepAnimation = radarSweep.animate(
      [
        { transform: `rotate(${fromAngle}deg)` },
        { transform: `rotate(${toAngle}deg)` }
      ],
      {
        duration: RADAR_CONFIG.transitionDuration,
        easing: RADAR_CONFIG.easing,
        fill: 'forwards'
      }
    );

    sweepAnimation.onfinish = () => {
      const finishedAnimation = sweepAnimation;
      sweepAnimation = null;
      setSweepAngle(toAngle);
      finishedAnimation?.cancel();
      commitService(index);
    };
  }

  function goToService(index, direction = 'nearest') {
    if (!Number.isInteger(index) || index < 0 || index >= servicesData.length) return;
    if (activeIndex === 0 && index !== 0) {
      syncEditablePrimarySlide();
    }
    previewService(index);
    moveSweepTo(index, direction);
  }

  const prevService = () => {
    const navigationIndex = sweepTargetIndex ?? selectedIndex ?? activeIndex;
    const nextIdx = (navigationIndex - 1 + servicesData.length) % servicesData.length;
    goToService(nextIdx, 'backward');
    handleManualInteraction();
  };

  const nextService = () => {
    const navigationIndex = sweepTargetIndex ?? selectedIndex ?? activeIndex;
    const nextIdx = (navigationIndex + 1) % servicesData.length;
    goToService(nextIdx, 'forward');
    handleManualInteraction();
  };

  document.getElementById('cardSidePrev')?.addEventListener('click', prevService);
  document.getElementById('cardSideNext')?.addEventListener('click', nextService);
  document.getElementById('cardFooterPrev')?.addEventListener('click', prevService);
  document.getElementById('cardFooterNext')?.addEventListener('click', nextService);

  window.goToService = goToService;

  document.addEventListener('click', (e) => {
    const serviceLink = e.target.closest('[data-service-id]');
    if (serviceLink) {
      const serviceId = parseInt(serviceLink.dataset.serviceId, 10);
      if (!isNaN(serviceId)) {
        goToService(serviceId);
        handleManualInteraction();
      }
    }
  });

  function clearResumeTimer() {
    if (resumeTimer) {
      clearTimeout(resumeTimer);
      resumeTimer = null;
    }
  }

  function stopAutoPlay() {
    autoPlayEnabled = false;
    clearTimeout(cycleTimer);
    cycleTimer = null;
    clearConnectionLoading();
  }

  function scheduleNextSweep(
    delay = Math.max(0, RADAR_CONFIG.autoAdvanceInterval - RADAR_CONFIG.transitionDuration)
  ) {
    clearTimeout(cycleTimer);
    if (!autoPlayEnabled || isInlineEditing() || reducedMotionQuery.matches || sweepAnimation || isHovered) return;

    setNextConnectionLoading(RADAR_CONFIG.autoAdvanceInterval);

    cycleTimer = window.setTimeout(() => {
      if (isInlineEditing()) return;
      moveSweepTo((activeIndex + 1) % servicesData.length, 'forward', true);
    }, delay);
  }

  function startAutoPlay() {
    clearResumeTimer();
    stopAutoPlay();
    if (isInlineEditing() || reducedMotionQuery.matches || isHovered || !isRadarVisible) return;

    autoPlayEnabled = true;
    scheduleNextSweep();
  }

  function handleHoverEnter() {
    isHovered = true;
    stopAutoPlay();
    clearResumeTimer();
    stopSweepAtCurrentPosition();
    sweepTargetIndex = null;
    clearTransientNodeStates();
  }

  function handleHoverLeave() {
    isHovered = false;
    clearResumeTimer();
    if (isInlineEditing() || reducedMotionQuery.matches) return;

    const now = performance.now();
    const remainingManual = manualPauseUntil - now;
    const delay = remainingManual > 0
      ? Math.max(RADAR_CONFIG.hoverResumeDelay, remainingManual)
      : RADAR_CONFIG.hoverResumeDelay;

    resumeTimer = window.setTimeout(() => {
      resumeTimer = null;
      if (!isInlineEditing() && !isHovered && performance.now() >= manualPauseUntil) {
        startAutoPlay();
      }
    }, delay);
  }

  function handleManualInteraction() {
    manualPauseUntil = performance.now() + RADAR_CONFIG.manualResumeDelay;
    stopAutoPlay();
    clearResumeTimer();

    if (!isInlineEditing() && !isHovered && !reducedMotionQuery.matches) {
      resumeTimer = window.setTimeout(() => {
        resumeTimer = null;
        if (!isInlineEditing() && !isHovered && performance.now() >= manualPauseUntil) {
          startAutoPlay();
        }
      }, RADAR_CONFIG.manualResumeDelay);
    }
  }

  function pauseAutoPlay() {
    handleManualInteraction();
  }

  // Highlight Card hover pause / resume
  highlightCard.addEventListener('mouseenter', handleHoverEnter);
  highlightCard.addEventListener('mouseleave', handleHoverLeave);

  // Radar Nodes hover and click interactions
  serviceNodes.forEach(node => {
    node.addEventListener('click', () => {
      goToService(parseInt(node.dataset.index, 10));
      handleManualInteraction();
    });
    node.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      goToService(parseInt(node.dataset.index, 10));
      handleManualInteraction();
    });
        node.addEventListener('mouseenter', () => {
          handleHoverEnter();
          if (!isInlineEditing()) {
            goToService(parseInt(node.dataset.index, 10));
          }
        });
    node.addEventListener('mouseleave', handleHoverLeave);
  });

  // Orbital Center Logo hover pause / resume
  orbitalCenterLogo?.addEventListener('mouseenter', handleHoverEnter);
  orbitalCenterLogo?.addEventListener('mouseleave', handleHoverLeave);

  function refreshRadarMeasurements() {
    const wasAutoPlaying = autoPlayEnabled;
    clearTimeout(cycleTimer);
    clearTimeout(approachTimer);
    stopSweepAtCurrentPosition();
    sweepTargetIndex = null;
    clearTransientNodeStates();
    adjustLabelPlacements();
    measureRadarMetrics();
    setSweepAngle(measuredAngles[activeIndex]);
    if (measuredRadii[activeIndex] > 0) {
      setSweepRadius(measuredRadii[activeIndex]);
    }
    updateRadarCardConnector(selectedIndex);

    if (wasAutoPlaying && !isInlineEditing() && !isHovered && performance.now() >= manualPauseUntil && !reducedMotionQuery.matches) {
      autoPlayEnabled = true;
      scheduleNextSweep();
    }
  }

  function scheduleRadarMeasurement() {
    if (resizeFrame) cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = null;
      refreshRadarMeasurements();
    });
  }

  const radarResizeObserver = new ResizeObserver(scheduleRadarMeasurement);
  radarResizeObserver.observe(orbitalDiagram);
  window.addEventListener('resize', scheduleRadarMeasurement, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleRadarMeasurement);
  }

  reducedMotionQuery.addEventListener('change', event => {
    if (event.matches) {
      clearResumeTimer();
      stopAutoPlay();
      stopSweepAtCurrentPosition();
      clearTransientNodeStates();
      setSweepAngle(measuredAngles[activeIndex]);
      if (measuredRadii[activeIndex] > 0) {
        setSweepRadius(measuredRadii[activeIndex]);
      }
      updateRadarCardConnector(selectedIndex);
      return;
    }
    startAutoPlay();
  });

  syncEditablePrimarySlide();
  adjustLabelPlacements();
  measureRadarMetrics();
  setSweepAngle(measuredAngles[activeIndex]);
  if (measuredRadii[activeIndex] > 0) {
    setSweepRadius(measuredRadii[activeIndex]);
  }
  updateRadarStates();
  updatePagination(activeIndex);
  updateCard(activeIndex, false);
  serviceNodes[activeIndex]?.classList.add('is-selected');
  window.requestAnimationFrame(() => updateRadarCardConnector(activeIndex));
  if ('IntersectionObserver' in window) {
    const radarObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isRadarVisible = entry.isIntersecting;
        if (isRadarVisible) {
          if (!isInlineEditing() && !isHovered && performance.now() >= manualPauseUntil) {
            startAutoPlay();
          }
        } else {
          stopAutoPlay();
          stopSweepAtCurrentPosition();
        }
      });
    }, { threshold: 0.08 });
    radarObserver.observe(orbitalDiagram);
  } else {
    startAutoPlay();
  }

  new MutationObserver(() => {
    if (isInlineEditing()) {
      clearResumeTimer();
      stopAutoPlay();
      stopSweepAtCurrentPosition();
      sweepTargetIndex = null;
      clearTransientNodeStates();
      setSweepAngle(measuredAngles[activeIndex]);
    } else if (isRadarVisible && !isHovered && !reducedMotionQuery.matches) {
      startAutoPlay();
    }
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-ec-ie-editing']
  });

  window.RadarSweepController = Object.freeze({
    config: RADAR_CONFIG,
    get currentStep() { return activeIndex + 1; },
    get targetStep() { return sweepTargetIndex === null ? null : sweepTargetIndex + 1; },
    get angles() { return [...measuredAngles]; },
    get radii() { return [...measuredRadii]; },
    get isHovered() { return isHovered; },
    get isAutoPlayActive() { return autoPlayEnabled && !isHovered && performance.now() >= manualPauseUntil; },
    get remainingManualPause() { return Math.max(0, manualPauseUntil - performance.now()); },
    handleHoverEnter,
    handleHoverLeave,
    handleManualInteraction,
    startAutoPlay,
    stopAutoPlay
  });

  // CountUp animation for stats
  function animateCountUp(el) {
    const target = parseFloat(el.dataset.target),
      prefix = el.dataset.prefix || '',
      suffix = el.dataset.suffix || '',
      sep = el.dataset.separator || '',
      isDecimal = el.dataset.decimal === 'true';
    const duration = 2000,
      startTime = performance.now();
    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1),
        eased = 1 - Math.pow(1 - progress, 3);
      let current = eased * target,
        formatted;
      if (isDecimal) formatted = current.toFixed(1).replace('.', ',');
      else {
        const r = Math.round(current);
        formatted = sep ? r.toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep) : r.toString();
      }
      el.textContent = `${prefix}${formatted}${suffix}`;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const statsBar = document.getElementById('statsBar');
  if (statsBar) {
    const statsObserver = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target
              .querySelectorAll('.bar-stat-value')
              .forEach((el, i) => setTimeout(() => animateCountUp(el), i * 200));
            statsObserver.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    statsObserver.observe(statsBar);
  }

  servicesData.forEach(s => {
    const img = new Image();
    img.src = s.image;
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapSolutions, { once: true });
} else {
  bootstrapSolutions();
}
