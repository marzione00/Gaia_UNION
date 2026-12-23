---
id: m11
titolo: Il sommergibile e il campionatore
sottotitolo: Come si porta in superficie un fluido a sessanta bar senza perderne i gas
tipo: strumento
livello: applica
minuti: 45
luogo: sito:sonda
concetti: camini alcalini; legge di Henry; serpentinizzazione; chemiosintesi
fonti: J. B. Corliss et al., Science 203, 1073 (1979); D. C. Harris, Quantitative Chemical Analysis, 10ª ed., cap. 24; Libro della galassia, capitolo «Sorgenti idrotermali e metabolismo primordiale», sezione La scoperta dei camini
c-gr: g/9.81
---

La stazione della sonda ospita il sommergibile della colonia, un mezzo per due persone con autonomia di otto ore e profondità operativa di duemila metri.

Il modulo descrive il mezzo e, soprattutto, lo strumento che ne giustifica l'esistenza: il campionatore a pistone compensato.

## Il mezzo {#mezzo}

| Caratteristica | Valore |
|---|---|
| equipaggio | 2 |
| autonomia | 8 h |
| profondità operativa | 2 000 m |
| velocità di crociera | 1,2 nodi |
| carico utile per strumenti | 180 kg |
| bracci manipolatori | 2, con sette gradi di libertà |
| illuminazione | 4 fari, 12 000 lumen totali |

La profondità operativa copre tutti e tre i campi noti, e il carico utile determina quanti campionatori si possono portare in una immersione: sei a pressione semplice oppure due compensati.

La scelta fra le due configurazioni è il compromesso che ogni immersione richiede, e il registro dei camini riporta che su quarantuno immersioni la configurazione compensata è stata scelta diciannove volte.

## Perché un fluido perde i gas {#perde}

Un fluido a sessanta bar di pressione in equilibrio con idrogeno a otto bar di pressione parziale contiene, per la legge di Henry, circa sei millimoli per chilogrammo.

Portandolo in superficie, dove la pressione totale scende a tre bar e mezzo, l'idrogeno in eccesso rispetto all'equilibrio forma bolle e sfugge.

| Passaggio | Pressione | Idrogeno trattenuto |
|---|---|---|
| alla bocca, 610 m | 58 bar | 9,4 mmol/kg |
| a 300 m | 30 bar | 9,4 mmol/kg, nessuna bolla |
| a 100 m | 12 bar | 8,8 mmol/kg, prime bolle |
| a 20 m | 5,4 bar | 6,1 mmol/kg |
| in superficie | 3,6 bar | 4,2 mmol/kg |

La terza riga segna l'inizio della perdita: finché la pressione totale supera la somma delle pressioni parziali dei gas disciolti, nessuna bolla si forma.

La condizione si scrive

$$p_{\text{totale}} > \sum_i p_i ,$$

e per il fluido del campo settentrionale la somma vale circa sedici bar, quindi le bolle cominciano al di sopra dei centoquaranta metri di profondità.

## Il campionatore a pistone compensato {#campionatore}

Il principio è semplice: mantenere il campione alla pressione di prelievo durante tutta la risalita.

| Componente | Funzione |
|---|---|
| cilindro in titanio | contiene il campione |
| pistone mobile | separa il campione dal fluido di compensazione |
| serbatoio di gas precaricato | mantiene la pressione sul retro del pistone |
| valvola di ingresso | si apre al prelievo e si chiude dopo |
| manometro | registra la pressione durante la risalita |
| sonda di temperatura | registra la storia termica |

Il serbatoio viene precaricato a una pressione pari a quella di prelievo, quindi durante la risalita il pistone resta fermo e il campione non si espande.

Il manometro registra la pressione per tutta la risalita, e il registro dei camini considera quella traccia il controllo di qualità: un campione la cui pressione è scesa di oltre il cinque per cento viene scartato.

Su centoquattordici prelievi, nove sono stati scartati per questo motivo.

## Le altre misure in posto {#inposto}

Alcune grandezze si misurano meglio sul fondo che in superficie, perché cambiano durante la risalita.

| Grandezza | Dove si misura | Perché |
|---|---|---|
| temperatura | in posto | cambia subito |
| pH | in posto | la perdita di anidride carbonica lo altera |
| potenziale redox | in posto | l'ossigeno della risalita lo altera |
| conducibilità | in posto o dopo | stabile |
| idrogeno | in posto o con campionatore compensato | sfugge |
| metalli disciolti | dopo, in laboratorio | stabili se acidificati |
| cellule | dopo, fissate in posto | si lisano |

La seconda riga merita una nota: un fluido alcalino portato in superficie assorbe anidride carbonica dall'aria e il suo pH scende, quindi una misura fatta in laboratorio sottostima l'alcalinità.

Lo scarto misurato su dieci campioni vale in media 0,7 unità di pH, abbastanza da cambiare di quattro chilojoule per mole l'energia calcolata per un gradiente.

## Il limite che resta {#limite}

Il sommergibile campiona la bocca di un camino, e gli organismi vivono dentro le pareti.

Prelevare un frammento di parete è possibile con i manipolatori, e il frammento arriva in superficie con il suo gradiente dissipato: le due facce si equilibrano appena il flusso si interrompe.

| Che cosa si può misurare | Su un frammento prelevato |
|---|---|
| composizione mineralogica | sì |
| porosità e struttura | sì |
| cellule presenti | sì, se fissate subito |
| attività metabolica | parzialmente, con incubazioni |
| gradiente attraverso la parete | no, si dissipa |
| velocità di reazione in posto | no |

Le ultime due righe sono la ragione per cui il campo di Pagus Urtalha conta tanto: lì le pareti si raggiungono senza prelevarle, e i microelettrodi misurano il gradiente mentre il flusso continua.

Il registro dei camini annota che un campo accessibile vale più di uno profondo, per le domande che richiedono misure in posto.

## La strumentazione lasciata sul fondo {#fondo}

La relazione raccomanda strumenti permanenti, e la stazione ne ha costruiti due in prova.

| Strumento | Grandezza misurata | Autonomia | Problema principale |
|---|---|---|---|
| sonda di temperatura a catena | profilo termico su 20 m | 3 anni | incrostazione dei sensori |
| elettrodo di pH permanente | pH a una quota | 4 mesi | deriva della membrana di vetro |
| ossimetro ottico | ossigeno disciolto | 1 anno | crescita di biofilm sulla finestra |
| campionatore automatico | 24 prelievi programmati | 1 anno | solo prelievi, nessuna misura |
| sonda di conducibilità | salinità e diluizione | 2 anni | incrostazione, come la prima riga |

La colonna delle autonomie mostra il vero problema della strumentazione permanente in un campo idrotermale: l'incrostazione.

Un camino alcalino precipita carbonato di calcio in continuazione, e qualunque superficie immersa si copre di un velo bianco.

| Durata dell'immersione | Spessore dell'incrostazione | Effetto sulle misure |
|---|---|---|
| 1 mese | 0,1 mm | nessuno |
| 3 mesi | 0,4 mm | ritardo nella risposta termica |
| 6 mesi | 1,1 mm | errori sul pH oltre 0,3 unità |
| 12 mesi | 2,6 mm | sensori ottici inutilizzabili |

La terza riga fissa l'intervallo di manutenzione: sei mesi per gli elettrodi, un anno per le sonde termiche.

Il rapporto fra costo e informazione resta favorevole: una sonda termica a catena produce in un anno più dati sul profilo di quanti ne fornirebbero cento immersioni, e costa quanto tre.

Il registro dei camini annota la lezione generale sull'equipaggiamento: in un ambiente che precipita minerali, la frequenza di manutenzione decide quali misure siano possibili più di quanto lo decida la sensibilità degli strumenti.

## Domande {#esercizi}

::: esercizio Quando si formano le bolle [base]
Con una somma delle pressioni parziali di 16 bar, a quale profondità cominciano le bolle, su questo pianeta?
>>> soluzione
La pressione totale eguaglia 16 bar quando quella idrostatica vale circa 12,4 bar, cioè a $1{,}24\times10^{6}/(1\,025 \times 8{,}69) = 139$ metri di profondità.
:::

::: esercizio Il pH che scende [medio]
Perché un fluido alcalino portato in superficie mostra un pH minore di quello reale?
>>> soluzione
Perché assorbe anidride carbonica dall'aria, che reagisce con gli ioni idrossido formando bicarbonato e abbassa il pH. Lo scarto misurato vale in media 0,7 unità, pari a circa quattro chilojoule per mole sull'energia di un gradiente.
:::

::: esercizio Il gradiente che si dissipa [avanzato]
Perché un frammento di parete prelevato perde il gradiente, e quali misure restano possibili?
>>> soluzione
Perché il gradiente è mantenuto dal flusso continuo di fluido alcalino su un lato e di acqua marina sull'altro: appena il frammento viene staccato, i due lati comunicano attraverso i pori e le concentrazioni si uniformano in secondi o minuti, secondo lo spessore.
:::
