const { Prato } = require('../src/models');

test('descricao retorna string formatada', () => {
  const p = new Prato('Lasanha', 10.5, ['massa', 'molho']);
  expect(p.descricao()).toBe('Lasanha — ingredientes: massa, molho');
});
