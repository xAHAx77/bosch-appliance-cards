# Bosch Appliance Cards

Dashboard-Karten für Bosch-Hausgeräte mit Home Connect in Home Assistant.
*Dashboard cards for Bosch Home Connect appliances. Card language can be set to German, English or French.*

> Inoffizielles Projekt. Keine Verbindung zu Bosch, BSH oder Home Connect. Alle Marken gehören ihren Inhabern.

![Geschirrspüler-Karte](docs/geschirrspueler.png)

## Entstehung mit KI

Dieses Projekt ist mit Unterstützung von **Claude**, einem KI-Assistenten von Anthropic, entstanden. Code und Dokumentation sind überwiegend KI-generiert, nach den Vorgaben des Projektinhabers. Anthropic ist an dem Projekt nicht beteiligt und übernimmt dafür keine Verantwortung. Nutzung auf eigene Gefahr, siehe [LICENSE](LICENSE).

*AI disclosure: This project was created with the help of Claude, an AI assistant by Anthropic. Code and documentation are largely AI-generated. Anthropic is not affiliated with this project.*

## Karten

| Gerät | Kartentyp | Stand |
|---|---|---|
| Geschirrspüler | `custom:bosch-dishwasher-card` | verfügbar (entwickelt für SBD6TCX00E) |
| Dampfgarer | `custom:bosch-steam-oven-card` | verfügbar (entwickelt für CDG714XB1) |
| Trockner | `custom:bosch-dryer-card` | verfügbar (entwickelt für WQB246C40) |
| Waschmaschine | – | später |

## Voraussetzungen

- Home Assistant mit der offiziellen Integration **Home Connect**
- Für Warnungen: Meldungssensoren auf der Geräteseite aktivieren (standardmäßig deaktiviert)

## Installation

**Marketplace (ab Home Assistant 2026.11) bzw. HACS:** Dieses Repository per Link als benutzerdefiniertes Repository vom Typ *Dashboard* hinzufügen und herunterladen.

**Manuell:** `dist/bosch-appliance-cards.js` nach `/config/www/` kopieren und `/local/bosch-appliance-cards.js` als JavaScript-Modul unter den Dashboard-Ressourcen eintragen.

## Geschirrspüler-Karte

Alle Werte lassen sich im visuellen Editor einstellen.

```yaml
type: custom:bosch-dishwasher-card
sprache: de                      # de | en | fr
meldungen: mehrzeilig            # mehrzeilig | einzeilig
laufrichtung: rechts_nach_links  # rechts_nach_links | links_nach_rechts
trennzeichen: "***"
programmwahl: tasten             # tasten | drehknopf (Trockner: Standard drehknopf)
# title: Mein Geschirrspüler     # optional
# device_id: ...                 # optional, sonst automatisch
```

## Dampfgarer-Karte

Gemeinsame Einstellungen wie beim Geschirrspüler, zusätzlich:

```yaml
type: custom:bosch-steam-oven-card   # der frühere Typ custom:dampfgarer-card funktioniert weiter
standard_programm: daempfen          # optional: daempfen | regenerieren | gaeren | auftauen
standard_temperatur: 100             # optional, °C
standard_dauer: 20                   # optional, Minuten
```

## Trockner-Karte

Einstellungen wie beim Geschirrspüler.

- **Favorit:** 3 Sekunden halten speichert Programm und Trockenziel (je Home-Assistant-Benutzer), kurz tippen ruft sie auf.
- **SmartDry:** wählt das Programm „Connected dry“, sofern der Trockner es meldet.
- **5 Hemden, Business, 1 Hemd, Knitterschutz, SpeedPerfect, Schontrocknen, Halbe Beladung:** nur am Gerät bedienbar, die Home-Connect-Integration bietet sie nicht an.

```yaml
type: custom:bosch-dryer-card
```

## Standardeinstellungen beim Einschalten

```yaml
# Geschirrspüler
standard_programm: auto          # intensiv | auto | eco | leise | express | maschinenpflege
standard_zusatz_1: halbe_beladung  # extra_trocknen | halbe_beladung | speed_perfect (optional)
standard_zusatz_2: speed_perfect   # optional

# Trockner
standard_programm: cotton        # Programmname des Geräts, im Editor auswählbar
standard_trockenziel: schranktrocken  # schranktrocken_plus | schranktrocken | buegeltrocken
```

Geschirrspüler und Trockner erhalten die Vorgaben, wenn die Karte das Einschalten sieht (Dashboard geöffnet) oder höchstens 2 Minuten danach geöffnet wird. Ohne offenes Dashboard passiert nichts; dafür eignet sich eine Automation.

## Entwicklung

- `src/i18n/`: je Sprache eine Datei. Für eine neue Sprache `de.js` kopieren, `I18N.<kürzel>` umbenennen und die Texte übersetzen; `build.py` meldet fehlende Schlüssel
- `src/common/`: Grundgerüst der Karte, Editor, Meldungsleiste, Design
- `src/devices/`: je Gerät eine Datei mit den Abweichungen (Programme, Meldungen, Bedienelemente)

Nach Änderungen `python3 build.py` ausführen. Ein neues Gerät ist eine weitere Klasse, die von `BoschCard` erbt.
