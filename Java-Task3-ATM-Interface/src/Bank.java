import java.util.ArrayList;

public class Bank {

    private ArrayList<Account> accounts;

    public Bank() {
        accounts = new ArrayList<>();
    }

    public void addAccount(Account account) {
        accounts.add(account);
    }

    public Account findAccountByUserId(String userId) {

        for (Account account : accounts) {

            if (account.getUserId().equals(userId)) {
                return account;
            }
        }

        return null;
    }

    public Account findAccountByAccountId(String accountId) {

        for (Account account : accounts) {

            if (account.getAccountId()
                    .equalsIgnoreCase(accountId)) {
                return account;
            }
        }

        return null;
    }

    public Account authenticateUser(
            String userId,
            String pin
    ) {

        Account account = findAccountByUserId(userId);

        if (account != null && account.checkPin(pin)) {
            return account;
        }

        return null;
    }
}