const { addNumbers } = require('./index');

it("should correctly add two numbers", () => {
  const result = addNumbers(2, 3);
  expect(result).toBe(5);
});
