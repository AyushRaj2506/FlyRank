import assert from "node:assert/strict";
import { validateUserSettings } from "./UserSettings";

function testValidInput(): void {
  const result = validateUserSettings({
    name: "Jane Doe",
    email: "Jane.Example@MAIL.COM",
    password: "Secure1!",
  });

  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.name, "Jane Doe");
    assert.equal(result.data.email, "jane.example@mail.com");
    assert.equal(result.data.password, "Secure1!");
  }
}

function testInvalidEmail(): void {
  const result = validateUserSettings({
    name: "Jane Doe",
    email: "not-an-email",
    password: "Secure1!",
  });

  assert.equal(result.success, false);
  if (!result.success) {
    assert.ok(result.errors.includes("Email must be a valid email address."));
  }
}

function testPasswordTooShort(): void {
  const result = validateUserSettings({
    name: "Jane Doe",
    email: "jane@example.com",
    password: "Sh0rt!",
  });

  assert.equal(result.success, false);
  if (!result.success) {
    assert.ok(
      result.errors.includes("Password must be at least 8 characters long.")
    );
  }
}

function testMissingName(): void {
  const result = validateUserSettings({
    name: "",
    email: "jane@example.com",
    password: "Secure1!",
  });

  assert.equal(result.success, false);
  if (!result.success) {
    assert.ok(result.errors.includes("Name is required."));
  }
}

function testNameWithSpecialCharacters(): void {
  const result = validateUserSettings({
    name: "Jane@Doe",
    email: "jane@example.com",
    password: "Secure1!",
  });

  assert.equal(result.success, false);
  if (!result.success) {
    assert.ok(result.errors.includes("Name must not contain special characters."));
  }
}

function testPasswordMissingNumber(): void {
  const result = validateUserSettings({
    name: "Jane Doe",
    email: "jane@example.com",
    password: "Secure!!!",
  });

  assert.equal(result.success, false);
  if (!result.success) {
    assert.ok(result.errors.includes("Password must contain at least one number."));
  }
}

function testPasswordMissingSpecialCharacter(): void {
  const result = validateUserSettings({
    name: "Jane Doe",
    email: "jane@example.com",
    password: "Secure123",
  });

  assert.equal(result.success, false);
  if (!result.success) {
    assert.ok(
      result.errors.includes("Password must contain at least one special character.")
    );
  }
}

function testCollectsMultipleErrors(): void {
  const result = validateUserSettings({
    name: "J",
    email: "bad-email",
    password: "short",
  });

  assert.equal(result.success, false);
  if (!result.success) {
    assert.ok(result.errors.length >= 3);
  }
}

const tests: Array<{ name: string; fn: () => void }> = [
  { name: "valid input", fn: testValidInput },
  { name: "invalid email", fn: testInvalidEmail },
  { name: "password too short", fn: testPasswordTooShort },
  { name: "missing name", fn: testMissingName },
  { name: "name with special characters", fn: testNameWithSpecialCharacters },
  { name: "password missing number", fn: testPasswordMissingNumber },
  {
    name: "password missing special character",
    fn: testPasswordMissingSpecialCharacter,
  },
  { name: "collects multiple errors", fn: testCollectsMultipleErrors },
];

for (const test of tests) {
  try {
    test.fn();
    console.log(`PASS: ${test.name}`);
  } catch (error) {
    console.error(`FAIL: ${test.name}`);
    throw error;
  }
}

console.log(`\nAll ${tests.length} tests passed.`);
