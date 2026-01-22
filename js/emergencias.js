/**
 * Emergency Decision Tree - Interactive Guide
 * Provides step-by-step guidance for emergency situations
 * DISCLAIMER: This is educational content only. Always call emergency services.
 */

const EmergencyGuide = (function() {
  'use strict';

  // Decision tree data structure
  const decisionTree = {
    start: {
      question: '¿Qué tipo de emergencia estás enfrentando?',
      options: [
        { text: 'Persona inconsciente', next: 'unconscious_check' },
        { text: 'Asfixia / Atragantamiento', next: 'choking_who' },
        { text: 'Quemadura', next: 'burn_type' },
        { text: 'Herida sangrante', next: 'bleeding_severity' },
        { text: 'Convulsión', next: 'seizure_active' }
      ]
    },

    // Unconscious person flow
    unconscious_check: {
      question: '¿La persona responde cuando le hablas o la tocas?',
      options: [
        { text: 'Sí, responde', next: 'unconscious_responsive' },
        { text: 'No responde', next: 'unconscious_breathing' }
      ]
    },
    unconscious_responsive: {
      question: '¿Está en posición segura?',
      result: true,
      title: 'Persona que responde',
      steps: [
        'Mantené a la persona acostada y cómoda',
        'No la muevas si sospechás lesión en columna',
        'Aflojá ropa ajustada',
        'Llamá al 107 (SAME) o 911 y describí la situación',
        'Quedáte con la persona hasta que llegue la ayuda',
        'Observá si hay cambios en su estado'
      ]
    },
    unconscious_breathing: {
      question: '¿La persona respira normalmente?',
      hint: 'Mirá si el pecho sube y baja, acercá tu oído a su boca',
      options: [
        { text: 'Sí respira', next: 'unconscious_recovery' },
        { text: 'No respira o respira anormalmente', next: 'unconscious_cpr' }
      ]
    },
    unconscious_recovery: {
      result: true,
      title: 'Posición lateral de seguridad',
      steps: [
        'Llamá inmediatamente al 107 (SAME) o 911',
        'Colocá a la persona de costado (posición lateral de seguridad)',
        'Aseguráte de que la vía aérea esté despejada',
        'Cubríla para mantenerla tibia',
        'Monitoreá la respiración constantemente',
        'No le des nada de comer ni beber'
      ]
    },
    unconscious_cpr: {
      result: true,
      title: 'Iniciar RCP',
      priority: 'critical',
      steps: [
        'Llamá al 107 (SAME) o 911 AHORA o pedile a alguien que lo haga',
        'Colocá a la persona boca arriba en superficie dura',
        'Arrodilláte junto a ella a la altura del pecho',
        'Colocá el talón de una mano en el centro del pecho',
        'Poné la otra mano encima entrelazando los dedos',
        'Comprimí fuerte y rápido: 5-6 cm de profundidad',
        'Ritmo: 100-120 compresiones por minuto',
        'No pares hasta que llegue ayuda profesional'
      ],
      videoPlaceholder: true
    },

    // Choking flow
    choking_who: {
      question: '¿Quién se está atragantando?',
      options: [
        { text: 'Adulto o niño mayor', next: 'choking_adult_severity' },
        { text: 'Bebé (menor de 1 año)', next: 'choking_baby_severity' }
      ]
    },
    choking_adult_severity: {
      question: '¿Puede toser o hablar?',
      options: [
        { text: 'Sí, tose fuerte', next: 'choking_mild' },
        { text: 'No puede toser ni hablar', next: 'choking_adult_severe' }
      ]
    },
    choking_mild: {
      result: true,
      title: 'Obstrucción leve - Puede toser',
      steps: [
        'Animá a la persona a seguir tosiendo',
        'No le des golpes en la espalda si tose efectivamente',
        'Quedáte cerca y observá',
        'Si deja de toser o empeora, actuá como obstrucción grave',
        'Si expulsa el objeto, verificá que respira bien'
      ]
    },
    choking_adult_severe: {
      result: true,
      title: 'Maniobra de Heimlich - Adulto',
      priority: 'critical',
      steps: [
        'Llamá al 107/911 o pedí que alguien llame',
        'Paráte detrás de la persona',
        'Rodeála con tus brazos a la altura de la cintura',
        'Hacé un puño con una mano y colocálo arriba del ombligo',
        'Agarrá el puño con la otra mano',
        'Realizá compresiones rápidas hacia adentro y arriba',
        'Repetí hasta que expulse el objeto o pierda el conocimiento',
        'Si pierde el conocimiento, iniciá RCP'
      ],
      videoPlaceholder: true
    },
    choking_baby_severity: {
      question: '¿El bebé puede llorar o toser?',
      options: [
        { text: 'Sí, llora o tose', next: 'choking_baby_mild' },
        { text: 'No puede llorar ni toser', next: 'choking_baby_severe' }
      ]
    },
    choking_baby_mild: {
      result: true,
      title: 'Bebé con obstrucción leve',
      steps: [
        'Mantené la calma',
        'Dejá que el bebé tosa',
        'No le des golpes si está tosiendo',
        'Vigilá de cerca',
        'Si empeora, actuá como obstrucción grave'
      ]
    },
    choking_baby_severe: {
      result: true,
      title: 'Maniobra para bebé atragantado',
      priority: 'critical',
      steps: [
        'Llamá al 107/911 o pedí que alguien llame',
        'Sentáte y colocá al bebé boca abajo sobre tu antebrazo',
        'Sostené la cabeza con tu mano (más baja que el cuerpo)',
        'Da 5 golpes firmes entre los omóplatos con el talón de la mano',
        'Dá vuelta al bebé boca arriba',
        'Da 5 compresiones en el centro del pecho con 2 dedos',
        'Alterná 5 golpes y 5 compresiones',
        'Continuá hasta que expulse el objeto o pierda el conocimiento'
      ],
      videoPlaceholder: true
    },

    // Burns flow
    burn_type: {
      question: '¿Qué tipo de quemadura es?',
      options: [
        { text: 'Quemadura térmica (fuego, agua caliente)', next: 'burn_thermal' },
        { text: 'Quemadura química (productos)', next: 'burn_chemical' },
        { text: 'Quemadura eléctrica', next: 'burn_electrical' }
      ]
    },
    burn_thermal: {
      result: true,
      title: 'Quemadura térmica',
      steps: [
        'Alejá a la persona de la fuente de calor',
        'Enfriá la quemadura con agua corriente tibia/fría (no helada)',
        'Enfriá durante 10-20 minutos',
        'Retirá anillos, relojes o ropa suelta (no si está pegada)',
        'Cubrí con gasa estéril o tela limpia',
        'NO apliques hielo, manteca, pasta dental ni remedios caseros',
        'Buscá atención médica si: es grande, en cara/manos/genitales, o hay ampollas'
      ]
    },
    burn_chemical: {
      result: true,
      title: 'Quemadura química',
      priority: 'critical',
      steps: [
        'Protegéte vos primero (guantes si es posible)',
        'Retirá ropa contaminada con cuidado',
        'Enjuagá con abundante agua corriente',
        'Continuá el lavado por al menos 20 minutos',
        'NO neutralices con otras sustancias',
        'Llamá al 107/911',
        'Identificá el producto si es posible para informar a emergencias'
      ]
    },
    burn_electrical: {
      result: true,
      title: 'Quemadura eléctrica',
      priority: 'critical',
      steps: [
        'NO toques a la persona si aún está en contacto con la fuente',
        'Cortá la electricidad si es posible',
        'Llamá al 107/911 inmediatamente',
        'Si no respira, iniciá RCP',
        'Las quemaduras eléctricas pueden ser graves internamente',
        'Toda quemadura eléctrica requiere evaluación médica',
        'Buscá puntos de entrada y salida de la corriente'
      ]
    },

    // Bleeding flow
    bleeding_severity: {
      question: '¿Cómo es el sangrado?',
      options: [
        { text: 'Sangrado leve / Corte menor', next: 'bleeding_minor' },
        { text: 'Sangrado abundante', next: 'bleeding_severe' }
      ]
    },
    bleeding_minor: {
      result: true,
      title: 'Sangrado leve',
      steps: [
        'Lavá tus manos o usá guantes',
        'Limpiá la herida con agua y jabón',
        'Aplicá presión con gasa limpia si sangra',
        'Una vez limpia, aplicá antiséptico',
        'Cubrí con apósito o curita',
        'Mantené la herida limpia y seca',
        'Vigilá signos de infección (enrojecimiento, pus, fiebre)'
      ]
    },
    bleeding_severe: {
      result: true,
      title: 'Sangrado abundante',
      priority: 'critical',
      steps: [
        'Llamá al 107/911 inmediatamente',
        'Usá guantes o bolsa plástica para protegerte',
        'Aplicá presión directa y firme sobre la herida',
        'Usá trapo, toalla o ropa limpia si no tenés gasa',
        'Mantené la presión constante - NO levantes para mirar',
        'Si la sangre empapa, agregá más tela encima',
        'Elevá la extremidad si es posible (sin soltar presión)',
        'Acostate a la persona para prevenir shock'
      ]
    },

    // Seizure flow
    seizure_active: {
      question: '¿La convulsión está ocurriendo ahora?',
      options: [
        { text: 'Sí, está convulsionando', next: 'seizure_during' },
        { text: 'Ya terminó', next: 'seizure_after' }
      ]
    },
    seizure_during: {
      result: true,
      title: 'Durante la convulsión',
      steps: [
        'Mantené la calma',
        'NO intentes sujetar a la persona',
        'NO pongas nada en su boca',
        'Despejá el área de objetos peligrosos',
        'Colocá algo suave bajo su cabeza si es posible',
        'Aflojá ropa ajustada en el cuello',
        'Controlá el tiempo de la convulsión',
        'Llamá al 107/911 si dura más de 5 minutos'
      ]
    },
    seizure_after: {
      result: true,
      title: 'Después de la convulsión',
      steps: [
        'Colocá a la persona de costado (posición lateral)',
        'Verificá que respira normalmente',
        'Hablale con calma cuando despierte',
        'Quedáte con ella hasta que esté completamente orientada',
        'No le des nada de comer o beber hasta que esté alerta',
        'Buscá atención médica si es su primera convulsión',
        'Buscá atención si tuvo lesiones o si no se recupera'
      ]
    }
  };

  // State
  let currentNode = 'start';
  let history = [];

  // DOM Elements
  let container = null;
  let questionEl = null;
  let hintEl = null;
  let optionsEl = null;
  let resultEl = null;
  let backBtn = null;
  let restartBtn = null;

  /**
   * Initialize the emergency guide
   */
  function init() {
    container = document.getElementById('emergency-wizard');
    if (!container) return;

    questionEl = container.querySelector('.wizard-question');
    hintEl = container.querySelector('.wizard-hint');
    optionsEl = container.querySelector('.wizard-options');
    resultEl = container.querySelector('.wizard-result');
    backBtn = container.querySelector('.wizard-back');
    restartBtn = container.querySelector('.wizard-restart');

    if (backBtn) {
      backBtn.addEventListener('click', goBack);
    }

    if (restartBtn) {
      restartBtn.addEventListener('click', restart);
    }

    render();
  }

  /**
   * Render current state
   */
  function render() {
    const node = decisionTree[currentNode];

    if (!node) {
      console.error('Node not found:', currentNode);
      return;
    }

    // Update back button visibility
    if (backBtn) {
      backBtn.style.display = history.length > 0 ? 'flex' : 'none';
    }

    if (node.result) {
      renderResult(node);
    } else {
      renderQuestion(node);
    }
  }

  /**
   * Render a question node
   */
  function renderQuestion(node) {
    resultEl.style.display = 'none';
    questionEl.style.display = 'block';
    optionsEl.style.display = 'flex';

    questionEl.textContent = node.question;

    if (node.hint && hintEl) {
      hintEl.textContent = node.hint;
      hintEl.style.display = 'block';
    } else if (hintEl) {
      hintEl.style.display = 'none';
    }

    optionsEl.innerHTML = '';

    node.options.forEach(option => {
      const btn = document.createElement('button');
      btn.className = 'wizard-option';
      btn.textContent = option.text;
      btn.addEventListener('click', () => selectOption(option.next));
      optionsEl.appendChild(btn);
    });
  }

  /**
   * Render a result node
   */
  function renderResult(node) {
    questionEl.style.display = 'none';
    optionsEl.style.display = 'none';
    if (hintEl) hintEl.style.display = 'none';
    resultEl.style.display = 'block';

    let html = '';

    // Priority indicator
    if (node.priority === 'critical') {
      html += '<div class="result-priority">SITUACIÓN CRÍTICA - Llamá al 107/911</div>';
    }

    // Title
    html += `<h3 class="result-title">${node.title}</h3>`;

    // Steps
    html += '<ol class="result-steps">';
    node.steps.forEach((step, index) => {
      html += `<li><span class="step-number">${index + 1}</span><span class="step-text">${step}</span></li>`;
    });
    html += '</ol>';

    // Video placeholder
    if (node.videoPlaceholder) {
      html += `
        <div class="video-placeholder">
          <div class="video-placeholder-icon">
            <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <p>Video instructivo próximamente</p>
        </div>
      `;
    }

    // Emergency numbers reminder
    html += `
      <div class="emergency-numbers-reminder">
        <strong>Números de Emergencia:</strong>
        <div class="numbers-grid">
          <a href="tel:107" class="number-link">107 - SAME</a>
          <a href="tel:911" class="number-link">911 - Emergencias</a>
          <a href="tel:104" class="number-link">104 - Bomberos</a>
        </div>
      </div>
    `;

    resultEl.innerHTML = html;
  }

  /**
   * Select an option and move to next node
   */
  function selectOption(nextNode) {
    history.push(currentNode);
    currentNode = nextNode;
    render();

    // Scroll to top of wizard
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /**
   * Go back to previous question
   */
  function goBack() {
    if (history.length > 0) {
      currentNode = history.pop();
      render();
    }
  }

  /**
   * Restart the guide
   */
  function restart() {
    history = [];
    currentNode = 'start';
    render();
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Public API
  return {
    restart,
    goBack
  };
})();
