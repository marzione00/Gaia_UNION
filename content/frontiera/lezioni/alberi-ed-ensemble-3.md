---
unit: alberi-ed-ensemble-3
titolo: Il parere di molti
sottotitolo: Foreste casuali: perché conviene che gli alberi siano in disaccordo
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Cento alberi instabili
Un albero cambia faccia appena cambiano pochi dati. Sembra un difetto senza rimedio. E se invece di un albero ne facessi crescere cento, ognuno su dati un po' diversi, e li facessi votare?
:::

I dati però sono quelli che sono: cento fiori, una volta sola. E cento alberi quasi uguali votano quasi sempre insieme, quindi il voto aggiunge poco. Occorre ottenere alberi **diversi** da un solo insieme di dati.

## L'idea in parole {#idea}

::: idea Il peso del bue
A una fiera di paese centinaia di persone scommettono sul peso di un bue. Le stime vanno dal ridicolo all'ottimo. Eppure la stima di mezzo sbaglia di meno dell'uno per cento. Chi esagera e chi sottovaluta si compensano, **purché ognuno sbagli per conto suo**. Se tutti avessero ascoltato lo stesso esperto prima di scommettere, la folla varrebbe quanto l'esperto.
:::

L'analogia ha due limiti.

- Gli alberi guardano gli stessi dati. I loro errori si somigliano, e la compensazione è parziale.
- La folla compensa gli errori casuali. Un errore comune a tutti resta intero.

## L'esperimento guidato {#esperimento}

::: previsione Meno scelta, risultato migliore?
Ogni albero cresce su cento punti ripescati a sorte. A ogni taglio può scegliere fra le due misure disponibili, oppure deve usarne una estratta a sorte. In quale caso il voto di cento alberi sbaglia di meno?
( ) Quando può scegliere: ogni albero è migliore.
(x) Quando la misura è estratta a sorte: ogni albero è un po' peggiore, e sono più diversi.
( ) È lo stesso, perché gli alberi sono cento.
( ) Sbagliano entrambi più di un albero solo.
>>> esito
Sui mille punti nuovi un albero solo sbaglia in media il $17{,}6\%$ con la scelta libera e il $18{,}3\%$ con la misura a sorte. Il voto di cento alberi arriva al $16{,}4\%$ nel primo caso e al $13{,}4\%$ nel secondo.
:::

::: laboratorio alberi
{"vista":"foresta"}
---
Aggiungi alberi e guarda il confine perdere gli spigoli. Poi fai scegliere una misura sola a ogni taglio, e confronta i due errori.
:::

## Il formalismo {#formalismo}

::: definizione Foresta casuale
Per ogni albero, da $1$ a $B$:

1. si estraggono $n$ casi con reimmissione dagli $n$ disponibili;
2. si fa crescere un albero grande, e a ogni nodo si scelgono a sorte $m$ misure su $p$, fra le quali cercare la domanda migliore.

Per un caso nuovo gli alberi votano. Se si prevede un numero, si fa la media.
:::

Con $m=p$ il metodo si chiama **bagging**, da *bootstrap aggregating*. Di solito si prende $m\approx\sqrt p$ per le classi e $m\approx\tfrac p3$ per i numeri.

::: legge La media di previsioni che si somigliano
$$\operatorname{Var}(\bar T)=\parte{r}{\rho\,\sigma^2}+\parte{b}{\frac{1-\rho}{B}\,\sigma^2}$$

[r] parte che resta : gli errori comuni, che nessun numero di alberi elimina
[b] parte che sparisce : cala come $1/B$ e con qualche centinaio di alberi è quasi nulla
:::

Qui $\sigma^2$ è la varianza di un albero e $\rho$ la correlazione fra due alberi. Scegliere poche misure a ogni nodo alza un po' $\sigma^2$ e abbassa $\rho$. Nel laboratorio la correlazione fra gli errori scende da $0{,}54$ a $0{,}44$, e basta a vincere.

**La prova gratuita.** Ripescando $n$ casi, circa il $37\%$ resta fuori da ogni albero. Per ogni caso si fanno votare soltanto gli alberi cresciuti senza di lui. L'errore che ne risulta si chiama **fuori dal sacco**, ed è una validazione che non costa altri dati.

**Quali misure contano.** La foresta non si legge come un albero. Si può però mescolare a caso una colonna e vedere di quanto peggiora l'errore fuori dal sacco: è l'importanza per permutazione. Se due colonne dicono la stessa cosa, mescolarne una sola fa poco danno, e sembrano entrambe inutili.

| | Un albero | Una foresta |
|---|---|---|
| distorsione | bassa, se è grande | la stessa |
| varianza | alta | molto più bassa |
| si legge | sì | a fatica |
| scelte da fare | quanto potare | $m$, e abbastanza alberi |

::: approfondimento Vox populi
Nel $1907$ Francis Galton raccolse i biglietti di una gara alla fiera del bestiame di Plymouth: $787$ persone avevano stimato il peso di un bue macellato. La stima di mezzo era $1207$ libbre, il peso $1198$. Galton, scettico verso il giudizio della gente comune, ne fu colpito e lo scrisse. Nel $1996$ Leo Breiman ne fece un metodo per i modelli instabili. L'idea di sorteggiare anche le misure venne da Tin Kam Ho nel $1995$, e nel $2001$ Breiman unì le due cose nelle foreste casuali di oggi.
:::

## Le dimostrazioni {#dimostrazione}

**La varianza della media.** Con $B$ previsioni di varianza $\sigma^2$ e covarianza $\rho\sigma^2$ a due a due,

$$\operatorname{Var}(\bar T)=\frac1{B^2}\big[B\sigma^2+B(B-1)\rho\sigma^2\big]=\rho\sigma^2+\frac{1-\rho}B\sigma^2.\qquad\square$$

**Chi resta fuori.** Un caso sfugge a una estrazione con probabilità $1-\tfrac1n$, e a tutte con $\big(1-\tfrac1n\big)^n\to e^{-1}\approx 0{,}368$. $\square$

**La media non è mai peggiore dei singoli, in media.** Per un valore vero $y$, e previsioni $t_b$ con media $\bar t$,

$$(\bar t-y)^2=\frac1B\sum_b(t_b-y)^2-\frac1B\sum_b(t_b-\bar t)^2.$$

Si ottiene sviluppando $(t_b-\bar t+\bar t-y)^2$, dove il doppio prodotto si annulla nella somma. L'errore del gruppo è quello medio dei singoli **meno il loro disaccordo**. $\square$

## Esempi svolti {#esempi}

::: esempio Una giuria indipendente
Ogni giurato sbaglia con probabilità $0{,}3$, e per conto suo. Quanto sbaglia la maggioranza di $3$, di $11$, di $101$?

**Tre.** $3\cdot0{,}3^2\cdot0{,}7+0{,}3^3=0{,}216$.

**Undici e centouno.** Sommando i termini binomiali: $0{,}078$ e circa $0{,}00001$.

**La lettura.** Con giurati indipendenti l'errore precipita. È il teorema della giuria di Condorcet, del $1785$. Una foresta scende molto più piano, perché i suoi alberi si somigliano.
:::

::: esempio Più alberi o alberi più diversi
Un albero ha varianza $1$ e la correlazione è $0{,}5$. Quanto vale la varianza con $10$, $100$, infiniti alberi? E se si abbassa la correlazione a $0{,}3$ pagando una varianza di $1{,}1$, con $100$ alberi?

**Con $\rho=0{,}5$.** $0{,}55$; $0{,}505$; $0{,}5$.

**Con $\rho=0{,}3$.** $1{,}1\cdot\big(0{,}3+\tfrac{0{,}7}{100}\big)\approx 0{,}338$.

**La lettura.** Oltre cento alberi non si guadagna quasi più nulla. La diversità, invece, sposta il pavimento.
:::

::: esempio Due stime dello stesso errore
Nel laboratorio, con cento alberi e una misura a sorte, l'errore fuori dal sacco è il $9\%$ e quello sui mille punti nuovi il $13{,}4\%$. Si contraddicono?

**L'incertezza.** Il primo viene da cento casi: l'errore standard è $\sqrt{\tfrac{0{,}09\cdot0{,}91}{100}}\approx 2{,}9$ punti. Il secondo da mille: circa $1{,}1$.

**Lo scarto.** $4{,}4$ punti contro $\sqrt{2{,}9^2+1{,}1^2}\approx 3{,}1$: un errore standard e mezzo.

**La lettura.** Sono compatibili. La prova gratuita è onesta, e con pochi dati resta incerta come ogni altra.
:::

```python Una giuria che si copia
from math import comb

def maggioranza(n, p):
    return sum(comb(n, k) * p**k * (1 - p)**(n - k) for k in range(n // 2 + 1, n + 1))

p = 0.3
print("copia  n=1  n=11  n=101  n=1001")
for c in (0, 0.1, 0.3, 0.5):
    righe = []
    for n in (1, 11, 101, 1001):
        voce_sbaglia = maggioranza(n, c + (1 - c) * p)
        voce_giusta = maggioranza(n, (1 - c) * p)
        righe.append(p * voce_sbaglia + (1 - p) * voce_giusta)
    print(f"{c:4.0%}  ", "  ".join(f"{r:.3f}" for r in righe))
>>> uscita
copia  n=1  n=11  n=101  n=1001
  0%   0.300  0.078  0.000  0.000
 10%   0.300  0.090  0.001  0.000
 30%   0.300  0.169  0.174  0.221
 50%   0.300  0.257  0.300  0.300
```

Ogni giurato, con probabilità $c$, ripete una voce comune invece di giudicare. La voce sbaglia anche lei tre volte su dieci. Con metà di copiatori, mille giurati valgono quanto la voce. Nella riga del $30\%$ accade una cosa curiosa: mille giurati fanno peggio di undici. Quando la voce sbaglia, ogni giurato ha torto con probabilità $0{,}51$, e una folla grande trasforma quel punto in più in una condanna quasi certa. Una folla piccola, più rumorosa, ogni tanto si salva.

## Gli errori tipici {#errori}

::: errore Temere troppi alberi
Aggiungendo alberi l'errore si assesta, e la memoria del modello resta la stessa. Il limite è il tempo di calcolo. A poter essere troppo grandi sono i singoli alberi, e la media di solito lo perdona.
:::

::: errore Aspettarsi una folla da cento copie
Cento modelli addestrati sugli stessi dati nello stesso modo danno la stessa risposta. Il guadagno viene dal disaccordo, quindi va provocato.
:::

::: errore Prevedere fuori dai dati
Una foresta fa la media di foglie, e ogni foglia è una media di dati visti. Per quanto si chieda lontano, la risposta resta dentro l'intervallo dei valori osservati.
:::

## Esercizi {#esercizi}

::: esercizio Tre giurati [base]
Tre giurati indipendenti sbagliano ciascuno con probabilità $0{,}2$. Quanto sbaglia la maggioranza? E se sbagliano con probabilità $0{,}6$?
>>> soluzione
**Bravi.** $3\cdot0{,}04\cdot0{,}8+0{,}008=0{,}104$: la metà circa.
---
**Peggio di una moneta.** $3\cdot0{,}36\cdot0{,}4+0{,}216=0{,}648$: il voto amplifica anche l'incapacità.
:::

::: esercizio Chi giudica chi [base]
Una foresta di $300$ alberi cresce su $1000$ casi. In media, quanti casi distinti vede un albero? Quanti alberi giudicano un caso nella prova fuori dal sacco?
>>> soluzione
**I casi.** $1000\,(1-0{,}999^{1000})\approx 632$.
---
**Gli alberi.** $300\cdot0{,}368\approx 110$.
:::

::: esercizio Una misura prepotente [medio]
Fra $16$ misure una è molto più utile delle altre. Nel bagging, da quale domanda cominciano quasi tutti gli alberi? Con $m=4$ misure a sorte, in quanti alberi la misura forte è disponibile alla radice? Perché può essere un bene?
>>> soluzione
**Nel bagging** quasi tutti cominciano dalla misura forte: alberi molto simili, $\rho$ alta.
---
**Con $m=4$.** È disponibile con probabilità $\tfrac4{16}=25\%$. Tre alberi su quattro cominciano da un'altra domanda.
---
**Il bene.** Le misure deboli possono parlare, e gli errori si somigliano meno. Più in basso la misura forte avrà altre occasioni.
:::

::: esercizio Quanti alberi bastano [medio]
Con $\rho=0{,}4$ e $\sigma^2=1$, quanti alberi servono perché la varianza superi il suo limite di meno del $5\%$? Con quale $\rho$ il limite si dimezza?
>>> soluzione
**Il limite** è $0{,}4$. Serve $\tfrac{0{,}6}B<0{,}05\cdot0{,}4=0{,}02$, cioè $B>30$.
---
**Dimezzare.** Con $\rho=0{,}2$, se $\sigma^2$ resta uguale: nessun numero di alberi lo farebbe da solo.
:::

::: esercizio Il valore del disaccordo [avanzato]
Tre modelli prevedono $8$, $11$, $14$; il valore vero è $12$. Verifica che l'errore quadratico della media è l'errore medio meno il disaccordo. Mostra poi con un esempio che per il **voto** fra classi una garanzia simile manca.
>>> soluzione
**I singoli.** $16$, $1$, $4$: in media $7$. **La media** è $11$, con errore $1$.
---
**Il disaccordo.** $\tfrac{9+0+9}3=6$, e $7-6=1$.
---
**Il voto.** Su tre casi, il modello 1 indovina soltanto il primo, il 2 soltanto il secondo, il 3 soltanto il terzo. Ognuno sbaglia due volte su tre, la maggioranza sempre. Serve che i singoli siano migliori della sorte.
:::

## Hai capito? {#domande}

::: domanda Da cento a diecimila alberi
Con cento alberi l'errore è assestato al $12\%$. Che cosa succede con diecimila?
( ) Cala verso zero. | Accadrebbe con errori indipendenti, come nella giuria di Condorcet.
(x) Quasi nulla. | Resta la parte comune degli errori, $\rho\sigma^2$, più la distorsione e il rumore.
( ) Sale, perché il modello è cento volte più complesso. | La media di alberi si assesta: aggiungerne cambia sempre meno.
:::

::: domanda La forza del voto
Per un paziente $51$ alberi su $100$ dicono «malato». Come si legge?
( ) Malato, con la sicurezza di un voto a maggioranza. | La maggioranza c'è, ed è di un voto solo.
( ) La foresta è guasta. | Un voto diviso è un'informazione: il caso sta vicino al confine.
(x) Il caso è incerto, e la quota dei voti lo segnala. | Come punteggio, $0{,}51$ vale molto più del solo verdetto.
:::

::: domanda Due colonne gemelle
Mescolando la colonna «altezza in cm» l'errore resta uguale. Nei dati c'è anche «altezza in pollici». Che cosa concludi?
( ) L'altezza è irrilevante. | Le due colonne si coprono a vicenda.
( ) I centimetri sono peggiori dei pollici. | Per un albero le due colonne sono identiche.
(x) Nulla sull'altezza, finché l'altra colonna resta al suo posto. | Vanno mescolate insieme, oppure se ne tiene una sola.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Molti alberi instabili, messi a votare, danno un modello stabile.
- Il guadagno viene dal disaccordo: si ottiene ripescando i dati e sorteggiando le misure a ogni taglio.
- La varianza scende fino a $\rho\sigma^2$, e lì si ferma.
- I casi non ripescati, circa il $37\%$, danno una prova senza altri dati.
:::

**Prima di questa lezione**: [Quanto vale una domanda](unit:alberi-ed-ensemble-2); [Distorsione, varianza, rumore](unit:impostazione-e-validazione-2).

**Dopo questa lezione**: [Imparare dagli errori](unit:alberi-ed-ensemble-4).

**Per approfondire**: L. Breiman, «Random Forests», *Machine Learning*, 2001; F. Galton, «Vox Populi», *Nature*, 1907.
