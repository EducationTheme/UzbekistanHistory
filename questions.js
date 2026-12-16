// Boshlang‘ich testlar banki. Yangi savollar shu formatda qo‘shiladi.
(() => {
  const items = [];
  const add = (grade, topic, question, options, answerIndex, explanation = "") => {
    items.push({ grade, topic, question, options, answerIndex, explanation });
  };

  // 7-sinf: IV asrdan XIII asr boshlarigacha.
  add(7, "Turk xoqonligi", "Turk xoqonligi qaysi yilda tashkil topgan?", ["552-yilda", "603-yilda", "651-yilda", "744-yilda"], 0, "Bumin xoqon 552-yilda Turk xoqonligiga asos solgan.");
  add(7, "Turk xoqonligi", "Turk xoqonligining asoschisi sifatida kim tilga olinadi?", ["Bumin xoqon", "Istami yabg‘u", "Qutayba ibn Muslim", "Ismoil Somoniy"], 0);
  add(7, "Turk xoqonligi", "G‘arbiy Turk xoqonligining muhim markazlaridan biri qaysi shahar edi?", ["Suyob", "G‘azna", "Hirot", "Marv"], 0);
  add(7, "Arablar davri", "Talas jangi qaysi yilda bo‘lib o‘tgan?", ["751-yilda", "711-yilda", "821-yilda", "999-yilda"], 0, "Talas jangi 751-yilda arablar va Xitoy qo‘shinlari o‘rtasida kechgan.");
  add(7, "Arablar davri", "VIII asrda Movarounnahrga yurishlar olib borgan arab sarkardasi kim edi?", ["Qutayba ibn Muslim", "Mahmud G‘aznaviy", "To‘g‘rulbek", "Chingizxon"], 0);
  add(7, "Qarluqlar va o‘g‘uzlar", "O‘g‘uzlar davlatining markazi sifatida qaysi shahar tanilgan?", ["Yangikent", "Samarqand", "Kesh", "Buxoro"], 0);
  add(7, "Somoniylar", "Somoniylar davlatining poytaxti qaysi shahar bo‘lgan?", ["Buxoro", "Toshkent", "Urganch", "Balx"], 0);
  add(7, "Somoniylar", "Somoniylar sulolasining mashhur hukmdorlaridan biri kim?", ["Ismoil Somoniy", "Abulxayrxon", "Amir Temur", "Sulton Husayn Boyqaro"], 0);
  add(7, "Qoraxoniylar", "Qoraxoniylar 999-yilda qaysi shaharni egallab, Somoniylar hukmronligiga yakun yasagan?", ["Buxoroni", "Xivani", "Toshkentni", "Hirotni"], 0);
  add(7, "Qoraxoniylar", "“Qutadg‘u bilig” asarining muallifi kim?", ["Yusuf Xos Hojib", "Mahmud Koshg‘ariy", "Ahmad Yassaviy", "Abu Rayhon Beruniy"], 0);
  add(7, "Qoraxoniylar", "“Devonu lug‘otit-turk” asarini kim yozgan?", ["Mahmud Koshg‘ariy", "Yusuf Xos Hojib", "Abu Ali ibn Sino", "Ahmad Farg‘oniy"], 0);
  add(7, "G‘aznaviylar", "G‘aznaviylar davlatining poytaxti qaysi shahar edi?", ["G‘azna", "Buxoro", "Suyob", "Urganch"], 0);
  add(7, "Xorazmshohlar", "Mo‘g‘ullar Movarounnahrga keng ko‘lamli yurishni qaysi yilda boshlagan?", ["1219-yilda", "1206-yilda", "1227-yilda", "1241-yilda"], 0);
  add(7, "Xorazmshohlar", "1218-yilda O‘trorda mo‘g‘ul savdo karvoni bilan bog‘liq voqeada shahar hokimi kim edi?", ["Inolchiq (G‘oyirxon)", "Temur Malik", "Mahmud Yalavoch", "Jaloliddin Manguberdi"], 0);
  add(7, "Ilm-fan va madaniyat", "Al-Xorazmiy nomidan qaysi matematik atama kelib chiqqan?", ["Algoritm", "Geometriya", "Astronomiya", "Kimyo"], 0);
  add(7, "Ilm-fan va madaniyat", "Ahmad Farg‘oniy asosan qaysi fan rivojiga katta hissa qo‘shgan?", ["Astronomiya", "Me’morchilik", "Tabobat", "Geologiya"], 0);
  add(7, "Ilm-fan va madaniyat", "“Qonun fit-tibb” asari qaysi allomaga tegishli?", ["Abu Ali ibn Sino", "Abu Rayhon Beruniy", "Al-Xorazmiy", "Ahmad Farg‘oniy"], 0);
  add(7, "Ilm-fan va madaniyat", "“Hindiston” asarining muallifi kim?", ["Abu Rayhon Beruniy", "Al-Xorazmiy", "Yusuf Xos Hojib", "Ahmad Yassaviy"], 0);
  add(7, "Ilm-fan va madaniyat", "Abu Ali ibn Sino qaysi sohada mashhur alloma bo‘lgan?", ["Tibbiyot", "Harbiy ish", "Me’morchilik", "Dengizchilik"], 0);
  add(7, "Etnik jarayonlar", "Darslikda o‘zbek xalqining shakllanishi qaysi jarayon bilan bog‘liq holda o‘rganiladi?", ["Uzoq davom etgan etnik jarayonlar bilan", "Faqat bitta jang bilan", "Faqat bitta sulolaning kelishi bilan", "Faqat shaharlarning qurilishi bilan"], 0);

  // 8-sinf: XIII–XV asrlar.
  add(8, "Xorazmshohlar va mo‘g‘ullar", "O‘tror voqeasi qaysi yilda yuz bergan?", ["1218-yilda", "1206-yilda", "1221-yilda", "1231-yilda"], 0);
  add(8, "Xorazmshohlar va mo‘g‘ullar", "Chingizxon qo‘shinlari Buxoroni qaysi yilda egallagan?", ["1220-yilda", "1218-yilda", "1227-yilda", "1235-yilda"], 0);
  add(8, "Xorazmshohlar va mo‘g‘ullar", "Urganch mudofaasi qaysi yilda mo‘g‘ullar tomonidan bostirilgan?", ["1221-yilda", "1210-yilda", "1225-yilda", "1231-yilda"], 0);
  add(8, "Jaloliddin Manguberdi", "Jaloliddin Manguberdi Chingizxon qo‘shini bilan qaysi daryo bo‘yida jang qilgan?", ["Sind (Hind) daryosi", "Sirdaryo", "Zarafshon", "Amudaryo"], 0);
  add(8, "Jaloliddin Manguberdi", "Jaloliddin Manguberdi qaysi yilda halok bo‘lgan?", ["1231-yilda", "1221-yilda", "1242-yilda", "1256-yilda"], 0);
  add(8, "Chig‘atoy ulusi", "Chig‘atoy Chingizxonning kim bo‘lgan?", ["O‘g‘li", "Nabirasi", "Ukasining o‘g‘li", "Sarkardasi"], 0);
  add(8, "Amir Temur", "Amir Temur qaysi yilda tug‘ilgan?", ["1336-yilda", "1304-yilda", "1370-yilda", "1405-yilda"], 0);
  add(8, "Amir Temur", "Amir Temur tug‘ilgan Kesh vohasi bugungi kunda qaysi hududga to‘g‘ri keladi?", ["Qashqadaryo viloyatiga", "Farg‘ona viloyatiga", "Xorazm viloyatiga", "Toshkent viloyatiga"], 0);
  add(8, "Amir Temur", "Amir Temur davlatining poytaxti qaysi shahar bo‘lgan?", ["Samarqand", "Buxoro", "Andijon", "Urganch"], 0);
  add(8, "Amir Temur", "Amir Temur 1402-yilda Anqara jangida kimni mag‘lub etgan?", ["Usmonli sultoni Boyazidni", "Chingizxonni", "Shayboniyxonni", "Husayn Boyqaroni"], 0);
  add(8, "Amir Temur", "Amir Temur qaysi shaharda vafot etgan?", ["O‘trorda", "Samarqandda", "Hirotda", "Keshda"], 0);
  add(8, "Temuriylar", "Mirzo Ulug‘bek qaysi fan bilan ayniqsa mashhur?", ["Astronomiya", "Kimyo", "Geologiya", "Dengizchilik"], 0);
  add(8, "Temuriylar", "Mirzo Ulug‘bek rasadxonasi qaysi shaharda qurilgan?", ["Samarqandda", "Buxoroda", "Xivada", "Toshkentda"], 0);
  add(8, "Temuriylar", "Mirzo Ulug‘bekning yulduzlar jadvali qaysi nom bilan mashhur?", ["Ziji Ko‘ragoniy", "Qutadg‘u bilig", "Hindiston", "Boburnoma"], 0);
  add(8, "Temuriylar", "Husayn Boyqaro asosan qaysi shaharda hukmronlik qilgan?", ["Hirotda", "Buxoroda", "Keshda", "O‘trorda"], 0);
  add(8, "Navoiy va madaniyat", "Alisher Navoiy qaysi yilda tug‘ilgan?", ["1441-yilda", "1405-yilda", "1483-yilda", "1501-yilda"], 0);
  add(8, "Navoiy va madaniyat", "Alisher Navoiyning besh dostondan iborat asarlar turkumi qanday ataladi?", ["Xamsa", "Zafarnoma", "Devonu lug‘otit-turk", "Qonun"], 0);
  add(8, "Navoiy va madaniyat", "Zahiriddin Muhammad Bobur qaysi shaharda tug‘ilgan?", ["Andijonda", "Hirotda", "Samarqandda", "Buxoroda"], 0);
  add(8, "Navoiy va madaniyat", "Registon maydonidagi Ulug‘bek madrasasi qaysi shaharda joylashgan?", ["Samarqandda", "Urganchda", "Qo‘qonda", "Termizda"], 0);
  add(8, "Temuriylar", "Amir Temur qaysi yilda O‘trorda vafot etgan?", ["1405-yilda", "1395-yilda", "1402-yilda", "1411-yilda"], 0);

  // 9-sinf: XVI–XIX asrlar.
  add(9, "Shayboniylar", "Abulxayrxon 1428-yilda qaysi shaharda xon deb e’lon qilingan?", ["Turada", "Buxoroda", "Hirotda", "Samarqandda"], 0);
  add(9, "Shayboniylar", "Qozoq xonligiga asos solgan sultonlar kimlar edi?", ["Kerey va Jonibek", "Abdullaxon va Ubaydullaxon", "Bobur va Humoyun", "Shohmurod va Doniyolbiy"], 0);
  add(9, "Shayboniylar", "Qozoq xonligi qaysi yillarda tashkil topgan deb ko‘rsatiladi?", ["1465–1466-yillarda", "1428–1429-yillarda", "1501–1502-yillarda", "1510–1511-yillarda"], 0);
  add(9, "Shayboniylar", "Shayboniyxon 1510-yilda qayerdagi jangda halok bo‘lgan?", ["Marv yaqinida", "Anqara yaqinida", "O‘tror yaqinida", "Talas yaqinida"], 0);
  add(9, "Shayboniylar", "XVI asr boshida Movarounnahrda temuriylar o‘rniga qaysi sulola hokimiyatga kelgan?", ["Shayboniylar", "Mang‘itlar", "Qo‘ng‘irotlar", "Ashtarxoniylar"], 0);
  add(9, "Ashtarxoniylar", "Ashtarxoniylar Buxoroda qaysi suloladan keyin hukmronlik qilgan?", ["Shayboniylardan keyin", "Temuriylardan oldin", "Mang‘itlardan keyin", "Saljuqiylardan keyin"], 0);
  add(9, "Buxoro amirligi", "Mang‘itlar Buxoroda qaysi yildan boshlab hokimiyatni egallagan?", ["1756-yildan", "1511-yildan", "1599-yildan", "1709-yildan"], 0);
  add(9, "Xiva xonligi", "Xiva xonligining tashkil topishi qaysi yil bilan bog‘lanadi?", ["1511-yil", "1428-yil", "1709-yil", "1756-yil"], 0);
  add(9, "Qo‘qon xonligi", "Qo‘qon xonligi qaysi yilda tashkil topgan?", ["1709-yilda", "1511-yilda", "1599-yilda", "1756-yilda"], 0);
  add(9, "Qo‘qon xonligi", "Qo‘qon xonligi qaysi yilda tugatilib, Rossiya imperiyasi tarkibiga qo‘shilgan?", ["1876-yilda", "1865-yilda", "1868-yilda", "1873-yilda"], 0);
  add(9, "Qoraqalpoqlar", "“Qirqqiz” dostoni qaysi xalqning qahramonlik eposi sifatida tanilgan?", ["Qoraqalpoq xalqining", "Qirg‘iz xalqining", "Qozoq xalqining", "Tojik xalqining"], 0);
  add(9, "Qoraqalpoqlar", "Jiyen Jirov qaysi yillarda yashagan?", ["1730–1784-yillarda", "1824–1878-yillarda", "1799–1880-yillarda", "1809–1870-yillarda"], 0);
  add(9, "Qoraqalpoqlar", "Ajiniyoz Qo‘siboy o‘g‘li qaysi yillarda yashagan?", ["1824–1878-yillarda", "1730–1784-yillarda", "1799–1880-yillarda", "1840–1900-yillarda"], 0);
  add(9, "Qoraqalpoqlar", "Berdaqning asl ismi qaysi javobda to‘g‘ri berilgan?", ["Berdimurod Qarg‘aboy o‘g‘li", "Kunxo‘ja Ibrohim", "Jiyen Jirov", "Ajiniyoz Qo‘siboy o‘g‘li"], 0);
  add(9, "Xiva xonligi", "Xiva xonligini keyingi davrlarda boshqargan sulolalardan biri qaysi?", ["Qo‘ng‘irotlar", "Somoniylar", "G‘aznaviylar", "Qoraxoniylar"], 0);
  add(9, "Buxoro amirligi", "Buxoro davlatida Mang‘itlar davrida hukmdor qanday unvon bilan atalgan?", ["Amir", "Xoqon", "Yabg‘u", "Atabek"], 0);
  add(9, "Qoraqalpoqlar", "Qoraqalpoq doston ijrochilari orasida qo‘biz jo‘rligida qahramonlik dostonlarini kuylaganlar kimlar?", ["Jirovlar", "Qissaxonlar", "Munajjimlar", "Naqqoshlar"], 0);
  add(9, "Qoraqalpoqlar", "Qoraqalpoq an’anaviy uylaridan biri qanday atalgan?", ["Qora uy (o‘tov)", "Koshk", "Karvonsaroy", "Rabod"], 0);
  add(9, "Xiva xonligi", "Xorazmda Safaviylar qo‘shini quvib chiqarilgach, 1511-yilda qaysi davlat tashkil topgan?", ["Xiva xonligi", "Qo‘qon xonligi", "Buxoro amirligi", "G‘aznaviylar davlati"], 0);
  add(9, "Shayboniylar", "Shayboniyxon Samarqandni egallagan yil qaysi javobda to‘g‘ri?", ["1501-yil", "1465-yil", "1511-yil", "1599-yil"], 0);

  window.QUESTION_BANK = items;
})();
