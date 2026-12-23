---
id: m03
titolo: Formule dalle analisi
sottotitolo: Composizione percentuale, formula minima, analisi per combustione e formula molecolare di un residuo trovato nel ghiaccio, con un idrato come secondo esempio
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: composizione percentuale; formula minima; formula molecolare; analisi elementare per combustione; idrati e acqua di cristallizzazione; massa molare; cifre significative nei calcoli molari
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Brooks/Cole, 2014, capitoli sull'analisi gravimetrica e sull'analisi elementare; J. M. Hollis, F. J. Lovas, P. R. Jewell, Interstellar glycolaldehyde. The first sugar, The Astrophysical Journal 540 (2000) L107-L110; Libro della galassia, capitolo «Mole e quantità di sostanza», paragrafi «Composizione percentuale», «Dalla composizione alla formula minima», «Analisi elementare per combustione» e «Idrati e analisi per riscaldamento»
c-mc: 7.333*12.011/44.009
c-mh: 3.002*2.016/18.015
c-mo: 5.000-mc-mh
c-nc: mc/12.011
c-nh: mh/1.008
c-no: mo/15.999
c-pc: mc/5*100
c-ph: mh/5*100
c-po: mo/5*100
c-me: 12.011+2*1.008+15.999
c-k: 60.05/me
c-mg: 40.078+32.06+4*15.999+2*18.015
c-pw: 2*18.015/mg*100
c-pca: 40.078/mg*100
c-nw: 0.2093/18.015
c-ns: 0.7907/136.14
c-x: nw/ns
---
## Il residuo del cratere {#residuo}

Quando il ghiaccio di un fronte di scavo nuovo, nel cratere più a sud, è stato fuso nell'impianto di {{colonia}}, sul fondo dei filtri è rimasto un sottile strato bianco, diverso dalla solita polvere di regolito. Bastien Leclerc, il chimico analitico della colonia, ne ha raccolto qualche milligrammo e lo ha portato nel piccolo laboratorio accanto all'osservatorio, dove si trovano l'analizzatore elementare e lo spettrometro di massa. La domanda è chiara: di quale sostanza si tratta? La strada per rispondere passa attraverso le moli, ed è la stessa che i chimici percorrono da due secoli per stabilire la formula di un composto nuovo. Il metodo che Bastien segue fu messo a punto nella prima metà dell'Ottocento, quando Justus von Liebig costruì un apparecchio di vetro a cinque bulbi per raccogliere l'anidride carbonica prodotta dalla combustione dei composti organici; gli analizzatori moderni lo hanno automatizzato e ridotto a pochi milligrammi di campione, senza cambiarne il principio.

## Composizione percentuale {#composizione}

La composizione percentuale di un composto è la frazione della sua massa dovuta a ciascun elemento, espressa in percentuale. Se la formula è nota, si calcola dalla massa molare: per l'acqua, con massa molare 18,015 grammi per mole, l'idrogeno contribuisce con $2 \times 1{,}008 = 2{,}016$ grammi, cioè l'11,19%, e l'ossigeno con 15,999 grammi, l'88,81%. Il percorso inverso è quello che interessa a Bastien: dalla composizione misurata risalire alla formula.

Il ragionamento si basa su un'osservazione semplice. Le percentuali in massa dicono quanti grammi di ciascun elemento ci sono in cento grammi di composto; dividendo per le masse molari degli elementi si ottengono le moli di atomi; il rapporto fra le moli è il rapporto fra gli atomi nella formula. Ci vogliono quindi soltanto due ingredienti: le masse degli elementi in un campione e le loro masse molari.

::: figura libro-procedura
{"w":600,"h":250,"items":[
{"t":"rect","p":[20,30,170,56],"c":"body","s":"percentuali in massa","size":13},
{"t":"rect","p":[215,30,170,56],"c":"body","s":"grammi in 100 g","size":13},
{"t":"rect","p":[410,30,170,56],"c":"body","s":"moli: m / M","size":13},
{"t":"rect","p":[410,150,170,56],"c":"body","s":"dividi per il minimo","size":13},
{"t":"rect","p":[215,150,170,56],"c":"body","s":"interi piccoli","size":13},
{"t":"rect","p":[20,150,170,56],"c":"body","s":"formula minima","size":14},
{"t":"arrow","p":[191,58,214,58],"c":"force","w":2.2,"head":9},
{"t":"arrow","p":[386,58,409,58],"c":"force","w":2.2,"head":9},
{"t":"arrow","p":[495,87,495,149],"c":"force","w":2.2,"head":9},
{"t":"arrow","p":[409,178,386,178],"c":"force","w":2.2,"head":9},
{"t":"arrow","p":[214,178,191,178],"c":"force","w":2.2,"head":9},
{"t":"text","p":[300,232],"s":"× 2, 3, 4… se compaiono frazioni come 1,5 o 1,33","c":"muted","size":12}
]}
---
La procedura per ricavare la formula minima dalla composizione percentuale in massa. Il passaggio decisivo è la divisione per la massa molare di ciascun elemento, che trasforma grammi in moli di atomi.
:::

## Analisi per combustione {#combustione}

Per un composto che contiene carbonio, idrogeno ed eventualmente ossigeno, le masse degli elementi si misurano bruciandolo. Il campione viene pesato con una microbilancia e bruciato in una corrente di ossigeno puro, ad alta temperatura. Tutto il carbonio diventa anidride carbonica e tutto l'idrogeno diventa acqua; i due prodotti vengono assorbiti in due trappole separate, o misurati con rivelatori, e pesati. L'ossigeno del campione non si può misurare così, perché si mescola con l'ossigeno della combustione: si ricava per differenza.

Bastien brucia 5,000 milligrammi del residuo e ottiene 7,333 milligrammi di anidride carbonica e 3,002 milligrammi d'acqua. Ogni mole di anidride carbonica, di massa 44,009 grammi, contiene una mole di atomi di carbonio, di 12,011 grammi; il carbonio del campione è quindi

$$m_C = 7{,}333 \times \frac{12{,}011}{44{,}009} \approx {{mc|4}}\un{mg} .$$

Allo stesso modo ogni mole d'acqua contiene due moli di atomi di idrogeno, e l'idrogeno del campione è $3{,}002 \times 2{,}016/18{,}015 \approx {{mh|4}}$ milligrammi. Per differenza, l'ossigeno è {{mo|4}} milligrammi. La composizione percentuale risulta del {{pc|2}}% di carbonio, del {{ph|2}}% di idrogeno e del {{po|2}}% di ossigeno.

::: figura libro-combustione
{"w":640,"h":210,"items":[
{"t":"arrow","p":[8,100,58,100],"c":"force2","w":2.4,"s":"O₂","v":false,"i":false,"at":"mid","off":[0,-12],"size":13},
{"t":"rect","p":[60,70,170,60],"c":"muted","s":"campione in fornace","size":13,"r":6},
{"t":"line","p":[230,100,285,100],"c":"ax","w":3},
{"t":"rect","p":[285,70,130,60],"c":"body","s":"assorbe H₂O","size":13},
{"t":"line","p":[415,100,460,100],"c":"ax","w":3},
{"t":"rect","p":[460,70,130,60],"c":"body","s":"assorbe CO₂","size":13},
{"t":"arrow","p":[590,100,632,100],"c":"muted","w":2},
{"t":"text","p":[145,160],"s":"C → CO₂ ; H → H₂O","c":"ax","size":12},
{"t":"text","p":[350,160],"s":"aumento di massa:","c":"muted","size":12},
{"t":"text","p":[350,178],"s":"idrogeno del campione","c":"muted","size":12},
{"t":"text","p":[525,160],"s":"aumento di massa:","c":"muted","size":12},
{"t":"text","p":[525,178],"s":"carbonio del campione","c":"muted","size":12}
]}
---
Schema di un'analisi per combustione. L'assorbitore dell'acqua precede quello del diossido di carbonio, perché il reagente che trattiene il $\mathrm{CO_2}$ trattiene anche l'acqua e falserebbe la misura.
:::

## La formula minima {#minima}

Dividendo le masse per le masse molari si ottengono le moli di atomi: {{nc|5}} millimoli di carbonio, {{nh|5}} di idrogeno e {{no|5}} di ossigeno. Per trovare il rapporto fra numeri interi si divide tutto per il più piccolo dei tre:

$$\mathrm{C} : \mathrm{H} : \mathrm{O} \approx 1{,}00 : 2{,}00 : 1{,}00 .$$

La formula minima, che dà il rapporto più semplice fra gli atomi, è $\mathrm{CH_2O}$. Il rapporto è uscito quasi esattamente intero, e conviene chiedersi quanto. Le masse dei prodotti di combustione sono note con quattro cifre significative, e i rapporti risultano interi entro qualche millesimo: abbastanza per escludere rapporti come 1 : 2,1 : 1. Quando un rapporto viene invece, per esempio, 1,50 o 1,33, l'arrotondamento è sbagliato: si moltiplica tutto per due o per tre, perché la formula minima deve contenere numeri interi, e $\mathrm{C_2H_3}$ non è la stessa cosa di $\mathrm{CH_2}$.

## La formula molecolare {#molecolare}

La formula minima dice il rapporto fra gli atomi e tace sul loro numero nella molecola. Molte sostanze diverse hanno formula minima $\mathrm{CH_2O}$: la formaldeide, $\mathrm{CH_2O}$, l'acido acetico, $\mathrm{C_2H_4O_2}$, l'acido lattico, $\mathrm{C_3H_6O_3}$, il glucosio, $\mathrm{C_6H_{12}O_6}$. Per scegliere serve la massa molare, che Bastien misura con lo spettrometro di massa: il residuo dà uno ione molecolare a 60 unità. La massa della formula minima è {{me|2}} grammi per mole, e il rapporto fra le due masse vale circa {{k|2}}. La formula molecolare contiene quindi due unità della formula minima: $\mathrm{C_2H_4O_2}$.

Bastien non ha ancora finito. La formula $\mathrm{C_2H_4O_2}$ corrisponde ad almeno tre sostanze note, con gli stessi atomi disposti in modo diverso: l'acido acetico, il formiato di metile e la glicolaldeide, uno zucchero semplice. Composti con la stessa formula molecolare e struttura diversa si chiamano isomeri, e la sola analisi elementare non li distingue. Per riconoscerli servono altre misure, come lo spettro infrarosso, che rivela i gruppi di atomi presenti, o il modo in cui lo ione molecolare si frammenta nello spettrometro. La glicolaldeide sarebbe una scoperta interessante: è stata osservata nelle nubi interstellari e nelle comete, ed è considerata uno dei possibili ingredienti della chimica che precede la vita.

## Come si controlla un'analisi {#controllo-analisi}

Un'analisi elementare può sbagliare per molte ragioni: un campione umido, che aggiunge idrogeno e ossigeno; una combustione incompleta, che lascia carbonio non ossidato; una trappola che non assorbe tutta l'acqua. Bastien usa tre controlli. Prima di ogni serie analizza un composto di riferimento puro, di cui conosce la composizione, e verifica che lo strumento la ritrovi entro qualche decimo di punto percentuale. Poi controlla che il campione sia stato essiccato fino a massa costante. Infine, quando l'ossigeno si ricava per differenza, guarda con sospetto il risultato: tutti gli errori sulle masse del carbonio e dell'idrogeno finiscono nell'ossigeno, che risulta così il dato meno affidabile della serie.

Un quarto controllo viene dalla formula stessa. Una formula molecolare deve rispettare alcune regole di valenza: in un composto di carbonio, idrogeno e ossigeno il numero degli atomi di idrogeno è sempre pari, e una formula come $\mathrm{C_2H_5O_2}$ indicherebbe un errore di analisi o un radicale instabile, improbabile in un residuo conservato per milioni di anni nel ghiaccio.

## Formule senza molecole {#formule-ioniche}

Per i composti ionici, come i sali, e per molti minerali, la formula non descrive una molecola, perché il solido è un reticolo continuo di ioni. La formula indica allora il rapporto fra gli ioni, cioè l'unità di formula: $\mathrm{NaCl}$ dice che nel cristallo ci sono tanti ioni sodio quanti ioni cloruro. La massa molare si riferisce a una mole di unità di formula, e il ragionamento sulle moli resta identico.

Alcuni minerali hanno composizione variabile, perché ioni di dimensioni e carica simili si sostituiscono nel reticolo. L'olivina dei basalti si scrive $\mathrm{(Mg,Fe)_2SiO_4}$: le due posizioni dei metalli sono occupate da magnesio o da ferro in proporzioni che variano da un cristallo all'altro. Per un minerale di questo tipo l'analisi dà una formula con indici frazionari, come $\mathrm{Mg_{1,8}Fe_{0,2}SiO_4}$, e la frazione descrive correttamente una soluzione solida, nella quale il rapporto fra magnesio e ferro può assumere qualunque valore entro un intervallo.

## Gli idrati {#idrati}

Fra i residui dei filtri Bastien trova anche cristalli trasparenti, che riconosce come gesso, solfato di calcio idrato. Molti sali cristallizzano dall'acqua trattenendo nel reticolo un numero fisso di molecole d'acqua per unità di formula, che si scrive dopo un punto: il gesso è $\mathrm{CaSO_4\cdot 2H_2O}$. L'acqua di cristallizzazione fa parte della massa molare, {{mg|2}} grammi per mole, e ne costituisce il {{pw|2}}%.

Il numero di molecole d'acqua si determina scaldando il cristallo fino a eliminarla e pesando prima e dopo. Un grammo di cristalli perde 0,2093 grammi; restano 0,7907 grammi di solfato di calcio anidro, con massa molare 136,14 grammi per mole. Le moli d'acqua perse sono {{nw|5}}, quelle di solfato {{ns|5}}, e il loro rapporto vale {{x|2}}: due molecole d'acqua per unità di formula, come atteso per il gesso. Bastien ripete la misura su altri due campioni e ottiene rapporti di 1,98 e 2,01: gli scarti rispetto a due sono dell'ordine dell'incertezza delle pesate, e la formula resta quella del gesso. Un riscaldamento troppo blando avrebbe lasciato una parte dell'acqua nel cristallo, uno troppo forte avrebbe potuto decomporre il solfato; per questo la temperatura e la durata del riscaldamento sono fissate dalle procedure. Su {{pianeta}} il gesso è un indizio prezioso, perché si forma soltanto in presenza di acqua liquida: il cratere, in un passato lontano, ha ospitato acqua salata.

## Domande di controllo {#controllo}

::: esercizio Un rapporto non intero [medio]
Un'analisi dà moli di carbonio e idrogeno nel rapporto 1 : 1,33. Quale formula minima va scritta, e perché arrotondare a 1 : 1 sarebbe un errore?
>>> soluzione
Un rapporto di 1,33 corrisponde a 4/3: moltiplicando per tre si ottiene 3 : 4, cioè $\mathrm{C_3H_4}$. Arrotondare a 1 : 1 introdurrebbe un errore del 25% sull'idrogeno, molto più grande dell'incertezza di un'analisi elementare.
:::

::: esercizio Il glucosio [base]
Quale massa di anidride carbonica e d'acqua si ottiene bruciando completamente 5,000 milligrammi di glucosio?
>>> soluzione
Il glucosio ha la stessa composizione percentuale del residuo di Bastien, perché ha la stessa formula minima. Si ottengono quindi 7,329 milligrammi di anidride carbonica e 3,000 milligrammi d'acqua, i valori del residuo entro l'incertezza della misura: la combustione da sola non distingue le sostanze con la stessa formula minima.
:::
