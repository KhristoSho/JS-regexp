import { Validator } from "./validator";


test.each([
  ["User123", true],
  ["cool-name", true],
  ["a-b_c", true],
  ["player_01", true],
  ["Test_Name-99", true],
  ["user@name", false],
  ["Иван", false],
  ["user name", false],
  ["test!", false],
  ["nick.name", false]
])('test validateUsername', (nickName, expected) => {
  const validator = new Validator();
  expect(validator.validateUsername(nickName)).toBe(expected);
});

test.each([
  ["8 (927) 000-00-00", "+89270000000"],
  ["+7 960 000 00 00", "+79600000000"],
  ["+86 000 000 0000", "+860000000000"],
  ["89129009090", "+89129009090"],
  ["+74955555555", "+74955555555"],
])('test validateTelNumber', (numBefore, expected) => {
  const validator = new Validator();
  expect(validator.validateTelnumber(numBefore)).toEqual(expected);
});

test('test for invalid', () => {
  const validator = new Validator();
  expect(() => {
    validator.validateTelnumber('+7495--2--')
  }).toThrow("Invalid number");
});
