---
unit: variabili-congiunte-3
titolo: Somme, previsione, media condizionata
sottotitolo: Tre strumenti per fare i conti quando le variabili sono più di una
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Somma di un numero casuale di addendi
In un negozio entrano in media quaranta clienti al giorno, qualche volta venticinque e qualche volta cinquantacinque. Ognuno spende in media quindici euro, con grandi differenze. Quanto si incasserà domani, e con quale incertezza?
:::

Il caso agisce due volte, sul numero dei clienti e sulla spesa di ciascuno. Per la media l'intuito basta: quaranta per quindici. Per l'incertezza serve un metodo che separi le due sorgenti e le ricomponga. Lo stesso metodo calcola l'usura di un ponte, i risarcimenti di un'assicurazione, l'energia depositata da un fascio di particelle. La lezione raccoglie tre strumenti: la somma di variabili legate, la previsione con una retta, il conto a tappe.

## L'idea in parole {#idea}

::: idea Fingere di sapere, poi fare la media
Quando un problema dipende da due incertezze, si finge di conoscerne una. Con il numero dei clienti fissato, l'incasso è una somma ordinaria e il conto è facile. Il risultato dipende dal numero supposto. A quel punto si fa la media su tutti i numeri possibili, ciascuno con la sua probabilità.
:::

Un cuoco che prepara la spesa ragiona così. Per ogni ospite servono due patate, a volte tre. Prima calcola quante ne servirebbero per dieci, per quindici, per venti ospiti, poi si chiede quanti verranno.

L'analogia ha due limiti.

- Per la media basta concatenare i due conti. Per l'incertezza le tappe sono due, e dimenticarne una è l'errore più frequente.
- Il cuoco suppone che un ospite in più mangi come gli altri. Se quando c'è folla tutti spendono meno, il conto condizionato deve tenerne conto.

## L'esperimento guidato {#esperimento}

::: previsione Contributi alla varianza di un incasso
I clienti sono di Poisson con media $40$; ogni spesa ha media $15$ euro e deviazione $20$. Da dove viene la maggior parte della varianza dell'incasso?
( ) Dal numero dei clienti, quasi per intero.
(x) Dalle spese diverse, per circa due terzi.
( ) Metà e metà, sempre.
( ) Le due sorgenti si annullano.
>>> esito
Con $40$ clienti fissi la varianza sarebbe $40\cdot 20^2=16\,000$. Il numero variabile aggiunge $40\cdot 15^2=9000$. In tutto $25\,000$: due terzi circa vengono dalle spese, e la deviazione standard è $158$ euro su un incasso medio di $600$.
:::

::: laboratorio congiunte
{"vista":"nuvola","rho":-0.6,"taglio":1.5}
---
Immagina che $X$ sia la temperatura e $Y$ il consumo di gas, entrambi in deviazioni standard. Muovi la striscia da sinistra a destra: il suo centro percorre la retta verde. Quanto vale la pendenza della retta? E cambia la lunghezza della barra?
:::

Il centro della striscia sta in $-0{,}6\,x$: con $x=1{,}5$ il consumo previsto è $0{,}9$ deviazioni sotto la media. La barra è lunga $0{,}8$ in ogni posizione, perché $\sqrt{1-0{,}36}=0{,}8$. In una nuvola normale la previsione è quindi una retta con errore costante, e bastano cinque numeri a descrivere tutto: due medie, due deviazioni e la correlazione. Tornando alle unità vere, la pendenza $-0{,}6$ va moltiplicata per $\tfrac{\sigma_Y}{\sigma_X}$.

## Il formalismo {#formalismo}

::: definizione Media condizionata
$E(Y\mid X=x)=\sum_y y\,p(y\mid x)$, oppure $\int y\,f(y\mid x)\,dy$. Al variare di $x$ è una funzione; valutata in $X$ è una nuova variabile aleatoria, $E(Y\mid X)$.
:::

::: legge Media e varianza totali
$E(Y)=E\big(E(Y\mid X)\big)$ e $\operatorname{Var}(Y)=E\big(\operatorname{Var}(Y\mid X)\big)+\operatorname{Var}\big(E(Y\mid X)\big)$.
:::

Il primo termine della varianza è l'incertezza media che resta quando $X$ è noto; il secondo è quella dovuta al fatto che $X$ è ignoto.

::: lettura Una somma con un numero di termini a caso
{"w":424,"h":242,"items":[{"t":"line","p":[24,210,400,210],"c":"ax","w":1.6},{"t":"circle","p":[86.9,133.1,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[99.7,97.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[91.6,139.5,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[80.6,132.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[99.7,108.2,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[66.5,98.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[80.8,135.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[85.0,161.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[62.5,138.5,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[98.7,151.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[92.6,155.2,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[67.6,166.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[86.7,135.9,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[96.9,135.9,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[70.4,147.8,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[96.9,193.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[73.6,160.4,3.4],"c":"force2","parte":"d"},{"t":"line","p":[48,135.0,116,135.0],"c":"force","w":3.4,"parte":"f"},{"t":"text","p":[82,230],"s":"25 clienti","size":14.5,"c":"muted"},{"t":"circle","p":[213.1,83.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[194.2,120.0,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[224.7,78.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[221.7,84.0,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[192.6,109.0,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[191.8,106.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[210.1,97.1,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[186.1,81.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[198.4,72.9,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[218.7,71.8,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[205.2,92.2,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[214.2,143.4,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[186.9,110.0,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[216.0,92.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[217.5,86.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[200.6,87.5,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[187.9,88.7,3.4],"c":"force2","parte":"d"},{"t":"line","p":[172,90.0,240,90.0],"c":"force","w":3.4,"parte":"f"},{"t":"text","p":[206,230],"s":"40 clienti","size":14.5,"c":"muted"},{"t":"circle","p":[317.2,58.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[340.2,41.1,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[347.2,63.0,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[324.2,38.1,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[331.0,46.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[339.9,35.1,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[341.9,48.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[347.8,40.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[313.6,29.4,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[346.7,69.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[323.6,68.4,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[322.5,32.9,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[322.7,48.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[316.0,52.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[337.6,57.5,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[311.9,44.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[349.5,24.0,3.4],"c":"force2","parte":"d"},{"t":"line","p":[296,45.0,364,45.0],"c":"force","w":3.4,"parte":"f"},{"t":"text","p":[330,230],"s":"55 clienti","size":14.5,"c":"muted"},{"t":"line","p":[116,135,172,90],"c":"force","w":1.8,"dash":true,"parte":"f"},{"t":"line","p":[240,90,296,45],"c":"force","w":1.8,"dash":true,"parte":"f"},{"t":"text","p":[30,24],"s":"incasso","size":14.5,"c":"muted","a":"start"}]}
---
$$\operatorname{Var}(S)=\parte{d}{E(N)\,\sigma^2}+\parte{f}{\operatorname{Var}(N)\,\mu^2}$$

[d] $E(N)\,\sigma^2$ : dentro ogni colonna: le spese variano anche a clienti fissati
[f] $\operatorname{Var}(N)\,\mu^2$ : fra una colonna e l'altra: i clienti cambiano da un giorno all'altro
:::

Le due formule valgono per ogni coppia, discreta o continua, legata in qualunque modo. Il guadagno pratico sta nella scelta della variabile da fissare: si prende quella che, una volta nota, rende ordinario il resto del problema. Nel negozio è il numero dei clienti, in una coda è il numero di persone davanti, in un gioco è l'esito della prima mossa.

::: legge Retta di minimo errore quadratico medio
Fra tutte le rette, quella che rende minimo l'errore quadratico medio $E\big((Y-a-bX)^2\big)$ è $\hat Y=E(Y)+\rho\,\dfrac{\sigma_Y}{\sigma_X}\,(X-E(X))$, con errore $\sigma_Y^2(1-\rho^2)$. Se la coppia è normale, è anche la migliore fra tutte le funzioni.
:::

Per la legge della somma di due variabili indipendenti si percorrono tutti i modi di ottenere lo stesso totale: $P(X+Y=s)=\sum_xp_X(x)\,p_Y(s-x)$, e nel caso continuo $f_{X+Y}(s)=\int f_X(x)\,f_Y(s-x)\,dx$. L'operazione si chiama **convoluzione**.

| Si cerca | Strumento |
|---|---|
| media di una somma | linearità, senza ipotesi |
| varianza di una somma | varianze più due volte le covarianze |
| legge di una somma | convoluzione, con indipendenza |
| quantità che dipende da un'altra incerta | condizionare, poi mediare |

::: approfondimento Convoluzione
La somma di due dadi ha un profilo a triangolo, da due a dodici con il massimo a sette: è la convoluzione di due rettangoli. Aggiungendo un terzo dado il profilo si arrotonda, con dieci è una campana quasi perfetta. Ogni convoluzione smussa gli angoli, e questa è una prima spiegazione della normale, che le convoluzioni lasciano di forma invariata. La stessa operazione sfoca una fotografia, dove ogni punto viene distribuito sui vicini, e riverbera un suono in una cattedrale. Nelle reti neurali che analizzano le immagini i pesi della convoluzione si imparano dai dati, e il nome del metodo è rimasto quello.
:::

## Le dimostrazioni {#dimostrazione}

**La varianza a tappe.** Sia $M=E(Y\mid X)$. Dalla media a tappe, $E(Y^2)=E\big(E(Y^2\mid X)\big)=E\big(\operatorname{Var}(Y\mid X)+M^2\big)$. Sottraendo $E(Y)^2=E(M)^2$ resta $E\big(\operatorname{Var}(Y\mid X)\big)+E(M^2)-E(M)^2$, e gli ultimi due termini sono $\operatorname{Var}(M)$. $\square$

**La somma casuale.** Sia $S=X_1+\dots+X_N$ con termini indipendenti fra loro e da $N$, di media $\mu$ e varianza $\sigma^2$. Dato $N=n$, la media è $n\mu$ e la varianza $n\sigma^2$. Quindi $E(S)=E(N)\mu$ e $\operatorname{Var}(S)=E(N)\sigma^2+\operatorname{Var}(N)\mu^2$. $\square$

**La retta.** Con variabili centrate l'errore è $E((Y-bX)^2)=\sigma_Y^2-2b\operatorname{Cov}(X,Y)+b^2\sigma_X^2$, una parabola in $b$ con minimo in $b=\tfrac{\operatorname{Cov}(X,Y)}{\sigma_X^2}=\rho\tfrac{\sigma_Y}{\sigma_X}$. Sostituendo, il minimo vale $\sigma_Y^2-\rho^2\sigma_Y^2$. $\square$

## Esempi svolti {#esempi}

::: esempio Media e varianza di una somma casuale
Clienti di Poisson con media $40$, spesa di media $15$ e deviazione $20$. Quanto è probabile incassare meno di $300$ euro, se l'incasso è circa normale?

**La media.** $40\cdot 15=600$.

**La varianza.** $40\cdot 400+40\cdot 225=25\,000$; $\sigma\approx 158$.

**La probabilità.** $z=\tfrac{300-600}{158}\approx -1{,}90$, e $\Phi(-1{,}90)\approx 0{,}029$: un giorno su trentacinque.
:::

::: esempio Previsione lineare del peso
In un gruppo la statura ha media $175$ cm e deviazione $7$; il peso ha media $72$ kg e deviazione $10$; la correlazione è $0{,}5$. Quale peso si prevede per una persona di $189$ cm?

**La pendenza.** $0{,}5\cdot\tfrac{10}7\approx 0{,}714$ kg per centimetro.

**La previsione.** $72+0{,}714\cdot 14=82$ kg, con deviazione $10\sqrt{0{,}75}\approx 8{,}7$ kg.

**Al contrario.** Per una persona di $82$ kg si prevedono $175+0{,}5\cdot 0{,}7\cdot 10=178{,}5$ cm. Le due rette sono diverse, perché rispondono a domande diverse.
:::

::: esempio Densità della somma di due uniformi
$X$ e $Y$ sono uniformi fra $0$ e $1$, indipendenti. Trovare la densità di $S=X+Y$ e $P(S\le 0{,}5)$.

**La convoluzione.** Per $s\le 1$, $x$ può andare da $0$ a $s$: $f(s)=s$. Per $s$ fra $1$ e $2$, $x$ va da $s-1$ a $1$: $f(s)=2-s$.

**La forma.** Un triangolo con il vertice in $1$, come per i due dadi.

**La probabilità.** $\tfrac{0{,}5^2}2=0{,}125$, l'area del triangolo sotto la retta $x+y=0{,}5$ nel quadrato.
:::

Il programma simula ventimila giornate del negozio e scompone la varianza nelle due parti.

```python L'incasso, simulato
import random
from math import exp

def poisson(m):
    k, p, limite = 0, random.random(), exp(-m)
    while p > limite:
        k, p = k + 1, p * random.random()
    return k

random.seed(2)
giorni = []
for _ in range(20_000):
    n = poisson(40)
    # ogni spesa: 5 euro, oppure 55 una volta su cinque (media 15, varianza 400)
    giorni.append(sum(5 if random.random() < 0.8 else 55 for _ in range(n)))

m = sum(giorni) / len(giorni)
v = sum((x - m) ** 2 for x in giorni) / len(giorni)
print("media", round(m, -1), " deviazione", round(v ** 0.5, -1))
print("formula:", 40 * 15, round((40 * 400 + 40 * 225) ** 0.5, -1))
print("sotto 300 euro:", round(sum(x < 300 for x in giorni) / len(giorni), 2))
>>> uscita
media 600.0  deviazione 160.0
formula: 600 160.0
sotto 300 euro: 0.02
```

La media e la deviazione tornano. Sotto i trecento euro la simulazione trova circa due giorni su cento, la campana ne prevedeva quasi tre: con acquisti tanto diversi la distribuzione è un po' asimmetrica, e la coda a sinistra è più corta.

## Gli errori tipici {#errori}

::: errore Numero di addendi trattato come costante
$\operatorname{Var}(S)=E(N)\sigma^2$ dimentica che anche $N$ varia. Nel negozio darebbe una deviazione di $126$ euro al posto di $158$.
:::

::: errore Inversione della retta di previsione
Risolvere $\hat y=a+bx$ rispetto a $x$ per prevedere $X$ da $Y$ dà una retta troppo ripida. Si scambiano i ruoli nella formula, e la pendenza diventa $\rho\tfrac{\sigma_X}{\sigma_Y}$.
:::

::: errore Somma delle densità
$f_X+f_Y$ ha area due e descrive un'altra cosa. La densità di $X+Y$ è la convoluzione.
:::

## Esercizi {#esercizi}

::: esercizio Media e varianza di un esperimento in due stadi [base]
Si lancia una moneta: con testa si lanciano tre dadi, con croce uno solo. Quanto vale in media il punteggio totale?
>>> soluzione
**Le due tappe.** Con testa $10{,}5$, con croce $3{,}5$.
---
**La media.** $\tfrac{10{,}5+3{,}5}2=7$, cioè due dadi in media per $3{,}5$.
:::

::: esercizio Retta di previsione ed errore residuo [base]
$E(X)=10$, $\sigma_X=2$, $E(Y)=50$, $\sigma_Y=8$, $\rho=0{,}75$. Scrivi la retta di previsione di $Y$ e l'errore tipico. Quanto si prevede per $X=14$?
>>> soluzione
**La retta.** Pendenza $0{,}75\cdot\tfrac82=3$: $\hat Y=50+3(X-10)$.
---
**La previsione.** $62$, con errore $8\sqrt{1-0{,}5625}\approx 5{,}3$.
:::

::: esercizio Costo mensile di riparazioni casuali [medio]
In un mese i guasti sono di Poisson con media $5$. Ogni riparazione costa in media $200$ euro con deviazione $100$. Calcola media e deviazione della spesa mensile.
>>> soluzione
**La media.** $5\cdot 200=1000$ euro.
---
**La varianza.** $5\cdot 100^2+5\cdot 200^2=250\,000$.
---
**La deviazione.** $500$ euro. Qui domina il numero dei guasti: quattro quinti della varianza.
:::

::: esercizio Tempo medio di uscita da un labirinto [medio]
Un topo sceglie a caso fra tre porte. La prima porta fuori dopo $2$ minuti; la seconda lo riporta al punto di partenza dopo $3$; la terza dopo $5$. Ogni volta sceglie di nuovo a caso. Quanto impiega in media a uscire?
>>> soluzione
**Condizionare alla prima scelta.** $m=\tfrac13\cdot 2+\tfrac13(3+m)+\tfrac13(5+m)$.
---
**L'equazione.** $3m=10+2m$, quindi $m=10$ minuti.
---
**Il controllo.** In media fa tre scelte, ciascuna lunga in media $\tfrac{10}3$ minuti.
:::

::: esercizio Pendenze delle due rette di regressione [avanzato]
Per la stessa nuvola la retta che prevede $Y$ da $X$ ha pendenza $b=1{,}2$, e quella che prevede $X$ da $Y$ ha pendenza $b'=0{,}3$. Ricava la correlazione e il rapporto fra le deviazioni standard. Può esistere una nuvola con $b=2$ e $b'=1$?
>>> soluzione
**Il prodotto.** $b\,b'=\rho\tfrac{\sigma_Y}{\sigma_X}\cdot\rho\tfrac{\sigma_X}{\sigma_Y}=\rho^2$: $0{,}36$, quindi $\rho=0{,}6$, con il segno delle pendenze.
---
**Il rapporto.** $\tfrac{b}{b'}=\tfrac{\sigma_Y^2}{\sigma_X^2}=4$: $\sigma_Y=2\sigma_X$.
---
**L'impossibile.** Con $b=2$ e $b'=1$ si avrebbe $\rho^2=2$, più di uno: nessuna nuvola ha queste due rette.
:::

## Hai capito? {#domande}

::: domanda Scomposizione della varianza
$Y$ dipende da $X$. Se conoscessi $X$ con certezza ogni volta, quale parte di $\operatorname{Var}(Y)$ resterebbe?
( ) $\operatorname{Var}\big(E(Y\mid X)\big)$. | È la parte che sparisce, perché viene dall'ignoranza di $X$.
(x) $E\big(\operatorname{Var}(Y\mid X)\big)$. | È la variabilità di $Y$ dentro ogni fetta.
( ) Nessuna. | Sarebbe così soltanto se $Y$ fosse una funzione di $X$.
:::

::: domanda Previsione con correlazione nulla
Se $\rho=0$, la retta di previsione migliore è:
( ) Verticale. | La pendenza è $\rho\tfrac{\sigma_Y}{\sigma_X}=0$.
( ) Impossibile da calcolare. | La formula funziona, e dà una costante.
(x) Orizzontale, all'altezza della media di $Y$. | Senza legame lineare si prevede la media, con errore $\sigma_Y$.
:::

::: domanda Effetto di un numero fisso di clienti
Il negozio passa agli appuntamenti: i clienti sono esattamente $40$ ogni giorno, con le stesse spese. La varianza dell'incasso:
(x) Scende da $25\,000$ a $16\,000$. | Sparisce il termine $\operatorname{Var}(N)\mu^2$.
( ) Va a zero. | Le spese dei singoli clienti continuano a variare.
( ) Resta uguale, perché la media è la stessa. | La media resta $600$; la varianza dipende anche dalla regolarità.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con due incertezze: si fissa la prima, si calcola, si fa la media.
- La varianza totale è quella dentro le fette più quella fra le fette.
- La retta di previsione ha pendenza $\rho\tfrac{\sigma_Y}{\sigma_X}$ ed errore $\sigma_Y\sqrt{1-\rho^2}$.
- La legge di una somma di indipendenti è la convoluzione delle leggi.
:::

**Prima di questa lezione**: [Covarianza e indipendenza](unit:variabili-congiunte-2).

**Dopo questa lezione**: [Correlazione, causalità, confondimento](unit:variabili-congiunte-4).

**Per approfondire**: J. K. Blitzstein e J. Hwang, *Introduction to Probability*, il capitolo 9; S. Ross, *Introduction to Probability Models*, il capitolo sul condizionamento.
