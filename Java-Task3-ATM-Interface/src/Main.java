public class Main {

    public static void main(String[] args) {

        Bank bank = new Bank();

        bank.addAccount(
                new Account(
                        "ACC001",
                        "user001",
                        "Gargee",
                        "1234",
                        10000.0
                )
        );

        bank.addAccount(
                new Account(
                        "ACC002",
                        "user002",
                        "Rahul",
                        "5678",
                        8000.0
                )
        );

        bank.addAccount(
                new Account(
                        "ACC003",
                        "user003",
                        "Priya",
                        "9999",
                        15000.0
                )
        );

        ATM atm = new ATM(bank);

        atm.start();
    }
}