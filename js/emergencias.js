/**
 * Emergency Decision Tree - Interactive Guide
 * Provides step-by-step guidance for emergency situations
 * DISCLAIMER: This is educational content only. Always call emergency services.
 */

const EmergencyGuide = (function() {
  'use strict';

  const english = document.documentElement.lang === 'en';
  const localize = (es, en) => english ? en : es;

  // Decision tree data structure
  const decisionTree = {
    start: {
      question: localize('¿Qué tipo de emergencia estás enfrentando?', 'What kind of emergency are you facing?'),
      options: [
        { text: localize('Persona inconsciente', 'Unconscious person'), next: 'unconscious_check' },
        { text: localize('Asfixia / Atragantamiento', 'Suffocation / Choking'), next: 'choking_who' },
        { text: localize('Quemadura', 'Burn'), next: 'burn_type' },
        { text: localize('Herida sangrante', 'Bleeding wound'), next: 'bleeding_severity' },
        { text: localize('Convulsión', 'Seizure'), next: 'seizure_active' }
      ]
    },

    // Unconscious person flow
    unconscious_check: {
      question: localize('¿La persona responde cuando le hablas o la tocas?', 'Does the person respond when you speak to or touch them?'),
      options: [
        { text: localize('Sí, responde', 'Yes, they respond'), next: 'unconscious_responsive' },
        { text: localize('No responde', 'No response'), next: 'unconscious_breathing' }
      ]
    },
    unconscious_responsive: {
      question: localize('¿Está en posición segura?', 'Are they in a safe position?'),
      result: true,
      title: localize('Persona que responde', 'Responsive person'),
      steps: [
        localize('Mantené a la persona acostada y cómoda', 'Keep the person lying down and comfortable'),
        localize('No la muevas si sospechás lesión en columna', 'Do not move them if you suspect a spinal injury'),
        localize('Aflojá ropa ajustada', 'Loosen tight clothing'),
        localize('Llamá al 911 y describí la situación', 'Call 911 and describe the situation'),
        localize('Quedáte con la persona hasta que llegue la ayuda', 'Stay with the person until help arrives'),
        localize('Observá si hay cambios en su estado', 'Watch for changes in their condition')
      ]
    },
    unconscious_breathing: {
      question: localize('¿La persona respira normalmente?', 'Is the person breathing normally?'),
      hint: localize('Mirá si el pecho sube y baja, acercá tu oído a su boca', 'Watch for their chest rising and falling and bring your ear close to their mouth'),
      options: [
        { text: localize('Sí respira', 'Yes, they are breathing'), next: 'unconscious_recovery' },
        { text: localize('No respira o respira anormalmente', 'Not breathing or breathing abnormally'), next: 'unconscious_cpr' }
      ]
    },
    unconscious_recovery: {
      result: true,
      title: localize('Posición lateral de seguridad', 'Recovery position'),
      steps: [
        localize('Llamá inmediatamente al 911', 'Call 911 immediately'),
        localize('Colocá a la persona de costado (posición lateral de seguridad)', 'Place the person on their side (recovery position)'),
        localize('Aseguráte de que la vía aérea esté despejada', 'Make sure their airway is clear'),
        localize('Cubríla para mantenerla tibia', 'Cover them to keep them warm'),
        localize('Monitoreá la respiración constantemente', 'Monitor their breathing continuously'),
        localize('No le des nada de comer ni beber', 'Do not give them anything to eat or drink')
      ]
    },
    unconscious_cpr: {
      result: true,
      title: localize('Iniciar RCP', 'Start CPR'),
      priority: 'critical',
      steps: [
        localize('Llamá al 911 AHORA o pedile a alguien que lo haga', 'Call 911 NOW or ask someone else to call'),
        localize('Colocá a la persona boca arriba en superficie dura', 'Place the person on their back on a hard surface'),
        localize('Arrodilláte junto a ella a la altura del pecho', 'Kneel beside them at chest level'),
        localize('Colocá el talón de una mano en el centro del pecho', 'Place the heel of one hand in the center of their chest'),
        localize('Poné la otra mano encima entrelazando los dedos', 'Place your other hand on top and interlock your fingers'),
        localize('Comprimí fuerte y rápido: 5-6 cm de profundidad', 'Push hard and fast: 5-6 cm deep'),
        localize('Ritmo: 100-120 compresiones por minuto', 'Rate: 100-120 compressions per minute'),
        localize('No pares hasta que llegue ayuda profesional', 'Do not stop until professional help arrives')
      ],
      videoPlaceholder: true
    },

    // Choking flow
    choking_who: {
      question: localize('¿Quién se está atragantando?', 'Who is choking?'),
      options: [
        { text: localize('Adulto o niño mayor', 'Adult or older child'), next: 'choking_adult_severity' },
        { text: localize('Bebé (menor de 1 año)', 'Baby (under 1 year old)'), next: 'choking_baby_severity' }
      ]
    },
    choking_adult_severity: {
      question: localize('¿Puede toser o hablar?', 'Can they cough or speak?'),
      options: [
        { text: localize('Sí, tose fuerte', 'Yes, they are coughing forcefully'), next: 'choking_mild' },
        { text: localize('No puede toser ni hablar', 'They cannot cough or speak'), next: 'choking_adult_severe' }
      ]
    },
    choking_mild: {
      result: true,
      title: localize('Obstrucción leve - Puede toser', 'Mild obstruction - Can cough'),
      steps: [
        localize('Animá a la persona a seguir tosiendo', 'Encourage the person to keep coughing'),
        localize('No le des golpes en la espalda si tose efectivamente', 'Do not give back blows if they are coughing effectively'),
        localize('Quedáte cerca y observá', 'Stay close and watch'),
        localize('Si deja de toser o empeora, actuá como obstrucción grave', 'If they stop coughing or get worse, treat it as a severe obstruction'),
        localize('Si expulsa el objeto, verificá que respira bien', 'If they expel the object, check that they are breathing well')
      ]
    },
    choking_adult_severe: {
      result: true,
      title: localize('Maniobra de Heimlich - Adulto', 'Heimlich maneuver - Adult'),
      priority: 'critical',
      steps: [
        localize('Llamá al 911 o pedí que alguien llame', 'Call 911 or ask someone to call'),
        localize('Paráte detrás de la persona', 'Stand behind the person'),
        localize('Rodeála con tus brazos a la altura de la cintura', 'Wrap your arms around their waist'),
        localize('Hacé un puño con una mano y colocálo arriba del ombligo', 'Make a fist with one hand and place it above their navel'),
        localize('Agarrá el puño con la otra mano', 'Grasp your fist with your other hand'),
        localize('Realizá compresiones rápidas hacia adentro y arriba', 'Give quick inward and upward thrusts'),
        localize('Repetí hasta que expulse el objeto o pierda el conocimiento', 'Repeat until they expel the object or lose consciousness'),
        localize('Si pierde el conocimiento, iniciá RCP', 'If they lose consciousness, start CPR')
      ],
      videoPlaceholder: true
    },
    choking_baby_severity: {
      question: localize('¿El bebé puede llorar o toser?', 'Can the baby cry or cough?'),
      options: [
        { text: localize('Sí, llora o tose', 'Yes, the baby is crying or coughing'), next: 'choking_baby_mild' },
        { text: localize('No puede llorar ni toser', 'The baby cannot cry or cough'), next: 'choking_baby_severe' }
      ]
    },
    choking_baby_mild: {
      result: true,
      title: localize('Bebé con obstrucción leve', 'Baby with a mild obstruction'),
      steps: [
        localize('Mantené la calma', 'Stay calm'),
        localize('Dejá que el bebé tosa', 'Let the baby cough'),
        localize('No le des golpes si está tosiendo', 'Do not give back blows if the baby is coughing'),
        localize('Vigilá de cerca', 'Watch closely'),
        localize('Si empeora, actuá como obstrucción grave', 'If the baby gets worse, treat it as a severe obstruction')
      ]
    },
    choking_baby_severe: {
      result: true,
      title: localize('Maniobra para bebé atragantado', 'Choking baby maneuver'),
      priority: 'critical',
      steps: [
        localize('Llamá al 911 o pedí que alguien llame', 'Call 911 or ask someone to call'),
        localize('Sentáte y colocá al bebé boca abajo sobre tu antebrazo', 'Sit down and place the baby face down on your forearm'),
        localize('Sostené la cabeza con tu mano (más baja que el cuerpo)', 'Support the head with your hand (lower than the body)'),
        localize('Da 5 golpes firmes entre los omóplatos con el talón de la mano', 'Give 5 firm blows between the shoulder blades with the heel of your hand'),
        localize('Dá vuelta al bebé boca arriba', 'Turn the baby face up'),
        localize('Da 5 compresiones en el centro del pecho con 2 dedos', 'Give 5 compressions in the center of the chest with 2 fingers'),
        localize('Alterná 5 golpes y 5 compresiones', 'Alternate 5 back blows and 5 compressions'),
        localize('Continuá hasta que expulse el objeto o pierda el conocimiento', 'Continue until the baby expels the object or loses consciousness')
      ],
      videoPlaceholder: true
    },

    // Burns flow
    burn_type: {
      question: localize('¿Qué tipo de quemadura es?', 'What kind of burn is it?'),
      options: [
        { text: localize('Quemadura térmica (fuego, agua caliente)', 'Thermal burn (fire, hot water)'), next: 'burn_thermal' },
        { text: localize('Quemadura química (productos)', 'Chemical burn (chemical products)'), next: 'burn_chemical' },
        { text: localize('Quemadura eléctrica', 'Electrical burn'), next: 'burn_electrical' }
      ]
    },
    burn_thermal: {
      result: true,
      title: localize('Quemadura térmica', 'Thermal burn'),
      steps: [
        localize('Alejá a la persona de la fuente de calor', 'Move the person away from the heat source'),
        localize('Enfriá la quemadura con agua corriente tibia/fría (no helada)', 'Cool the burn with lukewarm or cool running water (not ice cold)'),
        localize('Enfriá durante 10-20 minutos', 'Cool for 10-20 minutes'),
        localize('Retirá anillos, relojes o ropa suelta (no si está pegada)', 'Remove rings, watches or loose clothing (unless stuck to the skin)'),
        localize('Cubrí con gasa estéril o tela limpia', 'Cover with sterile gauze or a clean cloth'),
        localize('NO apliques hielo, manteca, pasta dental ni remedios caseros', 'Do NOT apply ice, butter, toothpaste or home remedies'),
        localize('Buscá atención médica si: es grande, en cara/manos/genitales, o hay ampollas', 'Seek medical attention if the burn is large, affects the face, hands or genitals, or blisters')
      ]
    },
    burn_chemical: {
      result: true,
      title: localize('Quemadura química', 'Chemical burn'),
      priority: 'critical',
      steps: [
        localize('Protegéte vos primero (guantes si es posible)', 'Protect yourself first (wear gloves if possible)'),
        localize('Retirá ropa contaminada con cuidado', 'Carefully remove contaminated clothing'),
        localize('Enjuagá con abundante agua corriente', 'Rinse with plenty of running water'),
        localize('Continuá el lavado por al menos 20 minutos', 'Continue rinsing for at least 20 minutes'),
        localize('NO neutralices con otras sustancias', 'Do NOT neutralize with other substances'),
        localize('Llamá al 911', 'Call 911'),
        localize('Identificá el producto si es posible para informar a emergencias', 'If possible, identify the product so you can tell emergency services')
      ]
    },
    burn_electrical: {
      result: true,
      title: localize('Quemadura eléctrica', 'Electrical burn'),
      priority: 'critical',
      steps: [
        localize('NO toques a la persona si aún está en contacto con la fuente', 'Do NOT touch the person while they are still in contact with the source'),
        localize('Cortá la electricidad si es posible', 'Turn off the power if possible'),
        localize('Llamá al 911 inmediatamente', 'Call 911 immediately'),
        localize('Si no respira, iniciá RCP', 'If they are not breathing, start CPR'),
        localize('Las quemaduras eléctricas pueden ser graves internamente', 'Electrical burns can cause serious internal injuries'),
        localize('Toda quemadura eléctrica requiere evaluación médica', 'All electrical burns require medical evaluation'),
        localize('Buscá puntos de entrada y salida de la corriente', 'Look for the entry and exit points of the current')
      ]
    },

    // Bleeding flow
    bleeding_severity: {
      question: localize('¿Cómo es el sangrado?', 'How severe is the bleeding?'),
      options: [
        { text: localize('Sangrado leve / Corte menor', 'Light bleeding / Minor cut'), next: 'bleeding_minor' },
        { text: localize('Sangrado abundante', 'Heavy bleeding'), next: 'bleeding_severe' }
      ]
    },
    bleeding_minor: {
      result: true,
      title: localize('Sangrado leve', 'Light bleeding'),
      steps: [
        localize('Lavá tus manos o usá guantes', 'Wash your hands or wear gloves'),
        localize('Limpiá la herida con agua y jabón', 'Clean the wound with soap and water'),
        localize('Aplicá presión con gasa limpia si sangra', 'Apply pressure with clean gauze if it is bleeding'),
        localize('Una vez limpia, aplicá antiséptico', 'Once clean, apply antiseptic'),
        localize('Cubrí con apósito o curita', 'Cover with a dressing or adhesive bandage'),
        localize('Mantené la herida limpia y seca', 'Keep the wound clean and dry'),
        localize('Vigilá signos de infección (enrojecimiento, pus, fiebre)', 'Watch for signs of infection (redness, pus, fever)')
      ]
    },
    bleeding_severe: {
      result: true,
      title: localize('Sangrado abundante', 'Heavy bleeding'),
      priority: 'critical',
      steps: [
        localize('Llamá al 911 inmediatamente', 'Call 911 immediately'),
        localize('Usá guantes o bolsa plástica para protegerte', 'Wear gloves or use a plastic bag to protect yourself'),
        localize('Aplicá presión directa y firme sobre la herida', 'Apply firm, direct pressure to the wound'),
        localize('Usá trapo, toalla o ropa limpia si no tenés gasa', 'Use a clean cloth, towel or clothing if you have no gauze'),
        localize('Mantené la presión constante - NO levantes para mirar', 'Maintain constant pressure - do NOT lift the covering to check'),
        localize('Si la sangre empapa, agregá más tela encima', 'If blood soaks through, add more cloth on top'),
        localize('Elevá la extremidad si es posible (sin soltar presión)', 'Raise the limb if possible (without releasing pressure)'),
        localize('Acostate a la persona para prevenir shock', 'Lay the person down to prevent shock')
      ]
    },

    // Seizure flow
    seizure_active: {
      question: localize('¿La convulsión está ocurriendo ahora?', 'Is the seizure happening now?'),
      options: [
        { text: localize('Sí, está convulsionando', 'Yes, they are having a seizure'), next: 'seizure_during' },
        { text: localize('Ya terminó', 'It has ended'), next: 'seizure_after' }
      ]
    },
    seizure_during: {
      result: true,
      title: localize('Durante la convulsión', 'During the seizure'),
      steps: [
        localize('Mantené la calma', 'Stay calm'),
        localize('NO intentes sujetar a la persona', 'Do NOT try to restrain the person'),
        localize('NO pongas nada en su boca', 'Do NOT put anything in their mouth'),
        localize('Despejá el área de objetos peligrosos', 'Clear dangerous objects from the area'),
        localize('Colocá algo suave bajo su cabeza si es posible', 'Place something soft under their head if possible'),
        localize('Aflojá ropa ajustada en el cuello', 'Loosen tight clothing around the neck'),
        localize('Controlá el tiempo de la convulsión', 'Time the seizure'),
        localize('Llamá al 911 si dura más de 5 minutos', 'Call 911 if it lasts more than 5 minutes')
      ]
    },
    seizure_after: {
      result: true,
      title: localize('Después de la convulsión', 'After the seizure'),
      steps: [
        localize('Colocá a la persona de costado (posición lateral)', 'Place the person on their side'),
        localize('Verificá que respira normalmente', 'Check that they are breathing normally'),
        localize('Hablale con calma cuando despierte', 'Speak calmly to them when they wake up'),
        localize('Quedáte con ella hasta que esté completamente orientada', 'Stay with them until they are fully oriented'),
        localize('No le des nada de comer o beber hasta que esté alerta', 'Do not give them anything to eat or drink until they are alert'),
        localize('Buscá atención médica si es su primera convulsión', 'Seek medical attention if this is their first seizure'),
        localize('Buscá atención si tuvo lesiones o si no se recupera', 'Seek medical attention if they were injured or do not recover')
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
      html += `<div class="result-priority">${localize('SITUACIÓN CRÍTICA - Llamá al 911', 'CRITICAL SITUATION - Call 911')}</div>`;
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
          <p>${localize('Video instructivo próximamente', 'Instructional video coming soon')}</p>
        </div>
      `;
    }

    // Emergency numbers reminder
    html += `
      <div class="emergency-numbers-reminder">
        <strong>${localize('Número de emergencia:', 'Emergency number:')}</strong>
        <div class="numbers-grid">
          <a href="tel:911" class="number-link">${localize('911 - Emergencias', '911 - Emergencies')}</a>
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
