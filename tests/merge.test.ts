import { merge } from '../src/merge';

describe('merge function', () => {
    
    test('should merge three sorted arrays', () => {
        const c1 = [1, 2, 3];   
        const c2 = [9, 8, 7];   
        const c3 = [4, 5, 6];
        expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    test('should handle empty arrays', () => {
        const c1: number[] = [];
        const c2: number[] = [];
        const c3: number[] = [];
        expect(merge(c1, c2, c3)).toEqual([]);
    });

    test('should handle some empty arrays', () => {
        const c1 = [1, 10];
        const c2: number[] = [];
        const c3 = [2, 5];
        // c2 is empty, merge c1 and c3
        expect(merge(c1, c2, c3)).toEqual([1, 2, 5, 10]);
    });

    test('should handle negative numbers', () => {
        const c1 = [-10, -5, 0];
        const c2 = [5, 2, -2];
        const c3 = [1, 3];
        expect(merge(c1, c2, c3)).toEqual([-10, -5, -2, 0, 1, 2, 3, 5]);
    });

    test('should handle arrays with duplicate values', () => {
        const c1 = [1, 2, 2];
        const c2 = [3, 2, 1];
        const c3 = [1, 5];
        expect(merge(c1, c2, c3)).toEqual([1, 1, 1, 2, 2, 2, 3, 5]);
    });
});