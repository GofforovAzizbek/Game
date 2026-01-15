// 1-
// let shaxs = {
//   ism: "Olim",
//   yosh: 25,
//   salomlash() {
//     console.log(`Salom, men ${this.ism}man!`);
//   }
// };

// shaxs.salomlash(); 

// let boshqaShaxs = { ism: "Laylo" };
// shaxs.salomlash.call(boshqaShaxs); 

// 2-


// 3-
// function createAccount(initialBalance) {
//   let balance = initialBalance;

//   return {
//     deposit(amount) {
//       balance += amount;
//       return balance;
//     },
//     withdraw(amount) {
//       if (amount > balance) {
//         return "Pul yetarli emas";
//       }
//       balance -= amount;
//       return balance;
//     }
//   };
// }

// const account = createAccount(0);

// console.log(account.deposit(100) + " Mavjud hisobga qoshildi");
// console.log(account.withdraw(30) + " Mavjud hisob ayrildi"); 
