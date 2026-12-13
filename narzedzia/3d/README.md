# Narzędzia meczu 3D (nie są częścią gry)

Ten folder nie jest ładowany przez grę. Trzyma pracę nad meczem 3D, żeby nie zginęła.

- Źródłem meczu 3D jest teraz plik `3d/m3d.js`. Pierwotne źródła (folder `game3d`) przepadły przy wymianie środowiska; zmiany robi się bezpośrednio w `3d/m3d.js`.
- `m3d_robocza.js` — kopia `m3d.js` z niewydanymi jeszcze zmianami (zapas na wypadek wymiany środowiska).
- `t3d_test.html` — strona testowa: ładuje `3d/m3d.js`, `window.M` to moduł 3D.
- `capture.py` — nagrywa 60 akcji z prawdziwego silnika gry (`index.html`) do `/tmp/caps.json`.
- `h.py` — harness: odtwarza nagraną akcję klatka po klatce (`G().play(i)`, `to(t)` — czas akcji, `info(id)`).
- `rel2.py` — sprawdza w chwili uderzenia odległość piłki od wnętrza dłoni i kierunek dłoni.
- `shots.py`, `vid.py` — klatki i filmiki z gry.

Uruchomienie: w katalogu z `index.html` i dowiązaniem `3d` → `python3 -m http.server 8800`, potem `python3 capture.py`, potem skrypty.
Animacje Blendera: `blender/vbanim.py` wczytuje `3d/vbanim.glb` (szkielet i akcje VB_*), pozwala je poprawiać i zapisuje z powrotem (sprawdzone: zapis bez zmian daje w grze identyczny ruch). Blender w chmurze: `pip install --break-system-packages bpy`. Pierwotne skrypty, z których powstały animacje, przepadły — poprawki robi się teraz na wczytanych akcjach.
