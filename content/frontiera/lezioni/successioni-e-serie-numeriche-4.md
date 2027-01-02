---
unit: successioni-e-serie-numeriche-4
titolo: Somme notevoli e teorema delle contrazioni
sottotitolo: Mutui, memorie che crescono, algoritmi che si dividono, calcoli che si correggono da soli
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Costo di una lista dinamica
Una lista in memoria occupa uno spazio fisso. Quando è piena, bisogna prenderne uno più grande e copiarci tutto. Aggiungendo un milione di elementi uno alla volta, quante copie si fanno se ogni volta si aggiunge un solo posto? E se ogni volta si raddoppia?
:::

Nel primo caso le copie sono circa cinquecento miliardi. Nel secondo circa un milione. La differenza sta tutta fra la somma $1+2+3+\dots$ e la somma $1+2+4+8+\dots$, e decide se un programma risponde in un istante o in ore. Le successioni e le serie delle lezioni precedenti governano la rata di un mutuo, il costo di un algoritmo, la fermata di un calcolo iterativo. In ognuno di questi casi la domanda utile è una sola: che cosa accade a lungo andare, e a quale velocità?

## L'idea in parole {#idea}

::: idea In una somma geometrica comanda un termine solo
Quando ogni addendo è un multiplo fisso del precedente, la somma intera è proporzionale al termine più grande. $1+2+4+\dots+2^k$ vale meno del doppio di $2^k$. $1+\tfrac12+\tfrac14+\dots$ vale il doppio di $1$. Tutto il resto, per quanto lungo, pesa quanto quel termine o meno.
:::

Un torneo a eliminazione diretta con mille giocatori ha $500$ partite al primo turno, $250$ al secondo, e così via. In tutto sono circa mille, il doppio del primo turno. Chi organizza prenota i campi pensando al primo giorno.

L'analogia ha due limiti.

- Il fattore deve essere lontano da $1$. Con ragione $0{,}99$ la somma vale cento volte il primo termine.
- Se i termini sono tutti uguali nessuno comanda, e conta quanti sono. È il caso dell'ordinamento, dove ogni livello costa lo stesso.

## L'esperimento guidato {#esperimento}

::: previsione Somma scontata di ricompense
Un programma che impara a giocare riceve un punto a ogni mossa, e dà a ogni punto futuro un peso ridotto dell'$1\%$ per ogni mossa di attesa. Quanto vale per lui giocare per sempre?
( ) Infinito
( ) $99$ punti
(x) $100$ punti
( ) $1{,}01$ punti
>>> esito
$1+0{,}99+0{,}99^2+\dots=\tfrac1{1-0{,}99}=100$. Il fattore di sconto trasforma un futuro infinito in un numero finito, e ne fissa l'orizzonte: dopo un centinaio di mosse i premi contano poco. Gli algoritmi di apprendimento per rinforzo usano proprio questa serie.
:::

::: laboratorio successioni
{"termine":"0.9^n","vista":"somme","da":0,"limite":10,"eps":1,"quanti":40}
---
Con sconto $0{,}9$ la somma tende a $10$. Dopo quanti termini manca meno del dieci per cento? Dividi $\varepsilon$ per dieci: quanti termini in più? E ancora per dieci?
:::

Ogni divisione per dieci costa circa ventidue termini, sempre gli stessi: $\tfrac{\ln10}{-\ln0{,}9}\approx21{,}9$. Un errore che si riduce di un fattore fisso a ogni passo si chiama **convergenza lineare**, perché il numero di cifre giuste cresce in modo proporzionale ai passi. È il ritmo della maggior parte dei metodi iterativi.

## Il formalismo {#formalismo}

::: legge Somme notevoli
$1+2+\dots+n=\dfrac{n(n+1)}2$; $\quad1+q+\dots+q^{n-1}=\dfrac{1-q^n}{1-q}$; $\quad1+\tfrac12+\dots+\tfrac1n\approx\ln n+0{,}577$.
:::

Un algoritmo che divide un problema di dimensione $n$ in due metà, e spende $c\,n$ per dividere e ricomporre, ha un albero di livelli. Ogni livello ha il doppio dei problemi, ciascuno grande la metà.

| Chiamate su $\tfrac n2$ | Costo dei livelli | Somma | Esempio |
|---|---|---|---|
| una | $n,\tfrac n2,\tfrac n4,\dots$ | circa $2n$ | cercare la mediana |
| due | $n,n,n,\dots$ | $n\log_2n$ | ordinare |
| quattro | $n,2n,4n,\dots$ | circa $2n^2$ | moltiplicare numeri a blocchi |

Nella prima riga comanda la cima, nella terza il fondo, nella seconda tutti i livelli pesano uguale.

::: definizione Contrazione e punto fisso
Una funzione $f$ è una **contrazione** se per qualche $q<1$ vale $|f(x)-f(y)|\le q|x-y|$ per ogni $x,y$. Un **punto fisso** è un $c$ con $f(c)=c$.
:::

::: lettura Quanto manca, da ciò che si vede
{"w":330,"h":250,"items":[{"t":"line","p":[48.0,218,258.6,218],"c":"muted","w":1.4},{"t":"line","p":[48.0,218,48.0,22.5],"c":"muted","w":1.4},{"t":"line","p":[48.0,218,239.8,26.2],"c":"ax","w":2},{"t":"poly","pts":[[48.0,30.0],[53.2,30.1],[58.3,30.3],[63.5,30.6],[68.7,31.1],[73.8,31.8],[79.0,32.6],[84.2,33.5],[89.4,34.5],[94.5,35.7],[99.7,37.1],[104.9,38.5],[110.0,40.1],[115.2,41.9],[120.4,43.8],[125.6,45.8],[130.7,47.9],[135.9,50.2],[141.1,52.6],[146.2,55.1],[151.4,57.7],[156.6,60.5],[161.7,63.4],[166.9,66.4],[172.1,69.5],[177.2,72.7],[182.4,76.0],[187.6,79.5],[192.8,83.0],[197.9,86.7],[203.1,90.4],[208.3,94.3],[213.4,98.2],[218.6,102.2],[223.8,106.4],[229.0,110.6],[234.1,114.8],[239.3,119.2],[244.5,123.6],[249.6,128.1],[254.8,132.7]],"c":"force3","w":2.6},{"t":"poly","pts":[[236.0,218],[236.0,116.4],[149.6,116.4],[149.6,56.8],[209.2,56.8],[209.2,95.0],[171.0,95.0],[171.0,68.8],[197.2,68.8],[197.2,86.1],[179.9,86.1],[179.9,74.4],[191.6,74.4]],"c":"force","w":2},{"t":"circle","p":[186.9,79.1,5],"c":"accent"},{"t":"line","p":[186.9,79.1,186.9,218],"c":"accent","w":1.8,"dash":true,"parte":"m"},{"t":"text","p":[186.9,238],"s":"c","size":18,"i":true,"c":"accent","parte":"m"},{"t":"text","p":[240.0,238],"s":"x₀","size":16,"i":true,"c":"force","parte":"p"},{"t":"text","p":[60.0,24],"s":"y = f(x)","size":15,"i":true,"c":"force3","a":"start"},{"t":"text","p":[247.8,34.2],"s":"y = x","size":15,"i":true,"c":"ax","a":"start"},{"t":"arrow","p":[149.6,206.7,209.2,206.7],"c":"force2","w":2.6,"parte":"p"},{"t":"text","p":[143.6,211.7],"s":"un passo","size":14,"c":"force2","a":"end","parte":"p"}]}
---
$$\parte{m}{|x_n-c|}\;\le\;\frac{q}{1-q}\,\parte{p}{|x_n-x_{n-1}|}$$

[m] $|x_n-c|$ : la distanza dal valore cercato, che è ignoto
[p] $|x_n-x_{n-1}|$ : l'ultimo passo, che si vede
:::

::: legge Teorema delle contrazioni
Se $f$ è una contrazione di $\mathbb R$, o di un intervallo chiuso in sé, ha un solo punto fisso $c$, e la successione $x_{n+1}=f(x_n)$ tende a $c$ da qualunque punto iniziale.
:::

Il teorema garantisce anche la robustezza: un errore commesso a un passo viene ridotto dai passi successivi. Il calcolo si corregge da solo.

::: approfondimento Algoritmo PageRank
Il primo motore di ricerca di Google ordinava le pagine con una definizione circolare: una pagina è importante se la collegano pagine importanti. Il cerchio si spezza con un punto fisso. Si immagina un visitatore che con probabilità $0{,}85$ segue un collegamento a caso, e altrimenti salta su una pagina qualunque. L'importanza è la probabilità di trovarlo lì a lungo andare. La regola che aggiorna le probabilità è una contrazione con $q=0{,}85$ nella distanza che somma i valori assoluti delle differenze, quindi il punto fisso esiste, è unico, e si raggiunge da qualunque partenza. L'errore dopo $k$ passi è al più $2\cdot0{,}85^k$: per un milionesimo bastano $90$ passi, per un miliardo di pagine come per dieci. Il salto casuale serve proprio a garantire quel fattore minore di uno.
:::

## Le dimostrazioni {#dimostrazione}

**Il teorema delle contrazioni.** I passi si riducono: $|x_{n+1}-x_n|\le q|x_n-x_{n-1}|\le\dots\le q^n|x_1-x_0|$. Fra $x_n$ e $x_m$, con $m>n$, la distanza è al più $|x_1-x_0|(q^n+q^{n+1}+\dots)=\tfrac{q^n}{1-q}|x_1-x_0|$, che tende a zero: la successione è di Cauchy e converge a un numero $c$. Poiché $|f(x_n)-f(c)|\le q|x_n-c|\to0$, si ha $f(c)=c$. Due punti fissi $c$ e $d$ darebbero $|c-d|\le q|c-d|$, possibile soltanto se $c=d$. $\square$

**La rata.** Un debito $P$ con tasso mensile $r$ si estingue in $n$ rate $R$. La rata versata dopo $k$ mesi vale oggi $\tfrac R{(1+r)^k}$. La somma dei valori odierni deve fare $P$: $P=R\cdot\dfrac{1-(1+r)^{-n}}r$, da cui $R=\dfrac{Pr}{1-(1+r)^{-n}}$. $\square$

## Esempi svolti {#esempi}

::: esempio Costo ammortizzato del raddoppio
Quanto costa in media aggiungere un elemento, se lo spazio raddoppia ogni volta che è pieno?

**Le copie.** Avvengono quando gli elementi sono $1,2,4,8,\dots$ e ne costano altrettante: $1+2+4+\dots+2^k<2\cdot2^k$.

**Con un milione.** $1\,048\,575$ copie in tutto, circa una per elemento. Ogni tanto un'aggiunta è lentissima, e in media costa una copia.

**Un posto alla volta.** $1+2+\dots+999\,999\approx 5\cdot 10^{11}$. Un posto in più o mille posti in più danno lo stesso andamento quadratico; serve un fattore, anche $1{,}1$.
:::

::: esempio Rata di un mutuo
$150\,000$ euro al $3\%$ annuo, rate mensili per vent'anni. Quanto vale la rata? Quanti interessi si pagano?

**Il tasso mensile.** $r=0{,}0025$, $n=240$.

**La rata.** $\dfrac{150\,000\cdot0{,}0025}{1-1{,}0025^{-240}}\approx831{,}90$ euro.

**Gli interessi.** $240\cdot831{,}90-150\,000\approx49\,655$ euro, un terzo del debito. Il primo mese $375$ euro della rata sono interessi, l'ultimo mese circa $2$.
:::

::: esempio Punto fisso del coseno
Premendo ripetutamente il tasto $\cos$ di una calcolatrice in radianti, il numero si ferma a $0{,}739085$. Perché?

**La contrazione.** Dopo il primo passo si resta fra $\cos1\approx0{,}54$ e $1$, e lì il coseno avvicina due punti di un fattore al più $\sin1\approx0{,}84$.

**Il punto fisso.** È l'unica soluzione di $\cos c=c$.

**La velocità.** Vicino a $c$ il fattore è $\sin c\approx0{,}674$: ogni sei passi circa si guadagna una cifra.
:::

Il programma segue la successione del coseno e confronta l'errore vero con la garanzia calcolata dall'ultimo passo.

```python Quanto manca davvero
from math import cos, sin

q = sin(1)
c = 0.7390851332151607
x = 1.0
for n in range(1, 41):
    prima, x = x, cos(x)
    if n in (5, 10, 20, 40):
        garanzia = q / (1 - q) * abs(x - prima)
        print(f"n = {n:2}  x = {x:.9f}  errore {abs(x - c):.1e}  garanzia {garanzia:.1e}")
>>> uscita
n =  5  x = 0.701368774  errore 3.8e-02  garanzia 4.9e-01
n = 10  x = 0.744237355  errore 5.2e-03  garanzia 6.8e-02
n = 20  x = 0.739184400  errore 9.9e-05  garanzia 1.3e-03
n = 40  x = 0.739085170  errore 3.7e-08  garanzia 4.8e-07
```

La garanzia è prudente, circa tredici volte l'errore vero, e si calcola senza conoscere il risultato.

## Gli errori tipici {#errori}

::: errore Arresto basato sull'ampiezza del passo
Con $q=0{,}99$ l'errore può essere $99$ volte l'ultimo passo. Il fattore $\tfrac q{1-q}$ va sempre messo nel conto.
:::

::: errore Somma di importi riferiti a date diverse
Mille euro fra dieci anni e mille euro oggi si confrontano soltanto dopo averli scontati allo stesso istante.
:::

::: errore Costo dedotto dalla sola profondità
Un albero profondo $\log_2n$ può costare $2n$, $n\log_2n$ oppure $2n^2$. Decide il rapporto fra il costo di un livello e quello del precedente.
:::

## Esercizi {#esercizi}

::: esercizio Valore attuale di una rendita perpetua [base]
Quanto vale oggi una rendita di $1000$ euro all'anno, per sempre, con un tasso del $4\%$ e primo versamento fra un anno? Quale parte del valore viene dai primi cinquant'anni?
>>> soluzione
**La serie.** $\dfrac{1000}{1{,}04}+\dfrac{1000}{1{,}04^2}+\dots=\dfrac{1000}{0{,}04}=25\,000$ euro.
---
**I primi cinquanta.** $25\,000\,(1-1{,}04^{-50})\approx21\,482$: l'$86\%$. L'eternità restante vale il $14\%$.
:::

::: esercizio Numero di confronti di un ordinamento per fusione [base]
Per ordinare si divide la lista in due metà, si ordinano, e si fondono con al più $n$ confronti. Quanti confronti per $n=1024$? Quanti ne farebbe un metodo che confronta tutte le coppie?
>>> soluzione
**I livelli.** $\log_21024=10$ livelli, ciascuno al più $1024$ confronti: $10\,240$.
---
**Tutte le coppie.** $\tfrac{1024\cdot1023}2=523\,776$, cinquanta volte tanti.
:::

::: esercizio Costo lineare della selezione [medio]
Un algoritmo per la mediana esamina $n$ elementi, ne scarta in media un quarto e ricomincia sui restanti. Quanti elementi esamina in tutto, in media?
>>> soluzione
**La serie.** $n+\tfrac34n+\left(\tfrac34\right)^2n+\dots$
---
**La somma.** $\dfrac n{1-3/4}=4n$. Il costo resta proporzionale a $n$, senza il logaritmo dell'ordinamento.
---
**Se ne scartasse un centesimo.** $100n$: ancora lineare, con una costante scomoda.
:::

::: esercizio Iterazione priva di contrazione [medio]
Per risolvere $x^2=5$ qualcuno propone $x_{n+1}=\tfrac5{x_n}$. Perché fallisce? Come la si ripara con una media?
>>> soluzione
**Il guasto.** Da $x_0=2$: $2{,}5$, poi $2$, poi $2{,}5$. Applicata due volte la funzione restituisce il punto di partenza: nessuna contrazione.
---
**La riparazione.** $x_{n+1}=\tfrac12\left(x_n+\tfrac5{x_n}\right)$: $2{,}25$; $2{,}2361$; $2{,}236068$.
---
**Perché è così rapida.** L'errore nuovo è proporzionale al quadrato del precedente. Le cifre giuste raddoppiano a ogni passo.
:::

::: esercizio Scelta del fattore di crescita [avanzato]
Una lista piena passa da $m$ a $gm$ posti, con $g>1$. Quante copie per elemento si fanno al massimo, a lungo andare? E quanta memoria può restare vuota? Che cosa si sceglie?
>>> soluzione
**Le copie.** Se l'ultima copia ha spostato $m$ elementi, le precedenti ne hanno spostati $\tfrac mg,\tfrac m{g^2},\dots$: in tutto $\dfrac m{1-1/g}=\dfrac{g}{g-1}m$. Gli elementi sono almeno $m$, quindi al più $\tfrac g{g-1}$ copie ciascuno.
---
**La memoria vuota.** Subito dopo una copia lo spazio è $g$ volte quello usato: la parte vuota arriva a $1-\tfrac1g$.
---
**Il compromesso.** $g=2$: due copie, metà vuota. $g=1{,}5$: tre copie, un terzo vuoto. $g=1{,}125$: nove copie, un nono vuoto. I linguaggi scelgono valori diversi in questo intervallo.
:::

## Hai capito? {#domande}

::: domanda Termine dominante di una somma geometrica
$1+3+9+\dots+3^{20}$ vale circa:
(x) Una volta e mezza $3^{20}$. | $\tfrac{3^{21}-1}2\approx1{,}5\cdot3^{20}$.
( ) Venti volte $3^{20}$. | Sarebbe così se i termini fossero tutti grandi quanto l'ultimo.
( ) $3^{210}$ | È il prodotto dei termini, perché gli esponenti si sommano.
:::

::: domanda Indipendenza dal valore iniziale
Un metodo basato su una contrazione parte da un valore molto lontano dalla soluzione. Che cosa accade?
( ) Può arrivare a una soluzione diversa. | Il punto fisso di una contrazione è unico.
( ) Può divergere. | La distanza dal punto fisso si riduce a ogni passo.
(x) Arriva alla stessa soluzione, con qualche passo in più. | I passi aggiuntivi crescono come il logaritmo della distanza iniziale.
:::

::: domanda Crescita geometrica e crescita aritmetica
Una lista cresce di mille posti ogni volta che è piena. Per un milione di elementi le copie sono circa:
( ) Un milione | Servirebbe una crescita con un fattore fisso.
(x) Cinquecento milioni | $1000+2000+\dots+999\,000=1000\cdot\tfrac{999\cdot1000}2$: migliora di mille volte, e resta quadratico.
( ) Mille | Sono le volte in cui si copia; ogni volta si copiano tutti gli elementi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In una somma geometrica comanda il termine più grande.
- Crescere per un fattore costa poco in media; crescere per aggiunte fisse costa in modo quadratico.
- Una contrazione ha un solo punto fisso, e ripeterla lo trova da ovunque.
- L'errore si stima dall'ultimo passo, moltiplicato per $\tfrac q{1-q}$.
:::

**Prima di questa lezione**: [Criteri di convergenza](unit:successioni-e-serie-numeriche-3).

**Dopo questa lezione**: [Nozione di limite e di continuità](unit:limiti-e-continuita-1).

**Per approfondire**: T. H. Cormen, C. E. Leiserson, R. L. Rivest e C. Stein, *Introduzione agli algoritmi e strutture dati*, i capitoli sulle ricorrenze e sull'analisi ammortizzata; R. L. Graham, D. E. Knuth e O. Patashnik, *Matematica concreta*, il capitolo 2.
