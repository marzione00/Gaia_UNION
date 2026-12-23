---
id: m01
titolo: Leggere un albero filogenetico
sottotitolo: Punte, nodi, radice, gruppi fratelli e lunghezze dei rami
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: albero filogenetico; punta; nodo; radice; gruppo fratello; lunghezza del ramo; sequenza omologa
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.1-22.2; C. Darwin, On the Origin of Species, 1859, capitolo IV; Libro della galassia, capitolo «L'albero universale e LUCA», sezione Leggere un albero
c-gr: g/9.81
---

Il laboratorio di {{colonia}} occupa la sala interrata accanto al deposito dei campioni, e il registro dei rami si apre con la figura che Clemente Vasarri disegna alla prima lezione di ogni corso interno.

## Le parti di un albero {#parti}

| Elemento | Che cosa rappresenta |
|---|---|
| punta | un organismo o un gene studiato, di solito attuale |
| nodo interno | l'antenato comune dei gruppi che da esso si separano |
| radice | l'antenato comune di tutti gli organismi dell'albero |
| ramo | la discendenza fra due nodi |
| gruppo fratello | uno dei due gruppi che si separano dallo stesso nodo |

La quinta riga definisce la relazione che l'albero afferma: due gruppi fratelli sono più strettamente imparentati fra loro che con qualunque altro gruppo dell'albero.

La lunghezza dei rami può portare informazione oppure no, e distinguere i due casi è il primo controllo da fare.

| Tipo di albero | Che cosa dicono le lunghezze |
|---|---|
| cladogramma | nulla, soltanto l'ordine delle ramificazioni |
| filogramma | il numero di cambiamenti accumulati |
| cronogramma | il tempo trascorso |

Il programma di {{colonia}} usa filogrammi per il lavoro di routine e cronogrammi soltanto quando dispone di una calibrazione indipendente.

::: figura libro-albero
{"w":680,"h":330,"items":[{"t":"text","p":[574,54],"s":"specie A","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,104],"s":"specie B","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,164],"s":"specie C","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,224],"s":"specie D","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,284],"s":"specie E","c":"ax","size":12,"a":"start"},{"t":"line","p":[420,75,420,50],"c":"force2","w":2.4},{"t":"line","p":[420,50,560,50],"c":"force2","w":2.4},{"t":"line","p":[420,75,420,100],"c":"force2","w":2.4},{"t":"line","p":[420,100,560,100],"c":"force2","w":2.4},{"t":"line","p":[320,117,320,75],"c":"force2","w":2.4},{"t":"line","p":[320,75,420,75],"c":"force2","w":2.4},{"t":"line","p":[320,117,320,160],"c":"force2","w":2.4},{"t":"line","p":[320,160,560,160],"c":"force2","w":2.4},{"t":"line","p":[380,250,380,220],"c":"force2","w":2.4},{"t":"line","p":[380,220,560,220],"c":"force2","w":2.4},{"t":"line","p":[380,250,380,280],"c":"force2","w":2.4},{"t":"line","p":[380,280,560,280],"c":"force2","w":2.4},{"t":"line","p":[140,183,140,117],"c":"force2","w":2.4},{"t":"line","p":[140,117,320,117],"c":"force2","w":2.4},{"t":"line","p":[140,183,140,250],"c":"force2","w":2.4},{"t":"line","p":[140,250,380,250],"c":"force2","w":2.4},{"t":"line","p":[100,183,140,183],"c":"force2","w":2.4},{"t":"circle","p":[420,75,5],"c":"force"},{"t":"circle","p":[320,117,5],"c":"force"},{"t":"circle","p":[380,250,5],"c":"force"},{"t":"circle","p":[140,183,6],"c":"force4"},{"t":"text","p":[130,205],"s":"radice","c":"force4","size":12,"a":"end"},{"t":"text","p":[310,142],"s":"nodo: antenato comune","c":"force","size":11,"a":"end"},{"t":"line","p":[470,45,470,105],"c":"force3","w":1.2,"dash":true},{"t":"text","p":[466,128],"s":"gruppi fratelli","c":"force3","size":11,"a":"end"},{"t":"arrow","p":[200,300,540,300],"c":"muted","w":1.2,"head":8},{"t":"text","p":[370,318],"s":"tempo, o numero di cambiamenti","c":"muted","size":11}]}
---
Le parti di un albero filogenetico radicato. Le punte sono gli organismi attuali, i nodi gli antenati comuni, la radice l'antenato di tutti; due gruppi che si separano dallo stesso nodo sono gruppi fratelli. La lunghezza dei rami può indicare il numero di cambiamenti accumulati.
:::

## Che cosa un albero non dice {#nondice}

L'ordine delle punte lungo il margine è arbitrario: ruotando un ramo attorno al proprio nodo l'albero resta lo stesso.

| Albero | Ordine delle punte | È lo stesso albero |
|---|---|---|
| A, B, C, D | come disegnato | sì |
| B, A, C, D | primo ramo ruotato | sì |
| A, B, D, C | ultimo ramo ruotato | sì |
| A, C, B, D | rami riassegnati | no, albero diverso |

Le prime tre righe descrivono lo stesso albero, la quarta un albero con una topologia diversa, e il registro dei rami annota che confondere le due cose è l'errore più frequente fra chi legge alberi per la prima volta.

Un secondo punto riguarda le specie attuali. Tutte le punte hanno alle spalle lo stesso tempo trascorso dalla radice, quindi nessuna di esse è l'antenato di un'altra.

| Affermazione | Stato |
|---|---|
| i batteri sono più antichi degli animali | la linea dei batteri è antica quanto quella degli animali |
| gli esseri umani discendono dagli scimpanzé | entrambi discendono da un antenato comune |
| una specie che si separa presto è primitiva | ha evoluto per lo stesso tempo delle altre |
| le punte rappresentano organismi attuali | vero, salvo dove si includono fossili |

Le prime tre righe sono le formulazioni scorrette che Vasarri corregge a ogni corso, e la quarta la sola affermazione esatta dell'elenco.

## Le sequenze omologhe {#omologhe}

Un albero molecolare confronta sequenze derivate da una sequenza ancestrale comune.

| Tipo di relazione | Definizione |
|---|---|
| omologhe | derivate da una sequenza ancestrale comune |
| ortologhe | omologhe separate da un evento di speciazione |
| paraloghe | omologhe separate da una duplicazione genica |
| xenologhe | omologhe arrivate per trasferimento orizzontale |

La seconda riga descrive le sequenze adatte a ricostruire la storia delle specie, la terza quelle che raccontano la storia dei geni, e confondere le due produce alberi che non corrispondono ad alcuna storia.

| Confronto | Albero ottenuto |
|---|---|
| ortologhe di molte specie | l'albero delle specie |
| paraloghe della stessa specie | l'albero delle duplicazioni |
| miscela delle due | un albero privo di significato |

Il registro dei rami riporta che il programma dedica alla verifica dell'ortologia più tempo che alla costruzione dell'albero stesso.

## I campioni della colonia {#campioni}

| Origine del campione | Sequenze ottenute | Collocazione nell'albero |
|---|---|---|
| tappeti delle terrazze | 1 840 | dentro i batteri, in sette gruppi noti |
| acqua delle sorgenti | 610 | dentro batteri e archei |
| regolite asciutta | 94 | dentro i batteri, vicine ai ceppi della colonia |
| interno della colonia | 2 200 | identiche ai ceppi portati |

La terza riga è quella che il programma considera con più attenzione: sequenze trovate all'aperto e vicine a quelle della colonia indicano dispersione dal sito abitato invece che vita locale.

| Distanza dalle sequenze della colonia | Campioni |
|---|---|
| sotto 0,001 | 61 |
| fra 0,001 e 0,01 | 33 |
| oltre 0,01 | 0 |

Tutte le sequenze della regolite cadono nelle prime due righe, quindi nessuna di esse è abbastanza diversa da provenire da una linea indipendente.

Ousmane Kigongo annota nel registro dei rami che il risultato è atteso e che il valore del lavoro sta nell'averlo misurato: senza un albero, una sequenza trovata nella regolite sarebbe soltanto una sequenza, e nessuno potrebbe dire da dove venga.

## Alberi radicati e non radicati {#radicati}

Un albero costruito dalle sole sequenze è privo di radice. Le distanze dicono quanto i gruppi differiscono fra loro, e tacciono su quale punto dell'albero sia il più antico.

| Tipo di albero | Numero di topologie con 4 punte | Con 6 punte | Con 10 punte |
|---|---|---|---|
| non radicato | 3 | 105 | 2 027 025 |
| radicato | 15 | 945 | 34 459 425 |

La seconda riga eccede la prima di un fattore pari al numero di rami su cui la radice può cadere, e la crescita di entrambe spiega perché la ricerca dell'albero migliore sia un problema difficile.

| Numero di punte | Topologie radicate possibili |
|---|---|
| 4 | 15 |
| 6 | 945 |
| 10 | 3,4×10⁷ |
| 20 | 8,2×10²¹ |
| 55 | 3,2×10⁸⁶ |

L'ultima riga eccede il numero di atomi dell'universo osservabile, quindi nessun metodo può esaminare tutti gli alberi possibili e tutti procedono per ricerca guidata.

Radicare un albero richiede un'informazione esterna, e i modi sono tre.

| Metodo di radicamento | Requisito |
|---|---|
| gruppo esterno | un organismo che si sa essere fuori dal gruppo studiato |
| orologio molecolare | tassi di sostituzione simili in tutti i rami |
| geni duplicati prima della radice | due copie dello stesso gene presenti in tutti i gruppi |

La prima riga è il metodo abituale e richiede di conoscere già una parte della storia, quindi non si applica all'albero universale, dove per definizione nessun gruppo esterno esiste.

Il terzo metodo è quello che ha permesso di radicare l'albero dei tre domini, e il modulo sul radicamento ne descrive il ragionamento.

## Quanto un albero è solido {#sostegno}

Un albero è un'ipotesi, e ogni suo nodo ha un grado di sostegno che va misurato.

| Misura di sostegno | Come si ottiene | Intervallo |
|---|---|---|
| bootstrap | si ricostruisce l'albero da molti allineamenti ricampionati | da 0 a 100 |
| probabilità posteriore | dalla ricostruzione bayesiana | da 0 a 1 |
| sostegno approssimato dei rami | da un test di verosimiglianza su ogni nodo | da 0 a 1 |

La prima riga è la più usata: si estraggono a caso le colonne dell'allineamento con reimmissione, si ricostruisce l'albero, e si conta in quale frazione delle repliche ciascun nodo compare.

| Valore di bootstrap | Interpretazione nel programma |
|---|---|
| sotto 50 | nodo da considerare irrisolto |
| fra 50 e 70 | nodo debole, da non usare in una conclusione |
| fra 70 e 95 | nodo plausibile |
| oltre 95 | nodo solido |

La prima riga è frequente negli alberi che il programma costruisce da sequenze brevi, e il registro dei rami prescrive di collassare quei nodi in politomie invece di riportarli come ramificazioni.

| Lunghezza dell'allineamento | Nodi con bootstrap oltre 70, su 23 nodi |
|---|---|
| 300 posizioni | 9 |
| 600 | 14 |
| 1 200 | 18 |
| 1 500, RNA ribosomiale intero | 20 |

La crescita rallenta, perché i nodi che restano irrisolti corrispondono a ramificazioni ravvicinate nel tempo, dove nessuna quantità di sequenza aggiuntiva aiuta.

Esteri Niemelä annota nel registro che un albero senza valori di sostegno è un disegno invece di un risultato, e che il programma rifiuta ogni figura che non li riporti.

Il registro dei rami riporta anche la convenzione grafica che il programma adotta: i nodi con sostegno inferiore a cinquanta vengono disegnati come politomie, quelli fra cinquanta e settanta con una linea tratteggiata, gli altri con una linea piena, in modo che la solidità di ciascuna ramificazione sia leggibile dalla figura invece che da una tabella a parte. La convenzione costa qualche minuto in più per ogni figura e ha evitato, in tre stagioni, due conclusioni basate su nodi che il bootstrap non sosteneva.

Una seconda convenzione riguarda le punte. Ogni punta porta il codice del campione, il sito di raccolta e la data, perché un albero costruito oggi viene riletto a distanza di stagioni e un'etichetta che riporta soltanto il nome del gruppo lascia irrintracciabile il materiale da cui proviene. L'uso costa spazio nella figura e risparmia, secondo il registro, un'ora di ricerca negli archivi ogni volta che un albero viene ripreso.

## Domande {#esercizi}

::: esercizio Gruppi fratelli [base]
Che cosa afferma la relazione di gruppo fratello?
>>> soluzione
Che i due gruppi si separano dallo stesso nodo, quindi sono più strettamente imparentati fra loro che con qualunque altro gruppo dell'albero.
:::

::: esercizio Ruotare un ramo [medio]
Perché l'ordine delle punte lungo il margine è arbitrario?
>>> soluzione
Perché un albero rappresenta l'ordine delle ramificazioni: ruotando un ramo attorno al proprio nodo si scambiano le posizioni delle punte senza cambiare quale nodo separa quali gruppi, quindi l'albero resta lo stesso.
:::

::: esercizio Ortologhe e paraloghe [avanzato]
Perché mescolare sequenze ortologhe e paraloghe produce un albero privo di significato?
>>> soluzione
Perché i due tipi registrano eventi diversi. Le ortologhe si separano con le specie, quindi il loro albero è l'albero delle specie; le paraloghe si separano con le duplicazioni, che possono precedere di molto le speciazioni. In una miscela alcuni nodi sarebbero speciazioni e altri duplicazioni, e l'albero risultante descriverebbe una storia inesistente.
:::
