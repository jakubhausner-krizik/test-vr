# PLAN: JavaScript kvíz ve VR

## 1. Cíl
Hráč stojí ve školní třídě před stolem se čtyřmi tlačítky kategorií (Základ, Asynchronní operace, Event loop, Chování JS). Po výběru kategorie se před ním zobrazí displej s otázkou; hráč si odpoví v duchu, odkryje správnou odpověď a sám označí, zda odpověděl správně či špatně. Počítadlo na stole ukazuje skóre správně / špatně a slouží k procvičování JavaScriptu.

## 2. Scéna
- Třída: podlaha `a-plane` šedohnědá `#b08d6a` (nahradí zelený plán), zadní stěna `#f2ead3` na z = -5, boční stěny x = ±4, strop volitelně bez; vše `a-box`.
- Okna: 2 modré `a-box` (`#9fd8ff`) na stěně z = -5 (x = ±2, y = 1.8); za nimi žluté slunce `a-sphere` `#ffd84a` (x = 2, y = 3, z = -5.3) a `a-sky` světle modré.
- Stůl: stávající hnědý `a-box` u hráče (0 0.4 -0.55), deska ve výšce 0.8 m.
- Tlačítka kategorií na stole: 4 válce (r 0.06) v řadě, x = -0.3 / -0.1 / 0.1 / 0.3, y = 0.82, z = -0.5; barvy červená, modrá, zelená, žlutá; popisky `a-text` nad nimi.
- Počítadlo na stole: `a-text` „Správně: 0 | Špatně: 0" na (0 0.95 -0.7), šířka 2.
- Displej: tmavá tabule `a-box` (2.4 × 1.4) na (0 1.7 -2.5), skrytý do výběru kategorie; na něm `a-text` s otázkou/odpovědí a tlačítka: „Ukázat odpověď" (0 1.2 -2.45), po odkrytí dvě tlačítka „Správně" (zelené, x = -0.6) a „Špatně" (červené, x = 0.6).

## 3. Interakce
- Tlačítka kategorií (na dosah ruky): hráč se dotkne prstem (`dotyk`; na PC klik). Displej se zobrazí s náhodnou otázkou z kategorie.
- Tlačítka na displeji (dál od hráče): `class="clickable"`, podívá se a štípne.
- „Ukázat odpověď" zobrazí správnou odpověď a nahradí se tlačítky Správně/Špatně. Výběr zvýší příslušné skóre, aktualizuje počítadlo a displej se skryje; hráč vybere další kategorii.

## 4. Komponenty (`js/main.js`)
- `kviz-tlacitko`: tlačítko (parametr `akce`), po `dotyk`/`click` vyšle na scéně událost `kviz-akce` s názvem akce (kategorie, ukaz, spravne, spatne).
- `kviz-rizeni`: drží banku otázek (4 kategorie × 3 otázky, česky) a stav, na `kviz-akce` vybírá otázku, přepíná fáze a počítá skóre.
- `kviz-displej`: zobrazuje/skrývá tabuli a její tlačítka podle fáze a vypisuje otázku či odpověď do `a-text`.
- `kviz-pocitadlo`: na změnu skóre přepíše text počítadla na stole.

## 5. Kroky implementace
1. V `index.html` nahradit ukázku třídou (podlaha, stěny, okna, slunce) a ponechat stůl.
2. Přidat na stůl 4 tlačítka kategorií s popisky a počítadlo.
3. Přidat displej (tabule, text, tři tlačítka), výchozí stav skrytý.
4. V `js/main.js` napsat `kviz-tlacitko` a `kviz-pocitadlo`.
5. Napsat `kviz-rizeni` s bankou otázek a `kviz-displej`.
6. Projít celý průběh na PC (klik myší) a ověřit čitelnost textů a dosah tlačítek.

## 6. Předpoklady
- Otázky jsou pevně v kódu, 3 na kategorii, výběr náhodný; „vygenerované" = napsané předem.
- Hráč odpovídá v duchu, aplikace odpověď nehodnotí sama.
- Skóre se po načtení stránky nuluje, neukládá se.
- Ukázkové objekty ze šablony (červená kostka, koule, „Ahoj VR!") se odstraní, komponentu `zmen-barvu` už nepotřebujeme.
- Jen světla ze šablony, bez stínů a textur.

## 7. Mimo rozsah
- Hlasový vstup, psaní odpovědí, automatické vyhodnocení.
- Časomíra, žebříček, ukládání skóre, konec hry.
- Vlastní 3D modely, zvuky, animace, další kategorie.
- Generování otázek přes AI za běhu.
