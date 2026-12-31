/* Bosch Appliance Cards 1.5.2 – erzeugt mit build.py, bitte in src/ ändern */
/* Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert. */
(() => {
const I18N = {};
// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Deutsch. Zwischen den Klammern steht reines JSON, build.py prüft die Schlüssel.
I18N.de = {
  "language.name": "Deutsch",
  "common.delay": "Zeit-\nvorwahl",
  "common.start": "Start",
  "common.stop": "Stopp",
  "common.pause": "Pause",
  "common.resume": "Weiter",
  "common.remote_start": "Remote\nStart",
  "common.wlan": "WLAN",
  "common.door": "Tür",
  "common.program": "Programm",
  "common.power": "Ein/Aus",
  "common.only_at_appliance": "Nur am Gerät aktivierbar",
  "state.inactive": "Aus",
  "state.ready": "Bereit",
  "state.delayedstart": "Startzeit gewählt",
  "state.run": "Läuft",
  "state.pause": "Pausiert",
  "state.actionrequired": "Eingriff nötig",
  "state.finished": "Fertig",
  "state.error": "Störung",
  "state.aborting": "Abbruch",
  "msg.error": "Störung – bitte Display am Gerät prüfen",
  "msg.action_required": "Eingriff am Gerät nötig",
  "msg.door_open": "Tür ist offen",
  "msg.remote_off": "Fernstart am Gerät nicht freigegeben",
  "msg.program_aborted": "Programm abgebrochen",
  "msg.none": "Keine Meldungen",
  "msg.not_offered": "Wird von Home Connect nicht angeboten",
  "msg.action_failed": "Aktion fehlgeschlagen",
  "confirm.power_off": "Programm läuft. Wirklich ausschalten?",
  "confirm.abort": "Programm wirklich abbrechen?",
  "editor.title": "Überschrift (leer = automatisch)",
  "editor.device_id": "Gerät (leer = automatisch finden)",
  "editor.sprache": "Sprache",
  "editor.meldungen": "Darstellung der Meldungen",
  "editor.laufrichtung": "Laufrichtung",
  "editor.trennzeichen": "Trennzeichen",
  "editor.programmwahl": "Programmwahl",
  "editor.standard_programm": "Standardprogramm beim Einschalten",
  "editor.standard_temperatur": "Standardtemperatur in °C (leer = Programmvorgabe)",
  "editor.standard_dauer": "Standarddauer in Minuten (leer = 20)",
  "option.buttons": "Tasten",
  "option.knob": "Drehknopf (rund)",
  "option.multiline": "Mehrzeilig",
  "option.singleline": "Einzeilig (Laufschrift)",
  "option.rtl": "Von rechts nach links",
  "option.ltr": "Von links nach rechts",
  "option.none": "Keines (Auswahl des Geräts)",
  "dishwasher.name": "Geschirrspüler",
  "dishwasher.picker": "Bosch Geschirrspüler",
  "dishwasher.not_found": "Kein Home-Connect-Geschirrspüler gefunden.",
  "dishwasher.offline": "Geschirrspüler nicht verbunden",
  "dishwasher.finished": "Programm beendet – Geschirr kann ausgeräumt werden",
  "dishwasher.intensive": "Intensiv\n70°",
  "dishwasher.auto": "Auto\n45–65°",
  "dishwasher.eco": "Eco\n50°",
  "dishwasher.silent": "Leise\n50°",
  "dishwasher.express": "Express\n60°",
  "dishwasher.care": "Maschinen-\npflege",
  "dishwasher.extra_dry": "Extra\nTrocknen",
  "dishwasher.half_load": "Halbe\nBeladung",
  "dishwasher.speed": "Speed\nPerfect+",
  "dishwasher.salt": "Salz",
  "dishwasher.rinse": "Klarspüler",
  "dishwasher.salt_blocked": "Spezialsalz nachfüllen – Start blockiert",
  "dishwasher.salt_empty": "Spezialsalz nachfüllen",
  "dishwasher.salt_low": "Spezialsalz fast leer",
  "dishwasher.rinse_empty": "Klarspüler nachfüllen",
  "dishwasher.rinse_low": "Klarspüler fast leer",
  "dishwasher.care_due": "Maschinenpflege fällig",
  "dishwasher.care_filter_due": "Maschinenpflege und Siebreinigung fällig",
  "dishwasher.filter": "Siebe reinigen",
  "dishwasher.sensors_disabled": "Salz-/Klarspüler-Sensoren sind noch deaktiviert",
  "steam.name": "Dampfgarer",
  "steam.picker": "Bosch Dampfgarer",
  "steam.not_found": "Kein Home-Connect-Dampfgarer gefunden.",
  "steam.offline": "Dampfgarer nicht verbunden",
  "steam.finished": "Programm beendet – Gargut kann entnommen werden",
  "steam.steam": "Dämpfen\n30–100°",
  "steam.reheat": "Regene-\nrieren",
  "steam.proving": "Gären\n30–50°",
  "steam.defrost": "Auftauen\n30–60°",
  "steam.steam_name": "Dämpfen",
  "steam.reheat_name": "Regenerieren",
  "steam.proving_name": "Gären",
  "steam.defrost_name": "Auftauen",
  "steam.temperature": "Temperatur",
  "steam.duration": "Dauer",
  "steam.alarm": "Wecker",
  "steam.actual": "Ist",
  "steam.water_empty": "Wassertank füllen",
  "steam.descale_blocked": "Gerät gesperrt – bitte entkalken",
  "steam.descale_overdue": "Entkalken überfällig",
  "steam.descale_due": "Gerät entkalken",
  "steam.preheated": "Aufheizen beendet",
  "steam.alarm_elapsed": "Wecker abgelaufen",
  "steam.close_door": "Bitte zuerst die Tür schließen",
  "dryer.name": "Trockner",
  "dryer.picker": "Bosch Trockner",
  "dryer.not_found": "Kein Home-Connect-Trockner gefunden.",
  "dryer.offline": "Trockner nicht verbunden",
  "dryer.finished": "Programm beendet – Wäsche kann entnommen werden",
  "dryer.reminder": "Erinnerung: Flusensieb reinigen und Wasserbehälter leeren",
  "dryer.cupboard_plus": "schrank-\ntrocken plus",
  "dryer.cupboard": "schrank-\ntrocken",
  "dryer.iron": "bügel-\ntrocken",
  "dryer.shirts5": "5\nHemden",
  "dryer.business": "Business",
  "dryer.shirt1": "1\nHemd",
  "dryer.anticrease": "Knitter-\nschutz",
  "dryer.speed": "Speed\nPerfect",
  "dryer.gentle": "Schon-\ntrocknen",
  "dryer.half_load": "Halbe\nBeladung",
  "dryer.favorite": "Favorit\n3 s halten",
  "dryer.smartdry": "Smart\nDry",
  "dryer.finish_in": "Fertig\nin",
  "dryer.device_only": "ist nur am Gerät bedienbar",
  "dryer.favorite_saved": "Favorit gespeichert",
  "dryer.favorite_missing": "Noch kein Favorit gespeichert – Taste 3 Sekunden halten",
  "dryer.no_smartdry": "SmartDry wird von diesem Trockner nicht an Home Assistant gemeldet",
  "dryer.program.cotton": "Baumwolle",
  "dryer.program.cotton_cotton_eco": "Baumwolle Eco",
  "dryer.program.cotton_eco_4060": "Baumwolle Eco",
  "dryer.program.easy_care_easy_care": "Pflegeleicht",
  "dryer.program.synthetic": "Pflegeleicht",
  "dryer.program.mix": "Schnell/Mix",
  "dryer.program.bedlinens": "Bettwäsche",
  "dryer.program.delicates": "Extra Fein",
  "dryer.program.hygiene": "Hygiene Plus",
  "dryer.program.outdoor_sportswear": "Sportswear",
  "dryer.program.business_shirts": "Blusen/Hemden",
  "dryer.program.towels": "Handtücher",
  "dryer.program.time_warm": "Zeitprogramm warm",
  "dryer.program.connected_dry": "SmartDry",
  "error.meldungen": "meldungen: einzeilig oder mehrzeilig",
  "error.laufrichtung": "laufrichtung: rechts_nach_links oder links_nach_rechts",
  "error.programmwahl": "programmwahl: tasten oder drehknopf",
  "error.standard_programm": "standard_programm: daempfen, regenerieren, gaeren, auftauen",
  "picker.description": "Bedienleiste mit Meldungszeile",
  "editor.standard_zusatz_1": "Standard-Zusatzfunktion 1",
  "editor.standard_zusatz_2": "Standard-Zusatzfunktion 2",
  "editor.standard_trockenziel": "Standard-Trockenziel",
  "option.no_extra": "Keine",
  "msg.default_unavailable": "Eine Standardeinstellung ist auf diesem Gerät nicht verfügbar",
  "error.standard_dishwasher": "standard_programm: intensiv, auto, eco, leise, express, maschinenpflege; standard_zusatz: extra_trocknen, halbe_beladung, speed_perfect",
  "error.standard_trockenziel": "standard_trockenziel: schranktrocken_plus, schranktrocken, buegeltrocken"
};

// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// English. Zwischen den Klammern steht reines JSON, build.py prüft die Schlüssel.
I18N.en = {
  "language.name": "English",
  "common.delay": "Delay\ntimer",
  "common.start": "Start",
  "common.stop": "Stop",
  "common.pause": "Pause",
  "common.resume": "Resume",
  "common.remote_start": "Remote\nStart",
  "common.wlan": "Wi-Fi",
  "common.door": "Door",
  "common.program": "Program",
  "common.power": "On/Off",
  "common.only_at_appliance": "Can only be enabled on the appliance",
  "state.inactive": "Off",
  "state.ready": "Ready",
  "state.delayedstart": "Delayed start",
  "state.run": "Running",
  "state.pause": "Paused",
  "state.actionrequired": "Action required",
  "state.finished": "Finished",
  "state.error": "Error",
  "state.aborting": "Aborting",
  "msg.error": "Error – please check the appliance display",
  "msg.action_required": "Action required at the appliance",
  "msg.door_open": "Door is open",
  "msg.remote_off": "Remote start is not enabled on the appliance",
  "msg.program_aborted": "Program aborted",
  "msg.none": "No messages",
  "msg.not_offered": "Not offered by Home Connect",
  "msg.action_failed": "Action failed",
  "confirm.power_off": "A program is running. Really switch off?",
  "confirm.abort": "Really abort the program?",
  "editor.title": "Title (empty = automatic)",
  "editor.device_id": "Device (empty = detect automatically)",
  "editor.sprache": "Language",
  "editor.meldungen": "Message layout",
  "editor.laufrichtung": "Scroll direction",
  "editor.trennzeichen": "Separator",
  "editor.programmwahl": "Program selector",
  "editor.standard_programm": "Default program at power-on",
  "editor.standard_temperatur": "Default temperature in °C (empty = program default)",
  "editor.standard_dauer": "Default duration in minutes (empty = 20)",
  "option.buttons": "Buttons",
  "option.knob": "Rotary knob (round)",
  "option.multiline": "Multiple lines",
  "option.singleline": "Single line (ticker)",
  "option.rtl": "Right to left",
  "option.ltr": "Left to right",
  "option.none": "None (appliance selection)",
  "dishwasher.name": "Dishwasher",
  "dishwasher.picker": "Bosch dishwasher",
  "dishwasher.not_found": "No Home Connect dishwasher found.",
  "dishwasher.offline": "Dishwasher not connected",
  "dishwasher.finished": "Program finished – dishes can be unloaded",
  "dishwasher.intensive": "Intensive\n70°",
  "dishwasher.auto": "Auto\n45–65°",
  "dishwasher.eco": "Eco\n50°",
  "dishwasher.silent": "Silent\n50°",
  "dishwasher.express": "Express\n60°",
  "dishwasher.care": "Machine\ncare",
  "dishwasher.extra_dry": "Extra\nDry",
  "dishwasher.half_load": "Half\nLoad",
  "dishwasher.speed": "Speed\nPerfect+",
  "dishwasher.salt": "Salt",
  "dishwasher.rinse": "Rinse aid",
  "dishwasher.salt_blocked": "Refill dishwasher salt – start blocked",
  "dishwasher.salt_empty": "Refill dishwasher salt",
  "dishwasher.salt_low": "Dishwasher salt almost empty",
  "dishwasher.rinse_empty": "Refill rinse aid",
  "dishwasher.rinse_low": "Rinse aid almost empty",
  "dishwasher.care_due": "Machine care due",
  "dishwasher.care_filter_due": "Machine care and filter cleaning due",
  "dishwasher.filter": "Clean the filters",
  "dishwasher.sensors_disabled": "Salt and rinse aid sensors are still disabled",
  "steam.name": "Steam oven",
  "steam.picker": "Bosch steam oven",
  "steam.not_found": "No Home Connect steam oven found.",
  "steam.offline": "Steam oven not connected",
  "steam.finished": "Program finished – food can be taken out",
  "steam.steam": "Steam\n30–100°",
  "steam.reheat": "Re-\nheat",
  "steam.proving": "Proving\n30–50°",
  "steam.defrost": "Defrost\n30–60°",
  "steam.steam_name": "Steam",
  "steam.reheat_name": "Reheat",
  "steam.proving_name": "Proving",
  "steam.defrost_name": "Defrost",
  "steam.temperature": "Temperature",
  "steam.duration": "Duration",
  "steam.alarm": "Alarm",
  "steam.actual": "Now",
  "steam.water_empty": "Fill the water tank",
  "steam.descale_blocked": "Appliance locked – please descale",
  "steam.descale_overdue": "Descaling overdue",
  "steam.descale_due": "Descale the appliance",
  "steam.preheated": "Preheating finished",
  "steam.alarm_elapsed": "Alarm elapsed",
  "steam.close_door": "Please close the door first",
  "dryer.name": "Dryer",
  "dryer.picker": "Bosch dryer",
  "dryer.not_found": "No Home Connect dryer found.",
  "dryer.offline": "Dryer not connected",
  "dryer.finished": "Program finished – laundry can be taken out",
  "dryer.reminder": "Reminder: clean the lint filter and empty the water container",
  "dryer.cupboard_plus": "cupboard\ndry plus",
  "dryer.cupboard": "cupboard\ndry",
  "dryer.iron": "iron\ndry",
  "dryer.shirts5": "5\nshirts",
  "dryer.business": "Business",
  "dryer.shirt1": "1\nshirt",
  "dryer.anticrease": "Anti-\ncrease",
  "dryer.speed": "Speed\nPerfect",
  "dryer.gentle": "Gentle\ndry",
  "dryer.half_load": "Half\nload",
  "dryer.favorite": "Favorite\nhold 3 s",
  "dryer.smartdry": "Smart\nDry",
  "dryer.finish_in": "Finished\nin",
  "dryer.device_only": "can only be operated on the appliance",
  "dryer.favorite_saved": "Favorite saved",
  "dryer.favorite_missing": "No favorite saved yet – hold the button for 3 seconds",
  "dryer.no_smartdry": "This dryer does not report SmartDry to Home Assistant",
  "dryer.program.cotton": "Cottons",
  "dryer.program.cotton_cotton_eco": "Cottons Eco",
  "dryer.program.cotton_eco_4060": "Cottons Eco",
  "dryer.program.easy_care_easy_care": "Easy care",
  "dryer.program.synthetic": "Easy care",
  "dryer.program.mix": "Quick/Mix",
  "dryer.program.bedlinens": "Bed linen",
  "dryer.program.delicates": "Delicates",
  "dryer.program.hygiene": "Hygiene Plus",
  "dryer.program.outdoor_sportswear": "Sportswear",
  "dryer.program.business_shirts": "Shirts",
  "dryer.program.towels": "Towels",
  "dryer.program.time_warm": "Timed warm",
  "dryer.program.connected_dry": "SmartDry",
  "error.meldungen": "meldungen: einzeilig or mehrzeilig",
  "error.laufrichtung": "laufrichtung: rechts_nach_links or links_nach_rechts",
  "error.programmwahl": "programmwahl: tasten or drehknopf",
  "error.standard_programm": "standard_programm: daempfen, regenerieren, gaeren, auftauen",
  "picker.description": "Control panel with message line",
  "editor.standard_zusatz_1": "Default extra function 1",
  "editor.standard_zusatz_2": "Default extra function 2",
  "editor.standard_trockenziel": "Default drying target",
  "option.no_extra": "None",
  "msg.default_unavailable": "A default setting is not available on this appliance",
  "error.standard_dishwasher": "standard_programm: intensiv, auto, eco, leise, express, maschinenpflege; standard_zusatz: extra_trocknen, halbe_beladung, speed_perfect",
  "error.standard_trockenziel": "standard_trockenziel: schranktrocken_plus, schranktrocken, buegeltrocken"
};

// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Français. Zwischen den Klammern steht reines JSON, build.py prüft die Schlüssel.
I18N.fr = {
  "language.name": "Français",
  "common.delay": "Départ\ndifféré",
  "common.start": "Départ",
  "common.stop": "Arrêt",
  "common.pause": "Pause",
  "common.resume": "Reprendre",
  "common.remote_start": "Départ\nà distance",
  "common.wlan": "Wi-Fi",
  "common.door": "Porte",
  "common.program": "Programme",
  "common.power": "Marche/Arrêt",
  "common.only_at_appliance": "Activable uniquement sur l’appareil",
  "state.inactive": "Éteint",
  "state.ready": "Prêt",
  "state.delayedstart": "Départ différé",
  "state.run": "En cours",
  "state.pause": "En pause",
  "state.actionrequired": "Intervention requise",
  "state.finished": "Terminé",
  "state.error": "Défaut",
  "state.aborting": "Annulation",
  "msg.error": "Défaut – veuillez vérifier l’écran de l’appareil",
  "msg.action_required": "Intervention nécessaire sur l’appareil",
  "msg.door_open": "La porte est ouverte",
  "msg.remote_off": "Le départ à distance n’est pas activé sur l’appareil",
  "msg.program_aborted": "Programme interrompu",
  "msg.none": "Aucun message",
  "msg.not_offered": "Non proposé par Home Connect",
  "msg.action_failed": "L’action a échoué",
  "confirm.power_off": "Un programme est en cours. Vraiment éteindre ?",
  "confirm.abort": "Vraiment interrompre le programme ?",
  "editor.title": "Titre (vide = automatique)",
  "editor.device_id": "Appareil (vide = détection automatique)",
  "editor.sprache": "Langue",
  "editor.meldungen": "Affichage des messages",
  "editor.laufrichtung": "Sens de défilement",
  "editor.trennzeichen": "Séparateur",
  "editor.programmwahl": "Sélection du programme",
  "editor.standard_programm": "Programme par défaut à l’allumage",
  "editor.standard_temperatur": "Température par défaut en °C (vide = réglage du programme)",
  "editor.standard_dauer": "Durée par défaut en minutes (vide = 20)",
  "option.buttons": "Touches",
  "option.knob": "Bouton rotatif (rond)",
  "option.multiline": "Plusieurs lignes",
  "option.singleline": "Une ligne (défilement)",
  "option.rtl": "De droite à gauche",
  "option.ltr": "De gauche à droite",
  "option.none": "Aucun (choix de l’appareil)",
  "dishwasher.name": "Lave-vaisselle",
  "dishwasher.picker": "Lave-vaisselle Bosch",
  "dishwasher.not_found": "Aucun lave-vaisselle Home Connect trouvé.",
  "dishwasher.offline": "Lave-vaisselle non connecté",
  "dishwasher.finished": "Programme terminé – la vaisselle peut être rangée",
  "dishwasher.intensive": "Intensif\n70°",
  "dishwasher.auto": "Auto\n45–65°",
  "dishwasher.eco": "Éco\n50°",
  "dishwasher.silent": "Silence\n50°",
  "dishwasher.express": "Express\n60°",
  "dishwasher.care": "Entretien\nmachine",
  "dishwasher.extra_dry": "Séchage\nextra",
  "dishwasher.half_load": "Demi-\ncharge",
  "dishwasher.speed": "Speed\nPerfect+",
  "dishwasher.salt": "Sel",
  "dishwasher.rinse": "Rinçage",
  "dishwasher.salt_blocked": "Ajouter du sel régénérant – démarrage bloqué",
  "dishwasher.salt_empty": "Ajouter du sel régénérant",
  "dishwasher.salt_low": "Sel régénérant presque vide",
  "dishwasher.rinse_empty": "Ajouter du liquide de rinçage",
  "dishwasher.rinse_low": "Liquide de rinçage presque vide",
  "dishwasher.care_due": "Entretien de la machine nécessaire",
  "dishwasher.care_filter_due": "Entretien de la machine et nettoyage des filtres nécessaires",
  "dishwasher.filter": "Nettoyer les filtres",
  "dishwasher.sensors_disabled": "Les capteurs de sel et de rinçage sont encore désactivés",
  "steam.name": "Four vapeur",
  "steam.picker": "Four vapeur Bosch",
  "steam.not_found": "Aucun four vapeur Home Connect trouvé.",
  "steam.offline": "Four vapeur non connecté",
  "steam.finished": "Programme terminé – les aliments peuvent être retirés",
  "steam.steam": "Vapeur\n30–100°",
  "steam.reheat": "Réchauf-\nfer",
  "steam.proving": "Levée\n30–50°",
  "steam.defrost": "Décongeler\n30–60°",
  "steam.steam_name": "Vapeur",
  "steam.reheat_name": "Réchauffer",
  "steam.proving_name": "Levée de pâte",
  "steam.defrost_name": "Décongélation",
  "steam.temperature": "Température",
  "steam.duration": "Durée",
  "steam.alarm": "Minuteur",
  "steam.actual": "Réel",
  "steam.water_empty": "Remplir le réservoir d’eau",
  "steam.descale_blocked": "Appareil bloqué – veuillez détartrer",
  "steam.descale_overdue": "Détartrage en retard",
  "steam.descale_due": "Détartrer l’appareil",
  "steam.preheated": "Préchauffage terminé",
  "steam.alarm_elapsed": "Minuteur écoulé",
  "steam.close_door": "Veuillez d’abord fermer la porte",
  "dryer.name": "Sèche-linge",
  "dryer.picker": "Sèche-linge Bosch",
  "dryer.not_found": "Aucun sèche-linge Home Connect trouvé.",
  "dryer.offline": "Sèche-linge non connecté",
  "dryer.finished": "Programme terminé – le linge peut être retiré",
  "dryer.reminder": "Rappel : nettoyer le filtre à peluches et vider le bac à eau",
  "dryer.cupboard_plus": "prêt à ranger\nplus",
  "dryer.cupboard": "prêt à\nranger",
  "dryer.iron": "prêt à\nrepasser",
  "dryer.shirts5": "5\nchemises",
  "dryer.business": "Business",
  "dryer.shirt1": "1\nchemise",
  "dryer.anticrease": "Anti-\nfroissage",
  "dryer.speed": "Speed\nPerfect",
  "dryer.gentle": "Séchage\ndélicat",
  "dryer.half_load": "Demi-\ncharge",
  "dryer.favorite": "Favori\ntenir 3 s",
  "dryer.smartdry": "Smart\nDry",
  "dryer.finish_in": "Prêt\ndans",
  "dryer.device_only": "utilisable uniquement sur l’appareil",
  "dryer.favorite_saved": "Favori enregistré",
  "dryer.favorite_missing": "Aucun favori enregistré – maintenir la touche 3 secondes",
  "dryer.no_smartdry": "Ce sèche-linge ne signale pas SmartDry à Home Assistant",
  "dryer.program.cotton": "Coton",
  "dryer.program.cotton_cotton_eco": "Coton Éco",
  "dryer.program.cotton_eco_4060": "Coton Éco",
  "dryer.program.easy_care_easy_care": "Synthétiques",
  "dryer.program.synthetic": "Synthétiques",
  "dryer.program.mix": "Rapide/Mix",
  "dryer.program.bedlinens": "Linge de lit",
  "dryer.program.delicates": "Délicat",
  "dryer.program.hygiene": "Hygiène Plus",
  "dryer.program.outdoor_sportswear": "Sport",
  "dryer.program.business_shirts": "Chemises",
  "dryer.program.towels": "Serviettes",
  "dryer.program.time_warm": "Minuterie chaud",
  "dryer.program.connected_dry": "SmartDry",
  "error.meldungen": "meldungen : einzeilig ou mehrzeilig",
  "error.laufrichtung": "laufrichtung : rechts_nach_links ou links_nach_rechts",
  "error.programmwahl": "programmwahl : tasten ou drehknopf",
  "error.standard_programm": "standard_programm : daempfen, regenerieren, gaeren, auftauen",
  "picker.description": "Bandeau de commande avec ligne de messages",
  "editor.standard_zusatz_1": "Fonction supplémentaire par défaut 1",
  "editor.standard_zusatz_2": "Fonction supplémentaire par défaut 2",
  "editor.standard_trockenziel": "Degré de séchage par défaut",
  "option.no_extra": "Aucune",
  "msg.default_unavailable": "Un réglage par défaut n’est pas disponible sur cet appareil",
  "error.standard_dishwasher": "standard_programm: intensiv, auto, eco, leise, express, maschinenpflege; standard_zusatz: extra_trocknen, halbe_beladung, speed_perfect",
  "error.standard_trockenziel": "standard_trockenziel: schranktrocken_plus, schranktrocken, buegeltrocken"
};

// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Kleine Helfer und gemeinsame Konstanten
const on = (s) => s && (s.state === 'present' || s.state === 'confirmed');
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = (s) => (s && s.state !== '' && !isNaN(Number(s.state)) ? Number(s.state) : null);
const DEFAULTS = { sprache: 'de', meldungen: 'mehrzeilig', laufrichtung: 'rechts_nach_links', trennzeichen: '***' };
// Sprachen kommen aus src/i18n/. Fehlt ein Text, gilt Deutsch; Unbekanntes bleibt unverändert.
const translate = (lang, key) => I18N[lang]?.[key] ?? I18N.de[key] ?? key;
// Zweizeilige Tastentexte zu einem Namen verbinden
const oneLine = (text) => text.replace('-\n', '').replace('\n', ' ');
// Sprache der Kartenauswahl richtet sich nach dem Browser
const UI_LANG = I18N[navigator.language?.slice(0, 2)] ? navigator.language.slice(0, 2) : 'de';

// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Meldungsleiste: mehrzeilig oder als Laufschrift
function messageHtml(msgs, config) {
  if (config.meldungen !== 'einzeilig')
    return `<div class="msgs" role="status">${msgs.map(([l, t]) => `<div class="msg ${l}">${esc(t)}</div>`).join('')}</div>`;
  const sep = `<span class="sep">${esc(config.trennzeichen ?? '***')}</span>`;
  const line = sep + msgs.map(([l, t]) => `<span class="t-${l}">${esc(t)}</span>${sep}`).join('');
  // msgs ist nach Dringlichkeit sortiert: die erste bestimmt die Balkenfarbe
  return `<div class="msgs" role="status" data-n="${msgs.length}"><div class="msg ticker ${msgs[0][0]}">
    <div class="copy">${line}</div><div class="copy" aria-hidden="true">${line}</div></div></div>`;
}

// Läuft bei mehreren Meldungen oder wenn der Text nicht in die Zeile passt
function startTicker(root, config) {
  const box = root.querySelector('.ticker');
  if (!box) return;
  box.classList.remove('run', 'rechts');
  const copy = box.querySelector('.copy');
  const many = box.parentElement.dataset.n > 1;
  if (!many && copy.scrollWidth <= box.clientWidth) return;
  box.classList.add('run');
  if (config.laufrichtung === 'links_nach_rechts') box.classList.add('rechts');
  const seconds = copy.getBoundingClientRect().width / 60; // 60 Pixel pro Sekunde
  box.style.setProperty('--dauer', `${seconds}s`);
  // Position bleibt erhalten, wenn die Karte neu gezeichnet wird
  box.style.setProperty('--start', `-${(Date.now() / 1000) % seconds}s`);
}

// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
const BASE_CSS = `
  ha-card{display:block;padding:12px;container-type:inline-size;border-radius:var(--ha-card-border-radius,12px)}
  .head{display:flex;justify-content:space-between;margin:0 2px 8px;font-weight:600;color:var(--primary-text-color)}
  .panel{display:flex;align-items:stretch;gap:6px;flex-wrap:wrap;justify-content:center;padding:12px 10px;border-radius:8px;
    background:linear-gradient(#2b2d30,#121314);color:#e8e8e8;box-shadow:inset 0 1px 0 #555}
  button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-width:58px;min-height:52px;
    padding:4px;background:none;border:0;border-radius:6px;color:#e8e8e8;font:11px/1.25 var(--primary-font-family,sans-serif);cursor:pointer}
  button:hover:not(:disabled){background:#ffffff14}
  button:focus-visible{outline:2px solid #6cc4ff}
  button:disabled{opacity:.32;cursor:default}button.act:disabled{opacity:1}
  button i{width:18px;height:3px;border-radius:2px;background:#55585c}
  button.act i{background:#fff;box-shadow:0 0 8px 2px #8fd3ff}
  .round{width:44px;min-width:44px;height:44px;min-height:44px;align-self:center;border-radius:50%;border:1px solid #888;font-size:20px}
  .round.act{border-color:#8fd3ff;box-shadow:0 0 8px #8fd3ff}
  .group{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;border-left:1px solid #ffffff22;padding-left:6px}
  .disp{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:130px;padding:4px 10px;
    background:#000;border-radius:6px;border:1px solid #333}
  .time{font:600 24px/1.2 monospace;color:#bfe8ff}
  .lamps{display:flex;gap:8px;font-size:10px}
  .lamp{color:#555}.lamp.lit{color:#ffb02e;text-shadow:0 0 6px #ffb02e}
  .start{border:1px solid #888;min-width:64px}
  .knob{width:56px;min-width:56px;height:56px;min-height:56px;align-self:center;border-radius:50%;border:2px solid #999;background:radial-gradient(#55585c,#222);padding:0}
  .knob:hover:not(:disabled){background:radial-gradient(#666,#2a2a2a)}
  .knob i,.knob:disabled i{width:4px;height:48px;background:linear-gradient(#8fd3ff 0 16px,transparent 16px)}
  .arrow{min-width:30px;font-size:22px}
  .prog{font:12px monospace;color:#8fb6c9;max-width:170px;text-align:center}
  .bar{height:4px;margin-top:6px;border-radius:2px;background:var(--divider-color,#ddd)}
  .bar div{height:100%;border-radius:2px;background:#2196f3}
  .msgs{margin-top:8px;border-radius:8px;overflow:hidden;font:14px/1.3 var(--primary-font-family,sans-serif)}
  .msg{text-align:center;padding:8px 12px;border-left:5px solid;border-right:5px solid;background:var(--secondary-background-color,#f2f2f2);color:var(--primary-text-color,#111)}
  .ticker{display:flex;overflow:hidden;white-space:nowrap;padding:8px 0;border-left:0;border-right:0}
  .ticker.error,.ticker.warn,.ticker.ok,.ticker.info{border-bottom-width:4px;border-bottom-style:solid}
  .copy{flex:0 0 auto;min-width:100%;box-sizing:border-box;display:flex;justify-content:center;gap:.6em;padding:0 .3em}
  .copy+.copy{display:none}
  .run .copy+.copy{display:flex}
  .run .copy{animation:lauf var(--dauer) linear infinite;animation-delay:var(--start)}
  .run.rechts .copy{animation-direction:reverse}
  .run:hover .copy,.run:active .copy{animation-play-state:paused}
  @keyframes lauf{from{transform:translateX(0)}to{transform:translateX(-100%)}}
  .t-error{color:var(--error-color,#c62828);font-weight:600}.sep{opacity:.5}
  @media (prefers-reduced-motion:reduce){.ticker{white-space:normal}.run .copy{animation:none;flex-wrap:wrap;min-width:100%}.run .copy+.copy{display:none}}
  .error{border-color:#e53935}.warn{border-color:#ffa000}.ok{border-color:#43a047}.info{border-color:#1e88e5}
  .more{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
  .more button{min-height:32px;background:#2b2d30;padding:4px 10px}
  @container (max-width:600px){.group{border:0;padding:0;width:100%}.disp{flex:1}}
`;

// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Visueller Editor. Geräte ergänzen Felder über die statischen Angaben ihrer Kartenklasse.
// options: [[Wert, Textschlüssel], ...]
const selectField = (name, t, options) => ({ name, selector: { select: { mode: 'dropdown',
  options: options.map(([value, key]) => ({ value, label: t(key) })) } } });
const numberField = (name, min, max) => ({ name, selector: { number: { min, max, mode: 'box' } } });

class BoschCardEditor extends HTMLElement {
  setConfig(config) { this._config = config; this._render(); }
  set hass(hass) { this._hass = hass; this._render(); }

  _schema(data, t) {
    const schema = [
      { name: 'title', selector: { text: {} } },
      { name: 'device_id', selector: { device: { filter: { integration: 'home_connect' } } } },
      selectField('sprache', t, Object.keys(I18N).map((lang) => [lang, I18N[lang]['language.name']])),
      selectField('programmwahl', t, [['tasten', 'option.buttons'], ['drehknopf', 'option.knob']]),
      selectField('meldungen', t, [['mehrzeilig', 'option.multiline'], ['einzeilig', 'option.singleline']]),
    ];
    if (data.meldungen === 'einzeilig') schema.push(
      selectField('laufrichtung', t, [['rechts_nach_links', 'option.rtl'], ['links_nach_rechts', 'option.ltr']]),
      { name: 'trennzeichen', selector: { text: {} } });
    return schema.concat(this.card.editorFields?.(t, { hass: this._hass, config: data }) || []);
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement('ha-form');
      this._form.addEventListener('value-changed', (ev) => {
        ev.stopPropagation();
        const config = { ...ev.detail.value };
        if (config.meldungen === 'einzeilig' && config.trennzeichen === undefined) config.trennzeichen = '';
        if (!config.title) delete config.title;
        if (!config.device_id) delete config.device_id;
        for (const { name } of this.card.editorFields?.((key) => key, { hass: this._hass, config }) || [])
          if (config[name] === '' || config[name] === undefined || config[name] === null) delete config[name];
        this._config = config;
        this._render();
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
      });
      this.append(this._form);
    }
    const data = { ...DEFAULTS, programmwahl: this.card.programmwahl, ...this._config };
    const t = (key) => translate(data.sprache, key);
    this._form.hass = this._hass;
    this._form.data = data;
    this._form.schema = this._schema(data, t);
    this._form.computeLabel = (f) => t(`editor.${f.name}`);
  }
}

// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Grundgerüst aller Gerätekarten. Ein Gerät überschreibt nur, was bei ihm anders ist.
class BoschCard extends HTMLElement {
  // ----- Angaben und Haken der Geräte -----
  static prefix = '';                   // Namensraum der Texte in src/i18n/
  static css = '';                      // zusätzliches CSS
  static programmwahl = 'tasten';        // Standard: 'tasten' oder 'drehknopf'
  get events() { return []; }           // [translation_key, Stufe, Textschlüssel]
  get busyStates() { return ['run', 'pause', 'delayedstart']; }
  _findDevice(all) { return undefined; }
  _validate(config) {}
  _reset() { this._delay = 0; this._error = null; this._info = null; this._wasOn = undefined; }
  // Standard: beim Einschalten die eingestellten Vorgaben an das Gerät senden
  _beforeRender() {
    const on_ = this._isOn();
    if (on_ === undefined) return;
    // Gerade eingeschaltet: Wechsel beobachtet, oder Karte höchstens 2 Minuten danach geöffnet
    const changed = Date.parse((this._s('power') || this._s('operation_state'))?.last_changed);
    const fresh = this._wasOn === false || (this._wasOn === undefined && Date.now() - changed < 120000);
    this._wasOn = on_;
    if (on_ && fresh && !this._busy()) this._runDefaults();
  }
  async _onPowerOn() {}
  async _runDefaults() {
    if (this._applying) return;
    this._applying = true;
    try { await this._onPowerOn(); }
    catch (e) { this._error = e.message || 'msg.action_failed'; }
    this._applying = false; this._sig = null; this._render();
  }
  // true/false, undefined solange unbekannt
  _isOn() {
    const power = this._s('power')?.state, op = this._op();
    if (power === 'off' || op === 'inactive') return false;
    if (power === 'on') return true;
    return op && op !== 'unavailable' && op !== 'unknown' ? true : undefined;
  }
  // Wartet, bis das Gerät etwas meldet; bricht ab, wenn es aus ist oder läuft
  async _waitFor(ready, ms = 15000) {
    for (let waited = 0; ; waited += 500) {
      if (this._isOn() === false || this._busy()) return false;
      if (ready()) return true;
      if (waited >= ms) return false;
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  // Programm wählen und warten, bis das Gerät es übernommen hat
  async _defaultProgram(value) {
    if (!await this._waitFor(() => this._options().length)) return false;
    if (!this._options().includes(value)) { this._info = 'msg.default_unavailable'; return false; }
    if (this._s('selected_program')?.state !== value)
      await this._hass.callService('select', 'select_option', { entity_id: this._map.selected_program, option: value });
    return this._waitFor(() => this._s('selected_program')?.state === value);
  }
  _sigExtra() { return []; }
  _priorityMessages() { return []; }    // stehen vor den Ereignissen
  _hints() { return []; }               // stehen ganz am Ende
  _view(op, busy) { return { panel: '', current: undefined, others: [] }; }
  async _deviceAction(action, value) {}

  // ----- Gemeinsames Verhalten -----
  static getConfigElement() { return document.createElement(this.editorTag); }
  static getStubConfig() { return { ...DEFAULTS, programmwahl: this.programmwahl }; }
  setConfig(config) {
    const mode = config?.meldungen ?? 'mehrzeilig', dir = config?.laufrichtung ?? 'rechts_nach_links';
    const lang = config?.sprache ?? 'de', fail = (key) => { throw new Error(translate(lang, key)); };
    if (!I18N[lang]) throw new Error('sprache / language / langue: ' + Object.keys(I18N).join(', '));
    if (!['einzeilig', 'mehrzeilig'].includes(mode)) fail('error.meldungen');
    if (!['rechts_nach_links', 'links_nach_rechts'].includes(dir)) fail('error.laufrichtung');
    if (!['tasten', 'drehknopf'].includes(config?.programmwahl ?? this.constructor.programmwahl)) fail('error.programmwahl');
    this._validate(config);
    this._config = config || {}; this._reset(); this._sig = null;
  }
  getCardSize() { return 5; }
  getGridOptions() { return { columns: 'full' }; }
  connectedCallback() {
    this._timer = setInterval(() => { this._sig = null; this._render(); }, 30000);
    this._resize = new ResizeObserver(() => { if (this.shadowRoot) startTicker(this.shadowRoot, this._config); });
    this._resize.observe(this);
  }
  disconnectedCallback() { clearInterval(this._timer); this._resize.disconnect(); }
  set hass(hass) { this._hass = hass; this._render(); }

  _t(key) { return translate(this._config.sprache, key); }
  _own(key) { return this._t(`${this.constructor.prefix}.${key}`); } // Text dieses Geräts

  // Entitäten des Geräts über translation_key finden, unabhängig vom Entitätsnamen
  _discover() {
    const h = this._hass, all = Object.values(h.entities).filter((e) => e.platform === 'home_connect');
    const device = this._config.device_id || this._findDevice(all);
    const map = {};
    for (const e of all.filter((x) => x.device_id === device)) {
      const domain = e.entity_id.split('.')[0];
      if (domain === 'binary_sensor' && h.states[e.entity_id]?.attributes.device_class === 'connectivity') map.connectivity = e.entity_id;
      if (e.translation_key) map[e.translation_key] = e.entity_id;
    }
    Object.assign(map, this._config.entities || {}); // manuelle Überschreibung
    return { device, map };
  }
  // Gerät, dessen Programmwahl ein Programm mit diesem Anfang anbietet
  _deviceByProgram(all, prefix) {
    return all.find((e) => e.translation_key === 'selected_program' &&
      (this._hass.states[e.entity_id]?.attributes.options || []).some((o) => o.startsWith(prefix)))?.device_id;
  }
  _s(key) { const id = this._map[key]; return id ? this._hass.states[id] : undefined; }
  _usable(key) { const s = this._s(key); return s && s.state !== 'unavailable'; }
  _op() { return this._s('operation_state')?.state; }
  _busy() { return this.busyStates.includes(this._op()); }
  _options() { return this._s('selected_program')?.attributes.options || []; }

  _messages(op) {
    const m = [];
    if (this._s('connectivity')?.state === 'off') m.push(['error', `${this.constructor.prefix}.offline`]);
    if (op === 'error') m.push(['error', 'msg.error']);
    if (op === 'actionrequired') m.push(['error', 'msg.action_required']);
    m.push(...this._priorityMessages());
    for (const [key, level, text] of this.events)
      if (on(this._s(key)) && !m.some((x) => x[1] === text)) m.push([level, text]);
    if (this._s('door')?.state === 'open') m.push(['info', 'msg.door_open']);
    if (op === 'finished' || on(this._s('program_finished'))) m.push(['ok', `${this.constructor.prefix}.finished`]);
    if (this._s('remote_start')?.state === 'off' && (op === 'ready' || op === 'inactive'))
      m.push(['info', 'msg.remote_off']);
    if (this._error) m.push(['error', this._error]);
    if (this._info) m.push(['info', this._info]);
    m.push(...this._hints());
    if (!m.length) m.push(['ok', 'msg.none']);
    const rank = { error: 0, warn: 1, ok: 2, info: 3 };
    return m.sort((a, b) => rank[a[0]] - rank[b[0]]).map(([level, text]) => [level, this._t(text)]);
  }

  // ----- Bausteine der Bedienleiste -----
  // label: übersetzter Text, ein Zeilenumbruch trennt die beiden Zeilen der Taste
  _btn(action, value, label, active, disabled) {
    if (this._off) active = false; // ausgeschaltet leuchtet nichts
    return `<button data-a="${action}" data-v="${esc(value)}" class="${active ? 'act' : ''}" ${disabled ? 'disabled' : ''}
      aria-pressed="${!!active}"><i></i><span>${label.split('\n').join('<br>')}</span></button>`;
  }
  get _knob() { return (this._config.programmwahl ?? this.constructor.programmwahl) === 'drehknopf'; }
  // Programmwahl als Tastenreihe oder runder Drehknopf; entries: [{ value, label, name? }]
  _selector(entries, current, busy) {
    this._entries = entries.filter((e) => e.value);
    this._selection = current;
    if (!this._knob)
      return `<div class="group">${entries.map((e) =>
        this._btn('program', e.value || '', e.label, e.value && e.value === current, !e.value || busy)).join('')}</div>`;
    const n = this._entries.length, i = this._entries.findIndex((e) => e.value === current);
    const angle = this._off || i < 0 || n < 2 ? 0 : Math.round(-135 + (270 * i) / (n - 1));
    const locked = busy || !n ? 'disabled' : '';
    const button = (cls, step, label, content) =>
      `<button class="${cls}" data-a="step" data-v="${step}" aria-label="${this._t('common.program')} ${label}" ${locked}>${content}</button>`;
    return `<div class="group">${button('arrow', -1, '−', '‹')}
      ${button('knob', 1, '', `<i style="transform:rotate(${angle}deg)"></i>`)}
      ${button('arrow', 1, '+', '›')}</div>`;
  }
  // Programmname im Display (nur beim Drehknopf nötig)
  _programLine(prefix) {
    if (!this._knob) return '';
    const value = this._off ? undefined : this._selection;
    const e = this._entries.find((x) => x.value === value);
    let name = '–';
    if (e) name = e.name ?? oneLine(e.label);
    else if (value && value !== 'unknown' && value !== 'unavailable') name = this._label(value, prefix);
    return `<div class="prog">${esc(name)}</div>`;
  }
  _lamp(label, lit) { return `<span class="lamp ${lit ? 'lit' : ''}">${label}</span>`; }
  _wlanLamp() { return this._lamp(this._t('common.wlan'), this._s('connectivity')?.state !== 'off'); }
  _remoteButton() {
    return `<button data-a="none" class="${this._s('remote_start')?.state === 'on' ? 'act' : ''}" disabled
      title="${this._t('common.only_at_appliance')}"><i></i><span>${this._t('common.remote_start').replace('\n', '<br>')}</span></button>`;
  }
  _startButton(busy) {
    return `<button data-a="${busy ? 'stop' : 'start'}" class="start ${busy ? 'act' : ''}"><i></i><span>${this._t(busy ? 'common.stop' : 'common.start')}<br>${busy ? '■' : '▶'}</span></button>`;
  }
  _clock(minutes) { return `${Math.floor(minutes / 60)}h:${String(minutes % 60).padStart(2, '0')}m`; }
  _remaining() {
    const end = new Date(this._s('program_finish_time')?.state).getTime();
    return isNaN(end) ? null : this._clock(Math.max(0, Math.round((end - Date.now()) / 60000)));
  }
  // Name eines Programms: HA-Übersetzung nur, wenn HA dieselbe Sprache nutzt
  _label(value, prefix) {
    const id = this._map.selected_program;
    const same = this._hass.language?.startsWith(this._config.sprache ?? 'de');
    return (same && this._hass.formatEntityState?.(this._hass.states[id], value)) || value.replace(prefix, '').replace(/_/g, ' ');
  }

  _render() {
    if (!this._hass || !this._config) return;
    const { device, map } = this._discover();
    this._device = device; this._map = map;
    if (device) this._beforeRender();
    const sig = JSON.stringify([device, this._delay, this._error, this._info, this._sigExtra(),
      Object.values(map).map((id) => { const s = this._hass.states[id]; return s && [s.state, s.attributes.options]; })]);
    if (sig === this._sig) return;
    this._sig = sig;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
      const root = this.shadowRoot, stop = () => clearTimeout(this._holdTimer);
      root.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || b.disabled) return;
        if (b.dataset.hold && this._held) { this._held = false; return; }
        this._action(b.dataset.a, b.dataset.v);
      });
      // Tasten mit data-hold: 3 Sekunden halten löst die zweite Funktion aus
      root.addEventListener('pointerdown', (ev) => {
        const b = ev.target.closest('button[data-hold]'); stop(); this._held = false;
        if (b) this._holdTimer = setTimeout(() => { this._held = true; this._action(b.dataset.hold); }, 3000);
      });
      root.addEventListener('pointerup', stop);
      root.addEventListener('pointercancel', stop);
      root.addEventListener('contextmenu', (ev) => { if (ev.target.closest('button[data-hold]')) ev.preventDefault(); });
    }
    if (!device) {
      this.shadowRoot.innerHTML = '<ha-card style="padding:16px">' + this._own('not_found') + '</ha-card>';
      return;
    }
    const op = this._op(), busy = this._busy();
    this._off = this._isOn() === false;
    const { panel, current, others, prefix } = this._view(op, busy);
    const power = this._s('power')?.state === 'on';
    const progress = busy ? num(this._s('program_progress')) || 0 : op === 'finished' ? 100 : 0;
    const more = others.length && !busy && !this._knob ? `<div class="more">${others.map((o) =>
      `<button data-a="program" data-v="${esc(o)}" class="${o === current && !this._off ? 'act' : ''}"><i></i>${esc(this._label(o, prefix))}</button>`).join('')}</div>` : '';

    this.shadowRoot.innerHTML = `<style>${BASE_CSS}${this.constructor.css}</style>
    <ha-card>
      <div class="head"><span>${esc(this._config.title || this._own('name'))}</span><span>${I18N.de[`state.${op}`] ? this._t(`state.${op}`) : '–'}</span></div>
      <div class="panel">
        <button class="round ${power ? 'act' : ''}" data-a="power" aria-label="${this._t('common.power')}" ${this._usable('power') ? '' : 'disabled'}>⏻</button>
        ${panel}
      </div>
      <div class="bar"><div style="width:${progress}%"></div></div>
      ${messageHtml(this._messages(op), this._config)}
      ${more}
    </ha-card>`;
    startTicker(this.shadowRoot, this._config);
  }

  async _action(action, value) {
    const h = this._hass, m = this._map;
    this._error = null; this._info = null;
    try {
      if (action === 'step') {
        const list = this._entries, i = list.findIndex((e) => e.value === this._selection);
        const next = list[i < 0 ? 0 : (i + Number(value) + list.length) % list.length];
        await this._deviceAction('program', next.value);
      } else if (action === 'delay') this._delay = (this._delay + 1) % 25;
      else if (action === 'power') {
        if (!this._busy() || confirm(this._t('confirm.power_off')))
          await h.callService('switch', 'toggle', { entity_id: m.power });
      } else if (action === 'stop') {
        if (!m.stop_program) this._error = 'msg.not_offered';
        else if (confirm(this._t('confirm.abort')))
          await h.callService('button', 'press', { entity_id: m.stop_program });
      } else await this._deviceAction(action, value);
    } catch (e) { this._error = e.message || 'msg.action_failed'; }
    this._sig = null; this._render();
  }
}

// Karte samt Editor anmelden; alias = früherer Kartentyp, der weiter funktionieren soll
function registerCard(type, Card, { alias } = {}) {
  Card.editorTag = `${type}-editor`;
  customElements.define(Card.editorTag, class extends BoschCardEditor { get card() { return Card; } });
  customElements.define(type, Card);
  if (alias) customElements.define(alias, class extends Card {});
  window.customCards = window.customCards || [];
  window.customCards.push({ type, name: 'xAHAx · ' + translate(UI_LANG, `${Card.prefix}.picker`), description: translate(UI_LANG, 'picker.description') });
}

// ===== dishwasher.js =====
{
// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Geschirrspüler (entwickelt für SBD6TCX00E)
const P = 'dishcare_dishwasher_program_';
// [Textschlüssel, Programmschlüssel]
const PROGRAMS = [
  ['intensive', ['intensiv_70']],
  ['auto', ['auto_2']],
  ['eco', ['eco_50']],
  ['silent', ['night_wash']],
  ['express', ['kurz_60', 'quick_65', 'quick_45']],
  ['care', ['machine_care']],
];
// [Textschlüssel, Schalter]
const OPTIONS = [['extra_dry', 'extra_dry'], ['half_load', 'half_load'], ['speed', 'vario_speed_plus']];
const EVENTS = [
  ['machine_care_reminder', 'warn', 'dishwasher.care_due'],
  ['machine_care_and_filter_cleaning_reminder', 'warn', 'dishwasher.care_filter_due'],
  ['machine_care_and_low_maintenance_filter_cleaning_reminder', 'warn', 'dishwasher.care_filter_due'],
  ['smart_filter_cleaning_reminder', 'warn', 'dishwasher.filter'],
  ['program_aborted', 'warn', 'msg.program_aborted'],
];

// Werte für standard_zusatz_1/2: Name in der Konfiguration -> [Textschlüssel, Schalter]
const EXTRAS = { extra_trocknen: OPTIONS[0], halbe_beladung: OPTIONS[1], speed_perfect: OPTIONS[2] };
// Werte für standard_programm, Reihenfolge wie in PROGRAMS
const IDS = ['intensiv', 'auto', 'eco', 'leise', 'express', 'maschinenpflege'];
const extrasOf = (config) => [config.standard_zusatz_1, config.standard_zusatz_2].filter(Boolean);

class DishwasherCard extends BoschCard {
  static prefix = 'dishwasher';
  static editorFields(t) {
    const name = (key) => () => oneLine(t(`dishwasher.${key}`));
    const field = (field_, none, options) => selectField(field_, (key) => (typeof key === 'function' ? key() : t(key)), [['', none], ...options]);
    const extras = Object.entries(EXTRAS).map(([id, [text]]) => [id, name(text)]);
    return [
      field('standard_programm', 'option.none', PROGRAMS.map(([text], i) => [IDS[i], name(text)])),
      field('standard_zusatz_1', 'option.no_extra', extras),
      field('standard_zusatz_2', 'option.no_extra', extras),
    ];
  }
  _validate(config) {
    const fail = () => { throw new Error(translate(config.sprache ?? 'de', 'error.standard_dishwasher')); };
    if (config?.standard_programm && !IDS.includes(config.standard_programm)) fail();
    if (extrasOf(config || {}).some((x) => !EXTRAS[x])) fail();
  }
  async _onPowerOn() {
    const i = IDS.indexOf(this._config.standard_programm), wanted = extrasOf(this._config).map((x) => EXTRAS[x][1]);
    if (i < 0 && !wanted.length) return;
    if (i >= 0) {
      if (!await this._waitFor(() => this._options().length)) return;
      const value = PROGRAMS[i][1].map((k) => P + k).find((v) => this._options().includes(v));
      if (!await this._defaultProgram(value || P + PROGRAMS[i][1][0])) return;
    }
    await this._waitFor(() => wanted.every((key) => this._usable(key)), 5000);
    // Mit Standardprogramm werden auch die nicht gewählten Zusätze ausgeschaltet
    for (const [, key] of OPTIONS) {
      const want = wanted.includes(key);
      if (!want && i < 0) continue;
      if (!this._usable(key)) { if (want) this._info = 'msg.default_unavailable'; continue; }
      if ((this._s(key).state === 'on') !== want)
        await this._hass.callService('switch', want ? 'turn_on' : 'turn_off', { entity_id: this._map[key] });
    }
  }
  get events() { return EVENTS; }
  _findDevice(all) { return this._deviceByProgram(all, P); }

  _priorityMessages() {
    const m = [];
    if (on(this._s('program_blocked_salt_lack'))) m.push(['error', 'dishwasher.salt_blocked']);
    else if (on(this._s('salt_lack'))) m.push(['error', 'dishwasher.salt_empty']);
    else if (on(this._s('salt_nearly_empty'))) m.push(['warn', 'dishwasher.salt_low']);
    if (on(this._s('rinse_aid_lack'))) m.push(['error', 'dishwasher.rinse_empty']);
    if (on(this._s('rinse_aid_nearly_empty'))) m.push(['warn', 'dishwasher.rinse_low']);
    return m;
  }
  _hints() {
    const any = ['salt_lack', 'salt_nearly_empty', 'rinse_aid_lack', 'rinse_aid_nearly_empty'].some((k) => this._map[k]);
    return any ? [] : [['info', 'dishwasher.sensors_disabled']];
  }

  _display(op, busy) {
    const left = busy && this._remaining();
    if (left) return left;
    if (op === 'finished') return '0h:00m';
    return this._delay ? `+${this._delay}h` : '– –';
  }

  _view(op, busy) {
    const options = this._options();
    const current = (busy ? this._s('active_program') : this._s('selected_program'))?.state;
    const known = [];
    const entries = PROGRAMS.map(([text, keys]) => {
      const value = keys.map((k) => P + k).find((v) => options.includes(v));
      if (value) known.push(value);
      return { value, label: this._own(text) };
    });
    const others = options.filter((o) => !known.includes(o));
    // Der Drehknopf erreicht auch die zusätzlichen Programme
    if (this._knob) entries.push(...others.map((value) => ({ value, name: this._label(value, P) })));
    const programs = this._selector(entries, current, busy);
    const opts = OPTIONS.map(([text, key]) =>
      this._btn('option', key, this._own(text), this._s(key)?.state === 'on', !this._usable(key) || busy)).join('');
    const lamp = (label, keys) => this._lamp(label, keys.some((k) => on(this._s(k))));
    const panel = `${programs}
      <div class="disp"><div class="time">${this._display(op, busy)}</div>${this._programLine(P)}<div class="lamps">
        ${lamp(this._own('salt'), ['salt_lack', 'salt_nearly_empty', 'program_blocked_salt_lack'])}
        ${lamp(this._own('rinse'), ['rinse_aid_lack', 'rinse_aid_nearly_empty'])}
        ${this._wlanLamp()}</div></div>
      <div class="group">${opts}</div>
      <div class="group">
        ${this._btn('delay', '', this._t('common.delay'), this._delay > 0, busy)}
        ${this._remoteButton()}
        ${this._startButton(busy)}
      </div>`;
    return { panel, current, others, prefix: P };
  }

  async _deviceAction(action, value) {
    const h = this._hass, m = this._map;
    if (action === 'program') await h.callService('select', 'select_option', { entity_id: m.selected_program, option: value });
    else if (action === 'option') await h.callService('switch', 'toggle', { entity_id: m[value] });
    else if (action === 'start') {
      const data = { device_id: this._device };
      if (this._delay) data.b_s_h_common_option_start_in_relative = this._delay * 3600;
      await h.callService('home_connect', 'start_selected_program', data);
      this._delay = 0;
    }
  }
}
registerCard('bosch-dishwasher-card', DishwasherCard);
}
// ===== dryer.js =====
{
// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Trockner (entwickelt für WQB246C40)
const P = 'laundry_care_dryer_program_';
const TARGET = 'laundry_care_dryer_enum_type_drying_target_';
// [Textschlüssel, Trockenziel]
const TARGETS = [['cupboard_plus', 'cupboard_dry_plus'], ['cupboard', 'cupboard_dry'], ['iron', 'iron_dry']];
// Tasten am Gerät, für die die Home-Connect-Integration nichts anbietet (Textschlüssel)
const SHIRTS = ['shirts5', 'business', 'shirt1'];
const DEVICE_ONLY = ['anticrease', 'speed', 'gentle', 'half_load'];

// Werte für standard_trockenziel -> [Textschlüssel, Trockenziel]
const TARGET_IDS = { schranktrocken_plus: TARGETS[0], schranktrocken: TARGETS[1], buegeltrocken: TARGETS[2] };

class DryerCard extends BoschCard {
  static prefix = 'dryer';
  // standard_programm ist der Programmname ohne Präfix, z. B. cotton; die Liste kommt vom Gerät
  static editorFields(t, { hass, config }) {
    const entity = Object.values(hass.entities || {}).find((e) => e.platform === 'home_connect' && e.translation_key === 'selected_program' &&
      (!config.device_id || e.device_id === config.device_id) && (hass.states[e.entity_id]?.attributes.options || []).some((o) => o.startsWith(P)));
    const programs = (hass.states?.[entity?.entity_id]?.attributes.options || []).map((o) => o.replace(P, ''));
    if (config.standard_programm && !programs.includes(config.standard_programm)) programs.push(config.standard_programm);
    const name = (id) => (I18N.de[`dryer.program.${id}`] ? t(`dryer.program.${id}`) : id.replace(/_/g, ' '));
    return [
      { name: 'standard_programm', selector: { select: { mode: 'dropdown',
        options: [{ value: '', label: t('option.none') }, ...programs.map((id) => ({ value: id, label: name(id) }))] } } },
      { name: 'standard_trockenziel', selector: { select: { mode: 'dropdown', options: [{ value: '', label: t('option.none') },
        ...Object.entries(TARGET_IDS).map(([value, [text]]) => ({ value, label: oneLine(t(`dryer.${text}`)) }))] } } },
    ];
  }
  _validate(config) {
    const target = config?.standard_trockenziel;
    if (target && !TARGET_IDS[target]) throw new Error(translate(config.sprache ?? 'de', 'error.standard_trockenziel'));
  }
  async _onPowerOn() {
    const { standard_programm: program, standard_trockenziel: id } = this._config;
    if (program && !await this._defaultProgram(P + program)) return;
    if (!id) return;
    const target = TARGET + TARGET_IDS[id][1];
    const offered = () => this._usable('drying_target') && this._s('drying_target').attributes.options?.includes(target);
    if (!await this._waitFor(offered, 5000)) { if (this._isOn() && !this._busy()) this._info = 'msg.default_unavailable'; return; }
    if (this._s('drying_target').state !== target) await this._select(this._map.drying_target, target);
  }
  static programmwahl = 'drehknopf';
  static css = `
    button.dim{opacity:.45}
    button[data-hold]{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}`;
  get events() { return [['program_aborted', 'warn', 'msg.program_aborted']]; }
  _findDevice(all) { return this._deviceByProgram(all, P); }

  _priorityMessages() {
    // "Trocknen beendet" nur ergänzen, wenn das Programmende nicht ohnehin gemeldet wird
    const covered = this._op() === 'finished' || on(this._s('program_finished'));
    return on(this._s('drying_process_finished')) && !covered ? [['ok', 'dryer.finished']] : [];
  }
  _hints() {
    return this._op() === 'finished' ? [['info', 'dryer.reminder']] : [];
  }

  _display(op, busy) {
    const left = busy && this._remaining();
    if (left) return left;
    if (op === 'finished') return '0h:00m';
    return this._delay ? `+${this._delay}h` : '– –';
  }

  _view(op, busy) {
    const current = (busy ? this._s('active_program') : this._s('selected_program'))?.state;
    const entries = this._options().map((value) => {
      // Namen wie am Programmwähler, sonst der Name aus Home Assistant
      const key = `dryer.program.${value.replace(P, '')}`;
      const name = I18N.de[key] ? this._t(key) : this._label(value, P);
      return { value, name, label: name };
    });
    const selector = this._selector(entries, current, busy);
    const target = this._s('drying_target')?.state;
    const targets = TARGETS.map(([text, key]) =>
      this._btn('target', TARGET + key, this._own(text), target === TARGET + key,
        busy || !this._usable('drying_target') || !this._s('drying_target').attributes.options?.includes(TARGET + key))).join('');
    // Gedimmt, aber antippbar: die Meldungszeile erklärt dann, warum nichts passiert
    const deviceOnly = (list) => list.map((text) => this._btn('device', text, this._own(text), false, false)
      .replace('class=""', `class="dim" title="${this._t('msg.not_offered')}"`)).join('');
    const smart = P + 'connected_dry';
    const favorite = this._btn('favorite', '', this._own('favorite'), false, busy)
      .replace('<button', '<button data-hold="save"');
    const pausable = (op === 'run' && this._usable('pause_program')) || (op === 'pause' && this._usable('resume_program'));
    const panel = `${selector}
      <div class="disp"><div class="time">${this._display(op, busy)}</div>
        ${this._programLine(P)}
        <div class="lamps">${this._lamp(this._t('common.door'), this._s('door')?.state === 'open')}${this._wlanLamp()}</div></div>
      <div class="group">${favorite}${this._btn('smartdry', '', this._own('smartdry'), current === smart, busy)}</div>
      <div class="group">${targets}</div>
      <div class="group">${deviceOnly(SHIRTS)}</div>
      <div class="group">${deviceOnly(DEVICE_ONLY)}</div>
      <div class="group">
        ${this._btn('delay', '', this._own('finish_in'), this._delay > 0, busy)}
        ${this._remoteButton()}
        ${pausable ? `<button data-a="pause" class="start"><i></i><span>${this._t(op === 'run' ? 'common.pause' : 'common.resume')}<br>${op === 'run' ? '❚❚' : '▶'}</span></button>` : ''}
        ${this._startButton(busy)}
      </div>`;
    return { panel, current, others: [], prefix: P };
  }

  // Favorit wird je Home-Assistant-Benutzer gespeichert und gilt auf allen seinen Geräten
  get _favoriteKey() { return `bosch_dryer_favorite_${this._device}`; }
  _select(entity, option) { return this._hass.callService('select', 'select_option', { entity_id: entity, option }); }

  async _deviceAction(action, value) {
    const h = this._hass, m = this._map;
    if (action === 'program') {
      await this._select(m.selected_program, value);
    } else if (action === 'target') {
      await this._select(m.drying_target, value);
    } else if (action === 'device') {
      this._info = `${oneLine(this._own(value))}: ${this._own('device_only')}`;
    } else if (action === 'smartdry') {
      const smart = P + 'connected_dry';
      if (this._options().includes(smart)) await this._select(m.selected_program, smart);
      else this._info = 'dryer.no_smartdry';
    } else if (action === 'save') {
      const favorite = { program: this._s('selected_program')?.state, target: this._s('drying_target')?.state };
      await h.callWS({ type: 'frontend/set_user_data', key: this._favoriteKey, value: favorite });
      this._info = 'dryer.favorite_saved';
    } else if (action === 'favorite') {
      const saved = (await h.callWS({ type: 'frontend/get_user_data', key: this._favoriteKey }))?.value;
      if (!saved || !this._options().includes(saved.program)) this._info = 'dryer.favorite_missing';
      else {
        await this._select(m.selected_program, saved.program);
        if (this._usable('drying_target') && this._s('drying_target').attributes.options?.includes(saved.target))
          await this._select(m.drying_target, saved.target);
      }
    } else if (action === 'start') {
      const data = { device_id: this._device };
      if (this._delay) data.b_s_h_common_option_finish_in_relative = this._delay * 3600;
      await h.callService('home_connect', 'start_selected_program', data);
      this._delay = 0;
    } else if (action === 'pause') {
      await h.callService('button', 'press', { entity_id: m[this._op() === 'run' ? 'pause_program' : 'resume_program'] });
    }
  }
}
registerCard('bosch-dryer-card', DryerCard);
}
// ===== steam-oven.js =====
{
// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Dampfgarer (entwickelt für CDG714XB1)
const P = 'cooking_oven_program_';
// [Textschlüssel, Programmschlüssel, min °C, max °C, Vorgabe °C]
const PROGRAMS = [
  ['steam', ['steam_modes_steam'], 30, 100, 100],
  ['reheat', ['steam_modes_reheat'], 80, 100, 100],
  ['proving', ['steam_modes_dough_proving', 'heating_mode_dough_proving', 'heating_mode_proof'], 30, 50, 38],
  ['defrost', ['heating_mode_defrost'], 30, 60, 45],
];
// Namen für standard_programm, Reihenfolge wie in PROGRAMS
const IDS = ['daempfen', 'regenerieren', 'gaeren', 'auftauen'];
// [translation_key, Stufe, Text]
const EVENTS = [
  ['water_tank_empty', 'error', 'steam.water_empty'],
  ['device_descaling_blockage', 'error', 'steam.descale_blocked'],
  ['device_descaling_overdue', 'error', 'steam.descale_overdue'],
  ['device_should_be_descaled', 'warn', 'steam.descale_due'],
  ['program_aborted', 'warn', 'msg.program_aborted'],
  ['preheat_finished', 'ok', 'steam.preheated'],
  ['regular_preheat_finished', 'ok', 'steam.preheated'],
  ['alarm_clock_elapsed', 'ok', 'steam.alarm_elapsed'],
];
class SteamOvenCard extends BoschCard {
  static prefix = 'steam';
  static css = `
    .step{display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px}
    .step div{display:flex;align-items:center}.step b{min-width:52px;text-align:center;font:600 15px monospace}
    .step button{min-width:32px;min-height:40px;font-size:22px}
    .sub{font:12px monospace;color:#8fb6c9}`;
  static editorFields(t) {
    return [
      selectField('standard_programm', t, [['', 'option.none'], ['daempfen', 'steam.steam_name'], ['regenerieren', 'steam.reheat_name'],
        ['gaeren', 'steam.proving_name'], ['auftauen', 'steam.defrost_name']]),
      numberField('standard_temperatur', 30, 100), numberField('standard_dauer', 1, 180),
    ];
  }
  get events() { return EVENTS; }
  get busyStates() { return ['run', 'pause', 'delayedstart', 'actionrequired']; }
  _findDevice(all) {
    const model = Object.values(this._hass.devices || {}).find((d) => /CDG714/i.test(`${d.model} ${d.model_id} ${d.name}`));
    return model?.id || this._deviceByProgram(all, P + 'steam_modes_');
  }
  _validate(config) {
    const std = config?.standard_programm;
    if (std && !IDS.includes(std)) throw new Error(translate(config.sprache ?? 'de', 'error.standard_programm'));
  }
  _reset() { super._reset(); this._program = null; this._temp = null; this._minutes = this._defaultMinutes();
    this._wasOn = undefined; this._since = 0; this._selected = undefined; }
  _beforeRender() { this._applyDefaults(); }
  _sigExtra() { return [this._program, this._temp, this._minutes]; }
  _defaultMinutes() { return Math.min(180, Math.max(1, Number(this._config.standard_dauer) || 20)); }

  // Standardwerte beim ersten Anzeigen und bei jedem Einschalten setzen
  _applyDefaults() {
    const power = this._s('power')?.state, op = this._op();
    let isOn;
    if (power === 'on' || power === 'off') isOn = power === 'on';
    else if (op && op !== 'unavailable' && op !== 'unknown') isOn = op !== 'inactive';
    const selected = this._s('selected_program')?.state;
    const known = selected && selected !== 'unknown' && selected !== 'unavailable';
    if (isOn !== undefined) {
      if (isOn && !this._wasOn && !this._busy()) {
        this._since = Date.now();
        this._program = null; this._temp = null; this._delay = 0; this._minutes = this._defaultMinutes();
        const i = IDS.indexOf(this._config.standard_programm);
        const options = this._options();
        const keys = i < 0 ? [] : PROGRAMS[i][1].map((k) => P + k);
        this._program = keys.find((k) => options.includes(k)) || keys[0] || null;
      }
      this._wasOn = isOn;
    }
    // Spätere Wahl am Gerät hat Vorrang (die ersten 10 s meldet das Gerät noch seine eigene Vorgabe)
    if (known && this._selected && selected !== this._selected && Date.now() - this._since > 10000) {
      this._program = null; this._temp = null;
    }
    if (known) this._selected = selected;
  }

  // Eigene Temperatur, sonst Standardtemperatur (nur beim Standardprogramm), sonst Programmvorgabe
  _temperature(prog) {
    const std = Number(this._config.standard_temperatur);
    const i = IDS.indexOf(this._config.standard_programm);
    const own = std && (i < 0 || prog.keys[0] === P + PROGRAMS[i][1][0]) ? std : prog.def;
    return Math.min(prog.max, Math.max(prog.min, this._temp ?? own));
  }
  // Gewähltes bzw. laufendes Programm samt Temperaturgrenzen
  _current() {
    const options = this._options();
    const list = PROGRAMS.map(([text, keys, min, max, def]) => {
      const full = keys.map((k) => P + k);
      const value = full.find((v) => options.includes(v)) || (options.length ? null : full[0]);
      return { text, keys: full, value, min, max, def };
    });
    const state = this._busy() ? this._s('active_program')?.state : this._program || this._s('selected_program')?.state;
    const found = list.find((p) => p.keys.includes(state));
    return { list, options, value: found?.value || state, prog: found || list[0] };
  }

  _display(op, busy) {
    if (this._off) return '– –';
    if (busy) return this._remaining() || '– –';
    return op === 'finished' ? '0h:00m' : this._clock(this._minutes);
  }

  _view(op, busy) {
    const { list, options, value: current, prog } = this._current();
    const known = list.flatMap((p) => p.keys);
    const others = options.filter((o) => !known.includes(o));
    const entries = list.map((p) => ({ value: p.value, label: this._own(p.text) }));
    if (this._knob) entries.push(...others.map((value) => ({ value, name: this._label(value, P) })));
    const programs = this._selector(entries, current, busy);
    const stepper = (name, key, text) => { const label = this._own(name); return `<div class="step"><span>${label}</span><div>
      <button data-a="${key}" data-v="-1" aria-label="${label} −" ${busy ? 'disabled' : ''}>−</button><b>${text}</b>
      <button data-a="${key}" data-v="1" aria-label="${label} +" ${busy ? 'disabled' : ''}>+</button></div></div>`; };
    const temp = this._off ? null : busy ? num(this._s('setpoint_temperature')) ?? this._temp : this._temperature(prog);
    const actual = num(this._s('oven_current_cavity_temperature'));
    const alarm = num(this._s('alarm_clock')) > 0;
    const pausable = (op === 'run' && this._usable('pause_program')) || (op === 'pause' && this._usable('resume_program'));
    const panel = `${programs}
      <div class="disp"><div class="time">${this._display(op, busy)}</div>
        <div class="sub">${temp != null ? temp + ' °C' : ''}${actual != null ? ` · ${this._own('actual')} ${Math.round(actual)} °C` : ''}</div>
        ${this._programLine(P)}<div class="lamps">${this._lamp(this._t('common.door'), this._s('door')?.state === 'open')}${this._lamp(this._own('alarm'), alarm)}
        ${this._wlanLamp()}</div></div>
      <div class="group">${stepper('temperature', 'temp', temp != null ? temp + '°' : '–')}${stepper('duration', 'minutes', this._off ? '–' : this._minutes + "'")}</div>
      <div class="group">
        ${this._btn('delay', '', this._delay ? this._t('common.delay').split('\n')[0] + '\n+' + this._delay + 'h' : this._t('common.delay'), this._delay > 0, busy)}
        ${this._btn('alarm', '', this._own('alarm') + '\n' + this._minutes + ' min', alarm, !this._usable('alarm_clock'))}
        ${this._remoteButton()}
        ${pausable ? `<button data-a="pause" class="start"><i></i><span>${this._t(op === 'run' ? 'common.pause' : 'common.resume')}<br>${op === 'run' ? '❚❚' : '▶'}</span></button>` : ''}
        ${this._startButton(busy)}
      </div>`;
    return { panel, current, others, prefix: P };
  }

  async _deviceAction(action, value) {
    const h = this._hass, m = this._map;
    const { options, value: current, prog } = this._current();
    if (action === 'program') {
      this._program = value; this._temp = null;
      if (options.includes(value)) await h.callService('select', 'select_option', { entity_id: m.selected_program, option: value });
    } else if (action === 'temp') {
      this._temp = Math.min(prog.max, Math.max(prog.min, this._temperature(prog) + 5 * value));
    } else if (action === 'minutes') {
      const step = this._minutes + Number(value) > 10 ? 5 : 1;
      this._minutes = Math.min(180, Math.max(1, this._minutes + step * value));
    } else if (action === 'alarm') {
      const seconds = num(this._s('alarm_clock')) > 0 ? 0 : this._minutes * 60;
      await h.callService('number', 'set_value', { entity_id: m.alarm_clock, value: seconds });
    } else if (action === 'start') {
      if (this._s('door')?.state === 'open') this._error = 'steam.close_door';
      else {
        const data = { device_id: this._device, affects_to: 'active_program', program: current || prog.value,
          cooking_oven_option_setpoint_temperature: this._temperature(prog), b_s_h_common_option_duration: this._minutes * 60 };
        // Zusatzprogramme haben eigene Vorgaben des Geräts
        if (!prog.keys.includes(data.program)) delete data.cooking_oven_option_setpoint_temperature;
        if (this._delay) data.b_s_h_common_option_start_in_relative = this._delay * 3600;
        await h.callService('home_connect', 'set_program_and_options', data);
        this._delay = 0;
      }
    } else if (action === 'pause') {
      const key = this._op() === 'run' ? 'pause_program' : 'resume_program';
      await h.callService('button', 'press', { entity_id: m[key] });
    }
  }
}
registerCard('bosch-steam-oven-card', SteamOvenCard, { alias: 'dampfgarer-card' });
}
})();
