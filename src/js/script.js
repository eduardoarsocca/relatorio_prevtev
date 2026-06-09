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
