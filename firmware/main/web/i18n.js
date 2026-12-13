/* openextraflame - langue de la page (français / italiano / english).
 *
 * La page est écrite en français : le français est la clé. Ce fichier
 * remplace à l'affichage chaque texte connu par sa traduction, y compris
 * les textes ajoutés plus tard par script.js (MutationObserver), et rend
 * l'original quand on revient au français. Rien n'est stocké dans le
 * module : la langue est gardée dans le navigateur (localStorage).
 *
 * Clés :
 *   - texte exact, espaces normalisés ; un préfixe sans lettre (emoji,
 *     « ✓ », « ⏳ ») est conservé tel quel et la suite est cherchée ;
 *   - modèle avec {} : chaque {} capture une valeur (nombre, nom...)
 *     recopiée dans la traduction, et traduite elle-même si elle est connue.
 *   - t('... {0} ...', a) pour les textes composés dans script.js.
 */
(function () {
'use strict';

const LANGS = ['fr', 'it', 'en'];
const LOCALES = { fr: 'fr-FR', it: 'it-IT', en: 'en-GB' };

/* 'français': ['italiano', 'english'] */
const D = {
/* En-tête, onglets */
'Contrôle local Extraflame ·': ['Controllo locale Extraflame ·', 'Local Extraflame control ·'],
'Changer thème': ['Cambia tema', 'Change theme'],
'Dashboard': ['Cruscotto', 'Dashboard'],
'Poêle': ['Stufa', 'Stove'],
'Avancé': ['Avanzate', 'Advanced'],
'À propos': ['Info', 'About'],
'Langue': ['Lingua', 'Language'],

/* Tableau de bord */
'Connexion': ['Connessione', 'Connection'],
'Date et heure': ['Data e ora', 'Date and time'],
'Heure non synchronisée': ['Ora non sincronizzata', 'Time not synchronised'],
'Horloge poêle : {0}': ['Stufa: {0}', 'Stove: {0}'],
'⚠ décalée de {0} min': ['⚠ sfasato di {0} min', '⚠ off by {0} min'],
'État': ['Stato', 'State'],
'stove state': ['stato stufa', 'stove state'],
'Consigne ambiance': ['Temperatura ambiente impostata', 'Room setpoint'],
'°C - actuel :': ['°C - attuale:', '°C - current:'],
'Puissance demandée': ['Potenza richiesta', 'Requested power'],
'P.set - actuel :': ['P.set - attuale:', 'P.set - current:'],
'Puissance réelle': ['Potenza reale', 'Actual power'],
'Température ambiante': ['Temperatura ambiente', 'Room temperature'],
'Température fumées': ['Temperatura fumi', 'Flue gas temperature'],
'Pellets consommés': ['Pellet consumato', 'Pellets burned'],
'kg lifetime': ['kg totali', 'kg lifetime'],
'Heures totales': ['Ore totali', 'Total hours'],
'h de fonctionnement': ['h di funzionamento', 'operating hours'],
'Actions rapides': ['Azioni rapide', 'Quick actions'],
'Allumer': ['Accendi', 'Turn on'],
'Éteindre': ['Spegni', 'Turn off'],
'Reset alarme': ['Reset allarme', 'Reset alarm'],
'Alarme : à acquitter sur l\'écran du poêle, après avoir contrôlé le brasier.':
    ['Allarme: resettalo dal display della stufa, dopo aver controllato il braciere.',
     'Alarm: reset it on the stove display, after checking the brazier.'],
'Chaque bouton n\'est actif que dans les états où le poêle l\'accepte (comme le module d\'origine).':
    ['Ogni pulsante è attivo solo negli stati in cui la stufa lo accetta (come il modulo originale).',
     'Each button is only active in the states where the stove accepts it (like the original module).'],
'Déconnecté': ['Disconnesso', 'Disconnected'],
'Connecté': ['Connesso', 'Connected'],
'En ligne': ['In linea', 'Online'],
'Hors ligne': ['Non in linea', 'Offline'],
'(vide)': ['(vuoto)', '(empty)'],
'état {}': ['stato {}', 'state {}'],

/* États du poêle (libellés de mn_state_label) */
'Off': ['Spenta', 'Off'],
'Allumage': ['Avvio', 'Start-up'],
'Chargement pellets': ['Carico pellet', 'Pellet loading'],
'Ignition': ['Accensione', 'Ignition'],
'En marche': ['In funzione', 'Running'],
'Nettoyage brasier': ['Pulizia braciere', 'Brazier cleaning'],
'Nettoyage final': ['Pulizia finale', 'Final cleaning'],
'Standby': ['Standby', 'Standby'],
'Alarme': ['Allarme', 'Alarm'],
'Alarme mémoire': ['Allarme in memoria', 'Alarm memory'],
'Inconnu': ['Sconosciuto', 'Unknown'],

/* Wi-Fi */
'Statut Wi-Fi': ['Stato Wi-Fi', 'Wi-Fi status'],
'Adresse IP': ['Indirizzo IP', 'IP address'],
'Configuration Wi-Fi': ['Configurazione Wi-Fi', 'Wi-Fi configuration'],
'Réseau détecté': ['Rete rilevata', 'Detected network'],
'(=max 63 caractères)': ['(max 63 caratteri)', '(max 63 characters)'],
'(=max 127 caractères)': ['(max 127 caratteri)', '(max 127 characters)'],
'(=max 63)': ['(max 63)', '(max 63)'],
'(=max 127)': ['(max 127)', '(max 127)'],
'(=max 255)': ['(max 255)', '(max 255)'],
'Nom du réseau': ['Nome della rete', 'Network name'],
'Mot de passe': ['Password', 'Password'],
'Scan en cours...': ['Scansione in corso...', 'Scanning...'],
'-- Choisir --': ['-- Scegli --', '-- Choose --'],
'Erreur scan': ['Errore scansione', 'Scan error'],
'•••••••• (défini, laisser vide pour ne pas changer)': ['•••••••• (impostata, lascia vuoto per non cambiarla)', '•••••••• (set, leave empty to keep it)'],
'Mot de passe Wi-Fi': ['Password Wi-Fi', 'Wi-Fi password'],

/* MQTT */
'Statut MQTT': ['Stato MQTT', 'MQTT status'],
'Broker MQTT local': ['Broker MQTT locale', 'Local MQTT broker'],
'Détecter HA': ['Rileva HA', 'Detect HA'],
'Port': ['Porta', 'Port'],
'Utilisateur': ['Utente', 'User'],
'Nom du poêle': ['Nome della stufa', 'Stove name'],
'(=friendly name pour HA)': ['(nome visualizzato in HA)', '(friendly name for HA)'],
'Utiliser TLS': ['Usa TLS', 'Use TLS'],
'Tester la connexion': ['Prova la connessione', 'Test connection'],
'Laisse le mot de passe vide pour tester avec le mdp déjà stocké (=utile pour vérifier que le broker répond sans avoir à retaper).':
    ['Lascia la password vuota per provare con quella già salvata (utile per verificare che il broker risponda senza riscriverla).',
     'Leave the password empty to test with the stored one (handy to check that the broker answers without retyping it).'],
'Mot de passe MQTT (optionnel)': ['Password MQTT (facoltativa)', 'MQTT password (optional)'],
'Utilisateur défini (laisser vide pour ne pas changer)': ['Utente impostato (lascia vuoto per non cambiarlo)', 'User set (leave empty to keep it)'],
'Utilisateur (=souvent le user HA)': ['Utente (spesso l\'utente HA)', 'User (often the HA user)'],
'Test...': ['Prova...', 'Testing...'],
'Erreur réseau': ['Errore di rete', 'Network error'],
'Erreur pendant le test : {}': ['Errore durante la prova: {}', 'Error during the test: {}'],
'Broker détecté : {}': ['Broker rilevato: {}', 'Broker found: {}'],
'Aucun broker MQTT trouvé sur le LAN': ['Nessun broker MQTT trovato in rete', 'No MQTT broker found on the LAN'],
'Erreur mDNS : {}': ['Errore mDNS: {}', 'mDNS error: {}'],
/* Messages composés par le firmware (web_ui.c, mqtt_bridge.c) */
'Host manquant': ['Host mancante', 'Host missing'],
'Connexion + auth OK': ['Connessione + autenticazione OK', 'Connection + auth OK'],
'Broker : credentials refusés': ['Broker: credenziali rifiutate', 'Broker: credentials refused'],
'Broker : refuse (CONNACK={})': ['Broker: rifiutato (CONNACK={})', 'Broker: refused (CONNACK={})'],
'TCP/TLS impossible (=port fermé, TLS mismatch, etc.)': ['TCP/TLS impossibile (porta chiusa, TLS non corrispondente, ecc.)', 'TCP/TLS failed (port closed, TLS mismatch, etc.)'],
'Erreur MQTT interne': ['Errore MQTT interno', 'Internal MQTT error'],
'Erreur inconnue': ['Errore sconosciuto', 'Unknown error'],
'Pas de réponse du broker': ['Nessuna risposta dal broker', 'No answer from the broker'],
'Aucun broker MQTT trouvé sur le LAN (=mDNS timeout)': ['Nessun broker MQTT trovato in rete (timeout mDNS)', 'No MQTT broker found on the LAN (mDNS timeout)'],

/* Poêle : sous-onglets, consommation */
'Consommation': ['Consumo', 'Consumption'],
'Chrono': ['Crono', 'Schedule'],
'Maintenance': ['Manutenzione', 'Maintenance'],
'Configuration': ['Configurazione', 'Configuration'],
'Consommation pellets': ['Consumo pellet', 'Pellet consumption'],
'Total consommé': ['Totale consumato', 'Total burned'],
'Sacs équivalents': ['Sacchi equivalenti', 'Equivalent bags'],
'sacs': ['sacchi', 'bags'],
'Coût cumulé': ['Costo cumulato', 'Cumulative cost'],
'estimé au prix actuel': ['stimato al prezzo attuale', 'estimated at current price'],
'Répartition par niveau': ['Ripartizione per livello', 'Breakdown by level'],
'Niveau': ['Livello', 'Level'],
'Heures': ['Ore', 'Hours'],
'kg cumulés': ['kg cumulati', 'cumulative kg'],
'Chargement...': ['Caricamento...', 'Loading...'],

/* Chrono */
'Chrono programmateur hebdo': ['Programmazione crono settimanale', 'Weekly schedule'],
'Enregistrer chrono': ['Salva crono', 'Save schedule'],
'Recharger depuis poêle': ['Ricarica dalla stufa', 'Reload from stove'],
'Modifs sauvegardées écrivent dans EEPROM du poêle via': ['Le modifiche salvate vengono scritte nella EEPROM della stufa tramite', 'Saved changes are written to the stove EEPROM via'],
'Actif': ['Attivo', 'Enabled'],
'Début': ['Inizio', 'Start'],
'Fin': ['Fine', 'End'],
'Consigne (°C)': ['Temperatura (°C)', 'Setpoint (°C)'],
'lun': ['lun', 'Mon'], 'mar': ['mar', 'Tue'], 'mer': ['mer', 'Wed'], 'jeu': ['gio', 'Thu'],
'ven': ['ven', 'Fri'], 'sam': ['sab', 'Sat'], 'dim': ['dom', 'Sun'],
'Envoi...': ['Invio...', 'Sending...'],
'{} écritures': ['{} scritture', '{} writes'],
'erreur': ['errore', 'error'],

/* Maintenance */
'Auto-diagnostic combustion': ['Autodiagnosi combustione', 'Combustion self-diagnosis'],
'Analyse basée sur les métriques live du poêle. Recommandations data-driven.': ['Analisi basata sui dati in tempo reale della stufa, con consigli ricavati dai dati.', 'Analysis based on live stove data, with data-driven advice.'],
'Registres du modèle': ['Registri del modello', 'Model registers'],
'Valeurs lues dans les registres propres au type choisi (': ['Valori letti nei registri propri del tipo scelto (', 'Values read from the registers specific to the chosen type ('],
'). « brut » = valeur du registre, échelle non confirmée.': ['). «grezzo» = valore del registro, scala non confermata.', '). “raw” = register value, scale not confirmed.'],
'Compteurs maintenance': ['Contatori manutenzione', 'Maintenance counters'],
'Heures depuis service': ['Ore dall\'ultima manutenzione', 'Hours since service'],
'Heures avant service': ['Ore alla prossima manutenzione', 'Hours before service'],
'h restantes': ['h rimanenti', 'h remaining'],
'Démarrages depuis nettoyage': ['Accensioni dall\'ultima pulizia', 'Starts since cleaning'],
'Démarrages avant nettoyage': ['Accensioni alla prossima pulizia', 'Starts before cleaning'],
'Reset compteur service': ['Azzera contatore manutenzione', 'Reset service counter'],
'Reset compteur nettoyage': ['Azzera contatore pulizia', 'Reset cleaning counter'],
'Reset OK': ['Azzerato', 'Reset done'],
'Paramètres techniciens (UT04)': ['Parametri tecnici (UT04)', 'Technician parameters (UT04)'],
'Table Pr01-Pr30 lue en direct depuis le poêle (=EEPROM 0x40-0x7C via protocole Micronova). Comparaison à la valeur factory de la carte I023 aria (=carte Teodora Evo I_VENT).':
    ['Tabella Pr01-Pr30 letta in diretta dalla stufa (EEPROM 0x40-0x7C via protocollo Micronova), confrontata con il valore di fabbrica della scheda I023 aria (scheda Teodora Evo I_VENT).',
     'Pr01-Pr30 table read live from the stove (EEPROM 0x40-0x7C over the Micronova protocol), compared with the factory value of the I023 aria board (Teodora Evo I_VENT board).'],
'La modification via l\'écran nécessite d\'entrer le menu tech : code': ['Per modificarli dal display serve il menu tecnico: codice', 'Changing them from the display requires the technician menu: code'],
'(Extraflame) ou': ['(Extraflame) o', '(Extraflame) or'],
'(Micronova natif).': ['(Micronova nativo).', '(native Micronova).'],
'La table Pr01-Pr30 n\'est vérifiée que pour I_VENT (Teodora Evo). Pour ton type, ces adresses portent d\'autres réglages : valeurs brutes affichées en lecture seule, aucune écriture possible.':
    ['La tabella Pr01-Pr30 è verificata solo per I_VENT (Teodora Evo). Sul tuo tipo questi indirizzi contengono altre impostazioni: valori grezzi in sola lettura, nessuna scrittura possibile.',
     'The Pr01-Pr30 table is only verified for I_VENT (Teodora Evo). On your type these addresses hold other settings: raw values shown read-only, no writes possible.'],
'Snapshot EEPROM complet': ['Snapshot EEPROM completo', 'Full EEPROM snapshot'],
'Snapshot téléchargé ({} bytes)': ['Snapshot scaricato ({} byte)', 'Snapshot downloaded ({} bytes)'],
'Rafraîchir valeurs': ['Aggiorna valori', 'Refresh values'],
'Label': ['Descrizione', 'Label'],
'Actuel': ['Attuale', 'Current'],
'Factory': ['Fabbrica', 'Factory'],
'Écart': ['Scarto', 'Deviation'],
'Reco': ['Consiglio', 'Advice'],
'(non identifié pour ce type)': ['(non identificato per questo tipo)', '(not identified for this type)'],
'Historique alarmes': ['Storico allarmi', 'Alarm history'],
'20 dernières alarmes avec durée. Persisté en NVS.': ['Ultimi 20 allarmi con durata, salvati in NVS.', 'Last 20 alarms with duration, stored in NVS.'],
'Durée': ['Durata', 'Duration'],
'Code': ['Codice', 'Code'],
'Type': ['Tipo', 'Type'],
'Aucune alarme historisée': ['Nessun allarme in memoria', 'No alarm recorded'],
'code {} (inconnu pour ce type)': ['codice {} (sconosciuto per questo tipo)', 'code {} (unknown for this type)'],
'code {}': ['codice {}', 'code {}'],
'Recovery': ['Ripristino', 'Recovery'],
'Rollback vers version firmware précédente (=slot OTA inactif). À utiliser si le firmware actuel pose problème.':
    ['Torna alla versione firmware precedente (slot OTA inattivo). Da usare se il firmware attuale dà problemi.',
     'Roll back to the previous firmware version (inactive OTA slot). Use it if the current firmware misbehaves.'],
'Rollback firmware': ['Rollback firmware', 'Roll back firmware'],
'Rollback vers version firmware précédente ? Le module va redémarrer.': ['Tornare alla versione firmware precedente? Il modulo si riavvierà.', 'Roll back to the previous firmware version? The module will restart.'],
'Rollback lancé, reboot en cours...': ['Rollback avviato, riavvio in corso...', 'Rollback started, rebooting...'],
'Erreur chargement : {}': ['Errore di caricamento: {}', 'Loading error: {}'],

/* Registres du modèle */
'Température eau': ['Temperatura acqua', 'Water temperature'],
'Consigne eau': ['Temperatura acqua impostata', 'Water setpoint'],
'Modulation': ['Modulazione', 'Modulation'],
'Cause état 7': ['Causa stato 7', 'State 7 cause'],
'Réservoir vide': ['Serbatoio vuoto', 'Hopper empty'],
'Température chambre': ['Temperatura camera', 'Chamber temperature'],
'Température chambre (sonde K)': ['Temperatura camera (sonda K)', 'Chamber temperature (K probe)'],
'Température carte': ['Temperatura scheda', 'Board temperature'],
'Position brasero': ['Posizione braciere', 'Brazier position'],
'fermé': ['chiuso', 'closed'],
'Température chambre ×4 (hypothèse)': ['Temperatura camera ×4 (ipotesi)', 'Chamber temperature ×4 (hypothesis)'],
'Extracteur de fumées, vitesse': ['Estrattore fumi, velocità', 'Exhaust fan, speed'],
'tr/min': ['giri/min', 'rpm'],
'Puffer haut': ['Puffer alto', 'Buffer tank top'],
'Puffer bas': ['Puffer basso', 'Buffer tank bottom'],
'Ballon': ['Bollitore', 'Hot water tank'],
'Retour eau': ['Ritorno acqua', 'Water return'],
'Ventilation ambiante activée': ['Ventilazione ambiente attiva', 'Room fan enabled'],
'Ventilation ambiante': ['Ventilazione ambiente', 'Room fan'],
'Ventilation canal 1': ['Ventilazione canale 1', 'Duct 1 fan'],
'Ventilation canal 2': ['Ventilazione canale 2', 'Duct 2 fan'],
'Consigne ambiante canalisation 1': ['Setpoint ambiente canalizzata 1', 'Ducted zone 1 room setpoint'],
'Consigne ambiante canalisation 2': ['Setpoint ambiente canalizzata 2', 'Ducted zone 2 room setpoint'],
'Programmation générale': ['Programmazione generale', 'Master schedule'],
'Check pellet': ['Check pellet', 'Pellet check'],
'{} brut': ['{} grezzo', '{} raw'],
'{} niveau': ['{} livello', '{} level'],
'Aucun registre propre pour ce type.': ['Nessun registro specifico per questo tipo.', 'No type-specific register.'],

/* Diagnostic */
'Températures fumées élevées': ['Temperatura fumi alta', 'High flue gas temperature'],
'Températures fumées basses': ['Temperatura fumi bassa', 'Low flue gas temperature'],
'T fumées {0}°C > 280°C. Trop d\'air excédent = gaspillage énergie.': ['Fumi a {0}°C > 280°C. Troppa aria in eccesso = energia sprecata.', 'Flue gas {0}°C > 280°C. Too much excess air = wasted energy.'],
'T fumées {0}°C < 130°C en marche. Risque condensation + encrassement conduit.': ['Fumi a {0}°C < 130°C in funzione. Rischio di condensa e di sporcamento della canna fumaria.', 'Flue gas {0}°C < 130°C while running. Risk of condensation and flue fouling.'],
'Baisser Pr16-Pr22 (=vitesse aspiration) ou augmenter Pr04-Pr08 (=coclea).': ['Abbassa Pr16-Pr22 (velocità aspirazione) o aumenta Pr04-Pr08 (coclea).', 'Lower Pr16-Pr22 (exhaust fan speed) or raise Pr04-Pr08 (auger).'],
'Faire vérifier les réglages de combustion par un technicien.': ['Fai controllare le regolazioni della combustione da un tecnico.', 'Have a technician check the combustion settings.'],
'Vérifier étanchéité + augmenter Pr16-Pr22 (=aspiration).': ['Controlla la tenuta e aumenta Pr16-Pr22 (aspirazione).', 'Check sealing and raise Pr16-Pr22 (exhaust fan).'],
'Vérifier étanchéité du conduit, faire contrôler l\'aspiration.': ['Controlla la tenuta della canna fumaria e fai verificare l\'aspirazione.', 'Check the flue sealing and have the exhaust fan checked.'],
'Alarme active': ['Allarme attivo', 'Active alarm'],
'Code alarme actuel: {0} — {1}.': ['Codice allarme attuale: {0} — {1}.', 'Current alarm code: {0} — {1}.'],
'Voir historique + résoudre cause avant modifications.': ['Guarda lo storico e risolvi la causa prima di modificare.', 'Check the history and fix the cause before changing anything.'],
'Reco:': ['Consiglio:', 'Advice:'],
'Aucun problème détecté par le diagnostic auto.': ['Nessun problema rilevato dall\'autodiagnosi.', 'No problem found by the self-diagnosis.'],
'Consulte la table Pr01-Pr30 pour ajustements fins.': ['Consulta la tabella Pr01-Pr30 per le regolazioni fini.', 'See the Pr01-Pr30 table for fine tuning.'],

/* Alarmes (clés de stove_map.c, libellés de script.js) */
'Sonde fumées défectueuse': ['Sonda fumi guasta', 'Flue gas probe faulty'],
'Fumées trop chaudes': ['Fumi troppo caldi', 'Flue gas too hot'],
'Sonde fumées en court-circuit': ['Sonda fumi in cortocircuito', 'Flue gas probe short-circuited'],
'Extracteur de fumées en panne': ['Aspiratore fumi guasto', 'Exhaust fan failure'],
'Échec allumage': ['Mancata accensione', 'Ignition failure'],
'Perte de flamme': ['Mancata fiamma', 'Flame loss'],
'Dépression insuffisante': ['Depressione insufficiente', 'Insufficient draught'],
'Coupure de courant pendant l\'allumage': ['Blackout durante l\'accensione', 'Power cut during ignition'],
'Sonde eau défectueuse': ['Sonda acqua guasta', 'Water probe faulty'],
'Commande vis sans fin': ['Comando coclea', 'Auger control'],
'Pression eau trop basse': ['Pressione acqua troppo bassa', 'Water pressure too low'],
'Pression eau trop haute': ['Pressione acqua troppo alta', 'Water pressure too high'],
'Surchauffe eau': ['Sovratemperatura acqua', 'Water overheating'],
'Sonde ballon défectueuse': ['Sonda bollitore guasta', 'Hot water tank probe faulty'],
'Sonde puffer défectueuse': ['Sonda puffer guasta', 'Buffer tank probe faulty'],
'Défaut interface PWM': ['Guasto interfaccia PWM', 'PWM interface fault'],
'PWM : surchauffe': ['PWM: surriscaldamento', 'PWM: overheating'],
'PWM : arrêt': ['PWM: arresto', 'PWM: stop'],
'PWM : arrêt (2)': ['PWM: arresto (2)', 'PWM: stop (2)'],
'PWM : blocage': ['PWM: blocco', 'PWM: lock-out'],
'PWM : débit': ['PWM: flusso', 'PWM: flow'],
'Trappe / porte ouverte': ['Botola / porta aperta', 'Hatch / door open'],
'Porte ouverte (réservoir, foyer ou tiroir à cendres)': ['Porta aperta (serbatoio pellet, porta fuoco o cassetto ceneri)', 'Door open (pellet hopper, fire door or ash drawer)'],
'Blocage vis sans fin': ['Blocco coclea', 'Auger blocked'],
'Sonde chambre défectueuse': ['Sonda camera guasta', 'Chamber probe faulty'],
'Courant maximal dépassé': ['Corrente massima superata', 'Maximum current exceeded'],
'Fumées court-circuit': ['Fumi cortocircuito', 'Flue gas short-circuit'],
'Aspirateur défectueux': ['Aspiratore guasto', 'Exhaust fan faulty'],

/* Configuration du poêle */
'Modèle de poêle': ['Modello di stufa', 'Stove model'],
'Choisis ton modèle : le module lit alors la table d\'adresses de son type (consigne, compteurs, programmes, alarmes). Le choix n\'écrit rien dans le poêle.':
    ['Scegli il tuo modello: il modulo legge la tabella di indirizzi del suo tipo (temperatura impostata, contatori, programmi, allarmi). La scelta non scrive nulla nella stufa.',
     'Choose your model: the module then reads its type\'s address table (setpoint, counters, schedules, alarms). The choice writes nothing to the stove.'],
'Modèle': ['Modello', 'Model'],
'Enregistrer le modèle': ['Salva modello', 'Save model'],
'— Aucun choix (I_VENT par défaut) —': ['— Nessuna scelta (I_VENT predefinito) —', '— No choice (I_VENT default) —'],
'Autre modèle {}': ['Altro modello {}', 'Other {} model'],
'Enregistré, pris en compte sans redémarrage': ['Salvato, attivo senza riavvio', 'Saved, applied without restart'],
'adresses vérifiées sur un poêle réel': ['indirizzi verificati su una stufa reale', 'addresses verified on a real stove'],
'adresses du module officiel, non vérifiées sur ce type': ['indirizzi del modulo ufficiale, non verificati su questo tipo', 'official module addresses, not verified on this type'],
'Table active : {0}': ['Tabella attiva: {0}', 'Active table: {0}'],
'(par défaut)': ['(predefinito)', '(default)'],
'✓ vérifiée': ['✓ verificata', '✓ verified'],
'⚠ non vérifiée sur ce type': ['⚠ non verificata su questo tipo', '⚠ not verified on this type'],
'La consommation par niveau se calcule automatiquement à partir des specs poêle :': ['Il consumo per livello si calcola automaticamente dai dati della stufa:', 'Consumption per level is computed automatically from the stove specs:'],
'kg/h = puissance / (rendement × pouvoir_calorifique)': ['kg/h = potenza / (rendimento × potere_calorifico)', 'kg/h = power / (efficiency × calorific_value)'],
'Specs du poêle':['Dati della stufa', 'Stove specs'],
'Puissance nominale (kW)': ['Potenza nominale (kW)', 'Rated power (kW)'],
'Puissance min. (kW)': ['Potenza min. (kW)', 'Min. power (kW)'],
'Rendement (%)': ['Rendimento (%)', 'Efficiency (%)'],
'Pouvoir calorifique pellet (kWh/kg)': ['Potere calorifico pellet (kWh/kg)', 'Pellet calorific value (kWh/kg)'],
'Réservoir & prix': ['Serbatoio e prezzo', 'Hopper & price'],
'Capacité réservoir (kg)': ['Capacità serbatoio (kg)', 'Hopper capacity (kg)'],
'Taille sac (kg)': ['Peso sacco (kg)', 'Bag size (kg)'],
'Prix par sac (€)': ['Prezzo per sacco (€)', 'Price per bag (€)'],
'Durée hiver (jours)': ['Durata inverno (giorni)', 'Winter length (days)'],
'Consommation calculée (kg/h)': ['Consumo calcolato (kg/h)', 'Computed consumption (kg/h)'],

/* OTA */
'Mise à jour firmware': ['Aggiornamento firmware', 'Firmware update'],
'Version actuelle': ['Versione attuale', 'Current version'],
'Uploader firmware .bin': ['Carica firmware .bin', 'Upload firmware .bin'],
'Envoi {}%': ['Invio {}%', 'Upload {}%'],
'Rollback version précédente': ['Torna alla versione precedente', 'Roll back to previous version'],
'Ou directement depuis GitHub (=one-click)': ['Oppure direttamente da GitHub (un clic)', 'Or straight from GitHub (one click)'],
'renseignée automatiquement selon la cible (blacklabel / external)': ['compilato automaticamente in base al target (blacklabel / external)', 'filled in automatically for the target (blacklabel / external)'],
'Vérifier version disponible': ['Verifica versione disponibile', 'Check available version'],
'Le module télécharge et flashe l\'image tout seul. Wi-Fi STA nécessaire (=pas depuis SoftAP). Le repo doit être en accès public pour que cette URL fonctionne sans token.':
    ['Il modulo scarica e installa l\'immagine da solo. Serve il Wi-Fi in modalità STA (non da SoftAP). Il repository deve essere pubblico perché questo URL funzioni senza token.',
     'The module downloads and flashes the image by itself. Requires Wi-Fi STA (not from SoftAP). The repo must be public for this URL to work without a token.'],
'Ne coupe surtout PAS l\'alim du module pendant le flash': ['NON togliere l\'alimentazione al modulo durante il flash', 'Do NOT cut power to the module while flashing'],
'Envoi vers module : {}%': ['Invio al modulo: {}%', 'Sending to module: {}%'],
'Vérification + application + reboot... NE PAS COUPER L\'ALIM': ['Verifica + applicazione + riavvio... NON TOGLIERE L\'ALIMENTAZIONE', 'Verifying + applying + rebooting... DO NOT CUT POWER'],
'Erreur HTTP {}': ['Errore HTTP {}', 'HTTP error {}'],
'Upload rejeté : HTTP {}': ['Upload rifiutato: HTTP {}', 'Upload rejected: HTTP {}'],
'Connexion perdue pendant l\'upload': ['Connessione persa durante l\'upload', 'Connection lost during upload'],
'Connexion perdue pendant l\'upload - retente': ['Connessione persa durante l\'upload - riprova', 'Connection lost during upload - retry'],
'Retour à la version précédente ? Le module va rebooter sur le slot OTA d\'avant.': ['Tornare alla versione precedente? Il modulo si riavvierà sullo slot OTA precedente.', 'Go back to the previous version? The module will reboot on the previous OTA slot.'],
'Rollback en cours, reboot dans quelques secondes': ['Rollback in corso, riavvio tra qualche secondo', 'Rollback in progress, reboot in a few seconds'],
'Interrogation GitHub...': ['Interrogazione GitHub...', 'Querying GitHub...'],
'Repo privé ou pas de release publique': ['Repository privato o nessuna release pubblica', 'Private repo or no public release'],
'Dispo {}, cible inconnue : utilise le flash manuel': ['Disponibile {}, target sconosciuto: usa il flash manuale', '{} available, unknown target: use manual flashing'],
'{} = latest': ['{} = ultima versione', '{} = latest'],
'Installé {}, dispo {}':['Installata {}, disponibile {}', 'Installed {}, available {}'],
'Prêt': ['Pronto', 'Ready'],
'Téléchargement du firmware...': ['Download del firmware...', 'Downloading firmware...'],
'Vérification signature SHA256...': ['Verifica firma SHA256...', 'Verifying SHA256 signature...'],
'Application + reboot dans quelques secondes': ['Applicazione + riavvio tra qualche secondo', 'Applying + reboot in a few seconds'],
'Échec OTA': ['OTA fallito', 'OTA failed'],
'Échec OTA : {}': ['OTA fallito: {}', 'OTA failed: {}'],
'{} ({}%)': ['{} ({}%)', '{} ({}%)'],
'État {}': ['Stato {}', 'State {}'],
'Renseigne une URL avant de cliquer Pull': ['Inserisci un URL prima di cliccare Pull', 'Enter a URL before clicking Pull'],
'En cours...': ['In corso...', 'In progress...'],
'Démarrage...': ['Avvio...', 'Starting...'],
'raison inconnue': ['motivo sconosciuto', 'unknown reason'],
'Module en reboot, page rechargée bientôt': ['Modulo in riavvio, la pagina si ricarica a breve', 'Module rebooting, page will reload shortly'],
'Timeout : pas de progression après 90 s. Vérifie l\'URL et la connectivité.': ['Timeout: nessun avanzamento dopo 90 s. Controlla l\'URL e la connessione.', 'Timeout: no progress after 90 s. Check the URL and connectivity.'],
'Reboot en cours, patiente ~10 s...': ['Riavvio in corso, attendi ~10 s...', 'Rebooting, wait ~10 s...'],

/* Debug */
'{} frames': ['{} frame', '{} frames'],
'{} frames au total': ['{} frame in totale', '{} frames in total'],
'Trames RX (=reçues du poêle) et TX (=notre réponse) en direct. Mise à jour toutes les secondes. Si rien ne défile après 30 s de branchement, vérifie le câblage UART.':
    ['Frame RX (ricevute dalla stufa) e TX (nostra risposta) in diretta, aggiornate ogni secondo. Se dopo 30 s dal collegamento non scorre nulla, controlla il cablaggio UART.',
     'RX frames (received from the stove) and TX frames (our reply), live, updated every second. If nothing scrolls 30 s after plugging in, check the UART wiring.'],
'(en attente de trames...)': ['(in attesa di frame...)', '(waiting for frames...)'],
'(vidé, prochain sondage dans <1 s)': ['(svuotato, prossima lettura tra <1 s)', '(cleared, next poll in <1 s)'],
'Vider l\'affichage': ['Svuota la vista', 'Clear view'],
'Logs firmware (=UART miniterm)': ['Log firmware (UART miniterm)', 'Firmware logs (UART miniterm)'],
'{} octets': ['{} byte', '{} bytes'],
'Les mêmes lignes': ['Le stesse righe', 'The same'],
'que tu verrais dans': ['che vedresti in', 'lines you would see in'],
', mais sans avoir à brancher le CH340G. Rafraîchi toutes les 2 s.': [', ma senza collegare il CH340G. Aggiornato ogni 2 s.', ', without plugging in the CH340G. Refreshed every 2 s.'],
'(chargement...)': ['(caricamento...)', '(loading...)'],
'(aucune ligne pour l\'instant)': ['(ancora nessuna riga)', '(no line yet)'],

/* Avancé */
'Options avancées': ['Opzioni avanzate', 'Advanced options'],
'Intervalle publish MQTT (ms)': ['Intervallo pubblicazione MQTT (ms)', 'MQTT publish interval (ms)'],
'Safe mode (=prochain boot)': ['Safe mode (prossimo avvio)', 'Safe mode (next boot)'],
'Force le prochain reboot en mode minimal :': ['Forza il prossimo riavvio in modalità minima:', 'Forces the next reboot into minimal mode:'],
'WiFi + web UI + OTA seulement': ['solo WiFi + web UI + OTA', 'WiFi + web UI + OTA only'],
'. Aucun Micronova, MQTT, ni cloud. À utiliser si un firmware buggué crashe en boucle et empêche l\'OTA de passer. Le flag est consommé au boot (=un 2e reboot ramène en normal).':
    ['. Niente Micronova, MQTT né cloud. Da usare se un firmware difettoso va in crash continuo e impedisce l\'OTA. Il flag si consuma all\'avvio (un secondo riavvio torna al normale).',
     '. No Micronova, MQTT or cloud. Use it if a buggy firmware crash-loops and blocks OTA. The flag is consumed at boot (a second reboot returns to normal).'],
'Activer safe mode + reboot': ['Attiva safe mode + riavvio', 'Enable safe mode + reboot'],
'Activer safe mode et rebooter ?\nAu prochain boot, Micronova/MQTT/Cloud seront désactivés.\nUn 2e reboot ramène en mode normal.':
    ['Attivare il safe mode e riavviare?\nAl prossimo avvio Micronova/MQTT/Cloud saranno disattivati.\nUn secondo riavvio torna al normale.',
     'Enable safe mode and reboot?\nOn next boot Micronova/MQTT/Cloud will be disabled.\nA second reboot returns to normal.'],
'Reboot en cours...': ['Riavvio in corso...', 'Rebooting...'],
'Erreur : {}': ['Errore: {}', 'Error: {}'],
'Zone dangereuse': ['Zona pericolosa', 'Danger zone'],
'Redémarrer': ['Riavvia', 'Restart'],
'Reset usine': ['Reset di fabbrica', 'Factory reset'],
'Reset usine...': ['Reset di fabbrica...', 'Factory reset...'],
'Redémarrage en cours...': ['Riavvio in corso...', 'Restarting...'],
'Effacer toute la configuration et redémarrer ? Le module reviendra en mode SoftAP de provisioning.':
    ['Cancellare tutta la configurazione e riavviare? Il modulo tornerà in modalità SoftAP di configurazione.',
     'Erase all configuration and restart? The module will go back to SoftAP provisioning mode.'],
'Sauver & redémarrer': ['Salva e riavvia', 'Save & restart'],
'Sauvegarde...': ['Salvataggio...', 'Saving...'],
'Configuration sauvegardée. Redémarrage...': ['Configurazione salvata. Riavvio...', 'Configuration saved. Restarting...'],
'Échec sauvegarde : {}': ['Salvataggio fallito: {}', 'Save failed: {}'],
'Commande poêle refusée (HTTP {})': ['Comando stufa rifiutato (HTTP {})', 'Stove command refused (HTTP {})'],
'Commande \'{}\' envoyée': ['Comando \'{}\' inviato', 'Command \'{}\' sent'],
'Impossible d\'envoyer la commande : {}': ['Impossibile inviare il comando: {}', 'Could not send the command: {}'],
'Annuler': ['Annulla', 'Cancel'],
'Confirmer': ['Conferma', 'Confirm'],

/* À propos */
'Firmware ESP32 open-source qui remplace la dépendance cloud du module Wi-Fi Extraflame Black Label par un contrôle 100% local via MQTT / Home Assistant.':
    ['Firmware ESP32 open source che sostituisce la dipendenza dal cloud del modulo Wi-Fi Extraflame Black Label con un controllo 100% locale via MQTT / Home Assistant.',
     'Open-source ESP32 firmware that replaces the cloud dependency of the Extraflame Black Label Wi-Fi module with 100% local control over MQTT / Home Assistant.'],
'Article complet + guide reverse engineering': ['Articolo completo + guida al reverse engineering', 'Full article + reverse engineering guide'],
'Code source GitHub': ['Codice sorgente GitHub', 'GitHub source code'],
'Signaler un bug / contribuer': ['Segnala un bug / contribuisci', 'Report a bug / contribute'],
'Doc protocole Micronova': ['Documentazione protocollo Micronova', 'Micronova protocol docs'],
'Modèles de poêle compatibles': ['Modelli di stufa compatibili', 'Compatible stove models'],
'Identité du poêle': ['Identità della stufa', 'Stove identity'],
'Module externe : le type est': ['Modulo esterno: il tipo è', 'External module: the type is'],
'choisi': ['scelto', 'chosen'],
'dans Poêle → Configuration → Modèle de poêle (sans choix : I_VENT). Black Label : détecté depuis la partition':
    ['in Stufa → Configurazione → Modello di stufa (senza scelta: I_VENT). Black Label: rilevato dalla partizione',
     'in Stove → Configuration → Stove model (no choice: I_VENT). Black Label: detected from the partition'],
'Licence & crédits': ['Licenza e crediti', 'License & credits'],
'MIT License. Reverse engineering communautaire, non affilié à Extraflame ou La Nordica.':
    ['Licenza MIT. Reverse engineering della comunità, non affiliato a Extraflame o La Nordica.',
     'MIT License. Community reverse engineering, not affiliated with Extraflame or La Nordica.'],
};

/* Index : clés exactes et modèles avec {} */
const EXACT = new Map();
const PATTERNS = [];
const norm = s => s.replace(/\s+/g, ' ').trim();
for (const [fr, tr] of Object.entries(D)) {
    const k = norm(fr);
    if (k.includes('{}')) {
        const re = new RegExp('^' + k.split('{}').map(p => p.replace(/[.*+?^$()|[\]\\]/g, '\\$&')).join('(.+?)') + '$');
        PATTERNS.push({ re, tr, lit: k.replace(/\{\}/g, '').length });
    } else {
        EXACT.set(k, tr);
    }
}
/* Le modèle le plus précis (le plus de texte fixe) d'abord : « Envoi vers
 * module : {}% » avant « Envoi {}% ». */
PATTERNS.sort((a, b) => b.lit - a.lit);

let lang = 'fr';
const idx = () => LANGS.indexOf(lang) - 1;   /* it = 0, en = 1 */

/* Traduit une chaîne française ; rend null si inconnue. */
function lookup(s, depth = 0) {
    const k = norm(s);
    if (!k || lang === 'fr') return null;
    let tr = EXACT.get(k);
    if (tr) return tr[idx()];
    /* Préfixe d'icônes (emoji, ✓, ⏳...) gardé tel quel. Certaines icônes
     * sont des « lettres » pour Unicode (ℹ️ U+2139) : on les reconnaît
     * comme pictogrammes. */
    const m = k.match(/^((?:\p{Extended_Pictographic}|[^\p{L}\p{N}(«])+)(.+)$/u);
    if (m) {
        tr = EXACT.get(m[2]);
        if (tr) return m[1] + tr[idx()];
    }
    if (depth > 1) return null;
    for (const p of PATTERNS) {
        const mm = k.match(p.re) || (m && m[2].match(p.re));
        if (!mm) continue;
        const pre = (!k.match(p.re) && m) ? m[1] : '';
        let i = 1;
        const out = p.tr[idx()].replace(/\{\}/g, () => {
            const v = mm[i++] ?? '';
            return lookup(v, depth + 1) ?? v;
        });
        return pre + out;
    }
    return null;
}

/* t('texte {0} ...', a, b) : pour les textes composés dans script.js. */
function t(fr, ...args) {
    let s = fr;
    if (lang !== 'fr') {
        const tr = EXACT.get(norm(fr));
        if (tr) s = tr[idx()];
        /* Pas de clé exacte : un texte déjà composé (« code 144 (inconnu
         * pour ce type) ») peut répondre à un modèle avec {}. */
        else if (!args.length) s = lookup(fr) ?? fr;
    }
    return s.replace(/\{(\d+)\}/g, (_, n) => (args[n] ?? ''));
}

/* --- DOM --- */
/* <code> n'est pas exclu : seuls ses textes présents au dictionnaire (la
 * formule de consommation) sont traduits, le reste (adresses, routes) n'y
 * est pas et reste tel quel. */
const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA']);
const ATTRS = ['placeholder', 'title'];
const MAX_LEN = 600;   /* les journaux (debug, logs) ne sont jamais des clés */

function doText(node) {
    const p = node.parentNode;
    if (!p || SKIP.has(p.nodeName)) return;
    const cur = node.nodeValue;
    if (node.__set !== undefined && cur === node.__set) return;  /* notre propre écriture */
    if (cur.length > MAX_LEN || !/\p{L}/u.test(cur)) { node.__fr = undefined; return; }
    /* Trames du bus (une ligne par trame, chaque seconde) : seul le message
     * d'attente entre parenthèses est un texte de la page. */
    if (p.closest && p.closest('.debug-log') && !cur.trim().startsWith('(')) { node.__fr = undefined; return; }
    node.__fr = cur;   /* texte posé par la page : c'est l'original */
    apply(node);
}

function apply(node) {
    const fr = node.__fr;
    if (fr === undefined) return;
    const tr = lookup(fr);
    const lead = fr.match(/^\s*/)[0], trail = fr.match(/\s*$/)[0];
    const out = tr != null ? lead + tr + trail : fr;
    node.__set = out;
    if (node.nodeValue !== out) node.nodeValue = out;
}

function doAttrs(el) {
    if (!el.getAttribute) return;
    for (const a of ATTRS) {
        const v = el.getAttribute(a);
        if (v == null) continue;
        el.__set = el.__set || {};
        el.__fr = el.__fr || {};
        if (el.__set[a] === v) continue;
        el.__fr[a] = v;
        applyAttr(el, a);
    }
}

function applyAttr(el, a) {
    const fr = el.__fr && el.__fr[a];
    if (fr === undefined) return;
    const out = lookup(fr) ?? fr;
    el.__set[a] = out;
    if (el.getAttribute(a) !== out) el.setAttribute(a, out);
}

function walk(root) {
    if (root.nodeType === Node.TEXT_NODE) { doText(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE || SKIP.has(root.nodeName)) return;
    doAttrs(root);
    const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = it.nextNode())) {
        if (n.nodeType === Node.TEXT_NODE) doText(n);
        else doAttrs(n);
    }
}

/* Changement de langue : re-traduit depuis les originaux gardés. */
function retranslate() {
    const it = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = it.nextNode())) {
        if (n.nodeType === Node.TEXT_NODE) apply(n);
        else if (n.__fr) for (const a of ATTRS) applyAttr(n, a);
    }
}

function setLang(l) {
    if (!LANGS.includes(l)) l = 'fr';
    lang = l;
    localStorage.setItem('lang', l);
    document.documentElement.lang = l;
    retranslate();
    const sel = document.getElementById('lang-select');
    if (sel && sel.value !== l) sel.value = l;
    document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
}

function initialLang() {
    const saved = localStorage.getItem('lang');
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.language || 'fr').slice(0, 2).toLowerCase();
    return LANGS.includes(nav) ? nav : 'en';
}

lang = initialLang();

document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.lang = lang;
    walk(document.body);
    new MutationObserver(muts => {
        for (const m of muts) {
            if (m.type === 'childList') m.addedNodes.forEach(walk);
            else if (m.type === 'characterData') doText(m.target);
            else if (m.type === 'attributes') doAttrs(m.target);
        }
    }).observe(document.body, { subtree: true, childList: true, characterData: true,
                                attributes: true, attributeFilter: ATTRS });
    const sel = document.getElementById('lang-select');
    if (sel) {
        sel.value = lang;
        sel.addEventListener('change', () => setLang(sel.value));
    }
});

window.I18N = { t, setLang, lookup, get lang() { return lang; }, get locale() { return LOCALES[lang]; } };
window.t = t;
})();
