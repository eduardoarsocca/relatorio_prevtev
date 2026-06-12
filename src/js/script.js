// ==========================================
// 1. Lógica de Navegação (Abas e Sanfona)
// ==========================================

// Atrelando a função ao 'window' para que o HTML consiga enxergá-la
window.switchTab = function(tabId) {
    // Esconde todas as seções
    document.querySelectorAll('.section-block').forEach(el => {
        el.classList.add('hidden');
    });
    
    // Remove a classe 'active' de todos os botões
    document.querySelectorAll('.tab-btn').forEach(el => {
        el.classList.remove('active');
        el.classList.remove('border-b-2', 'border-blue-600', 'text-blue-400');
    });

    // Mostra a seção selecionada
    document.getElementById('sec-' + tabId).classList.remove('hidden');
    
    // Destaca o botão selecionado
    const activeBtn = document.getElementById('tab-' + tabId);
    activeBtn.classList.add('active');

    // Força o redimensionamento da tela para os gráficos do Chart.js renderizarem no tamanho certo
    window.dispatchEvent(new Event('resize'));
};

// Atrelando a função sanfona ao 'window'
window.toggleAccordion = function(id) {
    const content = document.getElementById(id);
    const icon = document.getElementById('icon-' + id);
    
    if (content.classList.contains('open')) {
        content.classList.remove('open');
        icon.innerText = '+';
    } else {
        content.classList.add('open');
        icon.innerText = '-';
    }
};


// ==========================================
// 2. Lógica dos Gráficos (Chart.js)
// ==========================================

// Aguarda todo o HTML carregar antes de tentar desenhar os gráficos
document.addEventListener("DOMContentLoaded", () => {
    
    // Configuração Padrão do Chart.js
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#64748b';


    //1. Gráfico de Linhas para Análise de Série Temporal de Consumo do Aplicativo
    const ctxTimeSeries = document.getElementById('timeSeriesChart').getContext('2d');
    new Chart(ctxTimeSeries, {
        type: 'line',
        data: {
            labels: ['Jul 2025', 'Ago 2025', 'Set 2025', 'Out 2025', 'Nov 2025', 'Dez 2025', 'Jan 2026', 'Fev 2026', 'Mar 2026', 'Abr 2026', 'Mai 2026', 'Jun 2026'],
            datasets: [{
                label: 'Usuários Ativos Mensais',
                data: [61, 57, 120, 180, 137, 89, 81, 75, 43, 79, 626, 52],
                borderColor: getCssColor('--color-dark-blue'),
                backgroundColor: getCssColor('--color-dark-blue-03'),
                fill: true,
                tension: 0.3,
                pointRadius: 4,
                pointHoverRadius: 6,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'Número de Usuários' },
                    grid: { color: '#e2e8f0' }
                },
                x: { grid: { color: '#e2e8f0' } }
            },
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y;
                        }
                    }
                }
            }
        }
    });

    //2. Gráfico de pizza para avaliação do perfil dos usuários do aplicativo
    const ctxUserProfile = document.getElementById('userProfileChart').getContext('2d');
    new Chart(ctxUserProfile, {
        type: 'pie',
        data: {
            labels: ['Profissionais de Saúde', 'Não Profissionais de Saúde'],
            datasets: [{
                label: 'Frequência absoluta',
                data: [335, 1265],
                // cores retiradas do CSS para manter a consistência visual (2 cores principais da paleta)
                backgroundColor: [getCssColor('--color-dark-blue'), getCssColor('--color-magenta')],
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top' }
            }
        }
    });

    //3. gráfico de barras empilhadas para comparação do perfil dos usuários do aplicativo juntamente com o perfil de preenchimento do aplicativo
    // será conforme os seguintes dados: dos 335 profissionais da saúde 261 preenchera o aplicativo completamente e 74 deixaram dados incompletos. Já dos 1265 não profissionais de saúde, 437 preencheram completamente e 828 deixaram dados incompletos. O gráfico deve ser de barras empilhadas para mostrar a comparação entre os dois grupos (profissionais de saúde vs não profissionais de saúde) em relação ao preenchimento dos dados (completo vs incompleto).
    const ctxUserProfileComparison = document.getElementById('userProfileComparisonChart').getContext('2d');
    new Chart(ctxUserProfileComparison, {
        type: 'bar',
        data: {
            labels: ['Profissionais de Saúde', 'Não Profissionais de Saúde'],
            datasets: [
                {
                    label: 'Preenchimento Completo',
                    data: [261, 437],
                    backgroundColor: getCssColor('--color-dark-blue'),
                    borderRadius: 4
                },
                {
                    label: 'Preenchimento Incompleto',
                    data: [74, 828],
                    backgroundColor: getCssColor('--color-magenta'),
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'Número de Usuários' },
                    grid: { color: '#e2e8f0' }
                },
                x: { grid: { color: '#e2e8f0' } }
            },
            plugins: {
                legend: { position: 'top' }
            }
        }
    });

    // 4. Gráfico de barras empilhadas horizontais: Frequência de uso por UF (Top 10 estados)
    const ctxRegional = document.getElementById('regionalChart').getContext('2d');
    new Chart(ctxRegional, {
        type: 'bar',
        data: {
            labels: ['SP', 'RJ', 'MG', 'RS', 'PR', 'BA', 'SC', 'GO', 'PE', 'CE'],
            datasets: [
                {
                    label: 'Caprini',
                    data: [320, 180, 120, 80, 70, 55, 45, 30, 25, 15],
                    backgroundColor: getCssColor('--color-dark-blue')
                },
                {
                    label: 'RCOG',
                    data: [125, 71, 47, 31, 27, 21, 17, 12, 9, 7],
                    backgroundColor: getCssColor('--color-magenta')
                },
                {
                    label: 'Pádua',
                    data: [59, 34, 22, 15, 13, 11, 8, 5, 4, 3],
                    backgroundColor: getCssColor('--color-pantone267')
                },
                {
                    label: 'Improve Bleeding',
                    data: [38, 22, 14, 10, 8, 7, 5, 4, 3, 1],
                    backgroundColor: getCssColor('--color-pantone660')
                },
                {
                    label: 'ImproveDD',
                    data: [2, 2, 1, 1, 1, 0, 0, 0, 0, 0],
                    backgroundColor: getCssColor('--color-black35')
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            scales: {
                x: {
                    stacked: true,
                    title: { display: true, text: 'Número de Usos' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    stacked: true,
                    grid: { display: false }
                }
            },
            plugins: {
                legend: { position: 'top' }
            }
        }
    });

    // 5. Gráfico de barras horizontais: Distribuição por especialidade médica
    const ctxEspecialidades = document.getElementById('especialidadesChart').getContext('2d');
    new Chart(ctxEspecialidades, {
        type: 'bar',
        data: {
            labels: [
                'Cirurgia Vascular',
                'Obstetrícia',
                'Ginecologia',
                'Clínica Médica',
                'Cardiologia',
                'Med. Intensiva / UTI',
                'Ortopedia',
                'Oncologia',
                'Outras Especialidades'
            ],
            datasets: [{
                label: 'Profissionais de Saúde',
                data: [78, 65, 52, 48, 30, 18, 15, 12, 17],
                backgroundColor: getCssColor('--color-dark-blue'),
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true,
                    title: { display: true, text: 'Número de Profissionais' },
                    grid: { color: '#e2e8f0' }
                },
                y: { grid: { display: false } }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });

    // 6. Gráfico de barras horizontais: Frequência de uso por instituição (Top 10)
    const ctxInstituicoes = document.getElementById('instituicoesChart').getContext('2d');
    new Chart(ctxInstituicoes, {
        type: 'bar',
        data: {
            labels: [
                'H. das Clínicas (SP)',
                'H. Albert Einstein (SP)',
                'H. Sírio-Libanês (SP)',
                'H. Copa Star (RJ)',
                'H. Mater Dei (MG)',
                'H. São Lucas (RS)',
                'H. Oswaldo Cruz (PE)',
                'H. Santa Casa (SC)',
                'HGG (GO)',
                'HU Federal (BA)'
            ],
            datasets: [{
                label: 'Número de Usos',
                data: [145, 98, 87, 72, 65, 58, 44, 40, 35, 28],
                backgroundColor: getCssColor('--color-dark-blue'),
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true,
                    title: { display: true, text: 'Número de Usos' },
                    grid: { color: '#e2e8f0' }
                },
                y: { grid: { display: false } }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });

    // Inicializa tabela de referenciadores
    window.filterRefTable();


    
    // 2. Divestment Chart (Bar)
    const ctxDivestment = document.getElementById('divestmentChart').getContext('2d');
    new Chart(ctxDivestment, {
        type: 'bar',
        data: {
            labels: ['Doenças Raras', 'Oncologia (Precisão)', 'Imunologia', 'SNC (Maduro)', 'Cardio/Metabólico Básico'],
            datasets: [{
                label: 'Índice de Foco M&A / Pipeline (+/-)',
                data: [85, 70, 60, -40, -65],
                backgroundColor: (context) => {
                    const value = context.dataset.data[context.dataIndex];
                    return value > 0 ? getCssColor('--color-dark-blue') : getCssColor('--color-magenta')
                    ;
                },
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            scales: {
                x: { grid: { color: '#e2e8f0' } },
                y: { grid: { display: false } }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        title: function(context) {
                            let label = context[0].label;
                            if(label.length > 16) {
                                return label.match(/.{1,16}(\s|$)/g);
                            }
                            return label;
                        }
                    }
                }
            }
        }
    });

    // 3. Brazil Law Impact Chart (Bar Comparison)
    const ctxBrazil = document.getElementById('brazilLawChart').getContext('2d');
    new Chart(ctxBrazil, {
        type: 'bar',
        data: {
            labels: ['Aprovação Ética Inicial', 'Importação IP', 'Set-up Total do Centro'],
            datasets: [
                {
                    label: 'Antes (Pré-2024)',
                    data: [6, 3, 10],
                    backgroundColor: getCssColor('--color-black85'),
                    borderRadius: 4
                },
                {
                    label: 'Pós Lei 14.874 (2026)',
                    data: [2, 1, 4.5],
                    backgroundColor: getCssColor('--color-dark-blue'),
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'Meses' },
                    grid: { color: '#e2e8f0' }
                },
                x: { grid: { display: false } }
            },
            plugins: {
                legend: { position: 'top' }
            }
        }
    });

    // 4. Tech Adoption Radar
    const ctxTech = document.getElementById('techAdoptionChart').getContext('2d');
    new Chart(ctxTech, {
        type: 'radar',
        data: {
            labels: ['GenAI em Protocolos', 'Estudos Descentralizados (DCT)', 'Uso de Real World Evidence (RWE)', 'Parceria c/ Healthtechs (Recrutamento)', 'Monitoria Baseada em Risco (AI)'],
            datasets: [
                {
                    label: 'Maturidade 2024',
                    data: [2, 5, 4, 3, 6],
                    backgroundColor: getCssColor('--color-black50-03'),
                    borderColor: getCssColor('--color-black50'),
                    pointBackgroundColor: getCssColor('--color-black50')
                },
                {
                    label: 'Maturidade 2026',
                    data: [8, 8, 9, 7, 9],
                    backgroundColor: getCssColor('--color-dark-blue-03'),
                    borderColor: getCssColor('--color-dark-blue'),
                    pointBackgroundColor: getCssColor('--color-dark-blue')
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: '#e2e8f0' },
                    grid: { color: '#e2e8f0' },
                    pointLabels: {
                        font: { size: 11 },
                        callback: function(label) {
                            if(label.length > 16) {
                                return label.match(/.{1,16}(\s|$)/g);
                            }
                            return label;
                        }
                    },
                    ticks: { display: false, min: 0, max: 10 }
                }
            },
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });

    // 5. Matriz de Eficiência e Valor (Modelos FSO vs FSP vs High-Touch)
    const ctxModels = document.getElementById('modelRadarChart').getContext('2d');
    new Chart(ctxModels, {
        type: 'radar',
        data: {
            labels: ['Agilidade de Decisão', 'Controle do Sponsor', 'Escalabilidade Rápida', 'Retenção de Equipe Experiente', 'Simplicidade de Gestão'],
            datasets: [
                {
                    label: 'FSO (Tradicional)',
                    data: [3, 2, 9, 2, 8],
                    backgroundColor: getCssColor('--color-black50-03'),
                    borderColor: getCssColor('--color-black50'),
                    pointBackgroundColor: getCssColor('--color-black50'),
                    borderWidth:1,
                },
                {
                    label: 'FSP (Corporativo)',
                    data: [5, 8, 7, 4, 3],
                    backgroundColor: getCssColor('--color-dark-blue-03'),
                    borderColor: getCssColor('--color-dark-blue'),
                    pointBackgroundColor: getCssColor('--color-dark-blue'),
                    borderWidth:1,
                },
                {
                    label: 'High-Touch (Boutique)',
                    data: [10, 9, 5, 9, 8],
                    backgroundColor: getCssColor('--color-magenta-03'),
                    borderColor: getCssColor('--color-magenta'),
                    pointBackgroundColor: getCssColor('--color-magenta'),
                    borderWidth:1,
                },
            ]
        },
        options:{
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r:{
                    angleLines: { color: getCssColor('--color-black15') },
                    grid: { color: getCssColor('--color-black15') },
                    pointLabels: {
                        font: { size: 11 },
                        callback: function(label) {
                            // Quebra de linha para labels longos
                            if(label.length > 15) {
                                return label.match(/.{1,15}(\s|$)/g);
                            }
                            return label;
                        }
                    },
                    ticks: { 
                        display: false, 
                        min: 0, 
                        max: 20,
                        stepSize: 1 
                    }
                }
            },
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
});

// ==========================================
// 3. Chamar as cores do arquivo CSS para o Chart.js
// ==========================================

// Função para ler as cores do CSS
function getCssColor(variableName) {
    return getComputedStyle(document.documentElement).getPropertyValue(variableName).trim();
}

// ==========================================
// 4. Dados e Lógica dos Referenciadores
// ==========================================

const refDataAll = [
    // Jul/2025
    { nome: 'Ana Lima',       uf: 'SP', periodo: 'Jul/2025', usos: 18, medicos: 4,  calculadoras: 'Caprini, RCOG' },
    { nome: 'Carlos Mendes',  uf: 'RJ', periodo: 'Jul/2025', usos: 12, medicos: 3,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Fernanda Rocha', uf: 'MG', periodo: 'Jul/2025', usos:  8, medicos: 2,  calculadoras: 'Caprini' },
    { nome: 'Paulo Santos',   uf: 'RS', periodo: 'Jul/2025', usos:  5, medicos: 1,  calculadoras: 'RCOG' },
    { nome: 'Juliana Costa',  uf: 'PR', periodo: 'Jul/2025', usos:  7, medicos: 2,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Ricardo Alves',  uf: 'BA', periodo: 'Jul/2025', usos:  4, medicos: 1,  calculadoras: 'Caprini' },
    // Ago/2025
    { nome: 'Ana Lima',       uf: 'SP', periodo: 'Ago/2025', usos: 21, medicos: 5,  calculadoras: 'Caprini, RCOG, Pádua' },
    { nome: 'Carlos Mendes',  uf: 'RJ', periodo: 'Ago/2025', usos: 14, medicos: 4,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Fernanda Rocha', uf: 'MG', periodo: 'Ago/2025', usos:  9, medicos: 2,  calculadoras: 'Caprini, Improve Bleeding' },
    { nome: 'Paulo Santos',   uf: 'RS', periodo: 'Ago/2025', usos:  6, medicos: 2,  calculadoras: 'RCOG' },
    { nome: 'Juliana Costa',  uf: 'PR', periodo: 'Ago/2025', usos:  8, medicos: 2,  calculadoras: 'Caprini' },
    { nome: 'Ricardo Alves',  uf: 'BA', periodo: 'Ago/2025', usos:  5, medicos: 1,  calculadoras: 'Caprini, Pádua' },
    // Set/2025
    { nome: 'Ana Lima',       uf: 'SP', periodo: 'Set/2025', usos: 35, medicos: 8,  calculadoras: 'Caprini, RCOG' },
    { nome: 'Carlos Mendes',  uf: 'RJ', periodo: 'Set/2025', usos: 28, medicos: 7,  calculadoras: 'Caprini, Pádua, RCOG' },
    { nome: 'Fernanda Rocha', uf: 'MG', periodo: 'Set/2025', usos: 18, medicos: 4,  calculadoras: 'Caprini, Improve Bleeding' },
    { nome: 'Paulo Santos',   uf: 'RS', periodo: 'Set/2025', usos: 12, medicos: 3,  calculadoras: 'RCOG, Pádua' },
    { nome: 'Juliana Costa',  uf: 'PR', periodo: 'Set/2025', usos: 15, medicos: 4,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Ricardo Alves',  uf: 'BA', periodo: 'Set/2025', usos:  9, medicos: 2,  calculadoras: 'Caprini' },
    // Out/2025
    { nome: 'Ana Lima',       uf: 'SP', periodo: 'Out/2025', usos: 42, medicos: 10, calculadoras: 'Caprini, RCOG, Pádua' },
    { nome: 'Carlos Mendes',  uf: 'RJ', periodo: 'Out/2025', usos: 31, medicos: 8,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Fernanda Rocha', uf: 'MG', periodo: 'Out/2025', usos: 22, medicos: 5,  calculadoras: 'Caprini' },
    { nome: 'Paulo Santos',   uf: 'RS', periodo: 'Out/2025', usos: 15, medicos: 4,  calculadoras: 'RCOG, Pádua' },
    { nome: 'Juliana Costa',  uf: 'PR', periodo: 'Out/2025', usos: 18, medicos: 5,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Ricardo Alves',  uf: 'BA', periodo: 'Out/2025', usos: 11, medicos: 3,  calculadoras: 'Caprini, RCOG' },
    // Nov/2025
    { nome: 'Ana Lima',       uf: 'SP', periodo: 'Nov/2025', usos: 38, medicos: 9,  calculadoras: 'Caprini, RCOG' },
    { nome: 'Carlos Mendes',  uf: 'RJ', periodo: 'Nov/2025', usos: 25, medicos: 6,  calculadoras: 'Caprini' },
    { nome: 'Fernanda Rocha', uf: 'MG', periodo: 'Nov/2025', usos: 17, medicos: 4,  calculadoras: 'Caprini, Improve Bleeding' },
    { nome: 'Paulo Santos',   uf: 'RS', periodo: 'Nov/2025', usos: 11, medicos: 3,  calculadoras: 'RCOG' },
    { nome: 'Juliana Costa',  uf: 'PR', periodo: 'Nov/2025', usos: 14, medicos: 4,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Ricardo Alves',  uf: 'BA', periodo: 'Nov/2025', usos:  8, medicos: 2,  calculadoras: 'Caprini' },
    // Dez/2025
    { nome: 'Ana Lima',       uf: 'SP', periodo: 'Dez/2025', usos: 22, medicos: 5,  calculadoras: 'Caprini, RCOG, Pádua' },
    { nome: 'Carlos Mendes',  uf: 'RJ', periodo: 'Dez/2025', usos: 18, medicos: 4,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Fernanda Rocha', uf: 'MG', periodo: 'Dez/2025', usos: 12, medicos: 3,  calculadoras: 'Caprini' },
    { nome: 'Paulo Santos',   uf: 'RS', periodo: 'Dez/2025', usos:  8, medicos: 2,  calculadoras: 'RCOG, Pádua' },
    { nome: 'Juliana Costa',  uf: 'PR', periodo: 'Dez/2025', usos: 10, medicos: 2,  calculadoras: 'Caprini' },
    { nome: 'Ricardo Alves',  uf: 'BA', periodo: 'Dez/2025', usos:  6, medicos: 1,  calculadoras: 'Caprini, RCOG' },
    // Jan/2026
    { nome: 'Ana Lima',       uf: 'SP', periodo: 'Jan/2026', usos: 25, medicos: 6,  calculadoras: 'Caprini, RCOG' },
    { nome: 'Carlos Mendes',  uf: 'RJ', periodo: 'Jan/2026', usos: 16, medicos: 4,  calculadoras: 'Caprini' },
    { nome: 'Fernanda Rocha', uf: 'MG', periodo: 'Jan/2026', usos: 11, medicos: 3,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Paulo Santos',   uf: 'RS', periodo: 'Jan/2026', usos:  7, medicos: 2,  calculadoras: 'RCOG' },
    { nome: 'Juliana Costa',  uf: 'PR', periodo: 'Jan/2026', usos:  9, medicos: 2,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Ricardo Alves',  uf: 'BA', periodo: 'Jan/2026', usos:  6, medicos: 1,  calculadoras: 'Caprini' },
    // Fev/2026
    { nome: 'Ana Lima',       uf: 'SP', periodo: 'Fev/2026', usos: 20, medicos: 5,  calculadoras: 'Caprini, RCOG, Pádua' },
    { nome: 'Carlos Mendes',  uf: 'RJ', periodo: 'Fev/2026', usos: 14, medicos: 3,  calculadoras: 'Caprini' },
    { nome: 'Fernanda Rocha', uf: 'MG', periodo: 'Fev/2026', usos:  9, medicos: 2,  calculadoras: 'Caprini' },
    { nome: 'Paulo Santos',   uf: 'RS', periodo: 'Fev/2026', usos:  6, medicos: 2,  calculadoras: 'RCOG, Pádua' },
    { nome: 'Juliana Costa',  uf: 'PR', periodo: 'Fev/2026', usos:  8, medicos: 2,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Ricardo Alves',  uf: 'BA', periodo: 'Fev/2026', usos:  5, medicos: 1,  calculadoras: 'Caprini' },
    // Mar/2026
    { nome: 'Ana Lima',       uf: 'SP', periodo: 'Mar/2026', usos: 12, medicos: 3,  calculadoras: 'Caprini, RCOG' },
    { nome: 'Carlos Mendes',  uf: 'RJ', periodo: 'Mar/2026', usos:  9, medicos: 2,  calculadoras: 'Caprini' },
    { nome: 'Fernanda Rocha', uf: 'MG', periodo: 'Mar/2026', usos:  6, medicos: 2,  calculadoras: 'Caprini, Improve Bleeding' },
    { nome: 'Paulo Santos',   uf: 'RS', periodo: 'Mar/2026', usos:  4, medicos: 1,  calculadoras: 'RCOG' },
    { nome: 'Juliana Costa',  uf: 'PR', periodo: 'Mar/2026', usos:  5, medicos: 1,  calculadoras: 'Caprini' },
    { nome: 'Ricardo Alves',  uf: 'BA', periodo: 'Mar/2026', usos:  3, medicos: 1,  calculadoras: 'Caprini, Pádua' },
    // Abr/2026
    { nome: 'Ana Lima',       uf: 'SP', periodo: 'Abr/2026', usos: 22, medicos: 5,  calculadoras: 'Caprini, RCOG, ImproveDD' },
    { nome: 'Carlos Mendes',  uf: 'RJ', periodo: 'Abr/2026', usos: 15, medicos: 4,  calculadoras: 'Caprini, Pádua' },
    { nome: 'Fernanda Rocha', uf: 'MG', periodo: 'Abr/2026', usos: 10, medicos: 2,  calculadoras: 'Caprini' },
    { nome: 'Paulo Santos',   uf: 'RS', periodo: 'Abr/2026', usos:  7, medicos: 2,  calculadoras: 'RCOG, Pádua' },
    { nome: 'Juliana Costa',  uf: 'PR', periodo: 'Abr/2026', usos:  9, medicos: 2,  calculadoras: 'Caprini' },
    { nome: 'Ricardo Alves',  uf: 'BA', periodo: 'Abr/2026', usos:  5, medicos: 1,  calculadoras: 'Caprini, RCOG' },
    // Mai/2026
    { nome: 'Ana Lima',       uf: 'SP', periodo: 'Mai/2026', usos: 165, medicos: 42, calculadoras: 'Caprini, RCOG, Pádua, ImproveDD' },
    { nome: 'Carlos Mendes',  uf: 'RJ', periodo: 'Mai/2026', usos: 120, medicos: 35, calculadoras: 'Caprini, Pádua, RCOG' },
    { nome: 'Fernanda Rocha', uf: 'MG', periodo: 'Mai/2026', usos:  85, medicos: 22, calculadoras: 'Caprini, Improve Bleeding' },
    { nome: 'Paulo Santos',   uf: 'RS', periodo: 'Mai/2026', usos:  65, medicos: 18, calculadoras: 'RCOG, Pádua, Caprini' },
    { nome: 'Juliana Costa',  uf: 'PR', periodo: 'Mai/2026', usos:  90, medicos: 24, calculadoras: 'Caprini, Pádua' },
    { nome: 'Ricardo Alves',  uf: 'BA', periodo: 'Mai/2026', usos:  58, medicos: 15, calculadoras: 'Caprini, RCOG' }
];

window.filterRefTable = function() {
    const select = document.getElementById('periodoSelect');
    if (!select) return;
    const periodo = select.value;
    const tbody = document.getElementById('refTableBody');

    let rows;
    if (periodo === 'todos') {
        const agg = {};
        refDataAll.forEach(function(r) {
            if (!agg[r.nome]) {
                agg[r.nome] = { nome: r.nome, uf: r.uf, periodo: 'Acumulado', usos: 0, calcs: new Set() };
            }
            agg[r.nome].usos += r.usos;
            r.calculadoras.split(', ').forEach(function(c) { agg[r.nome].calcs.add(c.trim()); });
        });
        rows = Object.values(agg).map(function(a) {
            return { nome: a.nome, uf: a.uf, periodo: a.periodo, usos: a.usos, medicos: '—', calculadoras: Array.from(a.calcs).join(', ') };
        });
    } else {
        rows = refDataAll.filter(function(r) { return r.periodo === periodo; });
    }

    rows.sort(function(a, b) { return b.usos - a.usos; });

    tbody.innerHTML = rows.map(function(r, i) {
        var bg = i % 2 === 0 ? 'bg-white' : 'bg-slate-50';
        return '<tr class="' + bg + ' border-b hover:bg-slate-100 transition">' +
            '<td class="p-3 font-medium text-slate-800 text-sm">' + r.nome + '</td>' +
            '<td class="p-3 text-slate-600 text-sm text-center">' + r.uf + '</td>' +
            '<td class="p-3 text-slate-600 text-sm text-center">' + r.periodo + '</td>' +
            '<td class="p-3 text-slate-800 text-sm text-center font-semibold">' + r.usos + '</td>' +
            '<td class="p-3 text-slate-600 text-sm text-center">' + r.medicos + '</td>' +
            '<td class="p-3 text-slate-500 text-sm">' + r.calculadoras + '</td>' +
            '</tr>';
    }).join('');
};
