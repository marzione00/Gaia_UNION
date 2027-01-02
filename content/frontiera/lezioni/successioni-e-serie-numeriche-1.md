---
unit: successioni-e-serie-numeriche-1
titolo: Serie e somme parziali
sottotitolo: Elenchi infiniti che puntano a un numero, e somme infinite che a volte danno un risultato
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Distanza totale di una pallina che rimbalza
Una pallina cade da un metro e a ogni rimbalzo risale a tre quarti dell'altezza precedente. I rimbalzi sono infiniti. Quanta strada percorre in tutto? E quanto tempo ci mette a fermarsi?
:::

La somma ha infiniti addendi, e il buon senso suggerirebbe un risultato infinito. Zenone di Elea ne concluse che il movimento è impossibile. La pallina però si ferma, dopo sette metri di strada e poco più di sei secondi. Alcune somme infinite danno un numero e altre crescono senza limite, anche quando gli addendi diventano piccolissimi in entrambe. Distinguere i due casi è il tema di questa stazione, e serve ogni volta che un calcolo si ripete: interessi, farmaci, algoritmi, segnali.

## L'idea in parole {#idea}

::: idea Un bersaglio e una tolleranza
Una successione è un elenco numerato che va avanti per sempre. Ha limite $L$ se, scelta una tolleranza piccola quanto si vuole, da un certo posto in poi tutti i termini stanno dentro la tolleranza. Una **serie** è una somma con infiniti addendi. La si guarda come successione: le somme dei primi termini, una dopo l'altra. Se quelle somme si avvicinano a un numero, quel numero è la somma della serie.
:::

Riempire un bicchiere versando ogni volta metà di ciò che manca: un mezzo, un quarto, un ottavo. Il livello sale sempre e l'orlo resta sopra. La somma di tutti i versamenti è un bicchiere pieno, il numero verso cui il livello tende.

L'analogia ha due limiti.

- Il bicchiere ha un orlo in vista. Di solito il limite è ignoto, e bisogna capire se esiste prima di conoscerlo.
- Versando un mezzo, un terzo, un quarto, un quinto, il bicchiere trabocca, anche se ogni versamento è più piccolo del precedente. Addendi che rimpiccioliscono sono necessari, e da soli insufficienti.

## L'esperimento guidato {#esperimento}

::: previsione Serie armonica
Si somma $1+\tfrac12+\tfrac13+\tfrac14+\dots$ senza fermarsi mai. Che cosa accade?
( ) La somma si ferma vicino a $2$.
( ) La somma si ferma vicino a $15$.
(x) La somma supera qualunque numero.
( ) Il risultato dipende dall'ordine.
>>> esito
Dopo un milione di termini la somma è appena $14{,}39$, e sembra ferma. Eppure supera $100$, dopo circa $1{,}5\cdot 10^{43}$ termini, poi $1000$, e così via. La crescita è lentissima e senza tetto. Nessun esperimento numerico può rivelarlo: serve un ragionamento.
:::

::: laboratorio successioni
{"termine":"1/n","vista":"somme","limite":null,"quanti":40,"scelte":[{"nome":"1/n","termine":"1/n","limite":null},{"nome":"1/n²","termine":"1/n^2","limite":1.6449},{"nome":"1/2ⁿ","termine":"1/2^n","limite":1}]}
---
I bastoncini sono gli addendi, i punti le somme. Confronta le tre serie con $40$ e con $5000$ termini. In quale le somme smettono di muoversi? Per la seconda, stringi la fascia: quanti termini servono per un errore di un millesimo?
:::

Gli addendi delle tre serie vanno tutti a zero, a velocità diverse. Quelli di $\tfrac1{2^n}$ si dimezzano a ogni passo, e dieci termini bastano per tre decimali. Quelli di $\tfrac1{n^2}$ calano piano: per un errore di un millesimo servono circa mille termini. Quelli di $\tfrac1n$ calano troppo piano, e la somma scappa. La velocità con cui gli addendi si riducono decide tutto.

## Il formalismo {#formalismo}

Una successione si scrive $a_1,a_2,a_3,\dots$ e il suo limite $\lim_{n\to\infty}a_n=L$, oppure $a_n\to L$. Quando il limite esiste ed è un numero, la successione **converge**. Se i termini superano ogni numero si scrive $a_n\to+\infty$: la successione **diverge**. Può anche oscillare per sempre, come $1,-1,1,-1,\dots$

::: definizione Serie e somme parziali
La **somma parziale** $S_n=a_1+a_2+\dots+a_n$ è la somma dei primi $n$ addendi. La serie $\sum_{n=1}^{\infty}a_n$ converge se la successione $S_n$ ha un limite $S$, e $S$ è la sua somma.
:::

::: legge Serie geometrica
$1+q+q^2+q^3+\dots=\dfrac1{1-q}$ se $|q|<1$. Per $|q|\ge 1$ la serie è priva di somma finita.
:::

::: lettura Il quadrato riempito a metà, a metà, a metà
{"w":412,"h":232,"items":[{"t":"rect","vuoto":true,"p":[106,16,200,200],"c":"accent","r":1,"parte":"t"},{"t":"rect","p":[106,16,100.0,200],"c":"force","r":1,"vuoto":true,"parte":"a"},{"t":"text","p":[156.0,122.0],"s":"½","size":30,"c":"force","parte":"a"},{"t":"rect","p":[206.0,16,100.0,100.0],"c":"force2","r":1,"vuoto":true,"parte":"b"},{"t":"text","p":[256.0,72.0],"s":"¼","size":26,"c":"force2","parte":"b"},{"t":"rect","p":[206.0,116.0,50.0,100.0],"c":"force3","r":1,"vuoto":true,"parte":"c"},{"t":"text","p":[231.0,172.0],"s":"⅛","size":21,"c":"force3","parte":"c"},{"t":"rect","p":[256.0,116.0,50.0,50.0],"c":"force4","r":1,"vuoto":true},{"t":"text","p":[281.0,147.0],"s":"1/16","size":13,"c":"force4"},{"t":"rect","p":[256.0,166.0,25.0,50.0],"c":"ax","r":1,"vuoto":true},{"t":"rect","p":[281.0,166.0,25.0,25.0],"c":"muted","r":1,"vuoto":true},{"t":"rect","p":[281.0,191.0,12.5,25.0],"c":"body","r":1,"vuoto":true}]}
---
$$\parte{a}{\frac12}+\parte{b}{\frac14}+\parte{c}{\frac18}+\dots=\parte{t}{1}$$

[a] $\tfrac12$ : la prima metà del quadrato
[b] $\tfrac14$ : metà di ciò che manca
[c] $\tfrac18$ : ancora metà del resto
[t] $1$ : il quadrato intero: ciò che manca scende sotto ogni soglia
:::

| Successione | Comportamento | Serie degli stessi termini |
|---|---|---|
| $\tfrac1{2^n}$ | tende a $0$ | converge a $1$ |
| $\tfrac1{n^2}$ | tende a $0$ | converge a $\tfrac{\pi^2}6\approx 1{,}645$ |
| $\tfrac1n$ | tende a $0$ | diverge |
| $\tfrac n{n+1}$ | tende a $1$ | diverge |
| $(-1)^n$ | oscilla | oscilla |

La quarta riga contiene un avvertimento utile. Se gli addendi si avvicinano a un numero diverso da zero, a ogni passo si aggiunge quasi quel numero, e la somma cresce senza limite. Perché una serie converga i suoi termini devono tendere a zero; la terza riga mostra che questo può non bastare.

Due serie convergenti si possono sommare termine a termine e moltiplicare per un numero, e i risultati si comportano come ci si aspetta. Togliere o cambiare un numero finito di addendi modifica la somma e lascia intatta la convergenza: decide sempre la coda, cioè ciò che accade da un certo punto in poi.

::: approfondimento Paradosso di Zenone
Achille insegue la tartaruga. Quando raggiunge il punto dove lei si trovava, lei è già un poco avanti, e così all'infinito. Il racconto elenca infinite tappe, e tutte insieme durano un tempo finito, perché i tempi formano una serie geometrica. La matematica risolve quindi una parte del paradosso: la somma esiste e si calcola. Resta la domanda fisica: spazio e tempo si possono dividere davvero senza fine? Nessuna misura lo ha mai verificato sotto i $10^{-19}$ metri. L'analisi descrive il movimento con una retta senza buchi perché funziona in modo eccellente; che la natura sia fatta così è un'altra affermazione.
:::

## Le dimostrazioni {#dimostrazione}

**La somma geometrica.** Sia $S_n=1+q+\dots+q^{n-1}$. Allora $qS_n=q+q^2+\dots+q^n$, e sottraendo $(1-q)S_n=1-q^n$. Se $q\neq1$, $S_n=\tfrac{1-q^n}{1-q}$. Se $|q|<1$ il termine $q^n$ tende a zero, e resta $\tfrac1{1-q}$. $\square$

**La serie armonica diverge.** Si raggruppano gli addendi a blocchi: $\tfrac13+\tfrac14>\tfrac24$, poi $\tfrac15+\dots+\tfrac18>\tfrac48$, poi otto addendi che superano $\tfrac8{16}$. Ogni blocco, lungo il doppio del precedente, vale più di $\tfrac12$. I blocchi sono infiniti, quindi la somma supera ogni numero. Il ragionamento è di Nicola Oresme, del Trecento. $\square$

## Esempi svolti {#esempi}

::: esempio Somma di una serie geometrica
La pallina cade da $1$ m e risale ogni volta a tre quarti.

**La strada.** Un metro in discesa, poi ogni rimbalzo conta due volte: $1+2\left(\tfrac34+\tfrac9{16}+\dots\right)=1+2\cdot\dfrac{3/4}{1-3/4}=7$ m.

**Il tempo.** Una caduta da altezza $h$ dura $\sqrt{2h/g}$: la prima $0{,}45$ s, e ogni durata è $\sqrt{0{,}75}\approx 0{,}866$ volte la precedente.

**La somma.** $0{,}4515\cdot\dfrac{1+0{,}866}{1-0{,}866}\approx 6{,}3$ s. Infiniti rimbalzi in poco più di sei secondi.
:::

::: esempio Accumulo di un farmaco
Un farmaco ha emivita di $6$ ore: in quel tempo la quantità nel sangue si dimezza. Se ne prendono $200$ mg ogni $8$ ore. A quanto si stabilizza?

**Il rapporto.** Dopo $8$ ore resta la frazione $q=2^{-8/6}\approx 0{,}397$.

**L'accumulo.** Subito dopo una dose si ha $200(1+q+q^2+\dots)=\dfrac{200}{1-q}\approx 332$ mg.

**L'oscillazione.** Subito prima della dose successiva ne restano $132$. Il livello oscilla fra i due valori: è il calcolo da cui nasce l'intervallo fra una compressa e l'altra. Il dosaggio lo decide il medico, che conosce anche il resto.
:::

::: esempio Sporgenza di una pila di libri
Impilando libri uguali, quanto può sporgere il più alto rispetto al bordo?

**La regola.** Il libro più alto sporge di $\tfrac12$ della propria lunghezza sul secondo, il secondo di $\tfrac14$ sul terzo, il terzo di $\tfrac16$, e così via.

**La somma.** $\tfrac12\left(1+\tfrac12+\tfrac13+\dots\right)$: con quattro libri $1{,}04$ lunghezze, con trentuno $2{,}01$.

**Il limite.** Manca: con abbastanza libri si sporge quanto si vuole. Per dieci lunghezze ne servono circa $270$ milioni.
:::

Il programma conta quanti addendi servono alla serie armonica per superare alcune soglie.

```python La serie che cresce piano
from math import exp

s, n = 0.0, 0
for soglia in (2, 4, 8, 12, 16):
    while s <= soglia:
        n += 1
        s += 1 / n
    print(f"oltre {soglia:2}: {n:9,} termini, previsti {exp(soglia - 0.5772):12,.0f}")
>>> uscita
oltre  2:         4 termini, previsti            4
oltre  4:        31 termini, previsti           31
oltre  8:     1,674 termini, previsti        1,674
oltre 12:    91,380 termini, previsti       91,382
oltre 16: 4,989,191 termini, previsti    4,989,269
```

Ogni quattro unità in più servono circa cinquantacinque volte più termini, cioè $e^4$: la somma cresce come un logaritmo.

## Gli errori tipici {#errori}

::: errore Addendi infinitesimi e convergenza
La serie armonica è il controesempio da ricordare. Gli addendi devono tendere a zero **abbastanza in fretta**, e la terza lezione misura quanto.
:::

::: errore Convergenza dedotta da un calcolo numerico
Dopo un milione di termini la somma armonica cambia alla sesta cifra decimale. Un calcolatore in virgola mobile finirebbe per fermarla davvero, e il motivo sarebbe l'arrotondamento.
:::

::: errore Formula geometrica fuori dal suo dominio
Con $q=2$ la formula darebbe $1+2+4+\dots=-1$. Prima di applicarla si controlla che $|q|<1$.
:::

## Esercizi {#esercizi}

::: esercizio Limiti di successioni elementari [base]
Per ogni successione trova il limite, se esiste: $\tfrac{3n+5}{n}$; $\tfrac{(-1)^n}n$; $2^n$; $\cos(\pi n)$.
>>> soluzione
**Le prime due.** $3+\tfrac5n\to3$. La seconda cambia segno e si schiaccia su $0$.
---
**Le altre.** $2^n\to+\infty$. $\cos(\pi n)=(-1)^n$ oscilla fra $1$ e $-1$: nessun limite.
:::

::: esercizio Somme di tre serie geometriche [base]
Calcola $1+\tfrac13+\tfrac19+\dots$; $\tfrac12-\tfrac14+\tfrac18-\dots$; $0{,}3+0{,}03+0{,}003+\dots$
>>> soluzione
**La prima.** $q=\tfrac13$: $\tfrac1{1-1/3}=\tfrac32$.
---
**La seconda.** Si raccoglie $\tfrac12$, con $q=-\tfrac12$: $\tfrac12\cdot\tfrac1{3/2}=\tfrac13$.
---
**La terza.** $\tfrac{0{,}3}{0{,}9}=\tfrac13$: è la scrittura decimale di un terzo.
:::

::: esercizio Divisione ripetuta in parti uguali [medio]
Tre amici dividono una torta in quattro parti e ne prendono una ciascuno. Con la parte avanzata ripetono il gioco, e così via. Quanta torta tocca a ciascuno? Verifica con una serie.
>>> soluzione
**Il ragionamento rapido.** Le parti sono sempre uguali fra loro, e l'avanzo tende a zero: $\tfrac13$.
---
**La serie.** $\tfrac14+\tfrac1{16}+\tfrac1{64}+\dots=\dfrac{1/4}{1-1/4}=\tfrac13$.
:::

::: esercizio Serie telescopica [medio]
Calcola $\sum_{n=1}^\infty\dfrac1{n(n+1)}$ osservando che $\dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1}$.
>>> soluzione
**Le somme parziali.** $\left(1-\tfrac12\right)+\left(\tfrac12-\tfrac13\right)+\dots+\left(\tfrac1n-\tfrac1{n+1}\right)=1-\tfrac1{n+1}$.
---
**Il limite.** $1$. Poiché $\tfrac1{(n+1)^2}<\tfrac1{n(n+1)}$, ne segue che $\sum\tfrac1{n^2}$ resta sotto $2$.
:::

::: esercizio Serie armonica priva di una cifra [avanzato]
Dalla serie armonica si cancellano tutti i termini il cui denominatore contiene la cifra $9$. Dimostra che la serie rimasta converge.
>>> soluzione
**Contare per lunghezza.** I numeri di $k$ cifre senza il $9$ sono $8\cdot 9^{k-1}$: otto scelte per la prima cifra, nove per le altre.
---
**Maggiorare.** Ciascuno è almeno $10^{k-1}$, quindi il blocco vale al più $8\left(\tfrac9{10}\right)^{k-1}$.
---
**Sommare i blocchi.** $8\cdot\dfrac1{1-0{,}9}=80$: la somma resta sotto $80$.
---
**La sorpresa.** Fra i numeri lunghissimi quasi tutti contengono un $9$: i termini cancellati sono la gran parte.
:::

## Hai capito? {#domande}

::: domanda Limiti di una verifica numerica
Un programma somma un miliardo di termini di una serie e il risultato cambia ormai soltanto alla nona cifra. Che cosa se ne può concludere?
( ) La serie converge. | Anche la serie armonica si comporta così.
(x) Niente di certo sulla convergenza. | Serve un ragionamento sulla velocità con cui calano gli addendi.
( ) La somma è giusta alla nona cifra. | I termini che restano sono infiniti, e insieme possono pesare molto.
:::

::: domanda Condizione necessaria di convergenza
Gli addendi di una serie tendono a $0{,}1$. La serie:
( ) Converge a $0{,}1$. | $0{,}1$ è il limite degli addendi; le somme fanno un'altra strada.
( ) Converge se gli addendi decrescono. | Anche decrescendo, a ogni passo se ne aggiunge almeno un decimo.
(x) Diverge. | Da un certo punto in poi ogni dieci termini la somma cresce di quasi uno.
:::

::: domanda Ragione di una serie dalla sua somma
Quale serie geometrica ha per somma $4$, con primo termine $1$?
(x) Quella con $q=\tfrac34$. | $\tfrac1{1-q}=4$ dà $1-q=\tfrac14$.
( ) Quella con $q=\tfrac14$. | La somma sarebbe $\tfrac43$.
( ) Quella con $q=4$. | Con $q\ge 1$ la somma cresce senza limite.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Limite: da un certo posto in poi tutti i termini stanno dentro la tolleranza scelta.
- Una serie è la successione delle sue somme parziali.
- Serie geometrica: $\tfrac1{1-q}$, se $|q|<1$.
- Gli addendi devono tendere a zero, e abbastanza in fretta: la serie armonica diverge.
:::

**Prima di questa lezione**: [Completezza dei numeri reali](unit:numeri-reali-e-complessi-1).

**Dopo questa lezione**: [Limite di una successione](unit:successioni-e-serie-numeriche-2).

**Per approfondire**: R. Courant e H. Robbins, *Che cos'è la matematica?*, il capitolo 6; W. Dunham, *Viaggio attraverso il genio*.
