---
id: m03
titolo: La soglia, la crescita e la divisione
sottotitolo: Concentrazione micellare critica e vescicole che si moltiplicano
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: concentrazione micellare critica; acidi grassi; fosfolipidi; vescicola; crescita e divisione delle vescicole; protocellula
fonti: I. A. Chen, P. Walde, From Self-Assembled Vesicles to Protocells, Cold Spring Harbor Perspectives in Biology 2 (2010) a002170; I. A. Chen, J. W. Szostak, Membrane Growth Can Generate a Transmembrane pH Gradient in Fatty Acid Vesicles, PNAS 101 (2004) 7965-7970; P. Walde, Surfactant Assemblies and Their Various Possible Roles for the Origin(s) of Life, Origins of Life and Evolution of Biospheres 36 (2006) 109-150; J. N. Israelachvili, Intermolecular and Surface Forces, 3ª edizione, Academic Press, 2011, capitoli 19 e 20; Libro della galassia, capitolo «Membrane e protocellule», sezioni «Micelle, doppi strati e vescicole» e «Crescere e dividersi senza proteine»
---

## La soglia {#soglia}

Le molecole anfifiliche in acqua si comportano in due modi diversi, a seconda della concentrazione.

Sotto una certa soglia restano disciolte una per una. Sopra, formano aggregati, e la concentrazione delle molecole libere resta costante al valore di soglia: tutto quello che si aggiunge va negli aggregati.

La soglia si chiama concentrazione micellare critica, e si abbrevia in cmc.

Il comportamento si misura facilmente, perché molte proprietà della soluzione cambiano bruscamente alla soglia: la tensione superficiale smette di calare, la conducibilità cambia pendenza, la diffusione della luce aumenta.

::: figura libro-aggregazione
{"w":580,"h":305,"items":[{"t":"axes","o":[70,270],"x":[480,"totale (mM)"],"y":[250,"concentrazione (mM)"],"sx":5.6,"sy":5.6,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"]],"yt":[[0,"0"],[20,"20"],[40,"40"]]},{"t":"plot","o":[70,270],"sx":5.6,"sy":5.6,"pts":[[0,0],[20,20],[65,20]],"c":"force2","w":2.4},{"t":"plot","o":[70,270],"sx":5.6,"sy":5.6,"pts":[[0,0],[20,0],[65,45]],"c":"force3","w":2.4},{"t":"text","p":[361.2,140.8],"s":"monomeri liberi","c":"force2","size":12},{"t":"text","p":[375.6,68.4],"s":"in vescicole","c":"force3","size":12,"a":"end"},{"t":"line","p":[182.0,270.0,182.0,79.6],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[188.0,102.0],"s":"concentrazione","c":"muted","size":11,"a":"start"},{"t":"text","p":[188.0,118.0],"s":"critica","c":"muted","size":11,"a":"start"}]}
---
Modello semplificato dell'aggregazione per un anfifilo con concentrazione critica di $20\un{mM}$. Fino alla soglia le molecole restano libere; oltre la soglia la concentrazione dei monomeri resta fissa e l'eccesso entra nelle vescicole. Diluendo la soluzione sotto la soglia, le vescicole si sciolgono.
:::

## Da che cosa dipende {#dipende}

La concentrazione critica dipende soprattutto dalla lunghezza della coda, e la dipendenza è esponenziale.

| Acido grasso | Carboni | cmc (mmol/L) |
|---|---|---|
| acido ottanoico | 8 | 340 |
| acido decanoico | 10 | 43 |
| acido dodecanoico | 12 | 5,4 |
| acido tetradecanoico | 14 | 0,69 |
| acido esadecanoico | 16 | 0,086 |
| acido oleico | 18, insaturo | 0,02 |

Ogni due carboni in più la concentrazione critica si divide per circa otto, cioè cala di un fattore 2,8 per carbonio.

La regolarità ha una spiegazione termodinamica. L'energia libera di trasferimento di un gruppo metilenico dall'acqua all'interno dell'aggregato vale circa −3,1 chilojoule per mole, e il rapporto fra due concentrazioni critiche successive vale

$$\frac{\mathrm{cmc}_{n+1}}{\mathrm{cmc}_n} = e^{\Delta G/RT} = e^{-3100/(8{,}314 \times 298)} = 0{,}29 ,$$

cioè una riduzione a poco meno di un terzo per carbonio, in accordo con la tabella entro il venti per cento.

## Perché la lunghezza conta tanto {#lunghezza}

La conseguenza pratica è grande.

Una molecola con otto carboni forma aggregati soltanto a concentrazioni di centinaia di millimoli per litro, che in un ambiente naturale sono rarissime.

Una molecola con sedici carboni li forma a 0,086 millimoli per litro, che sono concentrazioni plausibili.

La prima vescicola, quindi, richiedeva molecole abbastanza lunghe, e la domanda su come si formassero è il tema del capitolo sulla sintesi prebiotica.

## Il problema del pH {#ph}

Gli acidi grassi hanno una complicazione che i fosfolipidi non hanno.

Il gruppo carbossilico può essere protonato, cioè neutro, oppure dissociato, cioè carico negativamente, e la proporzione dipende dal pH.

Le vescicole di acidi grassi si formano soltanto quando le due forme sono presenti in proporzioni simili, perché la forma neutra e quella carica formano un legame a idrogeno fra loro che stabilizza il doppio strato.

La condizione si verifica attorno al pH uguale al pKa apparente, che per gli acidi grassi in aggregato vale fra 7 e 9, molto più alto del pKa della molecola isolata, che vale 4,8.

| pH | Forma prevalente | Aggregato |
|---|---|---|
| sotto 6 | neutra | gocce oleose, nessuna vescicola |
| 7 - 9 | mista | vescicole stabili |
| sopra 10 | carica | micelle |

La finestra di pH è stretta, ed è uno dei vincoli più severi sull'ambiente in cui le prime membrane possono essersi formate.

Le sorgenti di {{pianeta}} hanno pH fra 7,9 e 9,4, cioè proprio dentro o al bordo della finestra, e questa coincidenza è il motivo per cui le pozze producono vescicole.

## La crescita {#crescita}

Una vescicola immersa in una soluzione che contiene molecole anfifiliche libere le incorpora, e la superficie cresce.

La velocità dipende dalla differenza fra la concentrazione libera e quella critica. Finché la soluzione è sopra la soglia, le molecole si aggiungono.

Il punto interessante, scoperto dal gruppo di Jack Szostak nei primi anni duemila, è che la crescita è competitiva.

Due vescicole in una stessa soluzione crescono entrambe, e una vescicola contenente un polimero al proprio interno cresce a spese delle altre.

Il meccanismo è osmotico: il polimero intrappolato esercita pressione osmotica, la vescicola si gonfia, la membrana si tende, e una membrana tesa incorpora molecole più in fretta di una rilassata.

Il risultato è una forma elementare di competizione fra strutture che nessuno direbbe vive: la vescicola con più contenuto cresce di più, prendendo materiale alle altre.

::: figura libro-competizione
{"w":600,"h":195,"items":[{"t":"circle","p":[90,95,38],"c":"body"},{"t":"poly","pts":[[128.0,95.0],[127.5,100.9],[126.1,106.7],[123.9,112.3],[120.7,117.3],[116.9,121.9],[112.3,125.7],[107.3,128.9],[101.7,131.1],[95.9,132.5],[90.0,133.0],[84.1,132.5],[78.3,131.1],[72.7,128.9],[67.7,125.7],[63.1,121.9],[59.3,117.3],[56.1,112.3],[53.9,106.7],[52.5,100.9],[52.0,95.0],[52.5,89.1],[53.9,83.3],[56.1,77.7],[59.3,72.7],[63.1,68.1],[67.7,64.3],[72.7,61.1],[78.3,58.9],[84.1,57.5],[90.0,57.0],[95.9,57.5],[101.7,58.9],[107.3,61.1],[112.3,64.3],[116.9,68.1],[120.7,72.7],[123.9,77.7],[126.1,83.3],[127.5,89.1]],"c":"force2","w":3,"close":true},{"t":"circle","p":[100.2,117.2,2.6],"c":"force"},{"t":"circle","p":[83.2,106.5,2.6],"c":"force"},{"t":"circle","p":[69.0,96.4,2.6],"c":"force"},{"t":"circle","p":[69.9,97.6,2.6],"c":"force"},{"t":"circle","p":[88.6,110.1,2.6],"c":"force"},{"t":"circle","p":[83.9,79.0,2.6],"c":"force"},{"t":"circle","p":[77.9,71.3,2.6],"c":"force"},{"t":"circle","p":[109.4,73.3,2.6],"c":"force"},{"t":"circle","p":[91.4,109.5,2.6],"c":"force"},{"t":"circle","p":[87.8,72.3,2.6],"c":"force"},{"t":"circle","p":[97.4,118.6,2.6],"c":"force"},{"t":"circle","p":[109.2,75.4,2.6],"c":"force"},{"t":"circle","p":[93.5,111.0,2.6],"c":"force"},{"t":"circle","p":[119.6,96.2,2.6],"c":"force"},{"t":"circle","p":[94.7,120.1,2.6],"c":"force"},{"t":"circle","p":[67.5,89.5,2.6],"c":"force"},{"t":"circle","p":[63.1,90.4,2.6],"c":"force"},{"t":"circle","p":[76.6,85.3,2.6],"c":"force"},{"t":"circle","p":[200,95,38],"c":"body"},{"t":"poly","pts":[[238.0,95.0],[237.5,100.9],[236.1,106.7],[233.9,112.3],[230.7,117.3],[226.9,121.9],[222.3,125.7],[217.3,128.9],[211.7,131.1],[205.9,132.5],[200.0,133.0],[194.1,132.5],[188.3,131.1],[182.7,128.9],[177.7,125.7],[173.1,121.9],[169.3,117.3],[166.1,112.3],[163.9,106.7],[162.5,100.9],[162.0,95.0],[162.5,89.1],[163.9,83.3],[166.1,77.7],[169.3,72.7],[173.1,68.1],[177.7,64.3],[182.7,61.1],[188.3,58.9],[194.1,57.5],[200.0,57.0],[205.9,57.5],[211.7,58.9],[217.3,61.1],[222.3,64.3],[226.9,68.1],[230.7,72.7],[233.9,77.7],[236.1,83.3],[237.5,89.1]],"c":"force2","w":3,"close":true},{"t":"text","p":[90,160],"s":"con RNA","c":"ax","size":12},{"t":"text","p":[200,160],"s":"vuota","c":"ax","size":12},{"t":"text","p":[90,178],"s":"membrana tesa","c":"muted","size":11},{"t":"text","p":[200,178],"s":"membrana rilassata","c":"muted","size":11},{"t":"arrow","p":[255,95,325,95],"c":"ax","w":2,"head":9},{"t":"text","p":[290,80],"s":"acidi grassi","c":"muted","size":11},{"t":"text","p":[290,118],"s":"migrano","c":"muted","size":11},{"t":"circle","p":[415,95,46],"c":"body"},{"t":"poly","pts":[[461.0,95.0],[460.4,102.2],[458.7,109.2],[456.0,115.9],[452.2,122.0],[447.5,127.5],[442.0,132.2],[435.9,136.0],[429.2,138.7],[422.2,140.4],[415.0,141.0],[407.8,140.4],[400.8,138.7],[394.1,136.0],[388.0,132.2],[382.5,127.5],[377.8,122.0],[374.0,115.9],[371.3,109.2],[369.6,102.2],[369.0,95.0],[369.6,87.8],[371.3,80.8],[374.0,74.1],[377.8,68.0],[382.5,62.5],[388.0,57.8],[394.1,54.0],[400.8,51.3],[407.8,49.6],[415.0,49.0],[422.2,49.6],[429.2,51.3],[435.9,54.0],[442.0,57.8],[447.5,62.5],[452.2,68.0],[456.0,74.1],[458.7,80.8],[460.4,87.8]],"c":"force2","w":3,"close":true},{"t":"circle","p":[427.9,123.1,2.6],"c":"force"},{"t":"circle","p":[406.4,109.6,2.6],"c":"force"},{"t":"circle","p":[388.3,96.8,2.6],"c":"force"},{"t":"circle","p":[389.5,98.3,2.6],"c":"force"},{"t":"circle","p":[413.3,114.1,2.6],"c":"force"},{"t":"circle","p":[407.3,74.8,2.6],"c":"force"},{"t":"circle","p":[399.7,65.0,2.6],"c":"force"},{"t":"circle","p":[439.6,67.5,2.6],"c":"force"},{"t":"circle","p":[416.8,113.4,2.6],"c":"force"},{"t":"circle","p":[412.3,66.3,2.6],"c":"force"},{"t":"circle","p":[424.3,124.9,2.6],"c":"force"},{"t":"circle","p":[439.3,70.2,2.6],"c":"force"},{"t":"circle","p":[419.4,115.3,2.6],"c":"force"},{"t":"circle","p":[452.5,96.6,2.6],"c":"force"},{"t":"circle","p":[421.0,126.8,2.6],"c":"force"},{"t":"circle","p":[386.6,88.1,2.6],"c":"force"},{"t":"circle","p":[381.0,89.2,2.6],"c":"force"},{"t":"circle","p":[398.1,82.7,2.6],"c":"force"},{"t":"circle","p":[530,95,31],"c":"body"},{"t":"poly","pts":[[561.0,95.0],[560.6,99.8],[559.5,104.6],[557.6,109.1],[555.1,113.2],[551.9,116.9],[548.2,120.1],[544.1,122.6],[539.6,124.5],[534.8,125.6],[530.0,126.0],[525.2,125.6],[520.4,124.5],[515.9,122.6],[511.8,120.1],[508.1,116.9],[504.9,113.2],[502.4,109.1],[500.5,104.6],[499.4,99.8],[499.0,95.0],[499.4,90.2],[500.5,85.4],[502.4,80.9],[504.9,76.8],[508.1,73.1],[511.8,69.9],[515.9,67.4],[520.4,65.5],[525.2,64.4],[530.0,64.0],[534.8,64.4],[539.6,65.5],[544.1,67.4],[548.2,69.9],[551.9,73.1],[555.1,76.8],[557.6,80.9],[559.5,85.4],[560.6,90.2]],"c":"force2","w":3,"close":true},{"t":"text","p":[415,160],"s":"cresce","c":"ax","size":12},{"t":"text","p":[530,160],"s":"si restringe","c":"ax","size":12}]}
---
Competizione fra protocellule. Una vescicola che contiene RNA concentrato è gonfiata dalla pressione osmotica e ha la membrana tesa; gli acidi grassi si spostano dalle vescicole rilassate a quelle tese, che crescono. Una protocellula con un genoma che si copia più in fretta accumulerebbe più RNA e crescerebbe a spese delle vicine.
:::

## La divisione {#divisione}

Una vescicola che cresce diventa instabile e si divide, e i meccanismi noti sono tre.

**La divisione per estrusione.** Forzando la sospensione attraverso pori stretti, le vescicole grandi si rompono in più piccole. In natura corrisponde al passaggio attraverso roccia porosa.

**La divisione per filamento.** Una vescicola che cresce rapidamente si allunga in un filamento sottile, che si frammenta al minimo disturbo. Il meccanismo è stato osservato in laboratorio e richiede una crescita rapida della superficie rispetto al volume.

**La divisione per sgonfiamento e rigonfiamento.** Cicli di essiccamento e reidratazione frammentano e riformano le vescicole, intrappolando contenuto nuovo a ogni ciclo.

Il terzo meccanismo è quello che il modulo sul caso osserva nelle pozze, perché il bordo del terrazzo si essicca e si riempie a ogni ciclo giornaliero, che qui dura {{dayH|1}} ore.

## Che cosa manca ancora {#manca}

Una vescicola che cresce, si divide e compete non è una protocellula completa, e mancano tre cose.

**L'ereditarietà.** La divisione distribuisce il contenuto a caso, quindi le figlie non somigliano alla madre in modo sistematico.

**Il metabolismo.** La crescita usa materiale già pronto nell'ambiente, invece di costruirlo.

**L'accoppiamento.** Perché la selezione agisca, il contenuto deve influenzare la crescita, e la crescita deve replicare il contenuto. Il legame esiste in una direzione sola.

Il capitolo sul mondo a RNA affronta i tre punti, e la combinazione di una vescicola con un replicatore interno è il modello corrente di protocellula.

## Che cosa succede mescolando molecole diverse {#miscele}

Gli esperimenti usano molecole pure e gli ambienti naturali contengono miscele, quindi vale la pena di sapere che cosa cambi.

Una miscela di anfifili forma aggregati a una concentrazione critica intermedia fra quelle dei componenti, e la regola è una media armonica pesata sulle frazioni molari:

$$\frac{1}{\mathrm{cmc}_{\text{mix}}} = \sum_i \frac{x_i}{\mathrm{cmc}_i} .$$

La relazione ha una conseguenza controintuitiva: una piccola frazione di una molecola con concentrazione critica molto bassa abbassa moltissimo quella della miscela.

Con il dieci per cento di acido esadecanoico, cmc 0,086 millimoli per litro, nel novanta per cento di acido decanoico, cmc 43, si ottiene

$$\frac{1}{\mathrm{cmc}} = \frac{0{,}90}{43} + \frac{0{,}10}{0{,}086} = 0{,}0209 + 1{,}163 = 1{,}184 ,$$

cioè una concentrazione critica di 0,84 millimoli per litro, cinquanta volte minore di quella del componente prevalente.

Il risultato spiega perché gli ambienti naturali formino vescicole a concentrazioni molto più basse di quelle previste dai componenti principali.

Le pozze di {{pianeta}} contengono acidi grassi da otto a sedici carboni, e la concentrazione critica misurata, 2,1 millimoli per litro, è molto minore di quella dei componenti più abbondanti, che hanno dieci o dodici carboni.

## Gli additivi che stabilizzano {#additivi}

Alcune molecole migliorano le membrane di acidi grassi senza formarne di proprie, e il loro ruolo è stato studiato perché potrebbero aver facilitato il passaggio alle membrane moderne.

**Gli alcoli grassi.** Una catena identica a quella dell'acido grasso con un gruppo alcolico al posto del carbossile. Mescolati in rapporto uno a due, allargano la finestra di pH e abbassano la permeabilità agli ioni di un fattore dieci.

**I glicerolo-monoesteri.** Una coda sola legata al glicerolo, cioè un fosfolipide con una coda e senza fosfato. Rendono le vescicole stabili anche in presenza di magnesio fino a 10 millimoli per litro.

**Gli idrocarburi policiclici.** Molecole rigide che si inseriscono fra le code, come il colesterolo nelle membrane animali. Riducono la permeabilità e la fluidità insieme.

| Additivo | Effetto sulla finestra di pH | Effetto sulla permeabilità agli ioni | Tolleranza al magnesio |
|---|---|---|---|
| nessuno | 7,0 - 9,0 | riferimento | 2 mmol/L |
| alcol grasso, 33 % | 6,0 - 10,5 | ÷10 | 4 mmol/L |
| monoestere, 25 % | 6,5 - 10,0 | ÷4 | 10 mmol/L |
| policiclico, 10 % | invariata | ÷6 | invariata |

La riga del monoestere è quella che il quaderno dei confini considera più interessante, perché quelle molecole si formano spontaneamente dalla reazione fra un acido grasso e il glicerolo nella fase secca di un ciclo di essiccamento.

Il ciclo della sorgente, quindi, produce da solo gli additivi che rendono migliori le proprie vescicole, e questa è una forma elementare di miglioramento progressivo che non richiede nulla di vivo.

## Il ciclo di vita di una vescicola in laboratorio {#ciclo}

Il reparto di Marisol Ocampo segue le vescicole dalla formazione alla scomparsa, e il ciclo osservato ha cinque fasi, con tempi caratteristici misurati.

| Fase | Tempo caratteristico | Che cosa succede |
|---|---|---|
| nucleazione | millisecondi | si formano aggregati instabili |
| crescita | secondi | gli aggregati incorporano molecole libere |
| chiusura | secondi | i fogli si chiudono in vescicole |
| maturazione | minuti-ore | le vescicole piccole si fondono, la distribuzione si allarga |
| decadimento | ore-giorni | perdita del contenuto, fusione, idrolisi |

La fase di maturazione merita attenzione perché nessuno la prevede.

Una sospensione appena preparata contiene vescicole piccole e numerose; dopo qualche ora contiene vescicole grandi e meno numerose, con la stessa massa complessiva.

Il fenomeno si chiama maturazione di Ostwald e ha la stessa causa in molti sistemi: le strutture piccole hanno una curvatura maggiore, quindi una solubilità maggiore delle molecole che le compongono, e si sciolgono alimentando quelle grandi.

La velocità del processo dipende dalla concentrazione di molecole libere, che per gli acidi grassi è alta, quindi la maturazione è rapida: una sospensione raddoppia il raggio medio in circa quattro ore.

Per i fosfolipidi, la cui concentrazione libera è milioni di volte minore, la maturazione richiede mesi, e le sospensioni restano stabili.

## Il collegamento con il ciclo naturale {#naturale}

La maturazione è un problema per gli esperimenti e un vantaggio per il ciclo naturale delle pozze.

In una pozza che si essicca, la maturazione porta le vescicole verso dimensioni maggiori, quindi verso volumi interni maggiori, prima che l'essiccamento le fonda in strati lamellari.

Al riempimento, i frammenti degli strati formano vescicole piccole, e il ciclo ricomincia.

Il risultato è un'oscillazione fra due stati, piccole e numerose dopo la reidratazione, grandi e poche prima dell'essiccamento, con un periodo pari al giorno locale di {{dayH|1}} ore.

Anselm Weiss ha misurato l'oscillazione per sei cicli consecutivi, e il raggio medio varia fra 0,8 e 3,4 micrometri con una regolarità che il quaderno dei confini definisce sorprendente per un sistema senza regolazione.

## Domande {#esercizi}

::: esercizio La soglia [base]
Che cosa succede aggiungendo molecole anfifiliche a una soluzione già sopra la concentrazione critica?
>>> soluzione
La concentrazione delle molecole libere resta costante al valore di soglia, e tutto quello che si aggiunge finisce negli aggregati.
:::

::: esercizio Il fattore per carbonio [avanzato]
Perché la concentrazione critica si riduce a circa un terzo per ogni carbonio aggiunto?
>>> soluzione
Perché l'energia libera di trasferimento di un gruppo metilenico dall'acqua all'aggregato vale circa −3,1 kJ/mol, e il rapporto fra concentrazioni critiche successive vale $e^{\Delta G/RT} = 0{,}29$.
:::

::: esercizio La finestra di pH [avanzato]
Perché le vescicole di acidi grassi esistono soltanto in un intervallo di pH stretto?
>>> soluzione
Perché richiedono proporzioni simili della forma neutra e di quella carica, che formano fra loro un legame a idrogeno stabilizzante. Sotto il pKa apparente prevale la forma neutra e si formano gocce; sopra prevale quella carica e si formano micelle.
:::

::: esercizio La competizione osmotica [avanzato]
Perché una vescicola con un polimero all'interno cresce a spese delle altre?
>>> soluzione
Perché il polimero esercita pressione osmotica, la vescicola si gonfia e la membrana si tende. Una membrana tesa incorpora molecole anfifiliche più in fretta, quindi sottrae materiale alle vescicole rilassate.
:::
