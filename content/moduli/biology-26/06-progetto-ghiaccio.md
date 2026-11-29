---
id: m06
titolo: Il ghiaccio nei crateri che non vedono la stella
sottotitolo: Progettare la ricerca di ghiaccio nelle trappole fredde polari, dalla stima della stabilità alla scelta degli strumenti
tipo: progetto
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: ghiaccio nelle trappole fredde; sublimazione; pressione di vapore ed ebollizione; diagramma di fase dell'acqua
fonti: D. M. Murphy, T. Koop, Quarterly Journal of the Royal Meteorological Society 131 (2005) 1539-1565, per la pressione di vapore del ghiaccio; D. A. Paige e altri, Diviner Lunar Radiometer observations of cold traps in the Moon's south polar region, Science 330 (2010) 479-482; A. Colaprete e altri, Detection of water in the LCROSS ejecta plume, Science 330 (2010) 463-468; D. J. Lawrence e altri, Evidence for water ice near Mercury's north pole from MESSENGER Neutron Spectrometer measurements, Science 339 (2013) 292-296; W. C. Feldman e altri, Fluxes of fast and epithermal neutrons from Lunar Prospector, Science 281 (1998) 1496-1500
c-k: 1.380649e-23
c-mw: 18.015e-3/6.022e23
c-p110: exp(9.550426-5723.265/110+3.53068*ln(110)-0.00728332*110)
c-p150: exp(9.550426-5723.265/150+3.53068*ln(150)-0.00728332*150)
c-p210: exp(9.550426-5723.265/210+3.53068*ln(210)-0.00728332*210)
c-j110: p110*sqrt(mw/(2*3.14159265*k*110))
c-j150: p150*sqrt(mw/(2*3.14159265*k*150))
c-j210: p210*sqrt(mw/(2*3.14159265*k*210))
c-v110: j110/917*3.156e7*1e9*100
c-tl: abs(tilt)
c-v150: j150/917*3.156e7*1000
c-v210: j210/917*3.156e7
---
## La domanda {#domanda}

L'asse di rotazione di {{pianeta}} è quasi perpendicolare al piano dell'orbita: è inclinato di appena {{tl|1}} gradi, contro i 23 della Terra. Il pianeta non ha stagioni, e vicino ai poli la stella resta sempre bassa sull'orizzonte. Il fondo dei crateri polari più profondi, protetto dai bordi, resta sempre senza luce diretta. In quei luoghi la temperatura potrebbe essere bassissima anche se la media del pianeta è di {{Tc|0}} gradi. Il gruppo dell'osservatorio vuole sapere se lì si conserva ghiaccio d'acqua. La risposta conta per la colonia, che avrebbe una riserva d'acqua, e per la scienza, perché il ghiaccio delle trappole fredde conserva l'acqua portata da comete e asteroidi nel corso di miliardi di anni.

Il modulo segue il progetto della misura in quattro fasi: stabilire a quali temperature il ghiaccio può resistere, decidere dove cercarlo, scegliere gli strumenti, stimare le incertezze.

## Prima fase: quando il ghiaccio resiste {#stabilita}

Nel vuoto un blocco di ghiaccio perde molecole dalla superficie senza riprenderne, perché intorno non c'è vapore che le restituisca. La velocità di perdita si stima con la formula di Hertz e Knudsen, che conta quante molecole urtano e lasciano una superficie in equilibrio con il proprio vapore:

$$J = p_\mathrm{v}(T)\,\sqrt{\frac{m}{2\pi k T}} ,$$

dove $J$ è la massa persa per unità di superficie e di tempo, $p_\mathrm{v}$ la pressione di vapore del ghiaccio alla temperatura $T$, $m$ la massa di una molecola d'acqua e $k$ la costante di Boltzmann. La pressione di vapore del ghiaccio diminuisce in modo vertiginoso con la temperatura, e la velocità di perdita la segue.

| Temperatura del ghiaccio | Pressione di vapore (Pa) | Spessore perso |
|---|---|---|
| 210 K, come la media di Marte | {{p210|2}} | circa {{v210|0}} m all'anno |
| 150 K | {{p150}} | circa {{v150|1}} mm all'anno |
| 110 K | {{p110}} | circa {{v110|0}} cm per miliardo di anni |

Il risultato fissa una soglia. A 210 kelvin un deposito di ghiaccio esposto al vuoto sparirebbe in pochi anni; a 150 kelvin perderebbe uno strato di un metro in qualche migliaio di anni; sotto i 110 kelvin resisterebbe per l'intera storia del pianeta. Le trappole fredde capaci di conservare il ghiaccio devono quindi restare sotto i 100-110 kelvin.

## Seconda fase: dove cercare {#dove}

La temperatura del fondo di un cratere in ombra dipende dal calore che riceve. Mancando la luce diretta, il fondo è scaldato soltanto dalla radiazione infrarossa emessa dalle pareti illuminate, dalla luce che esse diffondono e dal calore che sale dall'interno del pianeta. Sulla Luna, che ha un asse inclinato di circa un grado e mezzo, il radiometro Diviner della sonda Lunar Reconnaissance Orbiter ha misurato nel 2010 sul fondo di alcuni crateri polari temperature inferiori a 40 kelvin, fra le più basse del sistema solare.

Per {{pianeta}} la squadra procede in due passi. Con un modello digitale del terreno, ricavato dalle immagini stereo dell'osservatorio e dall'altimetro della sonda, calcola quali zone non vedono mai la stella, tenendo conto della sua altezza massima sull'orizzonte a ogni latitudine. Poi stima la temperatura di quelle zone con un modello termico che somma il calore ricevuto dalle pareti e dal sottosuolo. Le zone con temperatura stimata sotto i 100 kelvin diventano i bersagli della ricerca.

## Terza fase: gli strumenti {#strumenti}

Nessuno strumento da solo dimostra la presenza del ghiaccio. Il progetto ne combina quattro, ciascuno sensibile a una proprietà diversa.

1. **Radiometro termico.** Misura la temperatura della superficie dall'orbita e verifica le previsioni del modello. Dice dove il ghiaccio potrebbe essere stabile, lasciando aperta la questione della sua presenza.
2. **Spettrometro a neutroni.** I raggi cosmici che colpiscono il suolo producono neutroni, che rimbalzano fra i nuclei prima di sfuggire nello spazio. Gli urti con i nuclei di idrogeno, leggeri come i neutroni, li rallentano molto più efficacemente degli urti con nuclei pesanti. Un suolo ricco di idrogeno emette quindi meno neutroni di energia intermedia, detti epitermici. La tecnica ha mostrato nel 1998, con la sonda Lunar Prospector, un eccesso di idrogeno ai poli della Luna, e nel 2013, con la sonda MESSENGER, ghiaccio d'acqua al polo nord di Mercurio. Rileva l'idrogeno fino a circa un metro di profondità, ma da un'orbita alta vede aree larghe decine di chilometri.
3. **Radar.** Il ghiaccio puro riflette le onde radio in modo caratteristico, conservando in parte il verso di rotazione della polarizzazione. Il segnale è però simile a quello delle superfici molto rugose, e va interpretato insieme agli altri dati.
4. **Impattatore.** Nel 2009 la missione LCROSS fece schiantare uno stadio di razzo nel cratere lunare Cabeus, permanentemente in ombra, e osservò la nube di materiale sollevato. Gli spettri mostrarono acqua in quantità pari a qualche per cento della massa del suolo. È una misura diretta, ma distrugge ciò che misura e campiona un solo punto.

La squadra sceglie di partire dai primi due strumenti, che si possono montare su una sonda in orbita polare, e di riservare l'impattatore o una trivella al bersaglio più promettente.

## Quarta fase: le incertezze {#incertezze}

Un progetto di misura deve dire in anticipo quanto sarà affidabile il risultato. Due fonti di incertezza dominano.

La prima è statistica. Lo spettrometro conta neutroni, e come per i crateri l'incertezza di un conteggio $N$ è circa $\sqrt{N}$. Per distinguere una diminuzione del 5% dei neutroni epitermici, servono conteggi abbastanza grandi perché l'incertezza relativa, $1/\sqrt{N}$, sia molto minore del 5%: almeno qualche migliaio di neutroni per ogni zona, cioè molte orbite sopra lo stesso cratere.

La seconda è la diluizione spaziale. Se lo strumento vede un'area di 40 chilometri e il cratere in ombra ne occupa soltanto 10, il segnale del ghiaccio viene mescolato a quello del terreno asciutto intorno. Un cratere con il 30% di ghiaccio nel suolo, che occupi un sedicesimo dell'area vista, produce lo stesso segnale di un'area uniforme con meno del 2%. La misura dall'orbita dà quindi un limite inferiore alla concentrazione nelle trappole fredde, e la concentrazione vera si stima con modelli che tengono conto della geometria.

## Il piano finale {#piano}

Il progetto approvato dall'osservatorio prevede la mappa delle ombre e delle temperature, sei mesi di misure con lo spettrometro a neutroni da un'orbita bassa, per ridurre la diluizione, e una trivella robotica nel cratere che darà il segnale più forte. Il diario del primo equipaggio, in un altro modulo, racconta come andò la perforazione.

## Domande di controllo {#controllo}

::: esercizio Perché proprio i neutroni [base]
Perché i nuclei di idrogeno rallentano i neutroni più dei nuclei di silicio o di ferro?
>>> soluzione
In un urto elastico un neutrone cede più energia a un bersaglio di massa simile alla sua. Il nucleo di idrogeno, un protone, ha quasi la stessa massa del neutrone e ne assorbe una grande frazione dell'energia; un nucleo pesante rimbalza appena e il neutrone conserva quasi tutta la sua energia.
:::

::: esercizio La soglia dei 110 kelvin [medio]
Usa la tabella per spiegare perché un deposito di ghiaccio a 150 K non può essere un residuo di miliardi di anni fa, mentre uno a 110 K può esserlo.
>>> soluzione
A 150 K il ghiaccio perde circa {{v150|1}} mm all'anno, cioè circa un chilometro in qualche milione di anni: un deposito antico sarebbe scomparso. A 110 K perde circa {{v110|0}} cm per miliardo di anni, meno di un metro in tutta la storia del pianeta: un deposito spesso qualche metro sopravvive.
:::

::: esercizio La diluizione [avanzato]
Lo spettrometro vede un'area di 40 km di lato e rileva un segnale equivalente all'1% di ghiaccio uniformemente distribuito. Il cratere in ombra è largo 8 km. Quale concentrazione di ghiaccio nel cratere spiegherebbe il segnale?
>>> soluzione
Il cratere occupa circa $(8/40)^2 = 1/25$ dell'area vista. Se tutto il segnale viene dal cratere, la concentrazione nel cratere è circa $25 \times 1\% = 25\%$, una stima da trattare con prudenza perché dipende dalla forma del cratere e dalla risposta dello strumento.
:::
