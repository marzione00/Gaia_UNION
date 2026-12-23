---
id: m14
titolo: Dove e quando
sottotitolo: Il ponte fra la velocità di reazione e l'equilibrio
tipo: ponte
livello: approfondisci
minuti: 40
luogo: minore:faro
concetti: velocità diretta e inversa; equilibrio dinamico; costante di equilibrio; energia di Gibbs standard di reazione; conversione
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 6B e 17D; M. Eigen, Methods for Investigation of Ionic Reactions in Aqueous Solutions, Discussions of the Faraday Society 17 (1954) 194-205; K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitolo 1; Libro della galassia, capitolo «Equilibrio chimico», sezione «L’equilibrio dinamico»
---

## Due domande indipendenti {#due}

Il pianeta precedente ha studiato la velocità di reazione, questo studia l'equilibrio, e il legame fra i due merita una pagina a sé perché gli studenti tendono a confonderli.

Le due domande sono: dove va a finire la reazione, e quanto ci mette ad arrivarci. La prima ha come risposta la costante di equilibrio, la seconda le costanti cinetiche. Le risposte sono indipendenti, nel senso che conoscere l'una non determina l'altra.

La tabella che segue raccoglie i quattro casi, con un esempio per ciascuno.

| | Equilibrio spostato verso i prodotti | Equilibrio poco spostato |
|---|---|---|
| **Veloce** | neutralizzazione acido forte e base forte | dissociazione dell'acido acetico |
| **Lento** | ossidazione del ferro in aria umida | esterificazione senza catalizzatore |

Tutti e quattro i casi esistono, e questo dimostra l'indipendenza. Una reazione con costante di $10^{30}$ può richiedere secoli, e una con costante di $10^{-5}$ può raggiungere il suo modesto equilibrio in microsecondi.

## Il punto in cui si toccano {#toccano}

L'indipendenza ha un'eccezione, ed è quella dimostrata nel modulo sulla derivazione cinetica: la costante di equilibrio è il rapporto fra le due costanti cinetiche.

$$K = \frac{k_d}{k_i} .$$

Il rapporto è vincolato, le due costanti separatamente sono libere. Dato un valore di $K$, esiste un'infinità di coppie di costanti cinetiche che lo producono, e ciascuna corrisponde a una velocità diversa di raggiungimento dell'equilibrio.

Da qui discende una conseguenza pratica che vale la pena di enunciare per esteso: modificare la velocità di un impianto senza modificarne la resa richiede di agire su entrambe le costanti cinetiche nella stessa misura, ed è esattamente quello che fa un catalizzatore. Modificare la resa richiede di cambiare il rapporto, cioè di cambiare la termodinamica, e questo si ottiene con la temperatura o con la composizione.

## Il tempo di rilassamento {#rilassamento}

Esiste una grandezza che misura quanto rapidamente un sistema torna all'equilibrio dopo una piccola perturbazione, e si chiama tempo di rilassamento.

Per la reazione semplice $\mathrm{A} \rightleftharpoons \mathrm{B}$, uno scostamento dall'equilibrio si riassorbe in modo esponenziale, con costante di tempo

$$\tau = \frac{1}{k_d + k_i} .$$

La somma, invece del rapporto. Un sistema con equilibrio molto spostato verso i prodotti ha $k_d$ molto maggiore di $k_i$, quindi il suo tempo di rilassamento è governato dalla sola costante diretta.

Il tempo di rilassamento è la grandezza che si misura nei metodi di perturbazione rapida: si sposta bruscamente la temperatura o la pressione di un sistema all'equilibrio e si cronometra il ritorno. Dal tempo misurato e dalla costante di equilibrio si ricavano entrambe le costanti cinetiche, anche per reazioni troppo veloci da seguire con i metodi ordinari. Manfred Eigen ricevette il premio Nobel nel 1967 per avere sviluppato questi metodi, che hanno permesso di misurare velocità nell'ordine del nanosecondo.

## Che cosa dice e che cosa tace ciascuna descrizione {#dice}

La cinetica dice quale cammino la reazione segue, quali intermedi compaiono, come il tempo dipenda dalla temperatura e dalla presenza di un catalizzatore. Tace sul punto d'arrivo, che richiede di conoscere anche la reazione inversa.

La termodinamica dice dove il sistema si fermerà, quanta energia scambierà, come il punto d'arrivo dipenda dalla temperatura. Tace sul cammino e sui tempi, e in particolare non dice se la reazione avverrà in un tempo osservabile.

Il caso del diamante è l'esempio che Nadia usa in classe. La trasformazione del diamante in grafite ha un'energia di Gibbs negativa a temperatura e pressione ambiente, quindi la costante di equilibrio favorisce la grafite. Il tempo richiesto, con la barriera che la trasformazione comporta, supera l'età dell'universo di molti ordini di grandezza. La termodinamica e la cinetica dicono cose diverse, ed entrambe sono vere.

## Un criterio pratico {#criterio}

Progettando una trasformazione, l'ordine delle verifiche conviene sia questo, e il registro lo riporta in testa alla sezione sui progetti.

Si calcola prima la costante di equilibrio, dalle tabelle termodinamiche. Se la conversione raggiungibile è inferiore a quella richiesta, la trasformazione va ripensata, e nessun catalizzatore rimedia.

Si stima poi la velocità, con i dati cinetici disponibili o per analogia. Se il tempo richiesto è troppo lungo, si cerca un catalizzatore o si alza la temperatura, sapendo che la seconda scelta cambia anche la costante di equilibrio.

Si verifica infine che la scelta sulla velocità non abbia rovinato la resa. Alzare la temperatura di una reazione esotermica abbassa la costante di equilibrio, e il pianeta successivo quantifica di quanto.

L'ordine conta. Núria ha visto progettare tre impianti partendo dalla cinetica, e in due casi la resa all'equilibrio li rendeva inutilizzabili prima ancora di considerare i tempi.

## Un caso in cui le due descrizioni sembrano litigare {#litigare}

Vale la pena di svolgere un caso in cui la termodinamica e la cinetica sembrano dare risposte opposte, perché mostra come si sciolga il nodo.

L'ossidazione dell'ammoniaca può dare due prodotti. Con l'ossigeno in eccesso, la via termodinamicamente favorita porta ad azoto molecolare e acqua, con un'energia di Gibbs fortemente negativa. La via che porta a ossido di azoto e acqua ha un'energia di Gibbs meno negativa, quindi una costante di equilibrio molto minore.

Negli impianti industriali, con il catalizzatore di platino, il prodotto che si ottiene è l'ossido di azoto, cioè quello sfavorito dall'equilibrio. La contraddizione è apparente e si scioglie distinguendo controllo termodinamico e controllo cinetico.

Il catalizzatore accelera selettivamente la via verso l'ossido, e il tempo di contatto nel reattore è brevissimo, nell'ordine del millesimo di secondo. In quel tempo la via veloce produce il suo prodotto, mentre la via lenta, quella che porterebbe all'azoto, resta indietro. Il prodotto che esce dal reattore è quindi quello cinetico, e se il gas restasse a contatto con il catalizzatore abbastanza a lungo si trasformerebbe in azoto, cioè nel prodotto termodinamico.

Il principio generale è che un sistema dà il prodotto cinetico quando lo si ferma prima dell'equilibrio, e quello termodinamico quando lo si lascia arrivare. La scelta fra i due è una scelta di progetto, e consiste nel decidere il tempo di contatto.

Núria aggiunge l'avvertimento che il registro riporta accanto a questo esempio. Un prodotto cinetico è metastabile, cioè tende a trasformarsi col tempo in quello termodinamico, e un impianto che lo produce deve tenerne conto nello stoccaggio. L'ossido di azoto si conserva perché la trasformazione successiva, senza catalizzatore, è lentissima; altri prodotti cinetici si degradano nel magazzino.

## Il criterio per distinguerli {#distinguere}

Il modo per sapere se un prodotto osservato sia quello termodinamico o quello cinetico richiede due prove.

La prima consiste nell'allungare il tempo di reazione. Se la composizione cambia, il prodotto iniziale era quello cinetico; se resta, si era all'equilibrio.

La seconda consiste nel partire dal prodotto. Caricando il prodotto osservato nelle stesse condizioni, un sistema all'equilibrio ritorna alla stessa composizione, mentre un prodotto cinetico si trasforma in qualcos'altro o resta dov'è.

Le due prove insieme distinguono i tre casi che si incontrano: equilibrio raggiunto, prodotto cinetico ancora in cammino, prodotto cinetico bloccato da una barriera che a quella temperatura nessuno supera.

## Domande {#esercizi}

::: esercizio I quattro casi [base]
Dai un esempio di reazione con equilibrio molto spostato verso i prodotti e velocità lentissima.
>>> soluzione
L'ossidazione del ferro in aria umida, oppure la trasformazione del diamante in grafite: entrambe hanno una costante di equilibrio enorme e un tempo di reazione molto lungo a temperatura ambiente.
:::

::: esercizio Rapporto e somma [medio]
Perché la costante di equilibrio dipende dal rapporto delle costanti cinetiche e il tempo di rilassamento dalla loro somma?
>>> soluzione
Perché l'equilibrio è il pareggio fra le due velocità, cioè una condizione sul loro rapporto; il ritorno all'equilibrio avviene invece per effetto di entrambe le reazioni, che agiscono nello stesso verso quando il sistema è spostato, e quindi si sommano.
:::

::: esercizio L'ordine delle verifiche [avanzato]
Perché conviene calcolare la costante di equilibrio prima di studiare la cinetica di una trasformazione che si vuole realizzare?
>>> soluzione
Perché una resa all'equilibrio insufficiente rende inutile qualunque lavoro sulla velocità: nessun catalizzatore sposta l'equilibrio. La verifica termodinamica è un filtro che costa un calcolo e risparmia mesi di lavoro sperimentale.
:::

::: esercizio Il tempo di rilassamento [avanzato]
Una reazione $\mathrm{A} \rightleftharpoons \mathrm{B}$ ha $K = 500$ e tempo di rilassamento di 2,0 millisecondi. Quanto valgono le due costanti cinetiche?
>>> soluzione
$k_d + k_i = 1/\tau = 500$ al secondo, e $k_d/k_i = 500$. Quindi $k_i = 500/501 = 0{,}998$ e $k_d = 499$ al secondo.
:::
