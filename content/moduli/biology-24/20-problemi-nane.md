---
id: m20
titolo: Problemi sulle nane rosse e sui loro pianeti
sottotitolo: Quattordici esercizi sui dati del censimento
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: terza legge di Keplero; periodo orbitale; zona abitabile; massa stellare; luminosità; rotazione sincrona; tempo di sincronizzazione; perdita atmosferica; fuga idrodinamica; brillamento
fonti: registro delle nane di {{colonia}}; M. Gillon et al., Seven temperate terrestrial planets around the nearby ultracool dwarf star TRAPPIST-1, Nature, 2017; Libro della galassia, capitolo «Abitabilità attorno alle nane rosse», sezione Esercizi
c-gr: g/9.81
---

Il relitto del modulo di discesa, conservato dove si è posato accanto al cratere, ospita la postazione di calcolo del programma, e i dati di questi problemi provengono dal registro tenuto lì.

## Dati di riferimento {#dati}

| Grandezza | Valore |
|---|---|
| massa di TRAPPIST-1 | 0,090 masse solari |
| luminosità di TRAPPIST-1 | 0,00055 luminosità solari |
| raggio di TRAPPIST-1 | 0,119 raggi solari |
| massa di Proxima Centauri | 0,122 masse solari |
| luminosità di Proxima Centauri | 0,0016 luminosità solari |
| semiasse di Proxima b | 0,0485 unità astronomiche |

Le prime tre righe servono ai problemi su TRAPPIST-1 e le altre a quelli su Proxima Centauri.

| Relazione | Espressione |
|---|---|
| terza legge di Keplero | $P=365{,}25\sqrt{a^3/M}$ giorni |
| flusso in unità terrestri | $S/S_\oplus=L/a^2$ |
| distanza di un limite | $a=\sqrt{L/S_{eff}}$ |
| tempo di sincronizzazione relativo | $a^6/M^2$ |
| profondità del transito | $(R_p/R_\ast)^2$ |
| perdita per fuga idrodinamica | $\dot M=\eta\pi FR^3/(GM)$ |

Le sei righe coprono tutti i conti di questo modulo, e il registro delle nane raccomanda di verificare le unità prima di ogni sostituzione.

## Costanti e riferimenti {#costanti}

| Costante | Valore |
|---|---|
| raggio solare | 6,957×10⁸ metri |
| raggio terrestre | 6,371×10⁶ metri |
| massa terrestre | 5,97×10²⁴ chilogrammi |
| costante gravitazionale | 6,674×10⁻¹¹ unità del sistema internazionale |
| flusso ultravioletto estremo alla Terra | 0,0046 watt al metro quadrato |
| flussi efficaci dei limiti conservativi | 1,107 e 0,356 |

Le ultime due righe servono ai problemi sulla perdita atmosferica e sulla zona abitabile, e il registro annota che i flussi efficaci sono gli stessi usati nel capitolo sulla zona abitabile.

## Metodo di risoluzione {#metodo}

| Passo | Contenuto |
|---|---|
| individuare la grandezza richiesta | con la sua unità |
| scegliere la relazione | fra le sei della tabella |
| verificare le unità | in particolare masse e distanze |
| sostituire e calcolare | con tre cifre significative |
| confrontare con il valore misurato | dove la tabella lo riporta |

Il secondo passo decide il resto del problema, e il registro delle nane raccomanda di scriverlo esplicitamente prima di sostituire.

| Errore ricorrente | Effetto |
|---|---|
| massa stellare in chilogrammi nella forma pratica di Keplero | risultato sbagliato di un fattore enorme |
| distanza in chilometri invece che in unità astronomiche | lo stesso |
| raggio del pianeta confuso con quello della stella | profondità del transito sbagliata |
| flusso totale confuso con flusso ultravioletto | perdita atmosferica sbagliata di ordini di grandezza |

L'ultima riga è l'errore specifico di questo capitolo, e il registro annota che le due grandezze differiscono di un fattore trecentomila per il Sole e di molto meno per una nana rossa.

## Esercizi {#esercizi}

::: esercizio Il periodo di TRAPPIST-1e [base]
Calcola il periodo orbitale del pianeta e, con semiasse 0,02925 unità astronomiche.
>>> soluzione
$P=365{,}25\sqrt{0{,}02925^3/0{,}090}=365{,}25\cdot0{,}01667=6{,}09$ giorni.
:::

::: esercizio Il flusso di Proxima b [base]
Calcola il flusso che Proxima b riceve, in unità terrestri.
>>> soluzione
$S/S_\oplus=0{,}0016/0{,}0485^2=0{,}0016/0{,}002352=0{,}68$.
:::

::: esercizio La zona abitabile di TRAPPIST-1 [base]
Calcola i limiti conservativi della zona abitabile di TRAPPIST-1.
>>> soluzione
$a_\text{int}=\sqrt{0{,}00055/1{,}107}=0{,}0223$ e $a_\text{est}=\sqrt{0{,}00055/0{,}356}=0{,}0393$ unità astronomiche.
:::

::: esercizio La profondità del transito [base]
Calcola la profondità del transito di un pianeta di raggio terrestre davanti a TRAPPIST-1.
>>> soluzione
$(6{,}371\times10^{6}/(0{,}119\cdot6{,}957\times10^{8}))^2=(0{,}0770)^2=0{,}00592$, cioè lo 0,59 per cento.
:::

::: esercizio Il tempo di sincronizzazione [base]
Calcola il tempo di sincronizzazione di Proxima b relativo a quello terrestre.
>>> soluzione
$a^6/M^2=0{,}0485^6/0{,}122^2=1{,}30\times10^{-8}/0{,}01488=8{,}7\times10^{-7}$: circa un milione di volte più rapido.
:::

::: esercizio Il periodo al bordo esterno [medio]
Calcola il periodo orbitale al bordo esterno conservativo di TRAPPIST-1.
>>> soluzione
Con $a=0{,}0393$: $P=365{,}25\sqrt{0{,}0393^3/0{,}090}=9{,}5$ giorni.
:::

::: esercizio Una nana rossa intermedia [medio]
Una nana rossa ha 0,15 masse solari e luminosità 0,0035 solari. Calcola il bordo interno conservativo e il periodo corrispondente.
>>> soluzione
$a=\sqrt{0{,}0035/1{,}107}=0{,}0562$ unità astronomiche, quindi $P=365{,}25\sqrt{0{,}0562^3/0{,}15}=12{,}6$ giorni.
:::

::: esercizio La perdita atmosferica [medio]
Calcola la perdita per fuga idrodinamica di un pianeta terrestre che riceve trenta volte l'ultravioletto estremo terrestre, con efficienza 0,1.
>>> soluzione
$\dot M=0{,}1\cdot\pi\cdot(30\cdot0{,}0046)\cdot(6{,}37\times10^{6})^3/(6{,}674\times10^{-11}\cdot5{,}97\times10^{24})=2{,}8\times10^{4}$ chilogrammi al secondo.
:::

::: esercizio Il numero di transiti [medio]
Quanti transiti di TRAPPIST-1e si osservano in un anno terrestre?
>>> soluzione
$365{,}25/6{,}09=60$ transiti, contro l'unico transito annuale di un pianeta a una unità astronomica da una stella come il Sole.
:::

::: esercizio La frequenza dei superbrillamenti [medio]
Con 5,0 superbrillamenti per stella e per anno, calcola l'intervallo medio fra due eventi.
>>> soluzione
$365{,}25/5{,}0=73$ giorni.
:::

::: esercizio Il confronto fra le soglie [avanzato]
Perché le nane rosse sono sovrarappresentate fra i pianeti noti e sottorappresentate fra le stelle note?
>>> soluzione
Perché i due elenchi hanno soglie diverse che dipendono dalla stessa grandezza. Le stelle visibili sono limitate dalla luminosità apparente: una stella mille volte meno luminosa del Sole si rileva su un volume trentaduemila volte minore. I pianeti sono limitati dall'ampiezza del transito, che va come l'inverso del quadrato del raggio stellare: davanti a TRAPPIST-1 un pianeta terrestre produce un transito settantuno volte più profondo che davanti al Sole. Lo stesso raggio piccolo penalizza la stella in un caso e la premia nell'altro.
:::

::: esercizio Il tempo di sincronizzazione e la massa [avanzato]
Spiega perché il tempo di sincronizzazione dipende dalla massa stellare attraverso due vie opposte.
>>> soluzione
La proporzionalità ad $a^6/M^2$ contiene la massa due volte. Al denominatore, una stella più massiccia esercita maree più intense e accorcia il tempo. Attraverso il semiasse, il bordo della zona sta a $\sqrt{L/S_{eff}}$ e per le stelle piccole la luminosità va come $M^{2{,}5}$, quindi il semiasse va come $M^{1{,}25}$ e la sua sesta potenza come $M^{7{,}5}$. Il risultato va come $M^{5{,}5}$: la distanza prevale sulle maree, e una stella più massiccia sincronizza i propri pianeti abitabili molto più lentamente.
:::

::: esercizio Il paradosso del flusso [avanzato]
Proxima b riceve 0,68 volte il flusso terrestre e circa 250 volte i raggi X. Spiega come sia possibile.
>>> soluzione
Perché le due grandezze dipendono da fattori diversi. Il flusso totale è la luminosità bolometrica diviso il quadrato della distanza: per Proxima b il primo fattore vale 0,0016 e il secondo 0,0024, quindi quasi si compensano. La luminosità in raggi X segue l'attività magnetica, che nelle nane rosse resta elevata per miliardi di anni e vale una frazione della luminosità totale molto maggiore che nel Sole. Quella frazione maggiore, con la stessa riduzione di distanza, dà duecentocinquanta volte i raggi X a parità di flusso totale.
:::

::: esercizio La presequenza e la zona abitabile [avanzato]
Perché un pianeta oggi nella zona abitabile di una nana rossa vi è entrato già asciutto?
>>> soluzione
Perché la stella era molto più luminosa nella fase di presequenza principale, che per una nana rossa piccola dura centinaia di milioni di anni. La zona abitabile stava allora più lontana, quindi il pianeta era dentro il bordo interno e riceveva un flusso da serra fuggitiva. Il vapore raggiungeva l'alta atmosfera, veniva dissociato dall'ultravioletto estremo, fino a trecento volte il valore terrestre, e l'idrogeno sfuggiva. Il conto dà 1,9 oceani perduti con efficienza 0,1: il pianeta entra nella zona asciutto, e l'unico recupero concepibile è un rifornimento tardivo da corpi ghiacciati.
:::
