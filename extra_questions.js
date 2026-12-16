// Darslik mavzularini kengaytiruvchi savollar. To‘g‘ri javob har bir qatorda birinchi beriladi.
(() => {
  const add = (grade, topic, question, correct, wrong1, wrong2, wrong3, explanation = "") => {
    window.QUESTION_BANK.push({ grade, topic, question, options: [correct, wrong1, wrong2, wrong3], answerIndex: 0, explanation });
  };

  // 7-sinf: qadimgi va ilk o‘rta asrlar, 1–10.
  add(7, "Turmush tarzi", "Qadimgi va ilk o‘rta asrlarda vohalarda dehqonchilik rivoji ko‘proq nimaga bog‘liq bo‘lgan?", "Sug‘orish inshootlariga", "Dengiz baliqchiligiga", "Muzlik konlariga", "Okean savdosiga");
  add(7, "Turmush tarzi", "Choch tarixiy viloyati taxminan qaysi hududga to‘g‘ri keladi?", "Toshkent vohasiga", "Farg‘ona vodiysiga", "Xorazm vohasiga", "Qashqadaryo vohasiga");
  add(7, "Turmush tarzi", "Sog‘diylar tarixda qaysi faoliyati bilan ayniqsa tanilgan?", "Savdo va karvonchilik bilan", "Dengiz kemasozligi bilan", "Qutb ovchiligi bilan", "Konchilikni taqiqlagani bilan");
  add(7, "Turmush tarzi", "Buyuk ipak yo‘li asosan qaysi hududlar orasidagi aloqalarni kuchaytirgan?", "Sharq va G‘arb orasidagi", "Faqat Hindiston va Afrika orasidagi", "Faqat Shimoliy va Janubiy Amerika orasidagi", "Faqat Skandinaviya va Misr orasidagi");
  add(7, "Turmush tarzi", "Qadimgi Farg‘ona Xitoy manbalarida qaysi nom bilan tilga olingan?", "Davan", "Choch", "Sug‘d", "Parfiya");
  add(7, "Turmush tarzi", "Qadimgi Xorazm taraqqiyoti uchun qaysi tabiiy omil muhim bo‘lgan?", "Amudaryo suvi va sug‘orish", "Okean portlari", "Qalin tropik o‘rmonlar", "Doimiy qor qoplami");
  add(7, "Turmush tarzi", "Arxeologlar tarixni o‘rganishda asosan nimadan foydalanadilar?", "Moddiy manbalar va qazishmalardan", "Faqat zamonaviy xaritalardan", "Faqat og‘zaki taxminlardan", "Faqat ob-havo kuzatuvlaridan");
  add(7, "Turmush tarzi", "Afrasiob yodgorligi qaysi qadimiy shaharning xarobasi hisoblanadi?", "Samarqandning", "Buxoroning", "Xivaning", "Qo‘qonning");
  add(7, "Turmush tarzi", "Vohalarda aholi yashashi va xo‘jalik yuritishiga eng katta yordam bergan inshootlar qaysilar?", "Ariq va kanallar", "Mayoq va bandargohlar", "Tog‘ tunnellari", "Qor to‘siqlari");
  add(7, "Turmush tarzi", "Karvonlar uzoq yo‘llarda to‘xtab, dam oladigan va savdo qiladigan joy qanday atalgan?", "Karvonsaroy", "Rasadxona", "Qal’a minorasi", "Ziroat bog‘i");

  // 7-sinf: xioniylar, kidariylar va eftaliylar, 11–20.
  add(7, "Xioniylar va kidariylar", "Xioniylar va kidariylar qaysi davr tarixini o‘rganishda muhim o‘rin tutadi?", "IV–V asrlar tarixini", "VIII–IX asrlar tarixini", "XIII–XIV asrlar tarixini", "XVIII–XIX asrlar tarixini");
  add(7, "Eftaliylar", "Eftaliylar davlati kuchaygan davr qaysi asrlarga to‘g‘ri keladi?", "V–VI asrlarga", "I–II asrlarga", "IX–X asrlarga", "XV–XVI asrlarga");
  add(7, "Eftaliylar", "Eftaliylar davrida O‘rta Osiyo qaysi ikki yirik hudud o‘rtasidagi aloqalarda muhim bo‘lgan?", "Eron va Hindiston yo‘llari tutashgan hududda", "Amerika va Yevropa orasida", "Yaponiya va Avstraliya orasida", "Skandinaviya va Britaniya orasida");
  add(7, "Eftaliylar", "Eftaliylar bilan uzoq vaqt raqobat olib borgan davlatlardan biri qaysi?", "Sosoniylar Eroni", "Qadimgi Rim imperiyasi", "Angliya qirolligi", "Minglar Xitoy sulolasi");
  add(7, "Xioniylar va kidariylar", "Ilk o‘rta asrlarda Markaziy Osiyoda hukmdorlar va mahalliy hokimlar o‘rtasidagi kurashlar nimaga ta’sir ko‘rsatgan?", "Hududdagi siyosiy vaziyatga", "Okean oqimlariga", "Yevropa sanoat inqilobiga", "Amerika mustamlakalariga");
  add(7, "Eftaliylar", "Eftaliylar tarixini o‘rganishda qaysi manbalar yordam beradi?", "Yozma va arxeologik manbalar", "Faqat zamonaviy romanlar", "Faqat internet xaritalari", "Faqat xalq qo‘shiqlari");
  add(7, "Eftaliylar", "V–VI asrlarda O‘rta Osiyo shaharlarining rivojlanishiga nimalar yordam bergan?", "Hunarmandchilik va savdo", "Faqat dengiz baliqchiligi", "Faqat ko‘chmanchi ovchilik", "Temiryo‘l qurilishi");
  add(7, "Xioniylar va kidariylar", "Ilk o‘rta asr siyosiy tarixida qaysi jarayon ko‘p uchraydi?", "Qabilalar va davlatlar o‘rtasidagi ittifoq hamda kurashlar", "Barcha davlatlarning bitta parlamentga birlashishi", "Okean koloniyalarining tashkil topishi", "Sanoat fabrikalarining paydo bo‘lishi");
  add(7, "Eftaliylar", "Eftaliylar davrini qaysi keng tarixiy davr tarkibida o‘rganish mumkin?", "Ilk o‘rta asrlarda", "Yangi davrda", "Antik davrning eng qadimgi bosqichida", "XXI asrda");
  add(7, "Eftaliylar", "Eftaliylar haqidagi ma’lumotlar qaysi hudud tarixini yoritadi?", "O‘rta Osiyo tarixini", "Janubiy Amerika tarixini", "Shimoliy Yevropa tarixini", "Avstraliya tarixini");

  // 7-sinf: Turk xoqonligi va mahalliy hokimliklar, 21–30.
  add(7, "Turk xoqonligi", "Turk xoqonligi qaysi asrda vujudga kelgan?", "VI asrda", "III asrda", "IX asrda", "XIV asrda");
  add(7, "Turk xoqonligi", "Turk xoqonligida oliy hukmdor qanday atalgan?", "Xoqon", "Amir", "Sulton", "Rais");
  add(7, "G‘arbiy Turk xoqonligi", "Turk xoqonligi Sharqiy va G‘arbiy qismlarga qaysi yilda bo‘lingan?", "603-yilda", "552-yilda", "751-yilda", "999-yilda");
  add(7, "G‘arbiy Turk xoqonligi", "G‘arbiy Turk xoqonligi tarkibidagi “o‘n o‘q” atamasi nimani anglatgan?", "O‘nta qabila birlashmasini", "O‘nta shahar devorini", "O‘nta savdo kemasini", "O‘nta soliq turini");
  add(7, "G‘arbiy Turk xoqonligi", "Suyob shahri qaysi davlatning muhim markazlaridan bo‘lgan?", "G‘arbiy Turk xoqonligining", "Somoniylar davlatining", "G‘aznaviylar davlatining", "Xiva xonligining");
  add(7, "Mahalliy hokimliklar", "Ilk o‘rta asrlardagi mahalliy hokimliklar ko‘pincha qayerda shakllangan?", "Vohalar va shaharlar atrofida", "Okean orollarida", "Muzliklar ichida", "Sahrodan tashqaridagi dengizlarda");
  add(7, "Mahalliy hokimliklar", "Mahalliy hokimlar aholi hayotida asosan qanday vazifalarni bajargan?", "Hududni boshqarish va mudofaani tashkil etish", "Dengiz kemalarini boshqarish", "Zamonaviy parlamentni tuzish", "Chet el valyutasini chiqarish");
  add(7, "Harbiy san’at", "Ilk o‘rta asr qo‘shinlarida tezkor harakatlanishda qaysi kuch muhim bo‘lgan?", "Otliq qo‘shin", "Dengiz floti", "Havo kuchlari", "Zirhli poyezdlar");
  add(7, "Harbiy san’at", "Qal’alar va mudofaa devorlari qanday maqsadga xizmat qilgan?", "Shahar va aholini himoya qilishga", "Daryo oqimini to‘xtatishga", "Savdo karvonlarini yo‘qotishga", "Ekin maydonlarini suvdan uzishga");
  add(7, "Madaniy hayot", "Ilk o‘rta asr shaharlari qaysi faoliyatlarning markazi bo‘lgan?", "Hunarmandchilik, savdo va madaniyatning", "Faqat dengiz ovining", "Faqat chorvani qishlatishning", "Faqat harbiy mashqlarning");

  // 7-sinf: arablar, islom va VIII asr voqealari, 31–40.
  add(7, "Arablar davri", "Qutayba ibn Muslim qaysi xalifalik nomidan Movarounnahrga yurish qilgan?", "Arab xalifaligi nomidan", "Vizantiya nomidan", "Xitoy imperiyasi nomidan", "Rim respublikasi nomidan");
  add(7, "Arablar davri", "Movarounnahr atamasi arabcha qanday ma’noni bildiradi?", "Daryoning narigi tomonidagi yerlarni", "Tog‘lar ortidagi dengizni", "Shimoliy o‘rmonlar o‘lkasini", "Qumli orollarni");
  add(7, "Arablar davri", "Talas jangida arablar qo‘shiniga qarshi kimlar jang qilgan?", "Xitoy Tan sulolasi qo‘shinlari", "Rim legionlari", "Mo‘g‘ul qo‘shinlari", "Usmonli qo‘shinlari");
  add(7, "Arablar davri", "Talas jangida qarluqlar qaysi tomonga yordam bergan?", "Arablar tomoniga", "Xitoy tomoniga", "Vizantiya tomoniga", "Mo‘g‘ullar tomoniga");
  add(7, "Islom dinining yoyilishi", "Islom dini Movarounnahrda qaysi asrda keng yoyila boshlagan?", "VIII asrda", "V asrda", "XII asrda", "XVII asrda");
  add(7, "Islom dinining yoyilishi", "Yangi din va madaniyatning yoyilishi jamiyat hayotida qaysi sohalarga ta’sir qilgan?", "Ta’lim, yozuv va madaniyatga", "Faqat iqlimga", "Faqat tog‘larning balandligiga", "Faqat dengiz sathiga");
  add(7, "Islom dinining yoyilishi", "Arab yozuvi va ilmiy an’analarining yoyilishi qaysi jarayonga yordam berdi?", "Ilm-fan va yozma madaniyat taraqqiyotiga", "Shaharlarning butunlay yo‘qolishiga", "Sug‘orishning tugashiga", "Savdo yo‘llarining bekilishiga");
  add(7, "Arablar davri", "Talas jangi qaysi daryo nomi bilan bog‘liq?", "Talas daryosi bilan", "Nil daryosi bilan", "Volga daryosi bilan", "Dunay daryosi bilan");
  add(7, "Arablar davri", "VIII asrda Movarounnahrga yurishlar mahalliy aholining qanday munosabatiga sabab bo‘lgan?", "Qarshilik va kurashlarga", "Faqat dengiz sayohatlariga", "Amerikaga ko‘chishga", "Sanoat korxonalarini qurishga");
  add(7, "Madaniy hayot", "Ilk o‘rta asrlarda turli xalqlar va dinlar o‘zaro aloqasi nimani kuchaytirgan?", "Madaniy almashinuvni", "Okeanlar qurishini", "Qish faslining uzayishini", "Tog‘larning ko‘chishini");

  // 7-sinf: qarluqlar, o‘g‘uzlar, tohiriylar, somoniylar, 41–50.
  add(7, "Qarluqlar va o‘g‘uzlar", "Qarluqlar davlati kuchaygan hududlardan biri qaysi?", "Yettisuv va Movarounnahr atrofidagi hududlar", "Britaniya orollari", "Misr deltasi", "Skandinaviya yarimoroli");
  add(7, "Qarluqlar va o‘g‘uzlar", "O‘g‘uzlar davlatining markazi qaysi shahar edi?", "Yangikent", "Suyob", "Hirot", "G‘azna");
  add(7, "Qarluqlar va o‘g‘uzlar", "O‘g‘uzlar tarixida muhim bo‘lgan Sirdaryo qaysi hududdan oqadi?", "O‘rta Osiyodan", "Markaziy Afrikadan", "Janubiy Amerikadan", "G‘arbiy Yevropadan");
  add(7, "Tohiriylar", "Tohiriylar sulolasi asosan qaysi hududda hukmronlik qilgan?", "Xurosonda", "Misrda", "Hindiston janubida", "Kichik Osiyoda");
  add(7, "Tohiriylar", "Tohiriylar davlatining tashkil topishi qaysi asrga to‘g‘ri keladi?", "IX asrga", "V asrga", "XII asrga", "XVII asrga");
  add(7, "Somoniylar", "Ismoil Somoniy qaysi davlatni mustahkamlash bilan mashhur?", "Somoniylar davlatini", "G‘aznaviylar davlatini", "Xiva xonligini", "Chig‘atoy ulusini");
  add(7, "Somoniylar", "Somoniylar davlatida Buxoro qanday vazifani bajargan?", "Poytaxt va yirik madaniy markaz bo‘lgan", "Dengiz porti bo‘lgan", "Xitoy bilan chegara qal’asi bo‘lgan", "Faqat ko‘chmanchilar qarorgohi bo‘lgan");
  add(7, "Somoniylar", "Somoniylar davrida shaharlar rivojiga nimalar turtki bo‘lgan?", "Savdo, hunarmandchilik va dehqonchilik", "Faqat uzoq dengiz urushlari", "Temiryo‘l va avtomobil yo‘llari", "Sanoat elektr stansiyalari");
  add(7, "Somoniylar", "Ismoil Somoniy maqbarasi qaysi shaharda joylashgan?", "Buxoroda", "Samarqandda", "Urganchda", "Andijonda");
  add(7, "Somoniylar", "Somoniylar davri qaysi jihati bilan ham muhim?", "Fors-tojik va turkiy yozma madaniyat yuksalishi bilan", "Qit’alararo aviatsiya paydo bo‘lishi bilan", "Dengiz koloniyalari tuzilishi bilan", "Zamonaviy sanoat rivoji bilan");

  // 7-sinf: sulolalar va ilm-fan, 51–60.
  add(7, "G‘aznaviylar", "G‘aznaviylar sulolasi nomi qaysi shahar nomidan olingan?", "G‘azna shahridan", "Buxoro shahridan", "Suyob shahridan", "Kesh shahridan");
  add(7, "G‘aznaviylar", "Mahmud G‘aznaviy qaysi sulolaning mashhur hukmdori bo‘lgan?", "G‘aznaviylar sulolasining", "Somoniylar sulolasining", "Mang‘itlar sulolasining", "Temuriylar sulolasining");
  add(7, "Qoraxoniylar", "Qoraxoniylar davlatida turkiy til va madaniyat qanday mavqega ega bo‘la boshlagan?", "Davlat va adabiy hayotda kengroq qo‘llangan", "Butunlay taqiqlangan", "Faqat dengiz savdosida ishlatilgan", "Faqat harbiy buyruqlarda bekor qilingan");
  add(7, "Qoraxoniylar", "Mahmud Koshg‘ariyning asari qaysi soha uchun muhim manba hisoblanadi?", "Turkiy tillar va xalqlar tarixi uchun", "Dengiz navigatsiyasi uchun", "Rim huquqi uchun", "Yevropa sanoati uchun");
  add(7, "Saljuqiylar", "Saljuqiylar sulolasi dastlab qaysi xalq bilan bog‘liq?", "O‘g‘uz turklari bilan", "Arab dengizchilari bilan", "Slavyan qabilalari bilan", "Qadimgi Misr ruhoniylari bilan");
  add(7, "Saljuqiylar", "Saljuqiylar davlati kengaygan sari qaysi jihat muhim bo‘lib borgan?", "Hududlarni boshqarish va markaziy hokimiyat", "Okean orollarini xaritalash", "Fabrikalar tarmog‘ini qurish", "Amerika bilan savdo qilish");
  add(7, "Ilm-fan va madaniyat", "Al-Xorazmiy faoliyat yuritgan yirik ilmiy markazlardan biri qaysi edi?", "Bag‘doddagi Bayt ul-hikma", "Rimdagi Kolizey", "Afinadagi port", "London qirollik jamiyati");
  add(7, "Ilm-fan va madaniyat", "Ahmad Farg‘oniy qaysi asr olimi hisoblanadi?", "IX asr olimi", "V asr olimi", "XIII asr olimi", "XVIII asr olimi");
  add(7, "Ilm-fan va madaniyat", "Abu Rayhon Beruniy qaysi fanlar bilan shug‘ullangan?", "Astronomiya, geografiya va tabiiy fanlar bilan", "Faqat dengiz muhandisligi bilan", "Faqat musiqa ijrochiligi bilan", "Faqat harbiy qurilish bilan");
  add(7, "Ilm-fan va madaniyat", "O‘rta asr madrasalari asosan qanday vazifani bajargan?", "Ta’lim va ilm o‘rgatish vazifasini", "Faqat boj yig‘ish vazifasini", "Faqat ot boqish vazifasini", "Faqat harbiy lager vazifasini");

  // 7-sinf: Xorazmshohlar, etnik jarayonlar va madaniyat, 61–80.
  add(7, "Xorazmshohlar", "Xorazmshohlar davlatining poytaxtlaridan biri qaysi shahar bo‘lgan?", "Urganch", "G‘azna", "Suyob", "Tura");
  add(7, "Xorazmshohlar", "Muhammad Xorazmshoh davrida davlat hududi qaysi jihati bilan ajralib turgan?", "Kengayib, yirik saltanatga aylangani bilan", "Faqat bitta voha bilan cheklangani bilan", "Dengiz orollaridan tuzilgani bilan", "Yevropa shaharlarini boshqargani bilan");
  add(7, "Xorazmshohlar", "Chingizxon Xorazmshohga dastlab qanday aloqalarni taklif qilgan?", "Savdo va elchilik aloqalarini", "Harbiy ittifoqni Hindistonga qarshi", "Dengiz flotini birlashtirishni", "Xitoy taxtini topshirishni");
  add(7, "Xorazmshohlar", "O‘tror voqeasi mo‘g‘ullar yurishiga qaysi jihatdan ta’sir ko‘rsatgan?", "Mojaro va urush uchun bahona bo‘lgan", "Sulhni mustahkamlagan", "Xorazmni mo‘g‘ullardan himoya qilgan", "Savdo yo‘llarini butunlay ochgan");
  add(7, "Xorazmshohlar", "Muhammad Xorazmshoh mudofaa ishlarida qaysi muammoga duch kelgan?", "Qo‘shin kuchlarini yagona reja asosida birlashtirish qiyin bo‘lgan", "Dengiz floti bo‘lmagan", "Havo kuchlari yetishmagan", "Temiryo‘llar qurilmagan");
  add(7, "Xorazmshohlar", "Xorazmshohlar davrida davlat boshqaruvining markazida kim turgan?", "Xorazmshoh hukmdor", "Shahar hunarmandlari kengashi", "Dengiz admirali", "Saylangan prezident");
  add(7, "Etnik jarayonlar", "O‘zbek xalqining shakllanishi qanday tarixiy jarayon?", "Uzoq davom etgan etnik jarayon", "Bir yilda yakunlangan voqea", "Faqat bitta jang natijasi", "Faqat bir sulola qarori");
  add(7, "Etnik jarayonlar", "Turon xalqlari tarixining o‘zaro bog‘liqligiga nima sabab bo‘lgan?", "Yaqin hudud, til va madaniy aloqalar", "Okean orqali ajralganlik", "Bir-biri bilan aloqasiz yashaganlik", "Faqat zamonaviy transport");
  add(7, "Ta’lim", "IX–XII asrlarda ta’limning muhim muassasalaridan biri qaysi?", "Madrasa", "Fabrika", "Temiryo‘l vokzali", "Port ma’muriyati");
  add(7, "Madaniy hayot", "O‘rta asrlarda me’morchilik yuksalganini qaysi inshootlar ko‘rsatadi?", "Masjid, madrasa va maqbaralar", "Aeroport va metro bekatlari", "Zamonaviy zavodlar", "Dengiz mayoqlari");
  add(7, "Madaniy hayot", "Samarqand, Buxoro va Urganch kabi shaharlar qanday markazlar bo‘lgan?", "Savdo va madaniyat markazlari", "Faqat dengiz portlari", "Faqat ovchilik qarorgohlari", "Faqat ko‘chmanchi yaylovlar");
  add(7, "Ilm-fan va madaniyat", "Al-Xorazmiyning ilmiy merosi qaysi sohaning taraqqiyotiga katta ta’sir ko‘rsatgan?", "Matematika", "Dengiz biologiyasi", "Avtomobilsozlik", "Radioaloqa");
  add(7, "Ilm-fan va madaniyat", "Ahmad Farg‘oniy asarlari asosan qaysi bilim sohasi bilan bog‘liq?", "Osmon jismlari va astronomiya bilan", "Huquqshunoslik bilan", "Dramaturgiya bilan", "Harbiy kemasozlik bilan");
  add(7, "Ilm-fan va madaniyat", "Beruniy “Hindiston” asarida asosan qaysi hudud xalqlari va bilimlarini o‘rgangan?", "Hindistonni", "Misrni", "Skandinaviyani", "Yaponiyani");
  add(7, "Ilm-fan va madaniyat", "Ibn Sino tibbiyotga oid qaysi mashhur asarni yozgan?", "“Qonun fit-tibb”ni", "“Qutadg‘u bilig”ni", "“Devonu lug‘otit-turk”ni", "“Boburnoma”ni");
  add(7, "Ilm-fan va madaniyat", "Abu Nasr Forobiy qaysi yo‘nalishlarda tanilgan?", "Falsafa, mantiq va ilmiy tafakkurda", "Dengiz janglarida", "Zamonaviy fizikada", "Sanoat dizaynida");
  add(7, "Madaniy hayot", "Xalq og‘zaki ijodi tarixni o‘rganishda qanday manba bo‘la oladi?", "Jamiyat xotirasi va qarashlarini aks ettiradi", "Faqat iqlimni o‘lchaydi", "Faqat soliq miqdorini belgilaydi", "Faqat shahar xaritasini beradi");
  add(7, "Xorazmshohlar", "Xorazmshohlar davrida sug‘orma dehqonchilikning ahamiyati nimada edi?", "Xo‘jalik va aholi turmushini ta’minlashda", "Dengiz savdosini boshqarishda", "Muzliklarni kengaytirishda", "Cho‘lni okeanga aylantirishda");
  add(7, "Madaniy hayot", "Ilm-fan rivojida tarjima va turli xalqlar bilimini o‘rganish qanday rol o‘ynagan?", "Yangi ilmiy g‘oyalarning tarqalishiga yordam bergan", "Barcha kitoblarni yo‘q qilgan", "Ta’limni butunlay to‘xtatgan", "Savdoni taqiqlagan");
  add(7, "Etnik jarayonlar", "Darslikda “o‘zbek” atamasining tarixiy shakllanishi qaysi mavzu bilan bog‘langan?", "O‘zbek xalqining etnik shakllanishi bilan", "Faqat XX asr sanoati bilan", "Faqat dengiz sayohatlari bilan", "Faqat zamonaviy sport bilan");

  // 8-sinf: mo‘g‘ullar istilosi va Jaloliddin, 1–20.
  add(8, "Xorazmshohlar va mo‘g‘ullar", "Chingizxon qo‘shinlari Xorazmshohlar davlatiga qarshi yurishda qaysi yo‘nalishdan kirib kelgan?", "Sharqdan, Movarounnahr tomondan", "G‘arbdan, Atlantika okeanidan", "Janubdan, Hind okeanidan", "Shimoldan, Boltiq dengizidan");
  add(8, "Xorazmshohlar va mo‘g‘ullar", "O‘tror hokimi Inolchiqning boshqa nomi qaysi?", "G‘oyirxon", "Temur Malik", "Mahmud Yalavoch", "To‘g‘rulbek");
  add(8, "Xorazmshohlar va mo‘g‘ullar", "Mo‘g‘ullar 1220-yilda qaysi yirik shaharlarni egallagan?", "Buxoro va Samarqandni", "Hirot va Dehlini", "Bag‘dod va Qohirani", "Rim va Konstantinopolni");
  add(8, "Xorazmshohlar va mo‘g‘ullar", "Mo‘g‘ullar istilosi shahar xo‘jaligiga qanday zarar yetkazgan?", "Aholi, hunarmandchilik va sug‘orish tizimiga katta talafot yetkazgan", "Yangi aeroportlar qurgan", "Sanoat ishlab chiqarishini oshirgan", "Dengiz flotini kuchaytirgan");
  add(8, "Xorazmshohlar va mo‘g‘ullar", "Temur Malik mo‘g‘ullarga qarshi qaysi shahar mudofaasida jasorat ko‘rsatgan?", "Xo‘jandda", "G‘aznada", "Hirotda", "Keshda");
  add(8, "Jaloliddin Manguberdi", "Jaloliddin Manguberdi kimning o‘g‘li edi?", "Muhammad Xorazmshohning", "Amir Temurning", "Chingizxonning", "Husayn Boyqaroning");
  add(8, "Jaloliddin Manguberdi", "Jaloliddin Manguberdi mo‘g‘ullarga qarshi kurashda qaysi fazilati bilan tanilgan?", "Jasur sarkarda va vatan himoyachisi sifatida", "Dengiz sayyohi sifatida", "Savdo elchisi sifatida", "Rassom sifatida");
  add(8, "Jaloliddin Manguberdi", "Jaloliddin Sind daryosidan o‘tgach qaysi hududga borgan?", "Hindiston tomonga", "Rim tomonga", "Xitoy dengizi tomonga", "Skandinaviya tomonga");
  add(8, "Jaloliddin Manguberdi", "Jaloliddin Manguberdi Xorazmshohlar davlatini tiklash yo‘lida qaysi hududlarda kurash olib borgan?", "Eron va Ozarbayjon atrofida", "Amerika qit’asida", "Yaponiya orollarida", "Shimoliy Afrikada");
  add(8, "Jaloliddin Manguberdi", "Jaloliddin Manguberdi xotirasi O‘zbekistonda qaysi qadriyatni ifodalaydi?", "Vatanga sadoqat va jasoratni", "Faqat savdo bojlarini", "Faqat dehqonchilik usullarini", "Dengizchilik an’analarini");
  add(8, "Chig‘atoy ulusi", "Chig‘atoy ulusining tarkibiga Movarounnahr bilan birga qaysi hududlar kirgan?", "Yettisuv va Sharqiy Turkistonning bir qismi", "Faqat Misr va Suriya", "Faqat Hindiston janubi", "Faqat Sharqiy Yevropa");
  add(8, "Chig‘atoy ulusi", "Mo‘g‘ullar davrida Movarounnahr boshqaruvida Mahmud Yalavoch qanday vazifa bajargan?", "Ma’muriy boshqaruv vakili bo‘lgan", "Xorazmshohlar taxtini egallagan", "Dengiz flotini boshqargan", "Temuriylar rasadxonasini qurgan");
  add(8, "Chig‘atoy ulusi", "Mo‘g‘ullar istilosidan keyin iqtisodiy hayotni tiklash uchun qaysi soha muhim bo‘lgan?", "Sug‘orish va dehqonchilikni tiklash", "Dengiz portlarini qurish", "Avtomobil yo‘llarini qurish", "Havo qatnovini ochish");
  add(8, "Chig‘atoy ulusi", "Chig‘atoy ulusi nomi kimning nomidan olingan?", "Chingizxonning o‘g‘li Chig‘atoydan", "Amir Temurning o‘g‘li Shohruxdan", "Somoniy hukmdori Ismoildan", "Saljuq sultoni To‘g‘ruldan");
  add(8, "Chig‘atoy ulusi", "Mo‘g‘ul hukmronligi davrida mahalliy aholining asosiy mashg‘ulotlaridan biri nima bo‘lib qolgan?", "Dehqonchilik", "Okean kemachiligi", "Qutb ovchiligi", "Avtomobilsozlik");
  add(8, "Xorazmshohlar va mo‘g‘ullar", "Mo‘g‘ullar istilosida yirik shaharlar mudofaasi qanday ahamiyatga ega bo‘lgan?", "Bosqinchilar yurishini sekinlatgan va qarshilikni ko‘rsatgan", "Urushni darhol tugatgan", "Dengiz yo‘lini ochgan", "Yangi davlat tuzgan");
  add(8, "Jaloliddin Manguberdi", "Jaloliddinning Hindistonga o‘tishida qaysi daryo muhim bo‘lgan?", "Sind daryosi", "Nil daryosi", "Dunay daryosi", "Volga daryosi");
  add(8, "Xorazmshohlar va mo‘g‘ullar", "Xorazmshohlar davlatining inqiroziga qanday omillar ta’sir qilgan?", "Ichki nizolar va tashqi bosqin", "Faqat dengiz bo‘ronlari", "Faqat sanoat inqilobi", "Faqat yangi pul islohoti");
  add(8, "Chig‘atoy ulusi", "Ulus atamasi mo‘g‘ullar davrida nimani anglatgan?", "Sulola vakiliga berilgan hudud va ulushni", "Faqat savdo rastasini", "Harbiy kiyim turini", "Dengiz kemasini");
  add(8, "Jaloliddin Manguberdi", "Jaloliddin Manguberdi nomi qaysi davlat mukofotiga berilgan?", "“Jaloliddin Manguberdi” ordeniga", "“Amir Temur” medali bilan bir xil nomga", "“Beruniy” fan mukofotiga", "“Buyuk ipak yo‘li” kubogiga");

  // 8-sinf: Amir Temur va davlat boshqaruvi, 21–40.
  add(8, "Amir Temur", "Amir Temur qaysi urug‘ va qabila muhitida voyaga yetgan?", "Barloslar orasida", "Qipchoqlar orasida", "O‘g‘uzlar orasida", "Sosoniylar orasida");
  add(8, "Amir Temur", "Amir Temur hokimiyatni mustahkamlashni qaysi shahardan turib amalga oshirgan?", "Samarqanddan", "Dehlidan", "Bag‘doddan", "Toshkentdan");
  add(8, "Amir Temur", "Amir Temur davlatining asosiy hududi qaysi o‘lka edi?", "Movarounnahr", "Skandinaviya", "Janubiy Amerika", "G‘arbiy Afrika");
  add(8, "Amir Temur", "Amir Temur davlati boshqaruvida markazlashgan hokimiyat nima uchun muhim bo‘lgan?", "Hududlar va qo‘shinni yagona tartibda boshqarish uchun", "Savdoni butunlay to‘xtatish uchun", "Shaharlarni bo‘shatish uchun", "Dengiz flotini bekor qilish uchun");
  add(8, "Amir Temur", "Amir Temur qo‘shinida tartib va intizomni ta’minlash uchun nima qo‘llangan?", "Harbiy nizom va qat’iy boshqaruv", "Tasodifiy yig‘inlar", "Faqat savdogarlar qarori", "Faqat shahar oqsoqollari saylovi");
  add(8, "Amir Temur", "Amir Temur davrida Samarqand qanday maqomga ega bo‘lgan?", "Saltanat poytaxti va yirik markaz", "Dengiz porti", "Faqat chegara qal’asi", "Ko‘chmanchilar mavsumiy qarorgohi");
  add(8, "Amir Temur", "Amir Temur davrida savdo yo‘llarini himoya qilish nimaga xizmat qilgan?", "Karvonlar va shaharlar o‘rtasidagi aloqalarni rivojlantirishga", "Savdoni yo‘qotishga", "Sug‘orishni to‘xtatishga", "Aholini ko‘chishga majburlashga");
  add(8, "Amir Temur", "Amir Temur 1391 va 1395-yillardagi yurishlarda kimga qarshi kurashgan?", "To‘xtamishga", "Boyazidga", "Chingizxonga", "Shayboniyxonga");
  add(8, "Amir Temur", "1402-yilgi Anqara jangida Amir Temur qaysi davlat hukmdoriga qarshi chiqqan?", "Usmonli davlatining sultoni Boyazidga", "Misr fir’avniga", "Xitoy imperatoriga", "Saljuqiy sultoniga");
  add(8, "Amir Temur", "Amir Temur vafot etganida qaysi yurishga ketayotgan edi?", "Xitoy tomonga yurishga", "Hind okeani bo‘ylab safarga", "Rimni egallashga", "Misrga dengiz yo‘li bilan borishga");
  add(8, "Amir Temur", "Amir Temurning “Kuch — adolatda” degan qarashi qaysi mavzuga taalluqli?", "Davlat boshqaruvi va odil hukmronlikka", "Dengiz savdosiga", "Harbiy kiyimga", "Dehqonchilik hosiliga");
  add(8, "Amir Temur", "Temuriylar davrida davlat boshqaruviga oid mashhur asarlardan biri qaysi?", "“Temur tuzuklari”", "“Qutadg‘u bilig”", "“Hindiston”", "“Devonu lug‘otit-turk”");
  add(8, "Iqtisodiy hayot", "Amir Temur davrida obodonlashtirish ishlari qaysi sohalarga ta’sir ko‘rsatgan?", "Shaharsozlik, bog‘dorchilik va sug‘orishga", "Faqat dengizchilikka", "Faqat qutb savdosiga", "Faqat temiryo‘lga");
  add(8, "Iqtisodiy hayot", "Temuriylar davrida hunarmandlar va ustalar nima uchun muhim bo‘lgan?", "Shahar xo‘jaligi va qurilishlarni rivojlantirgani uchun", "Faqat qo‘shinlarni tarqatgani uchun", "Savdo yo‘llarini yopgani uchun", "Dehqonchilikni bekor qilgani uchun");
  add(8, "Iqtisodiy hayot", "Karvon savdosining rivoji qaysi xizmatlarga ehtiyoj tug‘dirgan?", "Bozor, rabot va karvonsaroylarga", "Aeroport va metroga", "Dengiz mayoq va portlariga", "Elektr stansiyalariga");
  add(8, "Amir Temur", "Amir Temur davlati kengaygach, hukmdorlar oldida qanday vazifa turgan?", "Keng hududlarni boshqarish va himoya qilish", "Barcha shaharlarni tark etish", "Savdoni taqiqlash", "Aholini faqat ko‘chmanchi qilish");
  add(8, "Temuriylar", "Temuriylar sulolasi qaysi hukmdor nomidan ataladi?", "Amir Temurdan", "Chig‘atoydan", "Ismoil Somoniydan", "Abulxayrxondan");
  add(8, "Temuriylar", "Temuriylar davrida Hirot qaysi sohaning yirik markaziga aylangan?", "Adabiyot va san’atning", "Dengizchilikning", "Avtomobilsozlikning", "Qutb tadqiqotlarining");
  add(8, "Temuriylar", "Temuriylar davlatida hukmdorlar va olimlar o‘rtasidagi homiylik nimaga yordam bergan?", "Ilm-fan va san’at rivojiga", "Kitoblarning yo‘qolishiga", "Savdoning taqiqlanishiga", "Maktablarning yopilishiga");
  add(8, "Amir Temur", "Sohibqiron unvoni tarixda kimga nisbatan keng qo‘llanadi?", "Amir Temurga", "Jaloliddin Manguberdiga", "Mahmud G‘aznaviyga", "Abulxayrxonga");

  // 8-sinf: Ulug‘bek, Husayn Boyqaro, Navoiy va madaniyat, 41–60.
  add(8, "Temuriylar", "Mirzo Ulug‘bekning otasi kim edi?", "Shohrux Mirzo", "Amir Temur", "Husayn Boyqaro", "Zahiriddin Bobur");
  add(8, "Temuriylar", "Mirzo Ulug‘bek Samarqandda qanday muassasalarni rivojlantirgan?", "Madrasalar va rasadxonani", "Dengiz portlarini", "Zamonaviy universitet kampuslarini", "Sanoat zavodlarini");
  add(8, "Temuriylar", "Ulug‘bek rasadxonasida astronomlar nimani kuzatgan?", "Yulduz va sayyoralar harakatini", "Dengiz oqimlarini", "Yer osti konlarini", "O‘rmon hayvonlarini");
  add(8, "Temuriylar", "Ulug‘bekning astronomik jadvallarida nimalar hisoblab chiqilgan?", "Yulduzlarning joylashuvi va harakati", "Soliq va boj stavkalari", "Harbiy kiyim o‘lchamlari", "Karvonlar soni");
  add(8, "Temuriylar", "Mirzo Ulug‘bek qaysi shaharda madrasalar qurdirgan?", "Samarqandda", "Marvda", "Xivada", "Qo‘qonda");
  add(8, "Temuriylar", "Ulug‘bekning ilmiy faoliyati qaysi davr tarixiga tegishli?", "XV asrga", "IX asrga", "XIII asrga", "XVIII asrga");
  add(8, "Temuriylar", "Husayn Boyqaro hukmronligi davrida qaysi shahar adabiy muhit markazi bo‘lgan?", "Hirot", "Tura", "Yangikent", "O‘tror");
  add(8, "Navoiy va madaniyat", "Alisher Navoiy qaysi tilda ijod qilishni yuksak darajaga ko‘targan?", "Turkiy (chig‘atoy) tilida", "Lotin tilida", "Qadimgi yunon tilida", "Xitoy tilida");
  add(8, "Navoiy va madaniyat", "Alisher Navoiy qaysi hukmdor saroyida xizmat qilgan?", "Husayn Boyqaro saroyida", "Chingizxon saroyida", "Ismoil Somoniy saroyida", "Abulxayrxon saroyida");
  add(8, "Navoiy va madaniyat", "Alisher Navoiy “Xamsa”sini qaysi yillarda yaratgan?", "1483–1485-yillarda", "1402–1405-yillarda", "1501–1510-yillarda", "1526–1530-yillarda");
  add(8, "Navoiy va madaniyat", "Navoiy ijodida qaysi g‘oyalar muhim o‘rin tutadi?", "Adolat, ma’rifat va insonparvarlik", "Faqat dengiz janglari", "Faqat soliq yig‘ish", "Faqat savdo bojlarini oshirish");
  add(8, "Navoiy va madaniyat", "Husayn Boyqaro va Alisher Navoiy munosabati nimaga yordam bergan?", "Hirotda adabiyot va san’atning ravnaqiga", "Samarqand rasadxonasining yopilishiga", "Savdo yo‘llarining uzilishiga", "Xorazm mudofaasining tugashiga");
  add(8, "Temuriylar", "Temuriylar davrida Hirot va Samarqand qanday shaharlar bo‘lgan?", "Ilm-fan va madaniyat markazlari", "Faqat harbiy lagerlar", "Dengiz portlari", "Sanoat konlari");
  add(8, "Temuriylar", "Temuriylar davrida miniatyura san’ati qaysi yo‘nalishda rivojlangan?", "Kitoblarni bezash va tasviriy san’atda", "Dengiz xaritalarini chizishda", "Avtomobil dizaynida", "Temiryo‘l qurilishida");
  add(8, "Temuriylar", "Temuriylar me’morchiligida ko‘p uchraydigan inshootlar qaysi?", "Madrasa, masjid va maqbaralar", "Aeroport va ko‘priklar", "Mayoq va bandargohlar", "Zavod va elektr stansiyalar");
  add(8, "Temuriylar", "Gur Amir maqbarasi qaysi shahar bilan bog‘liq?", "Samarqand bilan", "Andijon bilan", "Toshkent bilan", "Urganch bilan");
  add(8, "Temuriylar", "Amir Temur davrida bunyod etilgan Bibixonim masjidi qaysi shaharda?", "Samarqandda", "Buxoroda", "Xivada", "Qo‘qonda");
  add(8, "Navoiy va madaniyat", "“Boburnoma” asarining muallifi kim?", "Zahiriddin Muhammad Bobur", "Alisher Navoiy", "Mirzo Ulug‘bek", "Husayn Boyqaro");
  add(8, "Navoiy va madaniyat", "Bobur qaysi sulolaga asos solgan?", "Boburiylar sulolasiga", "Somoniylar sulolasiga", "G‘aznaviylar sulolasiga", "Mang‘itlar sulolasiga");
  add(8, "Temuriylar", "Temuriylar davridagi Ikkinchi Renessans tushunchasi nimani anglatadi?", "Ilm-fan, adabiyot va san’atning yuksalishini", "Faqat siyosiy urushlarni", "Faqat soliqlar ko‘payishini", "Faqat ko‘chmanchi hayotni");

  // 9-sinf: Shayboniylar va Buxoro xonligi, 1–20.
  add(9, "Shayboniylar", "Muhammad Shayboniyxon qaysi sulolaga asos solgan?", "Shayboniylar sulolasiga", "Ashtarxoniylar sulolasiga", "Mang‘itlar sulolasiga", "Qo‘ng‘irotlar sulolasiga");
  add(9, "Shayboniylar", "Shayboniyxonning Movarounnahrni egallashi qaysi tarixiy davr boshiga to‘g‘ri keladi?", "XVI asr boshiga", "XIII asr boshiga", "XVII asr oxiriga", "XIX asr o‘rtasiga");
  add(9, "Shayboniylar", "Shayboniyxon 1507-yilda qaysi yirik shaharni egallagan?", "Hirotni", "Toshkentni", "Qo‘qonni", "O‘trorni");
  add(9, "Shayboniylar", "Shayboniyxonning 1510-yildagi mag‘lubiyati qaysi davlat hukmdori bilan bog‘liq?", "Safaviylar hukmdori Shoh Ismoil bilan", "Usmonli sultoni Boyazid bilan", "Xitoy imperatori bilan", "Mo‘g‘ul xoni Chig‘atoy bilan");
  add(9, "Shayboniylar", "Shayboniylar davrida Buxoro qaysi maqomga ega bo‘la boshlagan?", "Siyosiy markaz va poytaxtga", "Dengiz portiga", "Faqat chegara qal’asiga", "Ko‘chmanchi yaylovga");
  add(9, "Shayboniylar", "Abdullaxon II hukmronligi davrida qaysi jarayon kuchaygan?", "Markaziy hokimiyatni mustahkamlash", "Barcha shaharlarni mustaqil qilish", "Dengiz flotini tuzish", "Xonliklarni butunlay tugatish");
  add(9, "Shayboniylar", "Abdullaxon II qaysi shaharda katta madrasa qurdirgan?", "Buxoroda", "Andijonda", "Marvda", "O‘trorda");
  add(9, "Shayboniylar", "XVI asrda Buxoro xonligining iqtisodiy hayotida qaysi tarmoq muhim bo‘lgan?", "Sug‘orma dehqonchilik", "Okean kemasozligi", "Aviatsiya", "Avtomobilsozlik");
  add(9, "Shayboniylar", "Shayboniylar davrida karvon savdosi qaysi yo‘nalishlarni bog‘lagan?", "O‘rta Osiyo shaharlari va qo‘shni mamlakatlarni", "Faqat Amerika portlarini", "Faqat Shimoliy qutb stansiyalarini", "Faqat Avstraliya konlarini");
  add(9, "Shayboniylar", "Shayboniylar davrida Buxoro va Samarqandda qaysi hunarlar rivojlangan?", "To‘qimachilik, kulolchilik va zargarlik", "Kema dvigateli ishlab chiqarish", "Samolyot yig‘ish", "Radioelektronika");
  add(9, "Shayboniylar", "Shayboniylar davlatida shaharlar taraqqiyoti nimaga tayanardi?", "Savdo, hunarmandchilik va dehqonchilikka", "Faqat dengiz baliqchiligiga", "Faqat neft eksportiga", "Faqat temiryo‘lga");
  add(9, "Shayboniylar", "Shayboniylar davrida madrasa va masjidlar qurilishi qaysi sohani aks ettiradi?", "Ta’lim va me’morchilik rivojini", "Dengizchilik rivojini", "Sanoat inqilobini", "Qutb ekspeditsiyalarini");
  add(9, "Shayboniylar", "Buxoro xonligi hukmdorlari davlatni boshqarishda qaysi tuzilmalarga tayangan?", "Markaziy devon va mahalliy hokimlarga", "Faqat saylangan parlamentga", "Faqat dengiz admiralitetiga", "Faqat mustaqil savdogarlar kengashiga");
  add(9, "Shayboniylar", "Shayboniylar davrida tanga zarb qilish nimani ko‘rsatadi?", "Davlatning moliyaviy va siyosiy mustaqilligini", "Dengiz portlari ko‘pligini", "Aholi savdo qilmaganini", "Pul ishlatilmaganini");
  add(9, "Shayboniylar", "XVI asrda Buxoro xonligi tashqi savdosida qaysi shaharlar muhim bo‘lgan?", "Buxoro, Samarqand va Toshkent", "London, Parij va Madrid", "Rim, Afina va Sparta", "Tokio, Kioto va Osaka");
  add(9, "Shayboniylar", "Abdullaxon II davrida qurilgan suv inshootlari asosan nimaga xizmat qilgan?", "Dehqonchilik va aholini suv bilan ta’minlashga", "Dengiz kemalarini to‘ldirishga", "Tog‘ konlarini yopishga", "Qishloqlarni ko‘chirishga");
  add(9, "Shayboniylar", "Buxoro xonligi davrida ilm va adabiyot rivojiga kimlar hissa qo‘shgan?", "Shoirlar, tarixchilar va mudarrislar", "Faqat dengizchilar", "Faqat sanoatchilar", "Faqat chet el elchilari");
  add(9, "Shayboniylar", "Shayboniylar va temuriylar o‘rtasidagi kurashlar qaysi hudud uchun kechgan?", "Movarounnahr va Xuroson uchun", "Skandinaviya uchun", "Janubiy Amerika uchun", "Avstraliya uchun");
  add(9, "Shayboniylar", "Shayboniyxon qaysi sulolaning avlodi hisoblangan?", "Jo‘ji naslidan bo‘lgan Shaybon avlodining", "Somoniylar avlodining", "Saljuqiylar avlodining", "Mang‘itlar avlodining");
  add(9, "Shayboniylar", "Shayboniylar hukmronligining zaiflashishiga nima sabab bo‘lgan?", "Taxt uchun kurash va ichki nizolar", "Dengiz bo‘ronlari", "Sanoat ishlab chiqarishi", "Xalqaro aviatsiya");

  // 9-sinf: Ashtarxoniylar va Mang‘itlar, 21–40.
  add(9, "Ashtarxoniylar", "Ashtarxoniylar sulolasi qaysi nom bilan ham ataladi?", "Joniylar", "Qoraxoniylar", "Saljuqiylar", "Anushteginiylar");
  add(9, "Ashtarxoniylar", "Ashtarxoniylar davrida markaziy hokimiyat zaiflashsa, qanday oqibat yuzaga kelgan?", "Mahalliy hokimlarning mustaqilligi kuchaygan", "Barcha hududlar yagona qo‘shinga aylangan", "Dengiz savdosi keskin oshgan", "Xonliklar yo‘qolib ketgan");
  add(9, "Ashtarxoniylar", "Ashtarxoniylar hukmronligi davrida qaysi siyosiy muammo tez-tez uchragan?", "Taxt va hokimiyat uchun kurash", "Okean portlari uchun kurash", "Sanoat xomashyosi uchun kurash", "Temiryo‘l jadvali uchun kurash");
  add(9, "Ashtarxoniylar", "Ashtarxoniylar sulolasidan keyin Buxoroda qaysi sulola hukmronlikni egallagan?", "Mang‘itlar", "Somoniylar", "G‘aznaviylar", "Temuriylar");
  add(9, "Ashtarxoniylar", "Ashtarxoniylar davrida Buxoro xonligidagi ichki nizolar nimani qiyinlashtirgan?", "Davlatni markazlashgan holda boshqarishni", "Dengiz kemalarini qurishni", "Amerika bilan savdoni", "Qutb yo‘llarini o‘rganishni");
  add(9, "Mang‘itlar", "Mang‘itlar sulolasi Buxoroda qanday davlat tuzilmasini shakllantirgan?", "Buxoro amirligini", "Qo‘qon respublikasini", "Xiva sultonligini", "Turk xoqonligini");
  add(9, "Mang‘itlar", "Mang‘itlar davrida Buxoro hukmdori qanday unvon bilan atalgan?", "Amir", "Xoqon", "Yabg‘u", "Beklarbegi");
  add(9, "Mang‘itlar", "Shohmurod Buxoro tarixida qanday islohot bilan tanilgan?", "Davlat boshqaruvi va moliya ishlarini tartibga solishga uringani bilan", "Dengiz flotini tuzgani bilan", "Qo‘qon xonligini barpo etgani bilan", "Temuriylar sulolasini tiklagani bilan");
  add(9, "Mang‘itlar", "Buxoro amirligida amirga eng yaqin boshqaruv vakillaridan biri kim edi?", "Qushbegi", "Yabg‘u", "Xoqon", "Dengiz admirali");
  add(9, "Mang‘itlar", "Buxoro amirligining yirik siyosiy va diniy markazi qaysi shahar bo‘lgan?", "Buxoro", "Tura", "Suyob", "O‘tror");
  add(9, "Mang‘itlar", "Buxoro amirligida aholi daromadining muhim manbalaridan biri nima edi?", "Dehqonchilik va hunarmandchilik", "Aviatsiya va avtomobilsozlik", "Dengiz baliqchiligi", "Neft platformalari");
  add(9, "Mang‘itlar", "Amirlik davrida madrasalar qaysi vazifani bajargan?", "Diniy va dunyoviy ta’lim bergan", "Faqat soliq yig‘gan", "Faqat harbiy qurol saqlagan", "Faqat savdo bojini belgilagan");
  add(9, "Mang‘itlar", "Buxoro amirligida markaziy hokimiyatning kuchi nimaga bog‘liq bo‘lgan?", "Amirning mahalliy beklarni nazorat qila olishiga", "Dengiz floti soniga", "Parlament saylovlariga", "Sanoat zavodlari miqdoriga");
  add(9, "Mang‘itlar", "Buxoro amirligida madrasalar va masjidlar qurilishi qanday vazifani ham bajargan?", "Shahar hayoti va jamoat markazini shakllantirgan", "Dengiz yo‘llarini ko‘rsatgan", "Sanoat ishlab chiqarishini boshqargan", "Temiryo‘l bekatlarini almashtirgan");
  add(9, "Ashtarxoniylar", "Ashtarxoniylar davrida Buxoroda ilm-ma’rifat rivoji qanday holatga kelgan?", "Siyosiy beqarorlik ta’sirida sekinlashgan", "Butunlay okeanga ko‘chgan", "Yangi sanoat inqilobiga aylangan", "Faqat harbiy sohada qolgan");
  add(9, "Mang‘itlar", "Buxoro amirligi qaysi hududning siyosiy tarixida muhim davlat bo‘lgan?", "Movarounnahrda", "Skandinaviyada", "Janubiy Amerikada", "Avstraliyada");
  add(9, "Mang‘itlar", "Amirlik davridagi bozorlar qaysi faoliyatni bir joyga jamlagan?", "Savdo va hunarmandchilikni", "Faqat harbiy mashqlarni", "Faqat chorva qishlatishni", "Faqat dengiz qatnovini");
  add(9, "Mang‘itlar", "Buxoro amirligida beklar asosan nimani boshqargan?", "Viloyat va bekliklarni", "Dengiz flotini", "Chet davlat parlamentini", "Savdo kemalarini");
  add(9, "Mang‘itlar", "XIX asrga kelib Buxoro, Xiva va Qo‘qon qanday siyosiy birliklar edi?", "Mustaqil xonlik va amirliklar", "Bitta umumiy respublika", "Rossiya viloyatlari", "Usmonli flotining qismlari");
  add(9, "Mang‘itlar", "Buxoro tarixidagi sulolalar almashinuvi ko‘proq qaysi omillar bilan bog‘liq bo‘lgan?", "Ichki siyosiy kurash va taxt nizolari bilan", "Okean sathining o‘zgarishi bilan", "Yevropadagi sanoat fabrikalari bilan", "Qutb iqlimining isishi bilan");

  // 9-sinf: Xiva xonligi va Qo‘qon xonligi, 41–60.
  add(9, "Xiva xonligi", "Xiva xonligi qaysi vohada shakllangan?", "Xorazm vohasida", "Farg‘ona vodiysida", "Zarafshon quyi oqimida", "Yettisuvda");
  add(9, "Xiva xonligi", "Xiva xonligida keyinchalik hukmronlik qilgan sulola qaysi?", "Qo‘ng‘irotlar", "Somoniylar", "G‘aznaviylar", "Qoraxoniylar");
  add(9, "Xiva xonligi", "Xiva xonligining siyosiy markazi qaysi shahar bo‘lgan?", "Xiva", "Samarqand", "Andijon", "G‘azna");
  add(9, "Xiva xonligi", "Xorazmda sug‘orish tizimlarining ahamiyati nimada bo‘lgan?", "Dehqonchilik va aholi hayotini ta’minlashda", "Dengiz kemalarini yuritishda", "Tog‘ konlarini muzlatishda", "Savdo yo‘llarini yo‘qotishda");
  add(9, "Xiva xonligi", "Xiva xonligi tarixida Arabshohiylar qaysi vazifani bajargan?", "Hukmdor sulolalardan biri bo‘lgan", "Xitoy elchilari bo‘lgan", "Samarqand madrasasi mudarrislari bo‘lgan", "Rossiya general-gubernatorlari bo‘lgan");
  add(9, "Xiva xonligi", "Xiva shahrining ichki qal’asi qanday nom bilan tanilgan?", "Ichan qal’a", "Ark qal’asi", "Ko‘kaldosh", "Registon");
  add(9, "Xiva xonligi", "Ichan qal’a qaysi tarixiy shahar bilan bog‘liq?", "Xiva bilan", "Qo‘qon bilan", "Buxoro bilan", "Andijon bilan");
  add(9, "Xiva xonligi", "Xiva xonligida hunarmandchilikning rivojlanishiga nima yordam bergan?", "Shahar bozorlari va mahalliy xomashyo", "Faqat dengiz savdosi", "Aviatsiya qatnovi", "Sanoat konveyerlari");
  add(9, "Qo‘qon xonligi", "Qo‘qon xonligi qaysi geografik hududda shakllangan?", "Farg‘ona vodiysida", "Xorazm vohasida", "Qipchoq dashtining shimolida", "Kaspiy dengizi sohilida");
  add(9, "Qo‘qon xonligi", "Qo‘qon xonligining dastlabki hukmdorlaridan biri kim bo‘lgan?", "Shohruxbiy", "Ismoil Somoniy", "Amir Temur", "Mahmud G‘aznaviy");
  add(9, "Qo‘qon xonligi", "Qo‘qon xonligi davrida qaysi shaharlar muhim markazlar bo‘lgan?", "Qo‘qon, Andijon va Marg‘ilon", "Suyob, Tura va G‘azna", "Rim, Afina va Sparta", "London, Parij va Madrid");
  add(9, "Qo‘qon xonligi", "Farg‘ona vodiysining xo‘jaligida qaysi sohalar muhim o‘rin tutgan?", "Dehqonchilik, bog‘dorchilik va hunarmandchilik", "Dengizchilik va kit ovlash", "Qutb konchiligi", "Kema dvigateli yasash");
  add(9, "Qo‘qon xonligi", "Qo‘qon xonligida hukmdor saroyidagi muhim mansablardan biri qaysi edi?", "Mingboshi", "Admiral", "Konsul", "Senator");
  add(9, "Qo‘qon xonligi", "Qo‘qon xonligida taxt uchun ichki kurashlar qanday oqibat keltirgan?", "Davlat barqarorligini zaiflashtirgan", "Xonlikni dengiz imperiyasiga aylantirgan", "Sanoatni birdan rivojlantirgan", "Barcha soliqlarni bekor qilgan");
  add(9, "Qo‘qon xonligi", "Qo‘qon xonligi va Buxoro amirligi o‘rtasida ko‘pincha qanday munosabat bo‘lgan?", "Raqobat va siyosiy kurash", "Doimiy yagona hukumat", "Dengiz ittifoqi", "Bitta sulola hukmronligi");
  add(9, "Xiva xonligi", "Xiva xonligining Xuroson va Eron bilan aloqalari qaysi sohalarda kechgan?", "Siyosat, savdo va harbiy munosabatlarda", "Faqat kosmik tadqiqotlarda", "Faqat aviatsiyada", "Faqat sanoat standartlarida");
  add(9, "Xiva xonligi", "Xiva xonligida Amudaryo qaysi jihatdan muhim bo‘lgan?", "Sug‘orish va xo‘jalik hayotida", "Dengiz floti uchun", "Qutb ekspeditsiyalari uchun", "Temiryo‘l qurilishi uchun");
  add(9, "Qo‘qon xonligi", "Qo‘qon xonligida madrasalar qanday vazifani bajargan?", "Ta’lim va diniy bilim bergan", "Faqat harbiy qurol saqlagan", "Faqat soliq undirgan", "Faqat elchilarni qabul qilgan");
  add(9, "Xiva xonligi", "Xiva xonligida qal’a va devorlar nimani ta’minlagan?", "Shahar mudofaasi va tartibni", "Dengiz qatnovini", "Sanoat elektrini", "Temiryo‘l aloqasini");
  add(9, "Qo‘qon xonligi", "Farg‘ona vodiysining savdo rivojida qaysi mahsulotlar muhim bo‘lgan?", "Ipak, paxta va hunarmandchilik buyumlari", "Dengiz tuzi va kit yog‘i", "Ko‘mir va temiryo‘l vagonlari", "Neft platformalari");

  // 9-sinf: qoraqalpoqlar va madaniy hayot, 61–80.
  add(9, "Qoraqalpoqlar", "Qoraqalpoqlar tarixida Amudaryoning quyi oqimi qanday ahamiyatga ega bo‘lgan?", "Yashash va xo‘jalik yuritish hududi bo‘lgan", "Okean bandargohi bo‘lgan", "Sanoat markazi bo‘lgan", "Qutb yo‘li bo‘lgan");
  add(9, "Qoraqalpoqlar", "Qoraqalpoqlarning an’anaviy uylaridan o‘tov qanday nom bilan ham atalgan?", "Qora uy", "Ichan qal’a", "Ark", "Rasadxona");
  add(9, "Qoraqalpoqlar", "Qoraqalpoq dostonlarini ijro etuvchi jirovlar qaysi cholg‘u bilan tanilgan?", "Qo‘biz bilan", "Pianino bilan", "Skripka bilan", "Organ bilan");
  add(9, "Qoraqalpoqlar", "“Edigey” dostonida qaysi tarixiy shaxslar faoliyati bilan bog‘liq voqealar uchraydi?", "Amir Temur va To‘xtamish", "Ismoil Somoniy va Mahmud G‘aznaviy", "Chig‘atoy va Jaloliddin", "Shohmurod va Doniyolbiy");
  add(9, "Qoraqalpoqlar", "Jiyen Jirov qaysi ijodiy faoliyati bilan mashhur?", "Baxshi va hajviy shoir sifatida", "Dengiz sayyohi sifatida", "Harbiy muhandis sifatida", "Me’mor sifatida");
  add(9, "Qoraqalpoqlar", "Ajiniyoz qaysi mashhur doston muallifi?", "“Bo‘zatov”", "“Boburnoma”", "“Xamsa”", "“Qutadg‘u bilig”");
  add(9, "Qoraqalpoqlar", "Berdaq ijodida kimlarning og‘ir hayoti va orzu-umidlari aks etgan?", "Mehnatkash qoraqalpoq xalqining", "Faqat dengiz savdogarlarining", "Faqat saroy amaldorlarining", "Faqat chet el askarlarining");
  add(9, "Qoraqalpoqlar", "Qoraqalpoq kashta va gilam naqshlaridagi to‘lqin shakli nimani eslatadi?", "Suv va daryolarni", "Tog‘ cho‘qqilarini", "Yulduz xaritasini", "Quyosh tutilishini");
  add(9, "Qoraqalpoqlar", "Qoraqalpoq xalq qo‘shiqlari qanday mavzularda bo‘lgan?", "Xalq, tarixiy va marosim mavzularida", "Faqat dengiz sayohati mavzusida", "Faqat sanoat ishlab chiqarishida", "Faqat kosmik parvozlarda");
  add(9, "Qoraqalpoqlar", "Qoraqalpoq ayollarining mashhur bosh kiyimlaridan biri qaysi?", "Kimishek", "Takiya", "Salla-i sharif", "Do‘ppi-iroqi");
  add(9, "Madaniy hayot", "Xonliklar davrida tarixchilar yozgan asarlar nimani o‘rganishga yordam beradi?", "Siyosiy voqealar va jamiyat hayotini", "Faqat dengiz oqimlarini", "Faqat zamonaviy sanoatni", "Faqat iqlim xaritasini");
  add(9, "Madaniy hayot", "Xonliklar davrida madrasalar qaysi shaharlarda ko‘p uchragan?", "Buxoro, Samarqand, Xiva va Qo‘qonda", "Faqat okean orollarida", "Faqat qutb hududlarida", "Faqat Yevropa poytaxtlarida");
  add(9, "Madaniy hayot", "Xonliklar davrida me’moriy majmualar qurilishi nimani aks ettiradi?", "Shahar madaniyati va hukmdorlar homiyligini", "Dengiz savdosining ustunligini", "Sanoat inqilobini", "Aholining ko‘chib ketishini");
  add(9, "Madaniy hayot", "Qoraqalpoq xalq og‘zaki ijodining asosiy ijrochilari kimlar bo‘lgan?", "Jirovlar, baxshilar va qissaxonlar", "Admirallar, uchuvchilar va konchilar", "Faqat saroy kotiblari", "Faqat savdogarlar");
  add(9, "Madaniy hayot", "Xonliklar davrida bozorlar qaysi aloqalarni birlashtirgan?", "Shahar va qishloqlar o‘rtasidagi savdoni", "Faqat okean savdosini", "Faqat qit’alararo havo qatnovini", "Faqat sanoat korxonalarini");
  add(9, "Qoraqalpoqlar", "Qoraqalpoq ayollar kiyimida jegde qanday buyum bo‘lgan?", "Ustki yopinch yoki chopon", "Erkaklar etik turi", "Boshqaruv mansabi", "Musiqa cholg‘usi");
  add(9, "Qoraqalpoqlar", "Qoraqalpoqlar turmushida chorvachilik bilan birga qaysi mashg‘ulot muhim bo‘lgan?", "Dehqonchilik", "Dengiz kit ovlash", "Temiryo‘l qurish", "Samolyotsozlik");
  add(9, "Qoraqalpoqlar", "Qoraqalpoq xalqining “Qirqqiz” dostoni asosan qaysi g‘oyani kuylaydi?", "Ozodlik va qahramonlik kurashini", "Dengiz savdosini", "Sanoat ishlab chiqarishini", "Saroy marosimlarini");
  add(9, "Madaniy hayot", "Tarixiy kiyim va buyumlarni o‘rganish orqali nimani bilish mumkin?", "Xalqning turmushi va madaniyatini", "Faqat ob-havo haroratini", "Faqat davlat chegaralarini", "Faqat soliqlar miqdorini");
  add(9, "Qoraqalpoqlar", "Berdaq qaysi xalq adabiyotining asoschisi sifatida tanilgan?", "Qoraqalpoq xalq adabiyotining", "Qozoq zamonaviy romanining", "Fors miniatyura maktabining", "Xitoy tarixnavisligining");

  // 8-sinf: temuriylar davri va tarixiy manbalar, qo‘shimcha savollar.
  add(8, "Amir Temur", "Amir Temur 1370-yilda qaysi hududda hokimiyatni mustahkamlagan?", "Movarounnahrda", "Misrda", "Hindiston janubida", "Skandinaviyada");
  add(8, "Amir Temur", "Amir Temur davrida Kesh shahri bugungi qaysi nom bilan mashhur?", "Shahrisabz", "Termiz", "Marg‘ilon", "Nukus");
  add(8, "Amir Temur", "Temuriylar davrida Samarqandga turli hududlardan kimlar keltirilgan?", "Hunarmandlar va ustalar", "Faqat dengizchilar", "Faqat konchilar", "Faqat chet el hukmdorlari");
  add(8, "Iqtisodiy hayot", "Temuriylar davrida bog‘lar va ariqlar qurilishi qaysi faoliyatni rivojlantirgan?", "Bog‘dorchilik va sug‘orma dehqonchilikni", "Dengiz kemasozligini", "Aviatsiyani", "Qutb ovini");
  add(8, "Iqtisodiy hayot", "Samarqand bozorlariga karvonlar kelishi nimani kuchaytirgan?", "Shaharlararo savdo aloqalarini", "Dengiz blokadasini", "Qishloqlarning bo‘shashini", "Hunarmandchilikning taqiqlanishini");
  add(8, "Temuriylar", "Mirzo Ulug‘bekning hukmdorlik markazi qaysi shahar bo‘lgan?", "Samarqand", "Xiva", "G‘azna", "Tura");
  add(8, "Temuriylar", "Ulug‘bek rasadxonasining qurilishi qaysi asrga to‘g‘ri keladi?", "XV asrga", "X asrga", "XIII asrga", "XVIII asrga");
  add(8, "Temuriylar", "Ulug‘bek ilmiy maktabida qaysi olimlar faoliyat yuritgan?", "Astronomlar va matematiklar", "Faqat dengiz admirallari", "Faqat kon muhandislari", "Faqat elchilar");
  add(8, "Temuriylar", "Ulug‘bekning rasadxona va madrasalar qurdirishi nimani ko‘rsatadi?", "Ilm va ta’limga homiylik qilganini", "Ilmni taqiqlaganini", "Samarqanddan voz kechganini", "Savdoni to‘xtatganini");
  add(8, "Temuriylar", "Temuriylar davrida Hirotdagi adabiy muhit qaysi hukmdor davrida yuksaldi?", "Husayn Boyqaro davrida", "Qutayba ibn Muslim davrida", "Chingizxon davrida", "Shohmurod davrida");
  add(8, "Navoiy va madaniyat", "Alisher Navoiy qaysi yilda vafot etgan?", "1501-yilda", "1441-yilda", "1483-yilda", "1530-yilda");
  add(8, "Navoiy va madaniyat", "Navoiy “Xamsa”ni qaysi adabiy an’anaga javoban turkiy tilda yaratgan?", "Fors-tojik adabiyotidagi xamsachilik an’anasiga", "Qadimgi yunon tragediyasiga", "Xitoy yilnomachiligiga", "Rim harbiy qo‘llanmalariga");
  add(8, "Navoiy va madaniyat", "Navoiy davlat arbobi sifatida qaysi shaharda obodonchilik ishlariga ko‘maklashgan?", "Hirotda", "O‘trorda", "Turasida", "G‘aznada");
  add(8, "Navoiy va madaniyat", "Temuriylar davri miniatyuralari ko‘pincha qayerda uchraydi?", "Qo‘lyozma kitoblarda", "Dengiz mayoqlarida", "Temiryo‘l bekatlarida", "Zavod devorlarida");
  add(8, "Temuriylar", "Mirzo Ulug‘bek rasadxonasining qoldiqlari bugun qaysi shaharda ko‘riladi?", "Samarqandda", "Buxoroda", "Qo‘qonda", "Xivada");
  add(8, "Temuriylar", "Temuriylar davri me’morchiligida peshtoq va gumbazlar qanday vazifa bajargan?", "Binolarning me’moriy ko‘rinishini shakllantirgan", "Sug‘orish suvini uzatgan", "Savdo bojini hisoblagan", "Qo‘shinlarni boshqargan");
  add(8, "Temuriylar", "Temuriylar davrida xattotlik qaysi faoliyat bilan bog‘liq?", "Kitoblarni chiroyli yozish va bezash bilan", "Qal’a devorini qurish bilan", "Daryo kanalini qazish bilan", "Otlarni parvarishlash bilan");
  add(8, "Temuriylar", "Temuriylar davri tarixini o‘rganishda “Zafarnoma” kabi asarlar nima beradi?", "Tarixiy voqealar haqida yozma ma’lumot", "Faqat astronomik jadval", "Faqat tibbiy retsept", "Faqat savdo shartnomasi");
  add(8, "Temuriylar", "Temuriylar davrida Samarqanddagi Registon majmuasining muhim madrasalaridan biri qaysi?", "Ulug‘bek madrasasi", "Sherdor madrasasi", "Tilla Qori madrasasi", "Ko‘kaldosh madrasasi");
  add(8, "Navoiy va madaniyat", "Temuriylar davrida kitobat va xattotlik rivoji nimaga xizmat qilgan?", "Ilmiy va adabiy merosni saqlashga", "Kitoblarni yo‘q qilishga", "Maktablarni yopishga", "Savdo yo‘llarini to‘sishga");

  window.QUESTION_BANK = window.QUESTION_BANK.concat([]);
})();
