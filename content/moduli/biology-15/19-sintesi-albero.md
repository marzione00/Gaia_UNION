---
id: m19
titolo: Sintesi del capitolo
sottotitolo: Dalle punte alla radice, e i numeri che il capitolo introduce
tipo: sintesi
livello: base
minuti: 40
luogo: minore:affioramento
concetti: albero filogenetico; nodo; radice; punta; gruppo fratello; saturazione; modello di Jukes e Cantor; distanza evolutiva; RNA ribosomiale; dominio; archei; batteri; eucarioti; radicamento con geni duplicati; trasferimento genico orizzontale; LUCA; orologio molecolare; sostegno dei rami
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.1-22.5; Libro della galassia, capitolo «L'albero universale e LUCA», sezione Sintesi
c-gr: g/9.81
c-co2p: 100*co2
c-fluxp: 100*flux
---

L'affioramento sul crinale a est espone il substrato su cui le terrazze si sono formate, e la sintesi del capitolo viene letta lì, perché da quel punto si vede l'intero fronte.

## Che cosa un albero rappresenta {#rappresenta}

| Elemento | Significato | Errore corrispondente |
|---|---|---|
| punta | organismo studiato, attuale | scambiarla per un antenato |
| nodo | popolazione ancestrale | scambiarlo per un individuo |
| radice | antenato comune di tutto l'albero | darla per nota senza radicamento |
| ramo | discendenza fra due nodi | leggerne la lunghezza come tempo |
| ordine delle punte | arbitrario | leggervi la parentela |

L'ultima riga raccoglie l'errore più frequente, e il controllo che lo smaschera è la rotazione di un ramo attorno al proprio nodo, che lascia l'albero invariato.

## Come si costruisce {#costruisce}

| Passo | Strumento |
|---|---|
| verificare l'ortologia | confronto con le famiglie geniche note |
| allineare | corrispondenza delle posizioni omologhe |
| correggere le distanze | modello di sostituzione |
| ricostruire | distanza, parsimonia o verosimiglianza |
| misurare il sostegno | bootstrap o probabilità posteriore |

Il terzo passo è quello che il capitolo tratta per esteso, perché la differenza osservata fra due sequenze sottostima sempre il numero di sostituzioni avvenute.

| Relazione fondamentale | Formula |
|---|---|
| differenza attesa in funzione della distanza | $p=\frac34\left(1-\mathrm e^{-4d/3}\right)$ |
| distanza in funzione della differenza | $d=-\frac34\ln\left(1-\frac{4p}{3}\right)$ |
| valore di saturazione | $p=3/4$ |

La terza riga fissa il limite oltre il quale le due formule perdono significato, perché due sequenze senza parentela differiscono in tre quarti delle posizioni.

## Come si radica {#radica}

| Metodo | Applicabile all'albero universale |
|---|---|
| gruppo esterno | no, nessun organismo è esterno a tutti i viventi |
| orologio molecolare | no, i tassi variano fra i rami |
| geni duplicati prima della radice | sì |

La terza riga è il metodo che ha collocato la radice sul ramo dei batteri, usando coppie come i fattori di allungamento Tu e G e le subunità dell'ATP sintasi.

| Dominio | Caratteri distintivi |
|---|---|
| batteri | membrana a esteri, parete di peptidoglicano |
| archei | membrana a eteri, trascrizione simile a quella eucariotica |
| eucarioti | nucleo, organelli, genoma in parte di origine batterica |

La seconda riga spiega la questione dei due domini: gli archei somigliano ai batteri nell'aspetto e agli eucarioti nel macchinario informazionale, e la posizione degli eucarioti dipende dal nodo contestato dell'albero.

::: figura libro-radice
{"w":680,"h":310,"items":[{"t":"text","p":[30,160],"s":"gene ancestrale","c":"ax","size":11,"a":"start"},{"t":"line","p":[30,170,70,170],"c":"ax","w":2.4},{"t":"circle","p":[70,170,6],"c":"force4"},{"t":"text","p":[78,196],"s":"duplicazione","c":"force4","size":11,"a":"start"},{"t":"text","p":[78,210],"s":"prima di LUCA","c":"force4","size":11,"a":"start"},{"t":"line","p":[70,170,70,95],"c":"force2","w":2.4},{"t":"line","p":[70,95,150,95],"c":"force2","w":2.4},{"t":"line","p":[150,95,150,40],"c":"force2","w":2.4},{"t":"line","p":[150,40,520,40],"c":"force2","w":2.4},{"t":"line","p":[150,95,150,120],"c":"force2","w":2.4},{"t":"line","p":[150,120,300,120],"c":"force2","w":2.4},{"t":"line","p":[300,120,300,100],"c":"force2","w":2.4},{"t":"line","p":[300,100,520,100],"c":"force2","w":2.4},{"t":"line","p":[300,120,300,140],"c":"force2","w":2.4},{"t":"line","p":[300,140,520,140],"c":"force2","w":2.4},{"t":"text","p":[526,44],"s":"Batteri α","c":"force2","size":12,"a":"start"},{"t":"text","p":[526,104],"s":"Archei α","c":"force2","size":12,"a":"start"},{"t":"text","p":[526,144],"s":"Eucarioti α","c":"force2","size":12,"a":"start"},{"t":"circle","p":[150,95,5],"c":"force2"},{"t":"line","p":[70,170,70,245],"c":"force","w":2.4},{"t":"line","p":[70,245,150,245],"c":"force","w":2.4},{"t":"line","p":[150,245,150,190],"c":"force","w":2.4},{"t":"line","p":[150,190,520,190],"c":"force","w":2.4},{"t":"line","p":[150,245,150,270],"c":"force","w":2.4},{"t":"line","p":[150,270,300,270],"c":"force","w":2.4},{"t":"line","p":[300,270,300,250],"c":"force","w":2.4},{"t":"line","p":[300,250,520,250],"c":"force","w":2.4},{"t":"line","p":[300,270,300,290],"c":"force","w":2.4},{"t":"line","p":[300,290,520,290],"c":"force","w":2.4},{"t":"text","p":[526,194],"s":"Batteri β","c":"force","size":12,"a":"start"},{"t":"text","p":[526,254],"s":"Archei β","c":"force","size":12,"a":"start"},{"t":"text","p":[526,294],"s":"Eucarioti β","c":"force","size":12,"a":"start"},{"t":"circle","p":[150,245,5],"c":"force"},{"t":"text","p":[156,80],"s":"LUCA (copia α)","c":"force2","size":10,"a":"start"},{"t":"text","p":[156,230],"s":"LUCA (copia β)","c":"force","size":10,"a":"start"}]}
---
Come si radica l'albero universale con geni duplicati prima di LUCA. Un gene ancestrale si duplica nelle copie $\alpha$ e $\beta$; entrambe si trasmettono a tutti i domini. Nell'albero completo le copie $\beta$ fanno da gruppo esterno per le copie $\alpha$, e viceversa, e la radice si trova sul ramo che separa i Batteri dagli altri domini.
:::

## I numeri del capitolo {#numeri}

| Grandezza | Valore |
|---|---|
| valore di saturazione della differenza osservata | 0,75 |
| distanza corrispondente a una differenza di 0,40 | 0,572 |
| topologie radicate possibili con 10 punte | 3,4×10⁷ |
| anno della divisione dei procarioti in due domini | 1977 |
| organismi confrontati in quel lavoro | 13 |
| stime dell'età di LUCA | 3,5-4,5 miliardi di anni |

La seconda riga è il numero che riassume la correzione: una differenza del quaranta per cento corrisponde a quasi sessanta sostituzioni ogni cento posizioni, quindi tre sostituzioni su dieci fra quelle avvenute restano invisibili.

| Grandezza di {{pianeta}} richiamata nel capitolo | Valore |
|---|---|
| gravità alla superficie | {{g|2}} metri al secondo quadrato |
| pressione atmosferica | {{pBar|3}} bar |
| anidride carbonica | {{co2p|1}} per cento |
| flusso stellare ricevuto | {{fluxp|0}} per cento di quello terrestre |
| durata dell'anno | {{year|1}} giorni terrestri |

L'ultima riga serve alla stima del modulo dodici: un ceppo disperso dalla colonia richiederebbe circa sedici milioni di anni locali per accumulare due differenze riconoscibili nel gene ribosomiale.

## Che cosa il capitolo lascia aperto {#aperto}

| Questione | Stato |
|---|---|
| posizione degli eucarioti | contestata, due domini nell'albero di riferimento |
| membrana e replicazione di LUCA | attribuzione incerta |
| età della radice | stime discordanti |
| natura del ramo profondo locale | metagenoma da ottenere |

La quarta riga è l'unica questione dell'elenco che dipende da lavoro locale, e la relazione della quinta stagione le assegna la priorità più alta per la stagione successiva.

Pavlović chiude la lettura della sintesi con la frase che il registro dei rami riporta in apertura: un albero è un'ipotesi sulla storia, e la parte difficile del mestiere consiste nel misurare quanto sia solida.

## Le nozioni in ordine di dipendenza {#dipendenza}

La sintesi riordina le nozioni secondo ciò che ciascuna presuppone, perché l'ordine di esposizione del capitolo segue la storia della disciplina invece della dipendenza logica.

| Nozione | Presuppone |
|---|---|
| omologia | discendenza comune |
| allineamento | omologia |
| distanza osservata | allineamento |
| saturazione | distanza osservata e numero finito di basi |
| correzione delle distanze | un modello di sostituzione |
| topologia | distanze corrette, o conteggio dei cambiamenti |
| radicamento | topologia e un'informazione esterna |
| datazione | radicamento e una calibrazione |

L'ultima riga chiude la catena nel punto in cui il programma di {{colonia}} si ferma: la calibrazione manca, quindi tutto ciò che precede resta disponibile e la datazione no.

| Livello della catena | Che cosa si può affermare |
|---|---|
| fino alla topologia | quali gruppi sono fratelli |
| fino al radicamento | quale gruppo si separa per primo |
| fino alla datazione | quando le separazioni sono avvenute |

La seconda riga è il livello a cui l'albero universale si trova, e la terza quello che richiede i fossili, le firme isotopiche e un orologio calibrato, con l'incertezza che il capitolo ha quantificato.

## Le abitudini che il capitolo prescrive {#abitudini}

| Abitudine | Motivo |
|---|---|
| riportare i valori di sostegno in ogni figura | distinguere i nodi solidi da quelli irrisolti |
| collassare i nodi sotto cinquanta | evitare ramificazioni non sostenute |
| ricostruire con più metodi | individuare i nodi sensibili al metodo |
| archiviare l'allineamento insieme all'albero | consentire la verifica |
| dichiarare la sensibilità dietro ogni esito negativo | misurare quanto è stato cercato |

L'ultima riga è l'abitudine che il programma ha adottato per ultima, dopo il caso della relazione ritirata, ed è quella che riguarda più direttamente il compito assegnato alla colonia.

Le cinque righe costano a ogni relazione qualche tabella in più, e il registro dei rami ne giustifica il costo con un conto semplice: in cinque stagioni hanno prodotto il ritiro di una relazione e la correzione di quattro figure, mentre la loro assenza nelle prime due stagioni aveva lasciato passare entrambi gli errori.

## Domande {#esercizi}

::: esercizio Il valore di saturazione [base]
Quale valore raggiunge la differenza osservata fra due sequenze senza parentela?
>>> soluzione
Tre quarti delle posizioni, perché con quattro basi equiprobabili due sequenze indipendenti coincidono per caso in un quarto dei casi.
:::

::: esercizio Radicare l'albero universale [medio]
Perché il gruppo esterno non serve per l'albero universale?
>>> soluzione
Perché l'albero comprende tutti i viventi: per definizione nessun organismo è esterno al gruppo studiato, quindi la radice va individuata con i geni duplicati prima dell'ultimo antenato comune.
:::

::: esercizio Le sostituzioni invisibili [avanzato]
Perché a una differenza del quaranta per cento corrisponde una perdita di circa un terzo delle sostituzioni?
>>> soluzione
Perché la formula di Jukes e Cantor dà $d=0{,}572$ per $p=0{,}40$: su cento posizioni sono avvenute circa 57 sostituzioni e se ne osservano 40, quindi 17 restano invisibili, pari al trenta per cento del totale avvenuto. La causa sono le sostituzioni multiple nella stessa posizione, che riportano la base a quella iniziale o mascherano un cambiamento precedente.
:::
