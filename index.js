// // 1. Foydalanuvchi bilan salomlashish (Function Declaration)
// function salomlashish(ism) {
//   // Kod
// }

// salomlashish("Ali");

// // 2. Yillik maoshni hisoblash (Function Expression)
// const hisoblash = function (oylik) {
//   // Kod
// };

// hisoblash(900000);

// // 3. Ikkita sonni ko‘paytirish (Function Declaration)
// function kopaytirish(x, y) {
//   // Kod
// }

// kopaytirish(4, 5);

// // 4. Dollarni so‘mga aylantirish (Arrow Function)
// const somga = (dollar) => {
//   // Kod
// };

// somga(9500);

// // 5. So‘mni dollarga aylantirish (Arrow Function)
// const dollarga = (som) => {
//   // Kod
// };

// dollarga(110000);

// // 6. Mashinada bosib o‘tilgan masofani hisoblash (Function Expression)
// const masofaHisobla = function (tezlik, vaqt) {
//   return tezlik * vaqt;
// };

// masofaHisobla(60, 2);

// // 7. Matnning uzunligini hisoblash (Function Declaration)
// function uzunlik(matn) {
//   return matn.length;
// }

// uzunlik("Salom dunyo");

// // 8. Fibonacci sonini hisoblash (Function Declaration)
// function fibonacci(n) {
//   if (n <= 1) return n;

//   let a = 0,
//     b = 1,
//     c;
//   for (let i = 2; i <= n; i++) {
//     c = a + b;
//     a = b;
//     b = c;
//   }
//   return b;
// }

// fibonacci(10);

// // 9. Palindrom ekanligini tekshirish (Function Expression)
// const palindromi = function (matn) {
//   let teskari = matn.split("").reverse().join("");
//   return matn === teskari;
// };

// palindromi("anilina");

// // 10. Yoshni hisoblash (Function Declaration)
// function yoshniHisobla(tugilganYil) {
//   const hozirgiYil = new Date().getFullYear();
//   return hozirgiYil - tugilganYil;
// }

// yoshniHisobla(1995);

// // 11. Berilgan harfni satrda necha marta uchrashganini hisoblash (Arrow Function)
// const harfSoni = (satr, harf) => {
//   let count = 0;
//   for (let i = 0; i < satr.length; i++) {
//     if (satr[i] === harf) {
//       count++;
//     }
//   }
//   return count;
// };

// harfSoni("javascript", "a");

// // 12. Biror sonning factorialini hisoblash (Function Declaration)
// function factorial(n) {
//   let natija = 1;
//   for (let i = 1; i <= n; i++) {
//     natija *= i;
//   }
//   return natija;
// }

// factorial(5);

// // 13. Berilgan raqamning raqamlarini teskari qilish (Function Expression)
// const teskariRaqam = function (son) {
//   return Number(son.toString().split("").reverse().join(""));
// };

// teskariRaqam(12345);

/// arrays

// // --- MASSIVLARNI E'LON QILISH ---
// // JavaScript-da massivlarni e'lon qilishning bir necha usuli mavjud:

// // 1. Massivni [] qavslar yordamida e'lon qilish:
// let fruits = ['olma', 'banan', 'anjir'];

// // 2. Array constructor orqali:
// let numbers = new Array(1, 2, 3, 4, 5);

// // 3. Bo'sh massiv yaratish:
// let emptyArray = [];

// // --- MASSIV ELEMENTLARIGA KIRISH ---
// // Massiv elementlariga indeks orqali kirish mumkin. Indeks 0 dan boshlanadi.
// let colors = ['qizil', 'yashil', 'ko\'k'];

// console.log(colors[0]); // "qizil"
// console.log(colors[1]); // "yashil"
// console.log(colors[2]); // "ko'k"

// // --- MASSIVLAR BILAN ISHLASH (METODLAR) ---
// // JavaScript-da massivlar bilan ishlash uchun ko'plab foydali metodlar mavjud.

// // 1. length - Massiv uzunligini olish:
// let animals = ['it', 'mushuk', 'qush'];
// console.log(animals.length); // 3

// // 2. push() - Massiv oxiriga element qo'shish:
// let numbers2 = [1, 2, 3];
// numbers2.push(4);
// console.log(numbers2); // [1, 2, 3, 4]

// // 3. pop() - Massiv oxiridan elementni olib tashlash:
// let letters = ['a', 'b', 'c'];
// let lastLetter = letters.pop();
// console.log(lastLetter); // "c"
// console.log(letters); // ['a', 'b']

// // 4. shift() - Massiv boshidan elementni olib tashlash:
// let letters2 = ['a', 'b', 'c'];
// let firstLetter = letters2.shift();
// console.log(firstLetter); // "a"
// console.log(letters2); // ['b', 'c']

// // 5. unshift() - Massiv boshiga element qo'shish:
// let letters3 = ['b', 'c'];
// letters3.unshift('a');
// console.log(letters3); // ['a', 'b', 'c']

// // 6. splice() - Massivdan elementlarni olib tashlash yoki qo'shish:
// let fruits2 = ['olma', 'banan', 'anjir'];
// fruits2.splice(1, 1, 'kivi'); // 1-indeksdagi 1 ta elementni olib tashlaydi va 'kivi' qo'shadi
// console.log(fruits2); // ['olma', 'kivi', 'anjir']

// // 7. slice() - Massivdan bir qismni olish:
// let fruits3 = ['olma', 'banan', 'anjir', 'kivi'];
// let citrus = fruits3.slice(1, 3); // 1 dan 3 gacha (3 kirmaydi) elementlarni qaytaradi
// console.log(citrus); // ['banan', 'anjir']

// // 8. forEach() - Massivning har bir elementini iteratsiya qilish:
// let numbers3 = [1, 2, 3];
// numbers3.forEach(function(num) {
//   console.log(num * 2); // 2, 4, 6
// });

// // 9. map() - Massivning har bir elementini o'zgartirish va yangi massiv yaratish:
// let numbers4 = [1, 2, 3];
// let doubled = numbers4.map(function(num) {
//   return num * 2;
// });
// console.log(doubled); // [2, 4, 6]

// // 10. filter() - Berilgan shartga mos keladigan elementlarni filtrlash:
// let numbers5 = [1, 2, 3, 4, 5];
// let evens = numbers5.filter(function(num) {
//   return num % 2 === 0; // Juft sonlarni tanlaydi
// });
// console.log(evens); // [2, 4]

// // --- MASSIVLAR BILAN O'ZARO TESKARI O'ZARO TA'SIRLAR ---
// // Massivlar ichida boshqa massivlar ham saqlanishi mumkin (nested arrays).
// let nestedArray = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];

// // 2-qatordagi 5-ni olish:
// console.log(nestedArray[1][1]); // 5

// // --- for...of TSIKLI ---
// // Bu tsikl iterativ obyektlar ichidagi har bir elementni o'qish uchun ishlatiladi.
// const fruits4 = ['olma', 'banan', 'apelsin'];

// for (let element of fruits4) {
//   console.log(element);
// }
