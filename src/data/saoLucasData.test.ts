import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXAM_CATEGORY_FILTERS,
  FAQ_ITEMS,
  HOME_UNIT_CARDS,
  INSURANCES,
  NAV_ITEMS,
  OFFICIAL_UNITS,
  POPULAR_EXAM_QUERIES,
  ROUTE_TITLES,
  buildContactMessageText,
  buildContactWhatsAppUrl,
  buildExamPrepClipboardText,
  buildExamWhatsAppUrl,
  buildHomeCollectionMessageText,
  buildHomeCollectionWhatsAppUrl,
  examMatchesCategoryFilter,
  extractExamPrepSummary,
  filterInsurances,
  filterManualExams,
  formatBrazilPhoneInput,
  normalizeSearchText,
  parseRouteFromPath,
  validateContactForm,
  validateContactFormFields,
  validateHomeCollection,
  validateHomeCollectionFields,
} from './saoLucasData';
import { EXAMS_MANUAL, EXAM_LETTERS } from './examsManual';

test('parseRouteFromPath resolves clean and .html paths accurately', () => {
  assert.equal(NAV_ITEMS.length, 6);
  assert.ok(!NAV_ITEMS.some((item) => item.id === 'dicas' || item.label.toLowerCase() === 'dicas'));
  assert.equal(parseRouteFromPath('/'), 'home');
  assert.equal(parseRouteFromPath('/sobre'), 'sobre');
  assert.equal(parseRouteFromPath('/sobre.html'), 'sobre');
  assert.equal(parseRouteFromPath('/unidades/'), 'unidades');
  assert.equal(parseRouteFromPath('/exames'), 'exames');
  assert.equal(parseRouteFromPath('/coleta-domiciliar'), 'coleta-domiciliar');
  assert.equal(parseRouteFromPath('/convenios'), 'convenios');
  assert.equal(parseRouteFromPath('/resultados'), 'resultados');
  assert.equal(parseRouteFromPath('/desconhecida'), 'home');
});

test('filterInsurances finds partners regardless of case', () => {
  assert.equal(INSURANCES.length, 15);
  const bradesco = filterInsurances(INSURANCES, 'bradesco');
  assert.equal(bradesco.length, 1);
  assert.equal(bradesco[0].id, 'bradesco');

  const saf = filterInsurances(INSURANCES, 'saf');
  assert.equal(saf.length, 1);
  assert.equal(saf[0].id, 'saf');

  const intermedica = filterInsurances(INSURANCES, 'interm');
  assert.equal(intermedica.length, 1);
  assert.equal(intermedica[0].id, 'intermedica');
});

test('validateHomeCollection validates name, phone digits, email, and address', () => {
  assert.ok(
    validateHomeCollection({
      name: 'Ab',
      phone: '21989210646',
      address: 'Av. Lúcio Meira, Várzea',
    }) !== null,
  );
  assert.ok(
    validateHomeCollection({
      name: 'Maria Silva',
      phone: '1234',
      address: 'Av. Lúcio Meira, Várzea',
    }) !== null,
  );
  assert.ok(
    validateHomeCollection({
      name: 'Maria Silva',
      phone: '(21) 98921-0646',
      email: 'email-invalido',
      address: 'Av. Lúcio Meira, Várzea',
    }) !== null,
  );
  assert.equal(
    validateHomeCollection({
      name: 'Maria Silva',
      phone: '(21) 98921-0646',
      email: 'maria@exemplo.com',
      address: 'Rua Manoel José Lebrão, 100, Várzea, Teresópolis',
      notes: 'Hemograma e glicemia',
    }),
    null,
  );
  const fieldErrors = validateHomeCollectionFields({
    name: 'A',
    phone: '12',
    email: 'sem-arroba',
    address: 'ab',
  });
  assert.ok(fieldErrors.name && fieldErrors.phone && fieldErrors.email && fieldErrors.address);
});

test('buildHomeCollectionWhatsAppUrl encodes patient details for WhatsApp', () => {
  const payload = {
    name: 'Maria Silva',
    phone: '(21) 98921-0646',
    address: 'Várzea, Teresópolis',
  };
  const url = buildHomeCollectionWhatsAppUrl(payload);
  assert.ok(url.startsWith('https://api.whatsapp.com/send?phone=5521989210646'));
  assert.ok(url.includes('Maria%20Silva'));
  assert.ok(buildHomeCollectionMessageText(payload).includes('Maria Silva'));
});

test('HOME_UNIT_CARDS and OFFICIAL_UNITS expose Teresopolis addresses and Google Maps links', () => {
  assert.deepEqual(
    HOME_UNIT_CARDS.map((u) => u.id),
    ['matriz', 'shopping-varzea'],
  );
  for (const unit of OFFICIAL_UNITS) {
    assert.ok(unit.address.includes('Teresópolis'));
    assert.ok(unit.mapsUrl.startsWith('https://www.google.com/maps/search/'));
  }
  assert.ok(OFFICIAL_UNITS[0].address.includes('Tenente Luiz Meireles'));
  assert.ok(OFFICIAL_UNITS[1].address.includes('Lúcio Meira'));
});

test('EXAMS_MANUAL contains 361 clean exams without scraper fragment titles', () => {
  assert.equal(EXAMS_MANUAL.length, 361);
  assert.ok(EXAM_LETTERS.includes('A') && EXAM_LETTERS.includes('V'));
  assert.ok(
    EXAMS_MANUAL.every(
      (exam) =>
        !/^(?:Temperatura|Volume|Positivo\s*:|Negativo\s*:)/i.test(exam.name.trim()) &&
        Boolean(exam.material?.trim()) &&
        Boolean(exam.resultado?.trim()),
    ),
  );

  const onlyA = filterManualExams(EXAMS_MANUAL, '', 'A');
  assert.ok(onlyA.length > 50);
  assert.ok(onlyA.every((e) => e.letter === 'A'));

  const all = filterManualExams(EXAMS_MANUAL, '', 'Todas');
  assert.equal(all.length, 361);

  const vitE = filterManualExams(EXAMS_MANUAL, 'tocoferol', 'A');
  assert.ok(vitE.some((e) => e.name.includes('VITAMINA E')));
});

test('EXAM_CATEGORY_FILTERS and examMatchesCategoryFilter classify fasting and sample types accurately', () => {
  assert.equal(EXAM_CATEGORY_FILTERS.length, 5);
  const noFasting = filterManualExams(EXAMS_MANUAL, '', 'Todas', 'no-fasting');
  const fasting = filterManualExams(EXAMS_MANUAL, '', 'Todas', 'fasting');
  const blood = filterManualExams(EXAMS_MANUAL, '', 'Todas', 'blood');
  const urine = filterManualExams(EXAMS_MANUAL, '', 'Todas', 'urine');

  assert.ok(noFasting.length > 80);
  assert.ok(fasting.length > 100);
  assert.ok(blood.length > 250);
  assert.ok(urine.length > 40);
  assert.ok(noFasting.every((e) => examMatchesCategoryFilter(e, 'no-fasting')));
  assert.ok(fasting.every((e) => !examMatchesCategoryFilter(e, 'no-fasting')));
  assert.ok(urine.every((e) => (e.material ?? '').toLowerCase().includes('urina')));
});

test('FAQ_ITEMS contains complete questions and answers and buildExamPrepClipboardText formats cleanly', () => {
  assert.equal(FAQ_ITEMS.length, 6);
  for (const item of FAQ_ITEMS) {
    assert.ok(item.question.trim().length > 10);
    assert.ok(item.answer.trim().length > 20);
  }
  const prepText = buildExamPrepClipboardText({
    name: 'Tireoglobulina',
    material: 'soro',
    resultado: '5 dias',
    coleta: 'Jejum de 8 horas obrigatório.',
  });
  assert.ok(prepText.includes('Exame: Tireoglobulina'));
  assert.ok(prepText.includes('Jejum de 8 horas obrigatório.'));
  assert.ok(prepText.includes('(21) 98921-0646'));
});

test('validateContactForm validates required fields and builds WhatsApp URL', () => {
  assert.ok(validateContactForm({ name: 'A', contact: '21989210646', message: 'Olá' }) !== null);
  const fieldErrors = validateContactFormFields({ name: '', contact: '12', message: 'oi' });
  assert.ok(fieldErrors.name && fieldErrors.contact && fieldErrors.message);
  assert.equal(
    validateContactForm({
      name: 'João',
      contact: '(21) 98921-0646',
      message: 'Gostaria de agendar exame de rotina.',
    }),
    null,
  );
  const payload = {
    name: 'João Pedro',
    contact: '(21) 98921-0646',
    message: 'Preciso agendar hemograma',
  };
  const url = buildContactWhatsAppUrl(payload);
  assert.ok(url.startsWith('https://api.whatsapp.com/send?phone=5521989210646'));
  assert.ok(url.includes('Jo%C3%A3o%20Pedro'));
  assert.ok(url.includes('Preciso%20agendar%20hemograma'));
  assert.ok(buildContactMessageText(payload).includes('João Pedro'));
});

test('normalizeSearchText ignores accents and ROUTE_TITLES covers all routes', () => {
  assert.equal(normalizeSearchText('  Ácido Úrico  '), 'acido urico');
  const acidoResults = filterManualExams(EXAMS_MANUAL, 'acido urico', 'A');
  assert.ok(acidoResults.length > 0);
  const sulAmerica = filterInsurances(INSURANCES, 'sulamerica');
  assert.equal(sulAmerica.length, 1);
  assert.ok(POPULAR_EXAM_QUERIES.length >= 5);
  assert.ok(ROUTE_TITLES.exames.includes('Exames'));
  assert.ok(ROUTE_TITLES.home.includes('Laboratório São Lucas'));
});

test('extractExamPrepSummary, buildExamWhatsAppUrl, and formatBrazilPhoneInput work cleanly', () => {
  assert.equal(extractExamPrepSummary('Jejum obrigatório de 8 horas.'), 'Jejum obrigatório de 8 horas');
  assert.equal(extractExamPrepSummary('Jejum não necessário.'), 'Jejum não necessário');
  assert.equal(
    extractExamPrepSummary('Coletar urina de final de jornada de trabalho.'),
    'Ver orientações de preparo',
  );
  assert.equal(extractExamPrepSummary(undefined), null);

  const examUrl = buildExamWhatsAppUrl('Hemograma Completo');
  assert.ok(examUrl.includes('Hemograma%20Completo'));

  assert.equal(formatBrazilPhoneInput('21989210646'), '(21) 98921-0646');
  assert.equal(formatBrazilPhoneInput('2127425684'), '(21) 2742-5684');
  assert.equal(formatBrazilPhoneInput('21'), '21');
});
