import java.util.ArrayList;
import java.util.Scanner;

public class ATM {

    private Bank bank;
    private Account currentAccount;
    private ArrayList<Transaction> transactionHistory;
    private Scanner scanner;

    public ATM(Bank bank) {
        this.bank = bank;
        this.transactionHistory = new ArrayList<>();
        this.scanner = new Scanner(System.in);
    }

    public void start() {
        System.out.println("=================================");
        System.out.println("        WELCOME TO MY ATM");
        System.out.println("=================================");

        if (authenticate()) {
            System.out.println("\nLogin successful!");
            showMenu();
        } else {
            System.out.println("\nToo many incorrect attempts.");
            System.out.println("Access denied. Goodbye!");
        }
    }

    private boolean authenticate() {

        int attempts = 0;

        while (attempts < 3) {

            System.out.print("\nEnter User ID: ");
            String userId = scanner.nextLine();

            System.out.print("Enter PIN: ");
            String pin = scanner.nextLine();

            Account account = bank.authenticateUser(userId, pin);

            if (account != null) {
                currentAccount = account;
                return true;
            }

            attempts++;

            System.out.println("\nInvalid User ID or PIN.");

            if (attempts < 3) {
                System.out.println(
                        "Attempts remaining: " + (3 - attempts)
                );
            }
        }

        return false;
    }

    private void showMenu() {

        boolean running = true;

        while (running) {

            System.out.println("\n=================================");
            System.out.println("             ATM MENU");
            System.out.println("=================================");
            System.out.println("1. Transaction History");
            System.out.println("2. Withdraw");
            System.out.println("3. Deposit");
            System.out.println("4. Transfer");
            System.out.println("5. Quit");

            System.out.print("\nChoose an option: ");

            String choice = scanner.nextLine();

            switch (choice) {

                case "1":
                    showTransactionHistory();
                    break;

                case "2":
                    withdraw();
                    break;

                case "3":
                    deposit();
                    break;

                case "4":
                    transfer();
                    break;

                case "5":
                    System.out.println(
                            "\nThank you for using My ATM. Goodbye!"
                    );
                    running = false;
                    break;

                default:
                    System.out.println(
                            "\nInvalid option. Please try again."
                    );
            }
        }
    }

    private void showTransactionHistory() {

        System.out.println("\n=================================");
        System.out.println("       TRANSACTION HISTORY");
        System.out.println("=================================");

        if (transactionHistory.isEmpty()) {
            System.out.println("No transactions in this session.");
            return;
        }

        for (int i = 0; i < transactionHistory.size(); i++) {

            System.out.println(
                    "\nTransaction " + (i + 1)
            );

            System.out.println(
                    transactionHistory.get(i)
            );

            System.out.println("---------------------------------");
        }
    }

    private void withdraw() {

        System.out.print("\nEnter withdrawal amount: ");

        try {

            double amount =
                    Double.parseDouble(scanner.nextLine());

            if (amount <= 0) {
                System.out.println("Invalid amount.");
                return;
            }

            if (amount > currentAccount.getBalance()) {
                System.out.println("Insufficient Funds!");
                return;
            }

            currentAccount.withdraw(amount);

            transactionHistory.add(
                    new Transaction(
                            "WITHDRAW",
                            amount,
                            "Cash withdrawal"
                    )
            );

            System.out.println(
                    "\nWithdrawal successful!"
            );

            System.out.printf(
                    "Remaining balance: ₹%.2f%n",
                    currentAccount.getBalance()
            );

        } catch (NumberFormatException e) {

            System.out.println(
                    "Invalid amount. Please enter a valid number."
            );
        }
    }

    private void deposit() {

        System.out.print("\nEnter deposit amount: ");

        try {

            double amount =
                    Double.parseDouble(scanner.nextLine());

            if (currentAccount.deposit(amount)) {

                transactionHistory.add(
                        new Transaction(
                                "DEPOSIT",
                                amount,
                                "Cash deposit"
                        )
                );

                System.out.println(
                        "\nDeposit successful!"
                );

                System.out.printf(
                        "New balance: ₹%.2f%n",
                        currentAccount.getBalance()
                );

            } else {

                System.out.println("Invalid amount.");
            }

        } catch (NumberFormatException e) {

            System.out.println(
                    "Invalid amount. Please enter a valid number."
            );
        }
    }

    private void transfer() {

        System.out.print(
                "\nEnter recipient account ID: "
        );

        String recipientId = scanner.nextLine();

        Account recipient =
                bank.findAccountByAccountId(recipientId);

        if (recipient == null) {
            System.out.println(
                    "Recipient account not found."
            );
            return;
        }

        if (recipient.getAccountId()
                .equalsIgnoreCase(
                        currentAccount.getAccountId()
                )) {

            System.out.println(
                    "You cannot transfer money to your own account."
            );
            return;
        }

        System.out.print(
                "Enter transfer amount: "
        );

        try {

            double amount =
                    Double.parseDouble(scanner.nextLine());

            if (amount <= 0) {
                System.out.println("Invalid amount.");
                return;
            }

            if (amount > currentAccount.getBalance()) {
                System.out.println("Insufficient Funds!");
                return;
            }

            currentAccount.withdraw(amount);
            recipient.deposit(amount);

            transactionHistory.add(
                    new Transaction(
                            "TRANSFER",
                            amount,
                            "Transferred to "
                                    + recipient.getAccountHolderName()
                                    + " (" + recipient.getAccountId() + ")"
                    )
            );

            System.out.println(
                    "\nTransfer successful!"
            );

            System.out.printf(
                    "₹%.2f transferred to %s%n",
                    amount,
                    recipient.getAccountHolderName()
            );

            System.out.printf(
                    "Remaining balance: ₹%.2f%n",
                    currentAccount.getBalance()
            );

        } catch (NumberFormatException e) {

            System.out.println(
                    "Invalid amount. Please enter a valid number."
            );
        }
    }
}