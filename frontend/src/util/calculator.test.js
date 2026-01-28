const { add } = require('./calculator'); // or import { add } from './calculator' for ES modules

// Test suite for add function
describe('add', () => {
    test('should add two positive numbers correctly', () => {
        expect(add(2, 3)).toBe(5);
    });

    test('should add negative numbers correctly', () => {
        expect(add(-5, -3)).toBe(-8);
    });

    test('should add positive and negative numbers correctly', () => {
        expect(add(10, -4)).toBe(6);
    });

    test('should handle zero addition', () => {
        expect(add(0, 5)).toBe(5);
        expect(add(5, 0)).toBe(5);
    });

    test('should handle decimal numbers', () => {
        expect(add(1.5, 2.3)).toBeCloseTo(3.8);
    });
});

// Test suite for subtract function
describe('subtract', () => {
    test('should subtract two positive numbers correctly', () => {
        expect(subtract(5, 3)).toBe(2);
    });

    test('should subtract negative numbers correctly', () => {
        expect(subtract(-5, -3)).toBe(-2);
    });

    test('should handle subtracting negative from positive', () => {
        expect(subtract(10, -4)).toBe(14);
    });

    test('should handle zero subtraction', () => {
        expect(subtract(5, 0)).toBe(5);
        expect(subtract(0, 5)).toBe(-5);
    });

    test('should handle decimal numbers', () => {
        expect(subtract(5.5, 2.3)).toBeCloseTo(3.2);
    });
});

// Test suite for multiply function
describe('multiply', () => {
    test('should multiply two positive numbers correctly', () => {
        expect(multiply(4, 5)).toBe(20);
    });

    test('should multiply negative numbers correctly', () => {
        expect(multiply(-3, -4)).toBe(12);
    });

    test('should multiply positive and negative numbers correctly', () => {
        expect(multiply(5, -3)).toBe(-15);
    });

    test('should handle multiplication by zero', () => {
        expect(multiply(5, 0)).toBe(0);
        expect(multiply(0, 5)).toBe(0);
    });

    test('should handle decimal numbers', () => {
        expect(multiply(2.5, 4)).toBe(10);
    });
});

// Test suite for divide function
describe('divide', () => {
    test('should divide two positive numbers correctly', () => {
        expect(divide(10, 2)).toBe(5);
    });

    test('should divide negative numbers correctly', () => {
        expect(divide(-10, -2)).toBe(5);
    });

    test('should divide positive and negative numbers correctly', () => {
        expect(divide(10, -2)).toBe(-5);
    });

    test('should handle decimal division', () => {
        expect(divide(7, 2)).toBe(3.5);
    });

    test('should throw error when dividing by zero', () => {
        expect(() => divide(5, 0)).toThrow("Division by zero is not allowed.");
    });

    test('should handle zero dividend', () => {
        expect(divide(0, 5)).toBe(0);
    });
});