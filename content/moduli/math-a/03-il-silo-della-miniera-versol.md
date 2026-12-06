---
id: m03
titolo: Il silo della miniera Versol
sottotitolo: Capitolo di campo nella miniera di rame e di ferro, dove un silo da sessanta metri cubi chiede un'equazione di terzo grado, per imparare il criterio delle radici razionali e la sua dimostrazione, i fattori quadratici irriducibili e il teorema fondamentale dell'algebra, la regola dei segni di Cartesio con i suoi limiti, le cancellazioni che lasciano punti esclusi e le disequazioni fratte
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:miniera
concetti: criterio delle radici razionali; fattori quadratici irriducibili; teorema fondamentale dell'algebra; regola dei segni di Cartesio; frazioni algebriche e dominio; cancellazioni e punti esclusi; disequazioni fratte
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafi «Radici razionali e fattori quadratici», con il sottoparagrafo «Un criterio da usare entro i suoi limiti», «Cancellazioni e punti esclusi» e «Un problema che riunisce i collegamenti», ed esercizi svolti A.03, A.04, A.05, A.07, A.08 e A.11
---
## Un silo da sessanta metri cubi {#silo}

Nella Miniera Versol quattro persone estraggono minerale di rame e di ferro, e un rover porta il carico alla colonia {{colonia}}, a 1,3 km. Orsola Zanetti, la responsabile, deve costruire un nuovo silo per il minerale frantumato, a forma di parallelepipedo, con le tre dimensioni in metri che differiscono di uno: $x$, $x+1$ e $x+2$, perché le lamiere disponibili hanno quei formati. Il silo deve contenere 60 m³. Graziella Ingrassia porta la classe in miniera e scrive l'equazione:
$$x(x+1)(x+2)=60,\qquad x^3+3x^2+2x-60=0.$$
Ilde Vaccari chiede subito se la soluzione esista e se sia una sola: per Orsola la domanda è pratica, perché due soluzioni diverse significherebbero due silos possibili da confrontare.

## Quante radici positive {#cartesio}

La regola dei segni di Cartesio dà una prima risposta. Scritti i coefficienti non nulli in ordine di grado decrescente, si contano le variazioni di segno fra un coefficiente e il successivo. Il numero delle radici reali positive, contate con la loro molteplicità, è uguale al numero delle variazioni oppure è minore di esso di un numero pari. La regola si assume qui senza dimostrazione.

Per $x^3+3x^2+2x-60$ i segni sono $+$, $+$, $+$, $-$: una sola variazione. Le radici positive sono quindi esattamente una, perché togliere un numero pari da 1 darebbe un numero negativo. Il silo ha una e una sola soluzione con $x>0$.

## I candidati razionali {#razionali}

Per trovarla, Graziella introduce il criterio delle radici razionali. Per un polinomio a coefficienti interi $a_nx^n+\dots+a_1x+a_0$, con $a_n\neq0$, una radice razionale $p/q$ scritta ai minimi termini, con $q>0$, deve avere il numeratore $p$ divisore del termine noto $a_0$ e il denominatore $q$ divisore del coefficiente principale $a_n$.

La dimostrazione è breve. Sostituendo $p/q$ e moltiplicando per $q^n$ si ottiene
$$a_np^n+a_{n-1}p^{n-1}q+\dots+a_1pq^{n-1}+a_0q^n=0.$$
Tutti i termini tranne l'ultimo contengono il fattore $p$; isolando l'ultimo, $a_0q^n$ è uguale a una somma di multipli di $p$, e quindi $p$ divide $a_0q^n$. Poiché $p$ e $q$ non hanno fattori primi comuni, $p$ divide $a_0$. Isolando invece il primo termine, allo stesso modo $q$ divide $a_np^n$, e quindi $a_n$.

Per il silo il coefficiente principale è 1, e i candidati sono gli interi che dividono 60, positivi per Cartesio: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60. Ilde prova con la regola di Ruffini, che calcola il valore come resto. Con 2 il resto è $-36$; con 3:

| | 1 | 3 | 2 | $-60$ |
|---|---|---|---|---|
| $r=3$ | | 3 | 18 | 60 |
| | 1 | 6 | 20 | 0 |

Il resto è zero: $x=3$ è la radice, e il silo misura 3 m per 4 m per 5 m. Infatti $3\cdot4\cdot5=60$.

## Il fattore che resta {#quadratico}

La divisione dà anche il quoziente: $x^3+3x^2+2x-60=(x-3)(x^2+6x+20)$. Il fattore quadratico ha discriminante $36-80=-44$, negativo, e quindi il fattore resta diverso da zero per ogni numero reale; è irriducibile nei reali. L'equazione ha la sola radice reale 3, e la scomposizione nei reali è completa.

Graziella collega il risultato a un teorema generale, che si assume: ogni polinomio non nullo a coefficienti reali si scompone, a meno di una costante, in fattori di primo grado e fattori di secondo grado irriducibili. Discende dal teorema fondamentale dell'algebra, secondo cui un polinomio di grado $n$ ha esattamente $n$ radici complesse contate con la molteplicità; per coefficienti reali le radici complesse non reali compaiono in coppie coniugate, e ogni coppia dà un fattore quadratico reale. Per usare il criterio bastano i numeri reali: una quadratica con discriminante negativo resta indivisibile in fattori reali di primo grado.

Un esempio della stessa dispensa: $x^4-1=(x^2-1)(x^2+1)=(x-1)(x+1)(x^2+1)$. Nei reali la scomposizione termina qui, perché $x^2+1\ge1$ per ogni $x$. Per il segno di $x^4-1$ basta il segno di $(x-1)(x+1)$.

## Un silo con due vincoli {#vincoli}

Il silo deve contenere almeno 60 m³, e la sua base, $x(x+1)$ metri quadrati, deve stare sul piazzale, dove restano al più 15 m² liberi. La prima condizione è $x^3+3x^2+2x-60\ge0$, cioè $(x-3)(x^2+6x+20)\ge0$. Il fattore quadratico è sempre positivo, e il segno del prodotto è quello di $x-3$: la condizione equivale a $x\ge3$. Un fattore irriducibile, sempre positivo, si può ignorare nella tabella dei segni, purché si ricordi che è positivo. La seconda condizione è $x^2+x-15\le0$; le radici della quadratica sono $\tfrac{-1\pm\sqrt{61}}2$, e quella positiva vale circa 3,41. Insieme, con $x>0$, le due condizioni danno $3\le x\le3{,}41$. Orsola sceglie $x=3$, il silo più piccolo che basta, con una base di 12 m² e tre metri quadrati di margine sul piazzale.

## Quando il coefficiente principale non è 1 {#coefficiente}

Orsola propone un secondo problema, legato al dosaggio di un reagente per la flottazione del rame, che porta all'equazione $2x^3-3x^2-8x+12=0$. I candidati razionali hanno numeratore che divide 12 e denominatore che divide 2: $\pm1,\pm2,\pm3,\pm4,\pm6,\pm12,\pm\tfrac12,\pm\tfrac32$. Prima di provarli tutti, Ilde tenta un raccoglimento parziale: $x^2(2x-3)-4(2x-3)=(2x-3)(x^2-4)=(2x-3)(x-2)(x+2)$. Le radici sono $\tfrac32$, 2 e $-2$, tutte fra i candidati, come il criterio prevedeva.

Il criterio restringe la ricerca, e può anche lasciare a mani vuote. Per $3x^3+x-2$ i candidati sono $\pm1,\pm2,\pm\tfrac13,\pm\tfrac23$. Per i negativi tutti i termini sono negativi, e il polinomio non si annulla; per i positivi $P(1)=2$, $P(2)=24$, $P(\tfrac13)=-\tfrac{14}9$, $P(\tfrac23)=-\tfrac49$. Nessun candidato è una radice, e il polinomio non ha radici razionali. Una radice reale esiste comunque, fra $\tfrac23$ e 1, dove il segno cambia: è irrazionale.

## Altri silos, altre radici {#altri}

Orsola chiede che cosa succederebbe con un silo più grande. Con 120 m³ l'equazione diventa $x^3+3x^2+2x-120=0$; Cartesio garantisce ancora una sola radice positiva, e fra i divisori di 120 il 4 funziona: $4\cdot5\cdot6=120$. Il quoziente $x^2+7x+30$ ha discriminante $49-120<0$, e la scomposizione è di nuovo completa. Con 100 m³, invece, la radice positiva sta fra 3 e 4, perché il volume $x(x+1)(x+2)$ cresce con $x$ e vale 60 per $x=3$ e 120 per $x=4$. Nessun divisore di 100 cade fra 3 e 4, e quindi la radice è irrazionale: le lamiere andranno tagliate su misura, con un valore approssimato.

Ilde nota che il criterio richiede coefficienti interi. Il profilo del fondale del porto, $-\tfrac12x^3+\tfrac32x-1$, ha coefficienti frazionari, ma moltiplicandolo per $-2$ si ottiene $x^3-3x+2$, con gli stessi zeri: i candidati sono $\pm1$ e $\pm2$, e sono proprio gli zeri trovati con Ruffini. Con coefficienti decimali si moltiplica per una potenza di dieci, e il criterio torna utilizzabile, anche se i candidati possono diventare molti.

## I limiti della regola di Cartesio {#limiti}

Ilde chiede se la regola di Cartesio basti sempre. Per $x^3-2x+1$ i coefficienti diversi da zero hanno segni $+$, $-$, $+$, con due variazioni: le radici positive possono essere due oppure zero. La regola lascia aperta la scelta. Poiché $P(1)=0$, Ruffini dà $P(x)=(x-1)(x^2+x-1)$, e le altre radici sono $\tfrac{-1\pm\sqrt5}2$, una positiva e una negativa: in questo caso le radici positive sono due. Per $x^2-x+1$, invece, le variazioni sono ancora due, ma il discriminante è $-3$, e le radici positive sono zero. La regola fornisce possibilità compatibili; il calcolo decide quale si realizza.

## Una cancellazione e un punto escluso {#cancellazione}

Orsola usa una tabella in cui compare il rapporto $f(x)=\dfrac{x^2-1}{x-1}$, dove $x$ è un indice di produzione. Ilde semplifica: $x^2-1=(x-1)(x+1)$, e per $x\neq1$ si ha $f(x)=x+1$. Graziella insiste sul «per $x\neq1$». La frazione non è definita in $x=1$, dove il denominatore si annulla, e il grafico di $f$ è la retta $y=x+1$ privata del punto $(1;2)$. La funzione $g(x)=x+1$, definita su tutti i reali, riempie quel punto, ed è una funzione diversa, perché ha un dominio diverso.

La differenza decide le equazioni. L'equazione $g(x)=2$ ha la soluzione $x=1$; l'equazione $f(x)=2$ non ne ha, perché l'unico candidato è proprio il punto escluso. Una cancellazione corretta, accompagnata da un dominio dimenticato, cambia la risposta.

## Una disequazione fratta {#fratta}

L'ultimo problema riunisce tutto. Si studia il segno di
$$H(x)=\frac{(x-1)^2(x+2)}{(x-1)(x-3)}.$$
Il dominio esclude 1 e 3, dove il denominatore si annulla. Sul dominio si può semplificare un fattore $x-1$: $H(x)=\dfrac{(x-1)(x+2)}{x-3}$. I punti critici sono $-2$, 1 e 3. La tabella dei segni dà: negativo per $x<-2$, positivo fra $-2$ e 1, negativo fra 1 e 3, positivo per $x>3$. Lo zero $-2$ appartiene al dominio; 1 è escluso, anche se il numeratore originale vi si annulla due volte. Quindi
$$H(x)\ge0\iff x\in[-2;1)\cup(3;+\infty).$$
Ilde osserva che la molteplicità del numeratore, prima della cancellazione, avrebbe suggerito un contatto senza cambiamento di segno in 1; dopo la cancellazione il fattore rimasto è semplice, e il segno cambia. Contano i fattori di numeratore e denominatore insieme, e il dominio.

## Che cosa resta {#bilancio}

Le radici razionali di un polinomio a coefficienti interi hanno il numeratore che divide il termine noto e il denominatore che divide il coefficiente principale; il criterio restringe i candidati e può non trovarne. La regola di Cartesio limita il numero delle radici positive senza dire quante sono esattamente. Nei reali ogni polinomio si scompone in fattori di primo grado e quadratici irriducibili, riconoscibili dal discriminante negativo. Una frazione algebrica ha un dominio, e semplificarla lascia i punti esclusi; un'equazione o una disequazione fratta va risolta tenendone conto. Il silo di Orsola misura 3 m per 4 m per 5 m.

## Domande di controllo {#controllo}

::: esercizio Candidati razionali [avanzato]
Elenca i candidati razionali per $2x^3+x^2-5x+2$ e trova le radici.
>>> soluzione
Numeratori che dividono 2, denominatori che dividono 2: $\pm1,\pm2,\pm\tfrac12$. $P(1)=2+1-5+2=0$. Ruffini dà $2x^2+3x-2=(2x-1)(x+2)$. Radici 1, $\tfrac12$ e $-2$.
:::

::: esercizio Un'equazione fratta [avanzato]
Risolvi $\dfrac{x^2-4}{x-2}=4$.
>>> soluzione
Dominio $x\neq2$. Sul dominio la frazione vale $x+2$, e $x+2=4$ darebbe $x=2$, escluso. L'equazione non ha soluzioni.
:::

::: esercizio Cartesio e il segno negativo [avanzato]
Applica la regola di Cartesio a $P(x)=x^3+3x^2+2x-60$ e a $P(-x)$, e conta le possibili radici negative.
>>> soluzione
$P(-x)=-x^3+3x^2-2x-60$, con segni $-$, $+$, $-$, $-$: due variazioni, quindi due radici negative o nessuna. Il fattore $x^2+6x+20$ ha discriminante negativo: le radici negative sono zero.
:::

::: esercizio Un silo da 210 metri cubi [avanzato]
Un silo con dimensioni $x$, $x+1$ e $x+2$ metri deve contenere 210 m³. Scrivi l'equazione, trova la radice positiva fra i divisori del termine noto e verifica con il discriminante che non ci sono altre radici reali.
>>> soluzione
$x^3+3x^2+2x-210=0$. Con $x=5$: $5\cdot6\cdot7=210$. Ruffini dà il quoziente $x^2+8x+42$, con discriminante $64-168<0$: la sola radice reale è 5.
:::
