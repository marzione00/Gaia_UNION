---
id: m01
titolo: Metabolismo e due principi
sottotitolo: Come un vivente prende energia e perché il suo ordine non viola nulla
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: metabolismo; catabolismo; anabolismo; fototrofi e chemiotrofi; autotrofi ed eterotrofi; primo principio della termodinamica; secondo principio della termodinamica; entropia
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §6.1-6.2; E. Schrödinger, What is Life?, 1944, capp. 6-7; Libro della galassia, capitolo «Energia, enzimi e catalisi», sezioni Metabolismo ed energia e I principi della termodinamica nei viventi
c-gr: g/9.81
c-co2p: 100*co2
---

Ilse Brandt comincia il corso con una domanda che le classi di {{colonia}} trovano ovvia e sbagliano: da dove prende energia una colonia?

La risposta corretta riguarda il reattore principale, i pannelli e i serbatoi di idrogeno; la risposta che le classi danno riguarda il cibo delle serre, che è energia immagazzinata invece che prodotta.

Il modulo parte da quella distinzione, perché è la stessa che separa catabolismo e anabolismo.

## Che cos'è il metabolismo {#metabolismo}

L'insieme delle reazioni chimiche di una cellula si chiama **metabolismo**.

Una parte demolisce molecole complesse e ne ricava energia, il **catabolismo**; l'altra costruisce molecole complesse consumando energia, l'**anabolismo**.

Le due parti sono collegate da poche molecole che trasportano energia, come l'ATP, ed elettroni, come il NADH.

| Processo | Direzione | Esempio |
|---|---|---|
| catabolismo | demolisce, libera energia | ossidazione del glucosio |
| anabolismo | costruisce, consuma energia | sintesi di un amminoacido |
| trasporto di energia | collega le due parti | ATP e ADP |
| trasporto di elettroni | collega le due parti | NADH e NAD |

La struttura è quella di un impianto chimico, e questa è la ragione per cui a {{colonia}} il paragone con i reattori funziona bene: anche lì poche correnti di servizio, vapore e idrogeno, collegano le unità che consumano a quelle che producono.

## Come si classificano i viventi {#classi}

Gli organismi si classificano secondo la sorgente di energia e quella di carbonio.

I **fototrofi** ricavano energia dalla luce, i **chemiotrofi** da reazioni chimiche.

Gli **autotrofi** costruiscono le proprie molecole a partire dall'anidride carbonica, gli **eterotrofi** usano molecole organiche già fatte.

| Categoria | Energia | Carbonio | Esempio |
|---|---|---|---|
| fotoautotrofi | luce | anidride carbonica | piante, cianobatteri |
| fotoeterotrofi | luce | molecole organiche | alcuni batteri purpurei |
| chemioautotrofi | reazioni inorganiche | anidride carbonica | metanogeni, ossidatori di ferro |
| chemioeterotrofi | molecole organiche | molecole organiche | animali, funghi |

La terza riga è quella che conta per l'astrobiologia: i chemioautotrofi ricavano energia da reazioni fra sostanze inorganiche, come l'idrogeno e l'anidride carbonica, e sono i candidati più citati come primi organismi.

Per un pianeta senza luce, come un oceano sotto una crosta di ghiaccio, soltanto i chemiotrofi sarebbero possibili, e la quantità di vita sostenibile dipenderebbe dalle sorgenti di energia chimica disponibili.

La domanda «quanta energia è disponibile?» diventa quindi una delle prime da porre per qualunque ambiente abitabile, e il modulo sulla stima la affronta con i numeri di questo pianeta.

## Il primo principio {#primo}

Il **primo principio** afferma che l'energia si conserva: cambia forma, e la quantità totale resta la stessa.

Una cellula è incapace di creare energia. La prende dall'ambiente, come luce o come molecole ricche di energia, la trasforma in lavoro chimico, meccanico ed elettrico, e cede calore.

Il bilancio si scrive come per qualunque impianto.

$$E_{\text{ingresso}} = E_{\text{lavoro}} + E_{\text{accumulo}} + Q_{\text{ceduto}}$$

Per un adulto a riposo i numeri sono noti: circa 8 400 chilojoule al giorno di energia chimica dal cibo.

Dividendo per gli 86 400 secondi di una giornata si ottiene una potenza di

$$P = \frac{8{,}40\times10^{6}}{8{,}64\times10^{4}} = 97 \ \text{W} ,$$

quella di una vecchia lampadina a incandescenza.

Quasi tutta quell'energia finisce come calore ceduto all'ambiente.

| Grandezza | Valore per un adulto a riposo |
|---|---|
| energia chimica assunta | 8 400 kJ/giorno |
| potenza media | 97 W |
| frazione che diventa calore | oltre il 95 % |
| lavoro meccanico esterno | pochi per cento |

A {{colonia}} il conto ha un uso pratico: i trentadue abitanti dissipano insieme circa tre chilowatt, e quel calore entra nel bilancio termico degli alloggi, dove conta quanto una stufa.

## Il secondo principio {#secondo}

Il **secondo principio** afferma che in ogni trasformazione spontanea l'**entropia** totale dell'universo aumenta.

L'entropia misura il numero di modi microscopici in cui un sistema può realizzare lo stesso stato macroscopico: un gas sparso in una stanza ha più entropia dello stesso gas chiuso in un angolo.

Un organismo è un sistema molto ordinato, e la sua crescita sembra contraddire il principio.

La contraddizione scompare considerando l'ambiente. Un organismo è un sistema aperto: diminuisce la propria entropia aumentando di più quella di ciò che lo circonda, a cui cede calore e molecole semplici.

Erwin Schrödinger, nel 1944, descrisse i viventi come sistemi che si nutrono di ordine.

Il conto rende la frase quantitativa. Il calore ceduto all'ambiente a temperatura $T$ aumenta l'entropia dell'ambiente di $Q/T$.

Per i 97 watt di un adulto, a venti gradi, l'aumento vale

$$\frac{dS}{dt} = \frac{97}{293} = 0{,}33 \ \text{J/(K}\cdot\text{s)} ,$$

cioè circa 29 kilojoule per kelvin al giorno.

L'ordine che un organismo mantiene corrisponde a una diminuzione di entropia molto minore di quella, quindi il bilancio complessivo resta positivo con ampio margine.

## Perché la distinzione conta {#conta}

Il modulo chiude con il punto che tutto il capitolo svilupperà.

Sapere che una reazione è possibile dal punto di vista energetico non dice nulla sulla sua velocità.

| Domanda | Disciplina | Grandezza |
|---|---|---|
| può avvenire? | termodinamica | energia di Gibbs |
| quanto in fretta avviene? | cinetica | energia di attivazione |
| fino a che punto avviene? | termodinamica | costante di equilibrio |
| che cosa la accelera? | cinetica | catalizzatori |

Le due colonne centrali sono indipendenti, e confonderle è l'errore che il modulo sull'errore raccoglie.

La vita ha bisogno di entrambe le risposte: reazioni energeticamente favorevoli e abbastanza rapide da servire.

Gli enzimi risolvono il secondo problema senza toccare il primo, e questo è il contenuto dei moduli successivi.

## Il bilancio energetico della colonia {#bilancio}

Il paragone fra una cellula e un insediamento regge abbastanza da meritare i numeri, e Hélène Dubois li ha raccolti per la stagione in corso.

| Voce | Potenza (kW) | Ruolo metabolico corrispondente |
|---|---|---|
| reattore principale | 240 | sorgente di energia primaria |
| pannelli fotovoltaici | 31 | sorgente secondaria, intermittente |
| elettrolisi dell'acqua | −95 | anabolismo: costruisce idrogeno e ossigeno |
| sintesi di ammoniaca | −38 | anabolismo |
| serre, illuminazione e clima | −64 | mantenimento dell'ordine |
| alloggi e officine | −51 | mantenimento dell'ordine |
| ossidazione dei rifiuti organici | 14 | catabolismo |
| metabolismo degli abitanti | 3,1 | catabolismo |
| calore disperso verso l'esterno | −40 | entropia ceduta all'ambiente |

La somma delle voci positive vale 288 chilowatt, quella delle negative 288, e la chiusura del bilancio è il controllo che la colonia esegue ogni giorno.

Il paragone ha due limiti che Dubois sottolinea.

**Primo limite.** Una colonia riceve energia da un reattore, cioè da una sorgente che nessun organismo possiede; la vita usa gradienti chimici o luce.

**Secondo limite.** Una colonia può accumulare energia in serbatoi di idrogeno, mentre una cellula accumula pochissimo: la sua riserva di ATP basta per pochi secondi di attività.

Il secondo limite è quello istruttivo. Una cellula vive di flusso invece che di scorta, e questa è la ragione per cui la morte sopraggiunge in minuti quando il flusso si interrompe.

Il rapporto fra riserva e consumo si calcola facilmente: una cellula umana contiene qualche millimole per litro di ATP e ne consuma circa una al secondo, quindi la riserva dura pochi secondi.

La colonia, con quattordici tonnellate di idrogeno in serbatoio e un consumo di cento chilogrammi al giorno, ha una riserva di centoquaranta giorni, cioè milioni di volte più lunga.

## Le molecole che trasportano energia {#trasporto}

Il collegamento fra catabolismo e anabolismo passa per poche molecole, e il loro numero ridotto è un fatto notevole.

| Molecola | Che cosa trasporta | Dove si usa |
|---|---|---|
| ATP | un gruppo fosfato ad alta energia | quasi ogni reazione che richiede lavoro |
| NADH | due elettroni e un protone | riduzioni biosintetiche e respirazione |
| NADPH | come il NADH, con un fosfato in più | riduzioni della biosintesi |
| FADH₂ | due elettroni e due protoni | ossidazioni degli acidi grassi |
| coenzima A | un gruppo acetilico | metabolismo del carbonio |
| gradiente di protoni | carica e concentrazione | sintesi dell'ATP nelle membrane |

Sei voci coprono quasi tutto il traffico energetico di qualunque cellula terrestre, dai batteri agli alberi.

L'uniformità ha due letture.

**La prima lettura** la considera un'eredità: tutte le cellule discendono da un antenato che già usava quelle molecole, e cambiarle sarebbe stato impossibile perché tutto il resto vi si era adattato.

**La seconda lettura** la considera una necessità chimica: quelle molecole hanno proprietà che le rendono adatte, cioè un'energia di idrolisi abbastanza alta da essere utile e abbastanza bassa da essere maneggiabile.

Le due letture fanno previsioni diverse per l'astrobiologia, e la differenza è il motivo per cui Dubois le tiene distinte in aula.

Se vale la prima, una biologia nata altrove userebbe molecole diverse, e cercare l'ATP in un campione extraterrestre sarebbe cercare la cosa sbagliata.

Se vale la seconda, le stesse molecole, o molecole molto simili, ricomparirebbero ovunque, e l'ATP diventerebbe una biofirma.

L'argomento a favore della seconda lettura viene dall'energia di idrolisi. Il valore dell'ATP, circa trenta chilojoule per mole in condizioni standard biochimiche, sta in mezzo a una scala.

| Composto | Energia di idrolisi standard (kJ/mol) |
|---|---|
| fosfoenolpiruvato | −61,9 |
| 1,3-bisfosfoglicerato | −49,4 |
| fosfocreatina | −43,1 |
| ATP in ADP | −30,5 |
| glucosio-6-fosfato | −13,8 |
| glicerolo-3-fosfato | −9,2 |

La posizione intermedia dell'ATP è ciò che lo rende utile: può ricevere il fosfato dai composti sopra di lui e cederlo a quelli sotto, cioè funziona da intermediario in entrambe le direzioni.

Un trasportatore con energia troppo alta non riuscirebbe a essere ricaricato, uno con energia troppo bassa non riuscirebbe a fare lavoro, e questo argomento è il più forte a favore dell'inevitabilità.

## Domande {#esercizi}

::: esercizio Classificare un organismo [base]
Un microrganismo ricava energia ossidando idrogeno e costruisce le proprie molecole dall'anidride carbonica. Come si classifica?
>>> soluzione
Chemioautotrofo: l'energia viene da una reazione chimica inorganica, il carbonio dall'anidride carbonica.
:::

::: esercizio La potenza di una colonia [medio]
Trentadue persone a riposo dissipano quanto? E quale frazione del calore di un alloggio da 8 kW rappresentano?
>>> soluzione
$32 \times 97 = 3{,}1$ kilowatt, cioè il 39 per cento di 8 kilowatt. Il contributo metabolico è quindi tutt'altro che trascurabile nel bilancio termico.
:::

::: esercizio L'entropia che si paga [avanzato]
Stimare l'ordine mantenuto da una cellula in termini di entropia e confrontarlo con l'entropia ceduta all'ambiente.
>>> soluzione
Una cellula batterica contiene circa $10^{10}$ atomi organizzati in $10^{8}$ molecole. L'entropia associata all'ordine della loro disposizione è dell'ordine di $k_B \ln W$ con $W$ enorme, e tuttavia resta attorno a un decimo di joule per kelvin per grammo di materiale. Il calore che un batterio cede crescendo aumenta l'entropia dell'ambiente di una decina di joule per kelvin per grammo, cioè circa cento volte di più.
:::
