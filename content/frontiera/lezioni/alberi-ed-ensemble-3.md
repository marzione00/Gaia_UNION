---
unit: alberi-ed-ensemble-3
titolo: Foreste casuali
sottotitolo: Perché conviene che gli alberi siano in disaccordo
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Aggregazione di alberi instabili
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

::: previsione Selezione casuale delle variabili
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

::: lettura La media di previsioni che si somigliano
{"w":392,"h":222,"items":[{"t":"rect","vuoto":true,"p":[56.2,106.0,319.8,70],"c":"force2","r":1,"parte":"r"},{"t":"poly","close":true,"fill":true,"c":"force","parte":"b","pts":[[56.2,36.0],[61.5,63.6],[66.9,75.6],[72.2,82.3],[77.5,86.6],[82.8,89.5],[88.2,91.7],[93.5,93.4],[98.8,94.7],[104.2,95.8],[109.5,96.7],[114.8,97.4],[120.2,98.0],[125.5,98.6],[130.8,99.1],[136.1,99.5],[141.5,99.9],[146.8,100.2],[152.1,100.5],[157.5,100.8],[162.8,101.0],[168.1,101.2],[173.5,101.4],[178.8,101.6],[184.1,101.8],[189.4,101.9],[194.8,102.1],[200.1,102.2],[205.4,102.4],[210.8,102.5],[216.1,102.6],[221.4,102.7],[226.8,102.8],[232.1,102.9],[237.4,103.0],[242.7,103.1],[248.1,103.1],[253.4,103.2],[258.7,103.3],[264.1,103.3],[269.4,103.4],[274.7,103.5],[280.1,103.5],[285.4,103.6],[290.7,103.6],[296.0,103.7],[301.4,103.7],[306.7,103.8],[312.0,103.8],[317.4,103.9],[322.7,103.9],[328.0,104.0],[333.4,104.0],[338.7,104.0],[344.0,104.1],[349.3,104.1],[354.7,104.1],[360.0,104.2],[365.3,104.2],[370.7,104.2],[376.0,104.2],[376.0,106.0],[56.2,106.0]]},{"t":"line","p":[48.0,176,388.3,176],"c":"muted","w":1.4},{"t":"line","p":[48.0,176,48.0,27.6],"c":"muted","w":1.4},{"t":"line","p":[56.2,172,56.2,180],"c":"muted","w":1.4},{"t":"text","p":[56.2,196],"s":"1","size":13.5,"c":"muted"},{"t":"line","p":[130.0,172,130.0,180],"c":"muted","w":1.4},{"t":"text","p":[130.0,196],"s":"10","size":13.5,"c":"muted"},{"t":"line","p":[212.0,172,212.0,180],"c":"muted","w":1.4},{"t":"text","p":[212.0,196],"s":"20","size":13.5,"c":"muted"},{"t":"line","p":[294.0,172,294.0,180],"c":"muted","w":1.4},{"t":"text","p":[294.0,196],"s":"30","size":13.5,"c":"muted"},{"t":"line","p":[376.0,172,376.0,180],"c":"muted","w":1.4},{"t":"text","p":[376.0,196],"s":"40","size":13.5,"c":"muted"},{"t":"poly","pts":[[56.2,36.0],[61.5,63.6],[66.9,75.6],[72.2,82.3],[77.5,86.6],[82.8,89.5],[88.2,91.7],[93.5,93.4],[98.8,94.7],[104.2,95.8],[109.5,96.7],[114.8,97.4],[120.2,98.0],[125.5,98.6],[130.8,99.1],[136.1,99.5],[141.5,99.9],[146.8,100.2],[152.1,100.5],[157.5,100.8],[162.8,101.0],[168.1,101.2],[173.5,101.4],[178.8,101.6],[184.1,101.8],[189.4,101.9],[194.8,102.1],[200.1,102.2],[205.4,102.4],[210.8,102.5],[216.1,102.6],[221.4,102.7],[226.8,102.8],[232.1,102.9],[237.4,103.0],[242.7,103.1],[248.1,103.1],[253.4,103.2],[258.7,103.3],[264.1,103.3],[269.4,103.4],[274.7,103.5],[280.1,103.5],[285.4,103.6],[290.7,103.6],[296.0,103.7],[301.4,103.7],[306.7,103.8],[312.0,103.8],[317.4,103.9],[322.7,103.9],[328.0,104.0],[333.4,104.0],[338.7,104.0],[344.0,104.1],[349.3,104.1],[354.7,104.1],[360.0,104.2],[365.3,104.2],[370.7,104.2],[376.0,104.2]],"c":"force","w":3},{"t":"poly","pts":[[56.2,36.0],[61.5,74.6],[66.9,91.4],[72.2,100.8],[77.5,106.8],[82.8,110.9],[88.2,114.0],[93.5,116.3],[98.8,118.2],[104.2,119.7],[109.5,120.9],[114.8,122.0],[120.2,122.9],[125.5,123.6],[130.8,124.3],[136.1,124.9],[141.5,125.4],[146.8,125.9],[152.1,126.3],[157.5,126.7],[162.8,127.0],[168.1,127.3],[173.5,127.6],[178.8,127.9],[184.1,128.1],[189.4,128.3],[194.8,128.5],[200.1,128.7],[205.4,128.9],[210.8,129.1],[216.1,129.2],[221.4,129.4],[226.8,129.5],[232.1,129.6],[237.4,129.8],[242.7,129.9],[248.1,130.0],[253.4,130.1],[258.7,130.2],[264.1,130.3],[269.4,130.4],[274.7,130.5],[280.1,130.5],[285.4,130.6],[290.7,130.7],[296.0,130.8],[301.4,130.8],[306.7,130.9],[312.0,131.0],[317.4,131.0],[322.7,131.1],[328.0,131.1],[333.4,131.2],[338.7,131.2],[344.0,131.3],[349.3,131.3],[354.7,131.4],[360.0,131.4],[365.3,131.5],[370.7,131.5],[376.0,131.6]],"c":"force3","w":2.4,"dash":true},{"t":"text","p":[40,41],"s":"σ²","size":15,"c":"muted","a":"end"},{"t":"text","p":[113.6,153.6],"s":"ρσ²","size":19,"c":"force2","parte":"r"},{"t":"text","p":[105.4,75.2],"s":"sparisce con B","size":15.5,"c":"force","a":"start","parte":"b"},{"t":"text","p":[367.8,154.0],"s":"alberi più diversi","size":15,"c":"force3","a":"end"},{"t":"text","p":[212,214],"s":"numero di alberi, B","size":14,"c":"muted"}]}
---
Con $\rho=0{,}5$ metà della varianza resta, per quanti alberi si aggiungano. La linea tratteggiata è il caso $\rho=0{,}3$.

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

::: approfondimento Galton e il giudizio collettivo
Nel $1907$ Francis Galton studiò i biglietti di una gara alla fiera del bestiame di Plymouth: $787$ persone avevano guardato un bue e stimato quanto avrebbe pesato una volta macellato. La stima di mezzo era $1207$ libbre, il peso $1198$. Galton, scettico verso il giudizio della gente comune, ne fu colpito e lo scrisse. Nel $1996$ Leo Breiman ne fece un metodo per i modelli instabili. L'idea di sorteggiare anche le misure venne da Tin Kam Ho nel $1995$, e nel $2001$ Breiman unì le due cose nelle foreste casuali di oggi.
:::

## Le dimostrazioni {#dimostrazione}

**La varianza della media.** Con $B$ previsioni di varianza $\sigma^2$ e covarianza $\rho\sigma^2$ a due a due,

$$\operatorname{Var}(\bar T)=\frac1{B^2}\big[B\sigma^2+B(B-1)\rho\sigma^2\big]=\rho\sigma^2+\frac{1-\rho}B\sigma^2.\qquad\square$$

**Chi resta fuori.** Un caso sfugge a una estrazione con probabilità $1-\tfrac1n$, e a tutte con $\big(1-\tfrac1n\big)^n\to e^{-1}\approx 0{,}368$. $\square$

**La media non è mai peggiore dei singoli, in media.** Per un valore vero $y$, e previsioni $t_b$ con media $\bar t$,

$$(\bar t-y)^2=\frac1B\sum_b(t_b-y)^2-\frac1B\sum_b(t_b-\bar t)^2.$$

Si ottiene sviluppando $(t_b-\bar t+\bar t-y)^2$, dove il doppio prodotto si annulla nella somma. L'errore del gruppo è quello medio dei singoli **meno il loro disaccordo**. $\square$

## Esempi svolti {#esempi}

::: esempio Maggioranza di giurati indipendenti
Ogni giurato sbaglia con probabilità $0{,}3$, e per conto suo. Quanto sbaglia la maggioranza di $3$, di $11$, di $101$?

**Tre.** $3\cdot0{,}3^2\cdot0{,}7+0{,}3^3=0{,}216$.

**Undici e centouno.** Sommando i termini binomiali: $0{,}078$ e circa $0{,}00001$.

**La lettura.** Con giurati indipendenti l'errore precipita. È il teorema della giuria di Condorcet, del $1785$. Una foresta scende molto più piano, perché i suoi alberi si somigliano.
:::

::: esempio Numero di alberi e correlazione
Un albero ha varianza $1$ e la correlazione è $0{,}5$. Quanto vale la varianza con $10$, $100$, infiniti alberi? E se si abbassa la correlazione a $0{,}3$ pagando una varianza di $1{,}1$, con $100$ alberi?

**Con $\rho=0{,}5$.** $0{,}55$; $0{,}505$; $0{,}5$.

**Con $\rho=0{,}3$.** $1{,}1\cdot\big(0{,}3+\tfrac{0{,}7}{100}\big)\approx 0{,}338$.

**La lettura.** Oltre cento alberi non si guadagna quasi più nulla. La diversità, invece, sposta il pavimento.
:::

::: esempio Errore fuori dal campione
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

::: errore Sovradattamento attribuito al numero di alberi
Aggiungendo alberi l'errore si assesta, e la memoria del modello resta la stessa. Il limite è il tempo di calcolo. A poter essere troppo grandi sono i singoli alberi, e la media di solito lo perdona.
:::

::: errore Aggregazione di modelli identici
Cento modelli addestrati sugli stessi dati nello stesso modo danno la stessa risposta. Il guadagno viene dal disaccordo, quindi va provocato.
:::

::: errore Estrapolazione con una foresta
Una foresta fa la media di foglie, e ogni foglia è una media di dati visti. Per quanto si chieda lontano, la risposta resta dentro l'intervallo dei valori osservati.
:::

## Esercizi {#esercizi}

::: esercizio Errore di tre giurati [base]
Tre giurati indipendenti sbagliano ciascuno con probabilità $0{,}2$. Quanto sbaglia la maggioranza? E se sbagliano con probabilità $0{,}6$?
>>> soluzione
**Bravi.** $3\cdot0{,}04\cdot0{,}8+0{,}008=0{,}104$: la metà circa.
---
**Peggio di una moneta.** $3\cdot0{,}36\cdot0{,}4+0{,}216=0{,}648$: il voto amplifica anche l'incapacità.
:::

::: esercizio Alberi che escludono un dato [base]
Una foresta di $300$ alberi cresce su $1000$ casi. In media, quanti casi distinti vede un albero? Quanti alberi giudicano un caso nella prova fuori dal sacco?
>>> soluzione
**I casi.** $1000\,(1-0{,}999^{1000})\approx 632$.
---
**Gli alberi.** $300\cdot0{,}368\approx 110$.
:::

::: esercizio Variabile dominante e correlazione [medio]
Fra $16$ misure una è molto più utile delle altre. Nel bagging, da quale domanda cominciano quasi tutti gli alberi? Con $m=4$ misure a sorte, in quanti alberi la misura forte è disponibile alla radice? Perché può essere un bene?
>>> soluzione
**Nel bagging** quasi tutti cominciano dalla misura forte: alberi molto simili, $\rho$ alta.
---
**Con $m=4$.** È disponibile con probabilità $\tfrac4{16}=25\%$. Tre alberi su quattro cominciano da un'altra domanda.
---
**Il bene.** Le misure deboli possono parlare, e gli errori si somigliano meno. Più in basso la misura forte avrà altre occasioni.
:::

::: esercizio Numero sufficiente di alberi [medio]
Con $\rho=0{,}4$ e $\sigma^2=1$, quanti alberi servono perché la varianza superi il suo limite di meno del $5\%$? Con quale $\rho$ il limite si dimezza?
>>> soluzione
**Il limite** è $0{,}4$. Serve $\tfrac{0{,}6}B<0{,}05\cdot0{,}4=0{,}02$, cioè $B>30$.
---
**Dimezzare.** Con $\rho=0{,}2$, se $\sigma^2$ resta uguale: nessun numero di alberi lo farebbe da solo.
:::

::: esercizio Scomposizione in errore e disaccordo [avanzato]
Tre modelli prevedono $8$, $11$, $14$; il valore vero è $12$. Verifica che l'errore quadratico della media è l'errore medio meno il disaccordo. Mostra poi con un esempio che per il **voto** fra classi una garanzia simile manca.
>>> soluzione
**I singoli.** $16$, $1$, $4$: in media $7$. **La media** è $11$, con errore $1$.
---
**Il disaccordo.** $\tfrac{9+0+9}3=6$, e $7-6=1$.
---
**Il voto.** Su tre casi, il modello 1 indovina soltanto il primo, il 2 soltanto il secondo, il 3 soltanto il terzo. Ognuno sbaglia due volte su tre, la maggioranza sempre. Serve che i singoli siano migliori della sorte.
:::

## Hai capito? {#domande}

::: domanda Effetto di molti alberi in più
Con cento alberi l'errore è assestato al $12\%$. Che cosa succede con diecimila?
( ) Cala verso zero. | Accadrebbe con errori indipendenti, come nella giuria di Condorcet.
(x) Quasi nulla. | Resta la parte comune degli errori, $\rho\sigma^2$, più la distorsione e il rumore.
( ) Sale, perché il modello è cento volte più complesso. | La media di alberi si assesta: aggiungerne cambia sempre meno.
:::

::: domanda Quota di voti e probabilità
Per un paziente $51$ alberi su $100$ dicono «malato». Come si legge?
( ) Malato, con la sicurezza di un voto a maggioranza. | La maggioranza c'è, ed è di un voto solo.
( ) La foresta è guasta. | Un voto diviso è un'informazione: il caso sta vicino al confine.
(x) Il caso è incerto, e la quota dei voti lo segnala. | Come punteggio, $0{,}51$ vale molto più del solo verdetto.
:::

::: domanda Importanza di variabili ridondanti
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

**Prima di questa lezione**: [Criteri di suddivisione](unit:alberi-ed-ensemble-2); [Distorsione, varianza, rumore](unit:impostazione-e-validazione-2).

**Dopo questa lezione**: [Boosting del gradiente](unit:alberi-ed-ensemble-4).

**Per approfondire**: L. Breiman, «Random Forests», *Machine Learning*, 2001; F. Galton, «Vox Populi», *Nature*, 1907.
