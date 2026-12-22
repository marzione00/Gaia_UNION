---
id: m01
titolo: I codici della sala radio
sottotitolo: Capitolo di campo nella sala radio della colonia, dove si assegnano codici di accesso, turni e squadre di guardia, per imparare il principio del prodotto e i diagrammi ad albero, le disposizioni e le permutazioni, anche con ripetizione, le combinazioni, anche con ripetizione, e il triangolo di Tartaglia ritrovato contando
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: principio del prodotto; disposizioni; permutazioni; permutazioni con ripetizione; combinazioni; combinazioni con ripetizione; binomio e triangolo di Tartaglia
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Conteggio di esiti e configurazioni», con il sottoparagrafo «Contare attraverso le scelte», e «Ordine e ripetizione», con il sottoparagrafo «Il binomio ritrovato attraverso il conteggio»; unità «Combinatoria, probabilità e statistica» del percorso guidato
---
## La sala radio {#sala}

Al centro di {{colonia}}, sotto la sala principale, si trova la sala radio: da qui partono i messaggi verso le miniere dei fondali, gli avamposti e il {{villaggio}}, e qui arrivano gli allarmi delle stazioni meteorologiche quando una tempesta si avvicina dal mare. Leopoldo Cicognani, che dirige la sala e tiene le statistiche della colonia, deve rinnovare i codici di accesso, organizzare i turni di guardia e formare le squadre per le notti di tempesta. Annunziata Varchi porta la classe a seguire il lavoro, perché ogni sua domanda comincia con le stesse parole: in quanti modi?

Ippolito Gualandi propone di elencare tutte le possibilità. Annunziata risponde che l'elenco funziona per i casi piccoli e diventa impossibile per quelli grandi, e che la combinatoria serve a contare senza elencare. Prima di ogni formula, però, bisogna rispondere a tre domande: che cosa distingue due risultati, se l'ordine conta e se un oggetto si può riutilizzare.

## Contare attraverso le scelte {#prodotto}

Il codice più semplice della sala radio è formato da una lettera, A oppure B, seguita da una cifra fra 1 e 3. Ippolito disegna un albero: dalla radice partono due rami, uno per ciascuna lettera, e da ogni lettera partono tre rami, uno per ciascuna cifra. Le foglie sono sei, A1, A2, A3, B1, B2, B3, e ogni codice compare una sola volta.

L'albero mostra il principio del prodotto. Se un procedimento richiede una prima scelta fra $m$ possibilità e, per ciascuna di esse, una seconda scelta fra $n$ possibilità, le coppie di scelte sono $m\cdot n$. Il principio si estende a più scelte successive: per tre scelte con $m$, $n$ e $p$ possibilità i risultati sono $m\cdot n\cdot p$. La condizione decisiva è che il numero delle possibilità a ogni passo resti lo stesso, qualunque siano le scelte precedenti. Se la cifra 3 si potesse usare soltanto dopo la lettera B, i rami sarebbero $3+2=5$, e il prodotto smetterebbe di valere.

Quando invece si sceglie fra due gruppi di possibilità senza elementi comuni, i conteggi si sommano: se un messaggio può partire da una delle 4 antenne principali oppure da una delle 3 di riserva, le antenne disponibili sono $4+3=7$. Se i due gruppi hanno elementi comuni, la somma conta due volte gli elementi comuni, e bisogna sottrarli una volta.

I codici di accesso della sala sono più lunghi: tre cifre da 0 a 9. Se le cifre si possono ripetere, ogni posizione ha 10 possibilità, e i codici sono $10\cdot10\cdot10=10^3=1000$. Se le cifre devono essere tutte diverse, la seconda posizione ha 9 possibilità e la terza 8, e i codici diventano $10\cdot9\cdot8=720$: ogni scelta riduce quelle successive. Leopoldo aggiunge una regola del vecchio sistema, che vietava lo zero come prima cifra: con cifre diverse le possibilità diventano $9\cdot9\cdot8=648$, perché la prima posizione esclude lo zero e la seconda lo riammette.

A volte conviene contare il contrario. Ippolito vuole sapere quanti dei 1000 codici con ripetizione contengono almeno uno zero. Contarli direttamente richiederebbe di distinguere i codici con uno, due o tre zeri; è più semplice contare quelli senza zeri, $9\cdot9\cdot9=729$, e sottrarli dal totale: $1000-729=271$ codici contengono almeno uno zero. Il passaggio al complemento trasforma una condizione «almeno uno», che si spezza in molti casi, in una condizione «nessuno», che si conta con un solo prodotto.

## Disposizioni e permutazioni {#disposizioni}

Annunziata dà un nome ai casi incontrati. Una disposizione semplice di $k$ elementi scelti fra $n$ elementi distinti è una sequenza ordinata di $k$ elementi diversi; il loro numero è
$$D_{n,k}=n(n-1)(n-2)\cdots(n-k+1)=\frac{n!}{(n-k)!},$$
dove il fattoriale $n!$ è il prodotto degli interi da 1 a $n$, con la convenzione $0!=1$. I codici con tre cifre diverse sono le disposizioni $D_{10,3}=720$. Se le ripetizioni sono ammesse, si parla di disposizioni con ripetizione, e il numero è $n^k$.

Ordinare tutti gli $n$ elementi dà le permutazioni, in numero $n!$. Le cinque squadre di guardia della sala si danno il cambio una dopo l'altra durante una notte di tempesta, e gli ordini possibili sono $5!=120$. Il fattoriale cresce in fretta: con dieci squadre gli ordini sarebbero 3 628 800.

Se alcuni elementi sono indistinguibili, scambiarli fra loro non produce risultati nuovi. Ippolito conta gli anagrammi della parola ALLARME: sette lettere, con la A e la L ripetute due volte ciascuna. Le permutazioni delle sette lettere, trattate come diverse, sono $7!=5040$; ma ogni anagramma è stato contato $2!$ volte per lo scambio delle due A e $2!$ volte per lo scambio delle due L. Gli anagrammi distinti sono quindi
$$\frac{7!}{2!\,2!}=\frac{5040}4=1260.$$
In generale, con $n$ elementi divisi in gruppi di elementi uguali di molteplicità $n_1,\dots,n_r$, il conteggio è $n!/(n_1!\cdots n_r!)$.

## Combinazioni {#combinazioni}

Per le notti di tempesta Leopoldo deve formare una squadra di tre persone fra i dieci operatori della sala. La squadra è un gruppo, e l'ordine in cui si scelgono le persone non conta. Le disposizioni contano ogni gruppo di tre persone $3!=6$ volte, una per ogni ordine possibile, e quindi i gruppi sono
$$\binom{10}{3}=\frac{D_{10,3}}{3!}=\frac{720}6=120.$$
Il simbolo $\binom nk$, che si legge «$n$ su $k$», indica il numero delle combinazioni semplici di $k$ elementi scelti fra $n$:
$$\binom nk=\frac{n!}{k!\,(n-k)!}.$$

Annunziata confronta i due problemi. Se le tre persone avessero incarichi diversi, uno alla radio, uno ai sensori e uno al generatore, i risultati sarebbero 720, perché due squadre con le stesse persone e gli incarichi scambiati sarebbero diverse. Lo scopo del problema decide se l'ordine conta, e la stessa terna di persone può essere un risultato o sei.

Ippolito nota una simmetria: scegliere i tre operatori della squadra equivale a scegliere i sette che restano a riposo, e infatti $\binom{10}3=\binom{10}7$. In generale $\binom nk=\binom n{n-k}$.

## Un controllo con l'elenco {#elenco}

Annunziata chiede di controllare le formule su un caso abbastanza piccolo da elencare. Fra quattro operatori, Aldo, Benno, Carla e Delia, si scelgono due persone. Le coppie senza ordine sono AB, AC, AD, BC, BD, CD: sei, come prevede $\binom42=4\cdot3/2=6$. Le coppie ordinate, con un primo e un secondo turno, sono il doppio, dodici, perché ogni coppia compare come AB e come BA, e infatti $D_{4,2}=4\cdot3=12$. L'elenco conferma la formula e mostra il motivo della divisione per $2!$: ogni gruppo di due persone corrisponde a due sequenze. Un controllo di questo tipo, su un caso ridotto, scopre quasi sempre una formula scelta male.

## Con ripetizione e senza ordine {#ripetizione}

L'ultimo problema della mattina riguarda le batterie. Leopoldo deve mandare tre batterie di riserva, tutte uguali, alle quattro stazioni della costa, e una stazione può riceverne anche più d'una o nessuna. In quanti modi può distribuirle? L'ordine non conta, perché le batterie sono uguali, e le ripetizioni sono ammesse, perché una stazione può riceverne più d'una.

Annunziata mostra un trucco. Ogni distribuzione si scrive con tre stelle, una per batteria, e tre barre che separano le quattro stazioni: la scritta ★★||★| significa due batterie alla prima stazione, nessuna alla seconda, una alla terza e nessuna alla quarta. Ogni distribuzione corrisponde a una sola sequenza di sei simboli, e ogni sequenza a una sola distribuzione. Basta quindi scegliere quali dei sei posti occupano le stelle:
$$\binom63=20\ \text{distribuzioni}.$$
In generale, per scegliere $k$ oggetti fra $n$ tipi con ripetizione e senza ordine, servono $k$ stelle e $n-1$ barre, e le possibilità sono $\binom{n+k-1}k$.

## Il triangolo ritrovato contando {#tartaglia}

Prima di uscire, Annunziata collega il conteggio all'algebra. Nello sviluppo di $(a+b)^n$ si sceglie da ciascuno degli $n$ fattori o $a$ o $b$. Il termine $a^{n-k}b^k$ si ottiene scegliendo i $k$ fattori da cui prendere $b$, e i modi sono $\binom nk$:
$$(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k.$$
Per $n=4$ i coefficienti sono 1, 4, 6, 4, 1, la quarta riga del triangolo di Tartaglia, contando da zero. La regola che costruisce il triangolo, ogni numero uguale alla somma dei due sopra di esso, ha una spiegazione con il conteggio: un gruppo di $k$ elementi scelti fra $n$ o contiene l'ultimo elemento, e allora gli altri $k-1$ si scelgono fra i primi $n-1$, oppure non lo contiene, e allora tutti i $k$ si scelgono fra i primi $n-1$. Quindi $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$.

Leopoldo trova un'applicazione nella sala radio. I messaggi automatici delle stazioni sono sequenze di otto cifre binarie, e i messaggi possibili sono $2^8=256$. Quelli che contengono esattamente tre cifre uguali a 1 sono tanti quanti i modi di scegliere le tre posizioni degli 1, $\binom83=56$. Sommando su tutti i possibili numeri di 1 si ritrova il totale: $1+8+28+56+70+56+28+8+1=256$, la somma dell'ottava riga del triangolo.

## Che cosa resta {#bilancio}

Contare senza elencare richiede di decidere che cosa distingue due risultati, se l'ordine conta e se le ripetizioni sono ammesse. Il principio del prodotto moltiplica le possibilità di scelte successive, purché il loro numero non dipenda dalle scelte precedenti; gruppi disgiunti si sommano. Le disposizioni contano le sequenze ordinate, $n^k$ con ripetizione e $n!/(n-k)!$ senza; le permutazioni ordinano tutti gli elementi, divise per i fattoriali delle molteplicità quando ci sono elementi uguali; le combinazioni contano i gruppi, $\binom nk$ senza ripetizione e $\binom{n+k-1}k$ con ripetizione. Il triangolo di Tartaglia nasce dal conteggio delle scelte nello sviluppo del binomio. Leopoldo distribuisce i nuovi codici, ciascuno di tre cifre diverse, scelto fra i 720 possibili.

## Domande di controllo {#controllo}

::: esercizio Codici con una lettera e due cifre [base]
Quanti codici si formano con una lettera fra cinque, seguita da due cifre da 0 a 9 anche ripetute? E se le due cifre devono essere diverse?
>>> soluzione
Con ripetizione: $5\cdot10\cdot10=500$. Con cifre diverse: $5\cdot10\cdot9=450$.
:::

::: esercizio Una squadra o tre incarichi [base]
Fra otto operatori si scelgono due persone. Quante coppie si possono formare? E quanti modi ci sono di assegnare un turno di giorno e uno di notte a due persone diverse?
>>> soluzione
Coppie senza ordine: $\binom82=28$. Turni distinti: $8\cdot7=56$, il doppio, perché ogni coppia dà due assegnazioni.
:::

::: esercizio Anagrammi [base]
Quanti anagrammi distinti ha la parola RADAR?
>>> soluzione
Cinque lettere, con R e A ripetute due volte: $5!/(2!\,2!)=120/4=30$.
:::
