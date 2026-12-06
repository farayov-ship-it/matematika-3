# 🚂 Matematika sayohati — 3-sinf kvest o‘yini

**O‘zbek va rus tillarida** · planshet, telefon va kompyuterda ishlaydi · internetsiz ham o‘ynash mumkin (PWA)

“Matematika. 3-sinf” darsligi (I. V. Repyova, 2026, I va II qism) asosida yaratilgan kvest o‘yin. Bola “Afrosiyob” poyezdida tuyacha **Bo‘tajon** bilan O‘zbekiston bo‘ylab sayohat qiladi: har bir bekat — darslikning bitta bo‘limi, har bir bosqich — bitta dars.

## Tarkibi

| Qism | Bekatlar | Darslar |
|---|---|---|
| I qism (I chorak) | Toshkent · Buxoro · Farg‘ona vodiysi · Samarqand · Chimyon | 1–45-darslar |
| II qism (II chorak) | Zarafshon · Zomin · Termiz · Namangan · Xiva | 1–35-darslar |
| Yakuniy | Al-Xorazmiy sinovi (darslikdagi A, B, D darajali test) | — |

* **72 ta dars** darslikdagi aynan o‘sha misol va masalalar bilan (raqamlari o‘zgartirilmagan), har birida “Mustahkamlash” uchun yangi misollar avtomatik qo‘shiladi.
* **40 ta “Sirli so‘z”** — darslikdagi “javoblarni tartiblab, so‘zni toping” topshiriqlari (CHOCH, BINKENT, ALGORITM, SARMISHSOY, MAYDANAK, KAHRABO…). Har biri ochilganda bilim kartasi beriladi.
* **10 ta dev/bekat sinovi**, ulardan 4 tasi — darslikdagi nazorat ishlari (jonlar va dev sog‘lig‘i bilan).
* Interaktiv usullar: **ustun ko‘rinishida** qo‘shish/ayirish/ko‘paytirish (xonama-xona), **burchak usulida bo‘lish** (qadamma-qadam), **qoldiqli bo‘lish**, tenglamalar, taqqoslash, tartiblash, pul (kupyuralar), soat va vaqt, perimetr chizmalari, xonalar jadvali.
* **Mukofotlar:** tangalar, yulduzlar, ketma-ketlik (combo), 8 ta daraja (Yangi sayyohdan Al-Xorazmiy shogirdigacha), 24 ta nishon, otkritkalar albomi, kunlik sovg‘a sandig‘i.
* **Do‘kon:** qahramonlar, bosh kiyimlar, poyezdlar, xarita fonlari.
* **O‘yinlar maydoni:** Tezkor hisob, Taqqoslash poygasi, Bozorda xarid (kupyuralar bilan to‘lash), Sharlar, Soat ustasi.
* **Ota-ona / o‘qituvchi paneli:** mavzular bo‘yicha aniqlik, zaif mavzular, “Xatolar ustida ishlash”, barcha darslarni ochish (o‘qituvchi rejimi), bir nechta o‘yinchi profili.

## 2-versiya: 3D, musiqa va ovoz

* **3D dunyo** (three.js): osmonda suzuvchi O‘zbekiston oroli — Registon, Kalon minorasi, teleminora, Chimyon, Xiva qal’asi, daryolar, archazorlar, 3D poyezd va bulutlar. Barmoq bilan surish/aylantirish, bekatni bosish mumkin.
* **3D tuyacha Bo‘tajon** (ikki o‘rkachli, do‘ppili) — quvonadi, xafa bo‘ladi, gapiradi; **3D devlar bilan jang** (to‘g‘ri javob — sehrli shar devga uriladi).
* **Musiqa**: xarita, dars va jang uchun alohida o‘zbekona kuylar (doira, dutor, nay) — brauzerda real vaqtda sintez qilinadi, fayl kerak emas.
* **Ovoz**: topshiriqlar va Bo‘tajonning gaplari o‘qiladi.
  - `audio/uz.json`, `audio/ru.json` bo‘lsa — neyron ovoz (Colab’da yaratiladi, pastga qarang);
  - bo‘lmasa — brauzerning eng tabiiy ovozi (Microsoft Edge’da o‘zbekcha “Madina/Sardor Online”, ruscha — deyarli hamma joyda).

### Neyron ovoz paketini yaratish (Google Colab, T4 GPU, bir marta)
```
!wget -q -O colab_ovoz.py https://raw.githubusercontent.com/farayov-ship-it/matematika-3/main/tools/voice/colab_ovoz.py
from colab_ovoz import *
setup()            # ~10 daqiqa
navoiy_run()       # o‘zbekcha (Navoiy TTS + CosyVoice2)
cb_run()           # ruscha (Chatterbox)
pack_all()         # ovozlar_matematika.zip yuklanadi
```
Arxivdagi `uz.json` va `ru.json` ni repozitoriyning `audio/` papkasiga yuklang — o‘yin ularni avtomatik ishlatadi. Matnlar ro‘yxati: `tools/voice/items.json` (o‘yin matni o‘zgarsa: `node tools/voice/build_items.js`).

## Ishga tushirish

Hech narsa o‘rnatish shart emas — `index.html` ni brauzerda oching yoki istalgan statik hostingga (GitHub Pages) joylang. Planshetda brauzer menyusidan **“Bosh ekranga qo‘shish”** ni tanlasangiz, ilova kabi to‘liq ekranda va internetsiz ishlaydi.

## Tekshiruv

`node tests/verify.js` — barcha darslik javoblari, tenglamalar va sirli so‘zlarni avtomatik tekshiradi (51 000+ topshiriq, xatosiz).

---

# 🚂 Математическое путешествие — квест для 3 класса

Игра по учебнику «Математика. 3 класс» (И. В. Репьёва, 2026). Ребёнок вместе с верблюжонком **Ботажоном** едет на поезде «Афросиаб» по Узбекистану: каждая станция — раздел учебника, каждый этап — урок. 72 урока с заданиями из учебника, 40 «тайных слов», 10 боссов (4 — контрольные работы), счёт в столбик, деление уголком, деление с остатком, деньги, время, мини-игры, магазин, альбом, награды и панель для родителей и учителя. Язык переключается кнопкой **RU / UZ**.

## v3 — "Oltin Yo‘l" dizayni (10 dizaynerli jamoa konsepsiyasi)
10 ta turli soha dizayneri (badiiy rahbar, o‘yin UX, bola UX, UI, 3D muhit, personaj, harakat, o‘zbek madaniyati, ta’lim, unumdorlik/qulaylik) 2 bosqichda tanqid va munozara qilib, bitta konsepsiyaga kelishdi: `docs/design/FINAL_CONCEPT.md`.
- Sirlangan sopol plitkalar: 3px siyoh kontur, ganch/qog‘oz yuzalar; har rangning bitta ma’nosi (feruza — harakat, za’faron — mukofot, yashil+✓ — to‘g‘ri, amber+↻ — yana urin, anor — boss).
- 3×4 klaviatura (planshetda o‘ngda, telefonda pastda), ✔ bo‘sh maydonda o‘chiq; xato raqam o‘chmaydi, 3 bosqichli yordam, 3-xatodan keyin "Tushunarli" va o‘xshash misol dars oxirida.
- Xarita: bitta "Davom etish" tugmasi, 3 ta o‘yin tugmasi, darslar yo‘li (node path), qulflangan = sirlanmagan loy.
- Chibi Bo‘tajon (toon + kontur), mimika rasmlari; 11 boss — har biri o‘z silueti (Ayiq polvon, Ziravor sehrgari va h.k.), "yengilgan boss tuzaladi", nazorat ishida "o‘yin tugadi" yo‘q.
- Tinch rejim (kam animatsiya), ota-ona paneli matematik savol ortida.
