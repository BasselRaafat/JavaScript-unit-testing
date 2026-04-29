const { isValidPassword } = require("./validator");

describe("Password Validation", () => {
	test("Valid password should be valid", () => {
		const isValid = isValidPassword("12345678B");
		expect(isValid).toEqual({ valid: true, reason: "" });
	});
	test("Passwrod to short", () => {
		const isValid = isValidPassword("123456B");
		expect(isValid).toEqual({
			valid: false,
			reason: "Too short (min 8 characters)",
		});
	});
	test("No Upper case charcter", () => {
		const isValid = isValidPassword("12345678b");
		expect(isValid).toEqual({
			valid: false,
			reason: "Must contain an uppercase letter",
		});
	});
	test("No number passed", () => {
		const isValid = isValidPassword("BasselRaafat");
		expect(isValid).toEqual({
			valid: false,
			reason: "Must contain a number",
		});
	});
	test("wrong data type", () => {
		const isValid = isValidPassword(12345678);
		expect(isValid).toEqual({
			valid: false,
			reason: "Password must be a string",
		});
	});
	test("Exatly 8 Chars", () => {
		const isValid = isValidPassword("1234567B");
		expect(isValid).toEqual({ valid: true, reason: "" });
	});
});
