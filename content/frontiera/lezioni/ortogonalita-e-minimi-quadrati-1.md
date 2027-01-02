---
unit: ortogonalita-e-minimi-quadrati-1
titolo: Proiezione ortogonale
sottotitolo: Angoli retti, distanze minime e che cosa fare quando un sistema è impossibile
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Misure ripetute e valore migliore
Un oggetto viene pesato tre volte con una bilancia sensibile: $20{,}1$, $19{,}8$, $20{,}4$ grammi. Il peso è uno solo, quindi il sistema $x=20{,}1$, $x=19{,}8$, $x=20{,}4$ è impossibile. Eppure tutti direbbero che il peso è circa $20{,}1$. Con quale regola si passa da tre equazioni incompatibili a una risposta ragionevole?
:::

Con i dati reali l'incompatibilità è la norma: ci sono più misure che incognite, e ogni misura porta il suo errore. L'algebra dei sistemi risponde «nessuna soluzione» e si ferma. La geometria suggerisce un passo ulteriore: tra tutti i risultati che il modello può produrre, si prende quello **più vicino** ai dati. Trovare il punto più vicino richiede un ingrediente che finora è mancato, la misura delle distanze e degli angoli.

## L'idea in parole {#idea}

::: idea Il più vicino sta ai piedi della perpendicolare
Per raggiungere una strada diritta nel minor cammino possibile ci si muove ad angolo retto. Lo stesso vale per il punto di una retta, di un piano o di un sottospazio qualsiasi più vicino a un vettore dato: è il piede della perpendicolare. L'errore che resta è perpendicolare a tutto ciò che si poteva usare, quindi nessuna correzione può ridurlo ancora.
:::

Un lampadario appeso a un soffitto dà l'immagine completa. Il punto del pavimento più vicino alla lampada è quello esattamente sotto. Chi vi si trova può muoversi sul pavimento in ogni direzione, e in ogni direzione si allontana.

L'analogia ha due limiti.

- Il pavimento ha due dimensioni e la stanza tre. Con mille misure il «pavimento» può avere cinque dimensioni dentro uno spazio che ne ha mille, e l'angolo retto va definito con un calcolo.
- La distanza della stanza è quella del metro. Quando le misure hanno precisioni diverse conviene pesarle, e «vicino» cambia significato.

## L'esperimento guidato {#esperimento}

::: previsione Piede della perpendicolare
Sulla retta generata da $\vect{a}=(3,1)$ si cerca il punto più vicino a $\vect{b}=(2,4)$. Per quale $t$ il punto $t\,\vect{a}$ è quello cercato?
( ) $t=\tfrac23$, per avere la stessa ascissa di $\vect{b}$.
(x) $t=1$
( ) $t=4$, per avere la stessa ordinata.
( ) $t=\sqrt2$, per avere la stessa lunghezza.
>>> esito
Con $t=1$ l'errore è $(2,4)-(3,1)=(-1,3)$, e la somma dei prodotti delle componenti con $(3,1)$ è $-3+3=0$: errore e retta sono perpendicolari. Ogni altro $t$ dà una distanza maggiore. Per $t=\tfrac23$, per esempio, l'errore è $\left(0,\tfrac{10}3\right)$, lungo $3{,}33$, mentre il minimo è $\sqrt{10}\approx 3{,}16$.
:::

::: laboratorio minimi
{"vista":"proiezione","a":[3,1],"b":[2,4],"t":0.4}
---
Muovi $t$ e osserva il segmento dell'errore. Cerca il valore che lo rende più corto e controlla l'angolo con la retta. Poi sposta $\vect{b}$ e prova a prevedere il nuovo $t$ prima di cercarlo.
:::

Avvicinandosi al valore giusto la distanza cambia pochissimo: con $t=0{,}9$ è già $3{,}18$, contro $3{,}16$. Accade sempre attorno a un minimo, e ha una conseguenza pratica: guardare la distanza permette di trovare il punto con poca precisione, guardare l'angolo retto lo individua con molta. Per questo i calcoli usano la condizione di perpendicolarità al posto della ricerca del minimo.

## Il formalismo {#formalismo}

Il teorema di Pitagora misura le lunghezze: $\lVert\vect{x}\rVert=\sqrt{x_1^2+\dots+x_n^2}$. Per gli angoli serve il prodotto scalare.

::: definizione Prodotto scalare e perpendicolarità
Il **prodotto scalare** di $\vect{u}$ e $\vect{v}$ in $\mathbb{R}^n$ è $\vect{u}\cdot\vect{v}=u_1v_1+\dots+u_nv_n$. I due vettori sono **ortogonali**, cioè perpendicolari, quando $\vect{u}\cdot\vect{v}=0$.
:::

Si ha $\vect{u}\cdot\vect{u}=\lVert\vect{u}\rVert^2$, e il segno del prodotto dice se l'angolo è acuto (positivo), retto (zero) o ottuso (negativo).

::: legge Proiezione su una retta
Il punto della retta generata da $\vect{a}\neq\vect{0}$ più vicino a $\vect{b}$ è $\hat{\vect{b}}=\hat t\,\vect{a}$ con $\hat t=\dfrac{\vect{a}\cdot\vect{b}}{\vect{a}\cdot\vect{a}}$. L'errore $\vect{b}-\hat{\vect{b}}$ è ortogonale ad $\vect{a}$.
:::

::: lettura La proiezione, pezzo per pezzo
{"w":430,"h":246,"items":[{"t":"line","p":[21.0,223.7,409.6,94.1],"c":"muted","w":1.6},{"t":"line","p":[181.7,170.1,178.0,159.1],"c":"ax","w":1.6},{"t":"line","p":[178.0,159.1,189.0,155.4],"c":"ax","w":1.6},{"t":"arrow","p":[50,214,192.7,166.4],"c":"accent","w":3.6,"parte":"p"},{"t":"arrow","p":[258.8,144.4,345.8,115.4],"c":"force","w":3.4,"parte":"a"},{"t":"arrow","p":[50,214,148.6,34.2],"c":"force2","w":3,"parte":"b"},{"t":"arrow","p":[192.7,166.4,148.6,34.2],"c":"force3","w":3,"parte":"e"},{"t":"text","p":[76.6,121.2],"s":"b","size":21,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[188.64999999999998,102.30000000000001],"s":"e","size":21,"i":true,"c":"force3","parte":"e"},{"t":"text","p":[127.6,216.8],"s":"proiezione","size":15,"c":"accent","parte":"p"},{"t":"text","p":[311.2,157.9],"s":"a","size":21,"i":true,"c":"force","parte":"a"},{"t":"circle","p":[50,214,4],"c":"ax"}]}
---
$$\parte{p}{\hat{\vect{b}}}=\frac{\vect{a}\cdot\parte{b}{\vect{b}}}{\vect{a}\cdot\vect{a}}\;\parte{a}{\vect{a}},\qquad \parte{e}{\vect{e}}=\parte{b}{\vect{b}}-\parte{p}{\hat{\vect{b}}}$$

[b] $\vect{b}$ : il dato, che sta fuori dalla retta
[a] $\vect{a}$ : la direzione permessa dal modello
[p] $\hat{\vect{b}}$ : la proiezione: ciò che il modello riesce a spiegare
[e] $\vect{e}$ : l'errore, perpendicolare ad $\vect{a}$
:::

La formula risolve il problema della bilancia. Le tre equazioni si scrivono $x\,(1,1,1)=(20{,}1;\;19{,}8;\;20{,}4)$: si cerca il multiplo di $\vect{a}=(1,1,1)$ più vicino a $\vect{b}$. Il risultato è $\hat x=\tfrac{\vect{a}\cdot\vect{b}}{\vect{a}\cdot\vect{a}}=\tfrac{60{,}3}{3}=20{,}1$, cioè la **media**. La media aritmetica è una proiezione, e chi la calcola sta cercando il punto più vicino su una retta.

| Situazione | $\vect{a}$ | Che cosa dà la proiezione |
|---|---|---|
| misure ripetute della stessa quantità | $(1,1,\dots,1)$ | la media |
| una forza lungo un binario | la direzione del binario | la parte che fa muovere |
| dati $y_i$ proporzionali a $x_i$ | $(x_1,\dots,x_n)$ | la costante di proporzionalità migliore |
| un suono confrontato con una nota | i campioni della nota | quanta di quella nota c'è nel suono |

Il teorema di Pitagora aggiunge un bilancio. Poiché $\hat{\vect{b}}$ ed $\vect{e}$ sono ortogonali, $\lVert\vect{b}\rVert^2=\lVert\hat{\vect{b}}\rVert^2+\lVert\vect{e}\rVert^2$: il quadrato della lunghezza dei dati si divide in una parte spiegata e in una parte che resta. Il rapporto $\lVert\hat{\vect{b}}\rVert^2/\lVert\vect{b}\rVert^2$, compreso fra $0$ e $1$, dice quanta parte del totale il modello riesce a rendere conto. Nell'esperimento vale $\tfrac{10}{20}$: la retta cattura metà del vettore, e l'altra metà le sfugge.

::: approfondimento Scelta dei quadrati degli scarti
Si potrebbe cercare il numero che rende minima la somma dei valori assoluti degli errori, anziché dei quadrati. Per le tre pesate il risultato sarebbe il valore centrale, $20{,}1$; con $20{,}1$, $19{,}8$, $26$ sarebbe ancora $20{,}1$, mentre la media salirebbe a circa $22$. La somma dei quadrati ha dalla sua la geometria: è una distanza vera, e porta a equazioni lineari. Ha anche una ragione statistica, legata agli errori distribuiti a campana. Il suo difetto è proprio quello appena visto: una misura sballata, elevata al quadrato, pesa moltissimo.
:::

## Le dimostrazioni {#dimostrazione}

**La formula.** Cerchiamo $\hat t$ per cui l'errore sia ortogonale ad $\vect{a}$: $\vect{a}\cdot(\vect{b}-\hat t\,\vect{a})=0$. Distribuendo, $\vect{a}\cdot\vect{b}=\hat t\,(\vect{a}\cdot\vect{a})$, e si divide per $\vect{a}\cdot\vect{a}=\lVert\vect{a}\rVert^2$, diverso da zero.

**È davvero il minimo.** Sia $t\vect{a}$ un altro punto della retta. Scriviamo $\vect{b}-t\vect{a}=(\vect{b}-\hat{\vect{b}})+(\hat t-t)\vect{a}$. I due addendi sono ortogonali, quindi vale il teorema di Pitagora:

$$\lVert\vect{b}-t\vect{a}\rVert^2=\lVert\vect{b}-\hat{\vect{b}}\rVert^2+(\hat t-t)^2\lVert\vect{a}\rVert^2\ge\lVert\vect{b}-\hat{\vect{b}}\rVert^2,$$

con uguaglianza soltanto per $t=\hat t$. $\square$

**Pitagora con il prodotto scalare.** Per $\vect{u},\vect{v}$ ortogonali, $\lVert\vect{u}+\vect{v}\rVert^2=\vect{u}\cdot\vect{u}+2\,\vect{u}\cdot\vect{v}+\vect{v}\cdot\vect{v}=\lVert\vect{u}\rVert^2+\lVert\vect{v}\rVert^2$, perché il termine centrale è nullo. Il ragionamento vale con due componenti e con un milione. $\square$

## Esempi svolti {#esempi}

::: esempio Componente di una forza lungo una direzione
Una fune esercita sulla slitta la forza $(60,25)$ newton, con la prima componente orizzontale. La slitta può muoversi lungo un pendio di direzione $(12,5)$. Quale parte della forza la fa avanzare?

**Il conto.** $\vect{a}\cdot\vect{b}=720+125=845$, $\vect{a}\cdot\vect{a}=144+25=169$, quindi $\hat t=5$.

**La lettura.** La proiezione è $5(12,5)=(60,25)$: tutta la forza. La fune è parallela al pendio, e l'errore è nullo. Se la fune fosse più alzata, per esempio $(50,40)$, si avrebbe $\hat t=\tfrac{800}{169}\approx 4{,}73$, e una parte della forza solleverebbe la slitta senza spingerla.
:::

::: esempio Costante elastica dai minimi quadrati
Una molla si allunga di $1,2,3$ centimetri con forze di $2{,}1$, $3{,}9$, $6{,}2$ newton. Se la legge è $F=kx$, qual è il miglior $k$?

**La proiezione.** Con $\vect{a}=(1,2,3)$ e $\vect{b}=(2{,}1;\;3{,}9;\;6{,}2)$: $\vect{a}\cdot\vect{b}=2{,}1+7{,}8+18{,}6=28{,}5$ e $\vect{a}\cdot\vect{a}=14$.

**Il risultato.** $k=\tfrac{28{,}5}{14}\approx 2{,}04$ newton per centimetro. La media dei tre rapporti $\tfrac Fx$ darebbe circa $2{,}04$ in questo caso, e in generale un numero diverso: la proiezione dà più peso alle misure con allungamento grande, che sono relativamente più precise.
:::

::: esempio Componente di un segnale lungo un'onda
Quattro campioni di un suono sono $\vect{b}=(3,1,-1,-3)$. Quanto contiene dell'onda $\vect{a}=(1,1,-1,-1)$?

**Il conto.** $\vect{a}\cdot\vect{b}=3+1+1+3=8$ e $\vect{a}\cdot\vect{a}=4$: $\hat t=2$.

**L'errore.** $(3,1,-1,-3)-(2,2,-2,-2)=(1,-1,1,-1)$: è un'altra onda, più rapida, ortogonale alla prima. Il suono era la somma di due note, e la proiezione le ha separate.
:::

::: esempio Distanza di un punto da una retta
Una strada diritta passa per $A(1,2)$ con direzione $(4,3)$. Una casa sta in $(6,12)$, con le unità in centinaia di metri. A quale punto della strada va collegato l'allacciamento più corto, e quanto è lungo?

**Spostare l'origine.** La strada è una retta che evita l'origine. Si misura tutto a partire da $A$: la casa ha posizione $\vect{b}=(5,10)$.

**La proiezione.** $\hat t=\tfrac{20+30}{16+9}=2$, quindi il piede è $A+2(4,3)=(9,8)$.

**La lunghezza.** L'errore è $(6,12)-(9,8)=(-3,4)$, lungo $5$: servono $500$ metri di cavo. Controllo: $(-3)\cdot4+4\cdot3=0$. Per una retta che manca l'origine la formula resta la stessa, purché i vettori partano da un suo punto.
:::

## Gli errori tipici {#errori}

::: errore Omissione del denominatore
$\vect{a}\cdot\vect{b}$ da solo dipende dalla lunghezza di $\vect{a}$. Raddoppiando $\vect{a}$ la retta resta la stessa, il prodotto raddoppia, e soltanto la divisione per $\vect{a}\cdot\vect{a}$ riporta il punto al suo posto.
:::

::: errore Distanza misurata in verticale
La distanza da una retta si prende lungo la perpendicolare. Il punto con la stessa ascissa di $\vect{b}$ è comodo da trovare e sta più lontano.
:::

::: errore Errore minimo e validità del modello
La proiezione trova il migliore fra i risultati ammessi. Se il modello è sbagliato, trova il meno sbagliato. L'errore va sempre guardato, componente per componente: se ha un andamento regolare, manca qualcosa.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo di una proiezione [base]
Proietta $\vect{b}=(5,5)$ sulla retta di $\vect{a}=(2,1)$ e verifica che l'errore sia ortogonale.
>>> soluzione
**Il coefficiente.** $\hat t=\tfrac{10+5}{4+1}=3$.
---
**La proiezione.** $(6,3)$, con errore $(-1,2)$.
---
**La verifica.** $(-1)\cdot 2+2\cdot 1=0$.
:::

::: esercizio Condizione di ortogonalità [base]
Trova $k$ in modo che $(k,2,-1)$ e $(3,k,10)$ siano ortogonali.
>>> soluzione
**La condizione.** $3k+2k-10=0$.
---
**Il valore.** $k=2$: infatti $6+4-10=0$.
:::

::: esercizio Distanza da una retta nello spazio [medio]
Trova la distanza del punto $(1,2,3)$ dalla retta per l'origine di direzione $(1,1,1)$.
>>> soluzione
**La proiezione.** $\hat t=\tfrac{6}{3}=2$, punto $(2,2,2)$.
---
**L'errore.** $(-1,0,1)$, lungo $\sqrt2$.
---
**La lettura.** $2$ è la media dei tre numeri, e $\sqrt2$ misura quanto si disperdono attorno a essa.
:::

::: esercizio Media pesata [medio]
Due bilance danno $10{,}0$ e $10{,}6$ grammi. La prima è precisa il doppio, quindi si moltiplica la sua equazione per $2$: $2x=20$, $x=10{,}6$. Trova il valore migliore.
>>> soluzione
**I vettori.** $\vect{a}=(2,1)$ e $\vect{b}=(20;\;10{,}6)$.
---
**La proiezione.** $\hat x=\tfrac{40+10{,}6}{4+1}=\tfrac{50{,}6}{5}=10{,}12$.
---
**La lettura.** È una media pesata: la prima misura conta quattro volte, la seconda una. Una misura di precisione doppia vale quanto quattro misure ordinarie.
:::

::: esercizio Proiezione come problema di minimo [avanzato]
Ritrova la formula di $\hat t$ cercando il minimo di $f(t)=\lVert\vect{b}-t\vect{a}\rVert^2$, e calcola il valore minimo.
>>> soluzione
**Lo sviluppo.** $f(t)=\vect{b}\cdot\vect{b}-2t\,\vect{a}\cdot\vect{b}+t^2\,\vect{a}\cdot\vect{a}$: una parabola rivolta verso l'alto.
---
**La derivata.** $f'(t)=-2\,\vect{a}\cdot\vect{b}+2t\,\vect{a}\cdot\vect{a}$, nulla per $t=\tfrac{\vect{a}\cdot\vect{b}}{\vect{a}\cdot\vect{a}}$.
---
**Il minimo.** $\lVert\vect{b}\rVert^2-\tfrac{(\vect{a}\cdot\vect{b})^2}{\lVert\vect{a}\rVert^2}$.
---
**Un regalo.** Il minimo è una lunghezza al quadrato, quindi è maggiore o uguale a zero. Ne segue $(\vect{a}\cdot\vect{b})^2\le\lVert\vect{a}\rVert^2\lVert\vect{b}\rVert^2$, la disuguaglianza della prossima lezione.
:::

## Hai capito? {#domande}

::: domanda Invarianza rispetto alla scala della direzione
Si sostituisce $\vect{a}$ con $10\,\vect{a}$. Che cosa succede alla proiezione $\hat{\vect{b}}$?
( ) Diventa dieci volte più lunga. | Il coefficiente $\hat t$ diventa un decimo e compensa.
(x) Resta la stessa. | La retta è la stessa, quindi anche il suo punto più vicino a $\vect{b}$.
( ) Diventa un decimo. | Vale per $\hat t$; il prodotto $\hat t\cdot 10\,\vect{a}$ torna quello di prima.
:::

::: domanda Errore di un dato già allineato
$\vect{b}$ appartiene alla retta di $\vect{a}$. Quanto vale l'errore?
(x) Il vettore nullo. | Il punto più vicino a $\vect{b}$ è $\vect{b}$ stesso, e il sistema $t\vect{a}=\vect{b}$ ha soluzione esatta.
( ) $\vect{b}$ | Sarebbe così se $\vect{b}$ fosse ortogonale ad $\vect{a}$: la proiezione sarebbe nulla.
( ) Dipende dalla lunghezza di $\vect{a}$. | La retta e il punto più vicino ne sono indipendenti.
:::

::: domanda Ottimalità della media aritmetica
In che senso la media di $n$ numeri è la scelta migliore?
( ) Sta esattamente a metà fra il più piccolo e il più grande. | Quello è il punto medio degli estremi, che ignora gli altri numeri.
( ) Lascia tanti numeri sopra quanti sotto. | È la proprietà della mediana.
(x) Rende minima la somma dei quadrati degli scarti. | È la proiezione dei dati sulla retta di $(1,1,\dots,1)$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Due vettori sono ortogonali quando il loro prodotto scalare è zero.
- Il punto più vicino di una retta è il piede della perpendicolare: $\hat t=\tfrac{\vect{a}\cdot\vect{b}}{\vect{a}\cdot\vect{a}}$.
- L'errore è ortogonale a tutto ciò che il modello può usare.
- La media è una proiezione, e rende minima la somma dei quadrati.
- Un sistema impossibile ha comunque una risposta migliore delle altre.
:::

**Prima di questa lezione**: [Equazioni lineari e insieme delle soluzioni](unit:sistemi-lineari-1) e [Applicazioni lineari e matrici](unit:applicazioni-lineari-1).

**Dopo questa lezione**: [Prodotto scalare, basi ortonormali, proiezioni](unit:ortogonalita-e-minimi-quadrati-2).

**Per approfondire**: G. Strang, *Introduction to Linear Algebra*, il capitolo sull'ortogonalità; S. Stigler, *The History of Statistics*, sulla nascita dei minimi quadrati.
