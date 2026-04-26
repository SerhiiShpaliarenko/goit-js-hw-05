const getTotalBalanceByGender = (users, gender) => {
  return users
    // 1. Фільтруємо масив, залишаючи тільки потрібну стать
    .filter(user => user.gender === gender)
    // 2. Додаємо всі баланси відфільтрованих користувачів
    .reduce((totalBalance, user) => totalBalance + user.balance, 0);
};

// Код для перевірки
const clients = [
  { name: "Moore Hensley", gender: "male", balance: 2811 },
  { name: "Sharlene Bush", gender: "female", balance: 3821 },
  { name: "Ross Vazquez", gender: "male", balance: 3793 },
  { name: "Elma Head", gender: "female", balance: 2278 },
  { name: "Carey Barr", gender: "male", balance: 3951 },
  { name: "Blackburn Dotson", gender: "male", balance: 1498 },
  { name: "Sheree Anthony", gender: "female", balance: 2764 }
];

console.log(getTotalBalanceByGender(clients, "male")); // 12053
console.log(getTotalBalanceByGender(clients, "female")); // 8863