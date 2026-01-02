type PaymentResult = {
    success: boolean;
    message: string;
    transactionId?: string;
};

interface PaymentMethod {
    validate(data: any): void;
    process(amount: number, data: any): PaymentResult;
    refund(transactionId: string, amount: number): PaymentResult;
}

class PaymentError extends Error {}

class TransactionLogger {
    log(message: string): void {
        console.log(`[LOG] ${new Date().toISOString()} - ${message}`);
    }
}

abstract class AbstractPaymentMethod implements PaymentMethod {
    constructor(protected logger: TransactionLogger) {}

    abstract validate(data: any): void;
    abstract process(amount: number, data: any): PaymentResult;
    abstract refund(transactionId: string, amount: number): PaymentResult;

    protected authorize(): void {
        if (Math.random() < 0.1) throw new PaymentError("Autoryzacja nieudana");
    }
}

class CreditCardPayment extends AbstractPaymentMethod {
    validate(data: any): void {
        if (!data.cardNumber || !data.cvv) throw new PaymentError("Nieprawidłowe dane karty");
    }

    process(amount: number, data: any): PaymentResult {
        this.validate(data);
        this.authorize();
        this.logger.log(`Karta: ${amount}`);
        return { success: true, message: "Zapłacono kartą", transactionId: crypto.randomUUID() };
    }

    refund(transactionId: string, amount: number): PaymentResult {
        this.logger.log(`Zwrot karta: ${transactionId}`);
        return { success: true, message: "Zwrot wykonany" };
    }
}

class PayPalPayment extends AbstractPaymentMethod {
    validate(data: any): void {
        if (!data.email) throw new PaymentError("Brak email PayPal");
    }

    process(amount: number, data: any): PaymentResult {
        this.validate(data);
        this.logger.log(`PayPal: ${amount}`);
        return { success: true, message: "Zapłacono PayPal", transactionId: crypto.randomUUID() };
    }

    refund(transactionId: string, amount: number): PaymentResult {
        this.logger.log(`Zwrot PayPal: ${transactionId}`);
        return { success: true, message: "Zwrot wykonany" };
    }
}

class BankTransferPayment extends AbstractPaymentMethod {
    validate(data: any): void {
        if (!data.iban) throw new PaymentError("Brak IBAN");
    }

    process(amount: number, data: any): PaymentResult {
        this.validate(data);
        this.logger.log(`Przelew: ${amount}`);
        return { success: true, message: "Przelew zainicjowany", transactionId: crypto.randomUUID() };
    }

    refund(transactionId: string, amount: number): PaymentResult {
        this.logger.log(`Zwrot przelew: ${transactionId}`);
        return { success: true, message: "Zwrot wykonany" };
    }
}

class CryptoPayment extends AbstractPaymentMethod {
    validate(data: any): void {
        if (!data.walletAddress) throw new PaymentError("Brak portfela");
    }

    process(amount: number, data: any): PaymentResult {
        this.validate(data);
        this.authorize();
        this.logger.log(`Crypto: ${amount}`);
        return { success: true, message: "Zapłacono crypto", transactionId: crypto.randomUUID() };
    }

    refund(transactionId: string, amount: number): PaymentResult {
        this.logger.log(`Zwrot crypto: ${transactionId}`);
        return { success: true, message: "Zwrot wykonany" };
    }
}

class PaymentProcessor {
    constructor(private logger: TransactionLogger) {}

    execute(method: PaymentMethod, amount: number, data: any): PaymentResult {
        try {
            const result = method.process(amount, data);
            this.logger.log(result.message);
            return result;
        } catch (e) {
            if (e instanceof PaymentError) {
                this.logger.log(e.message);
                return { success: false, message: e.message };
            }
            throw e;
        }
    }
}

const logger = new TransactionLogger();
const processor = new PaymentProcessor(logger);

const payment = new CreditCardPayment(logger);
console.log(processor.execute(payment, 300, { cardNumber: "4111", cvv: "123" }));
