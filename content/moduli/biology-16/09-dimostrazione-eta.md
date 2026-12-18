---
id: m09
titolo: Da dove viene la formula dell'età
sottotitolo: Dal decadimento esponenziale all'equazione dell'isocrona
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:travertino
concetti: decadimento radioattivo; costante di decadimento; tempo di dimezzamento; nuclide padre; nuclide figlio; isocrona; rapporto isotopico
fonti: G. Faure, T. M. Mensing, Isotopes: Principles and Applications, 3ª ed., capitolo 4; Libro della galassia, capitolo «Le prime tracce della vita e il tempo geologico», sezione Il metodo dell'isocrona
c-gr: g/9.81
---

La terrazza di travertino presso la sorgente principale offre le superfici piane su cui il programma scrive le derivazioni durante i rilievi, e questa è la prima del quaderno.

## L'equazione di partenza {#partenza}

Il numero di decadimenti nell'unità di tempo è proporzionale al numero di nuclei padre presenti:

$$\frac{\mathrm dP}{\mathrm dt}=-\lambda P$$

| Elemento | Significato |
|---|---|
| $P$ | numero di nuclei padre |
| $\lambda$ | costante di decadimento |
| segno negativo | il padre diminuisce |

La proporzionalità della prima riga è l'unica ipotesi fisica della derivazione, e discende dall'indipendenza del decadimento di ciascun nucleo da quello degli altri.

| Passaggio | Risultato |
|---|---|
| separazione delle variabili | $\mathrm dP/P=-\lambda\,\mathrm dt$ |
| integrazione | $\ln P=-\lambda t+\text{costante}$ |
| condizione iniziale $P(0)=P_0$ | $P(t)=P_0\mathrm e^{-\lambda t}$ |

La terza riga è la legge del decadimento, e da essa discende tutto il resto per sostituzione.

## Il tempo di dimezzamento {#dimezzamento}

Imponendo $P=P_0/2$ si ottiene

$$t_{1/2}=\frac{\ln 2}{\lambda}$$

| Grandezza | Relazione |
|---|---|
| $\lambda$ grande | dimezzamento breve |
| $\lambda$ piccolo | dimezzamento lungo |
| prodotto $\lambda\,t_{1/2}$ | costante, pari a $\ln 2$ |

La terza riga è la relazione che consente di passare da una grandezza all'altra, e le tabelle riportano l'una o l'altra a seconda dell'uso.

## Dall'accumulo del figlio all'età {#eta}

Ogni nucleo padre decaduto produce un nucleo figlio, quindi

$$D=P_0-P=P\left(\mathrm e^{\lambda t}-1\right)$$

| Passaggio | Risultato |
|---|---|
| sostituzione di $P_0=P\mathrm e^{\lambda t}$ | $D=P(\mathrm e^{\lambda t}-1)$ |
| divisione per $P$ | $D/P=\mathrm e^{\lambda t}-1$ |
| logaritmo | $t=\frac1\lambda\ln(1+D/P)$ |
| in funzione del dimezzamento | $t=\frac{t_{1/2}}{\ln 2}\ln(1+D/P)$ |

La seconda riga mostra perché si misuri un rapporto invece di quantità assolute: il numero di atomi del campione si semplifica, quindi la massa prelevata non entra nel risultato.

## Il figlio iniziale {#iniziale}

Se il minerale conteneva già figlio alla chiusura, la quantità misurata è

$$D_\text{mis}=D_0+P\left(\mathrm e^{\lambda t}-1\right)$$

| Conseguenza | Contenuto |
|---|---|
| due incognite, $D_0$ e $t$ | una sola equazione |
| soluzione da un solo minerale | impossibile |
| soluzione da più minerali | possibile, se $D_0$ è comune |

La terza riga è l'idea dell'isocrona: minerali cristallizzati insieme dallo stesso fuso hanno lo stesso rapporto isotopico iniziale, anche quando contengono quantità molto diverse di padre.

## La forma lineare {#lineare}

Dividendo tutto per un isotopo stabile del figlio, che non partecipa al decadimento, si ottiene

$$\frac{D_\text{mis}}{S}=\frac{D_0}{S}+\frac PS\left(\mathrm e^{\lambda t}-1\right)$$

| Elemento | Corrispondenza con la retta |
|---|---|
| $D_\text{mis}/S$ | ordinata |
| $P/S$ | ascissa |
| $D_0/S$ | intercetta, comune a tutti i minerali |
| $\mathrm e^{\lambda t}-1$ | pendenza, comune a tutti i minerali |

Le ultime due righe contengono il punto della dimostrazione: entrambe le costanti sono comuni, quindi i minerali di una stessa roccia si dispongono su una retta, e due quantità incognite si leggono da un unico grafico.

| Perché serve l'isotopo stabile | Motivo |
|---|---|
| rende adimensionali i rapporti | elimina la massa del campione |
| è misurabile insieme al figlio | stesso spettro di massa |
| non cambia nel tempo | resta un riferimento fisso |

La terza riga è la proprietà necessaria: un denominatore che variasse nel tempo trasformerebbe la retta in una curva.

## La rotazione dell'isocrona {#rotazione}

| Tempo trascorso | Pendenza |
|---|---|
| 0 | 0, tutti i punti sulla stessa orizzontale |
| crescente | pendenza crescente |
| un tempo di dimezzamento | pendenza pari a 1 |

La terza riga fornisce un controllo immediato: una pendenza prossima all'unità indica un'età prossima al tempo di dimezzamento del sistema, che per il rubidio è di 49,6 miliardi di anni e quindi non si incontra mai nella pratica geologica.

| Pendenza misurata sul pianeta | Età corrispondente |
|---|---|
| 0,0044 | 0,31 miliardi di anni |
| 0,0104 | 0,74 miliardi di anni |
| 0,0446 | 3,12 miliardi di anni |

L'ultima riga corrisponde all'isocrona più antica ottenuta dal programma, e la pendenza resta molto inferiore all'unità, come atteso per un sistema con tempo di dimezzamento dieci volte l'età dell'universo.

## Che cosa la derivazione richiede alla roccia {#richiede}

Ogni passaggio della derivazione corrisponde a una richiesta sul campione, e il quaderno le elenca accanto ai passaggi.

| Passaggio | Richiesta corrispondente |
|---|---|
| proporzionalità fra decadimenti e padre | nessuna, è fisica del nucleo |
| condizione iniziale $P(0)=P_0$ | esiste un istante di chiusura definito |
| conservazione dei nuclei figlio | nessuna perdita dal sistema |
| rapporto iniziale comune | i minerali hanno cristallizzato insieme |
| isotopo stabile come riferimento | nessun frazionamento chimico fra gli isotopi del figlio |

La quarta riga è la richiesta che l'isocrona verifica da sola, perché minerali con rapporti iniziali diversi non si disporrebbero su una retta.

| Violazione | Effetto sul grafico |
|---|---|
| perdita di figlio in un minerale | punto sotto la retta |
| acquisto di figlio | punto sopra la retta |
| cristallizzazione in due episodi | due rette distinte |
| mescolanza di due sorgenti | retta con significato di mescolanza invece che di età |

L'ultima riga è il caso più insidioso, perché produce un allineamento perfetto senza che la pendenza corrisponda a un'età: una roccia formata mescolando due magmi con rapporti diversi dà punti allineati fin dal primo istante.

| Come si distingue una retta di mescolanza | Criterio |
|---|---|
| confronto con un secondo sistema isotopico | le due età coincidono soltanto se sono età |
| esame petrografico | cerca evidenze di mescolanza |
| posizione dell'intercetta | valori anomali destano sospetto |

La prima riga è il controllo che il programma applica, e il quaderno riporta per questa ragione almeno due sistemi su ogni roccia antica depositata.

## Il caso del carbonio-14 {#carbonio}

Il sistema del carbonio-14 richiede una derivazione diversa, perché il padre viene continuamente prodotto nell'atmosfera invece di essere stato fissato una volta per tutte.

| Differenza | Contenuto |
|---|---|
| produzione continua del padre | raggi cosmici sull'azoto atmosferico |
| equilibrio fra produzione e decadimento | fissa la concentrazione nell'atmosfera |
| chiusura del sistema | morte dell'organismo |
| misura | confronto con la concentrazione atmosferica |

La terza riga sposta l'istante iniziale: l'orologio parte quando l'organismo smette di scambiare carbonio con l'ambiente, e la quantità iniziale è quella atmosferica invece di zero.

La formula diventa

$$t=\frac{t_{1/2}}{\ln 2}\,\ln\left(\frac{A_0}{A}\right)$$

con $A_0$ attività iniziale, pari a quella atmosferica, e $A$ attività misurata.

| Elemento | Differenza rispetto al caso generale |
|---|---|
| si misura il solo padre | il figlio è azoto, indistinguibile da quello dell'aria |
| serve la concentrazione iniziale | presa dall'atmosfera |
| la concentrazione atmosferica varia | richiede una calibrazione |

La terza riga è il motivo per cui le datazioni al carbonio-14 si esprimono su una curva di calibrazione: su questo pianeta il programma ha dovuto costruirne una propria, usando le croste a lamine annuali come riferimento.

## Domande {#esercizi}

::: esercizio L'unica ipotesi fisica [base]
Su quale ipotesi poggia l'intera derivazione?
>>> soluzione
Che il numero di decadimenti per unità di tempo sia proporzionale al numero di nuclei padre presenti, cioè che ciascun nucleo decada indipendentemente dagli altri.
:::

::: esercizio Perché un rapporto [medio]
Perché l'età dipende dal rapporto fra figlio e padre invece che dalle quantità assolute?
>>> soluzione
Perché nel passaggio da $D=P(\mathrm e^{\lambda t}-1)$ alla formula dell'età si divide per $P$: il numero di atomi presenti nel campione si semplifica, quindi la massa prelevata non influisce sul risultato.
:::

::: esercizio Pendenza e età [avanzato]
Verifica che una pendenza di 0,0446 corrisponda a 3,12 miliardi di anni.
>>> soluzione
Dalla pendenza si ricava $t=(t_{1/2}/\ln 2)\ln(1+m)$ con $t_{1/2}=49{,}6$ miliardi di anni: $\ln(1{,}0446)=0{,}04363$ e $49{,}6/0{,}6931=71{,}55$, quindi $t=71{,}55\cdot 0{,}04363=3{,}12$ miliardi di anni, che è il valore depositato.
:::
