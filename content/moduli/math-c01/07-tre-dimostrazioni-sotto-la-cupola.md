---
id: m07
titolo: Tre dimostrazioni sotto la cupola
sottotitolo: Dimostrazione svolta fra le rovine dell'osservatorio della prima spedizione, per ricavare con ogni passaggio giustificato tre risultati classici, la somma dei primi numeri naturali, l'irrazionalità di radice di due e l'infinità dei numeri primi, e per vedere da vicino il ruolo della contronominale e dell'assurdo
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: dimostrazione diretta; dimostrazione per assurdo; inversa e contronominale; controesempio
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafo «Una conclusione deve seguire dalle ipotesi», e capitolo «Radicali»; Euclide, Elementi, libro IX, proposizione 20, nell'edizione di T. L. Heath, The Thirteen Books of Euclid's Elements, Cambridge University Press, 1908
c-yd: round(year)
c-gs: yd*(yd+1)/2
---
## L'osservatorio senza cupola {#osservatorio}

L'Observatorium Tenmo fu costruito dalla prima spedizione e abbandonato quando {{colonia}} costruì il proprio. Da qui si misurarono l'anno del pianeta, circa {{yd|0}} giorni terrestri, e la distanza dalla stella, che la terza legge di Keplero lega alla durata dell'anno. La cupola è crollata e il telescopio è stato portato alla colonia; restano le pareti, il pavimento circolare e un tavolo di pietra. Matilde Ferrabosco vi porta tre studenti per una lezione all'aperto, sotto il cielo dove la luna del pianeta attraversa a volte il disco della stella e produce un'eclissi.

La lezione ha un titolo scritto sul quaderno: «Una dimostrazione vale per sempre». Una misura può essere migliorata, un'ipotesi fisica può essere smentita da un dato nuovo; un teorema dimostrato resta vero finché valgono le sue ipotesi, e lo resterà su ogni pianeta. Matilde ne mostra tre, ciascuna con un metodo diverso.

## Prima dimostrazione: la somma dei giorni {#somma}

Il registro dell'osservatorio contava i giorni dall'arrivo della spedizione. Supponiamo di aggiungere a un contatore 1 il primo giorno, 2 il secondo, 3 il terzo, e così via per un anno intero. Quanto vale il totale dopo $n$ giorni?

**Teorema.** Per ogni naturale $n\ge1$,
$$1+2+3+\dots+n=\frac{n(n+1)}{2}.$$

**Dimostrazione diretta.** Chiamiamo $S$ la somma e scriviamola due volte, una in ordine crescente e una in ordine decrescente:
$$S=1+2+\dots+(n-1)+n,$$
$$S=n+(n-1)+\dots+2+1.$$
Sommando le due righe termine a termine, ogni colonna dà $n+1$: la prima $1+n$, la seconda $2+(n-1)$, e così fino all'ultima $n+1$. Le colonne sono $n$, quindi $2S=n(n+1)$ e $S=n(n+1)/2$. ∎

Il ragionamento vale per ogni $n$ in una volta, perché non usa alcun valore particolare. Per un anno del pianeta, con $n={{yd|0}}$, il contatore arriverebbe a {{gs|0}}. Il metodo è legato al nome di Carl Friedrich Gauss, a cui un racconto attribuisce la scoperta da bambino; la formula era nota molto prima, e il racconto stesso è arrivato a noi in versioni diverse.

## Una dimostrazione da guardare {#figura}

La somma dei primi $n$ numeri ha anche una dimostrazione con una figura. Si dispongono puntini in righe: uno nella prima riga, due nella seconda, fino a $n$ nell'ultima. Si ottiene un triangolo a gradini di $1+2+\dots+n$ puntini. Una seconda copia dello stesso triangolo, capovolta e accostata alla prima, completa un rettangolo di $n$ righe e $n+1$ colonne, cioè di $n(n+1)$ puntini. Il triangolo ne contiene la metà. I numeri della forma $n(n+1)/2$ si chiamano per questo numeri triangolari, e i pitagorici li studiavano già disponendo sassolini.

Matilde avverte che le figure persuadono più facilmente di quanto dimostrino. Esistono figure costruite apposta per ingannare, in cui pezzi riordinati sembrano formare un'area diversa, perché un lato che pare rettilineo è in realtà leggermente spezzato. Una figura diventa una dimostrazione quando ogni proprietà che si legge su di essa, come l'allineamento dei puntini o il numero delle colonne, è giustificata per ogni $n$, oltre che per quello disegnato. In questo caso la giustificazione è semplice: la riga $k$ del primo triangolo e la riga $n+1-k$ del secondo contengono insieme $n+1$ puntini.

## Seconda dimostrazione: la diagonale del quadrato {#radice}

Un pannello quadrato di lato 1 m ha la diagonale lunga $\sqrt2$ m, per il teorema di Pitagora. I pitagorici scoprirono che questa lunghezza non si può esprimere come rapporto di due interi, e la scoperta mise in crisi l'idea che ogni grandezza fosse un rapporto di numeri. La dimostrazione usa un lemma, cioè un risultato preparatorio.

**Lemma.** Se $n^2$ è pari, allora $n$ è pari.

**Dimostrazione per contronominale.** La contronominale è «se $n$ è dispari, allora $n^2$ è dispari», ed equivale all'enunciato. Se $n=2k+1$, allora $n^2=4k^2+4k+1=2(2k^2+2k)+1$, che è dispari. ∎

Notiamo che l'inversa del lemma, «se $n$ è pari, allora $n^2$ è pari», è anch'essa vera, ma va dimostrata a parte: $(2k)^2=2(2k^2)$. In questo caso implicazione e inversa valgono entrambe, e la proprietà «$n$ pari» equivale a «$n^2$ pari».

**Teorema.** $\sqrt2$ è irrazionale.

**Dimostrazione per assurdo.** Supponiamo che $\sqrt2$ sia razionale, cioè che $\sqrt2=p/q$ con $p$ e $q$ interi positivi. Possiamo scegliere la frazione ridotta ai minimi termini, con $p$ e $q$ privi di fattori comuni. Elevando al quadrato si ottiene $2=p^2/q^2$, cioè
$$p^2=2q^2.$$
Quindi $p^2$ è pari, e per il lemma anche $p$ è pari: $p=2m$. Sostituendo, $4m^2=2q^2$, cioè $q^2=2m^2$. Allora $q^2$ è pari, e per il lemma anche $q$ è pari. Ma $p$ e $q$ pari hanno il fattore comune 2, contro la scelta della frazione ridotta. La supposizione iniziale porta a una contraddizione, e quindi è falsa. ∎

Lo schema dell'assurdo ha tre tempi: si suppone vera la negazione della tesi, se ne ricavano conseguenze con passaggi corretti, si arriva a una contraddizione con un'ipotesi o con un fatto già dimostrato. Il passaggio delicato è la scelta iniziale della frazione ridotta: senza quella scelta, il ragionamento proverebbe soltanto che $p$ e $q$ si possono dividere per 2, e la contraddizione mancherebbe.

## Terza dimostrazione: i numeri primi non finiscono {#primi}

Un numero primo è un naturale maggiore di 1 divisibile soltanto per 1 e per sé stesso. Ogni naturale maggiore di 1 ha almeno un divisore primo: il suo divisore più piccolo maggiore di 1 è necessariamente primo.

**Teorema.** I numeri primi sono infiniti.

**Dimostrazione per assurdo.** Supponiamo che i primi siano un numero finito, $p_1,p_2,\dots,p_k$. Consideriamo il numero
$$N=p_1\cdot p_2\cdots p_k+1.$$
$N$ è maggiore di 1, quindi ha un divisore primo $p$. Il primo $p$ deve stare nell'elenco, perché l'elenco li contiene tutti. Ma ciascun $p_i$ divide il prodotto $p_1\cdots p_k$, e quindi la divisione di $N$ per $p_i$ dà resto 1. Nessun primo dell'elenco divide $N$, contro il fatto che $N$ ha un divisore primo nell'elenco. La supposizione è falsa. ∎

La dimostrazione si trova negli Elementi di Euclide, scritti intorno al 300 a.C., al libro IX, proposizione 20, in una forma che parla di «più numeri primi di qualsiasi quantità assegnata». Un equivoco frequente la travisa: il numero $N$ dell'argomento è sempre primo. È falso, e un controesempio lo smentisce. Con i primi primi sei,
$$2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30\,031=59\cdot509.$$
L'argomento di Euclide non dice che $N$ è primo; dice che i suoi divisori primi sono fuori dall'elenco, e qui infatti 59 e 509 non compaiono fra i sei primi usati.

## Che cosa resta {#bilancio}

Le tre dimostrazioni usano tre strumenti diversi. La somma dei giorni è una dimostrazione diretta, con un artificio, la doppia scrittura, che rende visibile la struttura. Il lemma sui pari usa la contronominale, che equivale all'enunciato. L'irrazionalità di $\sqrt2$ e l'infinità dei primi sono dimostrazioni per assurdo, che derivano una contraddizione dalla negazione della tesi. Matilde chiude con un'avvertenza: una dimostrazione per assurdo è corretta soltanto se ogni passaggio intermedio lo è, e la contraddizione finale deve derivare dalla supposizione, e da nient'altro.

## Domande di controllo {#controllo}

::: esercizio La somma dei pari [medio]
Usa la formula della somma per calcolare $2+4+6+\dots+200$.
>>> soluzione
La somma vale $2(1+2+\dots+100)=2\cdot\frac{100\cdot101}{2}=10\,100$. Chi applica la formula con $n=200$ somma anche i dispari, e trova 20 100.
:::

::: esercizio Radice di tre [avanzato]
Adatta la dimostrazione per mostrare che $\sqrt3$ è irrazionale. Quale lemma serve al posto di quello sui numeri pari?
>>> soluzione
Serve il lemma «se $n^2$ è multiplo di 3, allora $n$ è multiplo di 3», dimostrato per contronominale: se $n=3k+1$ o $n=3k+2$, allora $n^2=9k^2+6k+1$ oppure $9k^2+12k+4$, che danno resto 1 nella divisione per 3. Poi si ripete lo schema: $p^2=3q^2$ rende $p$ multiplo di 3, quindi $q^2=3m^2$ e anche $q$ è multiplo di 3, contro la frazione ridotta.
:::

::: esercizio Dove si rompe [avanzato]
Applicando lo stesso schema a $\sqrt4$, in quale passaggio la dimostrazione smette di funzionare?
>>> soluzione
Da $p^2=4q^2$ segue $p=2q$, e quindi $\sqrt4=2$, un razionale. Il passaggio che manca è il lemma: «se $n^2$ è multiplo di 4, allora $n$ è multiplo di 4» è falso, come mostra $n=2$. Senza quel lemma non si ottiene la contraddizione.
:::
