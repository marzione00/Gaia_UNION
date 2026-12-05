---
id: m01
titolo: I moduli del pontile
sottotitolo: Capitolo di campo nel porto della colonia, dove pontili e piattaforme si costruiscono accostando moduli standard, per imparare che cosa sono monomi e polinomi, come si calcola il loro grado, come si riducono i termini simili e come si trovano massimo comune divisore e minimo comune multiplo di monomi
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: monomi e grado; monomi simili e riduzione; polinomi e grado; operazioni fra monomi e polinomi; MCD e mcm di monomi
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafi «Monomi e polinomi» e «Divisibilità, mcd e minimo comune multiplo»; unità «Algebra» del percorso guidato
c-p4: 4^2+4*4
c-pl: 2*4+2*(4+4)
c-dh: dayH/24
---
## Il porto di {{colonia}} {#porto}

La colonia {{colonia}} è un porto. Sorge su un atollo, attorno a una laguna dove le tempeste del pianeta arrivano smorzate dalla barriera di corallo, e quasi ogni attività passa dai pontili: le barche della miniera dei fondali, i rifornimenti dalla nave in orbita, le uscite dei biologi verso le isole. Ermanno Castelvetro, l'ingegnere del porto, ha deciso fin dall'inizio di costruire tutto con moduli standard: piattaforme quadrate, passerelle rettangolari, vasche a forma di parallelepipedo. Così le parti si sostituiscono facilmente, e ogni progetto si descrive con poche lettere.

Ludovica Braghieri, l'insegnante della scuola, porta la classe al cantiere. Sul tavolo di Ermanno c'è un foglio con scritto $x^2+4x$: è l'area, in metri quadrati, di un pontile formato da una piattaforma quadrata di lato $x$ metri e da una passerella larga $x$ e lunga 4 metri. La lettera $x$ indica una misura ancora da decidere, e la formula vale per ogni piattaforma, grande o piccola. Con $x=4$ l'area vale ${{p4|0}}$ metri quadrati. La lezione del giorno spiega che cosa sono espressioni come questa e come si lavora con esse.

## I monomi {#monomi}

Un monomio è il prodotto di un coefficiente numerico e di potenze di lettere con esponenti naturali. Sono monomi $5x^2$, $-3ab$, $\tfrac12x^3y$, e anche un numero da solo, come 7. Non sono monomi $x^{-1}$, perché l'esponente è negativo, né $\sqrt x$, perché l'esponente sarebbe frazionario, né $x+1$, che è una somma.

In un monomio si distinguono il coefficiente, cioè il numero, e la parte letterale, cioè il prodotto delle lettere con i loro esponenti. In $-3x^2y$ il coefficiente è $-3$ e la parte letterale è $x^2y$. Il grado del monomio rispetto a una lettera è l'esponente di quella lettera; il grado complessivo è la somma degli esponenti di tutte le lettere. In $-3x^2y$ il grado rispetto a $x$ è 2, rispetto a $y$ è 1, e il grado complessivo è 3. Un numero diverso da zero è un monomio di grado zero, perché si può pensare moltiplicato per $x^0=1$. Al monomio nullo, cioè allo zero, per convenzione non si attribuisce alcun grado.

Il grado ha spesso un significato concreto. Nel cantiere di Ermanno una lunghezza è di grado 1, un'area di grado 2, un volume di grado 3: il volume di una vasca a base quadrata di lato $x$ e profonda $x$ metri è $x^3$, un monomio di grado tre, e si misura in metri cubi.

## Monomi simili e riduzione {#simili}

Due monomi si dicono simili quando hanno la stessa parte letterale: $3x^2y$ e $-5x^2y$ sono simili, $3x^2y$ e $3xy^2$ no. La somma di monomi simili è ancora un monomio, che ha la stessa parte letterale e come coefficiente la somma dei coefficienti:
$$3x^2y-5x^2y=(3-5)x^2y=-2x^2y.$$
La regola è una conseguenza della proprietà distributiva: si raccoglie la parte letterale comune. Sul cantiere la si vede bene. Due passerelle larghe $x$, una lunga 3 metri e l'altra 2 metri, accostate lungo il lato lungo, formano una passerella larga $x$ e lunga 5 metri: $3x+2x=5x$. Due monomi con parti letterali diverse, come $3x$ e $2y$, si sommano scrivendo $3x+2y$, e la somma resta formata da due termini, così come una passerella larga $x$ e una larga $y$ accostate non formano un rettangolo unico.

## I polinomi {#polinomi}

Un polinomio è una somma di monomi. Dopo aver ridotto i termini simili, i monomi che restano si chiamano termini del polinomio. Il grado di un polinomio è il grado più alto fra i suoi termini non nulli. L'area del pontile, $x^2+4x$, è un polinomio di secondo grado in $x$; il perimetro dello stesso pontile, $2x+2(x+4)$, si riduce a $4x+8$, un polinomio di primo grado. Il termine che non contiene lettere si chiama termine noto, e qui vale 8; il termine di grado massimo si chiama termine direttore, e il suo coefficiente coefficiente direttore.

Un polinomio può contenere più lettere. Una piattaforma rettangolare di lati $x$ e $y$, con una fascia di servizio larga 2 metri lungo il lato $x$, ha area $xy+2x$: un polinomio di secondo grado complessivo, di primo grado rispetto a ciascuna lettera. Quando si parla del grado di un polinomio in più lettere conviene sempre precisare se si intende il grado complessivo o quello rispetto a una lettera, perché i due numeri possono essere diversi.

Un polinomio in una lettera si scrive di solito ordinato secondo le potenze decrescenti, per esempio $2x^3-x^2+5x-7$. Si dice completo se contiene tutte le potenze dalla più alta fino al termine noto; $x^3-1$ non è completo, perché mancano i termini in $x^2$ e in $x$, che si possono pensare con coefficiente zero. Questa abitudine tornerà utile nella divisione e nella regola di Ruffini, dove i coefficienti mancanti vanno scritti esplicitamente.

Un polinomio si valuta sostituendo un numero alla lettera. Con $x=4$ il perimetro del pontile vale $4\cdot4+8=24$ metri, lo stesso risultato che si ottiene sommando i lati: $2\cdot4+2\cdot(4+4)={{pl|0}}$. Il controllo con un valore particolare è il modo più rapido per scoprire un errore in una riduzione. Se le due forme danno valori diversi per un solo numero, sono certamente diverse; se danno lo stesso valore, il controllo non basta a dimostrare che siano uguali per ogni $x$, e serve lo sviluppo completo.

## Somme e differenze di polinomi {#somme}

Ermanno deve scegliere fra due progetti per il nuovo pontile della miniera. Il primo è formato da due piattaforme quadrate di lato $x$ e da una passerella larga $x$ e lunga 6 metri, con area $2x^2+6x$. Il secondo è formato da una piattaforma quadrata di lato $x$, da una passerella larga $x$ e lunga 10 metri e da un pontile di servizio di 12 metri quadrati, con area $x^2+10x+12$. Quale progetto richiede più pannelli? La differenza delle aree si calcola togliendo le parentesi e riducendo i termini simili:
$$(2x^2+6x)-(x^2+10x+12)=2x^2+6x-x^2-10x-12=x^2-4x-12.$$
Il segno meno davanti alla parentesi cambia il segno di tutti i termini al suo interno, ed è il punto in cui avviene la maggior parte degli errori: chi scrive $-x^2+10x+12$ dimentica di cambiare il segno agli ultimi due termini. Il risultato dice che la differenza dipende da $x$. Per $x=8$ vale $64-32-12=20$, e il primo progetto richiede 20 metri quadrati in più; per $x=4$ vale $16-16-12=-12$, e il secondo richiede 12 metri quadrati in più. Il capitolo sulla scomposizione mostrerà che $x^2-4x-12=(x-6)(x+2)$, e quindi che i due progetti si equivalgono esattamente per piattaforme di 6 metri di lato.

## Prodotti e quozienti di monomi {#operazioni}

Per moltiplicare due monomi si moltiplicano i coefficienti e si sommano gli esponenti delle stesse lettere, perché $x^m\cdot x^n=x^{m+n}$:
$$(2x^2y)\cdot(-3xy^3)=-6x^3y^4.$$
Per elevare un monomio a potenza si eleva ciascun fattore: $(-2xy^2)^3=-8x^3y^6$. Il segno del risultato dipende dall'esponente: una potenza dispari di un coefficiente negativo è negativa, una pari è positiva.

Il quoziente richiede attenzione. $6x^3y:(2xy)=3x^2$, purché $x\neq0$ e $y\neq0$. Se l'esponente di una lettera al divisore supera quello al dividendo, il risultato esce dall'insieme dei monomi, come in $x^2:x^3=1/x$, una frazione algebrica, che il capitolo dedicato studia a parte. Un polinomio si moltiplica per un monomio moltiplicando ogni termine: $3x(x^2-2x+5)=3x^3-6x^2+15x$.

Lucilla Arcangeli chiede perché gli esponenti si sommano. Ludovica risponde scrivendo i fattori per esteso: $x^2\cdot x^3=(x\cdot x)\cdot(x\cdot x\cdot x)$, cioè cinque fattori $x$. La regola è un modo rapido di contare.

## Massimo comune divisore e minimo comune multiplo {#mcd}

Un monomio $A$ divide un monomio $B$ se $B=A\cdot C$ per qualche monomio $C$. Il massimo comune divisore di due o più monomi, indicato con MCD, contiene le lettere comuni a tutti, ciascuna con l'esponente minimo con cui compare; il minimo comune multiplo, mcm, contiene tutte le lettere presenti, ciascuna con l'esponente massimo. Per i coefficienti interi si prendono MCD e mcm dei valori assoluti, e per convenzione un coefficiente positivo. Per $8a^2b^3$ e $12ab^2c$:
$$\text{MCD}=4ab^2,\qquad \text{mcm}=24a^2b^3c.$$
La lettera $c$ manca nel MCD, perché non è comune, e compare nel mcm, che deve essere divisibile per entrambi i monomi. La verifica è immediata: $24a^2b^3c:(8a^2b^3)=3c$ e $24a^2b^3c:(12ab^2c)=2ab$, entrambi monomi.

Il MCD serve a raccogliere ciò che i termini di un polinomio hanno in comune, e il mcm a costruire denominatori comuni senza fattori superflui. Gianmaria Tavernari, il magazziniere, li usa ogni settimana senza chiamarli così: le casse di viti arrivano in confezioni da 12 e quelle di bulloni da 18, e il numero minimo di pezzi per avere confezioni intere di entrambi è 36, il mcm.

## Dal testo alla formula {#tradurre}

Ludovica chiude la visita con un esercizio di traduzione, il passaggio più difficile per chi comincia. Ermanno descrive a voce un nuovo pontile: «Una piattaforma quadrata, con due passerelle larghe quanto la piattaforma, una lunga il doppio del lato e l'altra lunga 3 metri, e una pedana di servizio di 2 metri per 2». Lucilla deve scrivere l'area totale. Chiama $x$ il lato della piattaforma e traduce un pezzo alla volta: la piattaforma vale $x^2$; la prima passerella, larga $x$ e lunga $2x$, vale $2x^2$; la seconda, larga $x$ e lunga 3, vale $3x$; la pedana vale 4. Sommando e riducendo i simili:
$$x^2+2x^2+3x+4=3x^2+3x+4.$$
Ermanno controlla con un pontile che ha già costruito, con $x=5$: la formula dà $75+15+4=94$ metri quadrati, e i pannelli usati erano proprio 94.

La traduzione richiede tre decisioni, che Ludovica scrive alla lavagna. Primo, scegliere che cosa indica la lettera e in quale unità. Secondo, tradurre ogni parte separatamente, controllando che ogni termine abbia le dimensioni giuste, qui metri quadrati. Terzo, ridurre e controllare con un caso noto. Un errore in una delle tre fasi produce una formula ordinata e sbagliata, e soltanto il controllo finale lo rivela.

## Che cosa resta {#bilancio}

Monomi e polinomi sono le parole con cui l'algebra descrive misure non ancora decise. Il grado indica il tipo di grandezza; i monomi simili si riducono sommando i coefficienti; i prodotti sommano gli esponenti; MCD e mcm prendono rispettivamente gli esponenti minimi delle lettere comuni e quelli massimi di tutte le lettere. Ermanno chiude la visita con una nota pratica: un giorno del pianeta dura circa {{dh|1}} giorni terrestri, e i suoi operai hanno imparato a controllare ogni formula a inizio turno, sostituendo un numero comodo prima di tagliare il primo pannello.

## Domande di controllo {#controllo}

::: esercizio Il grado giusto [base]
Indica il grado complessivo e il grado rispetto a $x$ di $-4x^3y^2z$ e di $7$. Che grado ha il polinomio $x^4y-3x^2y^4+2$?
>>> soluzione
$-4x^3y^2z$ ha grado complessivo $3+2+1=6$ e grado 3 rispetto a $x$. Il numero 7 ha grado zero. Nel polinomio i termini hanno grado 5, 6 e 0, quindi il polinomio ha grado 6: il grado si legge sul termine di grado massimo, che qui non è il primo scritto.
:::

::: esercizio Ridurre e moltiplicare [base]
Riduci $5a^2b-2ab^2+3a^2b+ab^2$ e calcola $(-3a^2b)^2\cdot2ab$.
>>> soluzione
I termini simili sono $5a^2b$ e $3a^2b$, che danno $8a^2b$, e $-2ab^2$ e $ab^2$, che danno $-ab^2$: il risultato è $8a^2b-ab^2$. Poi $(-3a^2b)^2=9a^4b^2$ e $9a^4b^2\cdot2ab=18a^5b^3$.
:::

::: esercizio MCD e mcm [base]
Trova MCD e mcm di $6x^2y$, $9xy^3$ e $15x^3$.
>>> soluzione
Il MCD contiene soltanto $x$, l'unica lettera comune, con esponente minimo 1, e il coefficiente 3: MCD $=3x$. Il mcm contiene $x^3$ e $y^3$ con coefficiente $\text{mcm}(6,9,15)=90$: mcm $=90x^3y^3$.
:::
