---
id: m03
titolo: Nucleotidi, reti di reazioni e accumulo
sottotitolo: Il problema del legame, la chimica cianosolfidica e il bilancio stazionario
tipo: capitolo
livello: approfondisci
minuti: 65
luogo: base
concetti: nucleotidi; chimica cianosolfidica; ribosio; borato; valore stazionario; decomposizione del primo ordine; tempo di dimezzamento; cicli di bagnato e asciutto
fonti: M. W. Powner, B. Gerland, J. D. Sutherland, Nature 459, 239 (2009); B. H. Patel et al., Nature Chemistry 7, 301 (2015); Libro della galassia, capitolo «Miller-Urey e la sintesi prebiotica», sezioni Il problema dei nucleotidi e Produrre è metà del lavoro: accumulo e decomposizione
c-gr: g/9.81
---

La seconda base delle stazioni di {{pianeta}} ospita il laboratorio fotochimico, perché la sua posizione riceve il massimo di radiazione ultravioletta dalla stella e perché il condotto di fibra ottica che porta quella luce al banco è lungo soltanto quattro metri.

Amara Nwosu vi conduce le reazioni che richiedono l'ultravioletto, cioè quasi tutta la chimica prebiotica recente.

## Perché i nucleotidi sono difficili {#difficili}

Un nucleotide ha tre parti: una base azotata, uno zucchero e un gruppo fosfato.

Per decenni i chimici hanno cercato di ottenerlo unendo le tre parti già formate, e hanno incontrato due ostacoli.

**Primo ostacolo.** Il legame fra il ribosio e le basi pirimidiniche, citosina e uracile, resta inaccessibile in acqua per semplice condensazione.

**Secondo ostacolo.** Il legame con le basi puriniche si forma, con rese molto basse.

A questi si aggiunge il problema generale della condensazione in acqua: unire due molecole liberando acqua è sfavorito quando il solvente è acqua stessa.

| Reazione | Esito in acqua |
|---|---|
| ribosio più citosina | nessun prodotto |
| ribosio più uracile | nessun prodotto |
| ribosio più adenina | resa sotto l'uno per cento |
| ribosio più guanina | resa sotto l'uno per cento |
| nucleoside più fosfato | sfavorita dall'equilibrio |

Il quadro è stato per quarant'anni il principale argomento contro un mondo a RNA primordiale.

## La soluzione del 2009 {#duemilanove}

Nel 2009 Matthew Powner, Béatrice Gerland e John Sutherland, a Manchester, aggirarono il primo ostacolo.

Partendo da molecole semplici, cianammide, cianoacetilene, glicolaldeide, gliceraldeide e fosfato inorganico, ottennero nucleotidi pirimidinici attivati senza mai formare né il ribosio libero né le basi libere.

Lo zucchero e la base venivano costruiti insieme, a partire da un intermedio che conteneva già il legame fra i due.

Il fosfato aveva tre funzioni insieme: entrava nel prodotto finale, agiva da tampone e catalizzava le tappe intermedie.

Il cambiamento concettuale conta più del risultato specifico.

La domanda tradizionale era come unire pezzi già fatti; la risposta è stata costruire il pezzo intero per una via che non passa dai componenti.

| Approccio | Punto di partenza | Esito |
|---|---|---|
| tradizionale | ribosio e base già formati | rese nulle o minime |
| di Sutherland | cianammide, cianoacetilene, aldeidi, fosfato | nucleotidi attivati |

## La chimica cianosolfidica {#cianosolfidica}

Nel 2015 lo stesso gruppo propose una rete più ampia.

A partire dall'acido cianidrico e dall'acido solfidrico, con luce ultravioletta e sali di rame come catalizzatori, una rete di reazioni produce i precursori dei nucleotidi, di molti amminoacidi e del glicerolo-fosfato dei lipidi.

Lo scenario richiede un ambiente particolare.

| Requisito | Perché serve |
|---|---|
| pozze superficiali | la luce ultravioletta deve arrivare |
| alimentazione geotermale | fornisce solfuri e calore |
| impatti o vulcanismo | forniscono cianuri e fosfati |
| cicli di evaporazione | concentrano e favoriscono le condensazioni |
| rame disponibile | catalizza le tappe fotochimiche |

Nel 2019 un gruppo di Monaco ha mostrato una via comune, con cicli di bagnato e asciutto, per i nucleosidi pirimidinici e purinici.

Questi risultati lasciano aperta l'origine della vita e ne cambiano la domanda: la chimica prebiotica moderna cerca reti di reazioni compatibili con un ambiente geologico plausibile, che producano insieme i mattoni di più sistemi biologici.

Il prezzo è che gli ambienti richiesti diventano più specifici, e che la plausibilità geologica di ciascuno va discussa con i geologi.

Su {{pianeta}} i cinque requisiti della tabella sono soddisfatti insieme in una zona sola, la piana dei solfuri a ottanta chilometri da {{colonia}}, e questa coincidenza è la ragione per cui la colonia ha un programma di chimica prebiotica.

## Produrre è metà del lavoro {#meta}

Una sintesi efficiente non basta. Le molecole prebiotiche si decompongono in acqua, e ciascuna a modo suo: gli zuccheri si degradano, i nitrili si idrolizzano, l'acido cianidrico si trasforma in formammide e formiato.

La concentrazione che una molecola raggiunge in un ambiente dipende dal bilancio fra la velocità con cui viene prodotta e quella con cui scompare.

Il caso più semplice ha produzione costante $P$, in moli per litro e per unità di tempo, e decomposizione del primo ordine, con velocità proporzionale alla concentrazione:

$$\frac{dc}{dt} = P - kc .$$

All'inizio, quando la concentrazione è piccola, prevale la produzione; poi la perdita cresce finché eguaglia la produzione.

::: legge Produzione costante e decomposizione del primo ordine
$$c(t) = \frac{P}{k}\left(1 - e^{-kt}\right) , \qquad k = \frac{\ln 2}{t_{1/2}}$$
La concentrazione tende al valore stazionario $c_\infty = P/k = P \, t_{1/2}/\ln 2$, dove produzione e decomposizione si bilanciano.
:::

Il valore stazionario è proporzionale sia alla produzione sia al tempo di dimezzamento, quindi raddoppiare la produzione e raddoppiare la stabilità hanno lo stesso effetto.

Il tempo necessario per avvicinarsi al valore stazionario dipende soltanto dal tempo di dimezzamento: dopo un tempo pari a $t_{1/2}$ la concentrazione è a metà del valore finale, dopo 3,32 tempi di dimezzamento al novanta per cento.

| t / t₁⸝₂ | Frazione del valore stazionario |
|---|---|
| 0,5 | 29 % |
| 1 | 50 % |
| 2 | 75 % |
| 3,32 | 90 % |
| 6,64 | 99 % |

## Un esempio con i numeri {#esempio}

Una sorgente produce un amminoacido al ritmo di un micromole per litro all'anno, e l'amminoacido si decompone con tempo di dimezzamento di venti anni.

La costante di decomposizione vale

$$k = \frac{\ln 2}{20} = 0{,}0347 \ \text{anni}^{-1} ,$$

e il valore stazionario

$$c_\infty = \frac{P}{k} = \frac{1}{0{,}0347} = 28{,}9 \ \mu\text{mol/L} .$$

Dopo cinquant'anni la concentrazione vale $28{,}9 \times (1 - e^{-1{,}73}) = 23{,}8$ micromoli per litro, cioè l'ottantadue per cento del valore stazionario; dopo cent'anni vale circa 28,0.

Il modello si estende facilmente agli ambienti reali.

Un'evaporazione che riduce il volume di un fattore $N$ moltiplica la concentrazione per $N$; un ricambio d'acqua che porta via le molecole con frequenza $q$ si somma alla decomposizione, e il valore stazionario diventa $P/(k+q)$.

Su {{pianeta}} la stagione secca dura quasi due anni terrestri, e la riduzione di volume misurata nelle pozze della piana dei solfuri arriva a un fattore quaranta, quindi l'effetto di concentrazione supera di molto quello di qualunque variazione della produzione.

## Il fosfato, il problema che resta {#fosfato}

La terza parte del nucleotide ha una difficoltà propria, geochimica invece che chimica.

Il fosforo sulla crosta di un pianeta roccioso sta quasi tutto in minerali di fosfato di calcio, poco solubili.

| Minerale | Solubilità del fosfato in acqua neutra |
|---|---|
| idrossiapatite | 1 µmol/L circa |
| fluorapatite | ancora minore |
| struvite | 10 mmol/L circa |
| schreibersite, fosfuro di ferro e nichel | si idrolizza liberando fosfito |

La prima riga mostra l'ordine di grandezza del problema: un micromole per litro è una concentrazione troppo bassa perché le reazioni di fosforilazione procedano.

Le vie d'uscita proposte sono tre, e tutte compaiono nella letteratura recente.

**Prima via: i laghi di carbonato.** In acque ricche di carbonato il calcio precipita come carbonato, quindi il fosfato resta in soluzione e può raggiungere concentrazioni mille volte maggiori.

**Seconda via: la schreibersite.** Il fosfuro di ferro e nichel dei meteoriti ferrosi si idrolizza in acqua liberando fosfito, più solubile e più reattivo del fosfato.

**Terza via: l'evaporazione.** Un ciclo di asciugatura concentra qualunque soluto, fosfato compreso, fino alla saturazione.

Lars Ekwall ha misurato il fosfato disciolto nelle pozze della piana dei solfuri in entrambe le stagioni.

| Momento | Fosfato disciolto (µmol/L) | Carbonato (mmol/L) |
|---|---|---|
| metà della stagione umida | 31 | 18 |
| fine della stagione umida | 86 | 44 |
| metà della stagione secca | 740 | 310 |
| fine della stagione secca, prima del disseccamento | 1 900 | 760 |

I valori crescono di un fattore sessanta fra l'inizio e la fine del ciclo.

Il rapporto fra le due colonne cala da 0,58 a 0,40, una variazione piccola rispetto a quel fattore, e questo indica che l'evaporazione concentra i due soluti quasi allo stesso modo invece di farne precipitare uno.

Lo scostamento residuo si spiega con la precipitazione parziale del carbonato di calcio nella fase finale, che il deposito bianco sul fondo delle pozze rende visibile.

La concentrazione finale, due millimoli per litro, è dello stesso ordine di quella che le sintesi di laboratorio richiedono, e il registro delle pozze considera questo il risultato geochimico più importante del programma.

## Che cosa i cicli stagionali aggiungono al modello {#cicli}

Il modello del valore stazionario assume condizioni costanti, e su questo pianeta le condizioni sono tutto fuorché costanti.

Un ciclo stagionale alterna una fase diluita e fredda a una concentrata e meno fredda, e le due fasi hanno bilanci diversi.

| Fase | Volume relativo | Produzione | Decomposizione |
|---|---|---|---|
| stagione umida | 1 | alta, acqua abbondante | lenta, temperatura bassa |
| transizione | 0,3 | media | media |
| stagione secca | 0,025 | bassa, poca acqua | rapida, soluti concentrati |

La concentrazione cresce per due ragioni insieme durante la stagione secca: la riduzione del volume e il fatto che la produzione continua in un volume minore.

La decomposizione però accelera, perché le reazioni fra due soluti hanno velocità proporzionale al prodotto delle concentrazioni, quindi quadruplicare la concentrazione sedicesima la velocità relativa di consumo.

Il risultato netto dipende dall'ordine della reazione di perdita, e questo è il punto che Ottavia Ranieri considera decisivo.

Per una perdita del primo ordine, come l'idrolisi, la concentrazione stazionaria cresce con l'evaporazione in proporzione al fattore di concentrazione.

Per una perdita del secondo ordine, come la polimerizzazione in catrame, la concentrazione stazionaria cresce soltanto come la radice di quel fattore.

Il modulo sulla dimostrazione sviluppa il conto; qui basta la conseguenza: l'evaporazione favorisce le molecole che si perdono per idrolisi e penalizza quelle che si perdono reagendo fra loro.

## Domande {#esercizi}

::: esercizio Il valore stazionario [base]
Una molecola è prodotta a 2 µmol/(L·anno) e ha tempo di dimezzamento di 50 anni. Quale concentrazione stazionaria raggiunge?
>>> soluzione
$k = \ln 2/50 = 0{,}0139$ anni⁻¹, quindi $c_\infty = 2/0{,}0139 = 144$ micromoli per litro.
:::

::: esercizio Con il ricambio d'acqua [medio]
La stessa molecola in una pozza con ricambio d'acqua di frequenza 0,1 anni⁻¹. Quanto vale ora la concentrazione stazionaria?
>>> soluzione
$c_\infty = P/(k+q) = 2/(0{,}0139+0{,}1) = 17{,}6$ micromoli per litro, cioè otto volte meno. Con un ricambio rapido è il ricambio a fissare la concentrazione invece della decomposizione.
:::

::: esercizio Il cambiamento di domanda [avanzato]
La chimica prebiotica moderna cerca reti di reazioni invece di sintesi singole. Discutere che cosa si guadagna e che cosa si perde con questo spostamento.
>>> soluzione
Si guadagna la coerenza: una rete che produce insieme i precursori di nucleotidi, amminoacidi e lipidi spiega perché quelle classi di molecole si trovino nello stesso posto, mentre sintesi separate richiederebbero che prodotti di ambienti diversi si incontrassero.
:::
