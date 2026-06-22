import { CreditEngine, Transaction } from '../src/services/creditEngine';

describe('Fintech Credit Scoring & Precision Unit Tests', () => {
    
    test('QA Check: Should calculate fractional transaction amounts with exact precision', () => {
        // Construct 3 fractional entries exactly equaling 19,500.50 KES
        const precisionMockTransactions: Transaction[] = [
            { amount: "5000.25", timestamp: new Date(), status: "SUCCESSFUL" },
            { amount: "10000.15", timestamp: new Date(), status: "SUCCESSFUL" },
            { amount: "4500.10", timestamp: new Date(), status: "SUCCESSFUL" }
        ];

        const result = CreditEngine.evaluateMerchantRisk(precisionMockTransactions);
        
        // Assertions checking absolute precision bounds
        expect(result.rolling60DayVolume).toBe(19500.50);
        expect(result.eligible).toBe(true);
        expect(result.preQualifiedLimit).toBe(1950.05); // Exact 10% cash advance mapping
    });

    test('Business Rule Check: Should mark merchant ineligible if volume is below threshold', () => {
        const failingTransactions: Transaction[] = [
            { amount: "1000.00", timestamp: new Date(), status: "SUCCESSFUL" },
            { amount: "2000.00", timestamp: new Date(), status: "SUCCESSFUL" }
        ];

        const result = CreditEngine.evaluateMerchantRisk(failingTransactions);
        
        expect(result.eligible).toBe(false);
        expect(result.preQualifiedLimit).toBe(0);
    });
});