local account = { balance = 10 }
function account:deposit(n)
  self.balance = self.balance + n
end

account:deposit(5)      -- account.deposit(account, 5)
print(account.balance)  --> 15

-- With a dot, 5 lands in `self` and n is nil
print((pcall(account.deposit, 5)))  --> false
