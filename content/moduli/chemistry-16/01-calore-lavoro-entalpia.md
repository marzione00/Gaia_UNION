---
id: m01
titolo: Il calore, il lavoro e il conto che li tiene insieme
sottotitolo: Sistema e ambiente, le convenzioni di segno, la capacità termica, il lavoro che un gas compie espandendosi contro l'aria densa di {{pianeta}}, il primo principio della termodinamica e la grandezza che i chimici usano al suo posto quando lavorano a pressione costante
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: sistema e ambiente; calore e lavoro; capacità termica e calore specifico; lavoro di espansione; primo principio della termodinamica; entalpia e variazione di entalpia; reazioni esotermiche ed endotermiche
fonti: R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, capitolo 7; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 2A e 2B; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998, voci «CH4» e «H2O»; Libro della galassia, capitolo «Termochimica e calorimetria», sezioni «Sistema, ambiente ed energia», «Calore e capacità termica» e «L'entalpia»
c-rt: 8.314*T/1000
c-du: -890.5+2*8.314*T/1000
---
## La caldaia {#caldaia}

Il cuore termico di {{colonia}} è una caldaia che brucia metano, prodotto dall'impianto dell'anidride carbonica, e manda acqua calda lungo le gallerie. Imani Okoro, che la gestisce, tiene un registro in cui ogni riga ha la stessa forma: quanto combustibile è entrato, di quanto si è scaldata l'acqua, quanta energia è uscita dai radiatori. «Il mestiere», dice agli studenti di Tiago Ferreira, «è far tornare queste tre colonne. Per farle tornare bisogna prima decidere di che cosa si sta parlando.»

## Sistema e ambiente {#sistema}

La prima decisione è il confine. Il **sistema** è la porzione di mondo che si sceglie di studiare: il contenuto di una beuta, l'acqua di un radiatore, la camera di combustione. L'**ambiente** è tutto il resto, cioè tutto ciò con cui il sistema può scambiare energia o materia. Il confine fra i due lo sceglie chi calcola, e sceglierlo bene è metà del lavoro, come per i bilanci di materia.

Un sistema si dice **aperto** se può scambiare con l'ambiente sia energia sia materia, **chiuso** se scambia solo energia, **isolato** se non scambia nulla. La caldaia, che riceve combustibile e manda fuori fumi, è aperta; una beuta tappata è chiusa; un thermos ben fatto si avvicina a un sistema isolato, senza mai esserlo del tutto.

## Le convenzioni di segno {#segni}

L'energia passa il confine in due modi: come **calore**, quando il passaggio è dovuto a una differenza di temperatura, e come **lavoro**, quando è dovuto a una forza che sposta qualcosa. I due nomi indicano modi di trasferimento, mai qualcosa che il sistema contiene: una beuta non contiene calore, contiene energia.

Il segno si riferisce sempre al sistema. Il calore $q$ è positivo quando entra nel sistema, negativo quando esce; il lavoro $w$ è positivo quando viene fatto sul sistema, negativo quando il sistema lo compie sull'ambiente. Imani insiste su questo punto perché è l'origine di metà degli errori del suo registro: l'acqua del radiatore, che si raffredda cedendo calore alle gallerie, ha un calore negativo, mentre l'aria delle gallerie, che si scalda, ne ha uno positivo, e i due numeri hanno lo stesso valore assoluto.

::: figura libro-sistema
{"w":640,"h":275,"items":[{"t":"rect","p":[40,30,560,230],"c":"muted","r":10},{"t":"text","p":[60,54],"s":"ambiente","c":"muted","size":13,"a":"start"},{"t":"rect","p":[230,95,180,100],"c":"body","r":8,"s":"sistema"},{"t":"arrow","p":[110,120,226,120],"c":"force3","w":2.4,"head":9},{"t":"text","p":[150,110],"s":"q > 0","c":"force3","size":13},{"t":"arrow","p":[414,120,530,120],"c":"force4","w":2.4,"head":9},{"t":"text","p":[478,110],"s":"q < 0","c":"force4","size":13},{"t":"arrow","p":[110,172,226,172],"c":"force2","w":2.4,"head":9},{"t":"text","p":[150,192],"s":"w > 0","c":"force2","size":13},{"t":"arrow","p":[414,172,530,172],"c":"force","w":2.4,"head":9},{"t":"text","p":[478,192],"s":"w < 0","c":"force","size":13},{"t":"text","p":[320,230],"s":"ΔU = q + w","c":"ax","size":15},{"t":"text","p":[120,248],"s":"energia che entra nel sistema","c":"muted","size":11},{"t":"text","p":[490,248],"s":"energia che esce dal sistema","c":"muted","size":11}]}
---
Le convenzioni di segno per calore e lavoro. Il calore ricevuto dal sistema e il lavoro compiuto su di esso aumentano la sua energia interna e sono positivi; il calore ceduto e il lavoro compiuto dal sistema sull'ambiente sono negativi.
:::

## La capacità termica {#capacita}

Per misurare il calore scambiato si usa l'effetto che produce: la variazione di temperatura. La **capacità termica** $C$ di un corpo è il calore necessario per alzarne la temperatura di un kelvin, e si misura in joule su kelvin. Riferita a un grammo di sostanza si chiama **calore specifico** $c$, in joule su grammo per kelvin; riferita a una mole, capacità termica molare.

$$q = m\,c\,\Delta T$$

L'acqua ha un calore specifico insolitamente alto, 4,186 joule per grammo e per kelvin: scaldare un chilogrammo d'acqua di venti gradi richiede circa 84 kilojoule. È il motivo per cui l'acqua è il fluido di tutti gli impianti di riscaldamento, qui come sulla Terra: trasporta molta energia con poca massa in movimento. I metalli stanno all'estremo opposto, con calori specifici dieci volte minori, e per questo una padella di ferro si scalda in fretta mentre l'acqua che contiene impiega minuti.

| Sostanza | Calore specifico (J g⁻¹ K⁻¹) |
|---|---|
| acqua liquida | 4,186 |
| ghiaccio | 2,09 |
| anidride carbonica, gas | 0,84 |
| alluminio | 0,90 |
| ferro | 0,45 |
| granito | 0,79 |

Gli studenti notano la riga dell'anidride carbonica, perché è l'aria del pianeta. Imani fa il conto per la galleria d'ingresso: riscaldare di un grado i mille metri cubi d'aria che contiene, a {{pBar|1}} bar, richiede circa quattro megajoule e mezzo, quasi quattro volte più che su un pianeta con l'aria della Terra, perché quell'aria pesa quattro volte tanto. Il calore specifico spiega perché le camere di compensazione sono piccole.

## Il lavoro di espansione {#lavoro}

Il secondo modo di scambiare energia riguarda i gas. Quando un gas si espande spinge indietro l'aria che lo circonda, e compie lavoro sull'ambiente. Se la pressione esterna è costante, il lavoro vale

$$w = -p_{\text{est}}\,\Delta V ,$$

con il segno meno che rende $w$ negativo quando il volume cresce, cioè quando il sistema lavora sull'ambiente. Per una reazione che avviene in un recipiente aperto, la variazione di volume è dovuta quasi tutta ai gas, e con l'equazione dei gas ideali si scrive

$$w = -\Delta n_{\text{gas}}\,R\,T ,$$

dove $\Delta n_{\text{gas}}$ è la variazione del numero di moli di gas nella reazione.

Su {{pianeta}} il termine conta più che altrove, perché l'aria preme con {{pBar|1}} bar: un gas che si forma deve spingere via un'atmosfera tre volte e mezzo più pesante di quella terrestre, e un gas che scompare lascia che quell'atmosfera lavori sul sistema. Alla temperatura media del pianeta, $RT$ vale {{rt|2}} kilojoule per mole: è questa la misura del lavoro per ogni mole di gas che compare o scompare.

## Il primo principio {#primo}

L'energia totale del sistema, chiamata energia interna $U$, cambia per effetto dei due scambi, e di nessun altro:

$$\Delta U = q + w .$$

È il **primo principio della termodinamica**, cioè la conservazione dell'energia scritta per un sistema che scambia calore e lavoro. Dice due cose. La prima è che l'energia si conserva, e quindi se un sistema ne cede, l'ambiente ne acquista altrettanta. La seconda, più sottile, è che il calore e il lavoro sono intercambiabili nel bilancio: lo stesso aumento di energia interna si può ottenere scaldando o comprimendo, e il sistema, dopo, conserva memoria soltanto del totale ricevuto.

L'energia interna è una **funzione di stato**: dipende soltanto dallo stato attuale del sistema, qualunque strada abbia percorso per arrivarci. Il calore e il lavoro, invece, dipendono dalla strada, perché sono i due modi del passaggio; la loro somma, che è la variazione di una funzione di stato, resta la stessa su ogni strada. Questa proprietà è la radice della legge di Hess, che il terzo modulo userà per calcolare entalpie di reazioni mai misurate.

## L'entalpia {#entalpia}

I chimici lavorano quasi sempre in recipienti aperti, cioè a pressione costante, e in quelle condizioni una parte dell'energia scambiata se ne va come lavoro di espansione invece di comparire come calore. Per avere una grandezza il cui cambiamento coincida con il calore scambiato a pressione costante si definisce l'**entalpia**:

$$H = U + pV .$$

A pressione costante la sua variazione vale $\Delta H = \Delta U + p\,\Delta V$, e sostituendo il primo principio con $w = -p\Delta V$ si ottiene

$$\Delta H = q_p ,$$

cioè la variazione di entalpia è il calore scambiato a pressione costante. Anche l'entalpia è una funzione di stato, perché lo sono $U$, $p$ e $V$.

Il legame con l'energia interna, utile quando la misura si fa a volume costante, è

$$\Delta H = \Delta U + \Delta n_{\text{gas}}\,R\,T .$$

Per la combustione del metano, $\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O(l)}$, le moli di gas passano da tre a una, $\Delta n_{\text{gas}} = -2$: con $\Delta H = -890{,}5$ kilojoule per mole, l'energia interna cambia di {{du|1}} kilojoule per mole. La differenza fra le due grandezze è meno dell'uno per cento, ed è il lavoro che l'atmosfera compie sul sistema mentre il volume dei gas diminuisce.

## Esotermico ed endotermico {#esoendo}

Una reazione con $\Delta H$ negativo cede calore all'ambiente e si dice **esotermica**: il recipiente si scalda. Una reazione con $\Delta H$ positivo assorbe calore e si dice **endotermica**: il recipiente si raffredda. Nella cassetta di pronto soccorso di {{colonia}} ci sono esempi di tutt'e due. Lo scaldamani contiene polvere di ferro che si ossida all'aria, e l'ossidazione completa del ferro libera 824 kilojoule per mole d'ossido formato; l'impacco freddo contiene nitrato di ammonio, il cui scioglimento in acqua assorbe circa 25,7 kilojoule per mole e fa scendere la temperatura della busta di parecchi gradi.

Tiago chiede agli studenti perché una reazione endotermica avvenga, visto che il sistema deve prendere energia dall'ambiente per procedere. Imani risponde che la domanda è giusta e che la risposta richiede una grandezza che questi moduli lasciano da parte, l'entropia. Per ora basta sapere che l'entalpia dice quanta energia una reazione scambia, e tace su quale reazione avverrà davvero. Il modulo sui limiti tornerà sul punto.

::: figura libro-entalpia
{"w":640,"h":275,"items":[{"t":"text","p":[160,26],"s":"reazione esotermica","c":"force4","size":13},{"t":"arrow","p":[40,240,40,40],"c":"muted","w":1.4,"head":7},{"t":"text","p":[46,46],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[70,70,250,70],"c":"ax","w":2.6},{"t":"text","p":[160.0,62],"s":"CH₄(g) + 2 O₂(g)","c":"ax","size":12},{"t":"line","p":[70,230.254,250,230.254],"c":"ax","w":2.6},{"t":"text","p":[160.0,222.254],"s":"CO₂(g) + 2 H₂O(l)","c":"ax","size":12},{"t":"arrow","p":[84,74,84,226.254],"c":"force4","w":2.4,"head":9},{"t":"text","p":[92,140],"s":"ΔH = −890 kJ","c":"force4","size":13,"a":"start"},{"t":"text","p":[470,26],"s":"processo endotermico","c":"force2","size":13},{"t":"arrow","p":[350,240,350,40],"c":"muted","w":1.4,"head":7},{"t":"text","p":[356,46],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[380,225,570,225],"c":"ax","w":2.6},{"t":"text","p":[475.0,217],"s":"NH₄NO₃(s) in acqua","c":"ax","size":12},{"t":"line","p":[380,106.78000000000002,570,106.78000000000002],"c":"ax","w":2.6},{"t":"text","p":[475.0,98.78000000000002],"s":"NH₄NO₃(aq)","c":"ax","size":12},{"t":"arrow","p":[392,221,392,110.78000000000002],"c":"force2","w":2.4,"head":9},{"t":"text","p":[400,170.9],"s":"ΔH = +25,7 kJ","c":"force2","size":13,"a":"start"},{"t":"text","p":[320,262],"s":"le scale verticali dei due diagrammi sono diverse","c":"muted","size":11}]}
---
Diagrammi entalpici di una reazione esotermica, la combustione del metano, e di un processo endotermico, lo scioglimento del nitrato di ammonio in acqua. Nel primo caso i prodotti stanno più in basso dei reagenti e l'entalpia ceduta passa all'ambiente; nel secondo stanno più in alto, e l'entalpia necessaria viene sottratta all'ambiente.
:::

## Le unità {#unita}

Imani chiude la lezione con una nota sulle unità, perché il registro della caldaia ne usa tre. L'unità del Sistema Internazionale è il joule; le energie delle reazioni si danno in kilojoule per mole; l'energia venduta e consumata si misura in kilowattora, e un kilowattora vale 3,6 megajoule. La vecchia unità del calore, la caloria, equivale a 4,184 joule per definizione, ed è la ragione per cui il calore specifico dell'acqua vale quasi esattamente una caloria per grammo e per grado: la caloria era stata definita proprio così.

Le conversioni ricorrono di continuo. Una mole di metano libera 890 kilojoule, e un chilogrammo, che sono 62,3 moli, ne libera 55,5 megajoule, cioè 15,4 kilowattora. La caldaia di {{colonia}} consuma in una giornata fredda una sessantina di chilogrammi di metano: poco più di due megajoule al minuto, se il consumo fosse costante. Gli studenti calcolano quanta acqua quel calore potrebbe scaldare di venti gradi, e ottengono circa milleseicento chilogrammi all'ora, un numero che Imani conferma guardando la portata delle pompe.

## Che cosa serve ricordare {#ricordare}

Il modulo ha messo in fila sei idee. Il sistema è ciò che si sceglie di studiare, e il segno di ogni scambio si riferisce a lui. Calore e lavoro sono i due modi di trasferire energia. La capacità termica lega il calore alla variazione di temperatura. Il lavoro di espansione vale $-\Delta n_{\text{gas}} RT$ per una reazione a pressione costante. Il primo principio somma i due contributi nella variazione di una funzione di stato. L'entalpia è la grandezza che, a pressione costante, misura direttamente il calore.

## Domande {#esercizi}

::: esercizio L'acqua del radiatore [base]
Quanta energia cede un radiatore che raffredda cinquanta chilogrammi d'acqua da 60 a 45 gradi?
>>> soluzione
$q = 50\,000 \times 4{,}186 \times (-15) \approx -3{,}1 \times 10^6$ joule, cioè 3,1 megajoule ceduti.
:::

::: esercizio Il lavoro dei gas [base]
In una reazione a pressione costante le moli di gas passano da due a cinque, alla temperatura media di {{pianeta}}. Quanto lavoro compie il sistema?
>>> soluzione
$\Delta n_{\text{gas}} = +3$, quindi $w = -3 \times {{rt|2}} \approx -7{,}3$ kilojoule: il sistema lavora sull'ambiente.
:::

::: esercizio I segni del bilancio [base]
Un sistema riceve 450 joule di calore dall'ambiente e compie 120 joule di lavoro espandendosi. Quanto vale la variazione della sua energia interna? E se invece cedesse 450 joule e ricevesse 120 joule di lavoro dall'ambiente?
>>> soluzione
Nel primo caso $\Delta U = +450 - 120 = +330$ joule. Nel secondo $\Delta U = -450 + 120 = -330$ joule. I segni si riferiscono sempre al sistema: positivo ciò che entra, negativo ciò che esce.
:::
