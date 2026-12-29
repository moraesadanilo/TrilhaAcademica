export interface Subject {
  id: string;
  code: string;
  name: string;
  workload: number;
  modality: 'Presencial' | 'EAD' | 'Híbrida';
  description: string;
  prerequisites: Array<{ subjectId: string; relevance: string }>;
  professionalAreas: string[];
  professorIds: string[];
}

export interface Professor {
  id: string;
  name: string;
  title: string;
  department: string;
  subjectIds: string[];
  email: string;
}

export const PROFESSIONAL_AREAS = [
  'Desenvolvimento de Software',
  'Ciência de Dados e Machine Learning',
  'Redes e Infraestrutura',
  'Inteligência Artificial',
  'Gestão de Projetos de TI',
  'Segurança da Informação',
  'Engenharia de Sistemas Embarcados',
  'Interface e Experiência do Usuário',
];

export const MOCK_COMPLETED_SUBJECTS = ['s12', 's13', 's6', 's14', 's15', 's16', 's17'];

export const professors: Professor[] = [
  { id: 'p1', name: 'Prof. Dr. Carlos Eduardo Mendes', title: 'Doutor', department: 'DCOMP', subjectIds: ['s1', 's3', 's5'], email: 'carlos.mendes@ufrn.edu.br' },
  { id: 'p2', name: 'Profa. Dra. Ana Luísa Ferreira', title: 'Doutora', department: 'DCOMP', subjectIds: ['s2', 's4'], email: 'ana.ferreira@ufrn.edu.br' },
  { id: 'p3', name: 'Prof. Dr. Roberto Nunes Cavalcanti', title: 'Doutor', department: 'DMAT', subjectIds: ['s6', 's7'], email: 'roberto.cavalcanti@ufrn.edu.br' },
  { id: 'p4', name: 'Profa. Ms. Juliana Costa Santos', title: 'Mestre', department: 'DCOMP', subjectIds: ['s1', 's8'], email: 'juliana.santos@ufrn.edu.br' },
  { id: 'p5', name: 'Prof. Dr. Marcelo Alves Rodrigues', title: 'Doutor', department: 'DCOMP', subjectIds: ['s9', 's10', 's5'], email: 'marcelo.rodrigues@ufrn.edu.br' },
  { id: 'p6', name: 'Profa. Dra. Fernanda Lima Oliveira', title: 'Doutora', department: 'DCOMP', subjectIds: ['s4', 's11'], email: 'fernanda.oliveira@ufrn.edu.br' },
];

export const subjects: Subject[] = [
  {
    id: 's1',
    code: 'COMP01001',
    name: 'Algoritmos e Estruturas de Dados',
    workload: 80,
    modality: 'Presencial',
    description: 'Estudo de algoritmos fundamentais e estruturas de dados essenciais para a computação. Abrange análise de complexidade, listas encadeadas, pilhas, filas, árvores, grafos e algoritmos de ordenação e busca. A disciplina combina teoria e prática laboratorial com implementações em linguagem C/C++.',
    prerequisites: [
      { subjectId: 's12', relevance: 'Lógica de programação é fundamental para compreender a análise e implementação de algoritmos eficientes. O estudante precisa dominar estruturas de controle, funções e recursão antes de avançar para estruturas de dados complexas.' },
      { subjectId: 's13', relevance: 'Conceitos matemáticos de funções, logaritmos e análise combinatória são essenciais para calcular a complexidade temporal e espacial dos algoritmos, como notação Big-O.' },
    ],
    professionalAreas: ['Desenvolvimento de Software', 'Ciência de Dados e Machine Learning', 'Inteligência Artificial'],
    professorIds: ['p1', 'p4'],
  },
  {
    id: 's2',
    code: 'COMP02002',
    name: 'Banco de Dados',
    workload: 80,
    modality: 'Presencial',
    description: 'Modelagem de dados, linguagem SQL, projeto de banco de dados relacional, normalização e fundamentos de sistemas de gerenciamento de banco de dados (SGBD). Abrange modelo entidade-relacionamento, formas normais, transações, índices e introdução a bancos NoSQL (MongoDB, Redis).',
    prerequisites: [
      { subjectId: 's1', relevance: 'Estruturas de dados são utilizadas internamente pelos SGBDs para otimização de consultas via índices B-tree, hash e para armazenamento eficiente em memória.' },
      { subjectId: 's14', relevance: 'Fundamentos de sistemas de informação auxiliam na compreensão do papel dos bancos de dados em sistemas corporativos e na modelagem de processos de negócio.' },
    ],
    professionalAreas: ['Desenvolvimento de Software', 'Ciência de Dados e Machine Learning', 'Gestão de Projetos de TI'],
    professorIds: ['p2'],
  },
  {
    id: 's3',
    code: 'COMP03003',
    name: 'Redes de Computadores',
    workload: 80,
    modality: 'Presencial',
    description: 'Modelo OSI e TCP/IP, protocolos de comunicação, roteamento, endereçamento IP, camada de aplicação (HTTP, DNS, SMTP), segurança em redes e introdução a redes sem fio e computação em nuvem. Práticas com Wireshark, simuladores de rede e configuração de roteadores.',
    prerequisites: [
      { subjectId: 's15', relevance: 'Arquitetura de computadores fornece a base para compreender como dados são transmitidos em nível de hardware, barramentos e como a comunicação ocorre entre dispositivos físicos.' },
      { subjectId: 's12', relevance: 'Programação básica é necessária para implementação de aplicações de rede utilizando sockets TCP/UDP durante as atividades laboratoriais da disciplina.' },
    ],
    professionalAreas: ['Redes e Infraestrutura', 'Segurança da Informação', 'Engenharia de Sistemas Embarcados'],
    professorIds: ['p1'],
  },
  {
    id: 's4',
    code: 'COMP04004',
    name: 'Inteligência Artificial',
    workload: 60,
    modality: 'Presencial',
    description: 'Introdução à IA, algoritmos de busca heurística (A*, Minimax), representação de conhecimento, aprendizado de máquina supervisionado e não supervisionado, redes neurais artificiais, deep learning e processamento de linguagem natural. Implementações práticas com Python e bibliotecas como scikit-learn e TensorFlow.',
    prerequisites: [
      { subjectId: 's1', relevance: 'Algoritmos de busca em grafos (BFS, DFS, A*) são centrais em IA para resolução de problemas. Estruturas como árvores de decisão e grafos são diretamente aplicadas em modelos de aprendizado.' },
      { subjectId: 's16', relevance: 'Estatística e probabilidade são fundamentais para modelos de aprendizado de máquina, especialmente em classificadores bayesianos, avaliação de modelos e análise de incerteza.' },
    ],
    professionalAreas: ['Inteligência Artificial', 'Ciência de Dados e Machine Learning'],
    professorIds: ['p2', 'p6'],
  },
  {
    id: 's5',
    code: 'COMP05005',
    name: 'Engenharia de Software',
    workload: 80,
    modality: 'Híbrida',
    description: 'Processos de desenvolvimento de software, metodologias ágeis (Scrum, Kanban, XP), análise e projeto orientado a objetos com UML, padrões de projeto (Design Patterns), qualidade de software, testes unitários/integração, CI/CD e arquitetura de software.',
    prerequisites: [
      { subjectId: 's17', relevance: 'Programação orientada a objetos é o paradigma central utilizado na análise e projeto de sistemas, sendo a base direta para padrões de projeto como Factory, Observer e Strategy.' },
      { subjectId: 's2', relevance: 'Banco de dados é componente essencial na arquitetura da maioria dos sistemas de software; seu projeto e integração via ORM fazem parte do processo de desenvolvimento.' },
    ],
    professionalAreas: ['Desenvolvimento de Software', 'Gestão de Projetos de TI'],
    professorIds: ['p1', 'p5'],
  },
  {
    id: 's6',
    code: 'MATH01001',
    name: 'Cálculo I',
    workload: 80,
    modality: 'Presencial',
    description: 'Limites e continuidade de funções reais, derivadas e regras de derivação, aplicações da derivada (otimização, taxas relacionadas), integrais indefinidas e definidas, Teorema Fundamental do Cálculo, técnicas de integração (substituição, partes) e aplicações geométricas.',
    prerequisites: [],
    professionalAreas: ['Ciência de Dados e Machine Learning', 'Inteligência Artificial', 'Engenharia de Sistemas Embarcados'],
    professorIds: ['p3'],
  },
  {
    id: 's7',
    code: 'MATH02002',
    name: 'Álgebra Linear',
    workload: 80,
    modality: 'Presencial',
    description: 'Sistemas de equações lineares e escalonamento, matrizes e determinantes, espaços vetoriais, transformações lineares, autovalores e autovetores, diagonalização, decomposições matriciais (LU, SVD) e aplicações em computação gráfica e aprendizado de máquina.',
    prerequisites: [
      { subjectId: 's6', relevance: 'Cálculo I fornece a intuição geométrica e as ferramentas analíticas de limites e derivadas necessárias para compreender transformações lineares, gradientes e otimização em espaços vetoriais.' },
    ],
    professionalAreas: ['Ciência de Dados e Machine Learning', 'Inteligência Artificial'],
    professorIds: ['p3'],
  },
  {
    id: 's8',
    code: 'COMP06006',
    name: 'Sistemas Operacionais',
    workload: 80,
    modality: 'Presencial',
    description: 'Processos e threads, escalonamento de CPU (Round-Robin, SJF, Priority), gerenciamento de memória virtual e paginação, sistemas de arquivos (FAT, ext4, NTFS), entrada e saída, deadlocks e suas estratégias de prevenção/detecção, e introdução a sistemas distribuídos.',
    prerequisites: [
      { subjectId: 's15', relevance: 'Arquitetura de computadores é pré-requisito direto pois o SO gerencia recursos de hardware; compreender processadores, memória RAM e dispositivos é essencial para estudar seu gerenciamento pelo sistema operacional.' },
      { subjectId: 's1', relevance: 'Algoritmos e estruturas de dados são utilizados internamente pelo SO em filas de escalonamento, árvores de diretórios, buffers de I/O e tabelas de páginas.' },
    ],
    professionalAreas: ['Redes e Infraestrutura', 'Engenharia de Sistemas Embarcados', 'Segurança da Informação'],
    professorIds: ['p4'],
  },
  {
    id: 's9',
    code: 'COMP07007',
    name: 'Segurança da Informação',
    workload: 60,
    modality: 'Presencial',
    description: 'Criptografia simétrica (AES, DES) e assimétrica (RSA, ECC), protocolos de segurança (TLS/SSL, SSH), autenticação e controle de acesso, segurança em redes (firewalls, IDS/IPS), análise de vulnerabilidades e metodologias de teste de penetração (pentest).',
    prerequisites: [
      { subjectId: 's3', relevance: 'Redes de computadores é fundamental para entender vulnerabilidades de protocolo, ataques man-in-the-middle, injeções de pacotes e os mecanismos de proteção em cada camada do modelo TCP/IP.' },
      { subjectId: 's16', relevance: 'Matemática discreta e probabilidade são a base da criptografia moderna, incluindo os algoritmos RSA (baseado em fatoração), curvas elípticas e funções de hash criptográficas.' },
    ],
    professionalAreas: ['Segurança da Informação', 'Redes e Infraestrutura'],
    professorIds: ['p5'],
  },
  {
    id: 's10',
    code: 'COMP08008',
    name: 'Desenvolvimento Web',
    workload: 60,
    modality: 'Híbrida',
    description: 'HTML5 semântico, CSS3 e layouts responsivos (Flexbox, Grid), JavaScript moderno (ES6+), frameworks frontend (React), desenvolvimento de APIs REST com Node.js e Express, autenticação JWT, deploy em cloud (Vercel, AWS) e boas práticas de acessibilidade e performance.',
    prerequisites: [
      { subjectId: 's12', relevance: 'Lógica de programação e fundamentos são necessários para compreender JavaScript e a lógica reativa por trás de frameworks modernos como React e Vue.' },
      { subjectId: 's2', relevance: 'Banco de dados é necessário para o desenvolvimento do backend de aplicações web, integrando APIs REST com persistência de dados via ORM ou SQL direto.' },
    ],
    professionalAreas: ['Desenvolvimento de Software', 'Interface e Experiência do Usuário'],
    professorIds: ['p5'],
  },
  {
    id: 's11',
    code: 'COMP09009',
    name: 'Ciência de Dados',
    workload: 60,
    modality: 'Híbrida',
    description: 'Pipeline de dados end-to-end, análise exploratória de dados (EDA), visualização com Matplotlib/Seaborn/Plotly, pré-processamento e feature engineering, modelos preditivos com Python (pandas, scikit-learn, XGBoost), validação de modelos e comunicação de resultados via storytelling.',
    prerequisites: [
      { subjectId: 's4', relevance: 'Inteligência artificial fornece os fundamentos teóricos dos modelos de aprendizado de máquina (regressão, classificação, clustering) que são aplicados como ferramentas na ciência de dados.' },
      { subjectId: 's16', relevance: 'Estatística é a espinha dorsal da ciência de dados, sendo essencial para análise descritiva, testes de hipótese, intervalos de confiança e validação estatística de modelos preditivos.' },
    ],
    professionalAreas: ['Ciência de Dados e Machine Learning', 'Inteligência Artificial'],
    professorIds: ['p6'],
  },
  { id: 's12', code: 'COMP00001', name: 'Introdução à Programação', workload: 80, modality: 'Presencial', description: 'Fundamentos de programação com Python: variáveis, estruturas de controle, funções e recursão.', prerequisites: [], professionalAreas: [], professorIds: [] },
  { id: 's13', code: 'MATH00001', name: 'Matemática Discreta', workload: 80, modality: 'Presencial', description: 'Lógica proposicional, teoria dos conjuntos, relações, funções, indução matemática e grafos.', prerequisites: [], professionalAreas: [], professorIds: [] },
  { id: 's14', code: 'COMP00002', name: 'Sistemas de Informação', workload: 60, modality: 'Presencial', description: 'Fundamentos de sistemas de informação gerenciais e organizacionais.', prerequisites: [], professionalAreas: [], professorIds: [] },
  { id: 's15', code: 'COMP00003', name: 'Arquitetura de Computadores', workload: 80, modality: 'Presencial', description: 'Organização e arquitetura de computadores, representação binária, CPU, memória e I/O.', prerequisites: [], professionalAreas: [], professorIds: [] },
  { id: 's16', code: 'MATH00002', name: 'Probabilidade e Estatística', workload: 80, modality: 'Presencial', description: 'Estatística descritiva, probabilidade, distribuições, inferência estatística e regressão.', prerequisites: [], professionalAreas: [], professorIds: [] },
  { id: 's17', code: 'COMP00004', name: 'Programação Orientada a Objetos', workload: 80, modality: 'Presencial', description: 'POO com Java: classes, herança, polimorfismo, interfaces e coleções.', prerequisites: [], professionalAreas: [], professorIds: [] },
];

export const AREA_RECOMMENDATIONS: Record<string, { subjectIds: string[]; rationale: string }> = {
  'Desenvolvimento de Software': {
    subjectIds: ['s1', 's5', 's2', 's10'],
    rationale: 'Para atuar em desenvolvimento de software, as disciplinas selecionadas cobrem algoritmos fundamentais, metodologias ágeis de engenharia de software, banco de dados e desenvolvimento web moderno com React.',
  },
  'Ciência de Dados e Machine Learning': {
    subjectIds: ['s11', 's4', 's7', 's2'],
    rationale: 'A trilha de ciência de dados exige sólida base em álgebra linear, inteligência artificial, estatística e manipulação de dados estruturados em bancos de dados.',
  },
  'Redes e Infraestrutura': {
    subjectIds: ['s3', 's8', 's9'],
    rationale: 'Profissionais de redes precisam dominar protocolos de comunicação, sistemas operacionais para gerenciamento de servidores e fundamentos de segurança para proteger a infraestrutura de TI.',
  },
  'Inteligência Artificial': {
    subjectIds: ['s4', 's11', 's7', 's1'],
    rationale: 'IA moderna requer fundamentos sólidos em algoritmos de busca, álgebra linear para modelos matemáticos, estatística para avaliação e técnicas de aprendizado de máquina.',
  },
  'Gestão de Projetos de TI': {
    subjectIds: ['s5', 's2', 's10'],
    rationale: 'Gestores de TI devem compreender engenharia de software com metodologias ágeis, bancos de dados e desenvolvimento web para liderar equipes técnicas com eficácia.',
  },
  'Segurança da Informação': {
    subjectIds: ['s9', 's3', 's8'],
    rationale: 'Segurança da informação exige profundo conhecimento de redes para análise de ataques, sistemas operacionais para proteção de servidores e técnicas criptográficas modernas.',
  },
  'Engenharia de Sistemas Embarcados': {
    subjectIds: ['s8', 's3', 's1'],
    rationale: 'Sistemas embarcados combinam programação próxima ao hardware via sistemas operacionais, comunicação via protocolos de rede e algoritmos eficientes para dispositivos com recursos limitados.',
  },
  'Interface e Experiência do Usuário': {
    subjectIds: ['s10', 's5'],
    rationale: 'UX/UI designers técnicos precisam entender desenvolvimento web para prototipagem funcional e engenharia de software para colaborar efetivamente com equipes de produto em sprints ágeis.',
  },
};

export const SUBJECT_METRICS: Record<string, {
  approvalRate: number;
  failureRate: number;
  withdrawalRate: number;
  averageGrade: number;
  gradeDistribution: Array<{ faixa: string; quantidade: number }>;
  semesterApproval: Array<{ semestre: string; taxa: number }>;
}> = {
  default: {
    approvalRate: 72,
    failureRate: 18,
    withdrawalRate: 10,
    averageGrade: 6.8,
    gradeDistribution: [
      { faixa: '0-2', quantidade: 8 },
      { faixa: '2-4', quantidade: 15 },
      { faixa: '4-5', quantidade: 12 },
      { faixa: '5-7', quantidade: 28 },
      { faixa: '7-8', quantidade: 22 },
      { faixa: '8-9', quantidade: 18 },
      { faixa: '9-10', quantidade: 12 },
    ],
    semesterApproval: [
      { semestre: '2023.1', taxa: 68 },
      { semestre: '2023.2', taxa: 71 },
      { semestre: '2024.1', taxa: 74 },
      { semestre: '2024.2', taxa: 72 },
      { semestre: '2025.1', taxa: 76 },
    ],
  },
};

export function getSubjectById(id: string): Subject | undefined {
  return subjects.find(s => s.id === id);
}

export function getProfessorById(id: string): Professor | undefined {
  return professors.find(p => p.id === id);
}

export function getSubjectMetrics(subjectId: string) {
  return SUBJECT_METRICS[subjectId] ?? SUBJECT_METRICS['default'];
}

export const MAIN_SUBJECTS = subjects.filter(s => !s.id.match(/^s1[2-7]$/));

// ---------------------------------------------------------------------------
// Recomendação por desempenho em matérias correlatas / já cursadas
// ---------------------------------------------------------------------------

// Notas mockadas do aluno nas disciplinas já concluídas (histórico importado).
// TODO: substituir por dados reais de notas vindos do histórico importado do SIGAA.
export const MOCK_STUDENT_GRADES: Record<string, number> = {
  s12: 9.2, // Introdução à Programação
  s13: 8.5, // Matemática Discreta
  s6: 6.0,  // Cálculo I
  s14: 7.8, // Sistemas de Informação
  s15: 8.0, // Arquitetura de Computadores
  s16: 5.5, // Probabilidade e Estatística
  s17: 9.5, // Programação Orientada a Objetos
};

export interface PerformanceRecommendationItem {
  subject: Subject;
  basedOn: Array<{ subject: Subject; grade: number }>;
}

const GOOD_GRADE_THRESHOLD = 7;

/**
 * Recomenda disciplinas ainda não cursadas cujos pré-requisitos/matérias
 * correlatas o aluno já cursou com bom desempenho (nota >= 7).
 */
export function getPerformanceBasedRecommendation(): {
  items: PerformanceRecommendationItem[];
  rationale: string;
} {
  const items: PerformanceRecommendationItem[] = [];

  for (const subject of subjects) {
    if (MOCK_COMPLETED_SUBJECTS.includes(subject.id)) continue;

    const strongPrereqs = subject.prerequisites
      .filter(
        p =>
          MOCK_COMPLETED_SUBJECTS.includes(p.subjectId) &&
          (MOCK_STUDENT_GRADES[p.subjectId] ?? 0) >= GOOD_GRADE_THRESHOLD
      )
      .map(p => {
        const prereqSubject = getSubjectById(p.subjectId);
        return prereqSubject ? { subject: prereqSubject, grade: MOCK_STUDENT_GRADES[p.subjectId] ?? 0 } : null;
      })
      .filter((p): p is { subject: Subject; grade: number } => p !== null);

    if (strongPrereqs.length > 0) {
      items.push({ subject, basedOn: strongPrereqs });
    }
  }

  items.sort((a, b) => {
    const avgA = a.basedOn.reduce((sum, p) => sum + p.grade, 0) / a.basedOn.length;
    const avgB = b.basedOn.reduce((sum, p) => sum + p.grade, 0) / b.basedOn.length;
    return avgB - avgA;
  });

  return {
    items: items.slice(0, 6),
    rationale:
      'Estas disciplinas foram selecionadas porque você teve bom desempenho (nota igual ou superior a 7) nas matérias pré-requisito ou diretamente correlatas a elas, o que indica boa base para avançar nesse conteúdo.',
  };
}

// ---------------------------------------------------------------------------
// Recomendação por progresso geral na grade do curso
// ---------------------------------------------------------------------------

// Carga horária total estimada da grade do curso, usada para calcular o
// percentual de progresso do aluno.
// TODO: substituir pelo valor real da matriz curricular do curso do aluno.
export const TOTAL_COURSE_WORKLOAD = 3200;

/**
 * Recomenda as próximas disciplinas com base no progresso geral do aluno na
 * grade: prioriza disciplinas com mais pré-requisitos já cumpridos
 * (independente da área de atuação), e informa o percentual de avanço.
 */
export function getProgressBasedRecommendation(): {
  items: Subject[];
  rationale: string;
  progressPercent: number;
} {
  const completedWorkload = MOCK_COMPLETED_SUBJECTS.reduce((sum, id) => {
    const subject = getSubjectById(id);
    return sum + (subject?.workload ?? 0);
  }, 0);

  const progressPercent = Math.min(100, Math.round((completedWorkload / TOTAL_COURSE_WORKLOAD) * 100));

  const candidates = subjects.filter(s => !MOCK_COMPLETED_SUBJECTS.includes(s.id));

  const scored = candidates.map(subject => {
    const totalPrereqs = subject.prerequisites.length;
    const metPrereqs = subject.prerequisites.filter(p => MOCK_COMPLETED_SUBJECTS.includes(p.subjectId)).length;
    const readiness = totalPrereqs === 0 ? 1 : metPrereqs / totalPrereqs;
    return { subject, readiness, totalPrereqs };
  });

  scored.sort((a, b) => b.readiness - a.readiness || a.totalPrereqs - b.totalPrereqs);

  return {
    items: scored.slice(0, 6).map(s => s.subject),
    rationale: `Você já concluiu aproximadamente ${progressPercent}% da carga horária total estimada da grade do curso. Considerando os pré-requisitos já cumpridos até aqui, estas são as disciplinas mais indicadas como próximo passo.`,
    progressPercent,
  };
}