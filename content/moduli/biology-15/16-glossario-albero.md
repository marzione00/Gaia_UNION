---
id: m16
titolo: Glossario dell'albero
sottotitolo: I termini del capitolo e il loro uso tecnico nel programma
tipo: glossario
livello: base
minuti: 30
luogo: minore:attrezzatura
concetti: albero filogenetico; nodo; radice; punta; gruppo fratello; sequenza omologa; allineamento; saturazione; distanza evolutiva; dominio; LUCA; trasferimento genico orizzontale; sostegno dei rami; orologio molecolare
fonti: D. A. Baum, S. D. Smith, Tree Thinking, 2013, glossario; J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.1-22.5; Libro della galassia, capitolo «L'albero universale e LUCA», sezione Glossario
c-gr: g/9.81
---

Il deposito dell'attrezzatura accanto alla stazione ospita anche la copia di servizio del glossario, affissa alla parete perché chi compila il registro dei rami la consulti senza rientrare.

## Le parti dell'albero {#parti}

| Termine | Definizione |
|---|---|
| albero filogenetico | rappresentazione dei rapporti di parentela come ramificazioni |
| punta | organismo o gene studiato, posto all'estremità di un ramo |
| nodo | antenato comune dei gruppi che da esso si separano |
| radice | antenato comune di tutti gli organismi dell'albero |
| ramo | discendenza fra due nodi, o fra un nodo e una punta |
| gruppo fratello | ciascuno dei due gruppi che si separano dallo stesso nodo |
| politomia | nodo da cui si separano più di due gruppi |

L'ultima riga ha due significati che il programma distingue: una politomia può rappresentare una ramificazione multipla reale oppure l'incertezza su un ordine di ramificazione, e il registro dei rami richiede di specificare quale dei due si intenda.

::: figura libro-albero
{"w":680,"h":330,"items":[{"t":"text","p":[574,54],"s":"specie A","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,104],"s":"specie B","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,164],"s":"specie C","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,224],"s":"specie D","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,284],"s":"specie E","c":"ax","size":12,"a":"start"},{"t":"line","p":[420,75,420,50],"c":"force2","w":2.4},{"t":"line","p":[420,50,560,50],"c":"force2","w":2.4},{"t":"line","p":[420,75,420,100],"c":"force2","w":2.4},{"t":"line","p":[420,100,560,100],"c":"force2","w":2.4},{"t":"line","p":[320,117,320,75],"c":"force2","w":2.4},{"t":"line","p":[320,75,420,75],"c":"force2","w":2.4},{"t":"line","p":[320,117,320,160],"c":"force2","w":2.4},{"t":"line","p":[320,160,560,160],"c":"force2","w":2.4},{"t":"line","p":[380,250,380,220],"c":"force2","w":2.4},{"t":"line","p":[380,220,560,220],"c":"force2","w":2.4},{"t":"line","p":[380,250,380,280],"c":"force2","w":2.4},{"t":"line","p":[380,280,560,280],"c":"force2","w":2.4},{"t":"line","p":[140,183,140,117],"c":"force2","w":2.4},{"t":"line","p":[140,117,320,117],"c":"force2","w":2.4},{"t":"line","p":[140,183,140,250],"c":"force2","w":2.4},{"t":"line","p":[140,250,380,250],"c":"force2","w":2.4},{"t":"line","p":[100,183,140,183],"c":"force2","w":2.4},{"t":"circle","p":[420,75,5],"c":"force"},{"t":"circle","p":[320,117,5],"c":"force"},{"t":"circle","p":[380,250,5],"c":"force"},{"t":"circle","p":[140,183,6],"c":"force4"},{"t":"text","p":[130,205],"s":"radice","c":"force4","size":12,"a":"end"},{"t":"text","p":[310,142],"s":"nodo: antenato comune","c":"force","size":11,"a":"end"},{"t":"line","p":[470,45,470,105],"c":"force3","w":1.2,"dash":true},{"t":"text","p":[466,128],"s":"gruppi fratelli","c":"force3","size":11,"a":"end"},{"t":"arrow","p":[200,300,540,300],"c":"muted","w":1.2,"head":8},{"t":"text","p":[370,318],"s":"tempo, o numero di cambiamenti","c":"muted","size":11}]}
---
Le parti di un albero filogenetico radicato. Le punte sono gli organismi attuali, i nodi gli antenati comuni, la radice l'antenato di tutti; due gruppi che si separano dallo stesso nodo sono gruppi fratelli. La lunghezza dei rami può indicare il numero di cambiamenti accumulati.
:::

## I termini del confronto {#confronto}

| Termine | Definizione |
|---|---|
| omologo | derivato da un antenato comune |
| ortologo | omologo separato da una speciazione |
| paralogo | omologo separato da una duplicazione |
| allineamento | disposizione delle sequenze che fa corrispondere le posizioni omologhe |
| distanza evolutiva | numero atteso di sostituzioni per posizione |
| saturazione | condizione in cui le differenze osservate smettono di crescere |
| omoplasia | somiglianza dovuta a evoluzione indipendente |

La settima riga è il termine che il programma usa al posto delle espressioni generiche: una somiglianza che non deriva da discendenza comune si chiama omoplasia, e nominarla con precisione evita di confonderla con l'omologia.

## I termini dei domini {#domini}

| Termine | Definizione |
|---|---|
| dominio | il livello più alto della classificazione dei viventi |
| batteri | dominio con parete di peptidoglicano e membrana a esteri |
| archei | dominio con membrana a eteri e parete priva di peptidoglicano |
| eucarioti | organismi con nucleo e organelli membranosi |
| Asgard | gruppo di archei che negli alberi risulta prossimo agli eucarioti |
| LUCA | ultimo antenato comune universale, popolazione alla radice |

L'ultima riga porta la precisazione che il registro ripete in ogni deposito: LUCA designa una popolazione, e l'uso del singolare per comodità di scrittura va inteso in quel senso.

## I termini del metodo {#metodo}

| Termine | Definizione |
|---|---|
| bootstrap | frazione di ricostruzioni su allineamenti ricampionati in cui un nodo compare |
| massima parsimonia | criterio che sceglie l'albero con il minor numero di cambiamenti |
| massima verosimiglianza | criterio che massimizza la probabilità dei dati sotto un modello |
| gruppo esterno | organismo esterno al gruppo studiato, usato per radicare |
| modello di sostituzione | insieme di ipotesi sui tassi di cambiamento fra basi |
| orologio molecolare | ipotesi di tasso costante, usata per convertire distanze in tempi |
| attrazione dei rami lunghi | errore sistematico che raggruppa linee molto divergenti |

La prima riga va letta con attenzione: il bootstrap misura quanto i dati sostengano un nodo, invece di quanto quel nodo sia probabilmente vero, perché un errore presente in tutti i dati produce un valore alto.

## I termini locali {#locali}

| Termine del programma | Significato a {{colonia}} |
|---|---|
| registro dei rami | quaderno degli allineamenti e degli alberi depositati |
| serie | insieme di campioni trattati insieme dal prelievo al sequenziamento |
| ramo profondo | il gruppo batterico divergente trovato alla sorgente tre |
| lista dei controlli | sequenza di verifiche per distinguere una linea indipendente |
| deposito | archiviazione di allineamento, albero, metodo e note |

La quinta riga definisce ciò che il programma considera un risultato: un albero senza il proprio allineamento e senza le note sul metodo resta una figura, e il registro lo rifiuta.

Vasarri tiene una copia ridotta del glossario nella postazione delle serre, con le sole prime due tabelle, perché i termini del metodo arrivano nelle sessioni avanzate e introdurli prima confonde chi sta imparando a leggere la figura.

## I termini da evitare {#evitare}

Il glossario include un elenco di espressioni che il registro dei rami rifiuta, con la formulazione da usare al loro posto.

| Espressione rifiutata | Formulazione richiesta |
|---|---|
| specie primitiva | specie che si separa presso la base dell'albero |
| specie superiore | nessuna, il termine ordina ciò che l'albero lascia disordinato |
| anello mancante | forma intermedia prevista dall'albero |
| l'albero dimostra | i dati sostengono con bootstrap pari a |
| batterio ancestrale | gruppo batterico a ramificazione profonda |
| LUCA, la prima cellula | LUCA, la popolazione alla radice dell'albero |

La seconda riga rifiuta un'espressione senza proporre un sostituto, perché la nozione stessa di superiorità manca di corrispettivo nella struttura di un albero, dove tutte le punte distano dalla radice lo stesso tempo.

| Motivo del rifiuto | Espressioni coinvolte |
|---|---|
| implica una scala di progresso | primitiva, superiore |
| implica un antenato attuale | batterio ancestrale, anello mancante |
| confonde ipotesi e dimostrazione | l'albero dimostra |
| confonde popolazione e individuo | la prima cellula |

La terza riga riguarda la formula più frequente nelle prime relazioni del programma, e la sostituzione richiesta aggiunge il valore di sostegno, quindi rende la frase verificabile da chi la legge.

Il glossario si chiude con una nota di Pavlović: l'elenco serve a chi scrive, e in aula i termini rifiutati vanno nominati insieme alla ragione del rifiuto, perché chi li ha già incontrati altrove ha bisogno di sapere che cosa ne sostituisca l'uso.

## Domande {#esercizi}

::: esercizio Due politomie [base]
Quali due significati può avere una politomia?
>>> soluzione
Una ramificazione multipla reale, oppure l'incertezza su quale sia l'ordine delle ramificazioni fra più di due gruppi.
:::

::: esercizio Omologia e omoplasia [medio]
Che cosa distingue l'omologia dall'omoplasia?
>>> soluzione
L'origine della somiglianza: nell'omologia deriva da un antenato comune che già la possedeva, nell'omoplasia da due cambiamenti indipendenti che hanno prodotto lo stesso esito in linee diverse.
:::

::: esercizio Che cosa misura il bootstrap [avanzato]
Perché il bootstrap misura il sostegno dei dati invece della probabilità che il nodo sia vero?
>>> soluzione
Perché ricampiona le colonne dell'allineamento esistente: valuta quanto il risultato dipenda dal particolare insieme di posizioni osservate. Un errore sistematico presente in tutte le colonne, come un allineamento sbagliato o un modello inadeguato, compare in ogni replica e produce un valore alto per un nodo scorretto.
:::
