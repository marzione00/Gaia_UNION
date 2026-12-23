---
id: m20
titolo: Problemi
sottotitolo: Esercizi su alberi, distanze corrette, radicamento e domini
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: albero filogenetico; nodo; radice; gruppo fratello; saturazione; modello di Jukes e Cantor; distanza evolutiva; RNA ribosomiale; dominio; radicamento con geni duplicati; trasferimento genico orizzontale; LUCA; orologio molecolare; sostegno dei rami
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.1-22.5, esercizi; Z. Yang, Computational Molecular Evolution, 2006, §1.2; Libro della galassia, capitolo «L'albero universale e LUCA», sezione Esercizi
c-gr: g/9.81
c-dayh: dayH
---

Il relitto del modulo di discesa, a sud del fronte, serve da riparo alla postazione in cui il programma di {{colonia}} fa svolgere gli esercizi di fine capitolo.

## I dati di riferimento {#dati}

| Grandezza | Valore |
|---|---|
| posizioni del gene ribosomiale | 1 500 |
| errori residui del sequenziatore su 1 500 posizioni | circa 3 |
| valore di saturazione | 0,75 |
| tasso di divergenza del gene | 1 % per 50 milioni di anni terrestri |
| anno locale | {{year|1}} giorni terrestri |
| giorno locale | {{dayh|1}} ore |

La quarta riga vale entro un fattore due o tre, quindi i risultati temporali degli esercizi vanno letti come ordini di grandezza.

| Formula | Espressione |
|---|---|
| differenza attesa | $p=\frac34\left(1-\mathrm e^{-4d/3}\right)$ |
| distanza corretta | $d=-\frac34\ln\left(1-\frac{4p}{3}\right)$ |
| sviluppo per $d$ piccolo | $p\approx d-\frac23 d^2$ |

La terza riga serve soltanto per sequenze molto simili, dove peraltro la correzione è trascurabile, e compare negli esercizi come controllo dei conti.

## Le tabelle degli esercizi {#tabelle}

| Coppia di sequenze | Posizioni diverse su 1 500 |
|---|---|
| A-B | 45 |
| A-C | 210 |
| A-D | 525 |
| B-C | 225 |
| B-D | 540 |
| C-D | 510 |

La terza riga e la quinta riguardano la sequenza D, la più lontana da tutte le altre, e gli esercizi la usano come candidato gruppo esterno.

| Gruppo di campioni locali | Sequenze | Bootstrap del nodo che lo definisce |
|---|---|---|
| tappeti, gruppo uno | 412 | 99 |
| tappeti, gruppo due | 318 | 97 |
| acqua, gruppo tre | 96 | 71 |
| acqua, gruppo quattro | 44 | 48 |
| ramo profondo | 273 | 96 |

La quarta riga è il solo gruppo dell'elenco che il protocollo prescrive di collassare, e gli esercizi chiedono di ricavarne la conseguenza per le affermazioni della relazione.

## Avvertenze {#avvertenze}

| Avvertenza | Contenuto |
|---|---|
| cifre significative | due, come nel registro dei rami |
| distanze oltre 0,70 | da riportare con l'indicazione dell'incertezza |
| frazioni oltre 0,75 | la formula non si applica |
| tempi | da esprimere in anni locali e terrestri |

La seconda riga dipende dalla pendenza della formula in quella regione: una variazione dell'uno per cento nella frazione osservata produce variazioni di decine di punti percentuali nella distanza.

| Controllo finale richiesto su ogni risultato | Domanda |
|---|---|
| ordine di grandezza | il valore è plausibile |
| segno e monotonia | distanze maggiori per differenze maggiori |
| limiti | il risultato rispetta la saturazione |

La terza riga è il controllo che gli esercizi fanno fallire più spesso, perché una frazione osservata vicina a tre quarti produce distanze molto grandi che a una lettura distratta sembrano errori di calcolo.

## Problemi {#esercizi}

::: esercizio Frazione e distanza [base]
Calcola la distanza corretta per la coppia A-B.
>>> soluzione
$p=45/1500=0{,}030$ e $d=-0{,}75\ln(1-0{,}040)=0{,}031$. La correzione è trascurabile.
:::

::: esercizio La coppia intermedia [base]
Calcola la distanza corretta per la coppia A-C.
>>> soluzione
$p=210/1500=0{,}140$ e $d=-0{,}75\ln(1-0{,}1867)=0{,}155$, cioè l'11 per cento in più della frazione osservata.
:::

::: esercizio La coppia lontana [medio]
Calcola la distanza corretta per la coppia A-D e commenta.
>>> soluzione
$p=525/1500=0{,}350$ e $d=-0{,}75\ln(1-0{,}4667)=0{,}471$: le sostituzioni avvenute superano del 35 per cento quelle osservate.
:::

::: esercizio Il gruppo esterno [medio]
Quale sequenza useresti come gruppo esterno per le altre tre, e perché?
>>> soluzione
La sequenza D, perché è la più distante da tutte: 0,471 da A, e distanze simili da B e C. È il candidato gruppo esterno se si sa per altra via che si colloca fuori dal gruppo.
:::

::: esercizio Topologia dalle distanze [medio]
Ricava la topologia delle quattro sequenze con il metodo di distanza.
>>> soluzione
La coppia più vicina è A-B. B-C e A-C sono simili, quindi C si unisce al gruppo A-B. D resta esterna. La topologia è ((A,B),C),D.
:::

::: esercizio Il nodo da collassare [base]
Quale gruppo locale va collassato, e che cosa comporta?
>>> soluzione
Il gruppo quattro, con bootstrap 48: la relazione non può affermarne l'esistenza come gruppo distinto e deve riportare le 44 sequenze senza attribuirle a un raggruppamento proprio.
:::

::: esercizio Differenza minima rilevabile [medio]
Quante posizioni diverse servono per distinguere due sequenze, dati gli errori residui?
>>> soluzione
Almeno due posizioni confermate da letture ripetute, perché con circa tre errori residui su 1 500 una sola differenza rientra nel rumore dello strumento.
:::

::: esercizio Tempo per due differenze [medio]
Quanto tempo occorre perché due linee accumulino due differenze nel gene ribosomiale?
>>> soluzione
$p=2/1500=0{,}00133$ e il tasso è $2\times10^{-10}$ per posizione e per anno terrestre, quindi 6,7 milioni di anni terrestri, pari a circa 16 milioni di anni locali.
:::

::: esercizio Saturazione [base]
Perché una frazione osservata di 0,78 indica un errore?
>>> soluzione
Perché eccede il valore di saturazione di 0,75: due sequenze non possono differire in più di tre quarti delle posizioni se non per fluttuazione statistica, e un valore simile indica un errore di allineamento o di conteggio.
:::

::: esercizio Sensibilità della formula [avanzato]
Calcola la distanza per frazioni di 0,70 e 0,72 e commenta la differenza.
>>> soluzione
Per 0,70 si ottiene 2,03 e per 0,72 si ottiene 2,41: una variazione di due punti percentuali nella frazione produce un aumento del 19 per cento nella distanza, quindi in quella regione la stima è poco affidabile.
:::

::: esercizio Radicamento [avanzato]
Spiega perché i geni duplicati permettono di radicare l'albero universale.
>>> soluzione
Perché la duplicazione precede LUCA: entrambe le copie sono presenti in tutti i domini, quindi ciascuna funziona da gruppo esterno per l'altra, e la radice cade dove la copia esterna si innesta.
:::

::: esercizio Geni informazionali [medio]
Perché il programma usa il gene ribosomiale invece di un gene metabolico?
>>> soluzione
Perché subisce trasferimento orizzontale molto di rado: il suo prodotto interagisce con molte altre molecole del ribosoma, quindi una copia estranea funziona male e viene eliminata.
:::

::: esercizio Due domini [avanzato]
Quale nodo distingue l'ipotesi dei due domini da quella dei tre, e quale prova lo riguarda?
>>> soluzione
Il nodo che collega gli eucarioti: nei due domini si collocano dentro gli archei di Asgard. La prova più recente è la coltivazione di un ceppo Asgard con protrusioni che avvolgono le cellule vicine.
:::

::: esercizio Esito negativo [avanzato]
Come va formulata l'assenza di sequenze divergenti su 2 544 campioni?
>>> soluzione
Dichiarando il numero dei campioni, la sensibilità del metodo in cellule per grammo, la frazione di gruppi noti che gli inneschi rilevano e le classi di organismi fuori portata, come quelli con codice genetico diverso.
:::
