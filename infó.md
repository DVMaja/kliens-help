1 Css old meg
2 scriptel

belső gépeken akadálymentesség fűl ki van kapcsolva az animálás effectus
gépeken visszakapcsolni

jűhasznos
https://www.jsdelivr.com/


ilyen tuti lesz a ZHban
3.  page – animáció megjelenéskor Ha egy elem gördítés közben a viewportba ér, akkor valamilyen animáció segítségével jelenjen meg! Az elemeket deklaratívan jelöljük meg HTML5 data attribútumokat használva, pl. data-scroll. Az animáció nevét is eltárolhatod data attribútumban, pl. data-scroll-animation="fadeInUp". Animációhoz használhatod az animate.css könyvtárat. Ügyelj arra, hogy a scroll esemény nagyon sokszor hívódik meg!


https://animate.style/

# Lépések
//package lehuzásnál nézni kell a requirementeket mert rengeteg felesleges dolgot tud lehúzni
npm index.js
node    //commandline böngésző szimulálása


//telepítés
npm i PACKAGENAME
node_modules ban a .bin-ben 
a futtatható álományok vannak
npx cowsay HELLLO
//így lehete futtatni és akkorő meghívja a megfelelőeket


package.jsonbe ezt be kell rakni a moduláris proghoz
a "type": "module",


# typscript
//böng lefordított js ként fogja futtatni
https://www.typescriptlang.org/docs/handbook/compiler-options.html

tsconfig.json
itt confuigurálunk
 "module": "commonjs" lehetne "más is itt"
 strict szigorú típus ellenőrzés legíen e
 noEmitOnError  lefusson e erroral
 outDir hova generálódoik

 ezt érdemes globálisan leszedni
 https://www.npmjs.com/package/typescript
 npm i typescript
 mostcsak lokálisan szedtük le

 ures project esetén
 npm i
 legenerál minden kellőt
le kell fordítani
npm run build
a build -en belül megkeresi mit fordítson le --> ekkor legeerál egy js fájlt
npm run start

https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html
generikusok
function overtoadokat máshogy oldjuk meg (Union typokkkal)

mi a stack?
//nem lesznek valid szintaxisok
.tsx
.jsx
//ötvözve lesz minden

transpiling:
újab js verziókat visszafordít régiekre
nem valid syntaxisból  valiidot csinál
Pl a  BABEL :   https://babeljs.io/
webpack
esbuild
swc
vite.dev //STANDARD
//create react DEPRICATED

REACT elkezd
npm create vite@latest
yes ha kell

project neve
React
Typescript // most elég
cd mappa
npm i

Kapunk .gitignore
pack.json stb
ts configokat
tsconfig.json //ez a fő de referál másokra
    -külség h milyen libeket húz be
    -dom manipulálása
oezekben lehet majdkonfigurálni


vite.config.ts
//pluginok megadása majkd késöbb

csak egy basic html
index.html


main.tsx //React belépési pont
<StrictMode>....</StrictMode>
    -fejlesztés során segít,developerként segít
    - pl kétszer logol

<App /> 
    -az App.tsx re referál


assets mappa
    -képek
    -változhatnak futás során
    -vite kezeli

public
    -nem változhatnak, vite nem bántja
    -fontok 
    -faviconok


npm run dev 
//lefuttatja developerként
devDependencies csak fejlesztés során futtnak le

függvéy alapú komponensek lesznek !! (a class alapú az elavúlt)

hello-world mappában vagyunk

//lesz readme mindenhez, ha gyors vagy lehet haladni

# 0320
npm i
npm run dev


# 03.27
https://react.dev/reference/react/hooks
hook technikailag fg-k

use -sal kezdődnek

mindig így néznek ki
https://react.dev/reference/react/useState

spread operátor nagyon hasznos
setUser({ ...user, name: "Pista" });
Mostantól így használjuk a state-ket

Filter helyben szűr visszaad egy szűrt tömböt
    - jó lesz törlésre

Ez a biztos megoldás
ha nem íyg csináljuk akkor minden alkalommal újrarendereli és elveszíti az előző értéket
```tsx
const Incrementer = () => {
  const [count, setCount] = useState(0);

  const handleIncrementTwiceClick = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };
```

ha callbackké ad át akkor 1-szer kezeli le
ha fg-ként akkor minden renderelésnél újra számolja


# 04.10
beadandó megduma
- esztétikus, és MOBILOS NÉZET
- 12 pont

Elvárt az igényes megjelenés, ehhez érdemes valamilyen modern CSS keretrendszer vagy komponenskönyvtár használata. Például Tailwind, DaisyUI, shadcn/ui.

mui.com érdemes beadandóhoz használni
https://mui.com/material-ui/getting-started/installation/

bootstrap helyett tailwind
itt beimpoprt
index.css
![alt text](image.png)
https://ui.shadcn.com/


## Gyak8 kezd
![alt text](image-1.png)

![alt text](image-2.png)

![alt text](image-3.png)

### Controlled form
használata cél
uuid library
lelöni a futást majd
npm i uuid



### 05.15 gyak infó
**Nézd meg a 11-es videót mindenképpen FONTOS**
wrapper componensek

Postman elv lesz ZH-n
firefox bővítmény RESTer is jó

Legyen ZH-n egy ilye Skeleton kiindulási pontnak!!
api.tsx
```tsx
import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { Student } from "../../types";

const BASE_URL = "http://localhost:3030/";

export const apiSlice = createApi({
  reducerPath: "apiSlice",
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  endpoints: (build) => ({
    //<mit ad vissza, >
    getStudents: build.query<Student[], void>({
      //ennyi nekünk elég nem kell túlbonyolítani
      query: () => "public/students",
    }),
  }),
});

export const { useGetStudentsQuery } = apiSlice;
```
Minden típushoz legyen egy alap mintád, hog elég legyen ZH közban csak másolni



[Segítség a reduxhoz](https://github.com/baguadam/edu-materials/tree/main/kliens/%5B07%5D%20redux-rtk)

BEAD
lesz
1. admin 
- elfogd elutasítás


2. sima user
- rud foglalást leadni

