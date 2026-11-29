---
id: m10
titolo: La perdita della cupola
sottotitolo: Un caso della colonia sigillata, dove il tempo di una decisione si calcola con un logaritmo
tipo: caso
livello: applica
minuti: 40
luogo: colonia
concetti: equazioni esponenziali; tempo di dimezzamento; numero e e crescita continua; logaritmo naturale; grafici semilogaritmici; fattore di crescita e tasso percentuale
fonti: Matematica di base, dispensa del corso; NASA, International Space Station, procedure di ricerca delle perdite d'aria (rapporti pubblici 2018-2021); i dati della cupola sono di fantasia
c-p0: 101.3
c-pout: pPa/1000
c-p1: 100.8
c-tau: -1/ln((p1-pout)/(p0-pout))
c-thalf: tau*ln(2)
c-t90: -tau*ln((90-pout)/(p0-pout))
c-t70: -tau*ln((70-pout)/(p0-pout))
c-t70d: t70/24
c-rate: (p0-pout)/tau
c-tdet: -tau*ln((p0-0.1-pout)/(p0-pout))*60
c-tau2: tau/2
c-t70b: -tau2*ln((70-pout)/(p0-pout))
---
## L'allarme della notte {#allarme}

La colonia {{colonia}} vive sotto cupole sigillate, perché fuori l'aria del pianeta ha una pressione di appena {{pPa|0}} pascal, troppo poca per respirare e perfino perché l'acqua resti liquida a temperatura ambiente. Dentro le cupole l'aria è mantenuta alla pressione terrestre, circa {{p0|1}} chilopascal. Una notte il sistema di controllo della cupola dei laboratori segnala una lieve diminuzione della pressione: in un'ora è scesa da {{p0|1}} a {{p1|1}} chilopascal. La responsabile di turno, Amira Selassié, deve decidere che cosa fare e con quale urgenza.

Il caso è costruito su un fatto reale: le stazioni spaziali e gli habitat sigillati perdono aria, a volte per microfessure difficili da trovare. Sulla Stazione spaziale internazionale, fra il 2019 e il 2021, gli equipaggi hanno cercato per mesi una piccola perdita, isolando i moduli uno alla volta. Il caso chiede di rispondere a tre domande: quanto tempo resta prima che la situazione diventi pericolosa, quanto presto si poteva accorgersene, e quale strategia scegliere.

## Il modello {#modello}

Attraverso un piccolo foro l'aria esce con una portata che, in prima approssimazione e finché la differenza di pressione è grande, è proporzionale alla differenza fra la pressione interna e quella esterna. Più aria c'è dentro, più velocemente esce. È la condizione della crescita continua con segno negativo, studiata nel terzo capitolo di campo: la differenza di pressione $D = p - p_{\text{fuori}}$ diminuisce in modo esponenziale,

$$D(t) = D_0\, e^{-t/\tau} .$$

Il modello è una semplificazione. Per fori più grandi e differenze di pressione molto alte il flusso dipende dalla pressione in modo diverso, e un'analisi ingegneristica completa usa le leggi dei gas che escono da un ugello. Per una perdita piccola e per stimare l'urgenza, però, il modello esponenziale è adeguato, e ha il vantaggio di dipendere da un solo numero, il tempo caratteristico $\tau$, che si ricava dalla misura.

## Il tempo caratteristico dalla misura {#tau}

In un'ora la differenza di pressione è passata da $D_0 = {{p0|1}} - {{pout|2}}$ a $D_1 = {{p1|1}} - {{pout|2}}$ chilopascal. Dalla legge esponenziale, $D_1/D_0 = e^{-1/\tau}$ con il tempo in ore, e quindi

$$\tau = -\frac{1}{\ln(D_1/D_0)} \approx {{tau|0}} \text{ ore}.$$

Il tempo caratteristico è di circa otto giorni. La differenza di pressione si dimezza ogni $\tau\ln 2 \approx {{thalf|0}}$ ore. All'inizio la cupola perde circa {{rate|2}} chilopascal all'ora, e la perdita rallenta man mano che la pressione scende.

## Quanto tempo resta {#tempo}

Il regolamento della colonia prevede due soglie. Sotto i 90 chilopascal si interrompono le attività che richiedono sforzo fisico e si prepara l'evacuazione; sotto i 70 chilopascal, un valore paragonabile a quello di un'alta montagna terrestre, l'evacuazione è obbligatoria. Il tempo per raggiungere una soglia $p_s$ si trova risolvendo $p_s - p_{\text{fuori}} = D_0 e^{-t/\tau}$:

$$t = -\tau\,\ln\frac{p_s - p_{\text{fuori}}}{D_0} .$$

Con i numeri della cupola, la prima soglia si raggiunge dopo circa {{t90|0}} ore e la seconda dopo circa {{t70|0}} ore, poco più di {{t70d|1}} giorni. La situazione permette di rimandare l'evacuazione e lascia un giorno di tempo prima delle prime restrizioni: abbastanza per cercare la perdita con metodo, troppo poco per rinviare la ricerca.

::: nota La pressione esterna quasi non conta
Nei conti la pressione esterna, {{pout|2}} chilopascal, cambia pochissimo i risultati, perché è un centesimo di quella interna. Su un pianeta con un'atmosfera più densa la differenza di pressione sarebbe minore e la perdita più lenta: per lo stesso foro, una cupola su un pianeta con mezza atmosfera terrestre perderebbe aria circa alla metà della velocità.
:::

## Quanto presto ci si poteva accorgere {#presto}

I sensori della cupola misurano la pressione con una risoluzione di 0,1 chilopascal, e la pressione oscilla di qualche centesimo con la temperatura fra il giorno e la notte. Una diminuzione diventa riconoscibile quando supera la risoluzione. Con il tempo caratteristico trovato, la pressione scende di 0,1 chilopascal in circa

$$t = -\tau\ln\frac{D_0 - 0{,}1}{D_0} \approx {{tdet|0}} \text{ minuti}.$$

Il sistema di controllo poteva dunque segnalare la perdita già dopo un quarto d'ora; l'allarme è arrivato dopo un'ora perché il programma di controllo confronta medie orarie, per non scattare a ogni oscillazione dovuta alla temperatura. È un compromesso tipico dei sistemi di allarme: una soglia troppo sensibile dà falsi allarmi, una troppo prudente ritarda gli allarmi veri. La colonia può migliorarlo correggendo le misure per la temperatura, così da usare medie più brevi.

## Tre strategie {#strategie}

**Strategia A: compensare.** Si aumenta l'immissione di aria dai serbatoi di riserva, in modo da pareggiare la perdita, mentre si cerca il foro. Con una perdita iniziale di circa {{rate|2}} chilopascal all'ora, la riserva deve fornire aria a quella velocità. È la scelta più rapida, ma consuma aria preziosa e non risolve il problema.

**Strategia B: isolare.** Si chiudono le paratie fra i moduli della cupola e si osserva in quale modulo la pressione continua a scendere. Il metodo funziona perché, una volta isolato, il modulo con la perdita ha un volume minore e il suo tempo caratteristico si accorcia: se il modulo contiene metà del volume della cupola, il tempo caratteristico si dimezza a circa {{tau2|0}} ore, e la soglia di evacuazione in quel modulo si raggiunge in {{t70b|0}} ore. La ricerca diventa più veloce, ma il modulo con la perdita va evacuato prima.

**Strategia C: cercare il foro direttamente.** Con rilevatori a ultrasuoni, che sentono il sibilo dell'aria che esce, o con piccole quantità di un gas tracciante, si cerca la perdita in tutta la cupola senza chiudere nulla. È la strategia più efficace se il foro è accessibile, la meno efficace se è nascosto dietro i pannelli.

## La decisione {#decisione}

Amira sceglie una combinazione. Avvia subito la compensazione, per mantenere la pressione sopra i 95 chilopascal mentre si lavora; isola la cupola in due metà per dimezzare la zona di ricerca; manda una squadra con un rilevatore a ultrasuoni nella metà in cui la pressione scende. La perdita viene trovata in quattro ore, in una guarnizione di una finestra del laboratorio di geologia, e chiusa con un sigillante.

Il caso mostra l'uso più pratico dei logaritmi: trasformare la domanda «quanto tempo abbiamo?» in un calcolo. Il modello esponenziale, con un solo parametro misurato in un'ora, ha permesso di stimare le soglie, il tempo di rilevamento e l'effetto dell'isolamento. Nessuna di queste stime è esatta, ma tutte bastano per prendere decisioni ragionevoli in fretta.

## Domande di controllo {#controllo}

::: esercizio Una perdita doppia [medio]
Se la perdita fosse stata doppia, cioè se in un'ora la differenza di pressione si fosse ridotta del doppio, come cambierebbe il tempo per raggiungere la soglia di evacuazione?
>>> soluzione
Una perdita doppia corrisponde a un tempo caratteristico dimezzato. Poiché $t = -\tau\ln((p_s - p_{\text{fuori}})/D_0)$ è proporzionale a $\tau$, anche il tempo per la soglia si dimezza, a circa metà di {{t70|0}} ore.
:::

::: esercizio Perché isolare accelera la ricerca [medio]
Spiega perché, isolando il modulo con la perdita, la pressione in quel modulo scende più in fretta.
>>> soluzione
La portata d'aria che esce dal foro dipende dalla differenza di pressione e non dal volume. Se il volume è minore, la stessa portata svuota una quantità d'aria minore, e la pressione scende più rapidamente: il tempo caratteristico è proporzionale al volume.
:::
