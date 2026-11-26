// ================================ 1 ==============================
// Tug‘ilgan yil (o‘zgarmas qiymat): O‘quvchining tug‘ilgan yilini saqlash uchun o‘zgaruvchi
// yarating. Bu qiymat keyinchalik o‘zgarmasligi kerak. Qaysi kalit so‘zdan ( let , const yoki var )
// foydalanish to‘g‘ri? Sababini izohlang.
const tugilganYil = 2008;
console.log("tugilganyil", 2008);
// Tug‘ilgan yil hayotda o‘zgarmaydi, shuning uchun const ishlatiladi.

// ================================ 2 ==============================
// Do‘kondagi mahsulot soni: Do‘konda dastlab 15 ta olma bor edi. Xaridor 4 tasini oldi, keyin
// ombordan yana 10 ta keltirildi. Yakuniy olma sonini o‘zgaruvchida saqlang va qiymatini
// yangilang.
let olmasoni = 15;
console.log("Boshida:", olmasoni);

olmasoni = olmasoni - 4;
console.log("Sotilgandan keyin:", olmasoni);

olmasoni = olmasoni + 10;
console.log("Yakuniy son:", olmasoni);

// ================================ 3 ==============================
// O‘zgartirishga urinish: const pi = 3.14; deb e’lon qiling va keyingi qatorda pi = 3.15;
// deb qiymatini o‘zgartirib ko‘ring. Konsolda qanday xatolik (error) chiqadi?
// const pi = 3.14;
// pi = 3.15;
// TypeError: Assignment to constant variable.

// ================================ 4 ==============================
// Eski usul ( var ) va qayta e’lon qilish: var shahar = "Farg‘ona"; deb yozing va pastroqda
// yana var shahar = "Toshkent"; deb yozib ko‘ring. Bu holat let bilan qanday farq qiladi?
var shahar = "Farg‘ona";
var shahar = "Toshkent";
// let shahar = "Farg‘ona";
// let shahar = "Toshkent";
console.log(shahar);
// let bir xil nomni qayta elon qilishga ruxsat bermaydi qiymatni ozgartirish uchun qayta elon qilmasdan shunchaki shahar = "Toshkent"; yoziladi shuning zamonaviy kodda let va const ishlatiladi var esa eskirgan hisoblanadi.

// ================================ 5 ==============================
// Profil ma’lumotlari: Foydalanuvchining ismi ( "Aziza" ), yoshi ( 17 ) va o‘qishga kirgankirmagani ( true ) uchun mos o‘zgaruvchilar yarating. Qaysi biri o‘zgarishi mumkin, qaysisi
// o‘zgarmas bo‘lishi kerak?
const ism = "Aziza";
let yosh = 17;
let oqishgakirganmi = true;

console.log(ism, yosh, oqishgakirganmi);
// ism	const	Ism odatda o‘zgarmaydi
// yosh	let	Har yili o‘zgaradi
// oqishgakirganmi	let	Holat o‘zgarishi mumkin (false dan true ga)

// ================================ 6 ==============================
// Sonmi yoki matnmi? Quyidagi qiymatlarning ma’lumot turini aniqlang ( typeof orqali tekshiring):
console.log(typeof "2026");
console.log(typeof 2026);
console.log(typeof true);
console.log(typeof "true");

// ================================ 7 ==============================
// Bo‘sh quti ( null vs undefined ): Bir o‘zgaruvchiga hech qanday qiymat bermay e’lon qiling
// ( let natija; ), ikkinchisiga esa let javob = null; deb yozing. Ikkalasining ma’lumot turi va
// ma’nosidagi farqni tushuntiring.
let natija;
let javob = null;

console.log(natija);
console.log(javob);
console.log(typeof natija);
console.log(typeof javob);
// undefined hali hech narsa solinmagan quti null esa ataylab bo‘sh qoldirilgan quti

// ================================ 8 ==============================
// Telefon raqami va narx: Telefon raqamini ( "+998901234567" ) va daftar narxini ( 12000 )
// alohida o‘zgaruvchilarga saqlang. Nima uchun telefon raqamini matn ( string ) ko‘rinishida
// saqlash qulayroq?
const telefon = "+998913287788";
const daftarNarxi = 12000;

console.log(typeof telefon);
console.log(typeof daftarNarxi);
// Telefon raqami bilan matematik amallar bajarilmaydi
// Narx esa hisob-kitob qilinadi shuning uchun number bo‘ladi.

// ================================ 9 ==============================
//  Mantiqiy holat ( boolean ): Chiroq yoniq yoki o‘chiqligini bildiruvchi chiroqYoniq
// o‘zgaruvchisini yarating. Uning qiymatini avval false , keyin true qilib o‘zgartiring
let chiroqyoniq = false;
console.log(chiroqyoniq);

chiroqyoniq = true;
console.log(chiroqyoniq);

// ================================ 10 ==============================
// Yashirin son ( "5" + 3 ): Konsolga "5" + 3 va 5 + 3 natijalarini chiqaring. Nima uchun biri
// "53" bo‘ladi-yu, ikkinchisi 8 chiqadi?

console.log("5" + 3);
console.log(5 + 3);
// 5 + 3 ikkalasi ham son shuning uchun Javascript qoshadi va natija 8 boladi.
// "5" + 3 Matn bilan + ishlatilganda Javascript sonni matnga aylantiradi  va ikkalasini yopishtiradi

// ================================ 11 ==============================
// Bozorlik hisobi: Siz 25 000 so‘mga non, 18 000 so‘mga sut va 12 000 so‘mga qatiq
// oldingiz. Jami qancha pul sarflaganingizni + operatori yordamida hisoblang.
const non = 25000;
const sut = 18000;
const qatiq = 12000;

const jami = non + sut + qatiq;
console.log("Jami:", jami);

// ================================ 12 ==============================
// Qaytim olish: Sizda 100 000 so‘m bor. 64 000 so‘mlik mahsulot xarid qildingiz. Sizga qancha
// qaytim qolishini - operatori bilan toping.
const pul = 100000;
const xarid = 64000;

const qaytim = pul - xarid;
console.log("Qaytim:", qaytim);

// ================================ 13 ==============================
// Daftarning umumiy narxi: Bitta daftar 4 500 so‘m turadi. 7 ta daftar olsangiz, qancha
// to‘laysiz? ( * operatoridan foydalaning).
const daftarnarxi = 4500;
const soni = 7;

const umumiyNarx = daftarnarxi * soni;
console.log("Tolov:", umumiyNarx);

// ================================ 14 ==============================
// Pitsani bo‘lish: 8 bo‘lakli pitsani 4 nafar do‘st teng bo‘lib yemoqchi. Har biriga necha bo‘lakdan
// to‘g‘ri keladi? ( / operatori).
const bolaklar = 8;
const dostlar = 4;

const har_biriga = bolaklar / dostlar;
console.log("Har biriga:", har_biriga, "bo‘lak");

// ================================ 15 ==============================
// Juft yoki toq ( % qoldiq): Biror butun son berilgan (masalan, 17 ). Shu sonni 2 ga bo‘lgandagi
// qoldiqni % operatori yordamida toping. Qoldiq 0 bo‘lsa juft, 1 bo‘lsa toq bo‘lishini tushuntiring.
const son = 17;
const qoldiq = son % 2;

console.log("Qoldiq:", qoldiq);
console.log(qoldiq === 0 ? "Juft" : "Toq");
// % operatori bolishdan keyingi qoldiqni beradi son 2 ga qoldiqsiz bolinsa juft qoldiq 1 bolsa toq

// ================================ 16 ==============================
// Kvadrat maydon: Kvadrat shaklidagi xonaning bir tomoni 6 metr. Xonaning yuzasini ( 6 * 6
// yoki ** daraja operatori yordamida) hisoblang.
const tomon = 6;

console.log(tomon * tomon);
console.log(tomon ** 2);

// ================================ 17 ==============================
const daqiqalar = 135;

const qolgandaqiqa = daqiqalar % 60;
const soat = (daqiqalar - qolgandaqiqa) / 60;

console.log(soat + " soat " + qolgandaqiqa + " daqiqa");

// ================================ 18 ==============================
// . Chegirma hisobi: 200 000 so‘mlik futbolkaga 15% chegirma berildi. Chegirma summasini va
// yakuniy to‘lov summasini arifmetik operatorlar yordamida hisoblang.
const narx = 200000;
const chegirmafoizi = 15;

const chegirma = (narx * chegirmafoizi) / 100;
const yakuniynarx = narx - chegirma;

console.log("Chegirma summasi:", chegirma);
console.log("Yakuniy tolov:", yakuniynarx);

// ================================ 19 ==============================
//  Haftalik yo‘l haqi: Bir kunda avtobusga borish-kelish uchun 4 000 so‘m ketadi. O‘quvchi 5 kun
// o‘qishga borsa, bir haftada jami qancha yo‘l haqi sarflaydi?
const kunlikYolHaqi = 4000;
const kunlar = 5;

const haftalik = kunlikYolHaqi * kunlar;
console.log("Haftalik yo‘l haqi:", haftalik); // 20000

// ================================ 20 ==============================
// Konfet ulashish: 23 ta konfetni 5 ta bolaga teng bo‘lib bering. Har bir bolaga nechta konfet
// tegadi va ortiqcha nechta konfet qoladi?

const konfetlar = 23;
const bolalar = 5;

const ortiqcha = konfetlar % bolalar;
const harBiriga = (konfetlar - ortiqcha) / bolalar;

console.log("Har bir bolaga:", harBiriga, "ta");
console.log("Ortiqcha qoladi:", ortiqcha, "ta");
