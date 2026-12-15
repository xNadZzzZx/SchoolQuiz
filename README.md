# SchoolQuiz 1.4.1

Polska gra edukacyjna na Androida i do przeglądarki. Bez reklam i konta internetowego; nauka offline. Lokalne profile graczy z niezależnym zapisem wyników, rekordów, powtórek i historii (do 100 ostatnich rund na rozdział). Dotychczasowy zapis jest przypisywany profilowi „Gracz 1”, którego nazwę można zmienić bezpośrednio w menu głównym przyciskiem „Zmień imię”, a następnie „Zapisz imię”. Zmiana imienia nie resetuje statystyk. Usunięcie aplikacji może usunąć dane.

## Przedmioty
Menu Klasa 7 · Tyczyn: Geografia (147 pytań), Matematyka, Fizyka, Chemia, Biologia, Historia, Język polski, Język angielski i Pozostałe przedmioty. Poza geografią sekcje oczekują na materiały. Rejestr w `docs/subjects.js`; nowe moduły mają `subjectId` odpowiadający przedmiotowi i `topicId` odpowiadający tematowi. Dla kolejnych materiałów dodaj w rejestrze temat, tytuł książki, wydawcę i strony; opcjonalne `sourcePages` modułu i `sourcePage` pytania uszczegóławiają źródło.

## Geografia – tematy podręcznika
**Temat 1. Mapa polityczna Europy i podział administracyjny Polski** (rozdział 2: Ludność i urbanizacja w Polsce), Planeta Nowa 7, podręcznik do geografii dla klasy 7 szkoły podstawowej, Nowa Era, strony 88–90. Pod tym tematem znajdują się wszystkie dotychczasowe quizy (147 unikalnych pytań). Każdy zestaw pokazuje zakres stron, a po odpowiedzi wyświetla się odsyłacz do odpowiedniej strony lub zakresu. Identyfikatory quizów i zapisy graczy pozostają niezmienione.

### Zestawy ćwiczeń – temat 1
- Państwa Europy: 47 pytań, bez Cypru.
- Województwa Polski: 16 województw na mapie.
- Miasta wojewódzkie: 18 miast na mapie i 16 pytań o siedziby władz województw, w tym Bydgoszcz i Toruń oraz Gorzów Wielkopolski i Zielona Góra.
- Polska – test mieszany: pełny zestaw 50 pytań z dwóch rozdziałów mapy Polski.
- Teoria – Europa i Polska: 50 pytań na podstawie stron 88–90; wyjaśnienia i numer strony po odpowiedzi. Dane administracyjne dotyczą 2025 r.
- Wielki test mieszany: 147 niepowtarzających się pozycji z czterech głównych rozdziałów (47 Europa + 16 województwa + 34 miasta + 50 teoria).

Po rundzie zakładka „Błędne odpowiedzi” pokazuje pytanie, wybraną i poprawną odpowiedź wraz z literami, mapę (dla zadań mapowych) i wyjaśnienia. Szczegóły ostatnich 10 rund na rozdział są dostępne również w historii gracza; starsze rundy zachowują podsumowanie (do 100).

Każde pytanie ma sześć różnych odpowiedzi, w tym pięć wiarygodnych dystraktorów, w mapach głównie z sąsiednich/pobliskich miejsc. W każdym rozdziale: pełny test, 15 pytań, powtórka błędów i osobny zapis postępów.

## Android
Gotowy APK: [latest-build](https://github.com/xNadZzzZx/SchoolQuiz/releases/tag/latest-build) lub public/SchoolQuiz.apk. GitHub Actions publikuje plik po udanym teście i kompilacji. Podpis debug może się zmienić między buildami; przed regularną dystrybucją należy skonfigurować stały prywatny klucz podpisu.

## Web
Włącz Settings → Pages → Deploy from a branch → main /docs. Można również otworzyć docs/index.html z pobranego repozytorium (wszystkie pliki muszą pozostać razem).

## Rozbudowa
Silnik: docs/quiz-core.js i docs/app.js; profile: docs/profiles.js; moduły: docs/modules/europe.js, docs/modules/poland.js, docs/modules/theory.js oraz docs/modules/mixed.js. Nowy moduł rejestruje się w window.QUIZ_MODULES. Pola pytania: id, name, x, y, mapId, prompt, wrongOptions (co najmniej pięć), opcjonalnie context, explanation, point, category. Pytania tekstowe mają kind: 'text', bez geometrii, a opcjonalnie sourcePage; moduł mieszany wskazuje sourceId. Android pakuje ten sam katalog docs jako lokalne zasoby WebView.

## Dane
Europa: Natural Earth (public domain); granice uproszczone; zakres szkolny, w tym Kosowo i Kazachstan. Polska: uproszczona, ręcznie odwzorowana geometria mapy z przekazanej fotografii podręcznika (podział administracyjny 2025). Nie jest to mapa geodezyjna.
