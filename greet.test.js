import { greet } from "./greet.js";

test("Returns 'Hello Jane!' if called greet('Jane')", () => {
  const result = greet("Jane");
  expect(result).toBe("Hello Jane!");
});

test("Returns 'Hello Stranger!' if called greet()", () => {
  const result = greet();
  expect(result).toBe("Hello Stranger!");
});

test("Returns 'Hello Coach!' if called greet('Roland'", () => {
  const result = greet("Roland");
  expect(result).toBe("Hello Coach!");
});
