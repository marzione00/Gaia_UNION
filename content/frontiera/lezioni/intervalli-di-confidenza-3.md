---
unit: intervalli-di-confidenza-3
titolo: Proporzioni, differenze, ricampionamento
sottotitolo: Tre casi in cui la formula della media non basta, e come uscirne
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Limite superiore con zero difetti
Hai provato venti pezzi di un nuovo fornitore e funzionano tutti. La quota di difetti osservata è $0$. La ricetta «stima più o meno $1{,}96$ errori standard» risponde $0\pm 0$: certezza assoluta di zero difetti, dopo venti prove. Nessuno ci crederebbe. Che cosa si può dire davvero?
:::

Il guasto è nella ricetta: usa l'errore standard calcolato nella stima, e lì vale zero. Questa lezione ripara il caso delle quote, passa alla differenza fra due gruppi, e chiude con un metodo che fa a meno delle formule: ripescare dal proprio campione.

## L'idea in parole {#idea}

::: idea Interrogare ogni valore
Invece di partire dalla stima e allargarsi, si passano in rassegna tutti i valori possibili di $p$, e a ognuno si chiede: se fossi tu quello vero, zero difetti su venti sarebbe una sorpresa? Restano nell'intervallo i valori che non si sorprendono. Con $p=0{,}10$ zero difetti capitano una volta su otto: resta. Con $p=0{,}30$ una volta su mille: fuori.
:::

::: idea Il campione al posto della popolazione
Per sapere quanto oscilla una statistica servirebbero molti campioni dalla popolazione. Ne abbiamo uno solo. Lo si tratta come una piccola popolazione e si pescano da lui, rimettendo ogni volta il dato nel sacchetto, tanti campioni nuovi. La loro varietà imita quella che si voleva conoscere.
:::

È come stimare quanto variano le mani di carte avendo visto un mazzo solo: si rimescola e si distribuisce mille volte.

L'analogia ha due limiti.

- Le carte distribuite sono tutte diverse. Qui ogni dato torna nel sacchetto, e nello stesso campione può comparire due o tre volte.
- Il mazzo contiene tutte le carte che esistono. Il campione manca dei valori rari, e nessun rimescolamento li può inventare.

## L'esperimento guidato {#esperimento}

::: previsione Copertura dell'intervallo di Wald
Si usa $\hat p\pm 1{,}96\sqrt{\tfrac{\hat p(1-\hat p)}n}$ con $n=20$, e la quota vera è $0{,}1$. Quante volte su cento l'intervallo la contiene?
( ) $95$, come dichiarato.
(x) Circa $88$.
( ) Circa $99$, perché è prudente.
( ) Circa $50$.
>>> esito
Riesce $88$ volte su cento, e con dieci prove scende a $65$. La colpa è soprattutto dei campioni con zero successi, in cui l'intervallo si riduce a un punto. L'intervallo di Wilson, con venti prove, riesce $96$ volte su cento.
:::

::: laboratorio intervalli
{"vista":"quote","n":20,"metodo":"semplice","quota":0.1}
---
Il grafico mostra, per ogni quota vera, quanto spesso l'intervallo la prende. Trova le zone in cui la ricetta semplice fallisce, poi passa a Wilson e al metodo esatto. Quanti dati servono perché la ricetta semplice diventi accettabile a $p=0{,}1$?
:::

Il secondo banco ripesca. I dieci dati sono spese di dieci clienti, con uno molto più alto degli altri: per la loro mediana nessuna formula semplice darebbe l'errore.

::: laboratorio intervalli
{"vista":"ripesca","valori":[4,6,7,8,9,11,14,18,27,60],"statistica":"mediana","quante":1000}
---
Guarda la forma delle mille mediane: è una campana? Poi scegli la media: quale dato decide se la media di un campione ripescato è alta o bassa?
:::

## Il formalismo {#formalismo}

**Una quota.** Si tengono i $p$ per cui $|\hat p-p|\le z\sqrt{\tfrac{p(1-p)}n}$, con l'errore calcolato in $p$ e lasciando da parte $\hat p$. È una disequazione di secondo grado, e la soluzione è l'**intervallo di Wilson**:

$$\frac{\hat p+\frac{z^2}{2n}\pm z\sqrt{\frac{\hat p(1-\hat p)}n+\frac{z^2}{4n^2}}}{1+\frac{z^2}n}.$$

Il metodo **esatto** di Clopper e Pearson usa la legge binomiale al posto della campana, e garantisce almeno il $95\%$ al prezzo di intervalli un po' più larghi.

| Dati | Ricetta semplice | Wilson | Esatto |
|---|---|---|---|
| $0$ su $20$ | $0$ – $0$ | $0$ – $0{,}16$ | $0$ – $0{,}17$ |
| $18$ su $20$ | $0{,}77$ – $1{,}03$ | $0{,}70$ – $0{,}97$ | $0{,}68$ – $0{,}99$ |
| $520$ su $1000$ | $0{,}489$ – $0{,}551$ | $0{,}489$ – $0{,}551$ | $0{,}489$ – $0{,}551$ |

**Una differenza.** Per due gruppi indipendenti le varianze si sommano, e l'errore standard di $\bar x-\bar y$ è $\sqrt{\tfrac{s_x^2}{n_x}+\tfrac{s_y^2}{n_y}}$. Il moltiplicatore è quello di Student con i gradi di libertà calcolati da **Welch**, compresi fra $\min(n_x,n_y)-1$ e $n_x+n_y-2$.

::: definizione Ricampionamento, o bootstrap
Da un campione $x_1,\dots,x_n$ si estraggono con ripetizione $n$ valori, e su di loro si ricalcola la statistica: $\hat\theta^*$. Si ripete $B$ volte. La deviazione dei $\hat\theta^*$ stima l'errore standard di $\hat\theta$; i loro quantili $2{,}5\%$ e $97{,}5\%$ danno un intervallo approssimato.
:::

::: lettura Dal campione ai campioni
{"w":430,"h":186,"items":[{"t":"text","p":[74,22],"s":"il campione","size":15,"c":"force","parte":"c"},{"t":"rect","vuoto":true,"p":[52,31,44,25],"c":"force","parte":"c"},{"t":"text","p":[74,49],"s":"4","size":15,"c":"text","parte":"c"},{"t":"rect","vuoto":true,"p":[52,61,44,25],"c":"force","parte":"c"},{"t":"text","p":[74,79],"s":"7","size":15,"c":"text","parte":"c"},{"t":"rect","vuoto":true,"p":[52,91,44,25],"c":"force","parte":"c"},{"t":"text","p":[74,109],"s":"9","size":15,"c":"text","parte":"c"},{"t":"rect","vuoto":true,"p":[52,121,44,25],"c":"force","parte":"c"},{"t":"text","p":[74,139],"s":"14","size":15,"c":"text","parte":"c"},{"t":"rect","vuoto":true,"p":[52,151,44,25],"c":"force","parte":"c"},{"t":"text","p":[74,169],"s":"26","size":15,"c":"text","parte":"c"},{"t":"text","p":[262,22],"s":"ripescati","size":15,"c":"force2","parte":"r"},{"t":"text","p":[398,22],"s":"medie","size":15,"c":"force3","parte":"m"},{"t":"arrow","p":[104,104,164,54],"c":"muted","w":1.8},{"t":"rect","vuoto":true,"p":[172,40,33,27],"c":"force2","parte":"r"},{"t":"text","p":[188.5,59],"s":"7","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[208,40,33,27],"c":"force2","parte":"r"},{"t":"text","p":[224.5,59],"s":"7","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[244,40,33,27],"c":"force2","parte":"r"},{"t":"text","p":[260.5,59],"s":"26","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[280,40,33,27],"c":"force2","parte":"r"},{"t":"text","p":[296.5,59],"s":"4","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[316,40,33,27],"c":"force2","parte":"r"},{"t":"text","p":[332.5,59],"s":"9","size":14.5,"c":"text","parte":"r"},{"t":"text","p":[398,59],"s":"10,6","size":16,"c":"force3","parte":"m"},{"t":"arrow","p":[104,104,164,104],"c":"muted","w":1.8},{"t":"rect","vuoto":true,"p":[172,90,33,27],"c":"force2","parte":"r"},{"t":"text","p":[188.5,109],"s":"14","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[208,90,33,27],"c":"force2","parte":"r"},{"t":"text","p":[224.5,109],"s":"4","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[244,90,33,27],"c":"force2","parte":"r"},{"t":"text","p":[260.5,109],"s":"4","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[280,90,33,27],"c":"force2","parte":"r"},{"t":"text","p":[296.5,109],"s":"9","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[316,90,33,27],"c":"force2","parte":"r"},{"t":"text","p":[332.5,109],"s":"7","size":14.5,"c":"text","parte":"r"},{"t":"text","p":[398,109],"s":"7,6","size":16,"c":"force3","parte":"m"},{"t":"arrow","p":[104,104,164,154],"c":"muted","w":1.8},{"t":"rect","vuoto":true,"p":[172,140,33,27],"c":"force2","parte":"r"},{"t":"text","p":[188.5,159],"s":"26","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[208,140,33,27],"c":"force2","parte":"r"},{"t":"text","p":[224.5,159],"s":"14","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[244,140,33,27],"c":"force2","parte":"r"},{"t":"text","p":[260.5,159],"s":"26","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[280,140,33,27],"c":"force2","parte":"r"},{"t":"text","p":[296.5,159],"s":"9","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[316,140,33,27],"c":"force2","parte":"r"},{"t":"text","p":[332.5,159],"s":"7","size":14.5,"c":"text","parte":"r"},{"t":"text","p":[398,159],"s":"16,4","size":16,"c":"force3","parte":"m"}]}
---
$$\parte{m}{\hat\theta^*}-\parte{c}{\hat\theta}\quad\text{imita}\quad\parte{c}{\hat\theta}-\theta$$

[c] $\hat\theta$ : la statistica sul campione vero; qui la media è $12$
[r] $x^*$ : cinque valori ripescati con ripetizione: alcuni doppi, altri assenti
[m] $\hat\theta^*$ : la statistica di ogni campione ripescato; la loro varietà misura l'incertezza
:::

::: approfondimento Origine del bootstrap
Bradley Efron propose il metodo nel $1979$ e lo chiamò «bootstrap», dal linguetto degli stivali: in inglese tirarsi su con i propri stivali significa riuscire in un'impresa impossibile contando soltanto su di sé, come il barone di Münchhausen che esce dalla palude tirandosi per i capelli. Il nome confessa il sospetto che tutti provano la prima volta: da dove viene l'informazione nuova? Non ce n'è. Il metodo mostra quanta incertezza era già nei dati, e al posto di una formula usa migliaia di calcoli. Per questo è nato quando i calcolatori sono diventati abbastanza veloci.
:::

## Le dimostrazioni {#dimostrazione}

**L'intervallo di Wilson.** Elevando al quadrato, $(\hat p-p)^2\le\tfrac{z^2}n(p-p^2)$, cioè $\left(1+\tfrac{z^2}n\right)p^2-\left(2\hat p+\tfrac{z^2}n\right)p+\hat p^2\le 0$. Una parabola rivolta in su è negativa fra le sue radici: la formula risolutiva dà gli estremi scritti sopra. $\square$

**La varianza di una differenza.** Per variabili indipendenti $\operatorname{Var}(\bar X-\bar Y)=\operatorname{Var}(\bar X)+(-1)^2\operatorname{Var}(\bar Y)$: il segno meno sparisce nel quadrato, e l'incertezza cresce anche quando si sottrae. $\square$

**Perché ripescare funziona.** La legge di $\hat\theta-\theta$ dipende dalla distribuzione $F$ della popolazione. Il campione ha la sua, $F_n$, che mette peso $\tfrac1n$ su ogni dato, e per $n$ grande $F_n$ si avvicina a $F$ in ogni punto. Se la legge dell'errore dipende con continuità da $F$, sostituire $F$ con $F_n$ cambia poco. Ripescare è il modo di calcolare quella legge sostituita senza formule. Quando la continuità manca il metodo fallisce: il massimo di un campione ripescato coincide con quello vecchio due volte su tre, e la sua varietà dice poco su quella del massimo vero. $\square$

## Esempi svolti {#esempi}

::: esempio Differenza fra due medie
Otto mattine sul primo percorso danno media $24{,}5$ minuti e $s=2{,}45$; dieci sul secondo media $29{,}5$ e $s=3{,}37$. Quanto si risparmia col primo?

**L'errore standard.** $\sqrt{\tfrac{2{,}45^2}8+\tfrac{3{,}37^2}{10}}=\sqrt{0{,}75+1{,}14}\approx 1{,}37$.

**Il moltiplicatore.** I gradi di Welch sono $15{,}9$, e $t\approx 2{,}12$.

**L'intervallo.** $5\pm 2{,}9$: da $2{,}1$ a $7{,}9$ minuti. Il risparmio c'è, e la sua misura resta incerta.
:::

::: esempio Dati accoppiati e gruppi indipendenti
Nei dati del sonno ogni paziente aveva provato entrambe le sostanze. Che cosa accade trattando le venti misure come due gruppi di pazienti diversi? Le medie sono $0{,}75$ e $2{,}33$ ore, le deviazioni $1{,}79$ e $2{,}00$.

**Come gruppi.** L'errore standard è $\sqrt{\tfrac{1{,}79^2+2{,}00^2}{10}}\approx 0{,}85$, e l'intervallo va da $-0{,}2$ a $3{,}4$: lo zero è dentro.

**Come coppie.** Da $0{,}7$ a $2{,}5$. Chi dorme poco dorme poco con entrambe le sostanze: facendo la differenza dentro ogni persona quella varietà sparisce.

**La lettura.** Quando i dati sono accoppiati si lavora sulle differenze, e ogni persona fa da confronto a se stessa.
:::

Il programma ripesca la mediana delle dieci spese, senza alcuna formula.

```python L'errore di una mediana
import random
from statistics import mean, median, stdev

spese = [4, 6, 7, 8, 9, 11, 14, 18, 27, 60]
random.seed(9)

def ripesca(statistica, B=10000):
    v = sorted(statistica(random.choices(spese, k=10)) for _ in range(B))
    return stdev(v), v[round(0.025 * B)], v[round(0.975 * B)]

for nome, f in (("mediana", median), ("media", mean)):
    errore, a, b = ripesca(f)
    print(f"{nome:8} {f(spese):5.1f} {errore:5.1f} {a:6.1f} {b:6.1f}")
>>> uscita
mediana   10.0   3.6    7.0   20.5
media     16.4   5.0    8.5   27.5
```

Le colonne sono la stima, l'errore standard e i due estremi. La mediana, $10$, ha un intervallo asimmetrico verso l'alto, come i dati. Cambiare statistica costa una parola nel programma: è il motivo del successo del metodo.

## Gli errori tipici {#errori}

::: errore Estremi impossibili per una proporzione
Un intervallo per una quota che arriva a $1{,}03$ o scende sotto zero segnala che la ricetta semplice è fuori dal suo campo. Tagliarlo a $1$ nasconde il sintomo; conviene usare Wilson.
:::

::: errore Repliche confuse con dati nuovi
Diecimila campioni ripescati descrivono l'incertezza di dieci dati, e l'informazione resta quella di dieci. Aumentare $B$ rende liscio l'istogramma e lascia l'errore com'è.
:::

::: errore Ricampionamento di dati dipendenti
Con dati accoppiati si ripesca la coppia intera; con dati in fila nel tempo si ripescano blocchi. Rompere i legami cancella proprio la varietà da misurare.
:::

## Esercizi {#esercizi}

::: esercizio Intervallo di Wilson per una proporzione [base]
Su $150$ studenti $45$ vanno a scuola a piedi. Trova l'intervallo al $95\%$ con la ricetta semplice. È lecito usarla qui?
>>> soluzione
**L'errore.** $\hat p=0{,}30$ e $\sqrt{\tfrac{0{,}3\cdot 0{,}7}{150}}\approx 0{,}037$.
---
**L'intervallo.** $0{,}30\pm 0{,}073$: da $0{,}23$ a $0{,}37$.
---
**Il controllo.** $45$ successi e $105$ insuccessi: entrambi ben oltre una decina, e la ricetta va bene.
:::

::: esercizio Intervallo per la differenza fra due classi [base]
Una classe di $40$ ha media $72$ e $s=8$, una di $50$ media $68$ e $s=9$. Trova l'intervallo al $95\%$ per la differenza, con moltiplicatore $1{,}99$.
>>> soluzione
**L'errore.** $\sqrt{\tfrac{64}{40}+\tfrac{81}{50}}=\sqrt{3{,}22}\approx 1{,}79$.
---
**L'intervallo.** $4\pm 3{,}57$: da $0{,}4$ a $7{,}6$ punti.
:::

::: esercizio Intervallo di Wilson con zero successi [medio]
Mostra che con zero successi l'estremo superiore di Wilson è $\tfrac{z^2}{n+z^2}$. Calcolalo per $n=20$ e confrontalo con la regola del tre, $\tfrac3n$.
>>> soluzione
**La formula.** Con $\hat p=0$ il numeratore è $\tfrac{z^2}{2n}+z\cdot\tfrac z{2n}=\tfrac{z^2}n$; dividendo per $1+\tfrac{z^2}n$ si ottiene $\tfrac{z^2}{n+z^2}$. L'estremo inferiore è zero.
---
**Il valore.** $\tfrac{3{,}84}{23{,}84}\approx 0{,}161$.
---
**Il confronto.** $\tfrac3{20}=0{,}15$. La regola del tre dà un limite da un lato solo, e quindi un po' più basso. Per $n$ grande i due diventano $\tfrac{3{,}84}n$ e $\tfrac3n$.
:::

::: esercizio Valori esclusi da un campione bootstrap [medio]
In un campione ripescato di $n$ valori, con quale probabilità un certo dato manca? Calcolala per $n=10$ e per $n$ grande. Quanti dati diversi compaiono in media?
>>> soluzione
**La probabilità.** Ogni estrazione lo evita con probabilità $1-\tfrac1n$: in tutto $\left(1-\tfrac1n\right)^n$.
---
**I valori.** $0{,}9^{10}\approx 0{,}349$; per $n$ grande $e^{-1}\approx 0{,}368$.
---
**I diversi.** In media il $63\%$ dei dati, sei o sette su dieci. Gli assenti sono utili: nell'apprendimento automatico servono a mettere alla prova un modello su dati che non ha visto.
:::

::: esercizio Varianza bootstrap della media [avanzato]
Mostra che la varianza della media ripescata è $\tfrac1{n^2}\sum_i(x_i-\bar x)^2$ e confrontala con $\tfrac{s^2}n$. Per le dieci spese, con $s=16{,}75$, quale errore standard ci si aspetta dal programma con $B$ enorme?
>>> soluzione
**Un valore.** Estratto a caso fra i dati ha media $\bar x$ e varianza $\tfrac1n\sum_i(x_i-\bar x)^2$.
---
**La media di $n$.** Le estrazioni sono indipendenti: la varianza si divide per $n$.
---
**Il confronto.** È $\tfrac{n-1}n\cdot\tfrac{s^2}n$: il ripescaggio divide per $n$ e perde il «meno uno».
---
**Il numero.** $\tfrac{16{,}75}{\sqrt{10}}\cdot\sqrt{0{,}9}\approx 5{,}03$. Con pochi dati il metodo è un po' ottimista.
:::

## Hai capito? {#domande}

::: domanda Limite dell'intervallo di Wald
Perché con zero successi la ricetta semplice dà un intervallo di larghezza zero?
( ) Perché la quota vera è davvero zero. | Zero su venti accade facilmente anche con una quota del $5\%$.
( ) Perché $n$ è troppo piccolo per calcolare $\hat p$. | $\hat p$ si calcola sempre; è il suo errore a essere mal stimato.
(x) Perché calcola l'errore standard in $\hat p=0$, dove $p(1-p)$ si annulla. | Wilson lo calcola in ogni $p$ che esamina.
:::

::: domanda Vantaggio del confronto accoppiato
Due marche di pneumatici vengono montate ognuna su una ruota di dieci automobili. Come si confronta l'usura?
( ) Con la formula di Welch su due gruppi di dieci. | Lascia nell'errore la differenza fra automobilisti, che è enorme.
( ) Con l'intervallo di una quota. | L'usura è una misura, e una quota conta successi.
(x) Con l'intervallo di Student sulle dieci differenze. | Ogni automobile confronta le due marche nelle stesse condizioni.
:::

::: domanda Numero di repliche e incertezza
Con otto dati e $B=1000$ l'errore standard ripescato è $3{,}1$. Con $B=1\,000\,000$ che cosa accade?
( ) Diventa il valore vero. | Resta un'approssimazione basata su otto dati.
(x) Si stabilizza vicino a $3{,}1$. | Le repliche tolgono il rumore della simulazione e lasciano quello del campione.
( ) Scende verso zero. | Scenderebbe aumentando i dati.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un intervallo raccoglie i valori del parametro che i dati non smentiscono.
- Per le quote, soprattutto piccole o con pochi dati, si usa Wilson o il metodo esatto.
- In una differenza le varianze si sommano; con dati accoppiati si lavora sulle differenze.
- Ripescare dal campione misura l'errore di quasi ogni statistica; l'informazione resta quella dei dati.
:::

**Prima di questa lezione**: [Distribuzione t di Student](unit:intervalli-di-confidenza-2).

**Dopo questa lezione**: [Interpretazione del margine d'errore](unit:intervalli-di-confidenza-4).

**Per approfondire**: B. Efron, «Bootstrap Methods: Another Look at the Jackknife», *The Annals of Statistics*, 1979; L. D. Brown, T. T. Cai e A. DasGupta, «Interval Estimation for a Binomial Proportion», *Statistical Science*, 2001.
