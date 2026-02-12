
import { PaymentProvider } from './types';
import { CodProvider } from './cod-provider';
import { MyFatoorahProvider } from './myfatoorah-provider';
import { TabbyProvider } from './tabby-provider';

export class PaymentFactory {
    static getProvider(method: string): PaymentProvider {
        switch (method) {
            case 'COD':
                return new CodProvider();
            case 'MYFATOORAH':
                return new MyFatoorahProvider();
            case 'TABBY':
                return new TabbyProvider();
            default:
                throw new Error(`Unsupported payment method: ${method}`);
        }
    }
}
