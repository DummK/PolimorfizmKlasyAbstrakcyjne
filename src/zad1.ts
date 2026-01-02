interface MessageService {
    sendSMS(message: string, phoneNumber: string): void
    sendEmail(message: string, recipient: string): void
}

class NotificationManager implements MessageService {
    sendSMS(message: string, phoneNumber: string): void {
        console.log(`Sending SMS to ${phoneNumber}: ${message}`);
    }

    sendEmail(message: string, recipient: string): void {
        console.log(`Sending email to ${recipient}: ${message}`);
    }

}


const manager = new NotificationManager();

manager.sendSMS("blablalba", "00000000")
manager.sendEmail("bliblibli", "gosciu@gosc.gosc")

//1. Bezsensowne 2 klasy
//4. interfejs po kompilacji do js zniknie. program jest wydajniejszy





