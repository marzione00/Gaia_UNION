---
id: m09
titolo: La densità di una miscela
sottotitolo: Due formule ricavate dalla regola dei volumi additivi, la loro inversione per trovare una composizione e la propagazione dell'incertezza
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:stazione
concetti: densità dei miscugli; propagazione dell'incertezza in un rapporto; definizione di densità; sostanze pure e miscugli; miscugli omogenei ed eterogenei
fonti: W. M. Haynes (a cura di), CRC Handbook of Chemistry and Physics, 97ª edizione, CRC Press, 2016, tabella delle densità delle miscele di etanolo e acqua a 20 °C; JCGM 100:2008, Evaluation of measurement data. Guide to the expression of uncertainty in measurement, BIPM, 2008, paragrafo 5.1; Vitruvio, De architectura, libro IX, proemio; Libro della galassia, capitolo «Materia, proprietà e densità», paragrafo «Sostanze pure e miscugli»
c-we: 39.47/(39.47+49.91)
c-ww: 1-we
c-rid: 1/(we/0.7893+ww/0.9982)
c-rre: 0.93518-(we*100-40)/10*(0.93518-0.91384)
c-vre: (39.47+49.91)/rre
c-dex: (rre/rid-1)*100
c-ia: 1/19.32
c-ib: 1/10.49
c-wau: (1/16.7-ib)/(ia-ib)*100
c-sens: 1/16.7^2/(ib-ia)*100
c-uw: sens*0.3
---
## Il problema {#problema}

Nella stazione di misura di {{colonia}} arrivano spesso campioni che sono miscele di due componenti noti: una soluzione di etanolo e acqua per gli strumenti, una lega di due metalli recuperata in un relitto, una sabbia con due minerali. Tomás Echeverría vorrebbe una formula che dia la densità della miscela a partire dalla composizione e, al contrario, la composizione a partire dalla densità misurata. Questo modulo la ricava, ne dichiara l'ipotesi e la mette alla prova con dati reali.

## L'ipotesi dei volumi additivi {#ipotesi}

Si considerino due sostanze, 1 e 2, con densità $\rho_1$ e $\rho_2$. Se ne mescolano le masse $m_1$ e $m_2$. L'ipotesi su cui si basa tutto il ragionamento è che il volume della miscela sia la somma dei volumi dei componenti:

$$V = V_1 + V_2 = \frac{m_1}{\rho_1} + \frac{m_2}{\rho_2} .$$

L'ipotesi è ragionevole per i miscugli eterogenei, come una sabbia di due minerali o un conglomerato, dove i componenti restano fisicamente separati. Per le soluzioni e per molte leghe è un'approssimazione, perché le particelle dei due componenti interagiscono e il volume della miscela può risultare minore o maggiore della somma.

## Prima formula: le frazioni in massa {#massa}

La massa totale è $m = m_1 + m_2$, e le frazioni in massa sono $w_1 = m_1/m$ e $w_2 = m_2/m$, con $w_1 + w_2 = 1$. Dividendo per $m$ l'equazione dei volumi:

$$\frac{V}{m} = \frac{w_1}{\rho_1} + \frac{w_2}{\rho_2} .$$

Il primo membro è l'inverso della densità della miscela. Quindi

$$\frac{1}{\rho} = \frac{w_1}{\rho_1} + \frac{w_2}{\rho_2} .$$

La grandezza $1/\rho$ si chiama volume specifico: è il volume occupato da un chilogrammo di materiale. La formula dice che, sotto l'ipotesi dei volumi additivi, il volume specifico della miscela è la media dei volumi specifici dei componenti, pesata con le frazioni in massa. La densità della miscela è quindi la media armonica pesata delle densità dei componenti, diversa dalla loro media aritmetica.

## Seconda formula: le frazioni in volume {#volume}

Si definiscono le frazioni in volume $\varphi_1 = V_1/V$ e $\varphi_2 = V_2/V$, ancora con somma uno. La massa totale è $m = \rho_1 V_1 + \rho_2 V_2$; dividendo per il volume totale si ottiene

$$\rho = \varphi_1 \rho_1 + \varphi_2 \rho_2 .$$

Con le frazioni in volume la densità è la media aritmetica pesata. Le due formule sono equivalenti, perché derivano dalla stessa ipotesi; cambiano soltanto i pesi. Usare la media aritmetica con le frazioni in massa, un errore frequente, dà un valore sbagliato tanto più quanto più le densità dei componenti sono diverse.

## L'inversione: dalla densità alla composizione {#inversione}

Sostituendo $w_2 = 1 - w_1$ nella prima formula e risolvendo per $w_1$ si ottiene

$$w_1 = \frac{1/\rho - 1/\rho_2}{1/\rho_1 - 1/\rho_2} .$$

È la formula che risolve il problema della corona di Gerone, come lo racconta Vitruvio nel proemio del nono libro del *De architectura*. Una corona che dovrebbe essere d'oro, con densità misurata di 16,7 grammi per centimetro cubo, sia fatta d'oro, con 19,32, e d'argento, con 10,49. Con l'ipotesi dei volumi additivi, che per le leghe d'oro e d'argento è buona, la frazione in massa d'oro risulta

$$w_{\mathrm{Au}} = \frac{1/16{,}7 - 1/10{,}49}{1/19{,}32 - 1/10{,}49} \approx {{wau|0}}\% .$$

## Quanto conta l'incertezza della misura {#incertezza}

La densità della corona è misurata, quindi incerta. Per una funzione di una sola grandezza, l'incertezza si propaga moltiplicando l'incertezza della grandezza per la derivata della funzione. Derivando la formula di inversione rispetto a $\rho$:

$$\frac{\partial w_1}{\partial \rho} = \frac{-1/\rho^2}{1/\rho_1 - 1/\rho_2} .$$

Con i numeri della corona la derivata vale circa {{sens|2}} punti percentuali per ogni grammo per centimetro cubo. Se la densità è nota entro tre decimi, la frazione d'oro è incerta di circa {{uw|1}} punti percentuali. La stessa regola, applicata a un quoziente come $\rho = m/V$, dà la formula usata in laboratorio: per grandezze indipendenti

$$\left(\frac{u_\rho}{\rho}\right)^2 = \left(\frac{u_m}{m}\right)^2 + \left(\frac{u_V}{V}\right)^2 ,$$

perché le derivate logaritmiche di $m$ e di $V$ valgono rispettivamente $+1$ e $-1$, e i loro contributi casuali si sommano in quadratura.

## La prova con una soluzione reale {#prova}

Le formule si possono confrontare con i dati di una miscela ben studiata. Si mescolano 50 millilitri di etanolo, con massa 39,47 grammi a 20 gradi, e 50 millilitri d'acqua, con massa 49,91 grammi. La frazione in massa di etanolo è {{we|4}}. Con l'ipotesi dei volumi additivi la densità prevista è

$$\rho_{\mathrm{id}} = \left(\frac{{{we|4}}}{0{,}7893} + \frac{{{ww|4}}}{0{,}9982}\right)^{-1} \approx {{rid|4}}\un{g/mL} .$$

Le tabelle sperimentali, interpolate fra il 40 e il 50% in massa, danno invece {{rre|4}}, più alta di circa il {{dex|1}}%. Il volume della miscela è di circa {{vre|1}} millilitri, meno dei 100 attesi. La contrazione nasce dai legami a idrogeno fra le molecole di etanolo e d'acqua, che si dispongono in modo più compatto di quanto facciano nei liquidi puri.

Il confronto delimita l'uso delle formule. Per i miscugli eterogenei e per le leghe dei metalli simili, come oro e argento, la regola dei volumi additivi sbaglia di poco, e la composizione ricavata dalla densità è affidabile entro l'incertezza della misura. Per le soluzioni con forti interazioni fra i componenti, come etanolo e acqua o sali e acqua, la composizione va ricavata da tabelle sperimentali; usare la formula ideale per l'etanolo porterebbe a sovrastimare la frazione d'acqua di una quindicina di punti percentuali.

## Domande di controllo {#controllo}

::: esercizio Una sabbia di due minerali [medio]
Una sabbia è fatta di quarzo, con densità 2,65, e di magnetite, con densità 5,18. La densità dei granuli, misurata senza gli spazi fra di essi, vale 3,10. Qual è la frazione in massa di magnetite?
>>> soluzione
Con $w_1$ la frazione di magnetite: $w_1 = (1/3{,}10 - 1/2{,}65)/(1/5{,}18 - 1/2{,}65) = (0{,}3226 - 0{,}3774)/(0{,}1931 - 0{,}3774) \approx 0{,}30$. Per un miscuglio eterogeneo l'ipotesi dei volumi additivi è ottima. Usare la media aritmetica delle densità con le frazioni in massa darebbe circa 0,18, un errore grave.
:::

::: esercizio Il segno della correzione [avanzato]
Per una miscela che si contrae al mescolamento, la formula ideale sovrastima o sottostima la densità? E la frazione del componente più denso ricavata dalla densità misurata?
>>> soluzione
La formula ideale prevede un volume troppo grande e quindi sottostima la densità. Invertendo la formula con la densità vera, più alta, si attribuisce alla miscela più componente denso di quanto ne contenga: la frazione del componente più denso risulta sovrastimata.
:::
