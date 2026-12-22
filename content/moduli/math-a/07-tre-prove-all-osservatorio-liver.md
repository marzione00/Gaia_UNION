---
id: m07
titolo: Tre prove all'osservatorio Liver
sottotitolo: Fra i ruderi dell'osservatorio della prima spedizione, tre dimostrazioni sugli zeri: il teorema del resto e il legame fra zeri e fattori, il limite di n zeri per un polinomio di grado n con il principio di identità che ne segue, e il cambiamento di segno governato dalla parità della molteplicità
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: teorema del resto; zeri di un polinomio; fattorizzazione e zeri; ricostruzione di un polinomio dai suoi zeri; cambiamento di segno e parità della molteplicità; molteplicità di uno zero
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafo «Molteplicità e cambiamento di segno», ed esercizio svolto A.12; capitolo «Algebra», paragrafi sulla divisione fra polinomi e sul teorema del resto
---
## L'osservatorio e le sue tabelle {#osservatorio}

L'Observatorium Liver fu costruito dalla prima spedizione e lasciato quando la colonia {{colonia}} ebbe il proprio. Sotto questa cupola gli astronomi della spedizione misurarono la durata dell'anno, {{year|0}} giorni terrestri, e la distanza del pianeta dalla stella. La cupola è crollata e il telescopio è stato portato alla colonia, ma nell'archivio rimasto in un armadio di metallo ci sono ancora le tabelle delle osservazioni, con colonne di numeri e, in fondo a ogni pagina, un polinomio che le riassume. Graziella Ingrassia porta qui la classe perché quelle tabelle usano tre proprietà dei polinomi che la classe ha applicato senza dimostrarle. Ilde Vaccari, che vuole sempre sapere se un risultato è l'unico possibile, ha una domanda pronta: un polinomio che passa per certi punti è unico?

## Prima prova: il teorema del resto {#resto}

**Enunciato.** Sia $P(x)$ un polinomio e $r$ un numero. Esiste un polinomio $Q(x)$, di grado inferiore di uno a quello di $P$, tale che $P(x)=(x-r)\,Q(x)+P(r)$. In particolare $r$ è uno zero di $P$ se e solo se $x-r$ divide $P(x)$.

**Dimostrazione.** Per ogni intero $k\ge1$ vale l'identità
$$x^k-r^k=(x-r)\left(x^{k-1}+x^{k-2}r+\dots+x\,r^{k-2}+r^{k-1}\right),$$
che si verifica sviluppando il prodotto a destra: i termini intermedi si cancellano a coppie e restano $x^k$ e $-r^k$. Sia $P(x)=a_nx^n+\dots+a_1x+a_0$. Allora
$$P(x)-P(r)=a_n\,(x^n-r^n)+\dots+a_1\,(x-r),$$
perché i termini noti si cancellano. Ogni addendo contiene il fattore $x-r$, e raccogliendolo si ottiene $P(x)-P(r)=(x-r)\,Q(x)$, con $Q$ di grado $n-1$ e coefficiente principale $a_n$. Se $P(r)=0$, allora $P(x)=(x-r)Q(x)$ e $x-r$ divide $P$. Viceversa, se $P(x)=(x-r)\,S(x)$ per qualche polinomio $S$, sostituendo $x=r$ si ottiene $P(r)=0$.

Ilde nota che la dimostrazione costruisce il quoziente, e che la regola di Ruffini ne è il calcolo abbreviato.

## Seconda prova: al più n zeri {#nzeri}

**Enunciato.** Un polinomio di grado $n\ge1$ ha al più $n$ zeri distinti. Più precisamente, la somma delle molteplicità dei suoi zeri non supera $n$.

**Dimostrazione.** Si ragiona per induzione sul grado. Un polinomio di primo grado, $a_1x+a_0$ con $a_1\neq0$, ha un solo zero, $-a_0/a_1$. Si supponga l'enunciato vero per i polinomi di grado $n-1$, e sia $P$ di grado $n$. Se $P$ non ha zeri, l'enunciato vale. Se ha uno zero $r$, per la prima prova $P(x)=(x-r)\,Q(x)$ con $Q$ di grado $n-1$. Un numero $s\neq r$ è uno zero di $P$ se e solo se $(s-r)\,Q(s)=0$, cioè se e solo se $Q(s)=0$, perché $s-r\neq0$. Gli zeri di $P$ sono quindi $r$ e gli zeri di $Q$, che per l'ipotesi induttiva sono al più $n-1$, contati con la molteplicità. In tutto, al più $n$.

**Conseguenza: il principio di identità.** Se due polinomi $P$ e $S$ di grado al più $n$ assumono lo stesso valore in $n+1$ punti distinti, sono lo stesso polinomio. Infatti la differenza $P-S$ ha grado al più $n$ e si annulla in $n+1$ punti: per la seconda prova non può essere un polinomio di grado fra 1 e $n$, né una costante diversa da zero, e quindi è il polinomio nullo.

La risposta alla domanda di Ilde è dunque sì, con una condizione: per $n+1$ punti con ascisse distinte passa al più un polinomio di grado non superiore a $n$. Gli astronomi della spedizione, che riassumevano cinque osservazioni con un polinomio di quarto grado, potevano essere certi che fosse l'unico. Un polinomio di grado più alto, invece, può passare per gli stessi punti in infiniti modi diversi: aggiungendo a $P$ un multiplo del prodotto $(x-x_0)(x-x_1)\cdots(x-x_n)$, che si annulla in tutti i punti dati, i valori nei punti restano gli stessi.

## Terza prova: la parità decide il segno {#parita}

**Enunciato.** Sia $P(x)=(x-a)^m\,Q(x)$, con $m\ge1$ e $Q(a)\neq0$. Se $m$ è dispari, $P$ cambia segno attraversando $a$; se $m$ è pari, $P$ ha lo stesso segno a sinistra e a destra di $a$, in un intorno di $a$.

**Dimostrazione.** Si usa un fatto sui polinomi, che si assume: se un polinomio è diverso da zero in un punto, mantiene lo stesso segno in tutti i punti abbastanza vicini. È una conseguenza della continuità. Poiché $Q(a)\neq0$, esiste un intervallo attorno ad $a$ in cui $Q$ ha sempre il segno di $Q(a)$. In quell'intervallo il segno di $P$ è il prodotto del segno di $Q(a)$ per il segno di $(x-a)^m$. Per $x>a$ la base $x-a$ è positiva, e $(x-a)^m$ è positiva per ogni $m$. Per $x<a$ la base è negativa, e una potenza di un numero negativo è positiva se l'esponente è pari, negativa se è dispari. Quindi, se $m$ è pari, $(x-a)^m$ è positiva da entrambe le parti e $P$ conserva il segno di $Q(a)$; se $m$ è dispari, $(x-a)^m$ cambia segno passando $a$, e lo stesso fa $P$.

Graziella sottolinea l'ipotesi $Q(a)\neq0$: è ciò che garantisce che $m$ sia la molteplicità esatta. Se fosse $Q(a)=0$, il fattore $x-a$ comparirebbe più volte di quanto dichiarato, e la parità andrebbe contata sul numero vero.

## Un'applicazione: costruire dagli zeri {#lagrange}

Ilde chiede come gli astronomi della spedizione trovassero il polinomio per le loro misure. Graziella mostra il metodo per tre punti, che usa proprio gli zeri. Per i punti $(0;1)$, $(1;4)$ e $(2;9)$ si cercano tre polinomi di secondo grado, ciascuno uguale a 1 in uno dei tre punti e a 0 negli altri due. Il primo deve annullarsi in 1 e in 2, quindi è un multiplo di $(x-1)(x-2)$; la costante si sceglie perché valga 1 in 0: $L_0(x)=\tfrac{(x-1)(x-2)}{2}$. Allo stesso modo $L_1(x)=-x(x-2)$ e $L_2(x)=\tfrac{x(x-1)}{2}$. Il polinomio cercato è $1\cdot L_0+4\cdot L_1+9\cdot L_2$, che sviluppato dà $x^2+2x+1=(x+1)^2$. Per il principio di identità è l'unico di grado al più due per quei tre punti. Il metodo porta il nome di Joseph-Louis Lagrange, e funziona per qualunque numero di punti: ogni polinomio della base è costruito dai suoi zeri.

## Le tabelle rilette {#tabelle}

Tornata all'armadio, la classe rilegge una pagina dell'archivio: cinque misure dell'altezza della stella sull'orizzonte, a mezzogiorno, in cinque giorni distanziati di un mese, riassunte da un polinomio di quarto grado. Per il principio di identità, quel polinomio è l'unico di grado non superiore a quattro che passa per le cinque misure. Ilde osserva però che l'unicità riguarda le cinque date e nient'altro: lontano dalle misure il polinomio può allontanarsi molto dal moto reale della stella, che è periodico, mentre un polinomio non lo è mai.

## Che cosa resta {#bilancio}

Il teorema del resto viene da un'identità, $x^k-r^k=(x-r)(\dots)$, applicata a ogni termine del polinomio, e collega gli zeri ai fattori di primo grado. Un polinomio di grado $n\ge1$ ha al più $n$ zeri contati con la molteplicità, per induzione sul grado; ne segue che per $n+1$ punti con ascisse distinte passa al più un polinomio di grado non superiore a $n$. Il segno vicino a uno zero dipende dalla parità della molteplicità, purché il fattore restante non si annulli nello zero. Prima di andarsene Graziella rimette le tabelle nell'armadio, e Ilde si porta via una copia della pagina dei cinque punti.

## Domande di controllo {#controllo}

::: esercizio L'identità per k uguale a tre [avanzato]
Verifica sviluppando che $x^3-r^3=(x-r)(x^2+xr+r^2)$, e usala per scrivere $x^3-8$ come prodotto.
>>> soluzione
$(x-r)(x^2+xr+r^2)=x^3+x^2r+xr^2-rx^2-xr^2-r^3=x^3-r^3$. Con $r=2$: $x^3-8=(x-2)(x^2+2x+4)$.
:::

::: esercizio Due polinomi uguali in tre punti [avanzato]
Due polinomi di secondo grado valgono 1 in $x=0$, 4 in $x=1$ e 9 in $x=2$. Che cosa si può concludere? Esiste un polinomio di terzo grado con gli stessi tre valori?
>>> soluzione
Per il principio di identità sono lo stesso polinomio, $(x+1)^2$. Di terzo grado sì, per esempio $(x+1)^2+x(x-1)(x-2)$, che vale lo stesso nei tre punti.
:::

::: esercizio La molteplicità esatta [avanzato]
Per $P(x)=(x-1)^2(x^2-1)$, qual è la molteplicità di 1? Il grafico attraversa l'asse in 1?
>>> soluzione
$x^2-1=(x-1)(x+1)$, quindi $P=(x-1)^3(x+1)$: la molteplicità di 1 è 3, dispari, e il grafico attraversa l'asse. Con il solo fattore $(x-1)^2$ in vista si sarebbe concluso il contrario.
:::

::: esercizio Un polinomio per tre punti [avanzato]
Trova il polinomio di grado al più due che vale 2 in $x=0$, 0 in $x=1$ e 0 in $x=3$.
>>> soluzione
Gli zeri 1 e 3 danno $P(x)=c\,(x-1)(x-3)$; $P(0)=3c=2$, $c=\tfrac23$. $P(x)=\tfrac23(x-1)(x-3)$.
:::
