---
id: m16
titolo: I conti delle serre di Dune
sottotitolo: Il consiglio della colonia discute se riaprire serre abbandonate; i flussi di ore di lavoro negli anni diventano i coefficienti di un polinomio, la regola dei segni di Cartesio dice quanti rendimenti possono esistere, un progetto con lo smantellamento finale ne ha due, e un solo numero rischia di nascondere ciò che il polinomio mostra
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: zeri di un polinomio; regola dei segni di Cartesio; disequazioni polinomiali; tabella dei segni; grafico qualitativo di un polinomio
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafo «Radici razionali e fattori quadratici», con il sottoparagrafo «Un criterio da usare entro i suoi limiti»; capitolo «Disequazioni», paragrafo «Quadratiche: fattori, vertice e discriminante»; i flussi dei progetti sono di fantasia
---
## Due progetti per una serra {#progetti}

Le Domus vitreae Dune furono abbandonate ventinove anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di fila. Con un flusso della stella pari a {{flux|2}} volte quello terrestre, le colture dovevano essere illuminate con lampade, e l'energia costava più del raccolto. Oggi le lampade sono più efficienti, e il consiglio di {{colonia}} discute se riaprirle. L'ufficio di pianificazione ha preparato due progetti, con i flussi espressi in migliaia di ore di lavoro: negativi quando la colonia spende lavoro, positivi quando il raccolto glielo restituisce.

Il progetto A prevede una riparazione semplice: costa 100 subito, e restituisce 60 alla fine del primo anno e 60 alla fine del secondo. Il progetto B prevede una coltura più redditizia, ma il fungo potrebbe tornare: costa 100 subito, restituisce 230 alla fine del primo anno, e alla fine del secondo richiede 132 per smantellare e bonificare la serra. Graziella Ingrassia porta in classe i due progetti, e Ilde Vaccari chiede come confrontarli.

## Il valore di un'ora che arriva dopo {#valore}

Graziella spiega un'idea che il consiglio usa da anni. Un'ora di lavoro disponibile oggi vale più di un'ora che arriverà fra un anno, perché oggi può essere usata per costruire qualcosa che produce. Se la colonia valuta che un'ora fra un anno valga quanto una frazione $x$ di un'ora di oggi, con $x$ fra 0 e 1, allora un flusso che arriva fra un anno va moltiplicato per $x$, uno che arriva fra due anni per $x^2$. Si scrive spesso $x=\tfrac1{1+r}$, dove $r$ è il rendimento annuo: con $r=5\%$, $x\approx0{,}952$.

Il valore di un progetto, riportato a oggi, è allora un polinomio in $x$, con i flussi come coefficienti. Per il progetto A:
$$V_A(x)=-100+60x+60x^2.$$
Per il progetto B:
$$V_B(x)=-100+230x-132x^2.$$

## Il rendimento di un progetto {#rendimento}

Si chiama rendimento interno di un progetto il valore di $r$ che rende nullo il suo valore, cioè uno zero del polinomio con $0<x<1$. Il consiglio ama questo numero, perché si confronta facilmente con il 5% di riferimento.

Per il progetto A, l'equazione $60x^2+60x-100=0$, cioè $3x^2+3x-5=0$, ha una radice positiva, $x=\tfrac{-3+\sqrt{69}}{6}\approx0{,}885$, a cui corrisponde $r=\tfrac1x-1\approx13\%$. Ilde nota che la regola di Cartesio garantiva una sola radice positiva: i coefficienti di $V_A$, in ordine, sono $-100$, 60, 60, con una sola variazione di segno. Un progetto che prima costa e poi soltanto rende ha un solo rendimento.

## Due rendimenti per lo stesso progetto {#due}

Per il progetto B i coefficienti sono $-100$, 230, $-132$: due variazioni di segno, quindi due radici positive oppure nessuna. Ilde risolve $132x^2-230x+100=0$:
$$x=\frac{230\pm\sqrt{230^2-4\cdot132\cdot100}}{264}=\frac{230\pm\sqrt{100}}{264}=\frac{230\pm10}{264}.$$
Le radici sono $x\approx0{,}909$ e $x\approx0{,}833$, cioè $r=10\%$ e $r=20\%$. Il progetto B ha due rendimenti interni. Quale dei due va scritto nel rapporto per il consiglio?

Graziella risponde che nessuno dei due, da solo, dice la verità. La tabella dei segni di $V_B$, che ha coefficiente principale negativo, mostra che il valore è positivo fra le due radici e negativo fuori: il progetto conviene soltanto se la colonia valuta le ore future con un rendimento compreso fra il 10% e il 20%; con un rendimento più basso o più alto il suo valore è negativo. Con il rendimento di riferimento del 5% il valore è $V_B(0{,}952)\approx-100+219{,}0-119{,}7\approx-0{,}7$: leggermente negativo. Il progetto A, allo stesso 5%, vale $V_A(0{,}952)\approx-100+57{,}1+54{,}4\approx11{,}6$.

## Che cosa scrivere al consiglio {#rapporto}

La classe scrive una nota di una pagina. Il progetto A ha un solo rendimento, circa il 13%, e un valore positivo al 5% di riferimento. Il progetto B ha due rendimenti, il 10% e il 20%, perché i flussi cambiano segno due volte: il costo finale dello smantellamento rovescia di nuovo il bilancio. Al 5% il suo valore è quasi nullo, leggermente negativo. Citare per B il solo rendimento del 20% lo farebbe sembrare migliore di A, mentre al rendimento di riferimento è peggiore. La nota raccomanda di confrontare i progetti con il loro valore al rendimento concordato, e di riportare i rendimenti interni soltanto insieme al numero delle variazioni di segno dei flussi.

Ilde aggiunge una riga sul rischio: il costo di smantellamento del progetto B dipende dal ritorno del fungo, e se fosse 150 invece di 132 il polinomio $-100+230x-150x^2$ avrebbe discriminante $52\,900-60\,000<0$, nessun rendimento, e valore negativo per ogni $x$. Un piccolo cambiamento di un coefficiente può far sparire due radici, come lo zero doppio della piena del fiume che si divideva in due.

## Tre anni di flussi {#tre}

Un consigliere propone una variante del progetto A, con un terzo anno di raccolto: costa 100 e restituisce 45 alla fine di ciascuno dei tre anni. Il polinomio del valore diventa di terzo grado, $V(x)=-100+45x+45x^2+45x^3$, con i coefficienti $-100$, 45, 45, 45 e una sola variazione di segno. Il rendimento interno è di nuovo unico, anche se ora va cercato approssimando, perché l'equazione di terzo grado non ha radici razionali comode. Ilde tabula: $V(0{,}9)\approx-100+40{,}5+36{,}5+32{,}8=9{,}8$ e $V(0{,}8)\approx-100+36+28{,}8+23{,}0=-12{,}2$. Il rendimento corrisponde a un valore di $x$ fra 0,8 e 0,9, cioè a un rendimento fra l'11% e il 25%; un passo in più, $V(0{,}85)\approx-1{,}6$, lo restringe fra l'11% e il 18%. Al 5% di riferimento la variante vale circa $-100+42{,}9+40{,}8+38{,}9\approx22{,}5$.

Ilde fa notare un'ultima cosa. Il rendimento di riferimento del 5% è anch'esso una scelta del consiglio, e con il 15% il progetto B diventerebbe migliore di A. La matematica non decide quale rendimento usare; rende visibile quanto la scelta conti.

## Il polinomio dietro il numero {#numero}

Graziella conclude con un'osservazione che va oltre le serre. Molte decisioni pubbliche riassumono un progetto in un numero solo. Quando il numero è uno zero di un polinomio, la regola di Cartesio dice quanti zeri possono esserci, e il grafico mostra dove il polinomio è positivo. Un numero solo può essere corretto e fuorviante insieme, se le radici sono due o nessuna. Leggere il polinomio intero è il modo di evitarlo.

## Che cosa resta {#bilancio}

Il valore di un progetto, con flussi a scadenze annuali, è un polinomio nel fattore che riporta a oggi le ore future, con i flussi come coefficienti. Il rendimento interno è uno zero di quel polinomio. La regola di Cartesio dice quanti rendimenti positivi possono esistere: uno solo se i flussi cambiano segno una volta, due o nessuno se cambiano segno due volte. Con più rendimenti, la tabella dei segni indica per quali valutazioni il progetto conviene, e il confronto più chiaro è il valore al rendimento concordato. Il consiglio sceglie il progetto A, e la serra riapre la stagione successiva.

## Domande di controllo {#controllo}

::: esercizio Un solo rendimento [base]
Un progetto costa 100 e restituisce 110 dopo un anno. Scrivi il polinomio del valore e trova il rendimento.
>>> soluzione
$V(x)=-100+110x$; zero in $x=\tfrac{100}{110}\approx0{,}909$, cioè $r=10\%$.
:::

::: esercizio Contare le variazioni [base]
Quanti rendimenti positivi può avere un progetto con flussi $-50$, 20, 20, $-5$, 40?
>>> soluzione
Segni $-$, $+$, $+$, $-$, $+$: tre variazioni. I rendimenti positivi possono essere tre oppure uno.
:::

::: esercizio Il valore al rendimento di riferimento [base]
Calcola il valore del progetto A con $x=0{,}9$, e dì se il progetto conviene a quella valutazione.
>>> soluzione
$V_A(0{,}9)=-100+54+48{,}6=2{,}6$: positivo, il progetto conviene.
:::

::: esercizio Due rendimenti diversi [base]
Un progetto ha flussi $-100$, 250, $-150$. Trova i suoi rendimenti interni.
>>> soluzione
$150x^2-250x+100=0$, cioè $3x^2-5x+2=0$, con radici $x=1$ e $x=\tfrac23$: rendimenti dello 0% e del 50%.
:::
