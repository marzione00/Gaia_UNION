---
id: m09
titolo: Tre formule e da dove vengono
sottotitolo: Il prodotto delle costanti di una coppia coniugata, la radice quadrata degli acidi deboli e il pH delle specie anfotere
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: relazione fra Ka e Kb; acidi deboli e costante di acidità; basi deboli e costante di basicità; autoionizzazione e prodotto ionico dell'acqua; acidi poliprotici e acido carbonico; coppie coniugate
fonti: Libro della galassia, capitolo «Acidi, basi e pH», paragrafi sugli acidi deboli, sulle coppie coniugate e sugli acidi poliprotici; D. C. Harris, Quantitative Chemical Analysis, capitoli sugli equilibri acido-base monoprotici e poliprotici; L. N. Plummer, E. Busenberg, Geochimica et Cosmochimica Acta 46 (1982) 1011-1040, per le costanti dell'acido carbonico
c-lk1: -356.3094-0.06091964*T+21834.37/T+126.8339*log10(T)-1684915/T^2
c-lk2: -107.8871-0.03252849*T+5151.79/T+38.92561*log10(T)-563713.9/T^2
c-pka1: -lk1
c-pka2: -lk2
c-phb: (pka1+pka2)/2
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-pkb: pkw-pka2
c-rat: 10^(7.3-pka1)
c-rat8: 10^(8-pka1)
---
## Perché dimostrare {#scopo}

Nell'osservatorio in rovina sul crinale, dove la squadra di Selin ha allestito un piccolo laboratorio da campo, Hana Rautio tiene una lezione per i tecnici della colonia. I calcoli di pH che usano ogni giorno si basano su tre formule: $K_\mathrm{a} K_\mathrm{b} = K_\mathrm{w}$, $[\mathrm{H_3O^+}] = \sqrt{K_\mathrm{a} C}$ e $\mathrm{pH} = \frac{1}{2}(\mathrm{p}K_1 + \mathrm{p}K_2)$. Le tre formule hanno uno statuto molto diverso. La prima è esatta. La seconda è un'approssimazione, valida a condizioni precise. La terza è un'approssimazione di un'approssimazione. Conoscerne la derivazione permette di sapere quando usarle senza timore e quando diffidarne.

## Prima formula: le costanti di una coppia coniugata {#kakb}

Si consideri un acido debole HA e la sua base coniugata $\mathrm{A^-}$. L'acido cede un protone all'acqua, la base ne riceve uno dall'acqua:

$$\mathrm{HA} + \mathrm{H_2O} \rightleftharpoons \mathrm{H_3O^+} + \mathrm{A^-}, \qquad K_\mathrm{a} = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]} ,$$

$$\mathrm{A^-} + \mathrm{H_2O} \rightleftharpoons \mathrm{HA} + \mathrm{OH^-}, \qquad K_\mathrm{b} = \frac{[\mathrm{HA}][\mathrm{OH^-}]}{[\mathrm{A^-}]} .$$

Moltiplicando le due espressioni, le concentrazioni di HA e di $\mathrm{A^-}$ si semplificano:

$$K_\mathrm{a} K_\mathrm{b} = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]} \cdot \frac{[\mathrm{HA}][\mathrm{OH^-}]}{[\mathrm{A^-}]} = [\mathrm{H_3O^+}][\mathrm{OH^-}] = K_\mathrm{w} .$$

Il risultato ha anche una lettura chimica. Sommando le due reazioni si ottiene l'autoionizzazione dell'acqua, e la costante di una reazione somma è il prodotto delle costanti. Nessuna approssimazione è stata fatta: la relazione vale a ogni temperatura, purché tutte e tre le costanti si riferiscano alla stessa temperatura. Ne segue in scala logaritmica $\mathrm{p}K_\mathrm{a} + \mathrm{p}K_\mathrm{b} = \mathrm{p}K_\mathrm{w}$, cioè 14 a 25 gradi e circa {{pkw|2}} a {{Tc|0}} gradi. Lo ione carbonato, base coniugata dell'idrogenocarbonato, ha quindi a {{Tc|0}} gradi un $\mathrm{p}K_\mathrm{b}$ di circa {{pkb|2}}.

::: figura libro-coppie
{"w":660,"h":250,"items":[{"t":"text","p":[90,130],"s":"HA","c":"force4","size":20},{"t":"text","p":[90,158],"s":"acido","c":"muted","size":11},{"t":"text","p":[240,130],"s":"H₂O","c":"force2","size":20},{"t":"text","p":[240,158],"s":"base","c":"muted","size":11},{"t":"text","p":[420,130],"s":"A⁻","c":"force2","size":20},{"t":"text","p":[420,158],"s":"base coniugata","c":"muted","size":11},{"t":"text","p":[570,130],"s":"H₃O⁺","c":"force4","size":20},{"t":"text","p":[570,158],"s":"acido coniugato","c":"muted","size":11},{"t":"text","p":[165,130],"s":"+","c":"ax","size":18},{"t":"text","p":[495,130],"s":"+","c":"ax","size":18},{"t":"text","p":[330,130],"s":"⇌","c":"ax","size":22},{"t":"poly","pts":[[90,100],[90,70],[420,70],[420,100]],"c":"force3","w":1.6},{"t":"text","p":[255,62],"s":"coppia coniugata 1","c":"force3","size":12},{"t":"poly","pts":[[240,176],[240,206],[570,206],[570,176]],"c":"force","w":1.6},{"t":"text","p":[405,226],"s":"coppia coniugata 2","c":"force","size":12},{"t":"arrow","p":[110,112,220,112],"c":"accent","w":1.6,"head":7},{"t":"text","p":[165,96],"s":"H⁺","c":"accent","size":12}]}
---
Le due coppie coniugate nella reazione di un acido $\mathrm{HA}$ con l'acqua. L'acido cede il protone all'acqua, che si comporta da base; i prodotti sono la base coniugata dell'acido e l'acido coniugato dell'acqua.
:::

## Seconda formula: la radice quadrata {#radice}

Una soluzione contiene un acido debole HA con concentrazione analitica $C$, cioè la quantità di acido sciolta per litro. Le incognite sono quattro: $[\mathrm{HA}]$, $[\mathrm{A^-}]$, $[\mathrm{H_3O^+}]$ e $[\mathrm{OH^-}]$. Servono quattro equazioni.

1. La costante di acidità, scritta sopra.
2. Il prodotto ionico, $K_\mathrm{w} = [\mathrm{H_3O^+}][\mathrm{OH^-}]$.
3. Il bilancio di massa: tutto l'acido sciolto è o indissociato o dissociato, $C = [\mathrm{HA}] + [\mathrm{A^-}]$.
4. Il bilancio delle cariche: $[\mathrm{H_3O^+}] = [\mathrm{A^-}] + [\mathrm{OH^-}]$.

Il sistema è esatto e porta a un'equazione di terzo grado in $x = [\mathrm{H_3O^+}]$. La si semplifica con due ipotesi, ciascuna delle quali si controlla alla fine.

**Prima ipotesi: gli ioni ossonio dell'acqua sono trascurabili.** Se l'acido è abbastanza concentrato, $[\mathrm{OH^-}]$ è molto più piccolo di $[\mathrm{A^-}]$ e il bilancio delle cariche diventa $x = [\mathrm{A^-}]$. Il bilancio di massa dà $[\mathrm{HA}] = C - x$, e la costante diventa

$$K_\mathrm{a} = \frac{x^2}{C - x} \qquad \Rightarrow \qquad x^2 + K_\mathrm{a} x - K_\mathrm{a} C = 0 ,$$

un'equazione di secondo grado con una sola soluzione positiva. L'ipotesi è buona quando $K_\mathrm{a} C$ è molto più grande di $K_\mathrm{w}$: per un acido debole a {{Tc|0}} gradi, dove $K_\mathrm{w}$ è circa trenta volte più grande che a 25, la condizione è un po' più restrittiva.

**Seconda ipotesi: l'acido si dissocia poco.** Se $x$ è molto più piccolo di $C$, il denominatore $C - x$ si può sostituire con $C$, e si ottiene

$$x^2 = K_\mathrm{a} C \qquad \Rightarrow \qquad [\mathrm{H_3O^+}] = \sqrt{K_\mathrm{a} C} .$$

Il grado di dissociazione, $\alpha = x/C$, vale allora $\sqrt{K_\mathrm{a}/C}$. La regola pratica dei chimici accetta l'approssimazione se $\alpha$ è minore del 5%, cioè se $K_\mathrm{a}/C$ è minore di circa 0,0025. Quando la regola non è soddisfatta, come per l'anidride solforosa del dialogo sul lago di lava, si torna all'equazione di secondo grado.

La derivazione spiega anche un fatto osservato nell'errore della miniera: diluendo un acido debole, $C$ diminuisce, $\alpha$ aumenta e il pH sale di mezza unità per ogni fattore dieci, finché la seconda ipotesi regge. Quando la diluizione è spinta fino a $\alpha$ vicino a 1, l'acido debole si comporta come un acido forte.

## Terza formula: il pH di una specie anfotera {#anfotera}

Lo ione idrogenocarbonato, presente nelle sorgenti di travertino e nel bicarbonato di sodio, può cedere un protone e accettarne uno. Una soluzione di idrogenocarbonato di sodio con concentrazione $C$ contiene quindi anidride carbonica, idrogenocarbonato, carbonato, ione ossonio e ione idrossido. Per trovare il pH conviene usare un bilancio dei protoni: ogni protone guadagnato da qualcuno è stato perso da qualcun altro. Rispetto alle specie di partenza, $\mathrm{HCO_3^-}$ e $\mathrm{H_2O}$, hanno guadagnato un protone $\mathrm{CO_2(aq)}$ e $\mathrm{H_3O^+}$, lo hanno perso $\mathrm{CO_3^{2-}}$ e $\mathrm{OH^-}$:

$$[\mathrm{CO_2(aq)}] + [\mathrm{H_3O^+}] = [\mathrm{CO_3^{2-}}] + [\mathrm{OH^-}] .$$

Si esprimono le specie con le costanti, chiamando $h = [\mathrm{H_3O^+}]$ e supponendo che quasi tutto il carbonio resti idrogenocarbonato, $[\mathrm{HCO_3^-}] \approx C$:

$$\frac{hC}{K_1} + h = \frac{K_2 C}{h} + \frac{K_\mathrm{w}}{h} .$$

Moltiplicando per $h$ e raccogliendo:

$$h^2\left(\frac{C}{K_1} + 1\right) = K_2 C + K_\mathrm{w} \qquad \Rightarrow \qquad h = \sqrt{\frac{K_1 (K_2 C + K_\mathrm{w})}{C + K_1}} .$$

Se la concentrazione è molto più grande di $K_1$ e $K_2 C$ è molto più grande di $K_\mathrm{w}$, le somme si riducono ai termini maggiori e resta

$$h = \sqrt{K_1 K_2} \qquad \Rightarrow \qquad \mathrm{pH} = \tfrac{1}{2}\left(\mathrm{p}K_1 + \mathrm{p}K_2\right) .$$

Il risultato è notevole perché è indipendente dalla concentrazione: una soluzione di bicarbonato diluita e una concentrata hanno lo stesso pH, purché nessuna delle due approssimazioni finali cada. A 25 gradi il valore è circa 8,3; a {{Tc|0}} gradi, con le costanti del pianeta, circa {{phb|2}}. Per soluzioni molto diluite il termine $K_\mathrm{w}$ e il termine $K_1$ a denominatore tornano importanti, e il pH si avvicina a quello neutro.

## Un controllo sulle sorgenti del pianeta {#controllo-sorgenti}

Hana chiude la lezione con un'applicazione. Un tecnico ha misurato il pH della Bocca del travertino e ha trovato un valore vicino a 7,3, molto più basso del pH di una soluzione di bicarbonato, che a {{Tc|0}} gradi dovrebbe essere circa {{phb|2}}. L'acqua della sorgente contiene in effetti molto idrogenocarbonato. Dove sta la differenza?

La terza formula presuppone che l'unica fonte di anidride carbonica sia lo ione idrogenocarbonato stesso, che si trasforma in parte in acido e in parte in carbonato. L'acqua della sorgente, invece, arriva dal sottosuolo carica di anidride carbonica in eccesso, sciolta a pressione elevata. Il bilancio dei protoni scritto sopra non vale più, perché la soluzione contiene anidride carbonica che nessuno ione idrogenocarbonato ha prodotto. In questo caso conviene usare direttamente il rapporto fra acido e base coniugata:

$$\mathrm{pH} = \mathrm{p}K_1 + \log\frac{[\mathrm{HCO_3^-}]}{[\mathrm{CO_2(aq)}]} ,$$

che si ricava prendendo il logaritmo dell'espressione di $K_1$ e che il capitolo [Soluzioni tampone](unit:chemistry-22#henderson) del libro presenta come equazione di Henderson e Hasselbalch. Con un pH di 7,3 e $\mathrm{p}K_1$ di circa {{pka1|2}}, il rapporto vale circa {{rat|0}}: per ogni molecola di anidride carbonica disciolta ci sono circa {{rat|0}} ioni idrogenocarbonato. Man mano che il gas sfugge lungo le terrazze il rapporto cresce e il pH sale verso il valore del bicarbonato puro, che l'acqua raggiunge soltanto dopo aver perso quasi tutto il gas in eccesso. Formule e misura sono quindi coerenti, perché descrivono due situazioni diverse, e la scelta di quella giusta richiede di sapere da dove viene l'acqua.

## Che cosa si è imparato {#conclusione}

Le tre formule nascono dagli stessi ingredienti: costanti di equilibrio, prodotto ionico, bilanci di massa, di carica o di protoni. Ogni volta che si semplifica, si fa un'ipotesi su quali termini sono piccoli, e ogni ipotesi si verifica alla fine confrontando i valori trovati. Questa abitudine distingue un calcolo di pH ragionato da una formula applicata a memoria.

## Domande di controllo {#controllo}

::: esercizio La costante della base [base]
L'acido acetico ha $K_\mathrm{a} = 1{,}8 \times 10^{-5}$ a 25 °C. Calcola $K_\mathrm{b}$ dello ione acetato alla stessa temperatura.
>>> soluzione
$K_\mathrm{b} = K_\mathrm{w}/K_\mathrm{a} = 1{,}0 \times 10^{-14}/1{,}8 \times 10^{-5} \approx 5{,}6 \times 10^{-10}$.
:::

::: esercizio Il criterio del 5% [medio]
Per quali concentrazioni dell'acido acetico l'approssimazione $[\mathrm{H_3O^+}] = \sqrt{K_\mathrm{a} C}$ è accettabile secondo la regola del 5%?
>>> soluzione
Si richiede $\sqrt{K_\mathrm{a}/C} < 0{,}05$, cioè $C > K_\mathrm{a}/0{,}0025 = 1{,}8 \times 10^{-5}/0{,}0025 \approx 7 \times 10^{-3}$ mol/L. Per soluzioni più diluite conviene l'equazione di secondo grado.
:::

::: esercizio Il bicarbonato diluito [avanzato]
Usando la formula completa per lo ione idrogenocarbonato, spiega perché una soluzione $1{,}0 \times 10^{-6}$ mol/L di bicarbonato di sodio ha un pH vicino a quello neutro e lontano da 8,3.
>>> soluzione
Con $C = 10^{-6}$ mol/L il termine $C$ a denominatore supera $K_1 \approx 4{,}5 \times 10^{-7}$ soltanto di un fattore 2, e soprattutto $K_2 C \approx 5 \times 10^{-17}$ è molto minore di $K_\mathrm{w}$. La formula diventa circa $h = \sqrt{K_1 K_\mathrm{w}/(C + K_1)}$, che a 25 °C dà $h \approx 5{,}5 \times 10^{-8}$ mol/L e pH circa 7,3: la soluzione è così diluita che il suo pH è dominato dall'acqua.
:::

::: esercizio Il rapporto alla sorgente [medio]
Più a valle sulle terrazze l'acqua ha pH 8,0 a {{Tc|0}} °C. Calcola il rapporto fra idrogenocarbonato e anidride carbonica disciolta e confrontalo con quello della bocca della sorgente.
>>> soluzione
$[\mathrm{HCO_3^-}]/[\mathrm{CO_2(aq)}] = 10^{8{,}0 - {{pka1|2}}} \approx {{rat8|0}}$. Alla bocca, con pH 7,3, il rapporto era circa {{rat|0}}: il degassamento lo ha moltiplicato per $10^{0{,}7} \approx 5$.
:::
