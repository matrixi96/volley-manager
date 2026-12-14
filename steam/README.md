# Golden Set na Steamie — przygotowanie techniczne

## Co jest gotowe w grze

- **Zapisy w plikach.** Na komputerze każdy zapis (autozapis i sloty 1–6) jest też plikiem `.json` w folderze
  `%APPDATA%\Golden Set\saves`. Przy starcie gra wczytuje plik (może przyjść z chmury z innego komputera).
  Poprzednia wersja pliku zostaje jako `.bak`. Przy zamykaniu okna gra najpierw zapisuje, potem się zamyka.
- **Osiągnięcia Steam.** 50 osiągnięć (lista w `achievements.csv`) jest powiązanych z osiągnięciami w grze.
  Gdy gracz zdobędzie je w grze, odblokowują się na Steamie, także te zdobyte wcześniej, przy pierwszym zapisie.
- **Steamworks.** Aplikacja używa biblioteki `steamworks.js`. Steam działa tylko, gdy gra jest uruchomiona ze Steama.
  Bez Steama gra działa normalnie, tak jak dziś. Nakładka Steam (Shift+Tab) jest włączona.
- **Aktualizacje.** Gdy gra działa ze Steama, nie sprawdza nowych wersji na GitHubie, bo aktualizacje robi Steam.
- **Paczka pod Steam.** Każda kompilacja Windows publikuje w Releases (`windows-latest`) plik `GoldenSet-Steam.zip`:
  zwykły folder gry, bez instalatora. Jego zawartość wgrywa się na Steam.

## Co trzeba zrobić w panelu Steamworks (partner.steamgames.com)

1. **App ID.** Rejestracja w Steam Direct (opłata 100 USD za grę). Po rejestracji dostajesz numer App ID.
2. **Steam Cloud** (Aplikacja → Steam Cloud):
   - limit np. 500 MB i 50 plików na gracza,
   - Auto-Cloud: ścieżka główna `WinAppDataRoaming`, podfolder `Golden Set/saves`, wzorzec `*.json`, bez podfolderów.
3. **Osiągnięcia** (Statystyki i osiągnięcia):
   - dodaj 50 osiągnięć z `achievements.csv`; **nazwa API musi być dokładnie taka jak w kolumnie `api_name`**,
   - nazwy i opisy po polsku i angielsku są w tym samym pliku,
   - ikony 64×64: `icons/NAZWA.jpg` (odblokowana) i `icons/NAZWA_locked.jpg` (zablokowana),
   - po dodaniu kliknij „Opublikuj”.
4. **Depot i uruchamianie** (Instalacja → Ogólne):
   - plik uruchamiany: `Golden Set.exe` (system Windows, 64-bit),
   - zawartość depotu: rozpakowany folder `GoldenSet` z `GoldenSet-Steam.zip`,
   - wgrywanie: SteamPipe (`steamcmd` albo SteamPipe GUI z Steamworks SDK).
5. **Strona sklepu.** Opisy, zrzuty ekranu, zwiastun, wymagania sprzętowe, ocena wiekowa i data premiery.
   To osobny etap, niezwiązany z kodem.

## Test przed premierą

- Zainstaluj grę ze Steama (gałąź testowa w Steamworks) i sprawdź:
  - nakładkę Shift+Tab,
  - czy osiągnięcie „Pierwsze zwycięstwo” odblokowuje się po wygranym meczu,
  - zapis na jednym komputerze i wczytanie na drugim (Steam Cloud).
- Do testów przed nadaniem App ID można położyć obok `Golden Set.exe` plik `steam_appid.txt` z numerem `480`
  (testowa aplikacja Valve). Działa wtedy nakładka, ale osiągnięcia z naszej listy nie istnieją w tej aplikacji.
- W gotowej wersji na Steam **nie** dołączaj `steam_appid.txt`. Steam sam podaje numer gry.

## Pliki w tym folderze

- `achievements.csv` — 50 osiągnięć: nazwa API, nazwa i opis PL, nazwa i opis EN, ścieżki ikon.
- `icons/` — 100 ikon 64×64 (odblokowane i zablokowane).
- `sklep.md` — teksty na stronę sklepu (krótki i długi opis PL/EN, wymagania, propozycja tagów).
- `screens/` — zrzuty ekranu 1920×1080 z gry, po polsku (`pl_…`) i po angielsku (`en_…`).
- `grafiki/` — grafiki sklepu i biblioteki w wymaganych rozmiarach (nagłówek 920×430, mała 462×174, główna 1232×706,
  pionowa 748×896, biblioteka 600×900, tło biblioteki 3840×1240, logo 1280×720 z przezroczystym tłem).
  To szkice w stylu gry; profesjonalna ilustracja zwykle lepiej sprzedaje.

## Wersja demo (np. na Steam Next Fest)

- Demo to ta sama gra z plikiem `www/demo.flag`. Można zagrać cały pierwszy sezon (z play-off).
  1 czerwca, gdy zaczyna się nowy sezon, pojawia się ekran końca demo z podsumowaniem i przyciskiem do sklepu.
- Zapis demo leży w tym samym folderze co zapis pełnej wersji, więc po zakupie gra toczy się dalej od tego miejsca.
- Paczka: `GoldenSet-Demo-Steam.zip` w Releases (`windows-latest`).
- W Steamworks demo zakłada się jako osobną aplikację typu „Demo” powiązaną z grą (bez dodatkowej opłaty).
  Ma własne App ID i własny depot. Osiągnięć i Steam Cloud w demo nie trzeba ustawiać.
- Przycisk „Zobacz pełną wersję na Steamie” prowadzi na razie do wyszukiwarki sklepu. Po nadaniu App ID warto
  podmienić `DEMO_URL` w `src/demo.js` na adres strony gry.
- Test: `node tests/demo.js` (w przeglądarce tryb demo włącza `?demo=1` w adresie).
