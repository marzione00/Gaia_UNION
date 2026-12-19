---
id: m02
titolo: Molecole e bande
sottotitolo: Dove assorbono l'acqua, il metano e l'anidride carbonica
tipo: capitolo
livello: applica
minuti: 70
luogo: base
concetti: banda di assorbimento; diffusione di Rayleigh; nubi e foschie; spettro di trasmissione
fonti: registro delle occultazioni di {{colonia}}, modulo delle bande; Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Molecole e bande
c-albp: 100*albedo
---

La base strumentale accanto alla cella a lungo cammino conserva l'atlante delle bande, e vi si tiene la sessione sul riconoscimento delle molecole.

## Il visibile e il vicino ultravioletto {#visibile}

| Specie | Posizione della banda |
|---|---|
| sodio atomico | doppietto a 589 nanometri |
| potassio atomico | doppietto fra 766 e 770 nanometri |
| diffusione di Rayleigh | cresce verso il blu, con sezione d'urto proporzionale all'inverso della quarta potenza della lunghezza d'onda |

La terza riga descrive un fenomeno continuo invece di una banda, e produce nello spettro una pendenza il cui valore misura direttamente l'altezza di scala.

La pendenza di Rayleigh fornisce una misura indipendente del rapporto fra temperatura e massa molare media. Poiché la sezione d'urto cresce come l'inverso della quarta potenza della lunghezza d'onda, e poiché l'opacità dipende esponenzialmente dalla quota, il raggio apparente cresce verso il blu di circa quattro altezze di scala per ogni fattore pari alla base dei logaritmi naturali di lunghezza d'onda. Alain Lecavelier des Etangs e collaboratori ricavarono questa relazione nel 2008, e da allora la pendenza viene usata per stimare l'altezza di scala senza conoscere la composizione.

## L'infrarosso {#infrarosso}

| Molecola | Posizioni delle bande, in micrometri |
|---|---|
| vapore acqueo | 1,4; 1,9; 2,7; 6,3 |
| metano | 2,3; 3,3; 7,7 |
| anidride carbonica | 2,7; 4,3; 15 |
| monossido di carbonio | 2,3; 4,7 |
| ammoniaca | 3,0; 10,5 |
| anidride solforosa | 4,0; 7,3 |
| ozono | 9,6 |

Le bande delle molecole più semplici si sovrappongono in parte, e il riconoscimento sicuro richiede un intervallo spettrale ampio che contenga più bande della stessa specie.

Il caso del metano e dell'acqua illustra la difficoltà. Entrambe assorbono nell'intervallo attorno a 1,4 micrometri, dove la camera WFC3 del telescopio Hubble lavorava, e la distinzione richiede una seconda banda: l'acqua a 1,9 o a 2,7 micrometri, il metano a 2,3 o a 3,3. Prima dell'entrata in funzione degli strumenti a infrarossi più estesi la maggior parte degli spettri molecolari degli esopianeti riguardava quella sola banda, e alcune attribuzioni sono state riviste.

## Le bande di interesse per un pianeta abitabile {#abitabile}

| Molecola | Banda principale | Significato |
|---|---|---|
| anidride carbonica | 15 micrometri | atmosfera presente, effetto serra |
| vapore acqueo | 6,3 | acqua in fase gassosa |
| metano | 7,65 | gas riducente, possibile biofirma |
| ozono | 9,7 | traccia indiretta dell'ossigeno |
| protossido di azoto | 7,8 | possibile biofirma |

L'ultima riga va distinta dal biossido di azoto, la cui banda più intensa cade vicino a 6,2 micrometri, e il capitolo successivo del programma affronta le biofirme in dettaglio.

Un pianeta a trecento kelvin, come {{pianeta}}, emette con massimo attorno a 9,7 micrometri secondo la legge dello spostamento di Wien, quindi nell'infrarosso termico. La coincidenza fra quel massimo e la banda dell'ozono è fortunata per la ricerca, perché una banda cade dove il pianeta emette di più, e il modulo sull'emissione la sfrutta.

## L'effetto delle nubi {#nubi}

| Situazione | Aspetto dello spettro |
|---|---|
| atmosfera di idrogeno limpida | bande alte, di parecchie altezze di scala |
| nubi alte | base delle bande tagliata, soltanto i picchi visibili |
| atmosfera pesante | bande basse, al limite del rumore |

Le tre righe producono spettri distinguibili se le bande sono misurate su un intervallo ampio, e indistinguibili se la misura copre una banda sola.

Nel 2016 David Sing e collaboratori confrontarono dieci gioviani caldi osservati con Hubble e con il telescopio Spitzer e trovarono una sequenza continua, da pianeti con bande dell'acqua ben visibili a pianeti con spettri quasi piatti. La conclusione attribuiva le bande deboli alle nubi e alle foschie invece che a una scarsità di acqua, e questa lettura ha orientato i programmi successivi verso bersagli con atmosfere presumibilmente limpide.

## La spettroscopia ad alta risoluzione {#risoluzione}

Un metodo complementare usa gli spettrografi dei telescopi a terra con potere risolutivo di centomila, sufficiente a separare le singole righe di una banda molecolare. Durante l'orbita la velocità del pianeta lungo la linea di vista cambia di decine di chilometri al secondo, quindi le sue righe si spostano per effetto Doppler mentre quelle della stella e dell'atmosfera terrestre restano ferme. Confrontando lo spettro osservato con un modello che contiene migliaia di righe si estrae il segnale del pianeta dal rumore.

| Elemento del metodo | Funzione |
|---|---|
| alta risoluzione | separa le righe singole |
| spostamento Doppler del pianeta | distingue il pianeta dalla stella e dall'atmosfera terrestre |
| confronto con un modello di migliaia di righe | somma il segnale di tutte le righe |

Nel 2010 Ignas Snellen e collaboratori trovarono così il monossido di carbonio nell'atmosfera di HD 209458 b, e misurarono uno spostamento di circa due chilometri al secondo, interpretato come un vento dall'emisfero diurno a quello notturno.

## Le bande nella cella locale {#cella}

| Grandezza della cella | Valore |
|---|---|
| base | 42 metri |
| percorso ottico massimo con riflessioni multiple | 1 200 metri |
| intervallo di pressioni | da 0,1 millibar a 2 bar |
| intervallo di temperature | da 180 a 340 kelvin |

Le quattro righe coprono le condizioni degli strati alti e di quelli bassi dell'atmosfera locale, e permettono di misurare come le bande cambino forma con la pressione.

L'allargamento delle righe per collisione è il fenomeno che la cella misura meglio. A pressione bassa le righe di una banda restano strette e separate; salendo la pressione le collisioni fra molecole le allargano, finché la banda diventa un assorbimento continuo. La forma della banda in uno spettro di trasmissione dipende quindi dalla pressione alla quota sondata, e fornisce un vincolo su quella quota: Eudora Vassilakis considera questa la misura più utile che la cella fornisca ai modelli, perché nessun telescopio può variare la pressione dell'atmosfera che osserva.

## Perché servono più bande della stessa molecola {#piu-bande}

Il riconoscimento di una molecola da una banda singola poggia su un'ipotesi che va verificata: che nessun'altra specie assorba nello stesso intervallo con un profilo compatibile. L'ipotesi regge male nell'infrarosso, dove le molecole poliatomiche hanno molte bande e dove la risoluzione degli strumenti usati per gli esopianeti è modesta. Il rimedio consiste nel misurare più bande della stessa specie e nel verificare che i loro rapporti di intensità corrispondano a quelli previsti dalla fisica molecolare, che sono fissati dalle forze degli oscillatori e dipendono dalla temperatura in modo calcolabile.

Il controllo dei rapporti ha un'efficacia superiore a quella della posizione. Due molecole diverse possono condividere la posizione di una banda, e difficilmente condividono i rapporti di intensità di tre bande. Per l'anidride carbonica, per esempio, le bande a 2,7, 4,3 e 15 micrometri hanno intensità relative note, e la loro presenza congiunta nei rapporti attesi rende l'attribuzione sicura. Da qui l'importanza di uno strumento che copra l'infrarosso dal vicino al medio in un'unica osservazione.

| Livello di prova | Che cosa richiede |
|---|---|
| indizio | una banda nella posizione attesa |
| attribuzione plausibile | due bande della stessa specie |
| attribuzione solida | tre o più bande con i rapporti attesi |
| conferma | lo stesso risultato da strumenti e analisi indipendenti |

La quarta riga corrisponde alla pratica adottata dalla comunità dopo alcune attribuzioni riviste, e il modulo sui limiti riprende la questione della significatività richiesta.

La cella locale fornisce proprio i rapporti di intensità alle condizioni locali, misurati su miscele di composizione nota. Eudora Vassilakis annota che i rapporti tabulati nella letteratura si riferiscono spesso a temperature di laboratorio, mentre un'atmosfera a duecento kelvin popola i livelli rotazionali in modo diverso e modifica le intensità relative: la correzione raggiunge il venti per cento su alcune bande, e la cella la misura direttamente raffreddando la miscela.

## Le finestre e i continui {#finestre}

Fra una banda e l'altra l'atmosfera resta relativamente trasparente, e quegli intervalli prendono il nome di finestre. La loro posizione dipende dalla composizione, e la loro esistenza rende possibile la misura, perché la profondità del transito in una finestra fornisce il livello di riferimento rispetto a cui le bande si misurano. Un'atmosfera senza finestre, opaca a tutte le lunghezze d'onda disponibili, produrrebbe uno spettro piatto a un livello alto invece che basso, e il caso si presenta per atmosfere assai dense.

Il livello delle finestre non è però privo di opacità. Vi contribuiscono la diffusione di Rayleigh, le ali lontane delle bande vicine e, nelle atmosfere dense, l'assorbimento indotto per collisioni, in cui due molecole che si urtano acquistano temporaneamente un momento di dipolo e assorbono anche se prese singolarmente sarebbero trasparenti. Quest'ultimo contributo riguarda l'idrogeno, l'azoto e l'ossigeno molecolari, che privi di dipolo permanente assorbirebbero altrimenti pochissimo.

| Contributo al continuo | Dove conta |
|---|---|
| diffusione di Rayleigh | lunghezze d'onda corte |
| ali lontane delle bande | vicino alle bande intense |
| assorbimento indotto per collisioni | atmosfere dense, molecole simmetriche |
| foschie e nubi | ovunque, se presenti |

La terza riga è quella che rende osservabile l'azoto molecolare nello spettro della Terra, specie altrimenti invisibile nell'infrarosso.

Nell'atmosfera di {{pianeta}}, con {{pBar|3}} bar e una frazione elevata di anidride carbonica, l'assorbimento indotto per collisioni contribuisce in modo misurabile fra le bande principali, e la cella a lungo cammino lo misura variando la pressione a composizione costante: il contributo cresce con il quadrato della densità, quindi raddoppiando la pressione quadruplica, caratteristica che lo distingue dagli assorbimenti ordinari.

## Domande {#esercizi}

::: esercizio La pendenza verso il blu [base]
Che cosa misura la pendenza di Rayleigh in uno spettro di trasmissione?
>>> soluzione
L'altezza di scala dell'atmosfera, quindi il rapporto fra temperatura e massa molare media: il raggio apparente cresce verso il blu di circa quattro altezze di scala per ogni fattore e di lunghezza d'onda.
:::

::: esercizio Acqua e metano [medio]
Perché la banda a 1,4 micrometri da sola non distingue l'acqua dal metano?
>>> soluzione
Perché entrambe le molecole assorbono in quell'intervallo. La distinzione richiede una seconda banda, l'acqua a 1,9 o 2,7 micrometri e il metano a 2,3 o 3,3, quindi uno strumento con copertura spettrale più ampia.
:::

::: esercizio La forma delle bande [avanzato]
Perché la forma di una banda fornisce un vincolo sulla quota sondata?
>>> soluzione
Perché le collisioni fra molecole allargano le righe, e la frequenza delle collisioni cresce con la pressione. A pressioni di qualche millibar le righe di una banda restano strette e separate, e lo spettro mostra una struttura fine; a pressioni dell'ordine del bar le righe si fondono in un assorbimento continuo. Misurando la forma della banda si stima perciò la pressione alla quota in cui l'atmosfera diventa opaca a quella lunghezza d'onda, e insieme all'altezza di scala si ricava la struttura verticale. La cella a lungo cammino di {{colonia}} fornisce la calibrazione necessaria, misurando le stesse bande fra 0,1 millibar e 2 bar.
:::

## Fonti {#fonti}

Registro delle occultazioni di {{colonia}}, modulo delle bande. Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Molecole e bande.
