# Panel Zarządzania Produktami

## Opis projektu

Aplikacja webowa typu SPA (Single Page Application) służąca do zarządzania listą produktów. Projekt został wykonany w technologii HTML, CSS, JavaScript oraz Bootstrap 5 i działa całkowicie po stronie przeglądarki.

Użytkownik może dodawać nowe produkty, wyświetlać listę produktów, filtrować je po nazwie oraz usuwać wybrane pozycje. Wszystkie operacje wykonywane są dynamicznie bez przeładowywania strony.

## Cele projektu

Projekt ma na celu ćwiczenie:

* manipulacji DOM,
* obsługi zdarzeń JavaScript,
* pracy z formularzami,
* walidacji danych wejściowych,
* wykorzystania frameworka Bootstrap 5,
* podstaw tworzenia aplikacji typu SPA.

---

## Struktura projektu

```
panel/
│
├── index.html
├── style.css
└── app.js
```

### Opis plików

| Plik       | Opis                                             |
| ---------- | ------------------------------------------------ |
| index.html | Struktura aplikacji oraz komponenty Bootstrap    |
| style.css  | Dodatkowe style i responsywność                  |
| app.js     | Logika aplikacji, obsługa formularzy i produktów |

---

## Funkcjonalności

### Dodawanie produktów

Użytkownik może dodać nowy produkt za pomocą formularza.

#### Pola formularza

| Pole           | Typ    | Wymagane |
| -------------- | ------ | -------- |
| Nazwa produktu | text   | Tak      |
| Kategoria      | text   | Tak      |
| Cena           | number | Tak      |

#### Walidacja

**Nazwa produktu**

* minimum 3 znaki,
* maksimum 30 znaków,
* usuwanie spacji z początku i końca tekstu.

**Kategoria**

* minimum 3 znaki,
* maksimum 20 znaków.

**Cena**

* liczba dodatnia,
* większa od 0,
* maksymalnie 2 miejsca po przecinku.

Po poprawnej walidacji:

1. Tworzony jest nowy obiekt produktu.
2. Produkt zostaje dodany do tablicy.
3. Lista produktów aktualizuje się automatycznie.
4. Aktualizowany jest licznik produktów.

---

### Wyświetlanie produktów

Produkty prezentowane są w postaci kart Bootstrap.

Każda karta zawiera:

* nazwę produktu,
* kategorię,
* cenę,
* przycisk usuwania.

#### Responsywny układ kart

| Urządzenie | Liczba kolumn |
| ---------- | ------------- |
| Desktop    | 3             |
| Tablet     | 2             |
| Mobile     | 1             |

---

### Usuwanie produktów

Każdy produkt posiada przycisk **Usuń**.

Po kliknięciu:

* produkt zostaje usunięty z tablicy,
* lista produktów odświeża się dynamicznie,
* licznik produktów zostaje zaktualizowany.

---

### Filtrowanie produktów

Użytkownik może wyszukiwać produkty po nazwie.

#### Wymagania

* filtrowanie odbywa się podczas wpisywania,
* bez przeładowania strony,
* porównywanie nie uwzględnia wielkości liter.

#### Działanie

1. Pobranie tekstu z pola wyszukiwania.
2. Zamiana tekstu na małe litery (`toLowerCase()`).
3. Filtrowanie produktów za pomocą metody `filter()`.
4. Wyświetlenie tylko pasujących wyników.

---

### Licznik produktów

Aplikacja wyświetla aktualną liczbę produktów.

Licznik aktualizuje się po:

* dodaniu produktu,
* usunięciu produktu,
* zastosowaniu filtra.

---

## Model danych

Przykładowa struktura obiektu produktu:

```javascript
{
    id: 1,
    name: "Laptop Lenovo",
    category: "Elektronika",
    price: 2999.99
}
```

---

## Wykorzystane technologie

* HTML5
* CSS3
* JavaScript (ES6+)
* Bootstrap 5

---

## Wymagane mechanizmy JavaScript

Projekt wykorzystuje:

* `addEventListener()`
* `createElement()`
* `innerHTML`
* `querySelector()`
* `filter()`
* `push()`
* manipulację DOM

Kod zawiera komentarze sekcyjne ułatwiające nawigację i utrzymanie projektu.

---

## Uruchomienie projektu

1. Pobierz lub sklonuj repozytorium.
2. Otwórz folder projektu.
3. Uruchom plik `index.html` w dowolnej nowoczesnej przeglądarce internetowej.

Nie jest wymagany serwer ani dodatkowa konfiguracja.

---

## Autor

Maciej Strzelec
