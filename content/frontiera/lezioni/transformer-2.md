---
unit: transformer-2
titolo: Meccanismo di attenzione
sottotitolo: Ogni parola fa una domanda e raccoglie risposte dalle altre
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Riferimento di un pronome
«La gatta vide una mela e la mangiò.» Il secondo «la» è una parola di due lettere, e da sola vuol dire quasi nulla. Per capirla bisogna tornare indietro e trovare la mela. In una frase lunga la parola da ritrovare può stare tre righe prima. Come fa una rete a sapere **dove** guardare?
:::

Un filtro guarda sempre alla stessa distanza. Una rete che legge una parola dopo l'altra deve portarsi dietro tutto in una memoria di grandezza fissa. Serve qualcosa di diverso: un collegamento che si forma volta per volta, secondo ciò che le parole **dicono**.

## L'idea in parole {#idea}

::: idea La bacheca della biblioteca
In una biblioteca ogni persona appende tre foglietti. Sul primo scrive che cosa cerca: la **domanda**. Sul secondo di che cosa può parlare: la **chiave**. Il terzo è ciò che ha da dire: il **valore**. Chi cerca confronta la sua domanda con tutte le chiavi. A chi corrisponde bene dà molto ascolto, agli altri poco, e torna a casa con un miscuglio dei loro valori, dosato secondo l'ascolto.
:::

Ogni parola fa tutte e tre le cose insieme, e tutte le parole lo fanno nello stesso momento.

L'analogia ha due limiti.

- I foglietti sono scritti in parole. Domande e chiavi sono file di numeri, e una rete impara da sola una lingua che nessuno ha scelto.
- In biblioteca si sceglie una persona. Qui si ascoltano sempre tutti: l'ascolto dato a chi non c'entra è piccolo, mai zero.

## L'esperimento guidato {#esperimento}

::: previsione Scala delle domande e quote di attenzione
Nel laboratorio la parola «la» cerca una cosa, e dà il $65\%$ del suo ascolto a «mela». Se si moltiplicano tutte le domande per zero, come si distribuisce l'ascolto fra le otto parole?
( ) Va tutto a «mela».
( ) Sparisce: ogni parola riceve zero.
(x) Un ottavo a ciascuna.
( ) Resta sulla parola che chiede.
>>> esito
Con domande nulle tutti i confronti valgono zero, e otto numeri uguali diventano quote uguali: $12{,}5\%$. L'ascolto si può spostare, il totale resta $100\%$. Con domande tre volte più forti «mela» arriva al $99{,}5\%$.
:::

::: laboratorio attenzione
{"vista":"confronto","scelte":[{"nome":"a che cosa si riferisce","testa":"oggetto","chi":"rimando"},{"nome":"chi compie l'azione","testa":"soggetto","chi":"azione"}]}
---
Tocca una riga per scegliere chi chiede. Poi cambia testa, e guarda quali parole restano indifferenti e quali trovano qualcuno.
:::

Qui domande e chiavi sono state scritte a mano, con numeri dal significato dichiarato, per vedere il meccanismo. In una rete vera li trova l'addestramento, e leggerli è molto più difficile.

## Il formalismo {#formalismo}

Un testo di $n$ pezzi è una tabella $X$ con una riga per posto. Tre matrici imparate la trasformano in domande, chiavi e valori: $Q=XW_Q$, $K=XW_K$, $V=XW_V$.

::: lettura L'attenzione, un posto alla volta
{"w":428,"h":206,"items":[{"t":"rect","vuoto":true,"p":[29.0,97,74,30],"c":"force","r":8,"parte":"q"},{"t":"text","p":[66,117],"s":"«la»","size":14.5,"c":"force","parte":"q"},{"t":"text","p":[66,86],"s":"domanda q","size":15,"c":"force","parte":"q"},{"t":"arrow","p":[104,102,172,50],"c":"force","w":1.3599999999999999,"parte":"q"},{"t":"rect","p":[176,27,92,34],"c":"force2","r":6,"vuoto":true,"parte":"k"},{"t":"text","p":[222,49],"s":"la gatta","size":15,"c":"force2","parte":"k"},{"t":"text","p":[300,49],"s":"9%","size":15.5,"c":"ax","parte":"a"},{"t":"arrow","p":[326,44,366,103],"c":"accent","w":1.3599999999999999,"parte":"v"},{"t":"arrow","p":[104,112,172,112],"c":"force","w":1.2,"parte":"q"},{"t":"rect","p":[176,95,92,34],"c":"force2","r":6,"vuoto":true,"parte":"k"},{"t":"text","p":[222,117],"s":"vide","size":15,"c":"force2","parte":"k"},{"t":"text","p":[300,117],"s":"5%","size":15.5,"c":"ax","parte":"a"},{"t":"arrow","p":[326,112,366,112],"c":"accent","w":1.2,"parte":"v"},{"t":"arrow","p":[104,122,172,174],"c":"force","w":4.4399999999999995,"parte":"q"},{"t":"rect","p":[176,163,92,34],"c":"force2","r":6,"vuoto":true,"parte":"k"},{"t":"text","p":[222,185],"s":"una mela","size":15,"c":"force2","parte":"k"},{"t":"text","p":[300,185],"s":"86%","size":15.5,"c":"ax","parte":"a"},{"t":"arrow","p":[326,180,366,121],"c":"accent","w":4.4399999999999995,"parte":"v"},{"t":"text","p":[222,18],"s":"chiavi k","size":15,"c":"force2","parte":"k"},{"t":"text","p":[300,18],"s":"pesi","size":15,"c":"ax","parte":"a"},{"t":"circle","p":[386,112,17],"c":"accent","vuoto":true,"w":2.4,"parte":"v"},{"t":"text","p":[386,119],"s":"+","size":22,"c":"accent","parte":"v"},{"t":"text","p":[386,152],"s":"valori v","size":15,"c":"accent","parte":"v"}]}
---
Il posto $i$ confronta la sua domanda $q_i$ con ogni chiave $k_j$. La softmax trasforma i confronti in quote, e le quote pesano i valori.

$$\parte{a}{\alpha_{ij}}=\frac{e^{\parte{q}{q_i}\cdot\parte{k}{k_j}/\sqrt d}}{\sum_le^{q_i\cdot k_l/\sqrt d}},\qquad y_i=\sum_j\alpha_{ij}\,\parte{v}{v_j}$$

[q] domanda : che cosa cerca il posto $i$
[k] chiave : come si presenta il posto $j$ a chi lo confronta
[a] peso : la quota di ascolto; in ogni riga le quote sommano a $1$
[v] valore : ciò che il posto $j$ consegna; il risultato è una media dei valori
:::

In una riga sola, per tutti i posti insieme:

$$\text{Attenzione}(Q,K,V)=\text{softmax}\Big(\frac{QK^{\mathsf T}}{\sqrt d}\Big)V.$$

$QK^{\mathsf T}$ è una tabella $n\times n$ con un confronto per ogni coppia di posti, e $d$ è la lunghezza delle chiavi.

**Perché dividere per $\sqrt d$.** Con numeri di grandezza ordinaria un prodotto fra due file lunghe $d$ ha valori tipici intorno a $\sqrt d$. Senza la divisione, con file lunghe la softmax darebbe quasi tutto a un posto solo, e il suo gradiente si spegnerebbe.

**Guardare soltanto indietro.** Un modello che scrive prevede la parola seguente, e le parole dopo sono la risposta: vederle sarebbe barare. Prima della softmax si mette $-\infty$ in tutte le caselle con $j>i$, e le loro quote diventano zero. È la **maschera**.

::: legge Equivarianza per permutazioni
Senza maschera e senza segno del posto, se si scambiano due righe di $X$ si scambiano le stesse due righe del risultato, e tutto il resto rimane uguale. Si dice che l'attenzione è **equivariante per permutazioni**.
:::

**Che cosa costa.** I confronti sono $n^2$: raddoppiare il testo quadruplica il lavoro. In cambio due parole qualsiasi distano **un** passo solo, e tutti i conti si possono fare insieme, senza aspettare la parola precedente.

::: approfondimento Origine del meccanismo di attenzione
Nel $2014$ le reti traducevano leggendo tutta la frase e comprimendola in una sola fila di numeri, da cui poi ricavavano la traduzione. Con le frasi lunghe si perdevano. Dzmitry Bahdanau, Kyunghyun Cho e Yoshua Bengio lasciarono che, a ogni parola scritta, la rete tornasse a guardare tutta la frase di partenza, pesandone i posti. Funzionò, e la tabella dei pesi mostrava quasi da sola quale parola traduceva quale. Nel $2017$ otto ricercatori proposero di tenere **soltanto** l'attenzione, eliminando la lettura in fila: l'articolo si intitolava «Attention Is All You Need», e la rete si chiamava *transformer*.
:::

## Le dimostrazioni {#dimostrazione}

**La grandezza di un confronto.** Siano $q$ e $k$ file di $d$ numeri indipendenti, di media $0$ e varianza $1$. Ogni prodotto $q_rk_r$ ha media $0$ e varianza $\mathbb E[q_r^2]\,\mathbb E[k_r^2]=1$. La somma di $d$ termini indipendenti ha varianza $d$, quindi ampiezza tipica $\sqrt d$. Dopo la divisione la varianza è $1$, qualunque sia $d$. $\square$

**Una softmax satura non impara.** Per $p=\text{softmax}(z)$ si ha $\tfrac{\partial p_i}{\partial z_j}=p_i([i=j]-p_j)$. Se una quota è vicina a $1$ e le altre a $0$, tutti questi prodotti sono vicini a zero: il gradiente si ferma lì. $\square$

**Scambiare le righe.** Sia $S$ una matrice che riordina i posti, con $S^{\mathsf T}S=I$. Da $SX$ si ottengono $SQ$, $SK$, $SV$. La tabella dei confronti diventa $SQK^{\mathsf T}S^{\mathsf T}$, e la softmax, che lavora riga per riga, segue gli stessi scambi. Il risultato è $S\alpha S^{\mathsf T}SV=S\,\alpha V$. $\square$

**La maschera.** $e^{-\infty}=0$: i posti vietati spariscono dal numeratore e dal denominatore, e le quote dei posti permessi sommano ancora a $1$. L'uscita al posto $i$ dipende soltanto dalle righe fino a $i$: durante l'addestramento un testo di $n$ pezzi offre $n$ esercizi in una passata sola. $\square$

## Esempi svolti {#esempi}

::: esempio Attenzione di un pronome calcolata a mano
La domanda di «la» è $(0;4)$. Le chiavi sono $(0;1)$ per «mela», $(0;0{,}2)$ per «gatta», $(0;0{,}3)$ per «la» stesso e zero per le altre cinque parole. Con $d=2$, quanto ascolto riceve «mela»?

**I confronti.** Divisi per $\sqrt2$: $\tfrac4{\sqrt2}=2{,}83$; $\tfrac{0{,}8}{\sqrt2}=0{,}57$; $\tfrac{1{,}2}{\sqrt2}=0{,}85$; zero per le altre.

**Le quote.** Gli esponenziali sono $16{,}9$; $1{,}76$; $2{,}34$; e cinque volte $1$. La somma è $26{,}0$, quindi $\tfrac{16{,}9}{26{,}0}\approx 65\%$.

**La lettura.** Anche con una corrispondenza netta un terzo dell'ascolto si disperde. Una rete addestrata impara a usare domande più forti dove serve.
:::

::: esempio Attenzione su due posizioni
Le chiavi sono $k_1=(1,0)$ e $k_2=(1,1)$, i valori $v_1=10$ e $v_2=20$. Senza dividere per $\sqrt d$, che cosa ottengono le domande $(1,0)$, $(0,1)$ e $(0,5)$?

**La prima.** Confronti $1$ e $1$: metà e metà, risultato $15$.

**La seconda.** $0$ e $1$: quote $\tfrac1{1+e}=0{,}269$ e $0{,}731$, risultato $17{,}3$.

**La terza.** $0$ e $5$: quote $0{,}007$ e $0{,}993$, risultato $19{,}9$.

**La lettura.** Il risultato sta sempre fra $10$ e $20$: l'attenzione fa medie, e per ottenere qualcosa di nuovo servono gli strati densi che la seguono.
:::

::: esempio Costo quadratico nella lunghezza
Un modello legge $1000$ pezzi in un decimo di secondo, quasi tutto speso nei confronti. Quanto impiega con $8000$? Quanta memoria serve per una tabella dei pesi, con quattro byte per numero?

**Il tempo.** Otto volte i pezzi, sessantaquattro volte i confronti: $6{,}4$ secondi.

**La memoria.** $8000^2\cdot4=256$ milioni di byte, per ogni testa di ogni strato.

**La lettura.** Leggere testi lunghi è un problema di ingegneria a sé, con metodi che evitano di conservare la tabella intera o confrontano soltanto alcune coppie.
:::

```python Una testa che ritrova una parola
from math import exp, sqrt

frase = "la gatta vide una mela e la mangiò".split()
cosa = {"mela": 1.0, "gatta": 0.2}
rimando = 6

def quote(z):
    e = [exp(v - max(z)) for v in z]
    return [v / sum(e) for v in e]

def ascolto(forza, d=2):
    q = [0, 4 * forza]
    z = []
    for i, w in enumerate(frase):
        k = [0, 0.3 if i == rimando else cosa.get(w, 0)]
        z.append(sum(a * b for a, b in zip(q, k)) / sqrt(d))
    return quote(z)

for forza in (0, 1, 3):
    p = ascolto(forza)
    print(forza, " ".join(f"{w}:{v:.3f}" for w, v in zip(frase, p)))
>>> uscita
0 la:0.125 gatta:0.125 vide:0.125 una:0.125 mela:0.125 e:0.125 la:0.125 mangiò:0.125
1 la:0.038 gatta:0.068 vide:0.038 una:0.038 mela:0.650 e:0.038 la:0.090 mangiò:0.038
3 la:0.000 gatta:0.001 vide:0.000 una:0.000 mela:0.995 e:0.000 la:0.003 mangiò:0.000
```

Tre forze della stessa domanda: indifferenza, preferenza, scelta quasi netta. La forma del conto è sempre la stessa.

## Gli errori tipici {#errori}

::: errore Pesi di attenzione letti come spiegazione
Un peso alto dice da dove è arrivata l'informazione in **quella** testa. Quanto quell'informazione abbia deciso la risposta finale è un'altra domanda, perché dopo ci sono altre teste, altri strati e le scorciatoie.
:::

::: errore Maschera causale omessa
Senza maschera l'addestramento sembra un miracolo: la perdita crolla in pochi minuti. La rete copia la parola seguente, che ha sotto gli occhi. Quando poi deve scrivere da sola, quella parola manca, e il risultato è disastroso.
:::

::: errore Softmax applicata alle colonne
Le quote devono sommare a uno lungo la riga di chi **chiede**. Se si normalizza lungo le colonne, un posto molto richiesto divide la sua voce fra tutti, e chi chiede può ritrovarsi con un totale qualunque.
:::

## Esercizi {#esercizi}

::: esercizio Quote da tre punteggi [base]
I confronti di una domanda con tre chiavi, già divisi per $\sqrt d$, sono $\ln6$, $\ln3$ e $0$. Trova le quote e il risultato se i valori sono $5$, $10$, $20$.
>>> soluzione
**Le quote.** $6$, $3$, $1$ su $10$: $0{,}6$; $0{,}3$; $0{,}1$.
---
**Il risultato.** $3+3+2=8$.
:::

::: esercizio Dimensioni delle matrici di attenzione [base]
Un testo ha $12$ pezzi con righe di $64$ numeri. Domande, chiavi e valori sono lunghi $16$. Che misure hanno $W_Q$, $Q$, $QK^{\mathsf T}$ e il risultato? Quanti pesi hanno le tre matrici?
>>> soluzione
**Le misure.** $64\times16$; $12\times16$; $12\times12$; $12\times16$.
---
**I pesi.** $3\cdot64\cdot16=3072$, senza traccia della lunghezza del testo: la stessa testa legge dodici pezzi o dodicimila.
:::

::: esercizio Attenzione alla posizione precedente [medio]
Vuoi una testa che dia quasi tutto l'ascolto al posto precedente, qualunque sia la parola. Che cosa devono contenere domande e chiavi? Perché bastano i segni del posto?
>>> soluzione
**Le chiavi** riportano il segno del proprio posto, $k_j=P_j$. **Le domande** il segno del posto prima, moltiplicato per una forza: $q_i=cP_{i-1}$.
---
**Perché funziona.** $P_{i-1}\cdot P_j$ è massimo per $j=i-1$, perché con i segni a onde dipende solo dalla distanza ed è più grande a distanza zero.
---
**Si può imparare**: passare da $P_i$ a $P_{i-1}$ è una rotazione, cioè una matrice fissa, che $W_Q$ può contenere.
:::

::: esercizio Memoria di una rete ricorrente e attenzione [medio]
Una rete che legge in fila riassume tutto in una memoria di $512$ numeri. Un testo ha $2000$ pezzi con righe di $512$ numeri. Quante volte deve comprimere? Con l'attenzione, che cosa resta disponibile, e a quale prezzo in confronti?
>>> soluzione
**La compressione.** Da $2000\cdot512$ numeri a $512$: duemila volte.
---
**Con l'attenzione** restano tutte le righe, e ogni posto pesca da quelle che gli servono.
---
**Il prezzo.** $2000^2=4$ milioni di confronti, circa la metà con la maschera: $\tfrac{2000\cdot2001}2\approx 2$ milioni.
:::

::: esercizio Attenzione e regressione a kernel [avanzato]
Hai $n$ esempi $(x_j,y_j)$ e un punto nuovo $x$. Prendi come domanda $x$, come chiavi gli $x_j$, come valori gli $y_j$, e come confronto $-\tfrac{(x-x_j)^2}{2h^2}$ al posto del prodotto. Che cosa calcola l'attenzione? Che ruolo ha $h$? Che cosa cambia quando domande e chiavi si imparano?
>>> soluzione
**Il conto.** $\sum_j\tfrac{e^{-(x-x_j)^2/2h^2}}{\sum_le^{-(x-x_l)^2/2h^2}}\,y_j$: una media degli $y_j$, pesata con una campana attorno a $x$.
---
**Il ruolo di $h$.** Con $h$ piccolo conta soltanto l'esempio più vicino, con $h$ grande tutti allo stesso modo: è l'inverso della forza delle domande.
---
**Imparando** domande e chiavi si impara **che cosa vuol dire vicino**: due posti possono essere vicini perché una parola rimanda all'altra, anche se le parole sono diversissime.
:::

## Hai capito? {#domande}

::: domanda Somma delle quote di attenzione
Le chiavi di una frase sono tutte lontane dalla domanda di una parola: i confronti sono molto negativi e quasi uguali. Che cosa riceve?
( ) Zero: nessuno risponde. | Le quote sommano sempre a uno, anche fra risposte cattive.
( ) Il valore della parola più vicina nel testo. | La distanza conta solo se è scritta nelle domande e nelle chiavi.
(x) Circa la media di tutti i valori. | Contano le differenze fra i confronti, e qui sono quasi nulle.
:::

::: domanda Parametri e memoria con un testo doppio
Un testo passa da $500$ a $1000$ pezzi. Che cosa succede ai pesi da imparare e ai confronti da fare?
( ) I pesi quadruplicano, i confronti restano uguali. | È il contrario.
(x) I pesi restano uguali, i confronti quadruplicano. | Le matrici trasformano una riga alla volta; le coppie crescono con il quadrato.
( ) Raddoppiano entrambi. | Le matrici ignorano la lunghezza del testo, e i confronti sono coppie.
:::

::: domanda Funzione della maschera causale
In un modello che scrive, ogni posto può guardare soltanto sé stesso e quelli prima. Perché?
( ) Per risparmiare metà dei conti. | È un vantaggio secondario.
( ) Perché le parole seguenti sono meno importanti. | Per capire una frase sono utilissime, e chi classifica testi le usa.
(x) Perché deve imparare a prevedere ciò che viene dopo. | Vedendo la risposta imparerebbe soltanto a copiarla.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Ogni posto ha una domanda, una chiave e un valore, ricavati dalla sua riga con tre matrici imparate.
- I confronti fra domande e chiavi diventano quote con la softmax, e le quote pesano i valori.
- La divisione per $\sqrt d$ tiene i confronti in una zona in cui si può imparare.
- Due parole qualsiasi sono a un passo; in cambio i confronti crescono con il quadrato del testo.
:::

**Prima di questa lezione**: [Token e vettori delle parole](unit:transformer-1); [Classificazione a più classi](unit:classificazione-4).

**Dopo questa lezione**: [Architettura a blocchi](unit:transformer-3).

**Per approfondire**: A. Vaswani e altri, «Attention Is All You Need», 2017; D. Bahdanau, K. Cho, Y. Bengio, «Neural Machine Translation by Jointly Learning to Align and Translate», 2014.
