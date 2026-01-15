// 1-
// function salomBer(ism) {
//   console.log("Salom, " + ism + "!");
// }

// salomBer("Kimsa");
// salomBer("sa");

// 2-
// function sogliqDarajasi(yosh, ogirlik) {
//   if (yosh < 30 && ogirlik >= 50 && ogirlik <= 80) {
//     console.log("Sog‘ligingiz yaxsh");
//   } else if (yosh < 50 && ogirlik >= 45 && ogirlik <= 90) {
//     console.log("Sog‘ligingiz o‘rtacha");
//   } else {
//     console.log("Sog‘ligingiz yomon");
//   }
// }

// sogliqDarajasi(10, 20);

// 3-
// const bankAccount = {
//   balance: 0,

//   deposit(summa) {
//     this.balance += summa;
//     console.log(summa + " so‘m qo‘shildi");
//   },

//   withdraw(summa) {
//     if (summa > this.balance) {
//       console.log("Hisobda yetarli mablag‘ yo‘q");
//     } else {
//       this.balance -= summa;
//       console.log(summa + " so‘m yechildi");
//     }
//   },

//   showBalance() {
//     console.log("Hisobdagi mablag‘: " + this.balance + " so‘m");
//   }
// };

// bankAccount.deposit(500);
// bankAccount.withdraw(600);
// bankAccount.showBalance();

// 4-
// function Animal(name, age) {
//   this.name = name;
//   this.age = age;
// }

// const animal1 = new Animal("Tiger", 23);
// const animal2 = new Animal("Lion", 15);

// console.log(animal1);
// console.log(animal2);

// 5-
// class Hayvon {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   info() {
//     console.log(this.name + " | Yoshi: " + this.age);
//   }
// }

// class Yirtqich extends Hayvon {
//   attack() {
//     console.log(this.name + " ov qilyapti");
//   }
// }

// class Otxor extends Hayvon {
//   eatGrass() {
//     console.log(this.name + " o‘t yeyapti");
//   }
// }

// const h1 = new Hayvon("Hayvon", 5);
// const h2 = new Yirtqich("Sher", 8);
// const h3 = new Otxor("Sigir", 4);

// h1.info();

// h2.info();
// h2.attack();

// h3.info();
// h3.eatGrass();
