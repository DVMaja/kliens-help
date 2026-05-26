## 4. Mastermind (4-redux-mastermind, 12 pont)

Készíts Redux segítségével egy egyszerűbb "Mastermind" alkalmazást!
A játék elején el van rejtve négy szín, melyet tippeléssel kell kitalálni.
Minden egyes tippelés után jelzések mutatják meg, mennyire sikerült eltalálni a színeket és a sorrendjüket.
Sötét színnel kerülnek jelzésre darabszámra azok a találatok, amelyek benne vannak és jó helyen.
Világos színnel pedig szintén darabszámra, amelyek ugyan benne vannak, de nem jó helyen.

Lehetséges állapottér:

```js
{
    solution: [],
    guesses: [],
    feedbacks: [],
    currentGuess: [null, null, null, null],
    isGameStarted: false,
    isSolved: false,
    fastestGuess: null,
}
```

Lehetséges action-ök:

- `START`: játék indítása, színek generálása
- `CHANGEGUESSCOLOR`: aktuális tipp színének állítása
- `GUESS`: tipp elküldése, ellenőrzése

Feladatok:

- a. (2 pont) Új játék gombra küldj egy `START` akciót, amely generál 4 darab random 1-6 közötti értéket/színt (solution), illetve az állapottér tagjai inicializálásra kerülnek. A megoldás jelenjen meg a konzolon.
- b. (2 pont) A színeket kattintással lehessen állítani, az aktuális tipp az állapottérben is jelenjen meg (`CHANGEGUESSCOLOR` akció, currentGuess).
- c. (2 pont) Tipp beküldésére küldj egy `GUESS` akciót, mely eltárolja az eddigi tippeket, és a felületen azok meg is jelennek (guesses).
- d. (3 pont) A tippek kerüljenek ellenőrzésre és a helyességtől függően tároljuk el a fehér/fekete jelzéseket, valamint jelenjenek is meg (feedbacks).
- e. (2 pont) Ha a tipp megegyezik a generált értékkel, akkor jelenjen meg a megoldás a Titkos kód rész alatt és ne engedjen többet tippelni.
- f. (1 pont) Lehessen újabb játékot indítani, a leggyorsabb megoldás tippszáma pedig kerüljön be az állapottérbe, illetve a felületen is jelenjen meg.
