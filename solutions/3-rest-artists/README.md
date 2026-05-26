## 3. Művészek (3-rest-artists, 13 pont)

Készíts egy alkalmazást, ami egy service-n keresztül képes művészek adatainak eltárolására, megjelenítésére, módosítására.

A szerver alap URL-je `http://localhost:4000`. A feladat megoldásához szükséges végpontok a következők:

- `GET /artists`: összes adat lekérdezése
- `POST /artists`: új elem létrehozása
  ```json
  {
    "name": "new name",
    "year": 2001,
    "biography": "Biography desc"
  }
  ```
- `PATCH /artists/:id`: adott id-jú elem módosítása
  ```json
  {
    "name": "new name",
    "year": 2001,
    "biography": "Biography desc"
  }
  ```

Szerver futtatásához:

- `npm install`
- `npm run dev`: Szerver futtatása (fejlesztői)

**Feladatok:**

- a. (2 pont) A művészek adatai lekérésre kerülnek.
- b. (2 pont) A mávészek adatai megjelenítésre kerülnek.
- c. (1 pont) "New artist" gombra kattintáskor egy üres form megjelenik.
- d. (2 pont) Lehetőség van új művész adatainak eltárolására a szolgáltatáson keresztül.
- e. (2 pont) "Details" gombra kattintva megjelennek egy form-ban a kiválasztott művész adatai.
- f. (2 pont) A kiválasztott művész adatai módosíthatóak a szolgáltatáson keresztül.
- g. (2 pont) A form-ban az értékek validálásra kerülnek, és hiba esetén szöveges mező jelenik meg az input mező alatt. A validációs szabályok a következők: name, yaer kötelező; year csak szám lehet; biography legalább 10 karakter hosszú legyen.
