# JavaScript ZH / Vizsga Jegyzet – Custom Elements, Shadow DOM, IntersectionObserver

---

## 1️⃣ Custom Element alapok

### 1.1. Mi az?
- Egy **saját HTML elem**, ami **JS osztályból** származik.
- Két fő típusa:
  1. **Autonomous (önálló)**: `<my-element>` – teljesen új tag.
  2. **Built-in (beépített bővítés)**: `<input is="my-input">` – meglévő elem kiterjesztése.

### 1.2. Skeleton

```javascript
class MyElement extends HTMLElement {
  constructor() {
    super();
    // opcionális: Shadow DOM
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    // a DOM-ba kerüléskor fut
  }

  disconnectedCallback() {
    // eltávolításkor fut (memóriaszivárgás elkerülése)
  }
}

// regisztráció
customElements.define('my-element', MyElement);
```

- **Built-in esetén:** `extends` kulcsszó és `{ extends: "input" }` kell

```javascript
customElements.define("capitalizing-input", CapitalizingInput, { extends: "input" });
```

- **Arrow function** fontos eseménykezelőnél:
```javascript
handleInput = (event) => { ... }  // biztosítja a "this" helyes értékét
```

---

## 2️⃣ Shadow DOM

### 2.1. Miért jó?
- Elkülöníti a **stílust** és a **DOM struktúrát** a külső dokumentumtól.
- Lehetővé teszi a **moduláris komponensek** létrehozását.

### 2.2. Használat

```javascript
constructor() {
  super();
  this.shadow = this.attachShadow({ mode: 'open' });
}
```

- Shadow root-ba lehet **`<style>`** vagy **HTML elemeket** helyezni:
```javascript
this.shadow.append(style, container);
```

- Külső CSS betöltése Shadow DOM-ba:
```javascript
const style = document.createElement("style");
style.textContent = await (await fetch("style.css")).text();
this.shadow.append(style);
```

- **Jegyzet:** Shadow DOM-ban a `:host` selector a custom elemre mutat, és `*` az összes shadow DOM belső elemre.

---

## 3️⃣ Interakciók: eseménykezelés

### 3.1. `connectedCallback` / `disconnectedCallback`
- Feliratkozás eseményre a DOM-ba kerüléskor
```javascript
connectedCallback() {
  this.textarea.addEventListener("keydown", this.handleInput);
}
disconnectedCallback() {
  this.textarea.removeEventListener("keydown", this.handleInput);
}
```

### 3.2. Enter kezelése `textarea`-ban
- Csak Enter lenyomásakor, Shift **nincs** lenyomva
```javascript
handleInput = (event) => {
  if(event.key === "Enter" && !event.shiftKey){
    event.preventDefault(); // új sor tiltása
    const text = this.textarea.value.trim();
    if(!text) return;
    this.addTask(text);
    this.textarea.value = "";
  }
}
```

---

## 4️⃣ Built-in input bővítés – CapitalizingInput

### 4.1. Alap
```javascript
class CapitalizingInput extends HTMLInputElement {
  constructor(){ super(); }
  connectedCallback(){ this.addEventListener("input", this.handleInput); }
  disconnectedCallback(){ this.removeEventListener("input", this.handleInput); }
  
  handleInput = (e) => {
    const mode = this.dataset.mode;
    let value = this.value;
    if(mode === "words") value = value.replace(/\b\w/g, m => m.toUpperCase());
    if(mode === "sentence") value = value.replace(/\b\w/, m => m.toUpperCase());
    this.value = value;
  }
}

customElements.define("capitalizing-input", CapitalizingInput, { extends: "input" });
```

- **`data-mode="words"`**: minden szó első betűje nagy
- **`data-mode="sentence"`**: csak az első szó első betűje nagy
- Regex:
  - `\b` = szóhatár
  - `\w` = betű
  - `g` = globális

---

## 5️⃣ ToDoInput (Shadow DOM + lista)

### 5.1. DOM struktúra
```text
shadowRoot
 ├ style
 └ div.card
      ├ textarea
      └ div.list
```

### 5.2. Fő metódusok
- **createStyle()** – CSS betöltése  
- **createContainer()** – card div  
- **createTextArea()** – input mező  
- **createList()** – lista container  
- **addTask(text)** – új feladat hozzáadása  
- **handleInput(event)** – Enter kezelése

### 5.3. Feladat hozzáadása
```javascript
addTask(text){
  const item = document.createElement("div");
  item.className = "item";

  const span = document.createElement("span");
  span.className = "text";
  span.textContent = text;

  const del = document.createElement("button");
  del.className = "delete";
  del.type = "button";
  del.textContent = "x";
  del.addEventListener("click", () => item.remove());

  item.append(span, del);
  this.list.append(item);
}
```

---

## 6️⃣ IntersectionObserver (scroll + animáció)

### 6.1. Skeleton
```javascript
const observer = new IntersectionObserver(onObserve, { threshold: 0.8 });
cards.forEach(card => observer.observe(card));

function onObserve(entries){
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    if(entry.target.dataset.seen === "true") return;

    entry.target.dataset.seen = "true";
    seenCount++;
    seenSpan.textContent = seenCount;

    const accent = entry.target.dataset.accent;
    entry.target.style.setProperty("--accent", accent);
    entry.target.classList.add("seen");
  });
}
```

- `threshold: 0.8` → 80%-ban a viewportban legyen  
- `dataset.seen` → már látott elem jelölése  
- `--accent` → CSS változó a háttérszínhez

---

## 7️⃣ Általános vizsga tippek

1. **Arrow function** eseménykezelőknél → mindig `this` az elemre mutasson.
2. **Shadow DOM** mindig `attachShadow({mode:"open"})`.
3. **Custom element regisztráció**
   - Autonomous: `customElements.define("my-el", MyEl)`
   - Built-in: `customElements.define("my-el", MyEl, {extends:"input"})`
4. **dataset használat** a konfigurációhoz (`data-mode`, `data-accent`, `data-seen`).
5. **CSS külön fájl** Shadow DOM-ban → fetch + `<style>` vagy `<link>`.
6. **Enter / Shift+Enter** logika: Enter új feladat, Shift+Enter új sor.
7. **IntersectionObserver**: nem kell scroll event → jobb teljesítmény, threshold a láthatóságra.

