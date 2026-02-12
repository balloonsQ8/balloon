import { describe, it, expect } from 'vitest';
import { PaymentFactory } from '../lib/payment/payment-factory';
import { CodProvider } from '../lib/payment/cod-provider';
import { MyFatoorahProvider } from '../lib/payment/myfatoorah-provider';
import { TabbyProvider } from '../lib/payment/tabby-provider';

describe('PaymentFactory', () => {
    it('should return CodProvider for COD', () => {
        const provider = PaymentFactory.getProvider('COD');
        expect(provider).toBeInstanceOf(CodProvider);
        expect(provider.name).toBe('COD');
    });

    it('should return MyFatoorahProvider for MYFATOORAH', () => {
        const provider = PaymentFactory.getProvider('MYFATOORAH');
        expect(provider).toBeInstanceOf(MyFatoorahProvider);
        expect(provider.name).toBe('MyFatoorah');
    });

    it('should return TabbyProvider for TABBY', () => {
        const provider = PaymentFactory.getProvider('TABBY');
        expect(provider).toBeInstanceOf(TabbyProvider);
        expect(provider.name).toBe('Tabby');
    });

    it('should throw error for unsupported provider', () => {
        expect(() => PaymentFactory.getProvider('UNKNOWN')).toThrowError('Unsupported payment method: UNKNOWN');
    });
});
