import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXAMS_CATALOG,
  HOME_UNIT_CARDS,
  INSURANCES,
  buildHomeCollectionWhatsAppUrl,
  filterExams,
  filterInsurances,
  filterManualExams,
  parseRouteFromPath,
  validateContactForm,
  validateHomeCollection,
} from './saoLucasData';
import { EXAMS_MANUAL, EXAM_LETTERS } from './examsManual';

test('parseRouteFromPath resolves clean and .html paths accurately', () => {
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

test('filterExams filters by query and category accurately', () => {
  const byQuery = filterExams(EXAMS_CATALOG, 'hemograma');
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].id, 'hemograma');

  const byCategory = filterExams(EXAMS_CATALOG, '', 'Hormonal');
  assert.equal(byCategory.length, 1);
  assert.equal(byCategory[0].id, 'tsh');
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
});

test('buildHomeCollectionWhatsAppUrl encodes patient details for WhatsApp', () => {
  const url = buildHomeCollectionWhatsAppUrl({
    name: 'Maria Silva',
    phone: '(21) 98921-0646',
    address: 'Várzea, Teresópolis',
  });
  assert.ok(url.startsWith('https://api.whatsapp.com/send?phone=5521989210646'));
  assert.ok(url.includes('Maria%20Silva'));
});

test('HOME_UNIT_CARDS exposes only Matriz and Shopping Várzea', () => {
  assert.deepEqual(
    HOME_UNIT_CARDS.map((u) => u.id),
    ['matriz', 'shopping-varzea'],
  );
});

test('EXAMS_MANUAL contains 370 exams across letters and filterManualExams filters accurately', () => {
  assert.equal(EXAMS_MANUAL.length, 370);
  assert.ok(EXAM_LETTERS.includes('A') && EXAM_LETTERS.includes('V'));

  const onlyA = filterManualExams(EXAMS_MANUAL, '', 'A');
  assert.ok(onlyA.length > 50);
  assert.ok(onlyA.every((e) => e.letter === 'A'));

  const all = filterManualExams(EXAMS_MANUAL, '', 'Todas');
  assert.equal(all.length, 370);

  const vitE = filterManualExams(EXAMS_MANUAL, 'tocoferol', 'A');
  assert.ok(vitE.some((e) => e.name.includes('VITAMINA E')));
});

test('validateContactForm validates required fields', () => {
  assert.ok(validateContactForm({ name: 'A', contact: '21989210646', message: 'Olá' }) !== null);
  assert.equal(
    validateContactForm({
      name: 'João',
      contact: '(21) 98921-0646',
      message: 'Gostaria de agendar exame de rotina.',
    }),
    null,
  );
});
