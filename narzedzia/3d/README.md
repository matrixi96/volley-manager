# Narzędzia meczu 3D (nie są częścią gry)

Ten folder nie jest ładowany przez grę. Trzyma pracę nad meczem 3D, żeby nie zginęła.

- Czytelne źródła meczu 3D są w `tools/m3d` (główny plik `m3d.src.js`). Plik `3d/m3d.js` powstaje z nich: `NM=<node_modules> node tools/m3d/build.mjs` — nie zmieniaj go ręcznie. Po zmianie podnieś numer w `sw.js`, inaczej gra może wczytać starą wersję z pamięci.
- `m3d_robocza.js` — kopia `m3d.js` z niewydanymi jeszcze zmianami (zapas na wypadek wymiany środowiska).
- `t3d_test.html` — strona testowa: ładuje `3d/m3d.js`, `window.M` to moduł 3D.
- `capture.py` — nagrywa 60 akcji z prawdziwego silnika gry (`index.html`) do `/tmp/caps.json`.
- `h.py` — harness: odtwarza nagraną akcję klatka po klatce (`G().play(i)`, `to(t)` — czas akcji, `info(id)`).
- `rel2.py` — sprawdza w chwili uderzenia odległość piłki od wnętrza dłoni i kierunek dłoni.
- `shots.py`, `vid.py` — klatki i filmiki z gry.

Uruchomienie: w katalogu z `index.html` i dowiązaniem `3d` → `python3 -m http.server 8800`, potem `python3 capture.py`, potem skrypty.
Animacje Blendera: `blender/vbanim.py` wczytuje `3d/vbanim.glb` (szkielet i akcje VB_*), pozwala je poprawiać i zapisuje z powrotem (sprawdzone: zapis bez zmian daje w grze identyczny ruch). Blender w chmurze: `pip install --break-system-packages bpy`. Pierwotne skrypty, z których powstały animacje, przepadły — poprawki robi się teraz na wczytanych akcjach.

## Ruchy siatkarskie (od v327)

Plik `3d/vbanim.glb` powstaje ze skryptów w `ruchy/`: `python3 narzedzia/3d/ruchy/buduj.py` (potrzebne: numpy, scipy).
- `clips.py` — pozy kluczowe każdego ruchu, `solve.py` — ustawianie rąk i nóg na szkielecie z gry, `szkielet.py` — odczyt plików GLB.
- Skrypt wypisuje chwilę kontaktu, miejsce piłki i tor rozbiegu; te liczby są wpisane w `tools/m3d/ruchy.js`. Po zmianie ruchu trzeba je przepisać i zbudować `m3d.js`.
- Ułożenie zaakceptowane przez właściciela gry, nie zmieniać: odbicie górą — całe dłonie powyżej nosa, piłka tuż nad czołem; odbicie dołem — ręce proste w łokciach, dłonie splecione, kciuki obok siebie i do przodu.
- Skrypty Blendera wczytają też nowy plik, ale kolejne uruchomienie `buduj.py` nadpisze poprawki zrobione w Blenderze.
