---
id: m15
titolo: Una stagione nella piana dei solfuri
sottotitolo: Cronaca della campagna che segue le pozze dal riempimento al disseccamento
tipo: cronaca
livello: base
minuti: 40
luogo: sito:spedizione
concetti: cicli di bagnato e asciutto; ambienti che concentrano; acido cianidrico; valore stazionario
fonti: Diario di campagna della colonia, stagione 4; B. H. Patel et al., Nature Chemistry 7, 301 (2015); Libro della galassia, capitolo «Miller-Urey e la sintesi prebiotica», sezione Ambienti che concentrano
c-gr: g/9.81
---

Il campo della spedizione sorge sul bordo orientale della piana dei solfuri, ottanta chilometri a sud di {{colonia}}, e resta presidiato per tutto l'anno locale.

Il diario della quarta stagione è quello che il registro delle pozze riporta per esteso, perché copre un ciclo completo.

## Il riempimento {#riempimento}

La stagione umida comincia quando la temperatura della piana supera il punto di fusione dell'acqua per più di sei ore al giorno, e l'acqua di fusione scende dai ghiacciai.

Il riempimento delle pozze richiede novanta giorni, durante i quali la squadra misura la portata degli immissari e la composizione dell'acqua in arrivo.

| Giorno della stagione | Volume della pozza di riferimento (m³) | Cianuro (µmol/L) |
|---|---|---|
| 0 | 2 | 310 |
| 30 | 41 | 84 |
| 60 | 180 | 31 |
| 90 | 240 | 26 |

La concentrazione di cianuro cala mentre il volume cresce, come la diluizione prevede.

Il valore iniziale alto, trecentodieci micromoli per litro, è il residuo concentrato della stagione precedente, e la squadra lo campiona per primo perché è lo stato più interessante del ciclo.

## La fase bagnata {#bagnata}

Per centonovanta giorni la pozza resta piena, alimentata dall'immissario, e il diario registra un regime quasi stazionario.

Le misure di questa fase servono a stimare le costanti del modello.

| Grandezza | Valore misurato |
|---|---|
| portata dell'immissario | 0,8 m³/giorno |
| volume | 240 m³ |
| tempo di ricambio | 300 giorni |
| cianuro stazionario | 26 µmol/L |
| cianuro nell'immissario | 35 µmol/L |

Dal confronto fra le ultime due righe si ricava la perdita: se l'unica uscita fosse il ricambio, la concentrazione nella pozza eguaglierebbe quella dell'immissario.

Il rapporto 26 su 35 indica che circa un quarto del cianuro in arrivo si decompone prima di uscire, e questo fornisce una stima indipendente della costante di idrolisi.

## L'asciugatura {#asciugatura}

La fase più interessante comincia quando la temperatura media scende e l'immissario si ferma.

Da quel momento la pozza perde acqua per sublimazione ed evaporazione, senza ricevere nulla.

| Giorno dall'inizio dell'asciugatura | Volume (m³) | Cianuro (µmol/L) | Fattore di concentrazione |
|---|---|---|---|
| 0 | 240 | 26 | 1,0 |
| 120 | 96 | 58 | 2,2 |
| 240 | 31 | 141 | 5,4 |
| 360 | 11 | 266 | 10,2 |
| 480 | 3,8 | 410 | 15,8 |
| 560 | 2,1 | 310 | 11,9 |

Le prime cinque righe mostrano la concentrazione crescere, e crescere meno della riduzione di volume: al giorno 480 il volume si è ridotto di sessantatré volte e la concentrazione è salita di sedici.

Lo scarto fra i due fattori cresce lungo la colonna, da 2,5 contro 2,2 a 63 contro 16, e misura la frazione perduta per decomposizione.

L'ultima riga mostra infine un calo in valore assoluto.

Il calo finale è il risultato che la campagna cercava, e la sua spiegazione occupa la sezione seguente.

## Il calo finale {#calo}

Alla concentrazione di quattrocento micromoli per litro la decomposizione diventa più rapida della concentrazione.

Il motivo è che l'acido cianidrico si consuma anche per reazione con se stesso, cioè per oligomerizzazione, e quella reazione è del secondo ordine.

Il bilancio dei due contributi si scrive

$$\frac{dc}{dt} = ec - k_1 c - k_2 c^2 ,$$

dove il primo termine è l'effetto dell'evaporazione.

Finché la concentrazione è bassa il termine quadratico è trascurabile e la concentrazione cresce; quando diventa confrontabile con gli altri, la crescita si arresta.

La concentrazione massima si ottiene annullando la derivata:

$$c_{\max} = \frac{e - k_1}{k_2} .$$

Con i valori stimati dalla campagna, $e = 0{,}0085$ giorni⁻¹, $k_1 = 0{,}00095$ giorni⁻¹ e $k_2 = 18$ litri per mole al giorno, si ottiene

$$c_{\max} = \frac{0{,}0085 - 0{,}00095}{18} = 4{,}2\times10^{-4} \ \text{mol/L} ,$$

cioè quattrocentoventi micromoli per litro, a pochi punti percentuali dal massimo osservato.

L'accordo fra il modello a tre termini e la misura è il risultato principale della quarta stagione.

## Il residuo {#residuo}

Alla fine dell'asciugatura la pozza contiene due metri cubi di salamoia e un deposito solido sul fondo.

| Componente del residuo | Massa (kg) |
|---|---|
| solfati di calcio e magnesio | 1 840 |
| carbonati | 610 |
| borati | 94 |
| sali di ammonio | 22 |
| materiale organico insolubile | 2 |

Il materiale organico insolubile, due chilogrammi appena, è il prodotto accumulato di un ciclo intero, e la sua analisi è il compito della stagione successiva.

Il diario annota che quel materiale si forma in superficie come un film, e che il film si deposita sul fondo quando la pozza si riduce.

## Che cosa la campagna ha stabilito {#stabilito}

Il diario chiude con tre affermazioni.

**Prima affermazione.** Il ciclo stagionale concentra l'acido cianidrico di un fattore sedici, contro una riduzione di volume di sessantatré, e la differenza misura la perdita per decomposizione durante l'asciugatura.

**Seconda affermazione.** La concentrazione massima di acido cianidrico è fissata dalla sua autoreazione invece che dall'evaporazione, e il modello a tre termini la prevede correttamente.

**Terza affermazione.** Il residuo di fine stagione, con quattrocento micromoli per litro di cianuro, due millimoli per litro di fosfato e sessanta millimoli per litro di borato, è l'ambiente più vicino alle condizioni che le sintesi di laboratorio richiedono.

La terza affermazione è il motivo per cui la quinta stagione ha spostato tutte le misure alla fine dell'asciugatura invece che al momento del riempimento.

## Il film di superficie {#film}

Il diario dedica tre pagine a un fenomeno che la squadra non si aspettava.

A partire dal giorno duecento dell'asciugatura, sulla superficie della pozza compare un film continuo di colore ambrato, spesso qualche decina di micrometri.

| Giorno | Spessore del film (µm) | Copertura della superficie |
|---|---|---|
| 200 | 3 | 20 % |
| 280 | 8 | 60 % |
| 360 | 14 | 95 % |
| 440 | 19 | continuo |
| 520 | 24 | continuo, con fratture |

Il film ha tre effetti misurati, e la squadra li ha separati con una pozza di controllo tenuta pulita per raschiatura quotidiana.

**Primo effetto: riduce l'evaporazione.** La pozza con film ha perso acqua il diciotto per cento più lentamente di quella pulita.

**Secondo effetto: scherma la luce.** Sotto il film la radiazione ultravioletta misurata è il sette per cento di quella incidente.

**Terzo effetto: concentra i soluti.** Il film adsorbe i composti organici, e la sua analisi dà concentrazioni locali fino a cento volte quelle della soluzione sottostante.

| Grandezza | Pozza con film | Pozza raschiata |
|---|---|---|
| perdita d'acqua in 300 giorni | 71 % | 87 % |
| ultravioletto al fondo | 7 % | 94 % |
| acido cianidrico massimo | 410 µmol/L | 290 µmol/L |
| adenina massima | 24 nmol/L | 9 nmol/L |

Le ultime due righe sono il risultato che il diario considera più importante: la pozza con il film accumula più prodotti di quella pulita, nonostante la minore evaporazione.

La spiegazione è che la schermatura riduce la fotolisi dei prodotti più di quanto riduca la loro produzione, perché la produzione avviene soprattutto nell'atmosfera e sulla superficie del film, mentre la distruzione avviene in soluzione.

Il diario annota che questo risultato era prevedibile e nessuno lo aveva previsto, e che la pozza di controllo era stata predisposta per tutt'altro scopo, cioè per misurare l'effetto del film sull'evaporazione.

## Domande {#esercizi}

::: esercizio Il tempo di ricambio [base]
Con un volume di 240 metri cubi e una portata di 0,8 metri cubi al giorno, quanto vale il tempo di ricambio?
>>> soluzione
$240/0{,}8 = 300$ giorni.
:::

::: esercizio La perdita nella fase bagnata [medio]
Perché il rapporto fra la concentrazione nella pozza e quella nell'immissario misura la decomposizione?
>>> soluzione
Perché in regime stazionario, se l'unica uscita fosse il ricambio d'acqua, la concentrazione nella pozza eguaglierebbe quella in ingresso. Ogni scostamento verso il basso misura la frazione che si decompone durante il tempo di permanenza.
:::

::: esercizio Il massimo previsto [avanzato]
Ricavare la formula della concentrazione massima e discutere da che cosa dipende.
>>> soluzione
Annullando la derivata nell'equazione a tre termini si ottiene $ec = k_1 c + k_2 c^2$, e dividendo per $c$ si ricava $c_{\max} = (e - k_1)/k_2$. Il massimo esiste soltanto se la velocità relativa di evaporazione supera la costante di idrolisi, altrimenti la concentrazione cala fin dall'inizio.
:::
