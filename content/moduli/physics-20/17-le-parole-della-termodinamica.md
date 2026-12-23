---
id: m17
titolo: Le parole della termodinamica
sottotitolo: Trenta termini della termodinamica, dal sistema chiuso all'energia libera di Gibbs, ciascuno con il significato che ha in questi moduli e, dove serve, con l'equivoco che si incontra più spesso fra chi comincia a studiare motori e frigoriferi
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: primo principio della termodinamica; lavoro termodinamico; trasformazioni isobare e isocore; trasformazioni isoterme; trasformazioni adiabatiche; cicli termodinamici; motori termici e rendimento; ciclo di Carnot; frigoriferi e pompe di calore; secondo principio; entropia di Clausius; entropia statistica di Boltzmann; entropia di mescolamento; produzione di entropia e qualità dell'energia; energia libera di Helmholtz; entalpia ed energia libera di Gibbs
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», dal paragrafo «Primo principio e lavoro termodinamico» al paragrafo «Potenziali termodinamici ed energie libere», e glossario
---
## Come sono ordinate le voci {#ordine}

Le voci seguono il cammino dei moduli del pianeta: il primo principio e le trasformazioni, i cicli e le macchine, il secondo principio e l'entropia, e infine le energie libere. Tendai Moyo le ha raccolte per i nuovi tecnici della centrale e delle pompe di calore di {{colonia}}, che devono saper leggere un rendimento prima di toccare un motore.

## Il primo principio {#primo}

**Sistema chiuso.** Un sistema che scambia energia con l'ambiente, ma non materia. Il gas in un cilindro con uno stantuffo ne è l'esempio tipico.

**Funzione di stato.** Una grandezza il cui valore dipende soltanto dallo stato del sistema, come l'energia interna, l'entropia o la temperatura. *Equivoco comune:* trattare come funzioni di stato il calore e il lavoro, che dipendono dal percorso.

**Energia interna.** L'energia totale delle particelle di un sistema. Per un gas ideale dipende soltanto dalla temperatura.

**Primo principio.** La conservazione dell'energia per i sistemi termodinamici, $\Delta U = Q - W$, con $W$ lavoro compiuto dal sistema.

**Lavoro termodinamico.** L'energia scambiata attraverso lo spostamento dei confini del sistema, $W = \int p_\text{ext}\,dV$. In una trasformazione quasi statica è l'area sotto la curva sul piano pressione e volume.

**Trasformazione quasi statica.** Una trasformazione così lenta che il sistema passa per una successione di stati d'equilibrio.

**Isocora.** Una trasformazione a volume costante: il lavoro è nullo e il calore va tutto in energia interna.

**Isobara.** Una trasformazione a pressione costante: il lavoro vale $p\,\Delta V$.

**Isoterma.** Una trasformazione a temperatura costante; per un gas ideale il calore ricevuto è uguale al lavoro compiuto.

**Adiabatica.** Una trasformazione senza scambi di calore; per un gas ideale, se è quasi statica, vale $pV^\gamma$ costante. *Equivoco comune:* pensare che senza calore la temperatura resti costante; nelle adiabatiche cambia, perché cambia l'energia interna.

**Rapporto dei calori specifici.** Il rapporto $\gamma = C_P/C_V$: 5/3 per i gas monoatomici, 7/5 per i biatomici.

## Le macchine {#macchine}

**Ciclo.** Una successione di trasformazioni che riporta il sistema allo stato iniziale. In un ciclo $\Delta U = 0$, e il lavoro netto è uguale al calore netto.

**Motore termico.** Una macchina ciclica che riceve calore da una sorgente calda, compie lavoro e cede calore a una sorgente fredda.

**Rendimento.** Il rapporto fra il lavoro compiuto e il calore ricevuto dalla sorgente calda, $\eta = W/Q_h$.

**Ciclo di Carnot.** Il ciclo reversibile fatto di due isoterme e due adiabatiche; il suo rendimento, $1 - T_c/T_h$, è il massimo possibile fra due temperature.

**Macchina reversibile.** Una macchina ideale che può funzionare anche al contrario senza lasciare traccia nell'ambiente. Nessuna macchina reale lo è del tutto.

**Frigorifero.** Una macchina che usa lavoro per togliere calore a una sorgente fredda e cederlo a una calda. *Equivoco comune:* credere che produca freddo; sposta calore, e ne cede all'esterno più di quanto ne tolga.

**Pompa di calore.** Lo stesso tipo di macchina usato per scaldare la sorgente calda invece che per raffreddare la fredda.

**Coefficiente di prestazione.** Il rapporto fra il calore spostato e il lavoro speso. Può superare uno senza violare la conservazione dell'energia.

## L'entropia {#entropia}

**Secondo principio.** Il principio che stabilisce il verso dei processi: il calore passa spontaneamente dal caldo al freddo, e nessuna macchina ciclica trasforma in lavoro tutto il calore di una sola sorgente.

**Entropia.** La funzione di stato definita da $dS = \delta Q_\text{rev}/T$. In un sistema isolato non diminuisce mai.

**Entropia statistica.** La formula di Boltzmann $S = k_B\ln\Omega$, dove $\Omega$ è il numero di microstati di un macrostato.

**Processo irreversibile.** Un processo che produce entropia, come l'attrito, il passaggio di calore fra temperature diverse o il mescolamento. Tutti i processi reali lo sono.

**Produzione di entropia.** L'entropia creata dalle irreversibilità di un processo. Moltiplicata per la temperatura dell'ambiente, dà il lavoro perduto.

**Entropia di mescolamento.** L'aumento di entropia quando gas diversi si mescolano, $-R\sum x_i\ln x_i$ per mole di miscela.

**Qualità dell'energia.** La capacità di un'energia di produrre lavoro. Il calore a temperatura alta ne ha molta, quello a temperatura ambiente quasi nulla.

**Terzo principio.** L'entropia di un cristallo perfetto tende a zero allo zero assoluto, che non si raggiunge con un numero finito di passi.

## Le energie libere {#libere}

**Entalpia.** La grandezza $H = U + pV$; la sua variazione è il calore scambiato a pressione costante.

**Energia libera di Helmholtz.** La grandezza $F = U - TS$; la sua diminuzione è il lavoro massimo ottenibile a temperatura costante.

**Energia libera di Gibbs.** La grandezza $G = H - TS$. A temperatura e pressione costanti un processo è spontaneo se fa diminuire $G$, e la diminuzione è il lavoro massimo diverso da quello d'espansione. *Equivoco comune:* giudicare la spontaneità di una reazione dalla sola entalpia; conta anche il termine $T\Delta S$.

## Per verificare le voci {#verifica}

::: esercizio Funzione di stato o no [base]
Fra energia interna, calore, lavoro, entropia ed entalpia, quali sono funzioni di stato?
>>> soluzione
L'energia interna, l'entropia e l'entalpia. Il calore e il lavoro dipendono dal percorso della trasformazione.
:::

::: esercizio Il ciclo e l'energia interna [base]
Un gas compie un ciclo ricevendo 800 J di calore in tutto e cedendone 500. Quanto lavoro netto compie?
>>> soluzione
In un ciclo $\Delta U = 0$, e il lavoro netto è il calore netto: $800 - 500 = 300$ J.
:::
