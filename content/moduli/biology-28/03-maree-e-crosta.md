---
id: m03
titolo: Maree, crosta e flusso di calore
sottotitolo: Da dove viene il calore che mantiene liquido un oceano sotto il ghiaccio
tipo: capitolo
livello: approfondisci
minuti: 90
luogo: base
concetti: riscaldamento mareale; risonanza orbitale; eccentricità orbitale; conduzione del calore; convezione nel ghiaccio; flusso di calore; crosta di ghiaccio
fonti: registro del ghiaccio di {{colonia}}, appunti di modellistica; P. M. Schenk, Thickness constraints on the icy shells of the galilean satellites, Nature, 2002; Libro della galassia, capitolo «Europa e gli oceani sotto il ghiaccio», sezioni Le maree di Giove e La crosta di ghiaccio
c-albp: 100*albedo
c-gr: g/9.81
---

La seconda sala della base ospita i termometri da foro e i modelli di conduzione, e vi si deriva il bilancio termico di una crosta di ghiaccio.

## Perché la marea scalda {#perche}

| Elemento | Contenuto |
|---|---|
| massa di Giove rispetto a Europa | più di trentamila volte |
| effetto | deformazione del satellite nella direzione del pianeta |
| rotazione di Europa | sincrona, sempre la stessa faccia verso Giove |
| conseguenza di un'orbita circolare | deformazione fissa, nessuna dissipazione |
| eccentricità effettiva | circa 0,009 |

L'ultima riga è ciò che rende possibile il riscaldamento, perché una deformazione che cambia nel tempo dissipa energia mentre una fissa no.

| Grandezza | Valore per Europa |
|---|---|
| variazione della distanza da Giove in un'orbita | circa 12 000 chilometri |
| periodo orbitale | 3,551 giorni |
| effetto sul rigonfiamento di marea | cambia altezza e oscilla avanti e indietro |
| conseguenza | flessione ripetuta di ghiaccio e roccia, con dissipazione |

L'ultima riga è il meccanismo, e il capitolo sull'analogia lo paragona a una pallina di gomma schiacciata molte volte.

## La risonanza {#risonanza}

| Satellite | Periodo | Rapporto |
|---|---|---|
| Io | 1,769 giorni | 1 |
| Europa | 3,551 | 2 |
| Ganimede | 7,155 | 4 |

I tre periodi stanno quasi esattamente nel rapporto uno a due a quattro, e questo fa sì che i satelliti si incontrino sempre negli stessi punti delle orbite.

| Effetto della risonanza | Contenuto |
|---|---|
| spinte gravitazionali ripetute | agiscono sempre nella stessa fase |
| eccentricità mantenute | invece di decadere a zero |
| origine dell'energia | rotazione di Giove, attraverso le maree sul pianeta |
| analogia | spinte date al momento giusto a un'altalena |

La seconda riga è il punto centrale, perché un'orbita ellittica isolata diventerebbe circolare in tempi geologici brevi proprio per effetto della dissipazione mareale.

## La potenza dissipata {#potenza}

Per un satellite in rotazione sincrona su un'orbita poco eccentrica la potenza dissipata vale

$$\dot E=\frac{21}{2}\,\frac{k_2}{Q}\,\frac{G M^2R^5\,n\,e^2}{a^6}$$

dove $M$ è la massa del pianeta, $R$ il raggio del satellite, $a$ il raggio dell'orbita, $n=2\pi/P$ il moto medio ed $e$ l'eccentricità.

| Dipendenza | Esponente |
|---|---|
| massa del pianeta | seconda potenza |
| raggio del satellite | quinta potenza |
| distanza orbitale | sesta potenza, al denominatore |
| eccentricità | seconda potenza |

La terza riga spiega perché le maree contino tanto vicino ai pianeti giganti, e il registro del ghiaccio annota che il fattore più incerto è il rapporto $k_2/Q$, che dipende dalla struttura interna.

| Grandezza | Intervallo plausibile per Europa |
|---|---|
| rapporto $k_2/Q$ | da 0,001 a 0,01 |
| potenza totale dissipata | da $5\times10^{11}$ a $5\times10^{12}$ watt |
| flusso medio corrispondente | da 15 a 150 milliwatt al metro quadrato |
| contributo del decadimento radioattivo | minore, dal mantello roccioso |

La terza riga è la grandezza che entra nel bilancio della crosta, e la quarta è un contributo aggiuntivo che non dipende dalle maree.

| Confronto | Flusso di calore |
|---|---|
| Io | circa 2,5 watt al metro quadrato |
| Europa | da 0,015 a 0,15 |
| Terra, media | circa 0,086 |
| {{pianeta}}, misurato sotto le calotte | 0,061 |

La prima riga è quasi trenta volte la media terrestre, e il registro del ghiaccio la cita come l'esempio estremo del riscaldamento mareale.

## Lo spessore della crosta {#spessore}

| Stima | Anno | Valore |
|---|---|---|
| modelli dei terreni caotici | anni Novanta | pochi chilometri |
| forma dei crateri, Schenk | 2002 | almeno 19 chilometri |
| radiometro a microonde di Juno, Levin e collaboratori | dicembre 2025 | strato conduttivo di circa 29 chilometri |

La terza riga è la misura più recente e riguarda lo strato freddo e rigido che trasporta il calore per conduzione; sotto potrebbe esserci ghiaccio più caldo che si muove per convezione.

| Elemento della misura di Schenk | Contenuto |
|---|---|
| crateri di qualche decina di chilometri | profilo di cratere scavato nel ghiaccio solido |
| impatti maggiori, come Tyre e Callanish | anelli concentrici di fratture |
| interpretazione | hanno quasi raggiunto uno strato mobile |
| conclusione | crosta di almeno 19 chilometri |

La seconda riga è il dato che fissa il limite inferiore, perché un impatto che raggiunge uno strato mobile produce una struttura diversa da un cratere.

## Il bilancio della conduzione {#conduzione}

In uno strato di spessore $d$, con temperatura $T_s$ in superficie e $T_b$ alla base, il flusso di calore per conduzione vale

$$q=k\,\frac{T_b-T_s}{d}$$

con $k$ conducibilità termica del ghiaccio, circa 3 watt per metro e per kelvin.

| Grandezza | Valore per Europa |
|---|---|
| temperatura superficiale | 100 kelvin |
| temperatura alla base | 270 kelvin, vicino al punto di fusione dell'acqua salata |
| spessore dello strato conduttivo | 29 chilometri |
| flusso risultante | circa 18 milliwatt al metro quadrato |
| potenza su tutta la superficie | circa $5\times10^{11}$ watt |

L'ultima riga concorda con l'estremo inferiore della stima del riscaldamento mareale, e questa coerenza è ciò che rende credibile il quadro complessivo.

| Relazione | Conseguenza |
|---|---|
| più calore arriva dal basso | più sottile è il ghiaccio all'equilibrio |
| spessore e flusso sono inversamente proporzionali | a parità di temperature |
| lo spessore non è una proprietà fissa | dipende dal bilancio |

L'ultima riga è la nota con cui Bergflaug ha aperto il registro del ghiaccio, e il capitolo sulla stima la applica ai laghi locali.

## La convezione nel ghiaccio {#convezione}

| Regime | Contenuto | Dove si verifica |
|---|---|---|
| conduzione | il calore passa senza che il ghiaccio si muova | strato freddo e rigido in alto |
| convezione | il ghiaccio caldo risale lentamente | strato profondo e più caldo |
| fusione | il ghiaccio diventa acqua | alla base, dove la temperatura raggiunge il punto di fusione |

La seconda riga è il regime che complica le stime di spessore, perché un ghiaccio in convezione trasporta più calore di uno in conduzione a parità di spessore.

| Grandezza | Strato conduttivo | Strato convettivo |
|---|---|---|
| temperatura | da 100 a circa 250 kelvin | da circa 250 a 270 |
| comportamento meccanico | rigido, si frattura | duttile, scorre |
| trasporto del calore | per conduzione | per movimento della materia |
| spessore su Europa | circa 29 chilometri | ignoto |

L'ultima riga è la lacuna che rende incerta la stima dello spessore totale, e il registro del ghiaccio annota che la crosta potrebbe essere molto più spessa dei ventinove chilometri misurati.

## Il bilancio applicato ai laghi locali {#laghi}

| Grandezza | Valore su {{pianeta}} |
|---|---|
| temperatura superficiale media | {{Tc|2}} gradi |
| temperatura alla base del ghiaccio | circa meno 2 gradi, con l'acqua salata |
| flusso di calore dall'interno | 0,061 watt al metro quadrato |
| spessore di equilibrio calcolato | 1 880 metri |
| spessore massimo misurato | 6 105 metri |

Le ultime due righe differiscono di oltre tre volte, e la spiegazione è che le calotte più spesse restano fuori equilibrio termico, essendosi accumulate dall'alto più rapidamente di quanto la base possa fondere.

| Caso | Spessore misurato | Spessore di equilibrio | Stato |
|---|---|---|---|
| calotta occidentale | 6 105 metri | 1 880 | fuori equilibrio, in fusione alla base |
| calotta settentrionale | 5 400 | 1 880 | la stessa |
| margini sottili | 1 900 | 1 880 | all'equilibrio |

L'ultima riga è il caso in cui misura e calcolo coincidono, e il registro del ghiaccio la usa per convalidare il modello di conduzione.

## Che cosa decide lo spessore all'equilibrio {#decide}

| Grandezza | Effetto di un aumento |
|---|---|
| flusso di calore dal basso | riduce lo spessore |
| differenza di temperatura fra base e superficie | aumenta lo spessore |
| conducibilità termica del ghiaccio | aumenta lo spessore |
| accumulo nevoso in superficie | aumenta lo spessore, fuori equilibrio |

L'ultima riga è l'unico termine che non compare nel bilancio di conduzione, e sul {{pianeta}} è quello che spiega le calotte più spesse.

| Grandezza | Europa | {{pianeta}} |
|---|---|---|
| differenza di temperatura | 170 kelvin | 38 |
| flusso di calore | da 15 a 150 milliwatt al metro quadrato | 61 |
| spessore di equilibrio | da 3,4 a 34 chilometri | 1,9 |
| spessore osservato | almeno 19 chilometri, forse più | fino a 6,1 |

La terza riga mostra che su Europa l'intervallo è ampio proprio perché il flusso mareale è incerto di un fattore dieci, e il registro del ghiaccio annota che ridurre quell'incertezza è l'obiettivo delle prossime missioni.

| Scenario per Europa | Flusso | Spessore di equilibrio |
|---|---|---|
| riscaldamento mareale minimo | 15 milliwatt al metro quadrato | 34 chilometri |
| valore intermedio | 50 | 10,2 |
| riscaldamento massimo | 150 | 3,4 |

La seconda riga è quella più vicina alle osservazioni di Juno sullo strato conduttivo, e il registro annota che la coerenza vale come ordine di grandezza invece che come accordo numerico.

## Il tempo di circolarizzazione {#circolarizzazione}

| Grandezza | Contenuto |
|---|---|
| energia dissipata | viene dall'orbita |
| effetto sull'orbita | riduce l'eccentricità |
| tempo caratteristico senza risonanza | milioni di anni, per Europa |
| confronto con l'età del sistema | quattro miliardi e mezzo di anni |

Il rapporto fra le ultime due righe è di circa mille, e questo mostra che senza una sorgente di eccentricità l'orbita sarebbe circolare da molto tempo.

| Satellite | Eccentricità attuale | Eccentricità attesa senza risonanza |
|---|---|---|
| Io | 0,0041 | prossima a zero |
| Europa | 0,009 | prossima a zero |
| Ganimede | 0,0013 | prossima a zero |

Le tre righe mostrano che tutte e tre le eccentricità sono mantenute dalla stessa catena di risonanze, e il registro del ghiaccio annota che il sistema va considerato nel suo insieme invece che satellite per satellite.

## Il calore radioattivo {#radioattivo}

| Sorgente | Contributo su un corpo roccioso |
|---|---|
| uranio, torio, potassio | il contributo principale oggi |
| decadimento di isotopi a vita breve | esaurito nei primi milioni di anni |
| calore residuo di formazione | in lento rilascio |

La prima riga è ciò che alimenta i laghi subglaciali di {{pianeta}}, dove il flusso misurato vale 61 milliwatt al metro quadrato.

| Grandezza | {{pianeta}} | Terra | Europa |
|---|---|---|---|
| flusso di calore | 61 milliwatt al metro quadrato | circa 86 | da 15 a 150 |
| origine prevalente | radioattività | radioattività e calore residuo | maree |
| andamento nel tempo | in lenta diminuzione | in lenta diminuzione | dipende dalla risonanza |

L'ultima riga è la differenza che conta per la durata di un ambiente abitabile, e il capitolo sulla sintesi la riprende.

## Domande {#esercizi}

::: esercizio Il flusso per conduzione [base]
Calcola il flusso di calore attraverso uno strato di ghiaccio spesso 29 chilometri con temperature di 100 e 270 kelvin.
>>> soluzione
$q=3\cdot(270-100)/29000=0{,}0176$ watt al metro quadrato, cioè circa 18 milliwatt.
:::

::: esercizio La dipendenza dalla distanza [medio]
Di quanto cambierebbe la potenza mareale di Europa se la sua distanza da Giove raddoppiasse?
>>> soluzione
La potenza va come la sesta potenza inversa della distanza, quindi si ridurrebbe di $2^6=64$ volte; il moto medio diminuirebbe anch'esso, riducendo ulteriormente la potenza di un fattore $2^{3/2}=2{,}83$, per un totale di circa 181 volte.
:::

::: esercizio Perché serve la risonanza [avanzato]
Perché senza la risonanza orbitale l'oceano di Europa sarebbe probabilmente gelato?
>>> soluzione
Perché la dissipazione mareale consuma l'eccentricità dell'orbita: l'energia dissipata nel satellite viene dall'orbita, che tende quindi a circolarizzarsi in tempi geologicamente brevi. Con eccentricità nulla la deformazione di marea resterebbe fissa, perché la rotazione è sincrona, e una deformazione fissa non dissipa energia. Il riscaldamento cesserebbe e la crosta crescerebbe fino a congelare l'intero strato d'acqua. La risonanza uno a due a quattro con Io e Ganimede mantiene l'eccentricità a 0,009 perché i tre satelliti si incontrano sempre nelle stesse posizioni e le piccole spinte gravitazionali agiscono sempre nella stessa fase: l'energia viene in ultima analisi dalla rotazione di Giove.
:::

## Fonti {#fonti}

Registro del ghiaccio di {{colonia}}, appunti di modellistica della quinta stagione. P. M. Schenk, Thickness constraints on the icy shells of the galilean satellites from a comparison of crater shapes, Nature, 2002. Libro della galassia, capitolo «Europa e gli oceani sotto il ghiaccio», sezioni Le maree di Giove e La crosta di ghiaccio.
