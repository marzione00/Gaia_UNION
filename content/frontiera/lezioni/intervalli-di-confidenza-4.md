---
unit: intervalli-di-confidenza-4
titolo: Interpretazione del margine d'errore
sottotitolo: Sondaggi, barrette che si accavallano e molti studi sulla stessa domanda
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Vantaggio fra due opzioni di un sondaggio
Un sondaggio su mille ascoltatori dà la canzone A al $46\%$ e la canzone B al $43\%$, con «margine d'errore di $3$ punti». Tre titoli di giornale: «A è in testa», «Pareggio tecnico», «Il margine è uguale al distacco: A ha vinto di un soffio». Quale è giustificato?
:::

Il margine dichiarato riguarda una percentuale alla volta. Il distacco è un'altra quantità, con un errore suo, quasi doppio. Chi legge numeri con un margine deve chiedersi sempre tre cose: di che cosa è l'errore, che cosa lascia fuori, e che cosa dicono gli altri studi.

## L'idea in parole {#idea}

::: idea Il margine copre un solo rischio
Un margine d'errore descrive quanto cambierebbe il numero scegliendo a caso altre mille persone nello stesso modo. Tace su tutto il resto: chi si rifiuta di rispondere, una domanda mal posta, una lista da cui manca metà del pubblico. È la parte dell'incertezza che si sa calcolare.
:::

È come la precisione scritta su un termometro: «$\pm 0{,}1$ gradi». Vale se il termometro è all'ombra e all'aria. Appoggiato su un muro al sole sbaglia di dieci gradi, e la scritta resta la stessa.

L'analogia ha due limiti.

- Il muro al sole si vede. Le distorsioni di un sondaggio spesso si scoprono soltanto confrontando più sondaggi, o a cose fatte.
- Il termometro ha un errore dovuto alla fabbrica. Il margine di un sondaggio dipende dal numero di risposte, e quello di un sottogruppo è molto più grande.

## L'esperimento guidato {#esperimento}

::: previsione Sovrapposizione di due intervalli
Due medie indipendenti hanno intervalli al $95\%$ $[8{,}0;\ 12{,}0]$ e $[11{,}0;\ 15{,}0]$. Si accavallano. Che cosa si può dire della differenza fra le due quantità?
( ) Che potrebbe essere zero, perché hanno valori in comune.
(x) Che al $95\%$ è diversa da zero.
( ) Niente, senza conoscere $n$.
( ) Che vale esattamente $3$.
>>> esito
La differenza è $3$, e il suo margine è $2\sqrt2\approx 2{,}8$, più piccolo della somma dei due margini, $4$: è raro che entrambe le stime sbaglino molto e in direzioni opposte. L'intervallo va da $0{,}2$ a $5{,}8$ e lascia fuori lo zero. Due intervalli separati implicano una differenza; due intervalli accavallati lasciano la questione aperta, e per chiuderla si calcola l'intervallo della differenza.
:::

::: laboratorio intervalli
{"vista":"studi","scelte":[{"nome":"Sei studi concordi","studi":[{"nome":"Studio 1","stima":-3.2,"errore":1.8},{"nome":"Studio 2","stima":-1.1,"errore":1.2},{"nome":"Studio 3","stima":-4.5,"errore":2.6},{"nome":"Studio 4","stima":-2.0,"errore":0.9},{"nome":"Studio 5","stima":0.4,"errore":2.1},{"nome":"Studio 6","stima":-2.8,"errore":1.5}]},{"nome":"Cinque studi in disaccordo","studi":[{"nome":"Studio 1","stima":-6,"errore":1},{"nome":"Studio 2","stima":-0.5,"errore":1.2},{"nome":"Studio 3","stima":-5,"errore":1.6},{"nome":"Studio 4","stima":0.5,"errore":0.9},{"nome":"Studio 5","stima":-3,"errore":1.4}]}],"neutro":0,"grandezza":"variazione della pressione"}
---
I dati sono costruiti: ogni riga è uno studio sullo stesso farmaco, il rombo è la loro media pesata. Nel primo gruppo quanti studi, presi da soli, escludono lo zero? E insieme? Nel secondo attiva la varietà fra gli studi: che cosa succede al rombo?
:::

Nel primo gruppo cinque studi su sei, da soli, lasciano dentro lo zero, eppure tutti insieme danno una riduzione di $2{,}0$ con intervallo da $0{,}9$ a $3{,}1$. Sommare «cinque studi negativi e uno positivo» sarebbe un errore grave. Nel secondo gruppo gli studi si contraddicono più di quanto i loro margini permettano, e la media semplice nasconde il fatto più interessante.

## Il formalismo {#formalismo}

**Una percentuale.** Il margine al $95\%$ è $1{,}96\sqrt{\tfrac{p(1-p)}n}$, al massimo $\tfrac{0{,}98}{\sqrt n}$, cioè circa $\tfrac1{\sqrt n}$: $10$ punti con cento risposte, $5$ con quattrocento, $3$ con mille.

**Il distacco nello stesso sondaggio.** Chi sceglie A toglie una risposta a B: le due quote sono legate, e l'errore standard di $\hat p_A-\hat p_B$ è $\sqrt{\tfrac{p_A+p_B-(p_A-p_B)^2}n}$. Quando le due quote coprono quasi tutto, il margine è circa il doppio di quello di una sola.

::: lettura Due intervalli e la loro differenza
{"w":424,"h":204,"items":[{"t":"line","p":[20,118,404,118],"c":"muted","w":1.6},{"t":"line","p":[140,114,140,122],"c":"muted","w":1.4},{"t":"text","p":[140,138],"s":"5","size":13.5,"c":"muted"},{"t":"line","p":[260,114,260,122],"c":"muted","w":1.4},{"t":"text","p":[260,138],"s":"10","size":13.5,"c":"muted"},{"t":"line","p":[380,114,380,122],"c":"muted","w":1.4},{"t":"text","p":[380,138],"s":"15","size":13.5,"c":"muted"},{"t":"line","p":[213.0,44,307.0,44],"c":"force","w":5,"parte":"a"},{"t":"circle","p":[260,44,6.5],"c":"force","parte":"a"},{"t":"text","p":[260,30],"s":"A","size":16,"c":"force","parte":"a"},{"t":"line","p":[285.0,82,379.0,82],"c":"force2","w":5,"parte":"b"},{"t":"circle","p":[332,82,6.5],"c":"force2","parte":"b"},{"t":"text","p":[332,68],"s":"B","size":16,"c":"force2","parte":"b"},{"t":"line","p":[25.5,166,158.5,166],"c":"force3","w":5,"parte":"d"},{"t":"circle","p":[92,166,6.5],"c":"force3","parte":"d"},{"t":"text","p":[92,152],"s":"B − A","size":16,"c":"force3","parte":"d"},{"t":"line","p":[20,118,20,190],"c":"accent","w":2.2,"dash":true,"parte":"z"},{"t":"text","p":[27,194],"s":"0","size":16,"c":"accent","a":"start","parte":"z"}]}
---
$$\parte{d}{3}\pm\sqrt{\parte{a}{1{,}96^2}+\parte{b}{1{,}96^2}}=\parte{d}{3}\pm 2{,}77$$

[a] $10\pm 1{,}96$ : la prima quantità, con errore standard $1$
[b] $13\pm 1{,}96$ : la seconda, che si accavalla con la prima fra $11{,}04$ e $11{,}96$
[d] $B-A$ : l'intervallo della differenza, da $0{,}23$ a $5{,}77$
[z] $0$ : nessuna differenza: resta fuori
:::

::: definizione Media pesata degli studi
Se $k$ studi indipendenti stimano la stessa quantità con stime $y_i$ ed errori standard $e_i$, la combinazione più precisa pesa ognuno con $w_i=\tfrac1{e_i^2}$: $\bar y=\dfrac{\sum w_iy_i}{\sum w_i}$, con errore standard $\dfrac1{\sqrt{\sum w_i}}$. La quantità $Q=\sum w_i(y_i-\bar y)^2$ misura il disaccordo: con studi concordi vale circa $k-1$.
:::

Quando $Q$ supera di molto $k-1$ gli studi misurano cose un po' diverse: altri pazienti, altre dosi. Allora si aggiunge a ogni $e_i^2$ una varianza $\tau^2$ fra gli studi. I pesi diventano più simili fra loro e l'intervallo si allarga. Nel secondo gruppo del laboratorio $Q=28{,}7$ con quattro gradi di libertà, e l'intervallo passa da $[-3{,}4;\,-1{,}4]$ a $[-5{,}5;\ 0{,}0]$.

::: approfondimento Youden e le incertezze sottostimate
In un articolo apparso nel $1972$, dopo la sua morte, lo statistico William Youden mise in fila quindici misure della distanza media fra la Terra e il Sole, pubblicate fra il $1895$ e il $1961$. Ognuna dichiarava i propri limiti d'errore, e ognuna cadeva fuori dai limiti di quella che la precedeva. Gli autori erano ottimi astronomi. I loro margini descrivevano la ripetibilità del proprio strumento e ignoravano gli errori sistematici, che cambiavano da un metodo all'altro. Il rimedio proposto da Youden vale ancora: far misurare la stessa cosa a laboratori diversi e guardare quanto si contraddicono.
:::

## Le dimostrazioni {#dimostrazione}

**L'errore del distacco.** A ogni risposta si associa $D=1$ se sceglie A, $-1$ se sceglie B, $0$ altrimenti. $E(D)=p_A-p_B$ ed $E(D^2)=p_A+p_B$, quindi $\operatorname{Var}(D)=p_A+p_B-(p_A-p_B)^2$. Il distacco osservato è la media di $n$ copie indipendenti di $D$. $\square$

**I pesi migliori.** Con $\sum a_i=1$ la varianza di $\sum a_iy_i$ è $\sum a_i^2e_i^2$. Per la disuguaglianza di Cauchy e Schwarz

$$1=\Big(\sum_ia_ie_i\cdot\frac1{e_i}\Big)^2\le\sum_ia_i^2e_i^2\cdot\sum_i\frac1{e_i^2},$$

con uguaglianza quando $a_ie_i$ è proporzionale a $\tfrac1{e_i}$, cioè $a_i\propto\tfrac1{e_i^2}$. La varianza minima è $\tfrac1{\sum w_i}$, più piccola di quella di ogni singolo studio. $\square$

## Esempi svolti {#esempi}

::: esempio Intervallo per un distacco
Mille risposte, A al $46\%$ e B al $43\%$. Trovare l'intervallo al $95\%$ per il distacco e scegliere il titolo.

**L'errore standard.** $\sqrt{\tfrac{0{,}89-0{,}0009}{1000}}\approx 0{,}0298$.

**L'intervallo.** $3\pm 5{,}8$ punti: da $-2{,}8$ a $+8{,}8$.

**Il titolo.** Nessuno dei tre. «A leggermente favorita» è onesto: i dati sono un po' più probabili se A è avanti, e molto compatibili con il contrario. «Pareggio» direbbe che le due canzoni hanno le stesse possibilità, e i dati dicono altro.
:::

::: esempio Rilevanza pratica e significatività
Quattro cure contro il mal di testa sono confrontate con un placebo. I minuti di dolore in meno sono: $[1;\ 3]$, $[-5;\ 45]$, $[20;\ 40]$, $[-2;\ 2]$. Sotto i dieci minuti un paziente non nota nulla. Che cosa si conclude?

**La prima.** L'effetto esiste ed è troppo piccolo per interessare.

**La seconda.** Può essere inutile oppure ottima: servono altri dati.

**La terza.** L'effetto esiste ed è importante.

**La quarta.** Assenza di effetti utili, dimostrata: tutto l'intervallo sta sotto i dieci minuti.

**La lettura.** Seconda e quarta contengono entrambe lo zero e dicono cose opposte. La larghezza dell'intervallo distingue «non lo sappiamo» da «è poca cosa».
:::

Il programma unisce i sei studi del laboratorio.

```python Sei studi insieme
from math import sqrt

studi = [(-3.2, 1.8), (-1.1, 1.2), (-4.5, 2.6), (-2.0, 0.9), (0.4, 2.1), (-2.8, 1.5)]
for y, e in studi:
    a, b = y - 1.96 * e, y + 1.96 * e
    zero = "zero dentro" if a <= 0 <= b else "zero fuori"
    print(f"{y:5.1f} [{a:5.1f}, {b:5.1f}] {zero}")
pesi = [1 / e**2 for _, e in studi]
totale = sum(pesi)
m = sum(w * y for w, (y, _) in zip(pesi, studi)) / totale
Q = sum(w * (y - m) ** 2 for w, (y, _) in zip(pesi, studi))
print("insieme", f"{m:.2f} [{m - 1.96 / sqrt(totale):.2f}, {m + 1.96 / sqrt(totale):.2f}]")
print("disaccordo", f"{Q:.1f}", "atteso", len(studi) - 1)
>>> uscita
 -3.2 [ -6.7,   0.3] zero dentro
 -1.1 [ -3.5,   1.3] zero dentro
 -4.5 [ -9.6,   0.6] zero dentro
 -2.0 [ -3.8,  -0.2] zero fuori
  0.4 [ -3.7,   4.5] zero dentro
 -2.8 [ -5.7,   0.1] zero dentro
insieme -1.98 [-3.10, -0.85]
disaccordo 3.5 atteso 5
```

Il quarto studio, il più preciso, pesa da solo il $40\%$. Il disaccordo è sotto il valore atteso: gli studi raccontano la stessa storia con voci di forza diversa.

## Gli errori tipici {#errori}

::: errore Margine scambiato per errore totale
Il margine calcolato copre soltanto il caso nella scelta delle persone. Rifiuti, domande tendenziose e liste incomplete spesso pesano di più, e crescere di $n$ li lascia dove sono.
:::

::: errore Margine generale applicato a un sottogruppo
«Fra i giovani A sale al $60\%$, margine $3$ punti.» Se i giovani sono $90$ dei mille intervistati, il margine è di circa $10$ punti.
:::

::: errore Conteggio degli studi significativi
«Tre studi trovano l'effetto e sette no.» Con studi piccoli, ognuno con molta incertezza, è quanto ci si aspetta da un effetto vero. Si uniscono le stime, con i loro pesi.
:::

## Esercizi {#esercizi}

::: esercizio Margine di quattrocento risposte [base]
Un sondaggio raccoglie $400$ risposte. Calcola il margine al $95\%$ per una quota del $50\%$ e per una del $10\%$. Quale margine relativo è peggiore?
>>> soluzione
**Al $50\%$.** $1{,}96\cdot\sqrt{\tfrac{0{,}25}{400}}=0{,}049$: $4{,}9$ punti.
---
**Al $10\%$.** $1{,}96\cdot\sqrt{\tfrac{0{,}09}{400}}\approx 0{,}029$: $2{,}9$ punti.
---
**Il relativo.** $\tfrac{4{,}9}{50}\approx 10\%$ e $\tfrac{2{,}9}{10}=29\%$: la quota piccola è nota meno bene, benché il margine sia più corto.
:::

::: esercizio Media pesata di due laboratori [base]
Due laboratori trovano $10{,}2$ con errore standard $0{,}2$ e $10{,}8$ con errore standard $0{,}4$. Trova la media pesata, il suo errore e $Q$.
>>> soluzione
**I pesi.** $25$ e $6{,}25$.
---
**La media.** $\tfrac{255+67{,}5}{31{,}25}=10{,}32$, con errore $\tfrac1{\sqrt{31{,}25}}\approx 0{,}18$.
---
**Il disaccordo.** $25\cdot 0{,}12^2+6{,}25\cdot 0{,}48^2=0{,}36+1{,}44=1{,}8$, da confrontare con $1$: normale.
:::

::: esercizio Significatività di un distacco [medio]
In un sondaggio con $2000$ risposte due opzioni hanno il $38\%$ e il $35\%$, e il resto è indeciso. Trova l'intervallo per il distacco. Quante risposte servirebbero perché un distacco osservato di $3$ punti escludesse lo zero?
>>> soluzione
**L'errore standard.** $\sqrt{\tfrac{0{,}73-0{,}0009}{2000}}\approx 0{,}0191$.
---
**L'intervallo.** $3\pm 3{,}7$ punti: lo zero è dentro.
---
**Il numero.** $1{,}96\sqrt{\tfrac{0{,}729}n}<0{,}03$ dà $n>\left(\tfrac{1{,}96}{0{,}03}\right)^2\cdot 0{,}729\approx 3112$.
:::

::: esercizio Peso di uno studio dominante [medio]
Dieci studi piccoli con errore standard $3$ trovano in media $-5$. Uno studio grande con errore $0{,}5$ trova $-1$. Calcola la media pesata. Quale sospetto nasce sui piccoli?
>>> soluzione
**I pesi.** I dieci insieme: $\tfrac{10}9\approx 1{,}11$. Il grande: $4$.
---
**La media.** $\tfrac{-5{,}56-4}{5{,}11}\approx -1{,}87$.
---
**Il sospetto.** La media dei piccoli ha errore $\tfrac3{\sqrt{10}}\approx 0{,}95$ e dista $4$ dal grande: è troppo per il solo caso. Forse gli studi piccoli con risultati deludenti sono rimasti in un cassetto, e si vedono soltanto quelli fortunati.
:::

::: esercizio Livello degli intervalli per il confronto visivo [avanzato]
Due medie indipendenti hanno lo stesso errore standard $e$. A quale livello bisogna disegnare le barrette perché due barrette che si toccano appena corrispondano a una differenza al limite del $95\%$? E a quale livello corrispondono due intervalli al $95\%$ che si toccano?
>>> soluzione
**La condizione.** Le barrette lunghe $c\,e$ si toccano quando la distanza è $2ce$. Il limite del $95\%$ per la differenza è $1{,}96\sqrt2\,e$.
---
**Il livello.** $c=\tfrac{1{,}96}{\sqrt2}\approx 1{,}386$, cioè barrette all'$83\%$.
---
**L'altra domanda.** Con $c=1{,}96$ la distanza è $3{,}92\,e$, pari a $\tfrac{3{,}92}{\sqrt2}\approx 2{,}77$ errori standard della differenza: solo $6$ volte su mille se le quantità sono uguali. Pretendere barrette separate al $95\%$ equivale a chiedere il $99{,}4\%$.
:::

## Hai capito? {#domande}

::: domanda Errori esclusi dal margine
Un sondaggio telefonico ha margine $\pm 1$ punto, con diecimila risposte su centomila chiamate. Qual è il dubbio principale?
( ) Il margine doveva essere $3$ punti. | Tre punti è il margine di mille risposte.
(x) Chi ha risposto potrebbe essere diverso dal $90\%$ che ha rifiutato. | È una distorsione, e il margine calcolato la ignora.
( ) Diecimila risposte sono poche per un Paese grande. | Il margine dipende dalle risposte, e la grandezza del Paese quasi non conta.
:::

::: domanda Conclusioni da intervalli separati
Gli intervalli al $95\%$ di due medie indipendenti sono del tutto separati. Che cosa segue?
( ) La differenza è importante nella pratica. | Può essere minuscola, se entrambe le medie sono molto precise.
(x) Anche l'intervallo al $95\%$ della differenza esclude lo zero. | Il margine della differenza è più piccolo della somma dei due margini.
( ) Niente, finché non si calcola la differenza. | Il calcolo serve quando gli intervalli si accavallano.
:::

::: domanda Eterogeneità fra studi
Otto studi danno $Q=41$ con sette gradi di libertà. Che cosa conviene fare?
( ) Eliminare gli studi più lontani finché $Q$ scende. | È scegliere i dati in base al risultato.
( ) Pubblicare la media pesata con il suo piccolo errore. | Quell'errore suppone una sola quantità comune, e i dati lo smentiscono.
(x) Cercare che cosa distingue gli studi e, se si uniscono, aggiungere la varietà fra loro. | Il disaccordo è un'informazione: forse l'effetto dipende dalla dose o dai pazienti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il margine di un distacco nello stesso sondaggio è circa il doppio di quello di una percentuale.
- Due intervalli accavallati lasciano la domanda aperta: si calcola quello della differenza.
- La larghezza separa «è piccolo» da «lo ignoriamo».
- Più studi si uniscono pesando con l'inverso della varianza, dopo aver guardato quanto si contraddicono.
:::

**Prima di questa lezione**: [Proporzioni, differenze, ricampionamento](unit:intervalli-di-confidenza-3); [Metodo Monte Carlo e distorsione dei campioni](unit:teoremi-limite-4).

**Dopo questa lezione**: [Ipotesi nulla e valore p](unit:test-di-ipotesi-1).

**Per approfondire**: W. J. Youden, «Enduring Values», *Technometrics*, 1972; G. Cumming, *Understanding the New Statistics*, i capitoli 2 e 6.
