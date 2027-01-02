---
unit: anova-e-test-non-parametrici-2
titolo: Tavola della varianza e legge F
sottotitolo: Leggere una tavola, conoscere la legge F, sapere quando fidarsi
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Tavola della varianza incompleta
In un vecchio rapporto trovi questa tavola, con alcune caselle macchiate: «fra le varietà di grano: somma $180$, gradi $3$; dentro: somma illeggibile, gradi illeggibili; totale: somma $420$, gradi $23$». Il testo conclude che le varietà sono diverse. Puoi ricostruire il resto e verificare?
:::

Sì, tutto. Le due colonne delle somme e dei gradi si comportano come una contabilità: ogni riga si ricava dalle altre. Manca soltanto l'ultimo passo, sapere quale rapporto $F$ è troppo grande per essere un caso, e la risposta dipende dai due numeri di gradi.

## L'idea in parole {#idea}

::: idea Un bilancio con entrate e uscite
Pensa alla dispersione totale come a una cifra da ripartire. Una voce va ai gruppi, il resto all'ignoto. Accanto a ogni cifra si scrive in quante parti indipendenti è stata divisa, i gradi di libertà. Il **quadrato medio** è la cifra per parte: è questo che si confronta, come si confrontano le spese a persona di due famiglie di numero diverso.
:::

L'analogia ha due limiti.

- In un bilancio il resto è un avanzo senza significato. Qui il resto è lo strumento di misura: dice quanto vale il rumore.
- Una voce di bilancio può essere negativa. Una somma di quadrati no.

## L'esperimento guidato {#esperimento}

::: previsione Soglia critica e numerosità
Con tre gruppi di cinque dati la soglia al $5\%$ per $F$ è $3{,}9$. Con tre gruppi di quaranta dati sarà
( ) otto volte più grande
( ) circa la stessa, perché i gruppi sono sempre tre
(x) un po' più bassa, circa $3{,}1$
( ) vicina a zero
>>> esito
Con più dati il denominatore di $F$ diventa quasi una costante, e i rapporti insolitamente grandi per colpa di un denominatore piccolo si fanno rari. La soglia scende da $3{,}89$ a $3{,}07$ e si ferma attorno a $3{,}00$. A cambiare molto è $F$ stesso: a parità di differenze vere cresce con il numero dei dati.
:::

::: laboratorio varianza
{"vista":"rapporto","gruppi":3,"dati":10,"F":4.85}
---
È la legge di $F$ quando i gruppi sono uguali. Sposta il rapporto visto e leggi l'area a destra. Poi cambia il numero dei gruppi: perché con due gruppi la curva è altissima vicino a zero, e con dieci ha una gobba vicino a uno?
:::

Con due gruppi il numeratore è un solo scarto al quadrato, e gli scarti vicini a zero sono i più frequenti. Con dieci gruppi è la media di nove scarti al quadrato: raramente sono tutti piccoli insieme, e il rapporto si raccoglie attorno a uno.

## Il formalismo {#formalismo}

| Origine | Somma dei quadrati | Gradi | Quadrato medio | $F$ |
|---|---|---|---|---|
| fra i gruppi | $SQ_f=\sum n_i(\bar y_i-\bar y)^2$ | $k-1$ | $QM_f=\tfrac{SQ_f}{k-1}$ | $\tfrac{QM_f}{QM_d}$ |
| dentro i gruppi | $SQ_d=\sum(y_{ij}-\bar y_i)^2$ | $N-k$ | $QM_d=\tfrac{SQ_d}{N-k}$ | |
| totale | $SQ_t=\sum(y_{ij}-\bar y)^2$ | $N-1$ | | |

Per le trenta piante della lezione precedente: $3{,}77$ con $2$ gradi, $10{,}49$ con $27$, $14{,}26$ con $29$.

::: definizione Legge F
Se $U$ e $V$ sono chi quadro indipendenti con $a$ e $b$ gradi, $\dfrac{U/a}{V/b}$ segue la legge **$F$ con $a$ e $b$ gradi**. Ha media $\tfrac b{b-2}$, vicina a uno. Per dati normali con uguale varianza e medie vere uguali, il rapporto della tavola segue la legge $F$ con $k-1$ e $N-k$ gradi.
:::

::: lettura La legge e il rapporto visto
{"w":430,"h":200,"items":[{"t":"line","p":[34,170,420,170],"c":"muted","w":1.6},{"t":"poly","pts":[[221.1,170],[221.1,164.5],[225.8,164.9],[230.4,165.2],[235.1,165.6],[239.7,165.9],[244.4,166.2],[249.0,166.4],[253.7,166.7],[258.3,166.9],[263.0,167.1],[267.6,167.3],[272.3,167.5],[276.9,167.7],[281.6,167.8],[286.2,168.0],[290.9,168.1],[295.5,168.2],[300.2,168.3],[304.9,168.5],[309.5,168.6],[314.2,168.7],[318.8,168.7],[323.5,168.8],[328.1,168.9],[332.8,169.0],[337.4,169.0],[342.1,169.1],[346.7,169.2],[351.4,169.2],[356.0,169.3],[360.7,169.3],[365.3,169.3],[370.0,169.4],[374.6,169.4],[379.3,169.5],[383.9,169.5],[388.6,169.5],[393.2,169.6],[397.9,169.6],[402.5,169.6],[407.2,169.6],[407.2,170]],"close":true,"fill":true,"c":"accent","parte":"s"},{"t":"poly","pts":[[301.7,170],[301.7,168.4],[304.3,168.4],[307.0,168.5],[309.6,168.6],[312.2,168.6],[314.9,168.7],[317.5,168.7],[320.1,168.8],[322.8,168.8],[325.4,168.9],[328.1,168.9],[330.7,168.9],[333.3,169.0],[336.0,169.0],[338.6,169.0],[341.3,169.1],[343.9,169.1],[346.5,169.1],[349.2,169.2],[351.8,169.2],[354.4,169.2],[357.1,169.3],[359.7,169.3],[362.4,169.3],[365.0,169.3],[367.6,169.4],[370.3,169.4],[372.9,169.4],[375.5,169.4],[378.2,169.5],[380.8,169.5],[383.5,169.5],[386.1,169.5],[388.7,169.5],[391.4,169.5],[394.0,169.6],[396.6,169.6],[399.3,169.6],[401.9,169.6],[404.6,169.6],[407.2,169.6],[407.2,170]],"close":true,"fill":true,"c":"force2","parte":"v"},{"t":"poly","pts":[[40.0,32.0],[46.1,47.8],[52.2,61.6],[58.4,73.8],[64.5,84.5],[70.6,94.0],[76.7,102.3],[82.8,109.7],[89.0,116.2],[95.1,122.0],[101.2,127.1],[107.3,131.7],[113.4,135.7],[119.6,139.3],[125.7,142.5],[131.8,145.3],[137.9,147.8],[144.0,150.1],[150.2,152.1],[156.3,153.9],[162.4,155.5],[168.5,156.9],[174.6,158.2],[180.8,159.3],[186.9,160.4],[193.0,161.3],[199.1,162.1],[205.2,162.9],[211.4,163.5],[217.5,164.1],[223.6,164.7],[229.7,165.2],[235.8,165.6],[242.0,166.0],[248.1,166.4],[254.2,166.7],[260.3,167.0],[266.4,167.3],[272.6,167.5],[278.7,167.7],[284.8,167.9],[290.9,168.1],[297.0,168.3],[303.2,168.4],[309.3,168.6],[315.4,168.7],[321.5,168.8],[327.6,168.9],[333.8,169.0],[339.9,169.1],[346.0,169.1],[352.1,169.2],[358.2,169.3],[364.4,169.3],[370.5,169.4],[376.6,169.4],[382.7,169.5],[388.8,169.5],[395.0,169.6],[401.1,169.6],[407.2,169.6]],"c":"force","w":2.8,"parte":"c"},{"t":"line","p":[221.1,110,221.1,170],"c":"accent","w":2.2,"dash":true,"parte":"s"},{"t":"line","p":[301.7,128,301.7,170],"c":"force2","w":2.4,"parte":"v"},{"t":"text","p":[221.1,100],"s":"3,35","size":16,"c":"accent","parte":"s"},{"t":"text","p":[301.7,118],"s":"4,85","size":16,"c":"force2","parte":"v"},{"t":"text","p":[110.2,64],"s":"gruppi uguali","size":15,"c":"force","a":"start","parte":"c"},{"t":"text","p":[40,190],"s":"0","size":13.5,"c":"muted"},{"t":"text","p":[94,190],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[148,190],"s":"2","size":13.5,"c":"muted"},{"t":"text","p":[202,190],"s":"3","size":13.5,"c":"muted"},{"t":"text","p":[256,190],"s":"4","size":13.5,"c":"muted"},{"t":"text","p":[310,190],"s":"5","size":13.5,"c":"muted"},{"t":"text","p":[364,190],"s":"6","size":13.5,"c":"muted"}]}
---
$$P\big(\parte{c}{F_{2,27}}\ge\parte{s}{3{,}35}\big)=0{,}05\qquad P\big(\parte{c}{F_{2,27}}\ge\parte{v}{4{,}85}\big)=0{,}016$$

[c] $F_{2,27}$ : i rapporti che escono quando i tre gruppi sono uguali
[s] $3{,}35$ : la soglia: a destra resta il $5\%$
[v] $4{,}85$ : il rapporto delle trenta piante
:::

Il test guarda una coda sola, la destra: gruppi diversi possono soltanto ingrandire il numeratore.

**La scoperta e la sua misura.** Accanto a $F$ e $p$ si riportano la quota spiegata $\eta^2=\tfrac{SQ_f}{SQ_t}$ e soprattutto le medie con i loro intervalli, calcolati con la varianza comune: $\bar y_i\pm t_{N-k}\sqrt{\tfrac{QM_d}{n_i}}$.

**Quando le varianze sono diverse.** Con gruppi della stessa grandezza il test resiste bene. Con gruppi molto diversi in numero e in dispersione può sbagliare in entrambi i versi: se il gruppo piccolo è il più disperso, i falsi allarmi superano di molto il $5\%$. In quel caso si usa la versione di Welch.

::: approfondimento Origine della lettera $F$
Fisher non chiamò mai $F$ il rapporto. Pubblicò le tavole di $z=\tfrac12\ln F$, comodo perché la sua legge è quasi simmetrica. Fu l'americano George Snedecor, nel $1934$, a preparare tavole del rapporto stesso, più facili da usare senza logaritmi, e a scegliere la lettera in onore di Fisher. Snedecor dirigeva a Ames, nell'Iowa, uno dei primi istituti universitari di statistica, nato per aiutare chi studiava mais e maiali. Fisher, si racconta, avrebbe preferito che si continuasse a usare il suo $z$. La lettera ha vinto, come vincono di solito le notazioni comode.
:::

## Le dimostrazioni {#dimostrazione}

**I due pezzi sono indipendenti.** Nello spazio degli $N$ dati si considerano tre sottospazi perpendicolari: la direzione $(1,\dots,1)$; i vettori costanti in ogni gruppo e con somma zero, di dimensione $k-1$; i vettori con somma zero dentro ogni gruppo, di dimensione $N-k$. $SQ_f$ e $SQ_d$ sono i quadrati delle lunghezze delle proiezioni sugli ultimi due.

Per dati normali di uguale varianza le coordinate in assi perpendicolari qualsiasi sono normali e indipendenti. Con medie vere uguali quelle dei due sottospazi hanno media zero. Quindi $\tfrac{SQ_f}{\sigma^2}$ e $\tfrac{SQ_d}{\sigma^2}$ sono chi quadro indipendenti con $k-1$ e $N-k$ gradi, e nel rapporto $\sigma^2$ si semplifica. $\square$

**Perché $F_{1,b}$ è il quadrato di Student.** Con $a=1$ il numeratore è il quadrato $Z^2$ di una normale standard, e $\tfrac{Z^2}{V/b}=\left(\tfrac Z{\sqrt{V/b}}\right)^2=T^2$. $\square$

## Esempi svolti {#esempi}

::: esempio Ricostruzione di una tavola
Completare la tavola strappata e verificare la conclusione, sapendo che la soglia al $5\%$ con $3$ e $20$ gradi è $3{,}10$.

**Le differenze.** Dentro: $420-180=240$, gradi $23-3=20$.

**I quadrati medi.** $60$ e $12$.

**Il rapporto.** $F=5$, oltre $3{,}10$: la conclusione regge. C'erano quattro varietà, e se i gruppi erano uguali ognuna aveva sei parcelle.
:::

::: esempio Numerosità per un effetto assegnato
Si prevedono tre medie $10$, $10$, $12$ con $\sigma=3$. Quanti dati per gruppo servono perché $F$ si aggiri su $5$?

**Le medie.** Quella generale è $10{,}67$, la somma degli scarti al quadrato $0{,}44+0{,}44+1{,}78=2{,}67$.

**Il numeratore atteso.** $\sigma^2+\tfrac{2{,}67\,n}2=9+1{,}33\,n$.

**Il conto.** $\tfrac{9+1{,}33\,n}9=5$ dà $n=27$. Con dieci per gruppo ci si aspetta $F\approx 2{,}5$, sotto la soglia: l'esperimento sarebbe quasi certamente inconcludente.
:::

Il programma scrive la tavola delle piante e poi mette alla prova la soglia $3{,}35$ in tre mondi senza differenze: varianze uguali, varianze diverse con gruppi uguali, varianze diverse con gruppi di grandezza diversa.

```python Quando fidarsi della soglia
import random

def tavola(gruppi):
    tutti = [y for g in gruppi for y in g]
    N, k = len(tutti), len(gruppi)
    m = sum(tutti) / N
    fra = sum(len(g) * (sum(g) / len(g) - m) ** 2 for g in gruppi)
    dentro = sum((y - sum(g) / len(g)) ** 2 for g in gruppi for y in g)
    return fra / (k - 1) / (dentro / (N - k))

random.seed(14)
mondi = {
    "varianze uguali": [(10, 1), (10, 1), (10, 1)],
    "una più grande": [(10, 1), (10, 1), (10, 3)],
    "piccolo e disperso": [(4, 3), (13, 1), (13, 1)],
}
for nome, forma in mondi.items():
    allarmi = 0
    for _ in range(4000):
        gruppi = [[random.gauss(0, s) for _ in range(n)] for n, s in forma]
        allarmi += tavola(gruppi) > 3.354
    print(f"{nome:19} {allarmi / 4000:.3f}")
>>> uscita
varianze uguali     0.048
una più grande      0.069
piccolo e disperso  0.262
```

In tutti e tre i casi i gruppi hanno la stessa media, e ogni allarme è falso. Il terzo mondo mostra il pericolo: pochi dati molto dispersi spostano la loro media, mentre la varianza comune, dominata dai gruppi grandi e raccolti, resta piccola.

## Gli errori tipici {#errori}

::: errore Somme di quadrati al posto dei quadrati medi
Una somma di quadrati cresce con il numero delle voci che contiene. Fra i gruppi $20$ e dentro $80$ può essere un effetto enorme, se dentro ci sono $80$ gradi.
:::

::: errore Gradi di libertà errati
I gradi dentro i gruppi sono $N-k$, uno perso per ogni media stimata. Scrivere $N-1$ mescola la voce «dentro» con il totale. Il controllo è immediato: i gradi devono sommarsi.
:::

::: errore Risultato ridotto a $F$ e $p$
Chi legge vuole sapere quali medie, quanto diverse, con quale incertezza. Una tavola senza le medie è un verdetto senza la notizia.
:::

## Esercizi {#esercizi}

::: esercizio Tavola per cinque diete [base]
Cinque diete, otto topi per dieta. $SQ_f=48$, $SQ_d=105$. Completa la tavola e confronta $F$ con la soglia $2{,}64$.
>>> soluzione
**I gradi.** $4$, $35$ e $39$.
---
**I quadrati medi.** $12$ e $3$.
---
**Il rapporto.** $F=4$, oltre la soglia. La quota spiegata è $\tfrac{48}{153}\approx 0{,}31$.
:::

::: esercizio Intervalli con varianza comune [base]
Nell'esempio delle piante $QM_d=0{,}389$ con $27$ gradi e $t_{27}=2{,}05$. Scrivi l'intervallo al $95\%$ per la media del trattamento $2$, $5{,}53$, con dieci piante.
>>> soluzione
**L'errore.** $\sqrt{0{,}0389}\approx 0{,}197$.
---
**L'intervallo.** $5{,}53\pm 0{,}40$: da $5{,}12$ a $5{,}93$. Usare tutti e tre i gruppi per la varianza ha portato i gradi da $9$ a $27$.
:::

::: esercizio Invarianza di $F$ per trasformazioni lineari [medio]
Si passa da grammi a milligrammi, poi si aggiunge a ogni peso la tara di $20$ milligrammi. Che cosa cambia nella tavola e che cosa resta? Perché?
>>> soluzione
**La tara.** Sposta tutte le medie della stessa quantità: gli scarti, e quindi la tavola, restano identici.
---
**Le unità.** Ogni somma di quadrati si moltiplica per $1000^2$, compresi i quadrati medi.
---
**Il rapporto.** $F$ è un rapporto di quantità con la stessa unità e resta uguale, come $p$ e $\eta^2$.
:::

::: esercizio Tavola da medie e deviazioni [medio]
Un articolo riporta soltanto medie e deviazioni di tre gruppi da $12$: $20\pm4$, $23\pm5$, $26\pm4$. Ricostruisci $F$.
>>> soluzione
**Dentro.** Con gruppi uguali $QM_d$ è la media delle varianze: $\tfrac{16+25+16}3=19$, con $33$ gradi.
---
**Fra.** La media generale è $23$: $SQ_f=12\,(9+0+9)=216$, $QM_f=108$.
---
**Il rapporto.** $F\approx 5{,}7$, oltre la soglia $3{,}28$. Bastano medie, deviazioni e numeri per rifare i conti di un altro.
:::

::: esercizio Limite chi quadro della legge $F$ [avanzato]
Mostra che per $b\to\infty$ la legge $F_{a,b}$ si avvicina a quella di $\tfrac{\chi^2_a}a$. Verifica con la soglia al $5\%$ di una chi quadro con due gradi, che si trova esattamente da $P(\chi^2_2>x)=e^{-x/2}$.
>>> soluzione
**Il denominatore.** $\tfrac Vb$ è la media di $b$ quadrati di normali standard: per la legge dei grandi numeri tende a $1$.
---
**Il limite.** Resta il numeratore $\tfrac{U}a$, che ha la legge detta.
---
**La verifica.** $e^{-x/2}=0{,}05$ dà $x=5{,}99$, e $\tfrac{5{,}99}2\approx 3{,}00$: la soglia a cui si ferma $F$ con tre gruppi e moltissimi dati.
:::

## Hai capito? {#domande}

::: domanda Coda destra del test $F$
Perché il test $F$ guarda soltanto la coda destra, anche se le medie possono differire in ogni direzione?
( ) Perché la legge $F$ ha solo valori positivi. | È vero, e da solo non spiegherebbe quale coda guardare.
(x) Qualunque differenza fra le medie entra al quadrato e può soltanto ingrandire il numeratore. | Il verso si perde, la distanza resta.
( ) Per avere più potenza, a scelta di chi analizza. | Manca una scelta: la coda sinistra raccoglie medie troppo simili.
:::

::: domanda Stesso $F$ con numerosità diverse
Due esperimenti danno $F=4$, il primo con $N=15$ e il secondo con $N=1500$, tre gruppi ciascuno. Dove la quota spiegata è più grande?
( ) È uguale, perché $F$ è uguale. | La quota dipende anche dai gradi di libertà.
(x) Nel primo: circa $0{,}40$ contro $0{,}005$. | Con pochi dati serve un effetto grande per arrivare allo stesso rapporto.
( ) Nel secondo, perché i dati sono di più. | Con molti dati anche un effetto minuscolo raggiunge $F=4$.
:::

::: domanda Varianze diverse e numerosità sbilanciate
Un gruppo di quattro osservazioni è molto più disperso degli altri due, da trenta. Che cosa conviene?
( ) Usare la tavola consueta: il test $F$ è robusto. | Lo è con gruppi di grandezza simile.
( ) Togliere le quattro osservazioni. | Si butterebbe l'informazione su quel trattamento.
(x) Usare la versione di Welch, o i ranghi, e raccogliere altri dati in quel gruppo. | La varianza comune descriverebbe male proprio il gruppo più incerto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Nella tavola somme e gradi si addizionano; si confrontano i quadrati medi.
- $F$ segue una legge nota che dipende da due numeri di gradi; con un grado al numeratore è $t^2$.
- Accanto al test si danno medie, intervalli e quota spiegata.
- Il pericolo sta nei gruppi piccoli e molto dispersi.
:::

**Prima di questa lezione**: [Variabilità fra i gruppi ed entro i gruppi](unit:anova-e-test-non-parametrici-1).

**Dopo questa lezione**: [Confronti, blocchi, interazioni](unit:anova-e-test-non-parametrici-3).

**Per approfondire**: G. W. Snedecor e W. G. Cochran, *Statistical Methods*, il capitolo 12; H. A. David, «First (?) Occurrence of Common Terms in Mathematical Statistics», *The American Statistician*, 1995.
