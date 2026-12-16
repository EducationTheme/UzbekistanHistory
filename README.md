# O‘zbekiston tarixi — 7–9-sinf testlari

GitHub Pages uchun oddiy statik sayt. Server yoki kutubxona o‘rnatish shart emas.

## Ishga tushirish

`index.html` faylini brauzerda oching. GitHub Pages’da esa repozitoriy sozlamalaridan **Pages** bo‘limida `main` branch va `/ (root)` ni tanlang.

## Savollar formati

Savollar `questions.js` ichidagi `window.QUESTION_BANK` ro‘yxatida saqlanadi:

```js
{
  grade: 7,
  topic: "Mavzu nomi",
  question: "Savol matni",
  options: ["A javob", "B javob", "C javob", "D javob"],
  answerIndex: 0,
  explanation: "Qisqa izoh"
}
```

Har bir sinf uchun hozir 100 tadan savol bor. 10, 20, 30, 50, 100 ta yoki mavjud savollarning barchasini tanlash mumkin; savollar har urinishda qayta aralashtiriladi. Mavzular savollar soni bilan ko‘rsatiladi va sinfga qarab alohida bo‘limlarga ajratilgan.

Test vaqti 15 daqiqa, 30 daqiqa, 1 soat, 2 soat, cheklovsiz yoki 1–180 daqiqagacha ixtiyoriy qilib tanlanadi. Natijada ball, sarflangan vaqt va xato javoblarning to‘g‘ri javobi hamda mavzu izohi ko‘rsatiladi.

Sahifa telefon ekraniga moslashadi: mavzu tanlash ro‘yxati ochilib-yopiladi, savol va javob tugmalari katta, sozlamalar bitta ustunda ko‘rsatiladi. Telefon orqali internetdan foydalanish uchun saytni GitHub Pages’ga chiqarish kerak.

Ko‘rinish menyusidan yorug‘, qorong‘i, ko‘k, qum rang yoki maxsus ranglar tanlanadi. Tanlov brauzerda saqlanadi; maxsus ko‘rinishda sahifa, kartalar, asosiy rang va matn rangini sozlash mumkin.
