import { Request, Response } from 'express';
import { CreditEngine } from '../services/creditEngine';

export const getCreditScore = async (req: Request, res: Response): Promise<void> => {
    try {
        const { merchantId } = req.params;

        if (!merchantId) {
            res.status(400).json({ error: 'Missing merchantId parameter' });
            return;
        }

        // Mocking an active transactional history stream for validation
        // In the next step, this will read from your PostgreSQL connection pool
        const mockTransactions = [
            { amount: "5000.00", timestamp: new Date(), status: "SUCCESSFUL" as const },
            { amount: "2500.50", timestamp: new Date(), status: "SUCCESSFUL" as const },
            { amount: "12000.00", timestamp: new Date(), status: "SUCCESSFUL" as const },
            { amount: "3500.00", timestamp: new Date(), status: "FAILED" as const }
        ];

        const evaluation = CreditEngine.evaluateMerchantRisk(mockTransactions);

        res.status(200).json({
            merchantId,
            calculatedAt: new Date().toISOString(),
            data: evaluation
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal system underwriting failure' });
    }
};