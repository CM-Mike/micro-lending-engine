export interface Transaction {
    amount: string; 
    timestamp: Date;
    status: 'SUCCESSFUL' | 'FAILED' | 'REVERSED';
}

export interface CreditScoreResult {
    rolling60DayVolume: number;
    averageDailyVelocity: number;
    transactionFrequency: number;
    preQualifiedLimit: number;
    interestRate: number;
    eligible: boolean;
}

export class CreditEngine {
    public static evaluateMerchantRisk(transactions: Transaction[]): CreditScoreResult {
        const successfulTx = transactions.filter(tx => tx.status === 'SUCCESSFUL');
        
        const totalVolumeCents = successfulTx.reduce((sum, tx) => {
            const cents = Math.round(parseFloat(tx.amount) * 100);
            return sum + cents;
        }, 0);

        const rolling60DayVolume = totalVolumeCents / 100;
        const transactionFrequency = successfulTx.length;
        const averageDailyVelocity = Math.round((rolling60DayVolume / 60) * 100) / 100;

        // Base risk threshold: Minimum 3 transactions and 15,000 Volume for mock testing stability
        const isEligible = transactionFrequency >= 3 && rolling60DayVolume >= 15000;

        if (!isEligible) {
            return {
                rolling60DayVolume,
                averageDailyVelocity,
                transactionFrequency,
                preQualifiedLimit: 0,
                interestRate: 0,
                eligible: false
            };
        }

        // Advance 10% of total volume volume
        let preQualifiedLimit = Math.round((rolling60DayVolume * 0.10) * 100) / 100;
        
        let interestRate = 12.0; 
        if (transactionFrequency > 10) interestRate = 8.5;

        return {
            rolling60DayVolume,
            averageDailyVelocity,
            transactionFrequency,
            preQualifiedLimit,
            interestRate,
            eligible: true
        };
    }
}