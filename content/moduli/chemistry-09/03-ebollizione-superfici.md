---
id: m03
titolo: Ebollizione, superfici e solubilità
sottotitolo: Come le forze fra molecole decidono l'entalpia di vaporizzazione, la temperatura di ebollizione sotto l'aria densa di {{pianeta}}, la tensione superficiale, la capillarità, la viscosità e la solubilità, fino alle micelle e alle membrane
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:osservatorio
concetti: entalpia di vaporizzazione e regola di Trouton; tensione superficiale e capillarità; viscosità; solubilità e regola del simile; micelle e membrane; attrazioni fra dipoli permanenti; energia termica e confronto con RT
fonti: F. Trouton, On molecular latent heat, Philosophical Magazine 18 (1884) 54-57; J. N. Israelachvili, Intermolecular and Surface Forces, 3ª edizione, Academic Press, 2011, capitoli 2, 17 e 20; D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 85ª edizione, CRC Press, 2004, tensioni superficiali, viscosità e solubilità; W. Wagner, A. Pruss, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; Libro della galassia, capitolo «Forze intermolecolari», sezioni da «Confrontare le forze» a «Solubilità»
c-teb: 1/(1/373.15 - ln(pBar/1.01325)*8.314/40700) - 273.15
c-hcap: 2*0.072/(1000*g*0.0005)*100
---
## Il laboratorio dell'osservatorio {#laboratorio}

Nell'osservatorio di {{colonia}}, oltre ai telescopi, c'è un laboratorio di analisi chimica in cui Mireia Puigdomènech riceve campioni da tutta la colonia: liquidi dei bioreattori, solventi, oli, acque della laguna. Per riconoscerli e per prevederne il comportamento le servono poche grandezze, tutte legate alle forze fra molecole: la temperatura di ebollizione, l'entalpia di vaporizzazione, la tensione superficiale, la viscosità, la solubilità. Questo capitolo le esamina una per una, e mostra come una sola idea, l'intensità delle attrazioni fra molecole vicine, le tenga insieme.

## Prevedere chi bolle più in alto {#ordine}

Le forze di dispersione agiscono fra tutte le molecole; le altre si aggiungono quando le molecole hanno dipoli o gruppi capaci di legami a idrogeno. Per confrontare due sostanze, Mireia segue un ordine. Prima controlla se possono formare legami a idrogeno: a parità di altre condizioni, queste bollono più in alto. Poi confronta le dimensioni: più elettroni significano forze di dispersione più intense. Poi la forma: fra molecole con lo stesso numero di elettroni, quelle allungate si attraggono di più. Infine i momenti dipolari.

L'ordine è indicativo, e le forze di dispersione, spesso sottovalutate, sono quasi sempre il contributo maggiore. L'acido iodidrico è molto meno polare dell'acido cloridrico, 0,45 contro 1,11 debye, eppure bolle a $-35$ gradi contro $-85$: lo iodio ha 53 elettroni contro i 17 del cloro. Dove le dimensioni sono simili, invece, la polarità si fa sentire: il bromo, apolare, e il monocloruro di iodio, polare con 1,2 debye, hanno masse quasi uguali, ma il primo bolle a 59 gradi, il secondo a circa 97.

## Un campione dei bioreattori {#campione}

Un giorno Nilufar Rashidova porta a Mireia un liquido raccolto dalla condensa di un bioreattore, che odora di frutta e di alcol. Prima di analizzarlo, Mireia prova a prevedere in che ordine i suoi componenti probabili si separerebbero scaldandolo. L'acetone, con un momento dipolare alto ma senza idrogeni legati all'ossigeno, dovrebbe bollire per primo: bolle a 56 gradi. Seguono il metanolo e l'etanolo, piccoli ma capaci di legami a idrogeno, a 65 e a 78 gradi; poi l'acqua, con la rete di legami più estesa, a 100; infine il butanolo, che ha un solo gruppo ossidrile ma una catena più lunga e quindi forze di dispersione più intense, a 118. La previsione si rivela corretta, e il gascromatografo dell'osservatorio, che separa le sostanze proprio in base alle loro attrazioni, conferma la composizione. L'esercizio mostra che il metodo funziona anche quando più forze si sommano: il legame a idrogeno porta in alto l'acqua e gli alcoli, la catena lunga porta il butanolo oltre l'acqua.

## Due dipoli a confronto {#dipoli}

Quanto vale l'attrazione fra due molecole polari? Due dipoli di momento $\mu$, allineati uno dietro l'altro a distanza $r$, hanno energia

$$E = -\frac{2\mu^2}{4\pi\varepsilon_0\, r^3} .$$

Per due molecole di acido cloridrico, con $\mu = 1{,}11$ debye, cioè $3{,}70\cdot10^{-30}$ coulomb per metro, a 400 picometri, l'energia vale circa $-3{,}8\cdot10^{-21}$ joule per coppia, $-2{,}3$ kilojoule per mole: quasi esattamente $RT$ a 25 gradi. Le molecole sono orientate soltanto in parte, e l'attrazione media è sensibilmente minore di quella fra dipoli perfettamente allineati.

## L'entalpia di vaporizzazione {#trouton}

La temperatura di ebollizione è un indicatore comodo, ma la grandezza che misura più direttamente le forze fra molecole è l'entalpia di vaporizzazione, l'energia necessaria per portare una mole di liquido allo stato di vapore. Nel 1884 Frederick Trouton notò che per molti liquidi il rapporto fra l'entalpia di vaporizzazione e la temperatura di ebollizione in kelvin è quasi costante, fra 85 e 88 joule per mole e per kelvin: 84 per l'esano, 85 per il tetracloruro di carbonio, 87 per il benzene. L'acqua e l'etanolo si discostano, con circa 109: nei liquidi con legami a idrogeno le molecole sono più ordinate che in un liquido qualunque, e il passaggio al vapore comporta un aumento di disordine maggiore. Il metano, con circa 73, si discosta nel verso opposto, come altre sostanze che bollono a temperature molto basse.

::: figura libro-trouton
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[210,""],"sx":1.25,"sy":4.6,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[10,"10"],[20,"20"],[30,"30"],[40,"40"]]},{"t":"text","p":[40,30],"s":"entalpia di vaporizzazione (kJ/mol)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"temperatura di ebollizione (K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1.25,"sy":4.6,"pts":[[0,0],[420,36.96]],"c":"force3","w":1.6,"dash":true},{"t":"text","p":[324.0,159.0],"s":"pendenza 88 J/(mol K)","c":"force3","size":11,"a":"end"},{"t":"circle","p":[219.6,212.3,4.5],"c":"force2"},{"t":"circle","p":[507.4,117.3,4.5],"c":"force2"},{"t":"circle","p":[521.5,108.7,4.5],"c":"force2"},{"t":"circle","p":[517.4,112.8,4.5],"c":"force2"},{"t":"text","p":[229.6,224.3],"s":"metano","c":"force2","size":12,"a":"start"},{"t":"text","p":[495.4,107.3],"s":"esano, CCl₄, benzene","c":"force2","size":12,"a":"end"},{"t":"circle","p":[519.2,72.6,5],"c":"force4"},{"t":"text","p":[509.2,66.6],"s":"etanolo","c":"force4","size":12,"a":"end"},{"t":"circle","p":[546.4,63.0,5],"c":"force4"},{"t":"text","p":[556.4,57.0],"s":"acqua","c":"force4","size":12,"a":"start"}]}
---
Entalpia di vaporizzazione alla temperatura di ebollizione in funzione della temperatura di ebollizione. La retta tratteggiata corrisponde alla regola di Trouton; l'acqua e l'etanolo, i cui liquidi sono ordinati dai legami a idrogeno, si trovano sopra la retta.
:::

## L'ebollizione sotto l'aria densa {#pressione}

Un liquido bolle quando la pressione del suo vapore uguaglia quella esterna, e la pressione del vapore cresce con la temperatura in un modo che dipende proprio dall'entalpia di vaporizzazione, secondo la relazione di Clausius e Clapeyron:

$$\ln\frac{p_2}{p_1} = -\frac{\Delta_{\mathrm{vap}}H}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) .$$

All'aperto, sotto la pressione di {{pianeta}}, circa {{pBar|1}} bar, l'acqua non bolle a 100 gradi. Partendo dai 100 gradi a un'atmosfera e usando un'entalpia di vaporizzazione di 40,7 kilojoule per mole, la relazione dà una temperatura di ebollizione di circa {{teb|0}} gradi. Il valore misurato alla stessa pressione è vicino a 190 gradi. Le pentole degli impianti esterni della colonia sono di fatto pentole a pressione.

## La tensione superficiale {#tensione}

Una molecola all'interno di un liquido è attratta in modo uguale in tutte le direzioni; una molecola alla superficie ha vicine soltanto da una parte, ed è tirata verso l'interno. Per aumentare l'area della superficie bisogna portare molecole dall'interno alla superficie, e quindi spendere lavoro. Il lavoro necessario per aumentare la superficie di un metro quadrato è la tensione superficiale, che si misura in joule per metro quadrato o in newton per metro. A 25 gradi vale 72 millinewton per metro per l'acqua, 22 per l'etanolo, 18 per l'esano: il valore alto dell'acqua è un'altra conseguenza dei legami a idrogeno. Il mercurio, con 485, è un caso a parte, perché fra i suoi atomi agisce il legame metallico.

## La capillarità {#capillarita}

In un tubo di vetro sottile l'acqua sale, perché le sue molecole sono attratte dal vetro, ricco di gruppi capaci di legami a idrogeno, più di quanto si attraggano fra loro. La colonna sale finché il suo peso equilibra la forza della tensione superficiale lungo il bordo. Per un liquido che bagna completamente il vetro, in un tubo di raggio $r$,

$$h = \frac{2\gamma}{\rho\, g\, r} .$$

Su {{pianeta}}, dove l'accelerazione di gravità vale circa {{g|2}} metri al secondo quadrato, l'acqua sale in un tubo di mezzo millimetro di raggio di circa {{hcap|2}} centimetri, un poco meno che sulla Terra. Il mercurio, che non bagna il vetro, scende invece sotto il livello esterno.

## La viscosità {#viscosita}

La viscosità misura la resistenza di un liquido a scorrere, e cresce con l'intensità delle forze fra molecole e con la loro capacità di intrecciarsi. A 25 gradi vale 0,89 millipascal per secondo per l'acqua, 0,30 per l'esano; la glicerina, con tre gruppi ossidrili per molecola, è circa mille volte più viscosa dell'acqua. La viscosità diminuisce rapidamente con la temperatura, perché l'agitazione termica aiuta le molecole a superare le attrazioni delle vicine. Nei bioreattori della colonia la viscosità del liquido di coltura conta molto: un liquido troppo denso circola male nelle tubature e scambia poco ossigeno con le bolle, e per questo il quaderno dei bioreattori ne registra il valore ogni mattina, insieme alla temperatura.

## La solubilità {#solubilita}

Due sostanze si mescolano spontaneamente quando le attrazioni fra molecole diverse sono paragonabili a quelle fra molecole uguali: il mescolamento non costa energia, e il disordine delle molecole mescolate lo favorisce. La regola pratica dice che il simile scioglie il simile. L'etanolo e l'acqua si mescolano in ogni proporzione, perché le molecole di etanolo formano con l'acqua legami a idrogeno simili a quelli che formano fra loro. L'esano e l'acqua restano separati: per far posto a una molecola di esano l'acqua dovrebbe rompere legami a idrogeno senza riceverne in cambio. Gli alcoli lineari mostrano il passaggio da un comportamento all'altro: metanolo, etanolo e propanolo si mescolano con l'acqua in ogni proporzione; del butanolo se ne sciolgono circa 7 grammi in cento grammi d'acqua, del pentanolo circa 2, dell'ottanolo circa 0,05.

## Due miscele dei bioreattori {#miscele}

Nel quaderno dei bioreattori Nilufar annota due esempi che la regola spiega bene. L'olio prodotto dalle colture di alghe, fatto di molecole lunghe e quasi apolari, si separa dall'acqua del bioreattore e galleggia, e si raccoglie con un semplice imbuto separatore. L'etanolo prodotto dalla fermentazione resta invece sciolto nell'acqua, e per recuperarlo bisogna distillare la miscela sfruttando la differenza fra le temperature di ebollizione.

## Micelle e membrane {#micelle}

Le molecole di un sapone hanno una lunga catena idrocarburica e un'estremità ionica. In acqua si raccolgono in piccole sfere, le micelle, con le catene rivolte verso l'interno e le teste ioniche verso l'esterno. Il grasso si scioglie nell'interno delle micelle e viene portato via con il risciacquo. Molecole simili, con due catene invece di una, si dispongono in un doppio strato con le catene affacciate: è la struttura delle membrane delle cellule e delle membrane artificiali con cui Nilufar Rashidova filtra i liquidi dei bioreattori.

## Domande {#esercizi}

::: esercizio La regola di Trouton [avanzato]
Il benzene bolle a 80 gradi. Usa la regola di Trouton per stimarne l'entalpia di vaporizzazione, e spiega perché per l'acqua la stessa stima darebbe un valore troppo basso.
>>> soluzione
$\Delta_{\mathrm{vap}}H \approx 87 \times 353 \approx 30{,}7$ kilojoule per mole, vicino al valore misurato di 30,7. Per l'acqua la regola darebbe $87 \times 373 \approx 32$ kilojoule, contro 40,7 misurati: i legami a idrogeno ordinano il liquido e alzano il rapporto a circa 109.
:::

::: esercizio Il tubo più sottile [avanzato]
Di quanto sale l'acqua in un tubo di un decimo di millimetro di raggio su {{pianeta}}, con una tensione superficiale di 0,072 newton per metro?
>>> soluzione
$h = 2 \times 0{,}072/(1000 \times {{g|2}} \times 10^{-4}) \approx$ cinque volte l'altezza nel tubo di mezzo millimetro, cioè circa 13 centimetri.
:::
