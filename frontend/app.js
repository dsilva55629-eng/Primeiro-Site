'use strict'

const themeToggle = document.querySelector('.theme-toggle');
const pathButtons = Array.from(document.querySelectorAll('[data-path-button]'));
const pathPanels = Array.from(document.querySelectorAll('[data-path-panel]'));
const lessonChecks = Array.from(document.querySelectorAll('.lesson-check'));
const calendarContainer = document.querySelector('[data-calendar]');
const pathSwitch = document.querySelector('[data-path-switch]');
const dayActions = document.querySelector('[data-day-actions]');
const studyNotes = document.querySelector('[data-study-notes]');
const studyNext = document.querySelector('[data-study-next]');
const studyMinutes = document.querySelector('[data-study-minutes]');
const studyDone = document.querySelector('[data-study-done]');
const saveStatus = document.querySelector('[data-save-status]');
const taskForm = document.querySelector('[data-task-form]');
const viewButtons = Array.from(document.querySelectorAll('[data-view-button]'));
const mainViews = Array.from(document.querySelectorAll('[data-main-view]'));
const taskTitle = document.querySelector('[data-task-title]');
const taskDate = document.querySelector('[data-task-date]');
const taskTime = document.querySelector('[data-task-time]');
const taskPriority = document.querySelector('[data-task-priority]');
const taskAlarmEnabled = document.querySelector('[data-task-alarm-enabled]');
const taskAlarmSound = document.querySelector('[data-task-alarm-sound]');
const taskAlarmRepeat = document.querySelector('[data-task-alarm-repeat]');
const taskAlarmVolume = document.querySelector('[data-task-alarm-volume]');
const taskVolumeLabel = document.querySelector('[data-task-volume-label]');
const testTaskAlarmButton = document.querySelector('[data-test-task-alarm]');
const taskList = document.querySelector('[data-task-list]');
const tasksTodayCount = document.querySelector('[data-tasks-today-count]');
const todayLabel = document.querySelector('[data-today-label]');
const showAllTasksButton = document.querySelector('[data-show-all-tasks]');
const enableTaskAlertsButton = document.querySelector('[data-enable-task-alerts]');
const taskAlertStatus = document.querySelector('[data-task-alert-status]');
const spreadsheetGrid = document.querySelector('[data-spreadsheet-grid]');
const selectedCellLabel = document.querySelector('[data-selected-cell]');
const formulaInput = document.querySelector('[data-formula-input]');
const spreadsheetClear = document.querySelector('[data-spreadsheet-clear]');
const spreadsheetExport = document.querySelector('[data-spreadsheet-export]');
const spreadsheetImport = document.querySelector('[data-spreadsheet-import]');
const spreadsheetNew = document.querySelector('[data-spreadsheet-new]');
const spreadsheetCreateForm = document.querySelector('[data-spreadsheet-create-form]');
const nativeWorkbookNameInput = document.querySelector('[data-native-workbook-name]');
const nativeColumnsInput = document.querySelector('[data-native-columns]');
const cancelNativeCreate = document.querySelector('[data-cancel-native-create]');
const spreadsheetSheetMenu = document.querySelector('[data-spreadsheet-sheet-menu]');
const spreadsheetWorksheetMenu = document.querySelector('[data-spreadsheet-worksheet-menu]');
const spreadsheetSearch = document.querySelector('[data-spreadsheet-search]');
const spreadsheetDetectedInfo = document.querySelector('[data-spreadsheet-detected-info]');
const spreadsheetSmartList = document.querySelector('[data-spreadsheet-smart-list]');
const spreadsheetBillingSummary = document.querySelector('[data-spreadsheet-billing-summary]');
const spreadsheetSmartTitle = document.querySelector('[data-spreadsheet-smart-title]');
const spreadsheetOriginal = document.querySelector('[data-spreadsheet-original]');
const spreadsheetConfig = document.querySelector('[data-spreadsheet-config]');
const spreadsheetConfigList = document.querySelector('[data-spreadsheet-config-list]');
const spreadsheetToggleEdit = document.querySelector('[data-spreadsheet-toggle-edit]');
const nativeSheetControls = document.querySelector('[data-native-sheet-controls]');
const nativeAddRow = document.querySelector('[data-native-add-row]');
const nativeAddColumn = document.querySelector('[data-native-add-column]');
const nativeRemoveColumn = document.querySelector('[data-native-remove-column]');
const nativeConfigForm = document.querySelector('[data-native-config-form]');
const configWorkbookNameInput = document.querySelector('[data-config-workbook-name]');
const configWorksheetNameInput = document.querySelector('[data-config-worksheet-name]');
const spreadsheetTabButtons = Array.from(document.querySelectorAll('[data-spreadsheet-tab]'));
const moneyCalculator = document.querySelector('[data-money-calculator]');
const spreadsheetGrade = document.querySelector('[data-spreadsheet-grade]');
const futureCalculator = document.querySelector('[data-future-calculator]');
const moneyMonthInput = document.querySelector('[data-money-month]');
const dayStoragePrefix = 'study-guide-day:';
const taskStorageKey = 'trilha-tasks';
const taskAlertFiredKey = 'trilha-task-alerts-fired';
const spreadsheetStorageKey = 'trilha-spreadsheet';
const spreadsheetSheetsStorageKey = 'trilha-spreadsheet-sheets';
let spreadsheetRows = 25;
let spreadsheetColumns = 10;
let spreadsheetEditMode = false;
let cachedSpreadsheetOutstandingDebt = 0;
let spreadsheetOutstandingDebtNeedsRefresh = true;
let showAllTasks = false;
const weekdayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const monthNames = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];
const calendarMonths = [
  { year: 2026, month: 9, firstDay: 1, lastDay: 31 },
  { year: 2026, month: 10, firstDay: 1, lastDay: 30 },
  { year: 2026, month: 11, firstDay: 1, lastDay: 31 },
  { year: 2027, month: 0, firstDay: 1, lastDay: 31 },
  { year: 2027, month: 1, firstDay: 1, lastDay: 28 },
  { year: 2027, month: 2, firstDay: 1, lastDay: 31 },
  { year: 2027, month: 3, firstDay: 1, lastDay: 30 },
  { year: 2027, month: 4, firstDay: 1, lastDay: 31 },
  { year: 2027, month: 5, firstDay: 1, lastDay: 30 },
  { year: 2027, month: 6, firstDay: 1, lastDay: 31 },
  { year: 2027, month: 7, firstDay: 1, lastDay: 31 },
  { year: 2027, month: 8, firstDay: 1, lastDay: 30 },
  { year: 2027, month: 9, firstDay: 1, lastDay: 31 },
  { year: 2027, month: 10, firstDay: 1, lastDay: 30 },
  { year: 2027, month: 11, firstDay: 1, lastDay: 31 }
];
let calendarStartIndex = 0;
const studyPlan = {
  '2027-11-17': {
    track: 'etec', title: 'Interpretação de texto',
    goal: 'Identificar tema, ideia principal e informações que o texto sugere.',
    activity: 'Leia uma notícia ou crônica curta. Resuma a ideia central e anote duas pistas do texto que apoiem sua interpretação.',
    minutes: 40, lesson: 'lesson-etec-texto', action: 'Abrir interpretação'
  },
  '2027-11-18': {
    track: 'ds', title: 'Lógica e algoritmos',
    goal: 'Transformar um problema em uma sequência clara de passos.',
    activity: 'Escreva em linguagem comum como comparar dois números e decidir qual é o maior. Depois teste os passos com outros valores.',
    minutes: 35, lesson: 'lesson-ds-logica', action: 'Abrir lógica'
  },
  '2027-11-19': {
    track: 'etec', title: 'Frações e operações',
    goal: 'Revisar operações e simplificação de frações.',
    activity: 'Resolva cinco exercícios misturando soma, subtração e multiplicação de frações. Confira cada resultado usando uma estimativa.',
    minutes: 40, lesson: 'lesson-etec-matematica', action: 'Abrir matemática'
  },
  '2027-11-20': {
    track: 'ds', title: 'HTML: estrutura da página',
    goal: 'Entender como organizar conteúdo com elementos HTML.',
    activity: 'Monte uma página com cabeçalho, título, parágrafos, uma lista e um botão. Escolha elementos pelo significado de cada parte.',
    minutes: 40, lesson: 'lesson-ds-html-css', action: 'Abrir HTML e CSS'
  },
  '2027-11-21': {
    track: 'etec', title: 'Porcentagem e proporção',
    goal: 'Resolver situações com descontos, aumentos e comparação de quantidades.',
    activity: 'Crie três problemas de porcentagem do cotidiano e resolva-os mostrando as etapas, não só a resposta final.',
    minutes: 50, lesson: 'lesson-etec-matematica', action: 'Abrir matemática'
  },
  '2027-11-22': {
    track: 'ds', title: 'CSS: cores e layout',
    goal: 'Separar conteúdo e apresentação e controlar o visual com CSS.',
    activity: 'Estilize a página que você montou: escolha cores, ajuste espaçamentos e organize os elementos em cartões.',
    minutes: 45, lesson: 'lesson-ds-html-css', action: 'Abrir HTML e CSS'
  },
  '2027-11-23': {
    track: 'etec', title: 'Ciências e ecologia',
    goal: 'Revisar ecossistemas, cadeias alimentares e relações entre seres vivos.',
    activity: 'Desenhe uma cadeia alimentar de um ambiente conhecido. Marque produtores, consumidores e o que poderia mudar se uma espécie desaparecesse.',
    minutes: 40, lesson: 'lesson-etec-ciencias', action: 'Abrir ciências'
  },
  '2027-11-24': {
    track: 'ds', title: 'JavaScript: variáveis e condições',
    goal: 'Usar valores e decisões para controlar o comportamento de uma página.',
    activity: 'Faça um botão que aumente um contador. Depois, mostre uma mensagem diferente quando o contador chegar a um valor escolhido.',
    minutes: 45, lesson: 'lesson-ds-javascript', action: 'Abrir JavaScript'
  },
  '2027-11-25': {
    track: 'etec', title: 'História: causas e consequências',
    goal: 'Relacionar acontecimentos históricos em vez de decorar datas isoladas.',
    activity: 'Escolha um acontecimento estudado na escola. Faça uma linha do tempo curta e registre uma causa e uma consequência.',
    minutes: 40, lesson: 'lesson-etec-historia', action: 'Abrir história'
  },
  '2027-11-26': {
    track: 'ds', title: 'Repetições e funções',
    goal: 'Reconhecer tarefas repetidas e organizar ações em funções reutilizáveis.',
    activity: 'Escreva uma função que receba dois números e devolva a soma. Pense em como repetir uma ação sem copiar o mesmo código várias vezes.',
    minutes: 45, lesson: 'lesson-ds-funcoes', action: 'Abrir funções'
  },
  '2027-11-27': {
    track: 'etec', title: 'Geografia: mapas e gráficos',
    goal: 'Ler informações espaciais e comparar dados apresentados visualmente.',
    activity: 'Escolha um mapa ou gráfico de uma notícia. Explique o que ele mostra, quais são as unidades e que conclusão não dá para tirar dali.',
    minutes: 40, lesson: 'lesson-etec-geografia', action: 'Abrir geografia'
  },
  '2027-11-28': {
    track: 'ds', title: 'Projeto curto: página pessoal',
    goal: 'Juntar HTML e CSS em uma página pequena e organizada.',
    activity: 'Crie uma página sobre um hobby com título, texto, lista e cartões. Teste a leitura em uma tela estreita e ajuste o layout.',
    minutes: 60, lesson: 'lesson-ds-html-css', action: 'Abrir HTML e CSS'
  },
  '2027-11-29': {
    track: 'etec', title: 'Inglês: leitura por contexto',
    goal: 'Compreender a ideia geral sem traduzir cada palavra.',
    activity: 'Leia um texto curto em inglês. Use título, imagens, cognatos e palavras conhecidas para explicar o assunto em português.',
    minutes: 35, lesson: 'lesson-etec-ingles', action: 'Abrir inglês'
  },
  '2027-11-30': {
    track: 'ds', title: 'Dados e organização',
    goal: 'Entender como listas, objetos e tabelas organizam informações.',
    activity: 'Planeje os dados de um aplicativo de tarefas: quais informações cada tarefa precisa ter e como você encontraria as concluídas?',
    minutes: 40, lesson: 'lesson-ds-banco-dados', action: 'Abrir bancos de dados'
  },
  '2027-12-01': {
    track: 'etec', title: 'Revisão ETEC: questões variadas',
    goal: 'Praticar a leitura do enunciado e escolher uma estratégia antes de responder.',
    activity: 'Resolva algumas questões de prova anterior oficial de matérias diferentes. Marque as que errou e anote por que a resposta correta faz sentido.',
    minutes: 50, lesson: 'lesson-etec-matematica', action: 'Abrir trilha ETEC'
  },
  '2027-12-02': {
    track: 'ds', title: 'Git, testes e depuração',
    goal: 'Entender como acompanhar mudanças e investigar problemas.',
    activity: 'Faça uma pequena alteração no seu projeto. Confira o que mudou, teste um caso normal e um caso diferente e anote qualquer erro encontrado.',
    minutes: 45, lesson: 'lesson-ds-git-testes', action: 'Abrir Git e testes'
  },
  '2027-12-03': {
    track: 'etec', title: 'Simulado e correção',
    goal: 'Treinar concentração e descobrir quais assuntos merecem mais revisão.',
    activity: 'Faça um conjunto de questões anteriores com tempo marcado. Na correção, classifique cada erro: conteúdo, interpretação ou falta de atenção.',
    minutes: 60, lesson: 'lesson-etec-texto', action: 'Abrir trilha ETEC'
  },
  '2027-12-04': {
    track: 'ds', title: 'Mini projeto de DS',
    goal: 'Combinar estrutura, estilo e comportamento em algo que você consiga explicar.',
    activity: 'Melhore uma página ou app seu. Escolha uma mudança pequena, implemente, teste e escreva o que cada parte alterada faz.',
    minutes: 60, lesson: 'lesson-ds-javascript', action: 'Abrir trilha de DS'
  },
  '2027-12-05': {
    track: 'both', title: 'Revisão final e próximos passos',
    goal: 'Reconhecer o que avançou e escolher o que continuará estudando.',
    activity: 'Revise suas anotações, escolha um assunto que ainda parece difícil em cada trilha e escreva um próximo passo concreto para cada um.',
    minutes: 45
  }
};

let selectedDate = '2027-11-17';

function getLocalDate(date) {
  const value = date || new Date();
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

function getTasks() {
  try {
    const tasks = JSON.parse(localStorage.getItem(taskStorageKey));
    return Array.isArray(tasks) ? tasks : [];
  } catch (error) {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(taskStorageKey, JSON.stringify(tasks));
}

let taskAlarmAudioContext = null;

function getFiredTaskAlerts() {
  try {
    const value = JSON.parse(localStorage.getItem(taskAlertFiredKey));
    return value && typeof value === 'object' ? value : {};
  } catch (error) {
    return {};
  }
}

function markTaskAlertFired(taskId) {
  const fired = getFiredTaskAlerts();
  fired[taskId] = new Date().toISOString();
  localStorage.setItem(taskAlertFiredKey, JSON.stringify(fired));
}

function initializeTaskAlarmAudio() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!taskAlarmAudioContext) taskAlarmAudioContext = new AudioContextClass();
  if (taskAlarmAudioContext.state === 'suspended') {
    taskAlarmAudioContext.resume();
  }
  return taskAlarmAudioContext;
}

function playTaskAlarm(alarm) {
  const context = initializeTaskAlarmAudio();
  if (!context) return;

  const settings = alarm || { sound: 'classic', repeat: 3, volume: 40 };
  const repeatCount = Math.max(1, Math.min(5, Number(settings.repeat || 3)));
  const volume = Math.max(0, Math.min(100, Number(settings.volume || 40))) / 100;
  const pattern = settings.sound === 'samsung'
    ? [
        { frequency: 523, offset: 0, duration: 0.18 },
        { frequency: 659, offset: 0.18, duration: 0.18 },
        { frequency: 784, offset: 0.36, duration: 0.18 },
        { frequency: 1047, offset: 0.54, duration: 0.28 }
      ]
    : settings.sound === 'beep'
      ? [
          { frequency: 880, offset: 0, duration: 0.14 },
          { frequency: 880, offset: 0.18, duration: 0.14 },
          { frequency: 880, offset: 0.36, duration: 0.14 }
        ]
      : [
          { frequency: 880, offset: 0, duration: 0.22 },
          { frequency: 660, offset: 0.24, duration: 0.22 },
          { frequency: 880, offset: 0.48, duration: 0.22 },
          { frequency: 660, offset: 0.72, duration: 0.22 }
        ];

  for (let cycle = 0; cycle < repeatCount; cycle += 1) {
    const cycleStart = cycle * (settings.sound === 'classic' ? 1.15 : 1);
    pattern.forEach(function(beep) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const start = context.currentTime + cycleStart + beep.offset;
      oscillator.type = settings.sound === 'beep'
        ? 'square'
        : settings.sound === 'samsung'
          ? 'triangle'
          : 'sawtooth';
      oscillator.frequency.value = beep.frequency;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume * 0.25), start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + beep.duration);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + beep.duration + 0.02);
    });
  }
}

function showTaskAlarmToast(title) {
  const toast = document.createElement('div');
  toast.className = 'task-toast';
  toast.textContent = 'Hora da tarefa: ' + title;
  document.body.appendChild(toast);
  window.setTimeout(function() {
    toast.remove();
  }, 7000);
}

function triggerTaskAlarm(task) {
  playTaskAlarm(task.alarm);
  showTaskAlarmToast(task.title);

  if ('Notification' in window && Notification.permission === 'granted') {
    const notification = new Notification('Hora da tarefa', {
      body: task.title,
      icon: './icon.svg',
      tag: 'task-' + task.id
    });
    notification.onclick = function() {
      window.focus();
      notification.close();
    };
  }
}

function updateTaskAlertStatus(message) {
  if (!taskAlertStatus) return;
  if (message) {
    taskAlertStatus.textContent = message;
    return;
  }
  if (!('Notification' in window)) {
    taskAlertStatus.textContent = 'Este navegador não suporta notificações. O aviso visual e sonoro continuará disponível.';
  } else if (Notification.permission === 'granted') {
    taskAlertStatus.textContent = 'Notificações ativadas. O alerta tocará no horário da tarefa.';
  } else if (Notification.permission === 'denied') {
    taskAlertStatus.textContent = 'Notificações bloqueadas. Permita-as nas configurações do navegador.';
  } else {
    taskAlertStatus.textContent = 'A notificação será enviada no horário da tarefa.';
  }
}

function checkTaskAlarms() {
  if (!getTasks().length) return;
  const now = new Date();
  const fired = getFiredTaskAlerts();

  getTasks().forEach(function(task) {
    if (task.done || (task.alarm && task.alarm.enabled === false) || !task.time || !task.date || fired[task.id]) return;

    const dateParts = task.date.split('-').map(Number);
    const timeParts = task.time.split(':').map(Number);
    const scheduled = new Date(dateParts[0], dateParts[1] - 1, dateParts[2], timeParts[0], timeParts[1], 0);
    const delay = now.getTime() - scheduled.getTime();

    if (delay >= 0 && delay <= 24 * 60 * 60 * 1000) {
      markTaskAlertFired(task.id);
      triggerTaskAlarm(task);
    }
  });
}

function formatTaskDate(date) {
  const parts = date.split('-').map(Number);
  const value = new Date(parts[0], parts[1] - 1, parts[2]);
  return value.toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit'
  });
}

function sortTasks(tasks) {
  return tasks.slice().sort(function(first, second) {
    if (first.done !== second.done) {
      return first.done ? 1 : -1;
    }

    const firstDateTime = first.date + 'T' + (first.time || '23:59');
    const secondDateTime = second.date + 'T' + (second.time || '23:59');
    return firstDateTime.localeCompare(secondDateTime);
  });
}

function getSpreadsheetData() {
  const state = getSpreadsheetSheetsState();
  const sheet = getActiveSpreadsheetSheet(state);
  return sheet && sheet.data && typeof sheet.data === 'object' ? sheet.data : {};
}

function getActiveSpreadsheetWorkbook(state) {
  return state.workbooks.find(function(workbook) { return workbook.id === state.activeWorkbookId; });
}

function getActiveSpreadsheetSheet(state) {
  const workbook = getActiveSpreadsheetWorkbook(state);
  return workbook && workbook.sheets.find(function(sheet) { return sheet.id === state.activeSheetId; });
}

function getSpreadsheetSheetsState() {
  try {
    const saved = JSON.parse(localStorage.getItem(spreadsheetSheetsStorageKey));
    if (saved && Array.isArray(saved.workbooks) && saved.workbooks.length) {
      const activeWorkbookExists = saved.workbooks.some(function(workbook) { return workbook.id === saved.activeWorkbookId; });
      const activeWorkbookId = activeWorkbookExists ? saved.activeWorkbookId : saved.workbooks[0].id;
      const activeWorkbook = saved.workbooks.find(function(workbook) { return workbook.id === activeWorkbookId; });
      const activeSheetExists = activeWorkbook.sheets.some(function(sheet) { return sheet.id === saved.activeSheetId; });
      saved.workbooks.forEach(function(workbook) {
        if (!workbook.source) {
          workbook.source = /^(?:planilha(?:\s+\d+)?|nova planilha(?:\s+\d+)?)$/i.test(workbook.name)
            ? 'native'
            : 'imported';
        }
      });
      return {
        activeWorkbookId: activeWorkbookId,
        activeSheetId: activeSheetExists ? saved.activeSheetId : activeWorkbook.sheets[0].id,
        workbooks: saved.workbooks
      };
    }
    if (saved && Array.isArray(saved.sheets) && saved.sheets.length) {
      const workbook = {
        id: 'legacy-workbook',
        name: 'Planilha 1',
        source: 'imported',
        sheets: saved.sheets.map(function(oldSheet, index) {
          return {
            id: oldSheet.id || 'legacy-sheet-' + index,
            name: String(oldSheet.name || 'Planilha' + (index + 1)).slice(0, 31),
            data: oldSheet.data || {},
            rows: oldSheet.rows || 25,
            columns: oldSheet.columns || 10
          };
        })
      };
      const activeSheet = workbook.sheets.find(function(sheet) { return sheet.id === saved.activeId; }) || workbook.sheets[0];
      return {
        activeWorkbookId: workbook.id,
        activeSheetId: activeSheet.id,
        workbooks: [workbook]
      };
    }
  } catch (error) {
    // Falls back to the original single-sheet storage below.
  }

  try {
    const legacyData = JSON.parse(localStorage.getItem(spreadsheetStorageKey));
    const data = legacyData && typeof legacyData === 'object' ? legacyData : {};
    return {
      activeWorkbookId: 'workbook-1',
      activeSheetId: 'sheet-1',
      workbooks: [{
        id: 'workbook-1',
        name: 'Planilha 1',
        source: 'native',
        sheets: [{ id: 'sheet-1', name: 'Planilha1', data: data, rows: 25, columns: 10 }]
      }]
    };
  } catch (error) {
    return {
      activeWorkbookId: 'workbook-1',
      activeSheetId: 'sheet-1',
      workbooks: [{
        id: 'workbook-1',
        name: 'Planilha 1',
        source: 'native',
        sheets: [{ id: 'sheet-1', name: 'Planilha1', data: {}, rows: 25, columns: 10 }]
      }]
    };
  }
}

function saveSpreadsheetData(data) {
  const state = getSpreadsheetSheetsState();
  const sheet = getActiveSpreadsheetSheet(state);
  if (sheet) {
    sheet.data = data;
    sheet.rows = spreadsheetRows;
    sheet.columns = spreadsheetColumns;
  }
  spreadsheetOutstandingDebtNeedsRefresh = true;
  saveSpreadsheetSheetsState(state);
  localStorage.setItem(spreadsheetStorageKey, JSON.stringify(data));
}

function saveSpreadsheetSheetsState(state) {
  spreadsheetOutstandingDebtNeedsRefresh = true;
  localStorage.setItem(spreadsheetSheetsStorageKey, JSON.stringify(state));
  const active = getActiveSpreadsheetSheet(state);
  if (active) {
    localStorage.setItem(spreadsheetStorageKey, JSON.stringify(active.data || {}));
  }
}

function createSheetId() {
  return 'sheet-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
}

function uniqueWorkbookName(state, preferredName) {
  const baseName = String(preferredName || 'Nova planilha').trim() || 'Nova planilha';
  const names = state.workbooks.map(function(workbook) { return workbook.name; });
  if (!names.includes(baseName)) {
    return baseName;
  }
  let number = 2;
  while (names.includes(baseName + ' ' + number)) {
    number += 1;
  }
  return baseName + ' ' + number;
}

function uniqueWorksheetName(workbook, preferredName) {
  const baseName = String(preferredName || 'Planilha1').trim().slice(0, 31) || 'Planilha1';
  const names = workbook.sheets.map(function(sheet) { return sheet.name; });
  if (!names.includes(baseName)) return baseName;
  let number = 2;
  while (names.includes(baseName + ' ' + number)) number += 1;
  return (baseName + ' ' + number).slice(0, 31);
}

function resetSpreadsheetEditMode() {
  spreadsheetEditMode = false;
  if (spreadsheetToggleEdit) spreadsheetToggleEdit.textContent = 'Ativar edição';
  if (formulaInput) formulaInput.disabled = true;
}

function parseDelimitedText(text) {
  const separator = text.includes('\t') && !text.includes(';') && !text.includes(',')
    ? '\t'
    : (text.includes(';') && !text.includes(',') ? ';' : ',');
  const rows = [];
  let row = [];
  let value = '';
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '"') {
      if (quoted && text[index + 1] === '"') {
        value += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === separator && !quoted) {
      row.push(value.trim());
      value = '';
    } else if ((character === '\n' || character === '\r') && !quoted) {
      if (character === '\r' && text[index + 1] === '\n') {
        index += 1;
      }
      row.push(value.trim());
      rows.push(row);
      row = [];
      value = '';
    } else {
      value += character;
    }
  }
  row.push(value.trim());
  if (row.length > 1 || row[0] !== '') {
    rows.push(row);
  }
  return rows;
}

function renderSpreadsheetSheetMenu() {
  if (!spreadsheetSheetMenu) {
    return;
  }
  const state = getSpreadsheetSheetsState();
  const buttons = [];
  state.workbooks.forEach(function(workbook) {
    const item = document.createElement('div');
    item.className = 'spreadsheet-sheet-item';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'spreadsheet-sheet-button';
    button.textContent = workbook.name;
    button.setAttribute('aria-pressed', String(workbook.id === state.activeWorkbookId));
    button.addEventListener('click', function() {
      resetSpreadsheetEditMode();
      state.activeWorkbookId = workbook.id;
      state.activeSheetId = workbook.sheets[0].id;
      saveSpreadsheetSheetsState(state);
      spreadsheetRows = Number(workbook.sheets[0].rows) || 25;
      spreadsheetColumns = Number(workbook.sheets[0].columns) || 10;
      if (spreadsheetSearch) spreadsheetSearch.value = '';
      formulaInput.value = '';
      selectedCellLabel.textContent = 'A1';
      renderSpreadsheetSheetMenu();
      loadActiveWorkbookCalculatorData();
      activateSpreadsheetView();
      renderSpreadsheet();
    });

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'spreadsheet-sheet-close';
    close.textContent = '×';
    close.setAttribute('aria-label', 'Fechar ' + workbook.name);
    close.addEventListener('click', function() {
      if (state.workbooks.length === 1) {
        window.alert('Mantenha pelo menos uma planilha aberta.');
        return;
      }
      if (!window.confirm('Fechar "' + workbook.name + '" e suas abas?')) {
        return;
      }
      const wasActiveWorkbook = state.activeWorkbookId === workbook.id;
      const index = state.workbooks.findIndex(function(item) { return item.id === workbook.id; });
      state.workbooks.splice(index, 1);
      if (state.activeWorkbookId === workbook.id) {
        const activeWorkbook = state.workbooks[Math.max(0, index - 1)];
        state.activeWorkbookId = activeWorkbook.id;
        state.activeSheetId = activeWorkbook.sheets[0].id;
      }
      saveSpreadsheetSheetsState(state);
      const active = getActiveSpreadsheetSheet(state);
      spreadsheetRows = Number(active.rows) || 25;
      spreadsheetColumns = Number(active.columns) || 10;
      renderSpreadsheetSheetMenu();
      if (wasActiveWorkbook) loadActiveWorkbookCalculatorData();
      renderSpreadsheet();
    });

    item.appendChild(button);
    item.appendChild(close);
    buttons.push(item);
  });
  spreadsheetSheetMenu.replaceChildren.apply(spreadsheetSheetMenu, buttons);
  renderSpreadsheetWorksheetMenu();
}

function renderSpreadsheetWorksheetMenu() {
  if (!spreadsheetWorksheetMenu) return;
  const state = getSpreadsheetSheetsState();
  const workbook = getActiveSpreadsheetWorkbook(state);
  const buttons = [];
  if (workbook) {
    workbook.sheets.forEach(function(sheet) {
      const item = document.createElement('div');
      item.className = 'spreadsheet-sheet-item';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'spreadsheet-sheet-button';
      button.textContent = sheet.name;
      button.setAttribute('aria-pressed', String(sheet.id === state.activeSheetId));
      button.addEventListener('click', function() {
        resetSpreadsheetEditMode();
        state.activeSheetId = sheet.id;
        saveSpreadsheetSheetsState(state);
        spreadsheetRows = Number(sheet.rows) || 25;
        spreadsheetColumns = Number(sheet.columns) || 10;
        if (spreadsheetSearch) spreadsheetSearch.value = '';
        formulaInput.value = '';
        selectedCellLabel.textContent = 'A1';
        renderSpreadsheetWorksheetMenu();
        renderSpreadsheet();
      });
      item.appendChild(button);
      buttons.push(item);
    });
  }
  spreadsheetWorksheetMenu.replaceChildren.apply(spreadsheetWorksheetMenu, buttons);
}

const moneyStorageKey = 'trilha-money-calculator';
const futureStorageKey = 'trilha-future-calculator';
let selectedMoneyMonth = getLocalDate().slice(0, 7);

function getActiveCalculatorWorkbookId() {
  const state = getSpreadsheetSheetsState();
  return state.activeWorkbookId || 'workbook-1';
}

function getCalculatorData(storageKey) {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey));
    const workbookId = getActiveCalculatorWorkbookId();
    if (value && value.workbooks && typeof value.workbooks === 'object') {
      const workbookData = value.workbooks[workbookId];
      return workbookData && typeof workbookData === 'object' ? workbookData : { months: {} };
    }
    if (value && value.months && typeof value.months === 'object') {
      const migrated = { workbooks: {} };
      migrated.workbooks[workbookId] = value;
      localStorage.setItem(storageKey, JSON.stringify(migrated));
      return value;
    }
    return { months: {} };
  } catch (error) {
    return { months: {} };
  }
}

function saveCalculatorData(storageKey, data) {
  let state;
  try {
    state = JSON.parse(localStorage.getItem(storageKey));
  } catch (error) {
    state = null;
  }
  if (!state || !state.workbooks || typeof state.workbooks !== 'object') {
    const legacy = state && state.months && typeof state.months === 'object' ? state : null;
    state = { workbooks: {} };
    if (legacy) state.workbooks[getActiveCalculatorWorkbookId()] = legacy;
  }
  state.workbooks[getActiveCalculatorWorkbookId()] = data;
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function getMoneyCalculatorData() {
  return getCalculatorData(moneyStorageKey);
}

function saveMoneyCalculatorData(data) {
  saveCalculatorData(moneyStorageKey, data);
}

function getFutureCalculatorData() {
  return getCalculatorData(futureStorageKey);
}

function saveFutureCalculatorData(data) {
  saveCalculatorData(futureStorageKey, data);
}

function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

const incomeNames = ['Salário', 'Freelances', 'Investimentos', 'Outras entradas'];
const expenseNames = ['Moradia', 'Alimentação', 'Contas', 'Transporte', 'Barbeiro', 'Saúde', 'Lazer', 'Outros gastos', 'Investimentos', 'Poupança'];

function getEffectiveMoneyMonth(saved, month) {
  const direct = saved.months && saved.months[month] ? saved.months[month] : {};
  const result = {};

  ['income', 'expense'].forEach(function(kind) {
    const inputCount = kind === 'income' ? incomeNames.length : expenseNames.length;
    for (let index = 0; index < inputCount; index += 1) {
      const valueKey = kind + '-' + index;
      const typeKey = kind + '-type-' + index;
      const directValue = direct[valueKey];
      const directType = direct[typeKey];

      if (directValue !== undefined || directType !== undefined) {
        result[valueKey] = directType === 'unique' ? '' : directValue || '';
        result[typeKey] = directType === 'unique' ? 'monthly' : directType || 'monthly';
        continue;
      }

      const previousMonths = Object.keys(saved.months || {})
        .filter(function(item) { return item < month; })
        .sort()
        .reverse();
      let found = false;
      previousMonths.some(function(previousMonth) {
        const previousData = saved.months[previousMonth];
        if (!previousData || previousData[typeKey] !== 'monthly') return false;
        if (!previousData[valueKey]) return false;
        result[valueKey] = previousData[valueKey];
        result[typeKey] = 'monthly';
        found = true;
        return true;
      });
      if (!found) {
        result[valueKey] = '';
        result[typeKey] = 'monthly';
      }
    }
  });

  return result;
}

function renderMoneyStatement(incomeValues, expenseValues) {
  const statement = document.querySelector('[data-money-statement]');
  if (!statement) return { incomeTotal: 0, expenseTotal: 0 };

  const rows = [];
  incomeValues.forEach(function(value, index) {
    if (value <= 0) return;
    const type = document.querySelectorAll('[data-income-type]')[index].value;
    const description = index === 3
      ? document.querySelector('[data-income-description]').value.trim()
      : '';
    rows.push({
      name: description ? 'Outros: ' + description : incomeNames[index],
      value: value,
      kind: 'income',
      type: type,
      source: 'input',
      index: index
    });
  });
  expenseValues.forEach(function(value, index) {
    if (value <= 0) return;
    const type = document.querySelectorAll('[data-expense-type]')[index].value;
    const description = index === 7
      ? document.querySelector('[data-expense-description]').value.trim()
      : '';
    rows.push({
      name: description ? 'Outros: ' + description : expenseNames[index],
      value: value,
      kind: 'expense',
      type: type,
      source: 'input',
      index: index
    });
  });

  const saved = getMoneyCalculatorData();
  const monthData = saved.months && saved.months[selectedMoneyMonth] ? saved.months[selectedMoneyMonth] : {};
  const transactions = Array.isArray(monthData.transactions) ? monthData.transactions : [];
  transactions.forEach(function(transaction, index) {
    rows.push({
      name: transaction.name,
      value: transaction.value,
      kind: transaction.kind,
      type: transaction.type,
      source: 'transaction',
      index: index
    });
  });

  statement.replaceChildren();
  if (!rows.length) {
    const emptyRow = document.createElement('div');
    emptyRow.className = 'statement-row';
    const emptyMessage = document.createElement('strong');
    emptyMessage.textContent = 'Nenhum movimento registrado';
    emptyRow.appendChild(emptyMessage);
    const emptyType = document.createElement('span');
    emptyType.textContent = '-';
    emptyRow.appendChild(emptyType);
    const emptyValue = document.createElement('span');
    emptyValue.textContent = '-';
    emptyRow.appendChild(emptyValue);
    statement.appendChild(emptyRow);
  } else {
    rows.forEach(function(row) {
      const sign = row.kind === 'income' ? '+' : '-';
      const element = document.createElement('div');
      element.className = 'statement-row';
      const name = document.createElement('strong');
      name.textContent = row.name;
      element.appendChild(name);
      const type = document.createElement('span');
      type.textContent = row.type === 'monthly' ? 'Mensal' : 'Único';
      element.appendChild(type);
      const value = document.createElement('strong');
      value.className = row.kind;
      value.textContent = sign + ' ' + formatCurrency(row.value);
      element.appendChild(value);
      const removeButton = document.createElement('button');
      removeButton.className = 'statement-remove';
      removeButton.type = 'button';
      removeButton.dataset.statementRemove = row.source;
      removeButton.dataset.statementKind = row.kind;
      removeButton.dataset.statementIndex = String(row.index);
      removeButton.setAttribute('aria-label', 'Remover ' + row.name + ' do extrato');
      removeButton.textContent = '×';
      element.appendChild(removeButton);
      statement.appendChild(element);
    });
  }

  const incomeTotal = rows.reduce(function(total, row) {
    return row.kind === 'income' ? total + row.value : total;
  }, 0);
  const expenseTotal = rows.reduce(function(total, row) {
    return row.kind === 'expense' ? total + row.value : total;
  }, 0);
  const balance = incomeTotal - expenseTotal;
  document.querySelector('[data-statement-income]').textContent = formatCurrency(incomeTotal);
  document.querySelector('[data-statement-expense]').textContent = formatCurrency(expenseTotal);
  document.querySelector('[data-statement-balance]').textContent = formatCurrency(balance);

  const periodDate = new Date(selectedMoneyMonth + '-01T12:00:00');
  document.querySelector('[data-money-statement-period]').textContent = periodDate.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric'
  });

  const currentMonth = getLocalDate().slice(0, 7);
  const status = document.querySelector('[data-money-statement-status]');
  if (selectedMoneyMonth < currentMonth) status.textContent = 'Fechado no último dia';
  else if (selectedMoneyMonth > currentMonth) status.textContent = 'Planejado';
  else status.textContent = 'Em aberto até o último dia';
  return { incomeTotal: incomeTotal, expenseTotal: expenseTotal };
}

function getMoneyMonthTotals(saved, month) {
  const monthData = saved.months[month] || {};
  const effective = getEffectiveMoneyMonth(saved, month);
  let income = 0;
  let expense = 0;
  incomeNames.forEach(function(_, index) {
    income += Number(effective['income-' + index]) || 0;
  });
  expenseNames.forEach(function(_, index) {
    expense += Number(effective['expense-' + index]) || 0;
  });
  (Array.isArray(monthData.transactions) ? monthData.transactions : []).forEach(function(transaction) {
    const value = Number(transaction.value) || 0;
    if (transaction.kind === 'income') income += value;
    if (transaction.kind === 'expense') expense += value;
  });
  return { income: income, expense: expense };
}

function renderMoneyHistorySummary() {
  const summary = document.querySelector('[data-money-history-summary]');
  if (!summary) return;

  const saved = getMoneyCalculatorData();
  if (!saved.months) saved.months = {};
  const months = Object.keys(saved.months).filter(function(month) {
    return /^\d{4}-\d{2}$/.test(month);
  }).sort();
  let totalIncome = 0;
  let totalExpense = 0;
  let countedMonths = 0;

  months.forEach(function(month) {
    const monthData = saved.months[month] || {};
    const hasEntries = Object.keys(monthData).some(function(key) {
      return /^(income|expense)-\d+$/.test(key) && Number(monthData[key]) !== 0;
    }) || (Array.isArray(monthData.transactions) && monthData.transactions.length > 0);
    if (!hasEntries) return;
    const totals = getMoneyMonthTotals(saved, month);
    totalIncome += totals.income;
    totalExpense += totals.expense;
    countedMonths += 1;
  });

  const accumulatedBalance = totalIncome - totalExpense;
  const outstandingDebt = getSpreadsheetOutstandingDebt();
  const availableAfterDebt = accumulatedBalance - outstandingDebt;
  summary.replaceChildren(
    createBillingMetric('Saldo acumulado · ' + countedMonths + ' meses', formatCurrency(accumulatedBalance), 'money-history-total'),
    createBillingMetric('Dívidas em aberto na planilha', formatCurrency(outstandingDebt), 'money-history-total'),
    createBillingMetric('Saldo após quitar dívidas', formatCurrency(availableAfterDebt), 'money-history-total')
  );
}

function calculateMoney() {
  const incomeInputs = Array.from(document.querySelectorAll('[data-income]'));
  const expenseInputs = Array.from(document.querySelectorAll('[data-expense]'));
  const incomeTypes = Array.from(document.querySelectorAll('[data-income-type]'));
  const expenseTypes = Array.from(document.querySelectorAll('[data-expense-type]'));
  const incomeValues = incomeInputs.map(function(input) { return Number(input.value) || 0; });
  const expenseValues = expenseInputs.map(function(input) { return Number(input.value) || 0; });
  const totals = renderMoneyStatement(incomeValues, expenseValues);
  const balance = totals.incomeTotal - totals.expenseTotal;

  document.querySelector('[data-income-total]').textContent = formatCurrency(totals.incomeTotal);
  document.querySelector('[data-expense-total]').textContent = formatCurrency(totals.expenseTotal);
  document.querySelector('[data-money-balance]').textContent = formatCurrency(balance);
  document.querySelector('[data-money-balance]').closest('.money-result').classList.toggle('negative', balance < 0);

  const saved = getMoneyCalculatorData();
  if (!saved.months) saved.months = {};
  const monthData = saved.months[selectedMoneyMonth] || {};
  incomeInputs.forEach(function(input, index) {
    monthData['income-' + index] = incomeTypes[index].value === 'monthly' ? input.value : '';
    monthData['income-type-' + index] = 'monthly';
  });
  const incomeDescriptionInput = document.querySelector('[data-income-description]');
  monthData['income-description-3'] = incomeTypes[3].value === 'monthly' ? incomeDescriptionInput.value : '';
  expenseInputs.forEach(function(input, index) {
    monthData['expense-' + index] = expenseTypes[index].value === 'monthly' ? input.value : '';
    monthData['expense-type-' + index] = 'monthly';
  });
  const descriptionInput = document.querySelector('[data-expense-description]');
  monthData['expense-description-7'] = expenseTypes[7].value === 'monthly' ? descriptionInput.value : '';
  saved.months[selectedMoneyMonth] = monthData;
  saveMoneyCalculatorData(saved);
  renderMoneyHistorySummary();
}

function addUniqueMoneyTransaction(kind, index, input) {
  const value = Number(input.value);
  if (!Number.isFinite(value) || value <= 0) return;

  const names = kind === 'income' ? incomeNames : expenseNames;
  let name = names[index];
  const otherIndex = kind === 'income' ? 3 : 7;
  if (index === otherIndex) {
    const selector = kind === 'income' ? '[data-income-description]' : '[data-expense-description]';
    const descriptionInput = document.querySelector(selector);
    const description = descriptionInput.value.trim();
    if (!description) {
      descriptionInput.hidden = false;
      const toggleSelector = kind === 'income' ? '[data-other-income-toggle]' : '[data-other-expense-toggle]';
      document.querySelector(toggleSelector).setAttribute('aria-expanded', 'true');
      descriptionInput.setCustomValidity(kind === 'income'
        ? 'Informe a descrição de outras entradas.'
        : 'Informe a descrição de outros gastos.');
      descriptionInput.reportValidity();
      descriptionInput.focus();
      return;
    }
    descriptionInput.setCustomValidity('');
    name = 'Outros: ' + description;
    descriptionInput.value = '';
  }

  const saved = getMoneyCalculatorData();
  if (!saved.months) saved.months = {};
  const monthData = saved.months[selectedMoneyMonth] || {};
  const transactions = Array.isArray(monthData.transactions) ? monthData.transactions : [];
  transactions.push({
    name: name,
    value: value,
    kind: kind,
    type: 'unique'
  });
  monthData.transactions = transactions;
  saved.months[selectedMoneyMonth] = monthData;
  saveMoneyCalculatorData(saved);
  input.value = '';
  calculateMoney();
}

document.querySelectorAll('[data-income], [data-expense]').forEach(function(input) {
  input.addEventListener('keydown', function(event) {
    if (event.key !== 'Enter') return;
    const kind = input.hasAttribute('data-income') ? 'income' : 'expense';
    const inputs = Array.from(document.querySelectorAll(kind === 'income' ? '[data-income]' : '[data-expense]'));
    const index = inputs.indexOf(input);
    const typeInput = document.querySelectorAll(kind === 'income' ? '[data-income-type]' : '[data-expense-type]')[index];
    if (typeInput.value !== 'unique') return;
    event.preventDefault();
    addUniqueMoneyTransaction(kind, index, input);
  });
});

function loadMoneyCalculator() {
  const saved = getMoneyCalculatorData();
  const monthData = getEffectiveMoneyMonth(saved, selectedMoneyMonth);
  document.querySelectorAll('[data-income]').forEach(function(input, index) {
    input.value = monthData['income-' + index] || '';
  });
  document.querySelectorAll('[data-expense]').forEach(function(input, index) {
    input.value = monthData['expense-' + index] || '';
  });
  document.querySelectorAll('[data-income-type]').forEach(function(input, index) {
    input.value = monthData['income-type-' + index] || 'monthly';
  });
  document.querySelectorAll('[data-expense-type]').forEach(function(input, index) {
    input.value = monthData['expense-type-' + index] || 'monthly';
  });
  const incomeDescriptionInput = document.querySelector('[data-income-description]');
  incomeDescriptionInput.value = monthData['income-description-3'] || '';
  incomeDescriptionInput.hidden = !incomeDescriptionInput.value;
  document.querySelector('[data-other-income-toggle]').setAttribute('aria-expanded', String(!incomeDescriptionInput.hidden));
  incomeDescriptionInput.setCustomValidity('');
  const expenseDescriptionInput = document.querySelector('[data-expense-description]');
  expenseDescriptionInput.value = monthData['expense-description-7'] || '';
  expenseDescriptionInput.hidden = !expenseDescriptionInput.value;
  document.querySelector('[data-other-expense-toggle]').setAttribute('aria-expanded', String(!expenseDescriptionInput.hidden));
  expenseDescriptionInput.setCustomValidity('');
  calculateMoney();
}

function calculateFuture() {
  const incomeInput = document.querySelector('[data-future-income]');
  const income = incomeInput ? Number(incomeInput.value) || 0 : 0;
  const percentInputs = Array.from(document.querySelectorAll('[data-future-percent]'));
  let totalPercent = 0;
  let totalReserved = 0;

  percentInputs.forEach(function(input) {
    const percent = Math.max(0, Math.min(100, Number(input.value) || 0));
    totalPercent += percent;
    const value = income * percent / 100;
    totalReserved += value;
    const valueOutput = document.querySelector('[data-future-value="' + input.dataset.futurePercent + '"]');
    if (valueOutput) valueOutput.textContent = formatCurrency(value);
  });

  document.querySelector('[data-future-total-percent]').textContent = totalPercent + '%';
  document.querySelector('[data-future-total-value]').textContent = formatCurrency(totalReserved);
  document.querySelector('[data-future-balance]').textContent = formatCurrency(income - totalReserved);

  const saved = getFutureCalculatorData();
  if (!saved.months) saved.months = {};
  const monthData = { income: incomeInput ? incomeInput.value : '' };
  percentInputs.forEach(function(input) {
    monthData['percent-' + input.dataset.futurePercent] = input.value;
  });
  saved.months[selectedMoneyMonth] = monthData;
  saveFutureCalculatorData(saved);
}

function loadFutureCalculator() {
  const saved = getFutureCalculatorData();
  const monthData = saved.months && saved.months[selectedMoneyMonth] ? saved.months[selectedMoneyMonth] : {};
  const incomeInput = document.querySelector('[data-future-income]');
  if (incomeInput) incomeInput.value = monthData.income || '';
  document.querySelectorAll('[data-future-percent]').forEach(function(input) {
    const savedPercent = monthData['percent-' + input.dataset.futurePercent];
    input.value = savedPercent === undefined || savedPercent === ''
      ? input.defaultValue
      : savedPercent;
  });
  calculateFuture();
}

function loadActiveWorkbookCalculatorData() {
  loadMoneyCalculator();
  if (futureCalculator && !futureCalculator.hidden) loadFutureCalculator();
}

function getColumnName(index) {
  let name = '';
  let value = index + 1;
  while (value > 0) {
    const remainder = (value - 1) % 26;
    name = String.fromCharCode(65 + remainder) + name;
    value = Math.floor((value - 1) / 26);
  }
  return name;
}

function parseCellReference(reference) {
  const match = /^([A-Z]+)(\d+)$/i.exec(reference.trim());
  if (!match) {
    return null;
  }

  let column = 0;
  match[1].toUpperCase().split('').forEach(function(letter) {
    column = column * 26 + letter.charCodeAt(0) - 64;
  });

  return {
    column: column - 1,
    row: Number(match[2]) - 1
  };
}

function formatCellReference(column, row) {
  return getColumnName(column) + String(row + 1);
}

function getCellValue(reference, data) {
  const value = data[reference.toUpperCase()];
  if (value === undefined || value === null || value === '') {
    return 0;
  }
  if (typeof value === 'string' && value.startsWith('=')) {
    return evaluateFormula(value, data);
  }
  const number = Number(String(value).replace(',', '.'));
  return Number.isFinite(number) ? number : 0;
}

function evaluateFormula(formula, data) {
  if (typeof formula !== 'string' || !formula.startsWith('=')) {
    return formula;
  }

  const text = formula.slice(1).trim();
  let position = 0;

  function skipSpaces() {
    while (/\s/.test(text[position] || '')) {
      position += 1;
    }
  }

  function parseRange(argument) {
    const range = argument.trim().match(/^([A-Z]+\d+):([A-Z]+\d+)$/i);
    if (!range) {
      return null;
    }

    const start = parseCellReference(range[1]);
    const end = parseCellReference(range[2]);
    if (!start || !end) {
      return null;
    }

    const values = [];
    const startRow = Math.min(start.row, end.row);
    const endRow = Math.max(start.row, end.row);
    const startColumn = Math.min(start.column, end.column);
    const endColumn = Math.max(start.column, end.column);

    for (let row = startRow; row <= endRow; row += 1) {
      for (let column = startColumn; column <= endColumn; column += 1) {
        const reference = formatCellReference(column, row);
        values.push(getCellValue(reference, data));
      }
    }
    return values;
  }

  function parseExpression() {
    let value = parseTerm();
    while (true) {
      skipSpaces();
      if (text[position] === '+') {
        position += 1;
        value += parseTerm();
      } else if (text[position] === '-') {
        position += 1;
        value -= parseTerm();
      } else {
        return value;
      }
    }
  }

  function parseTerm() {
    let value = parseFactor();
    while (true) {
      skipSpaces();
      if (text[position] === '*') {
        position += 1;
        value *= parseFactor();
      } else if (text[position] === '/') {
        position += 1;
        const divisor = parseFactor();
        value = divisor === 0 ? 0 : value / divisor;
      } else {
        return value;
      }
    }
  }

  function parseFactor() {
    skipSpaces();

    if (text[position] === '+') {
      position += 1;
      return parseFactor();
    }
    if (text[position] === '-') {
      position += 1;
      return -parseFactor();
    }
    if (text[position] === '(') {
      position += 1;
      const value = parseExpression();
      if (text[position] === ')') {
        position += 1;
      }
      return value;
    }

    const number = text.slice(position).match(/^(\d+([.,]\d*)?|[.,]\d+)/);
    if (number) {
      position += number[0].length;
      return Number(number[0].replace(',', '.'));
    }

    const functionMatch = text.slice(position).match(/^([A-Z]+)\(/i);
    if (functionMatch) {
      const name = functionMatch[1].toUpperCase();
      position += functionMatch[0].length;
      const close = text.indexOf(')', position);
      if (close === -1) {
        return 0;
      }
      const argument = text.slice(position, close);
      position = close + 1;
      const rangeValues = parseRange(argument);
      if (rangeValues) {
        if (name === 'SOMA' || name === 'SUM') {
          return rangeValues.reduce(function(total, value) { return total + value; }, 0);
        }
        if (name === 'GASTO' || name === 'GASTOS' || name === 'DESPESA' || name === 'DESPESAS') {
          return rangeValues.reduce(function(total, value) { return total + value; }, 0);
        }
        if (name === 'ENTRADA' || name === 'ENTRADAS') {
          return rangeValues.reduce(function(total, value) { return total + value; }, 0);
        }
        if (name === 'MEDIA' || name === 'AVERAGE') {
          return rangeValues.length ? rangeValues.reduce(function(total, value) { return total + value; }, 0) / rangeValues.length : 0;
        }
        if (name === 'MIN' || name === 'MINIMO' || name === 'MÍNIMO') {
          return rangeValues.length ? Math.min.apply(null, rangeValues) : 0;
        }
        if (name === 'MAX' || name === 'MAXIMO' || name === 'MÁXIMO') {
          return rangeValues.length ? Math.max.apply(null, rangeValues) : 0;
        }
        return 0;
      }
      return getCellValue(argument.trim(), data);
    }

    const reference = text.slice(position).match(/^([A-Z]+\d+)/i);
    if (reference) {
      position += reference[0].length;
      return getCellValue(reference[0], data);
    }

    position += 1;
    return 0;
  }

  try {
    const result = parseExpression();
    if (!Number.isFinite(result)) {
      return '#ERRO';
    }
    return Math.round(result * 1000000) / 1000000;
  } catch (error) {
    return '#ERRO';
  }
}

function activateSpreadsheetView() {
  spreadsheetTabButtons.forEach(function(button) {
    button.setAttribute('aria-pressed', String(button.dataset.spreadsheetTab === 'grade'));
  });
  if (moneyCalculator) moneyCalculator.hidden = true;
  if (futureCalculator) futureCalculator.hidden = true;
  if (spreadsheetGrade) spreadsheetGrade.hidden = false;
  if (spreadsheetOriginal) spreadsheetOriginal.hidden = true;
  if (spreadsheetConfig) spreadsheetConfig.hidden = true;
}

function updateSpreadsheetDetectedInfo() {
  if (!spreadsheetDetectedInfo) return;
  const summary = getSmartSpreadsheetSummary();
  spreadsheetDetectedInfo.textContent = summary.recordCount + ' registros · ' + summary.columnCount + ' campos';
  if (spreadsheetSmartTitle) {
    const state = getSpreadsheetSheetsState();
    const sheet = getActiveSpreadsheetSheet(state);
    spreadsheetSmartTitle.textContent = sheet ? sheet.name : 'Dados da planilha';
  }
}

function getSpreadsheetFieldRole(label) {
  const normalized = normalizeSmartHeader(label);
  if (/nome|pessoa|aluno|cliente/.test(normalized)) return 'Nome';
  if (/parcela|prestacao/.test(normalized)) return 'Parcela';
  if (/a\s*ou\s*c|categoria|classe|grupo/.test(normalized)) return 'Categoria';
  if (/valor|preco|pagamento|entrada|gasto/.test(normalized)) return 'Valor';
  if (/tipo|categoria|forma/.test(normalized)) return 'Tipo';
  if (/data|vencimento/.test(normalized)) return 'Data';
  if (/saldo/.test(normalized)) return 'Saldo';
  if (/total/.test(normalized)) return 'Total';
  if (/status|situacao|presenca/.test(normalized)) return 'Status';
  return 'Outro campo';
}

function renderSpreadsheetConfig() {
  if (!spreadsheetConfigList) return;
  const state = getSpreadsheetSheetsState();
  const workbook = getActiveSpreadsheetWorkbook(state);
  const sheet = getActiveSpreadsheetSheet(state);
  const isNativeWorkbook = Boolean(workbook && workbook.source === 'native');
  if (nativeConfigForm) {
    nativeConfigForm.hidden = !isNativeWorkbook;
    if (isNativeWorkbook && sheet) {
      if (document.activeElement !== configWorkbookNameInput) configWorkbookNameInput.value = workbook.name;
      if (document.activeElement !== configWorksheetNameInput) configWorksheetNameInput.value = sheet.name;
    }
  }
  if (nativeSheetControls) nativeSheetControls.hidden = !isNativeWorkbook;

  const data = getSpreadsheetData();
  const header = findSmartHeader(data);
  const entries = [];

  header.headers.forEach(function(label, column) {
    if (!label) return;
    const item = document.createElement('article');
    item.className = 'spreadsheet-config-item';
    const role = document.createElement('span');
    role.className = 'spreadsheet-config-role';
    role.textContent = getSpreadsheetFieldRole(label);
    const details = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = label;
    const position = document.createElement('small');
    position.textContent = 'Coluna ' + getColumnName(column) + ' · cabeçalho na linha ' + (header.row + 1);
    details.appendChild(name);
    details.appendChild(position);
    item.appendChild(role);
    item.appendChild(details);
    entries.push(item);
  });

  if (!entries.length) {
    const empty = document.createElement('p');
    empty.className = 'spreadsheet-config-empty';
    empty.textContent = 'Não foram encontrados cabeçalhos. Confira a aba Gestão original e mantenha os nomes dos campos na mesma linha.';
    entries.push(empty);
  }
  spreadsheetConfigList.replaceChildren.apply(spreadsheetConfigList, entries);
}

function normalizeSmartHeader(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function findSmartHeader(data, rowLimit, columnLimit) {
  let best = { row: -1, headers: [], score: -1 };
  const rows = Number(rowLimit) || spreadsheetRows;
  const columns = Number(columnLimit) || spreadsheetColumns;
  for (let row = 0; row < Math.min(12, rows); row += 1) {
    const headers = [];
    let score = 0;
    for (let column = 0; column < columns; column += 1) {
      const value = data[formatCellReference(column, row)];
      if (value) {
        headers[column] = String(value).trim();
        score += 1;
        const header = normalizeSmartHeader(value);
        if (/nome|valor|tipo|data|saldo|total/.test(header)) score += 3;
      }
    }
    if (score > best.score) best = { row: row, headers: headers, score: score };
  }
  return best;
}

function getSmartSpreadsheetSummary() {
  const data = getSpreadsheetData();
  const header = findSmartHeader(data);
  let recordCount = 0;
  let columnCount = 0;
  for (let column = 0; column < header.headers.length; column += 1) {
    if (header.headers[column]) columnCount += 1;
  }
  for (let row = header.row + 1; row < spreadsheetRows; row += 1) {
    let hasValue = false;
    header.headers.forEach(function(_, column) {
      if (data[formatCellReference(column, row)]) hasValue = true;
    });
    if (hasValue) recordCount += 1;
  }
  return { recordCount: recordCount, columnCount: columnCount };
}

function parseSmartNumber(value) {
  const text = String(value || '').replace(/[^\d,.\-]/g, '').trim();
  if (!text) return NaN;
  if (text.includes(',') && text.includes('.')) {
    return Number(text.replace(/\./g, '').replace(',', '.'));
  }
  if (text.includes(',')) return Number(text.replace(',', '.'));
  return Number(text);
}

function getBillingCategoryKey(value) {
  const normalized = normalizeSmartHeader(value);
  if (normalized.includes('acolit')) return 'acólito';
  if (normalized.includes('coroinh')) return 'coroinha';
  return '';
}

const fixedBillingAmounts = {
  'acólito': 380,
  'coroinha': 280
};

function getBillingValueHeaderScore(label) {
  const normalized = normalizeSmartHeader(label);
  if (/pago|pagamento|parcela|saldo|restante|falta/.test(normalized)) return 0;
  if (/preco|mensalidade|anuidade|taxa|devido|a pagar/.test(normalized)) return 8;
  if (/^valor$|valor/.test(normalized)) return 5;
  if (/total/.test(normalized)) return 3;
  return 0;
}

function getWorkbookBillingRates(workbook) {
  const rates = {};
  const priorities = {};
  if (!workbook) return rates;

  workbook.sheets.forEach(function(sheet) {
    const data = sheet.data || {};
    const rows = Number(sheet.rows) || 25;
    const columns = Number(sheet.columns) || 10;
    const header = findSmartHeader(data, rows, columns);
    const valueColumns = [];
    let hasPaymentHeaders = false;
    header.headers.forEach(function(label, column) {
      if (!label) return;
      const normalized = normalizeSmartHeader(label);
      if (/pago|pagamento|parcela/.test(normalized)) hasPaymentHeaders = true;
      const score = getBillingValueHeaderScore(label);
      if (score > 0) valueColumns.push({ column: column, score: score });
    });
    const paymentSheet = /pagamento|parcelamento|recebimento/.test(normalizeSmartHeader(sheet.name));
    if (paymentSheet || hasPaymentHeaders) return;
    const startRow = Math.max(0, header.row + 1);

    for (let row = startRow; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const categoryCell = getSmartCellText(data, row, column);
        const categoryKey = getBillingCategoryKey(categoryCell);
        if (!categoryKey) continue;

        let candidate = null;
        valueColumns.forEach(function(valueColumn) {
          if (valueColumn.column === column) return;
          const amount = parseSmartNumber(getSmartCellText(data, row, valueColumn.column));
          if (!Number.isFinite(amount) || amount <= 0) return;
          const score = valueColumn.score - (paymentSheet ? 2 : 0);
          if (!candidate || score > candidate.score) {
            candidate = { amount: amount, score: score };
          }
        });

        if (!candidate && !hasPaymentHeaders && !paymentSheet) {
          let nearestColumn = -1;
          let nearestDistance = Infinity;
          let nearestAmount = NaN;
          for (let otherColumn = 0; otherColumn < columns; otherColumn += 1) {
            if (otherColumn === column) continue;
            const amount = parseSmartNumber(getSmartCellText(data, row, otherColumn));
            const distance = Math.abs(otherColumn - column);
            if (Number.isFinite(amount) && amount > 0 && distance < nearestDistance) {
              nearestColumn = otherColumn;
              nearestDistance = distance;
              nearestAmount = amount;
            }
          }
          if (nearestColumn !== -1) candidate = { amount: nearestAmount, score: 1 };
        }

        if (candidate && (!priorities[categoryKey] || candidate.score > priorities[categoryKey])) {
          rates[categoryKey] = candidate;
          priorities[categoryKey] = candidate.score;
        }
      }
    }
  });
  return rates;
}

function getAllBillingRates(state) {
  const rates = {};
  const priorities = {};
  state.workbooks.forEach(function(workbook) {
    const workbookRates = getWorkbookBillingRates(workbook);
    Object.keys(workbookRates).forEach(function(category) {
      const sheetRateScore = workbookRates[category].score;
      if (!priorities[category] || sheetRateScore > priorities[category]) {
        rates[category] = workbookRates[category];
        priorities[category] = sheetRateScore;
      }
    });
  });
  return rates;
}

function getBillingCategoryAmount(category, rates) {
  const categoryKey = getBillingCategoryKey(category);
  if (!categoryKey) return NaN;
  if (Number.isFinite(fixedBillingAmounts[categoryKey])) {
    return fixedBillingAmounts[categoryKey];
  }
  if (rates && rates[categoryKey] && Number.isFinite(rates[categoryKey].amount)) {
    return rates[categoryKey].amount;
  }
  return NaN;
}

function getSmartCellText(data, row, column) {
  const raw = data[formatCellReference(column, row)];
  if (raw === undefined || raw === null) return '';
  const text = String(raw).trim();
  if (text.startsWith('=')) return String(evaluateFormula(text, data));
  return text;
}

function createBillingMetric(labelText, valueText, className) {
  const metric = document.createElement('article');
  metric.className = className;
  const label = document.createElement('span');
  label.textContent = labelText;
  const value = document.createElement('strong');
  value.textContent = valueText;
  metric.appendChild(label);
  metric.appendChild(value);
  return metric;
}

function getSmartSpreadsheetTable(data, rows, columns, rates, sheetName) {
  const header = findSmartHeader(data, rows, columns);
  const nameColumn = header.headers.findIndex(function(label) {
    return /nome|pessoa|aluno|cliente/.test(normalizeSmartHeader(label));
  });
  let categoryColumn = header.headers.findIndex(function(label) {
    return /a\s*ou\s*c|categoria|classe|grupo|tipo/.test(normalizeSmartHeader(label));
  });
  if (categoryColumn === -1) {
    let bestCategoryCount = 0;
    for (let column = 0; column < header.headers.length; column += 1) {
      let matches = 0;
      for (let row = header.row + 1; row < rows; row += 1) {
        if (Number.isFinite(getBillingCategoryAmount(getSmartCellText(data, row, column), rates))) matches += 1;
      }
      if (matches > bestCategoryCount) {
        bestCategoryCount = matches;
        categoryColumn = column;
      }
    }
  }

  const paymentColumns = [];
  let totalColumn = -1;
  const hasPaymentHeaders = header.headers.some(function(label) {
    return /pago|pagamento|parcela/.test(normalizeSmartHeader(label));
  });
  const paymentSheet = /pagamento|parcelamento|recebimento/.test(normalizeSmartHeader(sheetName)) || hasPaymentHeaders;
  let totalColumnScore = 0;
  header.headers.forEach(function(label, column) {
    const normalized = normalizeSmartHeader(label);
    const valueScore = getBillingValueHeaderScore(label);
    if (/valor/.test(normalized)
      && !/total|saldo|devido|falta|restante|a pagar/.test(normalized)
      && (paymentSheet || normalized !== 'valor')) {
      paymentColumns.push(column);
    }
    if (valueScore > totalColumnScore && !(paymentSheet && normalized === 'valor')) {
      totalColumn = column;
      totalColumnScore = valueScore;
    }
  });
  const hasBillingFields = paymentSheet || totalColumn >= 0 || paymentColumns.length > 0;
  const records = [];

  for (let row = header.row + 1; row < rows; row += 1) {
    const fields = [];
    let rowText = '';
    header.headers.forEach(function(label, column) {
      if (!label) return;
      const text = getSmartCellText(data, row, column);
      if (!text) return;
      rowText += ' ' + label + ' ' + text;
      const normalizedLabel = normalizeSmartHeader(label);
      if (/^saldo\b/.test(normalizedLabel) || text.startsWith('#')) return;
      fields.push({ label: label, value: text });
    });

    if (!fields.length) continue;
    const title = nameColumn >= 0
      ? getSmartCellText(data, row, nameColumn)
      : 'Registro ' + (row - header.row);
    const category = categoryColumn >= 0 ? getSmartCellText(data, row, categoryColumn) : '';
    let amountDue = totalColumn >= 0
      ? parseSmartNumber(getSmartCellText(data, row, totalColumn))
      : NaN;
    if (!Number.isFinite(amountDue) && hasBillingFields) {
      amountDue = getBillingCategoryAmount(category, rates);
    }
    const amountPaid = paymentColumns.reduce(function(total, column) {
      const payment = parseSmartNumber(getSmartCellText(data, row, column));
      return total + (Number.isFinite(payment) ? payment : 0);
    }, 0);
    records.push({
      row: row,
      hasName: nameColumn >= 0,
      title: title || 'Registro ' + (row - header.row),
      category: category,
      fields: fields,
      rowText: rowText,
      amountDue: amountDue,
      amountPaid: amountPaid,
      amountRemaining: Number.isFinite(amountDue) ? Math.max(0, amountDue - amountPaid) : NaN
    });
  }

  return {
    records: records,
    paymentColumns: paymentColumns.length,
    isPaymentSheet: paymentSheet
  };
}

function aggregateBillingRecords(records, workbookId, sheetId) {
  const groupedRecords = {};
  records.forEach(function(record) {
    const identity = record.hasName
      ? normalizeSmartHeader(record.title) + '|' + normalizeSmartHeader(record.category)
      : workbookId + '|' + (record.sourceSheetId || sheetId) + '|' + record.row;
    const existing = groupedRecords[identity];
    if (!existing) {
      groupedRecords[identity] = Object.assign({}, record, {
        fields: record.fields.slice()
      });
      return;
    }

    if (Number.isFinite(record.amountDue)) {
      existing.amountDue = Number.isFinite(existing.amountDue)
        ? Math.max(existing.amountDue, record.amountDue)
        : record.amountDue;
    }
    existing.amountPaid += record.amountPaid;
    existing.rowText += ' ' + record.rowText;
    record.fields.forEach(function(field) {
      const alreadyIncluded = existing.fields.some(function(existingField) {
        return existingField.label === field.label && existingField.value === field.value;
      });
      if (!alreadyIncluded) existing.fields.push(field);
    });
  });

  return Object.keys(groupedRecords).map(function(identity) {
    const record = groupedRecords[identity];
    record.amountRemaining = Number.isFinite(record.amountDue)
      ? Math.max(0, record.amountDue - record.amountPaid)
      : NaN;
    return record;
  });
}

function getWorkbookBillingSummary(workbook, globalRates) {
  if (!workbook) return { due: 0, paid: 0, remaining: 0 };

  const workbookRates = getWorkbookBillingRates(workbook);
  Object.keys(globalRates || {}).forEach(function(category) {
    if (!workbookRates[category]) workbookRates[category] = globalRates[category];
  });
  const tables = workbook.sheets.map(function(sheet) {
    return {
      sheet: sheet,
      table: getSmartSpreadsheetTable(
        sheet.data || {},
        Number(sheet.rows) || 25,
        Number(sheet.columns) || 10,
        workbookRates,
        sheet.name
      )
    };
  });
  const paymentTables = tables.filter(function(item) {
    return item.table.isPaymentSheet && item.table.paymentColumns > 0;
  });
  const hasPaymentTables = paymentTables.length > 0;
  const selectedTables = tables.filter(function(item) {
    return item.table.records.length > 0;
  });
  const records = [];
  selectedTables.forEach(function(item) {
    item.table.records.forEach(function(record) {
      records.push(Object.assign({}, record, {
        sourceSheetId: item.sheet.id,
        amountPaid: hasPaymentTables && !item.table.isPaymentSheet ? 0 : record.amountPaid
      }));
    });
  });

  const totals = aggregateBillingRecords(records, workbook.id, '').reduce(function(totals, record) {
    if (!Number.isFinite(record.amountDue)) return totals;
    totals.due += record.amountDue;
    totals.paid += record.amountPaid;
    return totals;
  }, { due: 0, paid: 0, remaining: 0 });
  totals.remaining = Math.max(0, totals.due - totals.paid);
  return totals;
}

function calculateSpreadsheetOutstandingDebt() {
  const state = getSpreadsheetSheetsState();
  const globalRates = getAllBillingRates(state);
  return state.workbooks.reduce(function(total, workbook) {
    return total + getWorkbookBillingSummary(workbook, globalRates).remaining;
  }, 0);
}

function getSpreadsheetOutstandingDebt() {
  if (spreadsheetOutstandingDebtNeedsRefresh) {
    cachedSpreadsheetOutstandingDebt = calculateSpreadsheetOutstandingDebt();
    spreadsheetOutstandingDebtNeedsRefresh = false;
  }
  return cachedSpreadsheetOutstandingDebt;
}

function renderSmartSpreadsheet(query) {
  if (!spreadsheetSmartList) return;
  const state = getSpreadsheetSheetsState();
  const sheet = getActiveSpreadsheetSheet(state);
  const data = getSpreadsheetData();
  const rates = getAllBillingRates(state);
  const table = getSmartSpreadsheetTable(
    data,
    spreadsheetRows,
    spreadsheetColumns,
    rates,
    sheet ? sheet.name : ''
  );
  const search = String(query || '').trim().toLowerCase();
  const records = table.records;

  const visibleRecords = records.filter(function(record) {
    return !search || record.rowText.toLowerCase().includes(search);
  });
  const displayRecords = aggregateBillingRecords(
    visibleRecords,
    state.activeWorkbookId,
    sheet ? sheet.id : ''
  );
  const sheetBillingRecords = aggregateBillingRecords(
    records,
    state.activeWorkbookId,
    sheet ? sheet.id : ''
  );
  const billingTotals = sheetBillingRecords.reduce(function(totals, record) {
    if (Number.isFinite(record.amountDue)) {
      totals.due += record.amountDue;
      totals.remaining += record.amountRemaining;
    }
    totals.paid += record.amountPaid;
    return totals;
  }, { due: 0, paid: 0, remaining: 0 });

  if (spreadsheetBillingSummary) {
    spreadsheetBillingSummary.replaceChildren(
      createBillingMetric('Total a pagar', formatCurrency(billingTotals.due), 'spreadsheet-billing-total'),
      createBillingMetric('Total pago', formatCurrency(billingTotals.paid), 'spreadsheet-billing-total'),
      createBillingMetric('Falta pagar', formatCurrency(billingTotals.remaining), 'spreadsheet-billing-total')
    );
  }

  const cards = [];
  displayRecords.forEach(function(record) {

    const card = document.createElement('article');
    card.className = 'spreadsheet-smart-card';
    const heading = document.createElement('div');
    heading.className = 'spreadsheet-smart-card-heading';
    const name = document.createElement('strong');
    name.textContent = record.title;
    heading.appendChild(name);

    const totalField = record.fields.find(function(field) {
      return /total/.test(normalizeSmartHeader(field.label));
    });
    if (totalField) {
      const badge = document.createElement('span');
      badge.textContent = totalField.label + ': ' + totalField.value;
      heading.appendChild(badge);
    }
    card.appendChild(heading);

    const details = document.createElement('div');
    details.className = 'spreadsheet-smart-card-details';
    record.fields.forEach(function(field) {
      if (normalizeSmartHeader(field.label).includes('nome')) return;
      if (/^total$|^saldo\b/.test(normalizeSmartHeader(field.label))) return;
      const detail = document.createElement('span');
      const label = document.createElement('small');
      const value = document.createElement('strong');
      label.textContent = field.label;
      value.textContent = field.value;
      detail.appendChild(label);
      detail.appendChild(value);
      details.appendChild(detail);
    });
    card.appendChild(details);

    const billing = document.createElement('div');
    billing.className = 'spreadsheet-smart-card-billing';
    billing.appendChild(createBillingMetric('A pagar', Number.isFinite(record.amountDue)
      ? formatCurrency(record.amountDue)
      : 'Não identificado', 'spreadsheet-smart-card-billing-item'));
    billing.appendChild(createBillingMetric('Pago', formatCurrency(record.amountPaid), 'spreadsheet-smart-card-billing-item'));
    billing.appendChild(createBillingMetric('Falta', Number.isFinite(record.amountRemaining)
      ? formatCurrency(record.amountRemaining)
      : 'Não identificado', 'spreadsheet-smart-card-billing-item'));
    card.appendChild(billing);
    cards.push(card);
  });

  spreadsheetSmartList.replaceChildren.apply(spreadsheetSmartList, cards);
  if (spreadsheetDetectedInfo) {
    const summary = getSmartSpreadsheetSummary();
    spreadsheetDetectedInfo.textContent = visibleRecords.length + ' de ' + summary.recordCount + ' registros · ' + summary.columnCount + ' campos';
  }
}

function renderSpreadsheet() {
  const data = getSpreadsheetData();
  const state = getSpreadsheetSheetsState();
  const activeWorkbook = getActiveSpreadsheetWorkbook(state);
  if (nativeSheetControls) {
    nativeSheetControls.hidden = !activeWorkbook || activeWorkbook.source !== 'native';
  }
  const table = document.createElement('tbody');
  const header = document.createElement('tr');
  const corner = document.createElement('th');
  corner.className = 'row-header';
  corner.textContent = '';
  header.appendChild(corner);

  for (let column = 0; column < spreadsheetColumns; column += 1) {
    const heading = document.createElement('th');
    heading.textContent = getColumnName(column);
    header.appendChild(heading);
  }
  table.appendChild(header);

  if (spreadsheetGrid) {
    const minimumWidth = Math.max(780, spreadsheetColumns * 65);
    spreadsheetGrid.style.width = minimumWidth + 'px';
  }

  for (let row = 0; row < spreadsheetRows; row += 1) {
    const tr = document.createElement('tr');
    tr.dataset.spreadsheetRow = String(row);
    const rowHeading = document.createElement('th');
    rowHeading.className = 'row-header';
    rowHeading.textContent = String(row + 1);
    tr.appendChild(rowHeading);

    for (let column = 0; column < spreadsheetColumns; column += 1) {
      const reference = formatCellReference(column, row);
      const td = document.createElement('td');
      const input = document.createElement('input');
      const rawValue = data[reference] || '';
      input.type = 'text';
      input.dataset.cell = reference;
      input.readOnly = !spreadsheetEditMode;
      input.value = rawValue.startsWith('=') ? evaluateFormula(rawValue, data) : rawValue;
      input.dataset.raw = rawValue;

      input.addEventListener('focus', function() {
        selectedCellLabel.textContent = reference;
        formulaInput.value = input.dataset.raw;
        input.value = input.dataset.raw;
      });

      input.addEventListener('input', function() {
        const currentData = getSpreadsheetData();
        currentData[reference] = input.value;
        input.dataset.raw = input.value;
        formulaInput.value = input.value;
        saveSpreadsheetData(currentData);
        updateSpreadsheetDetectedInfo();
        renderSpreadsheetConfig();
        renderSmartSpreadsheet(spreadsheetSearch ? spreadsheetSearch.value : '');
        renderMoneyHistorySummary();
        spreadsheetGrid.querySelectorAll('[data-cell]').forEach(function(formulaCell) {
          const raw = formulaCell.dataset.raw || '';
          if (raw.startsWith('=')) {
            formulaCell.value = evaluateFormula(raw, getSpreadsheetData());
          }
        });
      });

      input.addEventListener('blur', function() {
        const currentData = getSpreadsheetData();
        const rawValue = currentData[reference] || '';
        input.dataset.raw = rawValue;
        input.value = rawValue.startsWith('=') ? evaluateFormula(rawValue, currentData) : rawValue;
        renderSpreadsheet();
      });

      td.appendChild(input);
      tr.appendChild(td);
    }
    table.appendChild(tr);
  }

  spreadsheetGrid.replaceChildren(table);
  updateSpreadsheetDetectedInfo();
  renderSpreadsheetConfig();
  renderSmartSpreadsheet(spreadsheetSearch ? spreadsheetSearch.value : '');
  renderMoneyHistorySummary();
}

formulaInput.addEventListener('input', function() {
  const reference = selectedCellLabel.textContent;
  const cell = spreadsheetGrid.querySelector('[data-cell="' + reference + '"]');
  if (!cell) {
    return;
  }
  const data = getSpreadsheetData();
  data[reference] = formulaInput.value;
  if (!spreadsheetEditMode) return;
  cell.dataset.raw = formulaInput.value;
  cell.value = formulaInput.value.startsWith('=')
    ? evaluateFormula(formulaInput.value, data)
    : formulaInput.value;
  saveSpreadsheetData(data);
  updateSpreadsheetDetectedInfo();
  renderSpreadsheetConfig();
  renderSmartSpreadsheet(spreadsheetSearch ? spreadsheetSearch.value : '');
  renderMoneyHistorySummary();

  spreadsheetGrid.querySelectorAll('[data-cell]').forEach(function(input) {
    const raw = input.dataset.raw || '';
    if (raw.startsWith('=')) {
      input.value = evaluateFormula(raw, getSpreadsheetData());
    }
  });
});

formulaInput.addEventListener('blur', renderSpreadsheet);

if (spreadsheetSearch) {
  spreadsheetSearch.addEventListener('input', function() {
    renderSmartSpreadsheet(spreadsheetSearch.value);
  });
}

if (spreadsheetToggleEdit) {
  spreadsheetToggleEdit.addEventListener('click', function() {
    spreadsheetEditMode = !spreadsheetEditMode;
    spreadsheetToggleEdit.textContent = spreadsheetEditMode ? 'Concluir edição' : 'Ativar edição';
    formulaInput.disabled = !spreadsheetEditMode;
    renderSpreadsheet();
  });
}

if (spreadsheetNew) {
  spreadsheetNew.addEventListener('click', function() {
    spreadsheetCreateForm.hidden = false;
    nativeWorkbookNameInput.value = '';
    nativeWorkbookNameInput.focus();
  });
}

if (cancelNativeCreate) {
  cancelNativeCreate.addEventListener('click', function() {
    spreadsheetCreateForm.hidden = true;
  });
}

if (spreadsheetCreateForm) {
  spreadsheetCreateForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = nativeWorkbookNameInput.value.trim();
    const headers = nativeColumnsInput.value.split(',').map(function(label) {
      return label.trim();
    }).filter(Boolean);

    if (!name || !headers.length) {
      window.alert('Informe o nome da planilha e pelo menos uma coluna.');
      return;
    }

    resetSpreadsheetEditMode();
    const state = getSpreadsheetSheetsState();
    const data = {};
    headers.forEach(function(label, column) {
      data[formatCellReference(column, 0)] = label;
    });
    const sheet = {
      id: createSheetId(),
      name: 'Planilha1',
      data: data,
      rows: 25,
      columns: headers.length
    };
    const workbook = {
      id: createSheetId(),
      name: uniqueWorkbookName(state, name),
      source: 'native',
      sheets: [sheet]
    };

    state.workbooks.push(workbook);
    state.activeWorkbookId = workbook.id;
    state.activeSheetId = sheet.id;
    saveSpreadsheetSheetsState(state);
    spreadsheetRows = sheet.rows;
    spreadsheetColumns = sheet.columns;
    if (spreadsheetSearch) spreadsheetSearch.value = '';
    formulaInput.value = '';
    selectedCellLabel.textContent = 'A1';
    spreadsheetCreateForm.hidden = true;
    renderSpreadsheetSheetMenu();
    loadActiveWorkbookCalculatorData();
    activateSpreadsheetView();
    renderSpreadsheet();
  });
}

function enableSpreadsheetEditing() {
  spreadsheetEditMode = true;
  spreadsheetToggleEdit.textContent = 'Concluir edição';
  formulaInput.disabled = false;
}

if (nativeAddRow) {
  nativeAddRow.addEventListener('click', function() {
    if (spreadsheetRows >= 1000) {
      window.alert('Esta planilha já atingiu o limite de 1.000 linhas.');
      return;
    }
    spreadsheetRows += 1;
    enableSpreadsheetEditing();
    saveSpreadsheetData(getSpreadsheetData());
    renderSpreadsheet();
  });
}

if (nativeAddColumn) {
  nativeAddColumn.addEventListener('click', function() {
    if (spreadsheetColumns >= 100) {
      window.alert('Esta planilha já atingiu o limite de 100 colunas.');
      return;
    }
    spreadsheetColumns += 1;
    enableSpreadsheetEditing();
    saveSpreadsheetData(getSpreadsheetData());
    renderSpreadsheet();
  });
}

if (nativeRemoveColumn) {
  nativeRemoveColumn.addEventListener('click', function() {
    if (spreadsheetColumns <= 1) {
      window.alert('A planilha precisa manter pelo menos uma coluna.');
      return;
    }

    const data = getSpreadsheetData();
    const lastColumn = spreadsheetColumns - 1;
    const populatedCells = [];
    for (let row = 0; row < spreadsheetRows; row += 1) {
      const reference = formatCellReference(lastColumn, row);
      if (data[reference]) populatedCells.push(reference);
    }
    if (populatedCells.length && !window.confirm('A última coluna contém dados. Removê-la apagará esses dados. Deseja continuar?')) {
      return;
    }

    populatedCells.forEach(function(reference) { delete data[reference]; });
    spreadsheetColumns -= 1;
    saveSpreadsheetData(data);
    renderSpreadsheet();
  });
}

if (nativeConfigForm) {
  nativeConfigForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const state = getSpreadsheetSheetsState();
    const workbook = getActiveSpreadsheetWorkbook(state);
    const sheet = getActiveSpreadsheetSheet(state);
    const workbookName = configWorkbookNameInput.value.trim();
    const worksheetName = configWorksheetNameInput.value.trim();
    if (!workbook || !sheet || workbook.source !== 'native') return;
    if (!workbookName || !worksheetName) {
      window.alert('Informe o nome da planilha e o nome da aba.');
      return;
    }
    const duplicateWorkbook = state.workbooks.some(function(item) {
      return item.id !== workbook.id && item.name.toLowerCase() === workbookName.toLowerCase();
    });
    if (duplicateWorkbook) {
      window.alert('Já existe uma planilha com esse nome.');
      return;
    }
    const duplicateWorksheet = workbook.sheets.some(function(item) {
      return item.id !== sheet.id && item.name.toLowerCase() === worksheetName.toLowerCase();
    });
    if (duplicateWorksheet) {
      window.alert('Já existe uma aba com esse nome nesta planilha.');
      return;
    }

    workbook.name = workbookName.slice(0, 60);
    sheet.name = worksheetName.slice(0, 31);
    saveSpreadsheetSheetsState(state);
    renderSpreadsheetSheetMenu();
    renderSpreadsheet();
  });
}

spreadsheetClear.addEventListener('click', function() {
  if (!window.confirm('Limpar todas as células desta planilha?')) {
    return;
  }
  spreadsheetRows = 25;
  spreadsheetColumns = 10;
  saveSpreadsheetData({});
  formulaInput.value = '';
  selectedCellLabel.textContent = 'A1';
  renderSpreadsheet();
});

spreadsheetExport.addEventListener('click', function() {
  if (window.XLSX) {
    const state = getSpreadsheetSheetsState();
    const activeWorkbook = getActiveSpreadsheetWorkbook(state);
    const workbook = XLSX.utils.book_new();
    activeWorkbook.sheets.forEach(function(sheet) {
      const rows = [];
      const rowsCount = Number(sheet.rows) || 25;
      const columnsCount = Number(sheet.columns) || 10;
      for (let row = 0; row < rowsCount; row += 1) {
        const values = [];
        for (let column = 0; column < columnsCount; column += 1) {
          const reference = formatCellReference(column, row);
          const raw = sheet.data[reference] || '';
          values.push(raw.startsWith('=') ? evaluateFormula(raw, sheet.data) : raw);
        }
        rows.push(values);
      }
      const worksheet = XLSX.utils.aoa_to_sheet(rows);
      let sheetName = String(sheet.name).slice(0, 31) || 'Planilha';
      if (workbook.SheetNames.includes(sheetName)) {
        let number = 2;
        while (workbook.SheetNames.includes(sheetName + ' ' + number)) number += 1;
        sheetName = sheetName + ' ' + number;
      }
      XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    });
    XLSX.writeFile(workbook, activeWorkbook.name + '.xlsx');
  } else {
    const data = getSpreadsheetData();
    const rows = [];
    for (let row = 0; row < spreadsheetRows; row += 1) {
      const values = [];
      for (let column = 0; column < spreadsheetColumns; column += 1) {
        const reference = formatCellReference(column, row);
        const raw = data[reference] || '';
        values.push(raw.startsWith('=') ? evaluateFormula(raw, data) : raw);
      }
      rows.push(values);
    }
    const csvRows = rows.map(function(values) {
      return values.map(function(value) {
        const escaped = String(value).replace(/"/g, '""');
        return '"' + escaped + '"';
      }).join(',');
    });
    const blob = new Blob(['\ufeff' + csvRows.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'planilha.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
});

spreadsheetImport.addEventListener('change', function() {
  const file = spreadsheetImport.files[0];
  if (!file) {
    return;
  }

  const extension = file.name.toLowerCase().split('.').pop();
  if (extension === 'xlsx' || extension === 'xls') {
    if (!window.XLSX) {
      window.alert('Não foi possível carregar o leitor de Excel. Recarregue a página e tente novamente.');
      spreadsheetImport.value = '';
      return;
    }

    const reader = new FileReader();
    reader.addEventListener('load', function() {
      try {
        const workbook = XLSX.read(reader.result, { type: 'array', cellDates: true });
        if (!workbook.SheetNames.length) {
          throw new Error('A planilha não possui folhas.');
        }

        const state = getSpreadsheetSheetsState();
        resetSpreadsheetEditMode();
        const onlyWorkbook = state.workbooks.length === 1 ? state.workbooks[0] : null;
        const onlySheet = onlyWorkbook && onlyWorkbook.sheets.length === 1 ? onlyWorkbook.sheets[0] : null;
        const hasOnlyDefaultEmptySheet = onlyWorkbook &&
          onlySheet &&
          onlyWorkbook.name === 'Planilha 1' &&
          (!onlySheet.data || Object.keys(onlySheet.data).length === 0);
        if (hasOnlyDefaultEmptySheet) {
          state.workbooks = [];
        }

        const fileName = file.name.replace(/\.[^.]+$/, '') || 'Planilha importada';
        const importedWorkbook = {
          id: createSheetId(),
          name: uniqueWorkbookName(state, fileName),
          source: 'imported',
          sheets: []
        };
        let firstImportedSheetId = '';
        workbook.SheetNames.forEach(function(importedName) {
          const sheet = workbook.Sheets[importedName];
          const data = {};
          let usedRows = 0;
          let usedColumns = 0;
          const range = sheet['!ref'] ? XLSX.utils.decode_range(sheet['!ref']) : null;

          if (range) {
            for (let rowIndex = range.s.r; rowIndex <= range.e.r; rowIndex += 1) {
              for (let columnIndex = range.s.c; columnIndex <= range.e.c; columnIndex += 1) {
                const reference = XLSX.utils.encode_cell({ r: rowIndex, c: columnIndex });
                const cell = sheet[reference];
                if (!cell) {
                  continue;
                }

                let savedValue = '';
                if (typeof cell.f === 'string') {
                  savedValue = '=' + cell.f;
                } else if (cell.t === 'd' && cell.v instanceof Date) {
                  savedValue = cell.v.toLocaleDateString('pt-BR');
                } else if (cell.t === 'b') {
                  savedValue = cell.v ? 'TRUE' : 'FALSE';
                } else if (cell.v !== null && cell.v !== undefined) {
                  const formatted = XLSX.utils.format_cell(cell);
                  savedValue = String(formatted || cell.v);
                }

                if (savedValue !== '') {
                  const panelReference = formatCellReference(columnIndex, rowIndex);
                  data[panelReference] = savedValue;
                  usedRows = Math.max(usedRows, rowIndex + 1);
                  usedColumns = Math.max(usedColumns, columnIndex + 1);
                }
              }
            }
          }

          const newSheet = {
            id: createSheetId(),
            name: uniqueWorksheetName(importedWorkbook, importedName),
            data: data,
            rows: Math.max(1, usedRows),
            columns: Math.max(1, usedColumns)
          };
          importedWorkbook.sheets.push(newSheet);
          if (!firstImportedSheetId) {
            firstImportedSheetId = newSheet.id;
          }
        });

        state.workbooks.push(importedWorkbook);
        if (firstImportedSheetId) {
          state.activeWorkbookId = importedWorkbook.id;
          state.activeSheetId = firstImportedSheetId;
        }
        saveSpreadsheetSheetsState(state);
        const active = getActiveSpreadsheetSheet(state);
        spreadsheetRows = Number(active.rows) || 25;
        spreadsheetColumns = Number(active.columns) || 10;
        if (spreadsheetSearch) spreadsheetSearch.value = '';
        renderSpreadsheetSheetMenu();
        loadActiveWorkbookCalculatorData();
        activateSpreadsheetView();
        renderSpreadsheet();
      } catch (error) {
        window.alert('Não foi possível importar esta planilha Excel.');
      }
    });
    reader.readAsArrayBuffer(file);
    spreadsheetImport.value = '';
    return;
  }

  const reader = new FileReader();
  reader.addEventListener('load', function() {
    const data = {};
    const text = String(reader.result).replace(/^\ufeff/, '');
    const rows = parseDelimitedText(text);
    let usedRows = 0;
    let usedColumns = 0;

    rows.forEach(function(row, rowIndex) {
      row.forEach(function(value, columnIndex) {
        const cleaned = String(value).trim();
        if (cleaned !== '') {
          data[formatCellReference(columnIndex, rowIndex)] = cleaned;
          usedRows = Math.max(usedRows, rowIndex + 1);
          usedColumns = Math.max(usedColumns, columnIndex + 1);
        }
      });
    });

    const state = getSpreadsheetSheetsState();
    resetSpreadsheetEditMode();
    const fileName = file.name.replace(/\.[^.]+$/, '') || 'Planilha importada';
    const worksheet = {
      id: createSheetId(),
      name: 'Planilha1',
      data: data,
      rows: Math.max(1, usedRows),
      columns: Math.max(1, usedColumns)
    };
    const workbook = {
      id: createSheetId(),
      name: uniqueWorkbookName(state, fileName),
      source: 'imported',
      sheets: [worksheet]
    };
    state.workbooks.push(workbook);
    state.activeWorkbookId = workbook.id;
    state.activeSheetId = worksheet.id;
    saveSpreadsheetSheetsState(state);
    spreadsheetRows = worksheet.rows;
    spreadsheetColumns = worksheet.columns;
    if (spreadsheetSearch) spreadsheetSearch.value = '';
    renderSpreadsheetSheetMenu();
    loadActiveWorkbookCalculatorData();
    activateSpreadsheetView();
    renderSpreadsheet();
  });
  reader.readAsText(file);
  spreadsheetImport.value = '';
});

if (spreadsheetTabButtons.length) {
  spreadsheetTabButtons.forEach(function(button) {
    button.addEventListener('click', function() {
      const tab = button.dataset.spreadsheetTab;
      spreadsheetTabButtons.forEach(function(item) {
        item.setAttribute('aria-pressed', String(item === button));
      });
      if (moneyCalculator) moneyCalculator.hidden = tab !== 'calculadora';
      if (futureCalculator) futureCalculator.hidden = tab !== 'futuro';
      if (spreadsheetGrade) spreadsheetGrade.hidden = tab !== 'grade';
      if (spreadsheetOriginal) spreadsheetOriginal.hidden = tab !== 'original';
      if (spreadsheetConfig) spreadsheetConfig.hidden = tab !== 'config';
      if (tab === 'grade' || tab === 'original' || tab === 'config') renderSpreadsheet();
      if (tab === 'futuro') loadFutureCalculator();
      if (tab === 'calculadora') loadMoneyCalculator();
    });
  });
}

document.querySelectorAll('[data-income], [data-expense]').forEach(function(input) {
  input.addEventListener('input', calculateMoney);
});

document.querySelectorAll('[data-income-type], [data-expense-type]').forEach(function(input) {
  input.addEventListener('change', calculateMoney);
});

[
  { toggle: '[data-other-income-toggle]', description: '[data-income-description]' },
  { toggle: '[data-other-expense-toggle]', description: '[data-expense-description]' }
].forEach(function(item) {
  const toggle = document.querySelector(item.toggle);
  const description = document.querySelector(item.description);
  if (!toggle || !description) return;
  toggle.addEventListener('click', function() {
    description.hidden = !description.hidden;
    toggle.setAttribute('aria-expanded', String(!description.hidden));
    if (!description.hidden) description.focus();
  });
  description.addEventListener('input', function() {
    description.setCustomValidity('');
    calculateMoney();
  });
});

document.querySelector('[data-money-statement]').addEventListener('click', function(event) {
  const button = event.target.closest('[data-statement-remove]');
  if (!button) return;

  const saved = getMoneyCalculatorData();
  if (!saved.months) saved.months = {};
  const monthData = saved.months[selectedMoneyMonth] || {};
  const index = Number(button.dataset.statementIndex);
  if (button.dataset.statementRemove === 'transaction') {
    const transactions = Array.isArray(monthData.transactions) ? monthData.transactions : [];
    transactions.splice(index, 1);
    monthData.transactions = transactions;
    saved.months[selectedMoneyMonth] = monthData;
    saveMoneyCalculatorData(saved);
  } else {
    const selector = button.dataset.statementKind === 'income' ? '[data-income]' : '[data-expense]';
    document.querySelectorAll(selector)[index].value = '';
    if (button.dataset.statementKind === 'income' && index === 3) {
      document.querySelector('[data-income-description]').value = '';
      document.querySelector('[data-income-description]').hidden = true;
      document.querySelector('[data-other-income-toggle]').setAttribute('aria-expanded', 'false');
    }
    if (button.dataset.statementKind === 'expense' && index === 7) {
      document.querySelector('[data-expense-description]').value = '';
      document.querySelector('[data-expense-description]').hidden = true;
      document.querySelector('[data-other-expense-toggle]').setAttribute('aria-expanded', 'false');
    }
  }
  calculateMoney();
});

document.querySelectorAll('[data-future-income], [data-future-percent]').forEach(function(input) {
  input.addEventListener('input', calculateFuture);
});

if (moneyMonthInput) {
  moneyMonthInput.value = selectedMoneyMonth;
  moneyMonthInput.addEventListener('change', function() {
    if (!moneyMonthInput.value) return;
    selectedMoneyMonth = moneyMonthInput.value;
    loadMoneyCalculator();
    loadFutureCalculator();
  });
}

loadMoneyCalculator();

function renderTasks() {
  const today = getLocalDate();
  const tasks = getTasks();
  const pendingToday = tasks.filter(function(task) {
    return task.date === today && !task.done;
  }).length;

  tasksTodayCount.textContent = String(pendingToday);
  todayLabel.textContent = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const todayDate = new Date();
  const endDate = new Date(todayDate);
  endDate.setDate(endDate.getDate() + 7);
  const endDateString = getLocalDate(endDate);

  const visibleTasks = sortTasks(tasks).filter(function(task) {
    if (showAllTasks) {
      return task.date >= today && task.date <= endDateString;
    }
    return task.date === today;
  });

  taskList.replaceChildren();

  if (!visibleTasks.length) {
    const empty = document.createElement('p');
    empty.className = 'task-empty';
    empty.textContent = showAllTasks
      ? 'Nenhuma tarefa nos próximos 7 dias.'
      : 'Você não tem tarefas para hoje.';
    taskList.appendChild(empty);
    return;
  }

  visibleTasks.forEach(function(task) {
    const item = document.createElement('article');
    item.className = 'task-item';
    item.classList.toggle('is-done', task.done);

    const check = document.createElement('input');
    check.className = 'task-check';
    check.type = 'checkbox';
    check.checked = task.done;
    check.setAttribute('aria-label', 'Marcar "' + task.title + '" como concluída');

    const main = document.createElement('div');
    main.className = 'task-main';

    const name = document.createElement('span');
    name.className = 'task-name';
    name.textContent = task.title;

    const meta = document.createElement('span');
    meta.className = 'task-meta';
    const alarmMeta = task.alarm && task.alarm.enabled === false
      ? (task.time ? ' · Alarme desligado' : '')
      : ' · Alarme: ' + (task.alarm && task.alarm.repeat ? task.alarm.repeat : 3) + 'x';
    meta.textContent = (task.time ? '⏰ ' + task.time + ' · ' : '') + formatTaskDate(task.date) + alarmMeta;

    const priority = document.createElement('span');
    priority.className = 'task-priority priority-' + task.priority;
    priority.textContent = task.priority;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'task-delete';
    deleteButton.type = 'button';
    deleteButton.textContent = 'Excluir';
    deleteButton.setAttribute('aria-label', 'Excluir "' + task.title + '"');

    check.addEventListener('change', function() {
      const tasks = getTasks();
      const selected = tasks.find(function(item) {
        return item.id === task.id;
      });
      if (selected) {
        selected.done = check.checked;
        saveTasks(tasks);
        renderTasks();
      }
    });

    deleteButton.addEventListener('click', function() {
      saveTasks(getTasks().filter(function(item) {
        return item.id !== task.id;
      }));
      renderTasks();
    });

    main.append(name, meta);
    item.append(check, main, priority, deleteButton);
    taskList.appendChild(item);
  });
}

themeToggle.addEventListener('click', function() {
  const isLightTheme = document.body.classList.toggle('light-theme');
  document.body.classList.toggle('dark-theme', !isLightTheme);
  this.textContent = isLightTheme ? '☾' : '☼';
  this.setAttribute('aria-label', isLightTheme ? 'Ativar tema escuro' : 'Ativar tema claro');
  localStorage.setItem('trilha-theme', isLightTheme ? 'light' : 'dark');
});

function showPath(pathName) {
  pathButtons.forEach(function(button) {
    const isSelected = button.dataset.pathButton === pathName;
    button.setAttribute('aria-pressed', String(isSelected));
  });

  pathPanels.forEach(function(panel) {
    panel.hidden = panel.dataset.pathPanel !== pathName;
  });

  localStorage.setItem('study-guide-selected-path', pathName);
  showMainView('estudos');
}

function showMainView(viewName) {
  viewButtons.forEach(function(button) {
    button.setAttribute('aria-pressed', String(button.dataset.viewButton === viewName));
  });
  if (pathSwitch) {
    pathSwitch.hidden = viewName !== 'estudos';
  }

  mainViews.forEach(function(view) {
    if (view.dataset.mainView === 'estudos') {
      if (view.classList.contains('path-panel')) {
        view.hidden = viewName !== 'estudos' ||
          view.dataset.pathPanel !== (localStorage.getItem('study-guide-selected-path') || 'etec');
      } else {
        view.hidden = viewName !== 'estudos';
      }
    } else {
      view.hidden = view.dataset.mainView !== viewName;
    }
  });

  localStorage.setItem('trilha-main-view', viewName);
}

function updateProgress(panel) {
  const checks = Array.from(panel.querySelectorAll('.lesson-check'));
  const completed = checks.filter(function(check) {
    return check.checked;
  }).length;
  const progressBar = panel.querySelector('[data-progress-bar]');
  const progressText = panel.querySelector('[data-progress-text]');
  const progressTrack = panel.querySelector('[role="progressbar"]');
  const percentage = checks.length ? (completed / checks.length) * 100 : 0;

  progressBar.style.width = percentage + '%';
  progressText.textContent = completed + ' de ' + checks.length + ' assuntos revisados';
  progressTrack.setAttribute('aria-valuenow', String(completed));
}

function storageKey(date, field) {
  return dayStoragePrefix + date + ':' + field;
}

function getDayLog(date) {
  return {
    notes: localStorage.getItem(storageKey(date, 'notes')) || '',
    next: localStorage.getItem(storageKey(date, 'next')) || '',
    minutes: localStorage.getItem(storageKey(date, 'minutes')) || '',
    done: localStorage.getItem(storageKey(date, 'done')) === 'true'
  };
}

function getDayStatus(log) {
  if (log.done) {
    return 'Concluído';
  }

  if (log.notes.trim() || log.next.trim() || Number(log.minutes) > 0) {
    return 'Em andamento';
  }

  return 'Planejado';
}

function formatDate(date) {
  const parts = date.split('-').map(Number);
  const formatted = new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function updateCalendarDay(date) {
  const button = calendarContainer.querySelector('[data-calendar-date="' + date + '"]');
  if (!button) {
    return;
  }

  const log = getDayLog(date);
  const status = getDayStatus(log);
  const plan = studyPlan[date];
  const title = plan ? plan.title : 'Dia livre';
  button.classList.toggle('is-complete', log.done);
  button.classList.toggle('is-in-progress', !log.done && status === 'Em andamento');
  button.setAttribute('aria-label', formatDate(date) + ': ' + title + ', ' + status);
  button.title = title + ' · ' + status;
}

function updateDayStatus() {
  const statusElement = document.querySelector('[data-day-status]');
  const status = getDayStatus(getDayLog(selectedDate));

  statusElement.textContent = status;
  statusElement.classList.toggle('is-complete', status === 'Concluído');
  statusElement.classList.toggle('is-in-progress', status === 'Em andamento');
}

function updatePlanProgress() {
  const dates = Object.keys(studyPlan);
  const completed = dates.filter(function(date) {
    return getDayLog(date).done;
  }).length;

  document.querySelector('[data-plan-progress]').textContent = completed + '/' + dates.length;
}

function renderCalendar() {
  calendarContainer.replaceChildren();

  const visibleMonths = calendarMonths.slice(calendarStartIndex, calendarStartIndex + 2);
  visibleMonths.forEach(function(month) {
    const monthCard = document.createElement('section');
    monthCard.className = 'calendar-month';

    const heading = document.createElement('h3');
    heading.textContent = monthNames[month.month] + ' ' + month.year;
    monthCard.appendChild(heading);

    const weekdays = document.createElement('div');
    weekdays.className = 'calendar-weekdays';
    weekdays.setAttribute('aria-hidden', 'true');
    weekdayNames.forEach(function(name) {
      const weekday = document.createElement('span');
      weekday.textContent = name;
      weekdays.appendChild(weekday);
    });
    monthCard.appendChild(weekdays);

    const days = document.createElement('div');
    days.className = 'calendar-grid';
    const firstWeekday = new Date(month.year, month.month, month.firstDay).getDay();
    const blankCount = firstWeekday;
    const monthDates = [];

    for (let index = 0; index < blankCount; index += 1) {
      const blank = document.createElement('span');
      blank.className = 'calendar-blank';
      blank.setAttribute('aria-hidden', 'true');
      days.appendChild(blank);
    }

    for (let day = month.firstDay; day <= month.lastDay; day += 1) {
      const date = month.year + '-' + String(month.month + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
      const button = document.createElement('button');
      button.className = 'calendar-day';
      button.type = 'button';
      button.textContent = String(day);
      button.dataset.calendarDate = date;
      button.setAttribute('aria-pressed', String(date === selectedDate));
      button.addEventListener('click', function() {
        selectDate(date);
      });
      days.appendChild(button);
      monthDates.push(date);
    }

    monthCard.appendChild(days);
    calendarContainer.appendChild(monthCard);
    monthDates.forEach(updateCalendarDay);
  });

  const rangeLabel = document.querySelector('[data-calendar-range]');
  const previousButton = document.querySelector('[data-calendar-prev]');
  const nextButton = document.querySelector('[data-calendar-next]');
  if (rangeLabel) {
    if (visibleMonths.length > 1) {
      const first = visibleMonths[0];
      const last = visibleMonths[visibleMonths.length - 1];
      rangeLabel.textContent =
        monthNames[first.month] +
        (first.year === last.year ? ' a ' : ' de ' + first.year + ' a ') +
        monthNames[last.month] +
        ' de ' + last.year;
    } else {
      rangeLabel.textContent = monthNames[visibleMonths[0].month] + ' de ' + visibleMonths[0].year;
    }
  }
  if (previousButton) previousButton.disabled = calendarStartIndex === 0;
  if (nextButton) nextButton.disabled = calendarStartIndex + 2 >= calendarMonths.length;
}

function loadDay(date) {
  const plan = studyPlan[date];
  const log = getDayLog(date);
  const trackNames = {
    etec: 'ETEC · Vestibulinho',
    ds: 'Desenvolvimento de Sistemas',
    both: 'ETEC + Desenvolvimento de Sistemas'
  };

  document.querySelector('[data-day-title]').textContent = formatDate(date);
  document.querySelector('[data-plan-track]').textContent = plan ? trackNames[plan.track] : 'Sem plano definido';
  document.querySelector('[data-plan-title]').textContent = plan ? plan.title : 'Organize seu dia';
  document.querySelector('[data-plan-goal]').textContent = plan ? plan.goal : 'Use o espaço abaixo para registrar suas anotações e o que pretende fazer.';
  document.querySelector('[data-plan-activity]').textContent = plan ? plan.activity : 'Adicione uma tarefa na Central do Dia ou registre aqui o seu próximo passo.';
  document.querySelector('[data-plan-duration]').textContent = plan ? 'Tempo sugerido: cerca de ' + plan.minutes + ' minutos' : 'Tempo de estudo: você decide';
  studyNotes.value = log.notes;
  studyNext.value = log.next;
  studyMinutes.value = log.minutes;
  studyDone.checked = log.done;
  saveStatus.textContent = 'As anotações são salvas automaticamente neste navegador.';

  dayActions.replaceChildren();
  const actions = plan
    ? (plan.track === 'both'
      ? [
        { path: 'etec', label: 'Ver trilha ETEC' },
        { path: 'ds', label: 'Ver trilha de DS' }
      ]
      : [{ path: plan.track, lesson: plan.lesson, label: plan.action }])
    : [];

  actions.forEach(function(action) {
    const button = document.createElement('button');
    button.className = 'open-lesson';
    button.type = 'button';
    button.dataset.openPath = action.path;
    if (action.lesson) {
      button.dataset.openLesson = action.lesson;
    }
    button.textContent = action.label;
    dayActions.appendChild(button);
  });

  updateDayStatus();
  updatePlanProgress();
  updateCalendarDay(date);
}

function selectDate(date) {
  selectedDate = date;
  localStorage.setItem('study-guide-selected-date', date);
  renderCalendar();
  loadDay(date);
}

function saveStudyLog() {
  localStorage.setItem(storageKey(selectedDate, 'notes'), studyNotes.value);
  localStorage.setItem(storageKey(selectedDate, 'next'), studyNext.value);
  localStorage.setItem(storageKey(selectedDate, 'done'), String(studyDone.checked));

  const minutesAreValid = studyMinutes.value === '' || studyMinutes.validity.valid;
  if (minutesAreValid) {
    localStorage.setItem(storageKey(selectedDate, 'minutes'), studyMinutes.value);
  }

  saveStatus.textContent = minutesAreValid
    ? 'Salvo automaticamente neste navegador.'
    : 'Anotações salvas. Ajuste o tempo para um valor entre 0 e 600, em intervalos de 5 minutos.';
  updateDayStatus();
  updatePlanProgress();
  updateCalendarDay(selectedDate);
}

taskForm.addEventListener('submit', function(event) {
  event.preventDefault();

  const title = taskTitle.value.trim();
  if (!title) {
    taskTitle.focus();
    return;
  }

  const tasks = getTasks();
  tasks.push({
    id: (typeof crypto !== 'undefined' && crypto.randomUUID)
      ? crypto.randomUUID()
      : String(Date.now()),
    title: title,
    date: taskDate.value,
    time: taskTime.value,
    priority: taskPriority.value,
    alarm: {
      enabled: taskAlarmEnabled ? taskAlarmEnabled.checked : true,
      sound: taskAlarmSound ? taskAlarmSound.value : 'classic',
      repeat: taskAlarmRepeat ? Number(taskAlarmRepeat.value) : 3,
      volume: taskAlarmVolume ? Number(taskAlarmVolume.value) : 40
    },
    done: false,
    createdAt: new Date().toISOString()
  });

  saveTasks(tasks);
  taskForm.reset();
  taskDate.value = getLocalDate();
  taskPriority.value = 'normal';
  if (taskAlarmEnabled) taskAlarmEnabled.checked = true;
  if (taskAlarmSound) taskAlarmSound.value = 'classic';
  if (taskAlarmRepeat) taskAlarmRepeat.value = '3';
  if (taskAlarmVolume) taskAlarmVolume.value = '40';
  if (taskVolumeLabel) taskVolumeLabel.textContent = '40%';
  renderTasks();
});

if (taskAlarmVolume && taskVolumeLabel) {
  taskAlarmVolume.addEventListener('input', function() {
    taskVolumeLabel.textContent = taskAlarmVolume.value + '%';
  });
}

if (testTaskAlarmButton) {
  testTaskAlarmButton.addEventListener('click', function() {
    initializeTaskAlarmAudio();
    playTaskAlarm({
      sound: taskAlarmSound ? taskAlarmSound.value : 'classic',
      repeat: taskAlarmRepeat ? Number(taskAlarmRepeat.value) : 3,
      volume: taskAlarmVolume ? Number(taskAlarmVolume.value) : 40
    });
  });
}

if (enableTaskAlertsButton) {
  enableTaskAlertsButton.addEventListener('click', async function() {
    initializeTaskAlarmAudio();

    if (!('Notification' in window)) {
      updateTaskAlertStatus('Este navegador não suporta notificações. O aviso visual e sonoro continuará disponível.');
      return;
    }

    if (Notification.permission === 'granted') {
      updateTaskAlertStatus('Notificações ativadas. O alerta tocará no horário da tarefa.');
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        updateTaskAlertStatus('Notificações ativadas. O alerta tocará no horário da tarefa.');
        playTaskAlarm({
          sound: taskAlarmSound ? taskAlarmSound.value : 'classic',
          repeat: taskAlarmRepeat ? Number(taskAlarmRepeat.value) : 3,
          volume: taskAlarmVolume ? Number(taskAlarmVolume.value) : 40
        });
      } else {
        updateTaskAlertStatus('Notificações bloqueadas. O aviso visual e sonoro ainda funcionará nesta página.');
      }
    } catch (error) {
      updateTaskAlertStatus('Não foi possível ativar as notificações. Use o aviso sonoro e visual.');
    }
  });
}

updateTaskAlertStatus();
checkTaskAlarms();
window.setInterval(checkTaskAlarms, 15000);

showAllTasksButton.addEventListener('click', function() {
  showAllTasks = !showAllTasks;
  this.setAttribute('aria-pressed', String(showAllTasks));
  this.textContent = showAllTasks ? 'Ver somente hoje' : 'Ver próximos 7 dias';
  renderTasks();
});

viewButtons.forEach(function(button) {
  button.addEventListener('click', function() {
    showMainView(this.dataset.viewButton);
  });
});

pathButtons.forEach(function(button) {
  button.addEventListener('click', function() {
    showPath(this.dataset.pathButton);
  });
});

lessonChecks.forEach(function(check) {
  const key = 'study-guide-completed:' + check.dataset.lesson;
  check.checked = localStorage.getItem(key) === 'true';
  check.addEventListener('change', function() {
    localStorage.setItem(key, String(this.checked));
    updateProgress(this.closest('[data-path-panel]'));
  });
});

pathPanels.forEach(updateProgress);

[studyNotes, studyNext, studyMinutes].forEach(function(input) {
  input.addEventListener('input', saveStudyLog);
});
studyDone.addEventListener('change', saveStudyLog);
document.querySelector('[data-study-log]').addEventListener('submit', function(event) {
  event.preventDefault();
});

dayActions.addEventListener('click', function(event) {
  const button = event.target.closest('[data-open-path]');
  if (!button) {
    return;
  }

  showPath(button.dataset.openPath);
  const lesson = button.dataset.openLesson ? document.getElementById(button.dataset.openLesson) : null;
  if (lesson) {
    lesson.open = true;
    lesson.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    document.querySelector('[data-path-panel="' + button.dataset.openPath + '"]').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
});

const calendarPreviousButton = document.querySelector('[data-calendar-prev]');
const calendarNextButton = document.querySelector('[data-calendar-next]');

if (calendarPreviousButton) {
  calendarPreviousButton.addEventListener('click', function() {
    if (calendarStartIndex > 0) {
      calendarStartIndex = Math.max(0, calendarStartIndex - 1);
      renderCalendar();
    }
  });
}

if (calendarNextButton) {
  calendarNextButton.addEventListener('click', function() {
    if (calendarStartIndex + 2 < calendarMonths.length) {
      calendarStartIndex = Math.min(calendarMonths.length - 2, calendarStartIndex + 1);
      renderCalendar();
    }
  });
}

const savedPath = localStorage.getItem('study-guide-selected-path');
const initialPath = pathButtons.some(function(button) {
  return button.dataset.pathButton === savedPath;
}) ? savedPath : 'etec';
showPath(initialPath);

const savedDate = localStorage.getItem('study-guide-selected-date');
if (Object.prototype.hasOwnProperty.call(studyPlan, savedDate)) {
  selectedDate = savedDate;
}

const savedTheme = localStorage.getItem('trilha-theme');
const useLightTheme = savedTheme === 'light';
document.body.classList.toggle('light-theme', useLightTheme);
document.body.classList.toggle('dark-theme', !useLightTheme);
themeToggle.textContent = useLightTheme ? '☾' : '☼';
themeToggle.setAttribute('aria-label', useLightTheme ? 'Ativar tema escuro' : 'Ativar tema claro');

taskDate.value = getLocalDate();
renderCalendar();
loadDay(selectedDate);
renderTasks();
const initialSpreadsheetState = getSpreadsheetSheetsState();
const initialSpreadsheetSheet = getActiveSpreadsheetSheet(initialSpreadsheetState);
if (initialSpreadsheetSheet) {
  spreadsheetRows = Number(initialSpreadsheetSheet.rows) || 25;
  spreadsheetColumns = Number(initialSpreadsheetSheet.columns) || 10;
}
saveSpreadsheetSheetsState(initialSpreadsheetState);
renderSpreadsheetSheetMenu();
if (initialSpreadsheetState.workbooks.some(function(workbook) {
  return workbook.name !== 'Planilha 1';
})) {
  activateSpreadsheetView();
}
renderSpreadsheet();

const savedMainView = mainViews.some(function(view) {
  return view.dataset.mainView === localStorage.getItem('trilha-main-view');
}) ? localStorage.getItem('trilha-main-view') : 'central-dia';
showMainView(savedMainView);

const exerciseStorageKey = 'trilha-exercises';
const exerciseRecordStorageKey = 'trilha-exercise-records';
const exerciseForm = document.querySelector('[data-exercise-form]');
const exerciseName = document.querySelector('[data-exercise-name]');
const exerciseUnit = document.querySelector('[data-exercise-unit]');
const exerciseDaily = document.querySelector('[data-exercise-daily]');
const exerciseWeekly = document.querySelector('[data-exercise-weekly]');
const exerciseSets = document.querySelector('[data-exercise-sets]');
const exercisePerSet = document.querySelector('[data-exercise-per-set]');
const exerciseSubmit = document.querySelector('[data-exercise-submit]');
const exerciseCancel = document.querySelector('[data-exercise-cancel]');
const exerciseFormTitle = document.querySelector('[data-exercise-form-title]');
const exerciseList = document.querySelector('[data-exercise-list]');
const exerciseSummary = document.querySelector('[data-exercise-summary]');
let editingExerciseId = null;
let exerciseSelectedDate = getLocalDate();
let exerciseCalendarDate = new Date();

function getExercises() {
  try {
    const value = JSON.parse(localStorage.getItem(exerciseStorageKey));
    return Array.isArray(value) ? value : [];
  } catch (error) {
    return [];
  }
}

function saveExercises(exercises) {
  localStorage.setItem(exerciseStorageKey, JSON.stringify(exercises));
}

function getExerciseRecords() {
  try {
    const value = JSON.parse(localStorage.getItem(exerciseRecordStorageKey));
    return value && typeof value === 'object' ? value : {};
  } catch (error) {
    return {};
  }
}

function saveExerciseRecords(records) {
  localStorage.setItem(exerciseRecordStorageKey, JSON.stringify(records));
}

function exerciseUnitLabel(unit, short) {
  if (unit === 'seconds') return short ? 's' : 'segundos';
  if (unit === 'minutes') return short ? 'min' : 'minutos';
  return short ? 'quant.' : 'repetições';
}

function formatExerciseAmount(amount, unit) {
  const value = unit === 'minutes'
    ? Number(amount).toLocaleString('pt-BR', { maximumFractionDigits: 2 })
    : String(Number(amount).toLocaleString('pt-BR'));
  return value + ' ' + exerciseUnitLabel(unit, true);
}

function formatExerciseDate(date) {
  const parts = date.split('-').map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
}

function renderExerciseCalendar() {
  const container = document.querySelector('[data-exercise-calendar]');
  if (!container) return;

  const year = exerciseCalendarDate.getFullYear();
  const month = exerciseCalendarDate.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const lastDay = new Date(year, month + 1, 0).getDate();
  const records = getExerciseRecords();

  container.replaceChildren();
  for (let index = 0; index < firstWeekday; index += 1) {
    const blank = document.createElement('span');
    blank.className = 'exercise-calendar-blank';
    container.appendChild(blank);
  }

  for (let day = 1; day <= lastDay; day += 1) {
    const date = getLocalDate(new Date(year, month, day));
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'exercise-calendar-day';
    button.textContent = String(day);
    button.dataset.exerciseDate = date;
    button.setAttribute('aria-label', formatExerciseDate(date));
    button.setAttribute('aria-pressed', String(date === exerciseSelectedDate));
    if (records[date] && Object.values(records[date]).some(function(record) {
      return Number(record.quantity || 0) > 0;
    })) {
      button.classList.add('has-record');
    }
    container.appendChild(button);
  }

  const range = document.querySelector('[data-exercise-calendar-range]');
  if (range) range.textContent = monthNames[month] + ' de ' + year;
  const selectedLabel = document.querySelector('[data-exercise-selected-date]');
  if (selectedLabel) selectedLabel.textContent = formatExerciseDate(exerciseSelectedDate);
}

function renderExerciseList() {
  const exercises = getExercises();
  const records = getExerciseRecords();
  exerciseList.replaceChildren();

  if (!exercises.length) {
    const empty = document.createElement('p');
    empty.className = 'task-empty';
    empty.textContent = 'Nenhum exercício cadastrado.';
    exerciseList.appendChild(empty);
  }

  exercises.forEach(function(exercise) {
    const unit = exercise.unit || 'reps';
    const record = (records[exerciseSelectedDate] && records[exerciseSelectedDate][exercise.id]) || { quantity: 0, sets: 0 };
    const reached = Number(record.quantity) >= Number(exercise.daily);
    const card = document.createElement('article');
    card.className = 'exercise-item';
    card.innerHTML =
      '<div><h4></h4>' +
      '<p></p><p></p><p></p></div>' +
      '<div class="exercise-item-actions">' +
        '<button class="spreadsheet-button" type="button" data-edit-exercise="' + exercise.id + '">Editar</button>' +
        '<button class="spreadsheet-button" type="button" data-delete-exercise="' + exercise.id + '">Excluir</button>' +
      '</div>' +
      '<div class="exercise-record-fields">' +
        '<label>Quantidade deste treino<input type="number" min="0" step="' + (unit === 'minutes' ? '0.01' : '1') + '" data-exercise-quantity="' + exercise.id + '" placeholder="0"></label>' +
        '<label>Séries deste treino<input type="number" min="0" step="1" data-exercise-record-sets="' + exercise.id + '" placeholder="0"></label>' +
        '<button class="spreadsheet-button primary" type="button" data-add-exercise-record="' + exercise.id + '">Adicionar treino</button>' +
      '</div>';
    card.querySelector('h4').textContent = exercise.name;
    card.querySelectorAll('p')[0].textContent = 'Meta diária: ' + formatExerciseAmount(exercise.daily, unit) + ' · Semanal: ' + formatExerciseAmount(exercise.weekly, unit);
    card.querySelectorAll('p')[1].textContent = exercise.sets + ' séries de ' + formatExerciseAmount(exercise.perSet, unit);
    card.querySelectorAll('p')[2].innerHTML = '<strong>Total hoje: ' + formatExerciseAmount(record.quantity, unit) + ' · ' + Number(record.sets || 0) + ' séries</strong>';
    const status = document.createElement('span');
    status.className = 'exercise-status' + (reached ? '' : ' low');
    status.textContent = reached ? 'Meta atingida' : 'Abaixo da meta';
    card.querySelector('.exercise-item-actions').appendChild(status);
    exerciseList.appendChild(card);
  });
}

function resetExerciseForm() {
  editingExerciseId = null;
  exerciseForm.reset();
  exerciseUnit.value = 'reps';
  exerciseFormTitle.textContent = 'Adicionar exercício';
  exerciseSubmit.textContent = 'Adicionar exercício';
  exerciseCancel.hidden = true;
}

exerciseForm.addEventListener('submit', function(event) {
  event.preventDefault();
  const name = exerciseName.value.trim();
  const unit = exerciseUnit.value;
  const values = [exerciseDaily.value, exerciseWeekly.value, exerciseSets.value, exercisePerSet.value].map(Number);
  if (!name || values.some(function(value) { return !Number.isFinite(value) || value <= 0; }) ||
      !Number.isInteger(values[2])) {
    alert('Preencha todos os campos com valores maiores que zero. O número de séries deve ser inteiro.');
    return;
  }
  if (unit !== 'minutes' && values.slice(0, 3).concat(values[3]).some(function(value) { return !Number.isInteger(value); })) {
    alert('Para repetições e segundos, use números inteiros.');
    return;
  }

  const exercises = getExercises();
  const data = {
    name: name,
    unit: unit,
    daily: values[0],
    weekly: values[1],
    sets: values[2],
    perSet: values[3]
  };
  if (editingExerciseId !== null) {
    const exercise = exercises.find(function(item) { return item.id === editingExerciseId; });
    if (exercise) Object.assign(exercise, data);
  } else {
    data.id = Date.now();
    exercises.push(data);
  }
  saveExercises(exercises);
  resetExerciseForm();
  renderExerciseList();
  renderExerciseStatistics();
  renderExerciseCalendar();
});

exerciseCancel.addEventListener('click', resetExerciseForm);

exerciseList.addEventListener('click', function(event) {
  const editButton = event.target.closest('[data-edit-exercise]');
  const deleteButton = event.target.closest('[data-delete-exercise]');
  const addButton = event.target.closest('[data-add-exercise-record]');

  if (editButton) {
    const exercise = getExercises().find(function(item) {
      return item.id === Number(editButton.dataset.editExercise);
    });
    if (!exercise) return;
    editingExerciseId = exercise.id;
    exerciseName.value = exercise.name;
    exerciseUnit.value = exercise.unit || 'reps';
    exerciseDaily.value = exercise.daily;
    exerciseWeekly.value = exercise.weekly;
    exerciseSets.value = exercise.sets;
    exercisePerSet.value = exercise.perSet;
    exerciseFormTitle.textContent = 'Editar exercício';
    exerciseSubmit.textContent = 'Salvar alterações';
    exerciseCancel.hidden = false;
  }

  if (deleteButton) {
    const id = Number(deleteButton.dataset.deleteExercise);
    const exercise = getExercises().find(function(item) { return item.id === id; });
    if (!exercise || !confirm('Excluir ' + exercise.name + ' e seus registros?')) return;
    saveExercises(getExercises().filter(function(item) { return item.id !== id; }));
    const records = getExerciseRecords();
    Object.values(records).forEach(function(day) { delete day[id]; });
    saveExerciseRecords(records);
    renderExerciseList();
    renderExerciseCalendar();
    renderExerciseStatistics();
  }

  if (addButton) {
    const id = Number(addButton.dataset.addExerciseRecord);
    const exercise = getExercises().find(function(item) { return item.id === id; });
    const card = addButton.closest('.exercise-item');
    const quantityInput = card.querySelector('[data-exercise-quantity="' + id + '"]');
    const setsInput = card.querySelector('[data-exercise-record-sets="' + id + '"]');
    if (!exercise || quantityInput.value.trim() === '') {
      alert('Informe a quantidade realizada.');
      return;
    }
    const quantity = Number(quantityInput.value);
    const sets = setsInput.value.trim() === '' ? 0 : Number(setsInput.value);
    if (!Number.isFinite(quantity) || quantity < 0 ||
        (exercise.unit !== 'minutes' && !Number.isInteger(quantity)) ||
        !Number.isInteger(sets) || sets < 0) {
      alert('Use valores válidos iguais ou maiores que zero.');
      return;
    }
    const records = getExerciseRecords();
    if (!records[exerciseSelectedDate]) records[exerciseSelectedDate] = {};
    const previous = records[exerciseSelectedDate][id] || { quantity: 0, sets: 0 };
    records[exerciseSelectedDate][id] = {
      quantity: Number(previous.quantity || 0) + quantity,
      sets: Number(previous.sets || 0) + sets
    };
    saveExerciseRecords(records);
    renderExerciseList();
    renderExerciseCalendar();
    renderExerciseStatistics();
  }
});

function getWeekStart(date) {
  const parts = date.split('-').map(Number);
  const value = new Date(parts[0], parts[1] - 1, parts[2]);
  value.setDate(value.getDate() - (value.getDay() + 6) % 7);
  return getLocalDate(value);
}

function getWeekDone(exercise, records, date) {
  const startParts = getWeekStart(date || getLocalDate()).split('-').map(Number);
  let done = 0;
  for (let index = 0; index < 7; index += 1) {
    const date = new Date(startParts[0], startParts[1] - 1, startParts[2] + index);
    const record = records[getLocalDate(date)] && records[getLocalDate(date)][exercise.id];
    if (record) done += Number(record.quantity || 0);
  }
  return done;
}

function renderExerciseStatistics() {
  const exercises = getExercises();
  const records = getExerciseRecords();
  let recordedDays = 0;
  let goalsReached = 0;
  let percentTotal = 0;
  const totalsByUnit = { reps: 0, seconds: 0, minutes: 0 };

  Object.keys(records).forEach(function(date) {
    const day = records[date];
    let hasRecord = false;
    Object.keys(day).forEach(function(id) {
      const record = day[id];
      const exercise = exercises.find(function(item) { return item.id === Number(id); });
      if (record && Number(record.quantity) >= 0 && exercise) {
        const unit = exercise.unit || 'reps';
        totalsByUnit[unit] += Number(record.quantity || 0);
        hasRecord = true;
        if (Number(record.quantity) >= Number(exercise.daily)) goalsReached += 1;
      }
    });
    if (hasRecord) recordedDays += 1;
  });

  const totalParts = Object.keys(totalsByUnit).filter(function(unit) {
    return totalsByUnit[unit] > 0;
  }).map(function(unit) {
    return formatExerciseAmount(totalsByUnit[unit], unit);
  });

  exercises.forEach(function(exercise) {
    const done = getWeekDone(exercise, records, exerciseSelectedDate);
    if (Number(exercise.weekly) > 0) {
      percentTotal += Math.min(done / Number(exercise.weekly), 1) * 100;
    }
  });
  const weeklyPercent = exercises.length ? Math.round(percentTotal / exercises.length) : 0;
  let dailyReached = 0;
  exercises.forEach(function(exercise) {
    const record = records[exerciseSelectedDate] && records[exerciseSelectedDate][exercise.id];
    if (record && Number(record.quantity || 0) >= Number(exercise.daily)) dailyReached += 1;
  });
  const dailyPercent = exercises.length ? Math.round(dailyReached / exercises.length * 100) : 0;
  const dailyProgress = document.querySelector('[data-exercise-daily-progress]');
  const dailyBar = document.querySelector('[data-exercise-daily-bar]');
  const weeklyProgress = document.querySelector('[data-exercise-weekly-progress]');
  const weeklyBar = document.querySelector('[data-exercise-weekly-bar]');
  const recordedDaysLabel = document.querySelector('[data-exercise-recorded-days]');
  if (dailyProgress) dailyProgress.textContent = dailyPercent + '%';
  if (dailyBar) dailyBar.style.width = dailyPercent + '%';
  if (weeklyProgress) weeklyProgress.textContent = weeklyPercent + '%';
  if (weeklyBar) weeklyBar.style.width = weeklyPercent + '%';
  if (recordedDaysLabel) recordedDaysLabel.textContent = String(recordedDays);
  document.querySelector('[data-stat-total]').textContent = totalParts.join(' · ') || '0';
  document.querySelector('[data-stat-days]').textContent = String(recordedDays);
  document.querySelector('[data-stat-goals]').textContent = String(goalsReached);
  document.querySelector('[data-stat-week]').textContent = weeklyPercent + '%';
  document.querySelector('[data-stat-week-bar]').style.width = Math.min(weeklyPercent, 100) + '%';

  exerciseSummary.replaceChildren();
  if (!exercises.length) {
    const empty = document.createElement('p');
    empty.className = 'task-empty';
    empty.textContent = 'As estatísticas aparecerão depois dos primeiros registros.';
    exerciseSummary.appendChild(empty);
  }
  exercises.forEach(function(exercise) {
    const unit = exercise.unit || 'reps';
    const done = getWeekDone(exercise, records, exerciseSelectedDate);
    let total = 0;
    Object.values(records).forEach(function(day) {
      if (day[exercise.id]) total += Number(day[exercise.id].quantity || 0);
    });
    const percent = exercise.weekly ? Math.min(done / Number(exercise.weekly) * 100, 100) : 0;
    const item = document.createElement('article');
    item.className = 'exercise-item';
    item.innerHTML =
      '<div><h4></h4><p></p><p></p></div>' +
      '<strong class="exercise-status"></strong>' +
      '<div class="stat-bar" style="grid-column:1/-1"><i style="width:' + percent + '%"></i></div>';
    item.querySelector('h4').textContent = exercise.name;
    item.querySelectorAll('p')[0].textContent = 'Total acumulado: ' + formatExerciseAmount(total, unit);
    item.querySelectorAll('p')[1].textContent = 'Meta semanal: ' + formatExerciseAmount(exercise.weekly, unit);
    item.querySelector('.exercise-status').textContent = formatExerciseAmount(done, unit);
    exerciseSummary.appendChild(item);
  });
}

renderExerciseList();
renderExerciseStatistics();
renderExerciseCalendar();

const exerciseCalendarContainer = document.querySelector('[data-exercise-calendar]');
const exerciseCalendarPrev = document.querySelector('[data-exercise-calendar-prev]');
const exerciseCalendarNext = document.querySelector('[data-exercise-calendar-next]');

if (exerciseCalendarContainer) {
  exerciseCalendarContainer.addEventListener('click', function(event) {
    const day = event.target.closest('[data-exercise-date]');
    if (!day) return;
    exerciseSelectedDate = day.dataset.exerciseDate;
    const selectedParts = exerciseSelectedDate.split('-').map(Number);
    exerciseCalendarDate = new Date(selectedParts[0], selectedParts[1] - 1, 1);
    renderExerciseCalendar();
    renderExerciseList();
    renderExerciseStatistics();
  });
}

if (exerciseCalendarPrev) {
  exerciseCalendarPrev.addEventListener('click', function() {
    exerciseCalendarDate = new Date(exerciseCalendarDate.getFullYear(), exerciseCalendarDate.getMonth() - 1, 1);
    renderExerciseCalendar();
  });
}

if (exerciseCalendarNext) {
  exerciseCalendarNext.addEventListener('click', function() {
    exerciseCalendarDate = new Date(exerciseCalendarDate.getFullYear(), exerciseCalendarDate.getMonth() + 1, 1);
    renderExerciseCalendar();
  });
}

let installPrompt = null;
const installButton = document.querySelector('[data-install-app]');
window.addEventListener('beforeinstallprompt', function(event) {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener('click', async function() {
  if (!installPrompt) {
    alert("No navegador, abra o menu e escolha 'Instalar aplicativo' ou 'Adicionar à tela inicial'.");
    return;
  }
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('./service-worker.js').catch(function() {});
  });
}
