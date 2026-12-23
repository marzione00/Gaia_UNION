---
id: m05
titolo: Le misure di permeabilità
sottotitolo: Quanto perde una membrana, e che differenza fa il lipide
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: permeabilità della membrana; doppio strato; acidi grassi; fosfolipidi; gradiente di concentrazione; vescicola
fonti: A. D. Bangham, M. M. Standish, J. C. Watkins, Diffusion of Univalent Ions across the Lamellae of Swollen Phospholipids, Journal of Molecular Biology 13 (1965) 238-252; D. W. Deamer, The First Living Systems: A Bioenergetic Perspective, Microbiology and Molecular Biology Reviews 61 (1997) 239-261; B. Alberts e altri, Molecular Biology of the Cell, 7ª edizione, Norton, 2022, capitoli 10 e 11; Libro della galassia, capitolo «Membrane e protocellule», sezione «Attraversare la membrana: permeabilità e legge di Fick»
---

## Il metodo {#metodo}

La permeabilità si misura caricando le vescicole con una sostanza e seguendo la sua uscita nel tempo.

Si prepara una sospensione in presenza della sostanza, poi si separano le vescicole dal mezzo con una colonna di gel, e si misura la concentrazione interna a intervalli.

La concentrazione interna cala esponenzialmente:

$$c(t) = c_0 e^{-t/\tau} , \qquad \tau = \frac{V}{PS} ,$$

con $P$ la permeabilità, $S$ la superficie e $V$ il volume della vescicola.

Per una vescicola sferica di raggio $r$ il rapporto $V/S$ vale $r/3$, quindi

$$\tau = \frac{r}{3P} .$$

## I dati della stazione {#dati}

La tabella riporta i tempi caratteristici misurati su vescicole di 2 micrometri di diametro, a 25 gradi.

| Soluto | Acidi grassi (s) | Fosfolipidi (s) | Rapporto |
|---|---|---|---|
| acqua | 0,0022 | 0,0067 | 3,0 |
| glicerolo | 1,4 | 310 | 221 |
| ribosio | 24 | 4 200 | 175 |
| glucosio | 52 | 9 800 | 188 |
| ione potassio | 1 900 | 3,3×10⁷ | 17 000 |
| adenosina monofosfato | 4 600 | oltre 10⁸ | oltre 20 000 |

La colonna del rapporto mostra il fatto centrale: una membrana di acidi grassi perde molto più in fretta di una di fosfolipidi, e la differenza cresce con la carica e la dimensione del soluto.

## Perché la differenza {#perche}

Tre cause, in ordine crescente di importanza.

**Lo spessore.** Una membrana di acidi grassi a una coda è spessa circa 3 nanometri, una di fosfolipidi a due code circa 4,5. La permeabilità di una lastra omogenea è inversamente proporzionale allo spessore, quindi questa causa, da sola, vale un fattore uno e mezzo.

**Il disordine.** Le molecole di acido grasso entrano ed escono continuamente dal doppio strato, con tempi di residenza di millisecondi, contro le ore di un fosfolipide. Una membrana che si rimescola lascia passare di più.

**I difetti.** Le vescicole di acidi grassi hanno difetti transitori, cioè pori che si aprono e chiudono, attraverso i quali anche gli ioni passano.

## Il compromesso delle protocellule {#compromesso}

I dati descrivono un compromesso che il modulo con il dialogo riprende.

Una membrana permeabile lascia entrare i nutrienti senza bisogno di trasportatori, il che è un vantaggio enorme per una protocellula che non ha proteine.

La stessa permeabilità lascia uscire tutto quello che la protocellula produce, quindi impedisce di accumulare prodotti e di mantenere gradienti.

| Caratteristica | Membrana di acidi grassi | Membrana di fosfolipidi |
|---|---|---|
| nutrienti entrano da soli | sì | no |
| prodotti restano dentro | no | sì |
| gradienti ionici durevoli | no | sì |
| crescita per aggiunta spontanea | sì | molto lenta |
| serve un apparato di trasporto | no | sì |

Le due colonne descrivono due strategie incompatibili, e il passaggio dall'una all'altra è uno dei grandi problemi aperti dell'origine della vita: serve un apparato di trasporto prima di poter chiudere la membrana, e l'apparato richiede una membrana chiusa per essere costruito.

## Le misure sulle vescicole delle pozze {#pozze}

Anselm Weiss ha misurato la permeabilità delle vescicole raccolte nelle pozze, usando il glicerolo come sonda.

| Pozza | Diametro medio (μm) | Tempo caratteristico (s) | Permeabilità (cm/s) |
|---|---|---|---|
| secondo terrazzo | 3,1 | 1,8 | 2,9×10⁻⁵ |
| pozze laterali | 5,4 | 2,6 | 3,5×10⁻⁵ |
| pozze essiccate | 8,2 | 1,1 | 1,2×10⁻⁴ |
| riferimento, acido oleico puro | 2,0 | 1,4 | 2,4×10⁻⁵ |

I valori delle prime due righe coincidono con quello del riferimento entro il cinquanta per cento, quindi le vescicole delle pozze sono fatte di acidi grassi semplici.

La terza riga è diversa, con una permeabilità quattro volte maggiore, e l'analisi ha mostrato che quelle vescicole contengono una frazione di idrocarburi ramificati che disordinano il doppio strato.

Il dato è coerente con l'origine: le pozze essiccate concentrano anche le molecole che non formano membrane, e queste si incorporano nel doppio strato peggiorandolo.

## Il confronto con le membrane della colonia {#colonia}

Le stesse misure si applicano alle membrane tecniche dell'impianto, e il confronto chiarisce quanto le due famiglie siano diverse.

| Membrana | Spessore attivo | Permeabilità all'acqua (cm/s) | Rigetto dei sali |
|---|---|---|---|
| vescicola di acidi grassi | 3 nm | 1,5×10⁻² | nessuno |
| vescicola di fosfolipidi | 4,5 nm | 5×10⁻³ | quasi totale |
| membrana cellulare con acquaporine | 7 nm | 5×10⁻² | quasi totale |
| membrana da osmosi inversa | 100 nm | 3×10⁻⁴ | 99,5 % |
| membrana da nanofiltrazione | 150 nm | 2×10⁻³ | 60 % |

La colonna del rigetto è quella che conta per {{colonia}}, e nelle due righe tecniche mostra il compromesso che ogni membrana artificiale incorpora: più lascia passare l'acqua, meno trattiene i sali.

La terza riga lo aggira. Le acquaporine lasciano passare l'acqua e bloccano completamente gli ioni, perché il loro canale è stretto quanto una molecola d'acqua e ha cariche disposte in modo da respingere protoni e ioni.

Il canale è lungo due nanometri e largo 0,3, e l'acqua vi passa in fila indiana, una molecola alla volta, a una velocità di tre miliardi di molecole al secondo.

Jun-ho Pak segue da anni i tentativi di costruire membrane artificiali con acquaporine incorporate, e il registro della stazione riporta i risultati di laboratorio: permeabilità dieci volte quelle delle membrane ordinarie, a parità di rigetto, con il problema della durata, perché le proteine si degradano in settimane.

## Perché la misura va ripetuta a temperature diverse {#temperature}

Le permeabilità della tabella valgono a venticinque gradi, e su {{pianeta}} quasi nulla sta a venticinque gradi.

La dipendenza dalla temperatura segue una legge di Arrhenius:

$$P(T) = P_0 e^{-E_a/RT} ,$$

con un'energia di attivazione che vale fra 30 e 60 chilojoule per mole secondo il soluto e la membrana.

Con 40 chilojoule per mole, passando da 25 a 68 gradi la permeabilità si moltiplica per

$$\frac{P_2}{P_1} = \exp\left[\frac{40\,000}{8{,}314}\left(\frac{1}{298} - \frac{1}{341}\right)\right] = \exp(2{,}03) = 7{,}6 .$$

Un fattore superiore a sette è notevole, e spiega perché le vescicole delle pozze più calde perdano il contenuto in frazioni di secondo.

Il dato ha una conseguenza per la relazione sul campo termale: le pozze calde formano vescicole che non trattengono nulla di piccolo, e soltanto quelle più fredde conservano un contenuto abbastanza a lungo perché possa succedere qualcosa.

## Domande {#esercizi}

::: esercizio Il tempo caratteristico [medio]
Calcola il tempo caratteristico di perdita per una vescicola di 2 μm di raggio con permeabilità $3{,}0\times10^{-5}$ cm/s.
>>> soluzione
$\tau = r/(3P) = 2{,}0\times10^{-4}/(3 \times 3{,}0\times10^{-5}) = 2{,}2$ secondi, con il raggio e la permeabilità entrambi in centimetri e centimetri al secondo.
:::

::: esercizio Il fattore dello spessore [avanzato]
Perché lo spessore da solo non basta a spiegare la differenza di permeabilità?
>>> soluzione
Perché il flusso attraverso una lastra è inversamente proporzionale allo spessore, quindi passare da 3 a 4,5 nanometri lo riduce di una volta e mezzo. I rapporti misurati, da cento a oltre ventimila, vengono dal disordine delle code e dai difetti transitori.
:::

::: esercizio Il compromesso [medio]
Perché una membrana permeabile è insieme un vantaggio e un limite per una protocellula?
>>> soluzione
Perché lascia entrare i nutrienti senza bisogno di trasportatori, che una protocellula non ha, e lascia uscire i prodotti, impedendo di accumularli e di mantenere gradienti.
:::

::: esercizio Le pozze essiccate [avanzato]
Perché le vescicole delle pozze essiccate perdono quattro volte più delle altre?
>>> soluzione
Perché contengono idrocarburi ramificati, concentrati dall'evaporazione insieme agli acidi grassi, che si inseriscono nel doppio strato e ne disordinano l'impacchettamento, aumentando la permeabilità.
:::
