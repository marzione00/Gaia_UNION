---
unit: variabili-congiunte-2
titolo: Covarianza e indipendenza
sottotitolo: Misurare un legame con un numero, e sapere che cosa quel numero ignora
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Misura di un legame lineare
La pioggia e i ritardi vanno insieme. Anche l'altezza e il peso, il prezzo e la domanda, la temperatura e il consumo di gas. Quale di questi legami è più stretto? Servirebbe un numero che permetta di confrontarli, uguale per tutti anche se le unità sono minuti, chilogrammi ed euro.
:::

Quel numero esiste ed è fra i più usati della statistica. È anche fra i più fraintesi, perché misura un tipo particolare di legame, quello che si vede bene come una retta, e può valere zero quando il legame è fortissimo. Accanto a lui serve una nozione più esigente, l'indipendenza, che dichiara assente qualunque legame. La lezione costruisce le due idee e mostra dove si separano.

## L'idea in parole {#idea}

::: idea Scarti che si muovono insieme
Per ogni coppia si guarda quanto il primo numero si scosta dalla propria media, e quanto il secondo dalla sua. Se quando uno è sopra lo è spesso anche l'altro, i prodotti dei due scarti sono quasi sempre positivi. Se uno sale quando l'altro scende, sono quasi sempre negativi. Se si ignorano, positivi e negativi si compensano. La media di questi prodotti è la **covarianza**.
:::

Due altalene vicine danno l'immagine. Se oscillano insieme il prodotto delle loro posizioni è positivo a ogni istante; se oscillano in opposizione è negativo; con ritmi diversi, su un tempo lungo, la media va a zero.

L'analogia ha due limiti.

- Le altalene con ritmi diversi danno covarianza zero e sono perfettamente prevedibili. Covarianza nulla e assenza di legame sono affermazioni diverse.
- Il prodotto cresce se si misura in centimetri invece che in metri. Per un numero confrontabile bisogna dividere per l'ampiezza tipica di ciascuna, cioè per le deviazioni standard.

## L'esperimento guidato {#esperimento}

::: previsione Dipendenza con correlazione nulla
$X$ vale $-1$, $0$ o $1$ con la stessa probabilità, e $Y=X^2$. Quanto vale la loro correlazione?
( ) $1$, perché $Y$ è determinata da $X$.
(x) $0$.
( ) $0{,}5$.
( ) $-1$.
>>> esito
$E(X)=0$ ed $E(XY)=E(X^3)=\tfrac{-1+0+1}3=0$: la covarianza è zero. Eppure conoscendo $X$ si conosce $Y$ con certezza. I due bracci della parabola, uno in discesa e uno in salita, si annullano nella media.
:::

::: laboratorio congiunte
{"righe":[0,1],"colonne":[0,10,20],"pesi":[[50,15,5],[5,10,15]]}
---
È la tabella della pioggia: $X$ in riga, minuti di ritardo in colonna. Tocca la riga $1$ e poi la riga $0$, e confronta le barre con le tacche. Poi premi «Rendi indipendenti» e ripeti: che cosa è cambiato nelle caselle, e che cosa nei margini?
:::

All'inizio la correlazione è $0{,}565$, e toccando una riga le barre si allontanano dalle tacche. Dopo aver reso indipendenti le variabili i margini sono gli stessi, ogni casella è diventata il prodotto dei suoi due margini, e toccare una riga lascia ferme le barre. La casella «pioggia e venti minuti» scende da $0{,}15$ a $0{,}3\cdot 0{,}2=0{,}06$: la differenza, $0{,}09$, è la parte di quella coincidenza dovuta al legame.

## Il formalismo {#formalismo}

::: definizione Variabili indipendenti
$X$ e $Y$ sono **indipendenti** se $p(x,y)=p_X(x)\,p_Y(y)$ per ogni $x$ e $y$; nel caso continuo, se la densità congiunta è il prodotto delle marginali. Equivale a dire che ogni legge condizionata coincide con la marginale.
:::

::: definizione Covarianza e correlazione
$\operatorname{Cov}(X,Y)=E\big((X-E(X))(Y-E(Y))\big)=E(XY)-E(X)E(Y)$. La **correlazione** è $\rho=\dfrac{\operatorname{Cov}(X,Y)}{\sigma_X\,\sigma_Y}$, un numero puro fra $-1$ e $1$.
:::

::: lettura I quattro quadranti
{"w":412,"h":248,"items":[{"t":"text","p":[334,48],"s":"+","size":30,"c":"accent","parte":"p"},{"t":"text","p":[78,222],"s":"+","size":30,"c":"accent","parte":"p"},{"t":"text","p":[78,48],"s":"−","size":30,"c":"force4","parte":"n"},{"t":"text","p":[334,222],"s":"−","size":30,"c":"force4","parte":"n"},{"t":"line","p":[28,126,388,126],"c":"muted","w":1.6,"dash":true},{"t":"line","p":[206,14,206,236],"c":"muted","w":1.6,"dash":true},{"t":"circle","p":[210.9,93.7,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[157.6,127.6,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[192.5,139.2,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[304.8,71.0,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[203.8,109.8,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[264.6,96.3,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[236.6,133.3,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[186.9,146.3,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[136.7,197.8,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[121.4,175.6,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[197.0,138.3,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[209.6,155.9,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[201.9,122.5,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[245.1,125.8,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[185.2,184.7,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[179.8,191.8,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[132.2,138.2,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[91.5,166.5,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[223.1,124.6,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[229.9,101.1,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[260.4,103.2,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[175.2,156.4,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[154.7,153.7,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[165.1,121.8,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[108.8,202.5,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[156.4,201.5,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[304.9,131.9,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[191.3,146.1,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[292.1,128.5,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[261.7,114.4,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[197.9,146.1,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[239.3,135.7,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[201.9,119.7,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[301.7,133.5,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[285.3,62.3,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[180.9,131.8,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[181.8,99.5,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[216.9,125.5,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[194.1,136.9,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[196.8,151.7,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[313.0,115.8,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[198.4,121.1,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[195.4,135.0,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[223.3,94.0,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[182.7,147.0,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[302,60,6.5],"c":"ax"},{"t":"arrow","p":[206,60,294,60],"c":"force","w":3.2,"parte":"x"},{"t":"arrow","p":[302,126,302,68],"c":"force2","w":3.2,"parte":"y"},{"t":"text","p":[214,234],"s":"medie","size":13.5,"c":"muted","a":"start"}]}
---
$$\operatorname{Cov}(X,Y)=E\big(\parte{x}{(X-E(X))}\,\parte{y}{(Y-E(Y))}\big)$$

[x] $X-E(X)$ : lo scarto orizzontale: a destra della media è positivo
[y] $Y-E(Y)$ : lo scarto verticale: sopra la media è positivo
[p] $+$ : dove il prodotto è positivo: in alto a destra e in basso a sinistra
[n] $-$ : dove è negativo: in alto a sinistra e in basso a destra
:::

::: legge Indipendenza e covarianza
Se $X$ e $Y$ sono indipendenti, $E(XY)=E(X)E(Y)$, quindi $\operatorname{Cov}(X,Y)=0$. Il viceversa è falso in generale.
:::

Alcune regole seguono dalla definizione: $\operatorname{Cov}(X,X)=\operatorname{Var}(X)$; $\operatorname{Cov}(aX+b,Y)=a\operatorname{Cov}(X,Y)$; la covarianza di una somma è la somma delle covarianze. Ne viene la formula generale della varianza di una somma, $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$.

| $\rho$ | Aspetto della nuvola | Quota di varianza spiegata, $\rho^2$ |
|---|---|---|
| $0{,}2$ | quasi rotonda | $4\%$ |
| $0{,}5$ | ovale | $25\%$ |
| $0{,}9$ | sigaro sottile | $81\%$ |
| $1$ | retta in salita | $100\%$ |

Una correlazione di $0{,}5$ sembra «metà», e riduce l'incertezza su $Y$ di poco: la deviazione condizionata è $\sqrt{0{,}75}\approx 0{,}87$ di quella iniziale.

Per giudicare un legame conviene seguire un ordine. Prima si disegna la nuvola, che mostra curve, gruppi separati e valori isolati. Poi si calcola $\rho$, se la forma è ovale. Infine si guarda $\rho^2$, che dice quanta varianza di una variabile si spiega con l'altra.

::: approfondimento Correlazione e prodotto scalare
Trattiamo le variabili di media zero come vettori, con prodotto scalare $E(XY)$. La lunghezza di $X$ è allora $\sqrt{E(X^2)}=\sigma_X$, e $\rho=\tfrac{E(XY)}{\sigma_X\sigma_Y}$ è il coseno dell'angolo fra i due. Variabili scorrelate sono vettori perpendicolari, la varianza della somma è il teorema di Pitagora, e la previsione migliore di $Y$ con una retta è la proiezione su $X$. Tutta la geometria della stazione sull'ortogonalità si trasferisce senza cambiare una formula. Anche i minimi quadrati sono lo stesso calcolo: là i vettori erano elenchi di dati, qui sono variabili aleatorie. Il disegno spiega anche il limite della correlazione, che vede l'angolo fra due vettori ed è cieca alle funzioni curve di uno dei due.
:::

## Le dimostrazioni {#dimostrazione}

**La seconda forma.** Con $m=E(X)$ e $k=E(Y)$, $E((X-m)(Y-k))=E(XY)-kE(X)-mE(Y)+mk=E(XY)-mk$. $\square$

**Indipendenti, quindi scorrelate.** $E(XY)=\sum_{x,y}xy\,p_X(x)p_Y(y)=\Big(\sum_xx\,p_X(x)\Big)\Big(\sum_yy\,p_Y(y)\Big)$. $\square$

**La correlazione sta fra $-1$ e $1$.** Siano $U=\tfrac{X-E(X)}{\sigma_X}$ e $V=\tfrac{Y-E(Y)}{\sigma_Y}$, di varianza uno. Allora $0\le\operatorname{Var}(U\pm V)=1+1\pm 2\rho$, cioè $-1\le\rho\le 1$. Se $\rho=1$ la varianza di $U-V$ è zero, e $U=V$ con probabilità uno: i punti stanno su una retta. $\square$

## Esempi svolti {#esempi}

::: esempio Covarianza di pioggia e ritardo
Calcolare covarianza e correlazione per la tabella della pioggia: senza pioggia $0{,}50$, $0{,}15$, $0{,}05$; con pioggia $0{,}05$, $0{,}10$, $0{,}15$.

**Le medie.** $E(X)=0{,}3$; $E(Y)=10\cdot 0{,}25+20\cdot 0{,}20=6{,}5$; $E(XY)=10\cdot 0{,}10+20\cdot 0{,}15=4$.

**La covarianza.** $4-0{,}3\cdot 6{,}5=2{,}05$ minuti.

**Le varianze.** $\operatorname{Var}(X)=0{,}21$; $\operatorname{Var}(Y)=25+80-42{,}25=62{,}75$.

**La correlazione.** $\tfrac{2{,}05}{\sqrt{0{,}21\cdot 62{,}75}}\approx\tfrac{2{,}05}{3{,}63}\approx 0{,}565$.
:::

::: esempio Somma e differenza di due dadi
Si lanciano due dadi. Sia $S$ la somma e $D$ la differenza, primo meno secondo. Sono correlate? Sono indipendenti?

**La covarianza.** $\operatorname{Cov}(X+Y,X-Y)=\operatorname{Var}(X)-\operatorname{Var}(Y)=0$.

**L'indipendenza.** Se $S=12$ i dadi sono entrambi sei, e $D=0$ con certezza. Se $S=7$ la differenza è dispari. Sono dipendenti.

**La lettura.** La correlazione zero dice che la somma è inutile per prevedere la differenza *con una retta*.
:::

::: esempio Diversificazione di un investimento
Due titoli hanno entrambi rendimento medio $5\%$ e deviazione $10\%$. Si divide il denaro a metà. Quanto vale la deviazione del totale se la correlazione è $1$, $0$, $-0{,}5$?

**La formula.** $\operatorname{Var}\!\left(\tfrac{X+Y}2\right)=\tfrac14\left(100+100+200\rho\right)=50(1+\rho)$, in punti percentuali al quadrato.

**I valori.** $\rho=1$: $10\%$. $\rho=0$: $7{,}1\%$. $\rho=-0{,}5$: $5\%$.

**La lettura.** Il rendimento medio resta $5\%$ in tutti i casi. Dividere riduce il rischio quanto più i titoli si ignorano, e nelle crisi le correlazioni tendono a salire proprio quando servirebbero basse.
:::

::: esempio Verifica di indipendenza su una tabella
Un sito registra se un visitatore arriva dal telefono ($X=1$) e se compra ($Y=1$). Su mille visite: $480$ dal telefono senza acquisto, $120$ dal telefono con acquisto, $320$ dal computer senza acquisto, $80$ dal computer con acquisto. Il dispositivo e l'acquisto sono legati?

**I margini.** Telefono $0{,}6$; acquisto $0{,}2$.

**Il confronto.** $0{,}6\cdot 0{,}2=0{,}12$, uguale alla casella. Per valori zero e uno basta una casella: sono indipendenti.

**Con le righe.** Dal telefono compra $\tfrac{120}{600}=20\%$, dal computer $\tfrac{80}{400}=20\%$: lo stesso risultato, letto in un modo che si spiega a chiunque.

**La cautela.** In dati veri l'uguaglianza perfetta è rara. La domanda diventa se lo scarto osservato è più grande di quello che il caso produrrebbe, e i teoremi limite serviranno a rispondere.
:::

## Gli errori tipici {#errori}

::: errore Indipendenza dedotta da correlazione nulla
$Y=X^2$ con $X$ simmetrica ha correlazione zero e dipendenza totale. Prima del numero conviene guardare la nuvola.
:::

::: errore Covarianze in unità diverse
Passando dai minuti ai secondi la covarianza della pioggia diventa $123$. La correlazione resta $0{,}565$.
:::

::: errore Varianza di una somma di variabili dipendenti
$\operatorname{Var}(X+X)=4\operatorname{Var}(X)$, il doppio di quanto direbbe la somma semplice. Il termine $2\operatorname{Cov}$ va sempre controllato.
:::

## Esercizi {#esercizi}

::: esercizio Covarianza di due variabili binarie [base]
$X$ e $Y$ valgono $0$ o $1$, con $P(1,1)=0{,}3$, $P(1,0)=0{,}1$, $P(0,1)=0{,}2$, $P(0,0)=0{,}4$. Calcola covarianza e correlazione.
>>> soluzione
**La covarianza.** $E(XY)=0{,}3$, $E(X)=0{,}4$, $E(Y)=0{,}5$: $0{,}3-0{,}2=0{,}1$.
---
**La correlazione.** $\tfrac{0{,}1}{\sqrt{0{,}24\cdot 0{,}25}}\approx 0{,}41$.
:::

::: esercizio Varianze di combinazioni lineari [base]
$\operatorname{Var}(X)=4$, $\operatorname{Var}(Y)=9$, $\rho=0{,}5$. Calcola $\operatorname{Var}(X+Y)$ e $\operatorname{Var}(X-Y)$.
>>> soluzione
**La covarianza.** $0{,}5\cdot 2\cdot 3=3$.
---
**Le varianze.** $4+9+6=19$ e $4+9-6=7$.
:::

::: esercizio Tabella congiunta sotto indipendenza [medio]
Una tabella ha righe con margini $0{,}2$, $0{,}8$ e colonne con margini $0{,}5$, $0{,}3$, $0{,}2$. Scrivi la tabella delle variabili indipendenti con questi margini. Quante caselle si possono cambiare liberamente senza toccare i margini?
>>> soluzione
**I prodotti.** Prima riga $0{,}10$, $0{,}06$, $0{,}04$; seconda $0{,}40$, $0{,}24$, $0{,}16$.
---
**La libertà.** Fissate due caselle della prima riga, le altre quattro sono obbligate: due. In generale $(r-1)(c-1)$, il numero di gradi di libertà del test chi quadrato.
:::

::: esercizio Correlazione fra un addendo e la somma [medio]
$X_1,\dots,X_n$ sono indipendenti con la stessa varianza, e $S$ è la loro somma. Quanto vale la correlazione fra $X_1$ e $S$? Calcolala per $n=4$ e per $n=100$.
>>> soluzione
**La covarianza.** $\operatorname{Cov}(X_1,S)=\operatorname{Var}(X_1)=\sigma^2$.
---
**La correlazione.** $\tfrac{\sigma^2}{\sigma\cdot\sigma\sqrt n}=\tfrac1{\sqrt n}$: $0{,}5$ per quattro, $0{,}1$ per cento.
---
**La lettura.** Ogni pezzo spiega $\tfrac1n$ della varianza del totale.
:::

::: esercizio Variabili binarie non correlate [avanzato]
Dimostra che se $X$ e $Y$ assumono soltanto i valori $0$ e $1$, covarianza zero implica indipendenza.
>>> soluzione
**La traduzione.** $E(XY)=P(X=1,Y=1)$, $E(X)=P(X=1)$, $E(Y)=P(Y=1)$. Covarianza zero significa che la casella $(1,1)$ è il prodotto dei suoi margini.
---
**Le altre caselle.** Con $a=P(X=1)$ e $b=P(Y=1)$: $P(1,0)=a-ab=a(1-b)$, $P(0,1)=b(1-a)$ e $P(0,0)=1-a-b+ab=(1-a)(1-b)$.
---
**La ragione.** Una tabella due per due con margini fissati ha un solo numero libero, e la covarianza lo determina. Con tre valori, come nell'esempio della parabola, i numeri liberi sono di più e uno solo resta insufficiente.
:::

## Hai capito? {#domande}

::: domanda Correlazione e cambio di segno
La correlazione fra $X$ e $Y$ è $0{,}6$. Quanto vale quella fra $-2X+5$ e $Y$?
( ) $-1{,}2$. | La correlazione resta fra $-1$ e $1$: il fattore $2$ si semplifica con la deviazione standard.
( ) $0{,}6$. | Il fattore è negativo, e rovescia il verso del legame.
(x) $-0{,}6$. | Conta soltanto il segno del fattore; spostare di $5$ è indifferente.
:::

::: domanda Correlazione di una relazione simmetrica
I punti di un grafico formano una U simmetrica. La correlazione è circa zero. Che cosa conviene concludere?
(x) Il legame c'è ed è curvo. | La correlazione vede soltanto l'inclinazione complessiva, che qui è nulla.
( ) Le variabili sono indipendenti. | Conoscendo $X$ si prevede bene $Y$.
( ) I dati sono sbagliati. | Forme di questo tipo sono comuni, per esempio il consumo di energia al variare della temperatura.
:::

::: domanda Covarianza dalla varianza di una somma
$X$ e $Y$ hanno varianza $1$, e $\operatorname{Var}(X+Y)=1$. Quanto vale la correlazione?
( ) $0$. | Con correlazione zero la varianza della somma sarebbe $2$.
(x) $-0{,}5$. | $1+1+2\rho=1$.
( ) $-1$. | Con $\rho=-1$ la somma avrebbe varianza zero.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Indipendenti: ogni casella è il prodotto dei margini.
- La covarianza è la media dei prodotti degli scarti; la correlazione la rende un numero puro fra $-1$ e $1$.
- Indipendenti implica scorrelate; il viceversa vale soltanto in casi speciali.
- $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$.
:::

**Prima di questa lezione**: [Leggi congiunte e condizionate](unit:variabili-congiunte-1); [Prodotto scalare, basi ortonormali, proiezioni](unit:ortogonalita-e-minimi-quadrati-2) per la lettura geometrica.

**Dopo questa lezione**: [Somme, previsione, media condizionata](unit:variabili-congiunte-3).

**Per approfondire**: S. Ross, *Calcolo delle probabilità*, il capitolo sulle leggi congiunte; G. Grimmett e D. Stirzaker, *Probability and Random Processes*, i capitoli 3 e 4.
