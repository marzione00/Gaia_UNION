---
id: m02
titolo: Dalla costante alla solubilità e ritorno
sottotitolo: Come si calcola la solubilità molare di un sale dal suo prodotto di solubilità, per sali con uno, due o tre ioni dello stesso tipo, come si fa il cammino inverso, perché i prodotti di solubilità di sali diversi non si confrontano direttamente e come la temperatura li cambia, nel laboratorio della stazione di {{pianeta}}
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: prodotto di solubilità; solubilità molare; confronto delle solubilità; prodotto di solubilità e temperatura; ordini di grandezza
fonti: D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 85ª edizione, CRC Press, 2004, sezione 8; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 18-1 e 18-2; Libro della galassia, capitolo «Solubilità ed equilibrio eterogeneo», sezioni «Dal prodotto di solubilità alla solubilità», «Dalla solubilità al prodotto di solubilità», «Confrontare le solubilità» e «Prodotto di solubilità e temperatura»
---
## La tabella della stazione {#tabella}

La stazione meteorologica di {{pianeta}}, a qualche ora di viaggio da {{colonia}}, ha un piccolo laboratorio dove i tecnici analizzano la polvere e le croste di sale raccolte nella pianura. Sul muro è appesa una tabella di prodotti di solubilità a 25 gradi, con valori che vanno da $10^{-5}$ a $10^{-39}$. Iker Olabarria vi porta la classe e propone un esercizio: ordinare i sali della tabella dal più solubile al meno solubile. I primi tentativi, fatti leggendo soltanto i numeri della tabella, sbagliano l'ordine. Il modulo spiega perché, e come si fa correttamente.

## Sali con due ioni {#ab}

Per un sale formato da un catione e un anione in rapporto uno a uno, come il cloruro d'argento, il solfato di bario o il carbonato di calcio, la dissoluzione di $s$ moli per litro libera $s$ moli di ciascuno ione. Il prodotto di solubilità vale $K_{\mathrm{sp}} = s \cdot s = s^2$, e la solubilità è la sua radice quadrata:

$$s = \sqrt{K_{\mathrm{sp}}} .$$

Per il solfato di bario, con $K_{\mathrm{sp}} = 1{,}08\cdot10^{-10}$, si ottiene $s \approx 1{,}04\cdot10^{-5}$ moli per litro, circa 2,4 milligrammi per litro. Per il carbonato di calcio, con $3{,}4\cdot10^{-9}$, circa $5{,}8\cdot10^{-5}$ moli per litro, circa sei milligrammi.

## Sali con tre ioni {#ab2}

Per un sale come il fluoruro di calcio, $\mathrm{CaF_2}$, la dissoluzione di $s$ moli per litro libera $s$ moli di calcio e $2s$ di fluoruro. Il prodotto di solubilità vale

$$K_{\mathrm{sp}} = s\,(2s)^2 = 4s^3 , \qquad s = \sqrt[3]{\frac{K_{\mathrm{sp}}}{4}} .$$

Con $K_{\mathrm{sp}} = 3{,}45\cdot10^{-11}$ si ottiene $s \approx 2{,}05\cdot10^{-4}$ moli per litro, circa 16 milligrammi di fluoruro di calcio per litro. La stessa formula vale per sali come il cromato d'argento, $\mathrm{Ag_2CrO_4}$, in cui i due ioni uguali sono i cationi: $K_{\mathrm{sp}} = (2s)^2 s = 4s^3$. Un errore frequente è dimenticare il due dentro la parentesi, e scrivere $s \cdot s^2$: il risultato sbaglia di un fattore $\sqrt[3]{4} \approx 1{,}6$.

::: figura libro-ksp-s
{"w":680,"h":250,"items":[{"t":"text","p":[255,22],"s":"Kₛₚ","c":"ax","size":12},{"t":"text","p":[505,22],"s":"solubilità (mol/L)","c":"ax","size":12},{"t":"text","p":[100,54],"s":"AgCl","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,54],"s":"AB","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,41,178.6,22],"c":"force2","r":1},{"t":"text","p":[334.6,57],"s":"1,77×10⁻¹⁰","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,41,78.7,22],"c":"force","r":1},{"t":"text","p":[484.7,57],"s":"1,33×10⁻⁵","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,92],"s":"BaSO₄","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,92],"s":"AB","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,79,166.8,22],"c":"force2","r":1},{"t":"text","p":[322.8,95],"s":"1,08×10⁻¹⁰","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,79,71.2,22],"c":"force","r":1},{"t":"text","p":[477.2,95],"s":"1,04×10⁻⁵","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,130],"s":"Ag₂CrO₄","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,130],"s":"A₂B","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,117,57.7,22],"c":"force2","r":1},{"t":"text","p":[213.7,133],"s":"1,12×10⁻¹²","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,117,127.1,22],"c":"force","r":1},{"t":"text","p":[533.1,133],"s":"6,54×10⁻⁵","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,168],"s":"CaF₂","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,168],"s":"AB₂","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,155,139.6,22],"c":"force2","r":1},{"t":"text","p":[295.6,171],"s":"3,45×10⁻¹¹","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,155,161.8,22],"c":"force","r":1},{"t":"text","p":[567.8,171],"s":"2,05×10⁻⁴","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,206],"s":"Mg(OH)₂","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,206],"s":"AB₂","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,193,96.2,22],"c":"force2","r":1},{"t":"text","p":[252.2,209],"s":"5,61×10⁻¹²","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,193,143.4,22],"c":"force","r":1},{"t":"text","p":[549.4,209],"s":"1,12×10⁻⁴","c":"ax","size":10,"a":"start"},{"t":"text","p":[340,236],"s":"barre in scala logaritmica: Ag₂CrO₄ ha la Kₛₚ più piccola ed è il più solubile dei sali d'argento","c":"muted","size":10}]}
---
Prodotti di solubilità, a sinistra, e solubilità molari, a destra, di alcuni sali poco solubili. L'ordine dei prodotti di solubilità coincide con quello delle solubilità soltanto per sali dello stesso tipo stechiometrico.
:::

## Sali con quattro o cinque ioni {#altri}

Per l'idrossido di ferro con tre cariche, $\mathrm{Fe(OH)_3}$, si ha $K_{\mathrm{sp}} = s\,(3s)^3 = 27s^4$; per il fosfato di calcio, $\mathrm{Ca_3(PO_4)_2}$, $K_{\mathrm{sp}} = (3s)^3(2s)^2 = 108s^5$. La regola generale, per un sale $\mathrm{A}_x\mathrm{B}_y$, è

$$K_{\mathrm{sp}} = x^x\,y^y\,s^{x+y} .$$

Per l'idrossido di ferro, con $2{,}8\cdot10^{-39}$, la formula dà $s \approx 1{,}0\cdot10^{-10}$ moli per litro. Ma il risultato ha un problema, che il modulo sui limiti discute: la concentrazione di ione idrossido che ne deriverebbe, $3\cdot10^{-10}$, è molto minore di quella già presente nell'acqua, $10^{-7}$. In quel caso è l'acqua a fissare l'idrossido, e la formula semplice va abbandonata.

## Il cammino inverso {#inverso}

Misurando la solubilità si ricava il prodotto di solubilità. Lo ioduro di piombo, un sale giallo brillante, si scioglie a 25 gradi a circa $1{,}35\cdot10^{-3}$ moli per litro. Poiché libera due ioduri per ogni piombo,

$$K_{\mathrm{sp}} = 4s^3 = 4 \times (1{,}35\cdot10^{-3})^3 \approx 9{,}8\cdot10^{-9} .$$

Per i sali molto poco solubili il residuo dopo l'evaporazione sarebbe troppo piccolo da pesare, e la solubilità si misura con metodi più sensibili: la conducibilità della soluzione satura, la luce assorbita o emessa da uno degli ioni, oppure il potenziale di un elettrodo sensibile a uno di essi.

## Un secondo esempio {#esempio}

Il quaderno del laboratorio di analisi riporta una misura fatta da Sunniva Bakke su una soluzione satura di cromato d'argento, il sale rosso mattone usato come indicatore nelle titolazioni del cloruro. Evaporando con cura un litro di soluzione satura, Sunniva ha trovato un residuo di 21,7 milligrammi. Divisi per la massa molare, 331,7 grammi per mole, danno $6{,}54\cdot10^{-5}$ moli per litro. La soluzione contiene il doppio di ioni argento e altrettanti ioni cromato, e il prodotto di solubilità vale $4s^3 \approx 1{,}12\cdot10^{-12}$, in accordo con la tabella. La misura per pesata funziona qui perché il residuo, qualche decina di milligrammi, si pesa bene con una bilancia analitica; per il solfato di bario, con due milligrammi per litro, servirebbe evaporare molti litri.

## Il confronto che inganna {#confronto}

Torniamo all'esercizio di Iker. Il cloruro d'argento ha $K_{\mathrm{sp}} = 1{,}77\cdot10^{-10}$; il cromato d'argento $1{,}12\cdot10^{-12}$, più di cento volte minore. Leggendo soltanto i numeri, il cromato sembra meno solubile. Ma le solubilità molari dicono il contrario: $1{,}33\cdot10^{-5}$ moli per litro per il cloruro, $6{,}5\cdot10^{-5}$ per il cromato, cinque volte di più. Il prodotto di solubilità del cromato è più piccolo perché contiene un fattore in più, una concentrazione al quadrato, e un numero piccolo al quadrato diventa ancora più piccolo. I prodotti di solubilità si possono confrontare direttamente soltanto fra sali dello stesso tipo, con lo stesso numero di ioni di ciascun genere; altrimenti bisogna calcolare le solubilità.

| Sale | $K_{\mathrm{sp}}$ a 25 °C | Solubilità molare | mg/L |
|---|---|---|---|
| solfato di calcio | $4{,}9\cdot10^{-5}$ | $7{,}0\cdot10^{-3}$ | circa 960 |
| ioduro di piombo | $9{,}8\cdot10^{-9}$ | $1{,}35\cdot10^{-3}$ | circa 620 |
| fluoruro di calcio | $3{,}45\cdot10^{-11}$ | $2{,}05\cdot10^{-4}$ | circa 16 |
| idrossido di magnesio | $5{,}6\cdot10^{-12}$ | $1{,}1\cdot10^{-4}$ | circa 6,5 |
| cromato d'argento | $1{,}12\cdot10^{-12}$ | $6{,}5\cdot10^{-5}$ | circa 22 |
| carbonato di calcio | $3{,}4\cdot10^{-9}$ | $5{,}8\cdot10^{-5}$ | circa 6 |
| cloruro d'argento | $1{,}77\cdot10^{-10}$ | $1{,}33\cdot10^{-5}$ | circa 1,9 |
| solfato di bario | $1{,}08\cdot10^{-10}$ | $1{,}04\cdot10^{-5}$ | circa 2,4 |

## Moli o milligrammi {#unita}

La tabella mostra anche un secondo inganno: l'ordine in moli per litro e quello in milligrammi per litro possono differire, perché le masse molari sono diverse. Il cromato d'argento, con una massa molare di 332 grammi per mole, si scioglie in milligrammi più del fluoruro di calcio, pur sciogliendosi meno in moli. Quale delle due misure conti dipende dalla domanda: per la chimica delle reazioni contano le moli, per la potabilità di un'acqua o per il peso di un residuo contano i milligrammi.

## Quanta acqua per un grammo {#litri}

Iker propone un modo concreto per sentire le differenze: quanta acqua serve per sciogliere un grammo di ciascun sale? Basta dividere un grammo per la solubilità in grammi per litro. Per il solfato di calcio basta circa un litro; per il fluoruro di calcio una sessantina; per il cloruro d'argento più di cinquecento; per il solfato di bario circa quattrocento. Per l'idrossido di ferro con tre cariche, se si usasse la formula semplice, servirebbero decine di milioni di litri, un lago intero. Il conto spiega una regola del laboratorio di analisi: un precipitato di cloruro d'argento si può lavare con qualche decina di millilitri d'acqua perdendo una frazione trascurabile del sale, mentre un precipitato di solfato di calcio, lavato con la stessa acqua, si scioglierebbe in buona parte. Per i sali moderatamente solubili il lavaggio si fa con una soluzione che contiene già uno dei due ioni.

## Il fluoruro della pianura {#fluoruro}

La polvere della pianura attorno alla stazione contiene piccoli cristalli di fluorite, il fluoruro di calcio. Uno studente chiede se l'acqua che vi scorre sopra, quando d'estate la neve fonde, possa diventare pericolosa. Il conto è immediato: un'acqua satura di fluoruro di calcio contiene $2{,}05\cdot10^{-4}$ moli per litro di calcio e il doppio di fluoruro, $4{,}1\cdot10^{-4}$ moli per litro, cioè circa 7,8 milligrammi di fluoruro per litro. Le linee guida per l'acqua potabile indicano un massimo di 1,5 milligrammi per litro, oltre il quale i denti si macchiano e, a lungo andare, le ossa si indeboliscono. Un'acqua in equilibrio con la fluorite supera quel valore di cinque volte. È il motivo per cui le sorgenti che scorrono su rocce ricche di fluorite, sulla Terra, vanno controllate con attenzione, e per cui l'impianto di Halvor misura il fluoruro in ogni campione.

## Il gesso, un sale a metà {#gesso}

Il solfato di calcio sta al confine fra i sali poco solubili e quelli solubili. Il suo prodotto di solubilità, circa $4{,}9\cdot10^{-5}$, dà una solubilità calcolata di circa sette millimoli per litro, poco meno di un grammo per litro. Ma il gesso si scioglie davvero a circa due grammi per litro: il doppio. La differenza nasce dal fatto che una parte del calcio e del solfato disciolti resta unita in coppie neutre, escluse dal prodotto di solubilità e incluse invece nella quantità di sale sciolto. Per i sali molto poco solubili l'effetto è trascurabile; per quelli moderatamente solubili, con ioni a carica doppia, è grande, e il prodotto di solubilità va usato con prudenza.

## Un controllo con le unità {#controllo}

Iker chiude la lezione con un controllo che gli studenti devono fare su ogni risultato. Il prodotto di solubilità ha dimensioni che dipendono dalla formula: per un sale uno a uno sono moli al quadrato per litro al quadrato, per uno a due moli al cubo per litro al cubo. Per questo le tabelle lo scrivono di solito senza unità, sottintendendo le concentrazioni in moli per litro. La solubilità che se ne ricava è invece sempre in moli per litro, e si trasforma in grammi moltiplicando per la massa molare. Un risultato espresso in moli al quadrato, o una solubilità più grande di qualche mole per litro per un sale definito poco solubile, segnalano subito un errore nel calcolo.

## La temperatura {#temperatura}

Il prodotto di solubilità è una costante soltanto a temperatura fissata. Per la maggior parte dei sali cresce con la temperatura, perché la dissoluzione assorbe calore; il cloruro d'argento, per esempio, si scioglie più di venti volte di più a cento gradi che a dieci. Alcuni sali fanno eccezione: il carbonato di calcio e l'idrossido di calcio si sciolgono meno a caldo, e per questo il calcare si deposita nei bollitori. Le tabelle danno quasi sempre i valori a 25 gradi; per l'acqua delle gallerie di {{colonia}}, che scorre a una decina di gradi, Halvor Strand usa valori corretti con misure fatte alla temperatura giusta.

## Che cosa ricordare {#ricordare}

Per un sale $\mathrm{A}_x\mathrm{B}_y$ in acqua pura, il prodotto di solubilità vale $x^x y^y s^{x+y}$: per i sali uno a uno $s^2$, per quelli uno a due o due a uno $4s^3$. Le solubilità si confrontano calcolandole; i prodotti di solubilità soltanto fra sali dello stesso tipo. Le tabelle valgono a una temperatura precisa, e la solubilità in moli e quella in milligrammi possono dare ordini diversi. Per i sali moderatamente solubili con ioni a carica doppia, come il gesso, le coppie ioniche rendono la solubilità reale maggiore di quella calcolata, e il prodotto di solubilità diventa una stima.

## Domande {#esercizi}

::: esercizio L'idrossido di magnesio [medio]
Calcola la solubilità molare dell'idrossido di magnesio, con $K_{\mathrm{sp}} = 5{,}61\cdot10^{-12}$, e la concentrazione di ione idrossido nella soluzione satura.
>>> soluzione
$s = \sqrt[3]{5{,}61\cdot10^{-12}/4} \approx 1{,}12\cdot10^{-4}$ moli per litro; $[\mathrm{OH^-}] = 2s \approx 2{,}2\cdot10^{-4}$ moli per litro.
:::

::: esercizio Dal residuo alla costante [medio]
Un litro di soluzione satura di fluoruro di stronzio, $\mathrm{SrF_2}$, massa molare 125,6 grammi per mole, contiene 0,122 grammi di sale. Calcola il prodotto di solubilità.
>>> soluzione
$s = 0{,}122/125{,}6 \approx 9{,}7\cdot10^{-4}$ moli per litro; $K_{\mathrm{sp}} = 4s^3 \approx 3{,}7\cdot10^{-9}$.
:::
