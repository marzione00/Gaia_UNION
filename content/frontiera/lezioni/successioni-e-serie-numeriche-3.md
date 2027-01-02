---
unit: successioni-e-serie-numeriche-3
titolo: Criteri di convergenza
sottotitolo: Quattro prove da fare nell'ordine giusto, e la stima di ciò che resta fuori
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Criterio di arresto per una serie
Un programma calcola $e$ sommando $1+1+\tfrac12+\tfrac16+\tfrac1{24}+\dots$ Dopo quanti termini può fermarsi, con la garanzia di avere dieci cifre giuste? La stessa domanda, per $1+\tfrac14+\tfrac19+\tfrac1{16}+\dots$, ha una risposta molto diversa. Perché?
:::

Di quasi nessuna serie si sa scrivere la somma esatta. Ciò che serve in pratica sono due informazioni: se la somma esiste, e quanto si sbaglia fermandosi al termine $n$. Entrambe si ottengono confrontando la serie con una che si conosce già. Le due serie di riferimento sono quella geometrica e quella dei reciproci delle potenze.

## L'idea in parole {#idea}

::: idea Misurarsi con chi si conosce
Se ogni addendo sta sotto quello corrispondente di una serie che converge, anche la somma sta sotto, e converge. Se sta sopra quello di una serie che diverge, diverge. Contano gli addendi da un certo punto in poi, e le costanti davanti sono senza importanza: conta la **velocità** con cui calano.
:::

Per sapere se un'auto sconosciuta tiene l'autostrada la si mette in coda a una nota. Se sta dietro a una che si ferma, si ferma. Se sta davanti a una che viaggia per sempre, viaggia per sempre. Se sta dietro a una che viaggia per sempre, il confronto resta muto.

L'analogia ha due limiti.

- Vale per addendi positivi. Con segni alterni i termini si compensano, e una somma può fermarsi anche se la serie dei valori assoluti scappa.
- La macchina di confronto va scelta bene. Una scelta sbagliata lascia senza risposta, ed è un difetto del confronto, che va rifatto.

## L'esperimento guidato {#esperimento}

::: previsione Velocità di convergenza di tre serie
Quale fra queste somme, fermata dopo dieci termini, è più vicina al suo valore finale?
( ) $\sum\tfrac1{n^2}$
( ) $\sum\tfrac1{2^n}$
(x) $\sum\tfrac1{n!}$
( ) Sono circa uguali.
>>> esito
Per $\tfrac1{n^2}$ manca ancora circa $0{,}095$. Per $\tfrac1{2^n}$ manca $0{,}001$. Per $\tfrac1{n!}$ mancano tre centomilionesimi. Il fattoriale batte ogni potenza e ogni esponenziale: dividere ogni volta per un numero più grande fa crollare gli addendi.
:::

::: laboratorio successioni
{"termine":"(-1)^(n+1)/n","vista":"somme","limite":0.6931,"eps":0.05,"quanti":40,"scelte":[{"nome":"(−1)ⁿ⁺¹/n","termine":"(-1)^(n+1)/n","limite":0.6931},{"nome":"1/(n·2ⁿ)","termine":"1/(n*2^n)","limite":0.6931},{"nome":"1/√n","termine":"1/sqrt(n)","limite":null}]}
---
Le prime due serie hanno la stessa somma, $\ln2$. Quanti termini servono a ciascuna per restare entro $0{,}05$? E entro $0{,}001$? La terza ha addendi che tendono a zero: guarda che cosa fanno le sue somme.
:::

La prima oscilla attorno al limite, e l'errore è sempre minore del primo termine trascurato. La seconda arriva subito. Per lo stesso numero si può scegliere la serie veloce: i calcolatori lo fanno per logaritmi, seni ed esponenziali. La terza cresce circa come $2\sqrt n$, senza fermarsi.

## Il formalismo {#formalismo}

Una serie di riferimento serve più di tutte: $\sum\tfrac1{n^p}$ converge se $p>1$ e diverge se $p\le1$.

::: legge Criteri per le serie numeriche
- **Termine.** Se $a_n$ non tende a zero, la serie diverge.
- **Confronto asintotico.** Se $a_n,b_n>0$ e $\tfrac{a_n}{b_n}\to c$ con $0<c<\infty$, le due serie hanno lo stesso comportamento.
- **Rapporto.** Se $\left|\tfrac{a_{n+1}}{a_n}\right|\to r$: converge per $r<1$, diverge per $r>1$, è muto per $r=1$.
- **Leibniz.** Se $b_n$ decresce a zero, $\sum(-1)^nb_n$ converge, e l'errore è minore del primo termine trascurato.
:::

::: lettura Il resto di una serie veloce
{"w":412,"h":218,"items":[{"t":"line","p":[28,176,398,176],"c":"muted","w":1.4},{"t":"rect","p":[40,44,28,132],"c":"ax","r":2,"vuoto":true},{"t":"rect","p":[74,100,28,76],"c":"ax","r":2,"vuoto":true},{"t":"rect","p":[108,132,28,44],"c":"ax","r":2,"vuoto":true},{"t":"line","p":[139,22,139,184],"c":"muted","w":1.6,"dash":true},{"t":"rect","p":[142,151.4,28,24.6],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[142,151.4,28,24.6],"c":"force2","r":2,"parte":"a"},{"t":"rect","p":[176,156.3,28,19.7],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[176,159.0,28,17.0],"c":"force","r":2,"parte":"r"},{"t":"rect","p":[210,160.2,28,15.8],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[210,164.3,28,11.7],"c":"force","r":2,"parte":"r"},{"t":"rect","p":[244,163.4,28,12.6],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[244,168.0,28,8.0],"c":"force","r":2,"parte":"r"},{"t":"rect","p":[278,165.9,28,10.1],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[278,170.5,28,5.5],"c":"force","r":2,"parte":"r"},{"t":"rect","p":[312,167.9,28,8.1],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[312,172.2,28,3.8],"c":"force","r":2,"parte":"r"},{"t":"rect","p":[346,169.5,28,6.5],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[346,173.4,28,2.6],"c":"force","r":2,"parte":"r"},{"t":"text","p":[88.0,206],"s":"sommati","size":14.5,"c":"ax"},{"t":"text","p":[156.0,206],"s":"aₙ₊₁","size":15,"c":"force2","parte":"a"},{"t":"text","p":[286,206],"s":"il resto","size":14.5,"c":"force","parte":"r"},{"t":"text","p":[176,118],"s":"il tetto geometrico","size":14.5,"c":"force3","a":"start","parte":"g"}]}
---
$$\parte{r}{R_n}\;\le\;\parte{a}{a_{n+1}}\,\parte{g}{\big(1+q+q^2+\dots\big)}=\frac{a_{n+1}}{1-q}$$

[r] $R_n$ : ciò che manca, tutto quello che viene dopo il termine $n$
[a] $a_{n+1}$ : il primo termine trascurato
[g] $1+q+q^2+\dots$ : se ogni termine è al più $q$ volte il precedente, il resto sta sotto una serie geometrica
:::

::: definizione Convergenza assoluta e semplice
$\sum a_n$ converge **assolutamente** se converge $\sum|a_n|$; in tal caso converge anche $\sum a_n$, e l'ordine degli addendi è indifferente. Se converge soltanto $\sum a_n$, la convergenza è **semplice**.
:::

La distinzione conta nei calcoli: con la convergenza assoluta si possono sommare gli addendi in qualunque ordine, anche da più calcolatori in parallelo.

In pratica si procede così.

| Se vedi | Prova con |
|---|---|
| addendi che restano lontani da zero | il criterio del termine: diverge |
| potenze di $n$, radici, polinomi | il confronto con $\tfrac1{n^p}$ |
| esponenziali $c^n$, fattoriali | il rapporto |
| segni alterni | prima i valori assoluti, poi Leibniz |

Il confronto asintotico merita la precedenza, perché chiede soltanto di guardare chi comanda. In $\tfrac{5n+\ln n}{n^3-2n}$ sopra comanda $5n$ e sotto $n^3$: la serie si comporta come $\sum\tfrac5{n^2}$, e il $5$ è irrilevante. Se dentro c'è una funzione che si avvicina a zero, la si sostituisce con la sua approssimazione: $\sin\tfrac1n$ vale circa $\tfrac1n$ e $1-\cos\tfrac1n$ circa $\tfrac1{2n^2}$, quindi la prima serie diverge e la seconda converge. La formula di Taylor darà una regola generale per queste sostituzioni.

Per orientarsi basta una scala di velocità. Per $n$ grande, $\ln n\ll n^p\ll c^n\ll n!\ll n^n$, con $p>0$ e $c>1$: ogni quantità, divisa per la successiva, tende a zero.

Anche per le potenze il resto si stima in una riga. Per $\sum\tfrac1{n^p}$ con $p>1$, ciò che manca dopo il termine $n$ è circa $\dfrac1{(p-1)\,n^{p-1}}$. Con $p=2$ si trova $\tfrac1n$: per una cifra in più servono dieci volte più termini. Con $p=4$ si trova $\tfrac1{3n^3}$, e dieci volte più termini danno tre cifre. La differenza con una serie geometrica, dove ogni cifra costa un numero fisso di termini, è enorme, e spiega perché per calcolare si cercano serie con esponenziali o fattoriali.

::: approfondimento Riordinamento di una serie convergente
$1-\tfrac12+\tfrac13-\tfrac14+\dots=\ln2\approx 0{,}693$. Gli stessi addendi, presi in un altro ordine, due positivi e un negativo alla volta, $1+\tfrac13-\tfrac12+\tfrac15+\tfrac17-\tfrac14+\dots$, danno $\tfrac32\ln2\approx 1{,}040$. Nessun termine è stato aggiunto o tolto. Bernhard Riemann dimostrò che una serie a convergenza semplice può essere riordinata in modo da dare qualunque somma si voglia: la parte positiva e la parte negativa sono entrambe infinite, e si può dosare quanto prendere dall'una e dall'altra. Con la convergenza assoluta il fenomeno sparisce. La proprietà commutativa, che sembra parte della natura dell'addizione, vale per somme finite e per serie assolutamente convergenti.
:::

## Le dimostrazioni {#dimostrazione}

**Le potenze.** Si raggruppano i termini di $\sum\tfrac1{n^p}$ in blocchi da $2^k$ a $2^{k+1}-1$. Ogni blocco ha $2^k$ termini, ciascuno al più $\tfrac1{2^{kp}}$, quindi vale al più $\left(2^{1-p}\right)^k$. Se $p>1$ è una serie geometrica con ragione minore di $1$. Se $p\le1$ i termini superano quelli della serie armonica. $\square$

**Il rapporto.** Se $r<1$ si sceglie $q$ fra $r$ e $1$. Da un certo indice in poi $|a_{n+1}|\le q|a_n|$, quindi la serie sta sotto una geometrica di ragione $q$. Se $r>1$ gli addendi crescono in valore assoluto, e il criterio del termine conclude. $\square$

**Leibniz.** Le somme di posto pari e quelle di posto dispari sono una crescente e l'altra decrescente, ciascuna limitata dall'altra. Entrambe convergono, e la loro differenza $b_{n+1}$ tende a zero, quindi il limite è lo stesso. Esso sta sempre fra due somme consecutive, da cui la stima dell'errore. $\square$

## Esempi svolti {#esempi}

::: esempio Applicazione di tre criteri
Studiare $\sum\tfrac{n+3}{n^3+1}$, $\sum\tfrac{n^2}{3^n}$ e $\sum\tfrac{2n}{5n+1}$.

**La prima.** Per $n$ grande somiglia a $\tfrac n{n^3}=\tfrac1{n^2}$, e il rapporto con $\tfrac1{n^2}$ tende a $1$: converge.

**La seconda.** $\tfrac{(n+1)^2}{3^{n+1}}\cdot\tfrac{3^n}{n^2}=\tfrac13\left(1+\tfrac1n\right)^2\to\tfrac13$: converge.

**La terza.** Gli addendi tendono a $\tfrac25$: diverge.
:::

::: esempio Serie a segni alterni
Studiare $\sum\dfrac{(-1)^n}{\sqrt n}$ e $\sum\dfrac{(-1)^n\,n}{n^3+1}$.

**I valori assoluti della prima.** $\tfrac1{\sqrt n}$ ha $p=\tfrac12$: diverge. La convergenza assoluta manca.

**Leibniz per la prima.** $\tfrac1{\sqrt n}$ decresce a zero: converge semplicemente. L'errore dopo $n$ termini è sotto $\tfrac1{\sqrt{n+1}}$, quindi per due cifre ne servono diecimila.

**La seconda.** I valori assoluti somigliano a $\tfrac1{n^2}$: converge assolutamente, e Leibniz diventa superfluo.
:::

::: esempio Dieci cifre del numero $e$
Quanti termini di $\sum\tfrac1{n!}$ servono perché l'errore sia minore di $10^{-10}$?

**Il resto.** Dopo $\tfrac1{n!}$, il primo termine trascurato è $\tfrac1{(n+1)!}$ e ogni successivo è al più $\tfrac1{n+2}$ volte il precedente.

**La stima.** $R_n\le\tfrac1{(n+1)!}\cdot\tfrac{n+2}{n+1}$. Per $n=13$ vale $1{,}2\cdot 10^{-11}$, per $n=12$ è $1{,}7\cdot 10^{-10}$.

**Il risultato.** Basta arrivare a $\tfrac1{13!}$: quattordici addendi.
:::

::: esempio Correzione del resto con un integrale
Calcolare $\sum\tfrac1{n^2}$ con dieci termini e un errore di un decimillesimo.

**La somma parziale.** $S_{10}\approx 1{,}5498$: ne manca parecchio, quasi un decimo.

**Il resto.** Ogni termine $\tfrac1{n^2}$ è vicino a $\tfrac1{n-1/2}-\tfrac1{n+1/2}$, che si accorcia: il resto è circa $\tfrac1{10{,}5}\approx 0{,}0952$.

**Il risultato.** $1{,}5498+0{,}0952=1{,}6450$, contro $\tfrac{\pi^2}6=1{,}6449$. Stimare il resto vale quanto sommare migliaia di termini.
:::

Il programma si ferma da solo quando la stima del resto scende sotto la tolleranza.

```python Fermarsi con una garanzia
from math import e

def calcola(tolleranza):
    termine, s, n = 1.0, 1.0, 0
    while True:
        n += 1
        termine /= n
        s += termine
        prossimo = termine / (n + 1)
        if prossimo * (n + 2) / (n + 1) < tolleranza:
            return s, n

for tolleranza in (1e-3, 1e-6, 1e-10):
    s, n = calcola(tolleranza)
    print(f"{tolleranza:.0e}: n = {n:2}  {s:.11f}  garanzia rispettata {abs(s - e) < tolleranza}")
>>> uscita
1e-03: n =  6  2.71805555556  garanzia rispettata True
1e-06: n =  9  2.71828152557  garanzia rispettata True
1e-10: n = 13  2.71828182845  garanzia rispettata True
```

## Gli errori tipici {#errori}

::: errore Criterio del rapporto sulle potenze di $n$
Per $\tfrac1n$ e per $\tfrac1{n^2}$ il rapporto tende a $1$, e la prima diverge mentre la seconda converge. Quando il limite è $1$ si cambia criterio.
:::

::: errore Confronto nel verso inefficace
Stare sotto una serie che diverge, o sopra una che converge, lascia tutto aperto. $\tfrac1{n^2}\le\tfrac1n$ è vero e inutile.
:::

::: errore Termine piccolo scambiato per resto piccolo
Nella serie $\sum\tfrac1{n^2}$, quando il termine vale $10^{-6}$ l'errore è $10^{-3}$: mille volte di più. Il termine piccolo è una garanzia soltanto con una stima del resto.
:::

## Esercizi {#esercizi}

::: esercizio Studio di quattro serie [base]
Converge o diverge? $\sum\tfrac1{\sqrt{n^3}}$; $\sum\tfrac{3^n}{n!}$; $\sum\tfrac{n}{n^2+4}$; $\sum\left(1+\tfrac1n\right)$.
>>> soluzione
**Le prime due.** $p=\tfrac32>1$: converge. Rapporto $\tfrac3{n+1}\to0$: converge.
---
**Le altre.** Somiglia a $\tfrac1n$: diverge. Gli addendi tendono a $1$: diverge.
:::

::: esercizio Stima del resto per segni alterni [base]
Quanti termini di $1-\tfrac13+\tfrac15-\tfrac17+\dots=\tfrac\pi4$ servono per conoscere $\tfrac\pi4$ con errore minore di $0{,}001$?
>>> soluzione
**Il criterio di Leibniz.** Dopo $n$ termini il primo trascurato è $\tfrac1{2n+1}$.
---
**La condizione.** $\tfrac1{2n+1}<0{,}001$ dà $n\ge500$. È una serie elegante e pessima per calcolare.
:::

::: esercizio Insieme di convergenza di una serie [medio]
Per quali $x$ converge $\sum\dfrac{x^n}{n}$?
>>> soluzione
**Il rapporto.** $|x|\tfrac n{n+1}\to|x|$: converge per $|x|<1$, diverge per $|x|>1$.
---
**I due estremi.** $x=1$: serie armonica, diverge. $x=-1$: converge per Leibniz.
---
**Il risultato.** $-1\le x<1$. Le serie di potenze si studiano tutte così.
:::

::: esercizio Serie aritmetico-geometrica [medio]
Calcola $\sum_{n=1}^\infty\dfrac n{2^n}$ scrivendola come somma di serie geometriche.
>>> soluzione
**L'idea.** $\tfrac n{2^n}$ è $\tfrac1{2^n}$ ripetuto $n$ volte. Si sommano le colonne: la prima è $\tfrac12+\tfrac14+\dots=1$.
---
**Le altre colonne.** La seconda comincia da $\tfrac14$ e vale $\tfrac12$, la terza $\tfrac14$, e così via.
---
**Il totale.** $1+\tfrac12+\tfrac14+\dots=2$: il numero medio di lanci per ottenere la prima testa.
:::

::: esercizio Serie di Bertrand [avanzato]
Studia $\sum\dfrac1{n(\ln n)^p}$, da $n=2$, raggruppando i termini per potenze di due.
>>> soluzione
**Il blocco.** Fra $2^k$ e $2^{k+1}$ ci sono $2^k$ termini, ciascuno compreso fra $\dfrac1{2^{k+1}((k+1)\ln2)^p}$ e $\dfrac1{2^k(k\ln2)^p}$.
---
**La somma del blocco.** Sta fra $\dfrac{c_1}{(k+1)^p}$ e $\dfrac{c_2}{k^p}$, con due costanti.
---
**Il verdetto.** Si comporta come $\sum\tfrac1{k^p}$: converge se $p>1$, diverge se $p\le1$. Quindi $\sum\tfrac1{n\ln n}$ diverge, ancora più piano della serie armonica.
:::

## Hai capito? {#domande}

::: domanda Scelta del criterio
Quale criterio conviene per $\sum\dfrac{n^5}{2^n}$?
( ) Quello del termine. | Gli addendi tendono a zero, quindi tace.
(x) Il rapporto. | $\tfrac12\left(1+\tfrac1n\right)^5\to\tfrac12<1$: converge.
( ) Leibniz. | Serve per i segni alterni, che qui mancano.
:::

::: domanda Confronto inconcludente con la serie armonica
Per ogni $n$ si ha $0\le a_n\le\tfrac1n$. La serie $\sum a_n$:
( ) Converge, perché $a_n\to0$. | Anche $a_n=\tfrac1n$ rispetta la condizione, e diverge.
( ) Diverge, perché diverge $\sum\tfrac1n$. | Anche $a_n=\tfrac1{n^2}$ rispetta la condizione, e converge.
(x) Può fare l'una o l'altra cosa. | Stare sotto una serie divergente lascia aperte entrambe le possibilità.
:::

::: domanda Convergenza assoluta e riordinamento
Quando si può riordinare liberamente una serie senza cambiarne la somma?
(x) Quando converge assolutamente. | In quel caso ciò che resta fuori è piccolo comunque lo si ordini.
( ) Sempre: l'addizione è commutativa. | Lo è per somme finite. Con infiniti addendi l'ordine può contare.
( ) Quando i segni si alternano. | È il caso tipico in cui il riordino cambia la somma.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Riferimenti: $\sum q^n$ con $|q|<1$, $\sum\tfrac1{n^p}$ con $p>1$.
- Potenze: confronto. Esponenziali e fattoriali: rapporto. Segni alterni: Leibniz.
- Per calcolare serve una stima del resto.
- Convergenza assoluta: l'ordine è indifferente. Semplice: l'ordine conta.
:::

**Prima di questa lezione**: [Limite di una successione](unit:successioni-e-serie-numeriche-2).

**Dopo questa lezione**: [Somme notevoli e teorema delle contrazioni](unit:successioni-e-serie-numeriche-4).

**Per approfondire**: M. Spivak, *Calculus*, il capitolo 23; G. H. Hardy, *A Course of Pure Mathematics*, il capitolo VIII.
