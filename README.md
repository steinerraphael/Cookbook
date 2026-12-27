# Cookbook V1

Private Rezeptgalerie (60 Gerichte / 63 Originalrezeptkarten).

**Importstatus:** Repository initialisiert. Das vollständige V1-PWA-Paket (App, Datenbank, Originalbilder, Manifest, Service Worker und Icons) wurde noch nicht in GitHub übertragen. Zum Import das bereitgestellte `Cookbook_V1_PWA.zip` entpacken und dessen Inhalt direkt in das Repository kopieren.

## Start
Im entpackten App-Ordner `python -m http.server 8000` ausführen und `http://localhost:8000` im Browser öffnen. Über HTTPS oder localhost kann die PWA installiert werden.

## Funktionen
Suche, kombinierbare Filter, Favoriten, Rezeptvarianten, Originalkarten, getrennte 2/3/4-Portionsmengen, Wiederholungen, Mengenaggregation, Vorratsabzug, Einkaufsgruppen, Checklisten, eigene Einkaufspositionen, CSV und Kopierexport, Sicherungsimport/-export.

## Datenschutz
Private Rezeptbilder und Daten im Klartext: nicht auf öffentliche GitHub Pages hochladen. Für produktive Nutzung geschütztes Hosting bzw. private Supabase-Storage- und DB-Zugriffe mit Auth/RLS. Keine Trello-Tokens im Client speichern. Der direkte Trello-API-Export ist noch nicht implementiert.

## Datenqualität
Rezeptdaten noch nicht vollständig gegengeprüft. Basiszutaten teilweise ohne Mengen, Haltbarkeitsgruppen heuristisch, keine automatische Umrechnung g/Stück oder Packungs-/Abtropfgewichte. Kochanleitungen als Originalbilder. V1 speichert Daten lokal, ohne Gerätesynchronisierung.
