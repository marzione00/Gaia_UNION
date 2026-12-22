---
id: m03
titolo: Superfici, gradienti e l'antenato comune
sottotitolo: Il mondo a ferro e zolfo, la chemiosmosi primordiale e la via dell'acetil-CoA
tipo: capitolo
livello: approfondisci
minuti: 65
luogo: base
concetti: mondo a ferro e zolfo; cluster ferro-zolfo; teoria chemiosmotica; gradiente di protoni; forza protonmotrice; via dell'acetil-CoA; LUCA; termoforesi
fonti: G. Wächtershäuser, Microbiological Reviews 52, 452 (1988); W. Martin, M. J. Russell, Philosophical Transactions of the Royal Society B 362, 1887 (2007); M. C. Weiss et al., Nature Microbiology 1, 16116 (2016); Libro della galassia, capitolo «Sorgenti idrotermali e metabolismo primordiale», sezioni Il mondo a ferro e zolfo, Gradienti naturali di protoni e La via dell'acetil-CoA e l'ultimo antenato comune
c-gr: g/9.81
---

Kenji Watanabe tiene il laboratorio di elettrochimica nella seconda base, e la prima misura che mostra a una classe è una differenza di potenziale fra due camere separate da un disco di solfuro di ferro spesso mezzo millimetro.

Il modulo arriva a quella misura passando per le ipotesi che la rendono interessante.

## Il mondo a ferro e zolfo {#ferrozolfo}

Alla fine degli anni ottanta Günter Wächtershäuser, un chimico tedesco che lavorava come consulente in brevetti, propose che la vita fosse cominciata con il metabolismo, prima dei geni, come reazioni autocatalitiche sulla superficie di minerali di ferro e zolfo.

La fonte di energia sarebbe stata la formazione della pirite:

$$\mathrm{FeS} + \mathrm{H_2S} \longrightarrow \mathrm{FeS_2} + \mathrm{H_2}$$

Con le energie di Gibbs di formazione, meno 100,4 chilojoule per mole per il solfuro di ferro, meno 166,9 per la pirite e meno 27,8 per l'acido solfidrico in soluzione, la reazione ha energia standard di meno 38,7 chilojoule per mole.

Nel 1990 il gruppo di Karl Stetter, con Wächtershäuser, mostrò che la reazione avviene davvero senza ossigeno a cento gradi, producendo pirite e idrogeno.

Il secondo elemento dell'ipotesi riguarda la superficie.

La pirite ha una superficie carica positivamente, che attira molecole con gruppi carichi negativamente, come carbossilati e fosfati. Le molecole legate si muovono in due dimensioni invece che in tre, si incontrano più spesso e sfuggono alla diluizione nell'oceano.

| Vantaggio della superficie | Effetto quantitativo |
|---|---|
| riduzione della dimensionalità | frequenza di incontro maggiore di ordini di grandezza |
| concentrazione locale | fino a 10⁴ volte quella in soluzione |
| orientamento delle molecole | selettività parziale delle reazioni |
| protezione dall'idrolisi | parziale, dove l'acqua è esclusa |

Nel 1997 Claudia Huber e Wächtershäuser fecero reagire monossido di carbonio e metantiolo su un precipitato di solfuri di ferro e nichel a cento gradi, e ottennero acido acetico e il suo tioestere, una forma attivata chimicamente simile all'acetil-coenzima A.

Il risultato è suggestivo perché i centri attivi di molti enzimi antichi contengono **cluster ferro-zolfo**, con struttura simile a quella di alcuni solfuri minerali. Le ferredossine ne sono l'esempio più semplice.

L'ipotesi ha punti deboli: il monossido di carbonio è scarso nei fluidi idrotermali, le rese sono basse, e un tentativo del 1995 del gruppo di Stanley Miller di ridurre l'anidride carbonica ad amminoacidi con solfuro di ferro e acido solfidrico diede risultato negativo.

## La teoria chemiosmotica {#chemiosmotica}

Nel 1961 il biochimico inglese Peter Mitchell propose che la catena di trasporto degli elettroni usi l'energia delle ossidoriduzioni per pompare protoni attraverso una membrana, e che il loro ritorno attraverso l'ATP sintasi produca l'ATP.

L'energia passa quindi per uno stadio intermedio, un gradiente di concentrazione e di carica.

Il meccanismo è universale: lo usano batteri, archei ed eucarioti, e l'ATP sintasi è una delle proteine più conservate della biologia, quindi l'ultimo antenato comune la possedeva già.

L'universalità pone un problema: le pompe che generano il gradiente sono macchine complesse, prodotte da molti geni, e un organismo primitivo non poteva averle.

## I gradienti già pronti {#gradienti}

Michael Russell, dalla fine degli anni ottanta, e poi William Martin e Nick Lane hanno proposto una risposta: i primi gradienti erano naturali, nei camini alcalini.

Le sottili pareti minerali dei pori separano il fluido del camino, a pH attorno a 10, dall'oceano primitivo, a pH attorno a 6,5. La differenza ha lo stesso verso di quella delle cellule moderne, più acide all'esterno.

L'energia di un gradiente si calcola come quella di qualunque differenza di concentrazione:

$$\Delta G = -RT\ln 10 \,(\mathrm{pH}_2 - \mathrm{pH}_1) ,$$

cioè 5,71 chilojoule per mole per unità di pH a venticinque gradi.

| Differenza di pH | Energia per mole di protoni | Forza protonmotrice |
|---|---|---|
| 1 | 5,7 kJ/mol | 59 mV |
| 2 | 11,4 kJ/mol | 118 mV |
| 3,5 | 20,0 kJ/mol | 206 mV |
| 4 | 22,8 kJ/mol | 236 mV |

La terza riga corrisponde al gradiente stimato fra il fluido di un camino e l'oceano primitivo, e il suo valore energetico coincide con la soglia minima che una cellula riesce a usare.

Le membrane delle cellule moderne mantengono forze protonmotrici fra centocinquanta e duecento millivolt, sommando gradiente di pH e differenza di potenziale elettrico.

::: figura libro-gradiente
{"w":730,"h":265,"items":[{"t":"text","p":[170,22],"s":"parete di un camino alcalino","c":"ax","size":12},{"t":"rect","p":[160,40,22,190],"c":"force4","r":2},{"t":"poly","pts":[[160,40],[182,40],[182,230],[160,230]],"close":true,"c":"force4","w":1.4},{"t":"text","p":[171,248],"s":"FeS, NiS","c":"force4","size":11},{"t":"text","p":[80,66],"s":"fluido del camino","c":"force3","size":11},{"t":"text","p":[80,82],"s":"pH ≈ 10","c":"force3","size":11},{"t":"text","p":[262,66],"s":"oceano primitivo","c":"force2","size":11},{"t":"text","p":[262,82],"s":"pH ≈ 6,5","c":"force2","size":11},{"t":"text","p":[80,130],"s":"H₂ → 2H⁺ + 2e⁻","c":"force3","size":11},{"t":"text","p":[262,130],"s":"CO₂ + 2H⁺ + 2e⁻","c":"force2","size":11},{"t":"text","p":[262,146],"s":"→ HCOOH","c":"force2","size":11},{"t":"arrow","p":[120,170,226,170],"c":"force","w":2,"head":9},{"t":"text","p":[132,162],"s":"e⁻","c":"force","size":11},{"t":"arrow","p":[226,206,120,206],"c":"force2","w":2,"head":9},{"t":"text","p":[244,210],"s":"H⁺","c":"force2","size":11,"a":"start"},{"t":"line","p":[360,20,360,250],"c":"muted","w":1,"dash":true},{"t":"text","p":[545,22],"s":"membrana di una cellula","c":"ax","size":12},{"t":"rect","p":[530,40,30,190],"c":"force4","r":2},{"t":"poly","pts":[[530,40],[560,40],[560,230],[530,230]],"close":true,"c":"force4","w":1.4},{"t":"text","p":[545,248],"s":"membrana","c":"force4","size":11},{"t":"text","p":[445,66],"s":"esterno","c":"force2","size":11},{"t":"text","p":[445,82],"s":"molti H⁺","c":"force2","size":11},{"t":"text","p":[645,66],"s":"citoplasma","c":"force3","size":11},{"t":"text","p":[645,82],"s":"pochi H⁺","c":"force3","size":11},{"t":"rect","p":[530,150,30,40],"c":"body","r":4},{"t":"poly","pts":[[530,150],[560,150],[560,190],[530,190]],"close":true,"c":"force","w":1.6},{"t":"arrow","p":[470,170,612,170],"c":"force2","w":2,"head":9},{"t":"text","p":[450,174],"s":"H⁺","c":"force2","size":11,"a":"end"},{"t":"text","p":[570,144],"s":"ATP sintasi","c":"force","size":11,"a":"start"},{"t":"text","p":[645,206],"s":"ADP + Pᵢ → ATP","c":"force","size":11},{"t":"arrow","p":[612,110,470,110],"c":"force4","w":1.4,"head":8},{"t":"text","p":[450,114],"s":"pompe","c":"force4","size":11,"a":"end"}]}
---
A sinistra, la parete di un poro di un camino alcalino: separa il fluido basico e ricco di idrogeno dall'oceano acido e ricco di diossido di carbonio. Gli elettroni dell'idrogeno potrebbero attraversare la parete di solfuri, buoni conduttori, e ridurre il diossido di carbonio dall'altra parte. A destra, la membrana di una cellula moderna: le pompe portano protoni all'esterno e il loro ritorno attraverso l'ATP sintasi produce ATP.
:::

## Il secondo effetto del gradiente {#secondo}

C'è un effetto più sottile, e Watanabe lo considera il più interessante.

Il potenziale di riduzione della coppia fra ioni idrogeno e idrogeno molecolare scende di circa 59 millivolt per unità di pH: a pH alto l'idrogeno è un riducente più forte.

| pH | Potenziale della coppia H⁺/H₂ |
|---|---|
| 7 | −0,41 V |
| 8 | −0,47 V |
| 9 | −0,53 V |
| 10 | −0,59 V |

A pH 7 il potenziale della coppia fra anidride carbonica e formiato vale circa meno 0,43 volt, quasi uguale a quello dell'idrogeno, e per questo a pH neutro l'idrogeno riduce a fatica l'anidride carbonica.

Nel fluido a pH 10 il potenziale dell'idrogeno scende a meno 0,59 volt, quindi la riduzione diventa favorevole di 160 millivolt.

Se gli elettroni dell'idrogeno potessero attraversare una parete conduttrice, come quelle di solfuri di ferro e nichel, e ridurre l'anidride carbonica dalla parte acida, la reazione procederebbe.

Nel 2020 il gruppo di Nick Lane ha costruito un reattore a microcanali in cui due fluidi a pH diverso scorrono separati da un sottile precipitato di solfuri, e ha misurato la riduzione dell'anidride carbonica a formiato.

## La via dell'acetil-CoA {#acetilcoa}

Si conoscono almeno sei vie biologiche per fissare l'anidride carbonica, e una sola, la **via dell'acetil-CoA**, è nel complesso esoergonica quando usa l'idrogeno come riducente: fissa il carbonio e insieme fornisce energia.

| Caratteristica | Via dell'acetil-CoA | Ciclo di Calvin |
|---|---|---|
| bilancio energetico complessivo | esoergonico con idrogeno | richiede molto ATP |
| numero di passaggi | 11, lineare | 13, ciclico |
| metalli negli enzimi | ferro, nichel, cobalto, molibdeno | magnesio |
| presente in | batteri e archei | piante, alghe, cianobatteri |
| distribuzione filogenetica | entrambi i domini procarioti | un solo gruppo |

La via ha due rami. Nel ramo del metile una molecola di anidride carbonica viene ridotta passo dopo passo a formiato e poi a un gruppo metile legato a un cofattore. Nel ramo del carbonile un'altra molecola viene ridotta a monossido di carbonio da un enzima con nichel e ferro.

Un secondo enzima con nichel unisce metile, monossido di carbonio e coenzima A nell'acetil-CoA, da cui la cellula ricava acetato e ATP, oppure piruvato.

La reazione complessiva degli acetogeni ha energia standard biochimica di circa meno 95 chilojoule per mole, meno della metanogenesi, quindi gli acetogeni hanno bisogno di più idrogeno e dove competono vincono di solito i metanogeni.

::: figura libro-acetilcoa
{"w":730,"h":265,"items":[{"t":"rect","p":[20,30,120,40],"c":"body","r":4},{"t":"poly","pts":[[20,30],[140,30],[140,70],[20,70]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[80.0,54.0],"s":"CO₂","c":"force2","size":11},{"t":"rect","p":[20,150,120,40],"c":"body","r":4},{"t":"poly","pts":[[20,150],[140,150],[140,190],[20,190]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[80.0,174.0],"s":"CO₂","c":"force2","size":11},{"t":"rect","p":[200,30,160,40],"c":"body","r":4},{"t":"poly","pts":[[200,30],[360,30],[360,70],[200,70]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[280.0,54.0],"s":"formiato → metile","c":"force3","size":11},{"t":"rect","p":[200,150,160,40],"c":"body","r":4},{"t":"poly","pts":[[200,150],[360,150],[360,190],[200,190]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[280.0,174.0],"s":"monossido di carbonio","c":"force3","size":11},{"t":"arrow","p":[142,50,198,50],"c":"ax","w":1.6,"head":8},{"t":"arrow","p":[142,170,198,170],"c":"ax","w":1.6,"head":8},{"t":"text","p":[280,22],"s":"ramo del metile","c":"muted","size":11},{"t":"text","p":[280,208],"s":"ramo del carbonile","c":"muted","size":11},{"t":"rect","p":[420,90,150,40],"c":"body","r":4},{"t":"poly","pts":[[420,90],[570,90],[570,130],[420,130]],"close":true,"c":"force","w":1.6},{"t":"text","p":[495.0,114.0],"s":"acetil-CoA","c":"force","size":11},{"t":"arrow","p":[362,56,430,92],"c":"ax","w":1.6,"head":8},{"t":"arrow","p":[362,164,430,128],"c":"ax","w":1.6,"head":8},{"t":"rect","p":[600,30,110,40],"c":"body","r":4},{"t":"poly","pts":[[600,30],[710,30],[710,70],[600,70]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[655.0,54.0],"s":"acetato + ATP","c":"force4","size":11},{"t":"rect","p":[600,150,110,40],"c":"body","r":4},{"t":"poly","pts":[[600,150],[710,150],[710,190],[600,190]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[655.0,174.0],"s":"piruvato","c":"force4","size":11},{"t":"arrow","p":[572,100,598,60],"c":"ax","w":1.6,"head":8},{"t":"arrow","p":[572,120,598,160],"c":"ax","w":1.6,"head":8},{"t":"text","p":[655,212],"s":"verso zuccheri","c":"muted","size":10},{"t":"text","p":[655,224],"s":"e amminoacidi","c":"muted","size":10},{"t":"text","p":[365,252],"s":"elettroni da H₂; catalizzatori con Fe, Ni, Co, Mo o W","c":"force","size":11}]}
---
La via dell'acetil-CoA, semplificata. Due molecole di diossido di carbonio seguono due rami, uno che le riduce a un gruppo metile e uno a monossido di carbonio; gli elettroni vengono dall'idrogeno, e i catalizzatori contengono metalli di transizione. L'acetil-CoA che ne risulta fornisce acetato e ATP oppure piruvato, da cui partono le altre vie di sintesi.
:::

## L'ultimo antenato comune {#luca}

Nel 2016 il gruppo di William Martin ha cercato nei genomi di batteri e archei le famiglie di proteine che, per la forma dei loro alberi genealogici, risalgono probabilmente all'ultimo antenato comune universale.

Fra circa 286 000 famiglie ne ha trovate 355.

Le loro funzioni descrivono un organismo anaerobico, che fissava l'anidride carbonica con la via dell'acetil-CoA, dipendeva dall'idrogeno, usava molti enzimi con ferro, zolfo e nichel, e viveva probabilmente ad alta temperatura: un abitante plausibile di un camino idrotermale.

Il metodo e le conclusioni sono discussi, e il modulo sui limiti ne riprende le obiezioni.

Gli esperimenti sui minerali hanno avvicinato chimica e biologia: nel 2018 il gruppo di Joseph Moran ha mostrato che ferro, nichel e cobalto metallici riducono l'anidride carbonica ad acetato e piruvato in acqua, e nel 2020 Martina Preiner e collaboratori hanno ottenuto formiato, acetato e piruvato da idrogeno e anidride carbonica in una notte a cento gradi, con greigite, magnetite e awaruite.

Senza alcun enzima, i minerali riproducono i prodotti principali della via dell'acetil-CoA.

## La misura attraverso il disco {#disco}

L'apparecchio che Watanabe mostra alle classi riproduce in laboratorio la geometria di un poro.

Due camere di cinque millilitri, separate da un disco di solfuro di ferro precipitato su un supporto poroso, contengono fluidi di composizione diversa.

| Camera | Composizione | pH |
|---|---|---|
| alcalina | acqua, idrogeno disciolto, idrossido di sodio | 10,2 |
| acida | acqua, anidride carbonica disciolta, acido cloridrico | 6,4 |

Il disco ha spessore di 0,4 millimetri e porosità del venti per cento, misurata per intrusione di mercurio.

| Grandezza misurata | Valore |
|---|---|
| differenza di potenziale a circuito aperto | 198 mV |
| valore previsto dalla differenza di pH | 224 mV |
| rapporto | 88 % |
| corrente di cortocircuito | 14 µA/cm² |
| resistenza interna | 2,4 kΩ·cm² |

La differenza fra potenziale misurato e previsto, del dodici per cento, misura la permeabilità del disco ai protoni, analogamente a quanto le misure in posto hanno trovato per le pareti naturali.

La corrente di cortocircuito è la grandezza che interessa all'ipotesi dei gradienti: quattordici microampere per centimetro quadrato corrispondono a un flusso di elettroni di

$$\frac{14\times10^{-6}}{96\,485} = 1{,}45\times10^{-10} \ \text{mol/(cm}^2 \cdot \text{s)} ,$$

cioè, su un'ora e su un centimetro quadrato, mezzo micromole di elettroni.

Poiché la riduzione dell'anidride carbonica a formiato richiede due elettroni, quel flusso basterebbe a produrre un quarto di micromole di formiato per centimetro quadrato all'ora.

Il confronto con il formiato misurato nella camera acida, 0,04 micromoli per centimetro quadrato all'ora, dà un'efficienza del sedici per cento: la maggior parte degli elettroni finisce nella riduzione di altro, soprattutto dell'acqua a idrogeno.

Watanabe considera questo il dato più utile dell'apparecchio, perché quantifica la selettività del processo invece di limitarsi a mostrarne l'esistenza.

## Domande {#esercizi}

::: esercizio L'energia del gradiente [base]
Quanta energia fornisce una mole di protoni che attraversa una parete fra pH 10 e pH 6,5, a 25 gradi?
>>> soluzione
$5{,}71 \times 3{,}5 = 20{,}0$ chilojoule per mole, cioè l'ordine di grandezza della soglia minima utilizzabile da una cellula.
:::

::: esercizio Perché il pH alto aiuta [medio]
Perché l'idrogeno riduce meglio l'anidride carbonica a pH 10 che a pH 7?
>>> soluzione
Perché il potenziale della coppia fra ioni idrogeno e idrogeno molecolare scende di 59 millivolt per unità di pH, quindi passa da meno 0,41 a meno 0,59 volt. L'idrogeno diventa un riducente più forte, e la differenza con la coppia dell'anidride carbonica, ferma attorno a meno 0,43 volt, diventa favorevole di 160 millivolt.
:::

::: esercizio Il problema dell'ATP sintasi [avanzato]
L'universalità dell'ATP sintasi è insieme un argomento a favore e un problema per l'ipotesi dei camini. Spiegare entrambi gli aspetti.
>>> soluzione
È un argomento a favore perché mostra che il meccanismo chemiosmotico precede la divergenza fra batteri e archei, quindi risale all'ultimo antenato comune: la vita era già costruita attorno a gradienti di protoni quando i due domini si separarono, e questo suggerisce che i gradienti siano stati disponibili fin dall'origine.
:::
