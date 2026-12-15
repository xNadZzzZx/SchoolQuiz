# SchoolQuiz 1.1.0

Polska gra edukacyjna na Androida i do przeglądarki. Bez reklam i konta; nauka offline.

## Rozdziały
- Państwa Europy: 47 pytań, bez Cypru.
- Województwa Polski: 16 województw na mapie.
- Miasta wojewódzkie: 18 miast na mapie i 16 pytań o siedziby władz województw, w tym Bydgoszcz i Toruń oraz Gorzów Wielkopolski i Zielona Góra.
- Polska – test mieszany: pełny zestaw 50 pytań z dwóch rozdziałów Polski.

Każde pytanie ma sześć różnych odpowiedzi, w tym pięć dystraktorów z sąsiednich/pobliskich miejsc. W każdym rozdziale: pełny test, 15 pytań, powtórka błędów i osobny zapis postępów.

## Android
Gotowy APK: [latest-build](https://github.com/xNadZzzZx/SchoolQuiz/releases/tag/latest-build) lub public/SchoolQuiz.apk. GitHub Actions publikuje plik po udanym teście i kompilacji. Podpis debug może się zmienić między buildami; przed regularną dystrybucją należy skonfigurować stały prywatny klucz podpisu.

## Web
Włącz Settings → Pages → Deploy from a branch → main /docs. Można również otworzyć docs/index.html z pobranego repozytorium (wszystkie pliki muszą pozostać razem).

## Rozbudowa
Silnik: docs/quiz-core.js i docs/app.js; moduły: docs/modules/europe.js i docs/modules/poland.js. Nowy moduł rejestruje się w window.QUIZ_MODULES. Pola pytania: id, name, x, y, mapId, prompt, wrongOptions (co najmniej pięć), opcjonalnie context, explanation, point, category. Android pakuje ten sam katalog docs jako lokalne zasoby WebView.

## Dane
Europa: Natural Earth (public domain); granice uproszczone; zakres szkolny, w tym Kosowo i Kazachstan. Polska: uproszczona, ręcznie odwzorowana geometria mapy z przekazanej fotografii podręcznika (podział administracyjny 2025). Nie jest to mapa geodezyjna.
