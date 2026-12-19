---
id: m03
titolo: I limiti della zona abitabile
sottotitolo: Serra umida, serra massima e la posizione di {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: zona abitabile; limite interno; limite esterno; serra umida; serra massima; flusso efficace; tipo spettrale; tempo di permanenza in sequenza principale; acqua liquida
fonti: J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; R. K. Kopparapu et al., Habitable zones around main-sequence stars, The Astrophysical Journal, 2013; Libro della galassia, capitolo «La zona abitabile», sezione I limiti della zona abitabile
c-gr: g/9.81
c-fluxp: 100*flux
---

La seconda base radiometrica, sul versante meridionale, ospita il banco di calcolo dove il programma colloca i limiti della zona abitabile di {{stella}} e delle stelle vicine.

## I quattro limiti {#quattro}

| Limite | Meccanismo | Flusso efficace |
|---|---|---|
| Venere recente | nessun segno di acqua da circa un miliardo di anni | 1,776 |
| serra umida | il vapore raggiunge la stratosfera e l'acqua si perde | 1,107 |
| serra massima | l'anidride carbonica condensa e smette di scaldare | 0,356 |
| Marte primordiale | tracce di acqua liquida nel passato marziano | 0,320 |

Le righe prima e quarta sono limiti empirici, ricavati dalla storia di due pianeti del sistema solare, mentre la seconda e la terza discendono da modelli climatici: il quaderno della zona chiama le prime due il confine ottimistico e le altre due il confine conservativo.

| Confine | Flusso efficace interno | Esterno |
|---|---|---|
| conservativo | 1,107 | 0,356 |
| ottimistico | 1,776 | 0,320 |

La seconda riga è più larga della prima in entrambe le direzioni, e il programma riporta sempre entrambe le coppie perché la differenza misura l'incertezza del concetto invece di un dettaglio.

## La zona di {{stella}} {#zona}

| Limite | Flusso efficace | Distanza |
|---|---|---|
| Venere recente | 1,776 | 2,632 unità astronomiche |
| serra umida | 1,107 | 3,334 |
| serra massima | 0,356 | 5,879 |
| Marte primordiale | 0,320 | 6,200 |

Le distanze discendono dalla relazione $d=\sqrt{L/S_{eff}}$, con la luminosità di {{Lstar|2}} luminosità solari, e il quaderno della zona le riporta con tre cifre perché la luminosità è nota con quella precisione.

| Grandezza | Valore |
|---|---|
| orbita di {{pianeta}} | {{a|3}} unità astronomiche |
| limite interno ottimistico | 2,632 |
| rapporto | 0,889 |
| posizione | dentro il bordo interno |

La quarta riga è il risultato centrale del capitolo: il pianeta sta più vicino alla stella del limite più permissivo, quindi nessuna atmosfera gli consentirebbe oceani stabili alla superficie.

## La larghezza della zona {#larghezza}

| Confine | Estremo interno | Estremo esterno | Larghezza |
|---|---|---|---|
| conservativo | 3,334 unità astronomiche | 5,879 | 2,545 |
| ottimistico | 2,632 | 6,200 | 3,568 |

Le due righe mostrano una fascia larga in distanza, perché la luminosità elevata di {{stella}} la dilata di un fattore pari alla radice della luminosità, cioè 3,51 rispetto a quella solare.

| Stella | Luminosità | Zona conservativa |
|---|---|---|
| {{stella}}, classe A | {{Lstar|2}} | da 3,334 a 5,879 unità astronomiche |
| una stella come il Sole | 1,00 | da 0,950 a 1,676 |
| una nana arancione | 0,20 | da 0,425 a 0,750 |
| una nana rossa | 0,01 | da 0,095 a 0,168 |

Le quattro righe coprono due ordini di grandezza in luminosità e uno e mezzo in distanza, e il quaderno della zona annota che la fascia si sposta come la radice della luminosità invece che linearmente.

## Il tempo disponibile {#tempo}

| Grandezza | {{stella}} | Il Sole |
|---|---|---|
| massa | 1,88 masse solari | 1,00 |
| luminosità | {{Lstar|2}} | 1,00 |
| permanenza in sequenza principale | circa 1,53 miliardi di anni | circa 10 |
| rapporto | 0,153 | 1 |

La terza riga discende dal rapporto fra massa e luminosità, perché una stella consuma il proprio combustibile tanto più in fretta quanto più brilla, e il quaderno della zona la considera il dato astrobiologico più importante di questo sistema.

| Confronto con la storia terrestre | Tempo |
|---|---|
| prime tracce di vita sulla Terra | circa 3,5 miliardi di anni fa |
| comparsa dell'ossigeno atmosferico | circa 2,4 |
| cellule complesse | circa 1,8 |
| permanenza totale di {{stella}} in sequenza principale | 1,53 |

L'ultima riga è inferiore a tutte le precedenti, e la conseguenza è che attorno a una stella di classe A una biosfera come quella terrestre non avrebbe il tempo di svilupparsi, anche con un pianeta nella posizione giusta.

## I limiti del concetto {#limiti}

| Limite del concetto | Contenuto |
|---|---|
| vale per un pianeta roccioso con atmosfera di anidride carbonica, acqua e azoto | altre composizioni danno altri limiti |
| riguarda l'acqua liquida alla superficie | gli oceani sotto il ghiaccio ne restano fuori |
| indica la possibilità | nessuna conclusione sulla presenza di acqua |
| dipende da modelli climatici | i limiti cambiano con i modelli |

La seconda riga esclude dalla zona abitabile i corpi su cui il programma considera più probabile trovare acqua liquida nel sistema solare, e il capitolo lo segnala come il fraintendimento più frequente.

| Corpo | Dentro la zona abitabile | Acqua liquida |
|---|---|---|
| Venere | al bordo interno | nessuna in superficie |
| Terra | sì | sì |
| Marte | al bordo esterno | nessuna stabile in superficie |
| Europa | no, molto fuori | oceano sotto il ghiaccio |
| Encelado | no, molto fuori | oceano sotto il ghiaccio |
| {{pianeta}} | no, dentro il bordo interno | soltanto nei contenitori della colonia |

Le ultime tre righe mostrano che la corrispondenza fra zona abitabile e acqua liquida si rompe in entrambe le direzioni, e Thalberg annota nel quaderno della zona che questo rende il concetto uno strumento di selezione invece di un criterio di presenza.

## Il flusso efficace {#efficace}

| Grandezza | Definizione |
|---|---|
| flusso efficace | flusso in unità terrestri al limite considerato |
| perché serve | consente di trasferire i limiti da una stella all'altra |
| dipendenza dal tipo spettrale | debole, attraverso lo spettro assorbito |
| uso | $d=\sqrt{L/S_{eff}}$ |

La terza riga è una correzione che i modelli più recenti includono, perché una stella fredda emette nell'infrarosso vicino, dove il ghiaccio e il vapore assorbono più che nel visibile.

| Tipo spettrale | Correzione del limite interno | Direzione |
|---|---|---|
| stella bianca di classe A | il limite si allontana leggermente | albedo del ghiaccio più alto nel visibile |
| stella come il Sole | riferimento | non applicabile |
| nana rossa | il limite si avvicina leggermente | assorbimento nell'infrarosso vicino |

Il quaderno della zona applica le correzioni senza discuterle in dettaglio, e annota che per {{stella}} valgono meno del tre per cento sulla distanza, quindi non cambiano la conclusione su {{pianeta}}.

## Che cosa cambierebbe la risposta {#cambierebbe}

| Condizione | Effetto sulla posizione del pianeta |
|---|---|
| albedo portato da 0,24 a 0,70, con nubi dense | temperatura di equilibrio a meno 21 gradi |
| orbita più esterna di un fattore 1,13 | il pianeta entrerebbe nel confine ottimistico |
| luminosità minore del venti per cento | lo stesso effetto |
| pressione atmosferica maggiore | peggiorerebbe la condizione, aumentando la serra |

La prima riga descrive l'unico intervento concepibile su un pianeta già collocato, e il quaderno della zona annota che un albedo di 0,70 richiede una copertura nuvolosa permanente, quindi un'atmosfera che {{pianeta}} non ha.

| Albedo | Temperatura di equilibrio | In gradi |
|---|---|---|
| 0,24 | 318,2 kelvin | 45,0 |
| 0,40 | 299,9 | 26,7 |
| 0,55 | 279,1 | 5,9 |
| 0,70 | 252,2 | meno 21,0 |

Le quattro righe mostrano che l'albedo può da solo portare il pianeta dall'una all'altra parte dell'intervallo dell'acqua liquida, e questo è il motivo per cui i modelli di zona abitabile lo trattano come la grandezza più incerta.

## La zona che si sposta {#sposta}

| Grandezza | Contenuto |
|---|---|
| luminosità di una stella in sequenza principale | cresce lentamente con il tempo |
| conseguenza sulla zona abitabile | si sposta verso l'esterno |
| zona continuamente abitabile | la parte che resta dentro per tutta la durata |
| larghezza relativa | sempre minore della zona istantanea |

La terza riga è il concetto che interessa all'astrobiologia, perché un pianeta deve restare dentro la zona abbastanza a lungo perché una biosfera si sviluppi.

| Fase di {{stella}} | Luminosità | Limite interno conservativo |
|---|---|---|
| inizio della sequenza principale | 10,1 luminosità solari | 3,02 unità astronomiche |
| oggi | {{Lstar|2}} | 3,33 |
| fine della sequenza principale | circa 18,5 | 4,09 |

L'ultima riga mostra uno spostamento di oltre un'unità astronomica, e la zona continuamente abitabile di {{stella}} si riduce di conseguenza alla fascia compresa fra 4,09 e il limite esterno iniziale.

| Grandezza | Valore |
|---|---|
| zona conservativa istantanea, oggi | da 3,33 a 5,88 unità astronomiche |
| zona continuamente abitabile per l'intera sequenza principale | da 4,09 a 5,33 |
| riduzione della larghezza | dal 2,55 all'1,24, cioè del 51 per cento |

L'ultima riga misura il costo dello spostamento, e il quaderno della zona annota che su una stella di classe A la riduzione si somma alla brevità della sequenza principale.

## Il confronto fra i tipi stellari {#tipi}

| Tipo | Massa | Luminosità | Permanenza | Zona conservativa |
|---|---|---|---|---|
| A5, come {{stella}} | 1,88 masse solari | {{Lstar|2}} | 1,53 miliardi di anni | da 3,33 a 5,88 unità astronomiche |
| G2, come il Sole | 1,00 | 1,00 | 10 | da 0,95 a 1,68 |
| K5 | 0,67 | 0,15 | 45 | da 0,37 a 0,65 |
| M3 | 0,35 | 0,013 | oltre 200 | da 0,11 a 0,19 |

Le quattro righe mostrano un compromesso: le stelle luminose offrono zone larghe e tempo breve, quelle fioche offrono tempo lunghissimo e zone strettissime, molto vicine alla stella.

| Conseguenza per le nane rosse | Contenuto |
|---|---|
| zona vicina alla stella | rotazione sincrona probabile |
| brillamenti frequenti | atmosfere a rischio |
| tempo disponibile | enorme |

L'ultima riga è il motivo per cui le nane rosse restano il bersaglio principale della ricerca di pianeti abitabili, e il capitolo successivo del libro vi è dedicato.

## Che cosa resta valido altrove {#altrove}

| Elemento | Dipende dalla stella |
|---|---|
| legge dell'inverso del quadrato | no |
| formula della temperatura di equilibrio | no |
| meccanismo della serra umida | no |
| meccanismo della serra massima | no |
| valore dei flussi efficaci | debolmente, attraverso lo spettro |
| posizione in unità astronomiche | sì, come radice della luminosità |

Le prime quattro righe sono il nucleo trasferibile del capitolo, e il quaderno della zona le riporta come le proprietà che valgono attorno a qualunque stella.

| Grandezza | Espressione |
|---|---|
| flusso | $S/S_\oplus=L/d^2$ |
| temperatura di equilibrio | $T_{eq}=[(1-A)S/(4\sigma)]^{1/4}$ |
| distanza di un limite | $d=\sqrt{L/S_{eff}}$ |
| temperatura superficiale a uno strato | $T_s=T_{eq}[2/(2-\varepsilon)]^{1/4}$ |

Le quattro righe insieme bastano a collocare la zona abitabile di una stella qualunque e a stimare la temperatura di un pianeta che vi orbiti, e il programma le usa per ogni voce nuova dell'archivio del settore.

## Le stelle vicine {#vicine}

| Stella del settore | Luminosità | Zona conservativa | Pianeti noti |
|---|---|---|---|
| prima vicina, classe G8 | 0,61 | da 0,74 a 1,31 unità astronomiche | 4 |
| seconda, classe K2 | 0,29 | da 0,51 a 0,90 | 6 |
| terza, classe M1 | 0,035 | da 0,18 a 0,31 | 3 |
| quarta, classe F5 | 3,63 | da 1,81 a 3,19 | 5 |

Le quattro righe compongono la parte del catalogo che il programma aggiorna con le proprie misure, e il quaderno della zona annota che due dei diciotto pianeti schedati cadono dentro la rispettiva zona conservativa.

| Esito del censimento | Numero |
|---|---|
| pianeti schedati nelle stelle vicine | 18 |
| dentro la zona conservativa | 2 |
| dentro quella ottimistica | 5 |
| dentro il bordo interno, come {{pianeta}} | 7 |
| oltre il bordo esterno | 6 |

Le ultime due righe comprendono insieme i due terzi del campione, e il programma le riporta come promemoria che la posizione favorevole resta l'eccezione.

## Domande {#esercizi}

::: esercizio La posizione del pianeta [base]
Dove si colloca {{pianeta}} rispetto alla zona abitabile di {{stella}}?
>>> soluzione
Dentro il bordo interno: l'orbita sta a {{a|3}} unità astronomiche contro le 2,632 del limite di Venere recente, cioè allo 0,889 di quella distanza.
:::

::: esercizio La radice della luminosità [medio]
Perché la zona abitabile si sposta come la radice della luminosità?
>>> soluzione
Perché il flusso cade con il quadrato della distanza: imponendo $L/d^2=S_{eff}$ si ricava $d=\sqrt{L/S_{eff}}$. Una stella dodici volte più luminosa del Sole ha quindi la zona a 3,51 volte la distanza invece che a dodici.
:::

::: esercizio Il tempo e la posizione [avanzato]
Perché una stella di classe A rende improbabile una biosfera anche con un pianeta nella posizione giusta?
>>> soluzione
Perché il tempo disponibile è più corto della storia che conosciamo. La permanenza in sequenza principale scala come il rapporto fra massa e luminosità, e per 1,88 masse solari con {{Lstar|2}} luminosità dà circa 1,53 miliardi di anni. Sulla Terra le prime tracce di vita risalgono a circa 3,5 miliardi di anni fa e le cellule complesse a 1,8, quindi l'intera esistenza di {{stella}} come stella di sequenza principale è più breve dell'intervallo che sulla Terra ha preceduto le cellule complesse. La zona abitabile inoltre si sposta verso l'esterno mentre la stella brilla sempre di più, quindi un pianeta vi resta dentro per una frazione ancora minore di quel tempo.
:::
