---
id: m09
titolo: La regola della leva per gli isotopi
sottotitolo: Dalla massa media alle abbondanze di due isotopi, la sensibilità del calcolo all'incertezza e la dimostrazione della legge delle proporzioni multiple
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: massa atomica media; abbondanza isotopica; legge delle proporzioni multiple; teoria atomica di Dalton; spettrometria di massa
fonti: JCGM 100:2008, Evaluation of measurement data. Guide to the expression of uncertainty in measurement, BIPM, 2008; T. Prohaska e altri, Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; Libro della galassia, capitolo «Atomi, isotopi e massa media», paragrafi «La massa atomica media» e «Le leggi delle combinazioni»
c-xcl: (35.453-36.965903)/(34.968853-36.965903)
c-ucl: 0.003/(36.965903-34.968853)*100
c-xli: (6.94-7.016003)/(6.015123-7.016003)*100
c-uli: 0.03/(7.016003-6.015123)*100
---
## Il problema {#problema}

Nel laboratorio di {{colonia}} arrivano a volte campioni di cui si conosce la massa atomica media di un elemento, ricavata da un'analisi chimica tradizionale, mentre le abbondanze dei suoi isotopi restano ignote. Ingrid Solheim vuole sapere quando si possono ricavare le abbondanze dalla sola media, con quale precisione, e quando invece serve lo spettrometro. La risposta si ottiene con una dimostrazione breve, che ha anche un interesse storico: lo stesso tipo di ragionamento spiega una delle leggi su cui Dalton fondò la teoria atomica.

## Due isotopi: la formula {#formula}

Un elemento abbia due isotopi, di masse $m_1$ e $m_2$, con $m_1 < m_2$, e abbondanze $x_1$ e $x_2$, cioè frazioni del numero di atomi. Le abbondanze soddisfano due equazioni. La prima esprime che ogni atomo appartiene a uno dei due isotopi:

$$x_1 + x_2 = 1 .$$

La seconda è la definizione della massa media:

$$\bar m = x_1 m_1 + x_2 m_2 .$$

Sostituendo $x_2 = 1 - x_1$ nella seconda si ottiene $\bar m = x_1 m_1 + m_2 - x_1 m_2$, da cui

$$x_1 = \frac{m_2 - \bar m}{m_2 - m_1}, \qquad x_2 = \frac{\bar m - m_1}{m_2 - m_1} .$$

Le due frazioni hanno un'interpretazione geometrica semplice. Sulla retta dei numeri la media $\bar m$ sta fra $m_1$ e $m_2$, e la divide in due tratti. L'abbondanza di ciascun isotopo è proporzionale al tratto che separa la media dall'altro isotopo. È la regola della leva: la media si avvicina all'isotopo più abbondante, come il fulcro di una leva in equilibrio si avvicina al peso maggiore. Per il cloro, con masse 34,96885 e 36,96590 e media 35,453, l'abbondanza del cloro 35 risulta {{xcl|4}}.

## La sensibilità all'incertezza {#incertezza}

La massa media è nota con un'incertezza $u_{\bar m}$. Poiché $x_1$ dipende linearmente da $\bar m$, con derivata

$$\frac{\partial x_1}{\partial \bar m} = -\frac{1}{m_2 - m_1} ,$$

l'incertezza sull'abbondanza è $u_{x} = u_{\bar m}/(m_2 - m_1)$. Il denominatore è la distanza fra le masse dei due isotopi, che per gli elementi leggeri è di una o due unità. Per il cloro, con un'incertezza sulla media di tre millesimi, l'abbondanza è determinata entro circa lo {{ucl|2}}%.

Il risultato cambia per un elemento la cui massa media varia molto in natura. Il litio ha due isotopi, il litio 6 e il litio 7, che differiscono di circa un'unità. I campioni terrestri hanno masse medie fra circa 6,94 e 6,997, a seconda della loro storia, perché il litio 6 viene separato industrialmente per le sue applicazioni nucleari e alcuni reagenti commerciali ne sono impoveriti. Con una media di 6,94 l'abbondanza del litio 6 risulterebbe di circa il {{xli|1}}%; con un'incertezza di tre centesimi sulla media, l'incertezza sull'abbondanza sale a circa il {{uli|0}}%. In casi come questo la massa media è un indicatore troppo grossolano, e le abbondanze vanno misurate direttamente.

## Tre isotopi: un'equazione in meno {#tre}

Per un elemento con tre isotopi le incognite sono tre, $x_1$, $x_2$ e $x_3$, e le equazioni restano due: la somma uguale a uno e la definizione della media. Il sistema è indeterminato: infinite combinazioni di abbondanze danno la stessa massa media. Per il magnesio, con isotopi di massa vicina a 24, 25 e 26 e media 24,305, una miscela con il 79% di magnesio 24, il 10% di magnesio 25 e l'11% di magnesio 26 ha la stessa media, entro un millesimo, di una miscela con l'84,0% di magnesio 24 e il 16,0% di magnesio 26 senza magnesio 25.

La dimostrazione chiarisce perché la scoperta degli isotopi richiese lo spettrometro di massa. Le analisi chimiche danno una sola informazione per elemento, la massa media; per conoscere le abbondanze di più di due isotopi servono misure che separino gli atomi in base alla massa. La massa media basta ai chimici, che pesano miliardi di miliardi di atomi alla volta; le abbondanze servono ai geologi, ai fisici e a chiunque usi gli isotopi come traccianti.

::: figura libro-spettro-mg
{"w":560,"h":285,"items":[{"t":"axes","o":[90,250],"x":[470,"massa (u)"],"y":[225,"abbondanza (%)"],"sx":90,"sy":2.0,"xt":[[0.5,"23"],[1.5,"24"],[2.5,"25"],[3.5,"26"]],"yt":[[20,"20"],[40,"40"],[60,"60"],[80,"80"]]},{"t":"rect","p":[216.7,92.0,14,158.0],"c":"force2","r":1},{"t":"text","p":[211.7,114.0],"s":"²⁴Mg 78,99%","c":"ax","size":12,"a":"end"},{"t":"rect","p":[306.7,230.0,14,20.0],"c":"force2","r":1},{"t":"text","p":[313.7,222.0],"s":"²⁵Mg 10,00%","c":"ax","size":12},{"t":"rect","p":[396.4,228.0,14,22.0],"c":"force2","r":1},{"t":"text","p":[403.4,220.0],"s":"²⁶Mg 11,01%","c":"ax","size":12},{"t":"line","p":[252.4,40,252.4,250],"c":"force","w":1.6,"dash":true},{"t":"text","p":[258.4,52],"s":"media 24,305","c":"force","size":12,"a":"start"}]}
---
Lo spettro di massa del magnesio naturale. Tre isotopi, di masse vicine a $24$, $25$ e $26\un{u}$, con abbondanze del $78{,}99$, del $10{,}00$ e dell'$11{,}01\%$; la massa media, $24{,}305\un{u}$, è vicina a quella dell'isotopo più abbondante.
:::

## La leva al lavoro: la diluizione isotopica {#diluizione}

La regola della leva ha un'applicazione pratica che il laboratorio di {{colonia}} usa per le analisi più accurate, la diluizione isotopica. Si vuole sapere quanto rame contiene un campione. Gli si aggiunge una quantità nota di rame arricchito artificialmente in rame 65, lo spike, si mescola bene e si misura con lo spettrometro l'abbondanza del rame 65 nella miscela. Il campione ha abbondanza $a$, lo spike $b$, la miscela $c$, compresa fra le due. Le moli di rame del campione, $n_x$, e quelle dello spike, $n_s$, stanno nel rapporto dato dalla leva:

$$\frac{n_x}{n_s} = \frac{b - c}{c - a} .$$

Il metodo ha un vantaggio decisivo. Una volta mescolati campione e spike, le perdite successive durante la preparazione, una goccia rimasta in un recipiente o una parte del rame sfuggita alla ionizzazione, lasciano invariato il risultato, perché colpiscono allo stesso modo gli atomi del campione e quelli dello spike e lasciano invariata l'abbondanza della miscela. Per questo la diluizione isotopica è considerata uno dei metodi di riferimento per la misura delle quantità di sostanza.

## La legge delle proporzioni multiple {#multiple}

Lo stesso tipo di ragionamento, con le masse e i rapporti, permette di dimostrare la legge delle proporzioni multiple a partire dall'ipotesi atomica. Si considerino due elementi A e B, con masse atomiche medie $M_A$ e $M_B$, che formano due composti di formula $\mathrm{A}_{a_1}\mathrm{B}_{b_1}$ e $\mathrm{A}_{a_2}\mathrm{B}_{b_2}$, con $a_i$ e $b_i$ numeri interi piccoli. In una molecola del primo composto la massa di B per unità di massa di A è

$$r_1 = \frac{b_1 M_B}{a_1 M_A} ,$$

e nel secondo $r_2 = b_2 M_B/(a_2 M_A)$. Il rapporto fra le due vale

$$\frac{r_1}{r_2} = \frac{b_1\, a_2}{a_1\, b_2} .$$

Le masse atomiche si semplificano, e resta un rapporto fra prodotti di numeri interi piccoli. È esattamente l'enunciato della legge: le masse di B che si combinano con una massa fissa di A stanno in rapporti di numeri interi piccoli. La dimostrazione mostra anche il limite della legge come strumento per trovare le formule. Le masse atomiche si semplificano, e con esse ogni informazione sulle masse assolute degli atomi: la legge dice che i rapporti sono interi e tace su quali formule li producano. Per decidere fra $\mathrm{NO}$ e $\mathrm{N_2O_2}$ servì, mezzo secolo dopo Dalton, l'ipotesi di Avogadro sui volumi dei gas, rilanciata da Stanislao Cannizzaro al congresso di Karlsruhe del 1860.

## Domande di controllo {#controllo}

::: esercizio Il rame [medio]
Il rame ha due isotopi, di massa 62,9296 e 64,9278, e massa media 63,546. Calcola le abbondanze.
>>> soluzione
$x_{65} = (63{,}546 - 62{,}9296)/(64{,}9278 - 62{,}9296) \approx 0{,}3085$ e $x_{63} \approx 0{,}6915$: circa il 69% di rame 63 e il 31% di rame 65. Controllo: la media è più vicina a 63, l'isotopo più abbondante.
:::

::: esercizio Un sistema indeterminato [avanzato]
Spiega perché, per un elemento con tre isotopi, la conoscenza della massa media e di una sola abbondanza basta a determinare le altre due.
>>> soluzione
Con una abbondanza nota restano due incognite e due equazioni, la somma uguale a uno e la definizione della media. Il sistema diventa determinato, purché le masse dei due isotopi incogniti siano diverse, perché il denominatore della regola della leva sia diverso da zero.
:::
