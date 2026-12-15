# SchoolQuiz

Polska gra edukacyjna na Androida i do przeglądarki. Moduł Geografia: 47 państw z poprzedniej mapy, bez Cypru. Sześć odpowiedzi, sąsiednie kraje jako dystraktory, tryb pełny i szybki, powtórka błędów, lokalny zapis postępów. Bez reklam i konta.

## Android
GitHub Actions → Android APK → najnowsze udane uruchomienie → Artifacts → SchoolQuiz-debug. Rozpakuj ZIP i zainstaluj APK testowy. Podpis debug może zmieniać się między buildami; przed regularną dystrybucją należy skonfigurować stały klucz podpisu.

## Web
Włącz Settings → Pages → Deploy from a branch → main /docs. Można również otworzyć docs/index.html z pobranego repozytorium (wszystkie pliki muszą pozostać razem).

## Rozbudowa
Silnik i interfejs: docs/app.js oraz docs/style.css. Dane quizu: docs/modules/europe.js. Dodaj kolejny moduł do window.QUIZ_MODULES i jego skrypt do index.html; dla innego typu pytań rozbuduj funkcję renderującą. Android pakuje ten sam katalog docs jako lokalne zasoby WebView.

Mapa: Natural Earth, public domain, uproszczone granice i punkty mikropaństw. Cypr jest tylko tłem geograficznym, nie jest pytaniem ani odpowiedzią. Zestaw zachowuje zakres szkolnej mapy, w tym Kosowo i Kazachstan.
