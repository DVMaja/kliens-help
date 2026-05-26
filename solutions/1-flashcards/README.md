## 1. Flashcards (1-flashcards, 10 pont)

Ebben a feladatban egy olyan flashcard alkalmazást kell elkészítened, amely segítségével a felhasználók könnyedén tanulhatnak és gyakorolhatnak egy jsonben meghatározott kérdéssort. Az alkalmazás lehetővé teszi a kártyák lapozását, a válaszok megjelenítését, és megjeleníti a nehézségi szintet színekkel jelölve.

A feladat megoldása esetén:

1. A kártyák megfelelően jelennek meg a képernyőn a kérdéssel és a nehézségi szinttel
2. A nehézségi szint megfelelően jelenik meg színekkel jelölve (zöld, sárga, piros)
3. A válaszok megjelenítése/elrejtése működik a kártyára kattintásra
4. A kártyák között lehet lapozni a "Előző" és "Következő" gombokkal

Az `src/data/flashcards.json` fájl tartalmazza a kártyák adatait, az alábbi formában:

```json
{
  "id": 1,
  "question": "Mi a React fő előnye?",
  "answer": "A komponens alapú fejlesztés és a virtuális DOM használata",
  "difficulty": "medium"
}
```

### Feladatok:

- a. (1 pont) Importáld be a kártyák adatait a `flashcards.json` fájlból!
- b. (1 pont) Hozz létre egy React state-et a jelenlegi kártya indexének tárolására a `Flashcards.jsx`-ben a `currentCardIndex` változó helyére!
- c. (1 pont) A `currentCardIndex` változó segítségével add meg a `selectedCard` változó értékét a `Flashcard.jsx`-ben!
- d. (3 pont) Implementáld az előző és a következő kártya megjelenítését a gombokra kattintáskor!
  - A következő gombra kattintva, ha elérjük az utolsó kártyát, utána az első kártya jelenjen meg,
  - Az előző gombra kattintva pedig az első kártya után az utolsó jelenjen meg!
- e. (1 pont) Jelenítsd meg a nehézségi szintet színekkel. Az osztályokat a `Flashcard.jsx` komponens `difficultyColors` változójában találod nehézségi szinthez kapcsolva.
  - Az "easy" szint zöld színnel (`badge-success` osztály)
  - A "medium" szint sárga színnel (`badge-warning` osztály)
  - A "hard" szint piros színnel (`badge-error` osztály)
- f. (3 pont) Érd el, hogy a kártyára kattintva megjelenjen/elrejtődjön a válasz!
  - Hozz létre egy React state-et a válasz láthatóságának kezelésére a `Flashcard.jsx`-ben a `showAnswer` változó helyére!
  - A kártya kattintására változzon a láthatóság
