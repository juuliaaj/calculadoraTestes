const { somar, subtrair, multiplicar, dividir, porcentagem } = require('./calculadora');

//testes números positivos e zero

test('deve somar dois números corretamente', () => {
  expect(somar(5, 3)).toBe(8);
});

test('deve subtrair dois números corretamente', () => {
  expect(subtrair(10, 4)).toBe(6);
});

test('deve multiplicar dois números corretamente', () => {
  expect(multiplicar(4, 3)).toBe(12);
});

test('deve dividir dois números corretamente', () => {
  expect(dividir(9, 3)).toBe(3);
});

test('deve lançar erro ao dividir por zero', () => {
  expect(() => dividir(10, 0)).toThrow('Divisor não pode ser zero');
});

//testes números negativos

test('deve somar número negativo corretamente', () => {
  expect(somar(-2, -8)).toBe(-10);
});

test('deve subtrair com número negativo corretamente', () => {
  expect(subtrair(-12, 4)).toBe(-16);
});

test('deve multiplicar com número negativo corretamente', () => {
  expect(multiplicar(-7, 5)).toBe(-35);
});

test('deve dividir com número negativo corretamente', () => {
  expect(dividir(-9, 3)).toBe(-3);
});

//testes null e undefined

test('deve lançar erro ao passar null ou undefined na soma', () => {
  expect(() => somar(null, 8)).toThrow();
  expect(() => somar(10, undefined)).toThrow();
});

test('deve lançar erro ao passar null ou undefined na subtração', () => {
  expect(() => subtrair(null, 8)).toThrow();
  expect(() => subtrair(10, undefined)).toThrow();
});

test('deve lançar erro ao passar null ou undefined na multiplicação', () => {
  expect(() => multiplicar(null, 8)).toThrow();
  expect(() => multiplicar(10, undefined)).toThrow();
});

test('deve lançar erro ao passar null ou undefined na divisão', () => {
  expect(() => dividir(null, 8)).toThrow();
  expect(() => dividir(10, undefined)).toThrow();
});

// testes para porcentagem

test('deve calcular corretamente a porcentagem de um número', () => {
  expect(porcentagem(50, 10)).toBe(5); 
});

test('deve retornar 0 se um dos valores for 0', () => {
  expect(porcentagem(0, 50)).toBe(0);
  expect(porcentagem(50, 0)).toBe(0);
});

test('deve calcular porcentagem com número negativo', () => {
  expect(porcentagem(-200, 10)).toBe(-20);
});


