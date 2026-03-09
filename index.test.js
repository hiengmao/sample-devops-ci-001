const { addNumbers } = require('./index');

it("should correctly add two numbers", () => {
  const result = addNumbers(2, 3);
  if (result !== 5) {
    throw new Error("Expected 2 + 3 to equal 5");
  }
});
