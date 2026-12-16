---
id: m09
titolo: Bilanciare con l'algebra
sottotitolo: In un avamposto abbandonato di {{pianeta}}, Olumide Adebayo trasforma il bilanciamento di un'equazione in un sistema di equazioni lineari, uno per elemento, lo risolve per la reazione del rame con l'acido nitrico, e dimostra che un'equazione bilanciata conserva la massa e che il reagente limitante è quello con il minimo avanzamento
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: equazioni chimiche e bilanciamento; conservazione della massa; avanzamento di reazione; reagente limitante e reagente in eccesso
fonti: R. Risteski, A new pseudoinverse matrix method for balancing chemical equations and their stability, Journal of the Korean Chemical Society 52 (2008) 223-238; IUPAC, Compendium of Chemical Terminology (Gold Book), voce «extent of reaction»; Libro della galassia, capitolo «Stechiometria e reagente limitante», sezioni «Scrivere e bilanciare un'equazione» e «L'avanzamento di una reazione»
---
## La parete dell'avamposto {#avamposto}

Durante un'ispezione a un avamposto abbandonato, una cupola di prospezione rimasta vuota da anni, Olumide Adebayo e Henrique Lacerda aspettano che un veicolo di soccorso li raggiunga. Henrique racconta che i suoi studenti bilanciano bene le combustioni e si perdono con le reazioni più complicate, come quella del rame con l'acido nitrico, che produce un gas bruno sul bordo della provetta. Olumide prende un pennarello e mostra che il bilanciamento, per tentativi, ha un cugino più sicuro: l'algebra.

## Un'incognita per ogni coefficiente {#incognite}

Si scrive la reazione con coefficienti incogniti:

$$a\,\mathrm{Cu} + b\,\mathrm{HNO_3} \longrightarrow c\,\mathrm{Cu(NO_3)_2} + d\,\mathrm{NO} + e\,\mathrm{H_2O} .$$

L'equazione è bilanciata se ogni elemento ha lo stesso numero di atomi a sinistra e a destra. Ogni elemento dà quindi un'equazione lineare:

$$\begin{aligned}
\text{rame:} &\quad a = c \\
\text{idrogeno:} &\quad b = 2e \\
\text{azoto:} &\quad b = 2c + d \\
\text{ossigeno:} &\quad 3b = 6c + d + e
\end{aligned}$$

Quattro equazioni, cinque incognite. Il sistema lascia libera una scala, ed è giusto così: se un insieme di coefficienti bilancia l'equazione, lo bilancia anche il doppio, o la metà. Si fissa quindi un coefficiente a piacere e si ricavano gli altri.

## La soluzione {#soluzione}

Olumide sceglie $c = 3$, che ha il vantaggio di evitare le frazioni. Dal rame, $a = 3$. Dall'idrogeno, $e = b/2$. Dall'azoto, $d = b - 6$. Sostituendo nell'equazione dell'ossigeno,

$$3b = 18 + (b - 6) + \frac{b}{2} \quad\Longrightarrow\quad \frac{3}{2}\,b = 12 \quad\Longrightarrow\quad b = 8 .$$

Quindi $d = 2$ ed $e = 4$, e l'equazione bilanciata è

$$\mathrm{3\,Cu + 8\,HNO_3 \longrightarrow 3\,Cu(NO_3)_2 + 2\,NO + 4\,H_2O} .$$

Un controllo finale conta gli atomi: tre di rame per parte, otto d'idrogeno, otto d'azoto a sinistra e $6 + 2$ a destra, ventiquattro d'ossigeno a sinistra e $18 + 2 + 4$ a destra. Henrique nota che per tentativi avrebbe impiegato parecchio a trovare l'otto: il metodo algebrico lo trova da solo.

## Quando il sistema dice di no {#impossibile}

Il metodo ha un secondo vantaggio: dice quando un'equazione non si può bilanciare. Se il sistema ammette soltanto la soluzione con tutti i coefficienti nulli, la reazione scritta è sbagliata, perché manca un prodotto o un reagente, o una formula è scritta male. Se invece ammette due soluzioni indipendenti, l'equazione descrive in realtà due reazioni sovrapposte, che possono avvenire in proporzioni qualsiasi; in quel caso servono dati sperimentali per sapere quanto avviene dell'una e quanto dell'altra. Il rame con l'acido nitrico concentrato, per esempio, produce diossido d'azoto invece di monossido, e le due reazioni si mescolano a seconda della concentrazione.

## La massa si conserva {#massa}

Olumide dimostra poi che un'equazione bilanciata conserva automaticamente la massa. Scrivendo i coefficienti dei reagenti con il segno meno e quelli dei prodotti con il segno più, $\nu_i$, la bilancia per ogni elemento dice che la somma dei $\nu_i$ moltiplicati per il numero di atomi di quell'elemento nella sostanza $i$ è zero. La massa molare di ogni sostanza è la somma delle masse dei suoi atomi. Sommando, elemento per elemento, si ottiene

$$\sum_i \nu_i\,M_i = 0 ,$$

cioè la massa dei prodotti è uguale a quella dei reagenti, per qualunque reazione bilanciata. Per il rame: $3 \times 63{,}55 + 8 \times 63{,}01 = 694{,}7$ grammi a sinistra, $3 \times 187{,}56 + 2 \times 30{,}01 + 4 \times 18{,}02 = 694{,}8$ a destra, uguali entro l'arrotondamento.

## Il limitante e l'avanzamento {#avanzamento}

Infine la dimostrazione del criterio del reagente limitante. Con l'avanzamento $\xi$, la quantità di ogni sostanza è $n_i = n_{i,0} + \nu_i\,\xi$. Per un reagente, con $\nu_i$ negativo, la quantità diminuisce mentre $\xi$ cresce, e si annulla quando $\xi = n_{i,0}/|\nu_i|$. Nessuna quantità può diventare negativa, quindi l'avanzamento resta al massimo uguale al più piccolo di questi valori:

$$\xi_{\max} = \min_i \frac{n_{i,0}}{|\nu_i|} .$$

Il reagente che realizza il minimo è il limitante. È esattamente la regola pratica delle moli divise per i coefficienti, che risulta così una conseguenza della definizione di avanzamento.

## Che cosa ha richiesto la dimostrazione {#richiesto}

Il bilanciamento algebrico usa soltanto la conservazione degli atomi di ciascun elemento; la conservazione della massa ne è una conseguenza; il criterio del limitante segue dal fatto che le quantità non possono essere negative. Tre regole pratiche dei moduli diventano così tre teoremi, dimostrati in una notte di attesa. Prima che arrivi il veicolo, Henrique fotografa la parete.

## La carica come un elemento in più {#carica}

Le equazioni ioniche richiedono un'equazione lineare in più: oltre agli atomi deve conservarsi la carica. Olumide lo prova sulla reazione con cui i laboratori misurano il ferro in soluzione, il permanganato che ossida lo ione ferro(II) in ambiente acido:

$$a\,\mathrm{MnO_4^-} + b\,\mathrm{Fe^{2+}} + c\,\mathrm{H^+} \longrightarrow d\,\mathrm{Mn^{2+}} + e\,\mathrm{Fe^{3+}} + f\,\mathrm{H_2O} .$$

Il manganese dà $a = d$, il ferro $b = e$, l'ossigeno $4a = f$, l'idrogeno $c = 2f$. Sono quattro equazioni per sei incognite. Fissando $a = 1$ si ottengono $d = 1$, $f = 4$, $c = 8$, mentre $b$ ed $e$ restano liberi: gli atomi da soli lasciano indeterminato il numero di ioni ferro che reagiscono. La carica chiude il sistema. A sinistra vale $-1 + 2b + 8$, a destra $2 + 3b$; uguagliandole si ottiene $b = 5$. L'equazione bilanciata è

$$\mathrm{MnO_4^- + 5\,Fe^{2+} + 8\,H^+ \longrightarrow Mn^{2+} + 5\,Fe^{3+} + 4\,H_2O} ,$$

con una carica di diciassette a ciascun lato. La carica si comporta come un elemento in più, e la dimostrazione fatta per gli atomi vale anche per lei: la sua conservazione aggiunge una riga al sistema. Il rapporto di cinque a uno è quello che permette di calcolare il ferro di un campione dal volume di permanganato consumato in una titolazione.

## Quando le soluzioni sono infinite {#infinite}

Il sistema può anche avere troppe soluzioni. Olumide scrive alla parete una reazione in cui l'idrogeno e l'ossigeno formano insieme acqua e acqua ossigenata:

$$a\,\mathrm{H_2} + b\,\mathrm{O_2} \longrightarrow c\,\mathrm{H_2O} + d\,\mathrm{H_2O_2} .$$

L'idrogeno dà $2a = 2c + 2d$, l'ossigeno $2b = c + 2d$. Sono due equazioni per quattro incognite, e anche fissando un coefficiente ne resta uno libero: ogni scelta di $d$ dà un'equazione bilanciata diversa. Il significato chimico è che quell'equazione somma due reazioni indipendenti, $\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}$ e $\mathrm{H_2 + O_2 \rightarrow H_2O_2}$, e ogni combinazione delle due conserva gli atomi. L'algebra dice che tutte le combinazioni sono possibili; quale avvenga davvero lo decidono le condizioni della reazione, cioè il catalizzatore, la temperatura, le quantità dei reagenti. Quando il sistema lascia più di un coefficiente libero, l'equazione descrive più reazioni insieme, e per conoscere le quantità dei prodotti servono misure.

## Domande {#esercizi}

::: esercizio L'etanolo [avanzato]
Bilancia con il metodo algebrico la combustione dell'etanolo, $a\,\mathrm{C_2H_5OH} + b\,\mathrm{O_2} \rightarrow c\,\mathrm{CO_2} + d\,\mathrm{H_2O}$.
>>> soluzione
Carbonio: $2a = c$; idrogeno: $6a = 2d$; ossigeno: $a + 2b = 2c + d$. Con $a = 1$: $c = 2$, $d = 3$, $2b = 4 + 3 - 1 = 6$, $b = 3$. L'equazione è $\mathrm{C_2H_5OH + 3\,O_2 \rightarrow 2\,CO_2 + 3\,H_2O}$.
:::

::: esercizio L'avanzamento massimo [avanzato]
Si mettono 0,50 moli di rame e 1,0 mole d'acido nitrico. Qual è l'avanzamento massimo della reazione bilanciata nel modulo, e quale reagente è limitante?
>>> soluzione
Per il rame $0{,}50/3 \approx 0{,}167$, per l'acido $1{,}0/8 = 0{,}125$: l'avanzamento massimo è 0,125 moli, e il limitante è l'acido nitrico.
:::

::: esercizio Il rame e l'argento [avanzato]
Bilancia con il metodo algebrico, usando anche la carica, l'equazione $a\,\mathrm{Cu} + b\,\mathrm{Ag^+} \rightarrow c\,\mathrm{Cu^{2+}} + d\,\mathrm{Ag}$.
>>> soluzione
Il rame dà $a = c$, l'argento $b = d$, la carica $b = 2c$. Con $a = 1$: $c = 1$, $b = 2$, $d = 2$. L'equazione è $\mathrm{Cu + 2\,Ag^+ \rightarrow Cu^{2+} + 2\,Ag}$.
:::
