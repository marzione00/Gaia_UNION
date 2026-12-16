---
id: m12
titolo: La temperatura che conta in un giorno
sottotitolo: Una stima fatta fra i camini di roccia di {{pianeta}}: l'escursione termica fra il mezzogiorno e la notte, la media delle temperature confrontata con la media delle velocità, e il motivo per cui una reazione all'aperto procede quasi tutta in poche ore
tipo: stima
livello: applica
minuti: 40
luogo: raro:camini
concetti: equazione di Arrhenius; confronto fra due temperature; energia di attivazione; distribuzione delle energie molecolari; ordini di grandezza
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17D; B. J. Finlayson-Pitts, J. N. Pitts, Chemistry of the Upper and Lower Atmosphere, Academic Press, 2000, capitolo 5; K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitolo 4; Libro della galassia, capitolo «Temperatura e attivazione», sezione «Confrontare due temperature»
c-giorno: dayH
---
## I camini {#camini}

In una conca a sud della colonia si alzano una decina di pinnacoli di roccia tenera, alti fino a una quindicina di metri, ciascuno protetto in cima da un cappello di roccia più dura. Si chiamano camini delle fate, e qui servono a Olof Lindén per un'altra ragione: la squadra di rilevamento ci ha lasciato quattro termometri registratori, uno alla base, uno a metà, uno in cima e uno all'ombra del pinnacolo maggiore.

Olof ci porta la classe di Ingvild Rasch con la tabella di un giorno completo, cioè di {{giorno|0}} ore.

## I dati {#dati}

| Ora del giorno locale | Temperatura al suolo (°C) |
|---|---|
| alba | −38 |
| metà mattina | −14 |
| mezzogiorno | +6 |
| metà pomeriggio | −6 |
| tramonto | −31 |
| notte | −52 |

La media aritmetica è di meno ventidue gradi, vicino alla media annuale della zona. L'escursione, però, è di cinquantotto gradi in un giorno, perché l'aria è sottile e trattiene poco calore.

## Primo passo: la velocità ora per ora {#ora}

La classe calcola, per una reazione con energia di attivazione di 70 kilojoule per mole, la costante relativa a ciascuna ora, prendendo come riferimento il mezzogiorno.

| Temperatura (°C) | $T$ (K) | $k$ relativa |
|---|---|---|
| +6 | 279 | 1,00 |
| −6 | 267 | 0,26 |
| −14 | 259 | 0,098 |
| −31 | 242 | 0,010 |
| −38 | 235 | 0,0035 |
| −52 | 221 | 0,00037 |

I numeri sorprendono la classe. Fra mezzogiorno e notte la velocità cambia di un fattore duemilasettecento, e le ore fredde contribuiscono quasi nulla alla trasformazione complessiva.

## Secondo passo: la media che conta {#media}

Ne segue la domanda interessante: qual è la temperatura che descrive il giorno, dal punto di vista di una reazione?

Non è la media aritmetica. Facendo la media delle costanti relative della tabella si ottiene 0,23, e la temperatura che darebbe quella costante è di meno sette gradi, cioè quindici gradi sopra la media aritmetica delle temperature. La reazione, in altre parole, si comporta come se il giorno fosse molto più caldo di quanto la media suggerisca.

La ragione è l'esponenziale: la media di un esponenziale è dominata dai valori maggiori, e poche ore calde pesano più di molte ore fredde. Gli studenti riconoscono lo stesso effetto visto nelle code della distribuzione di Boltzmann, applicato qui alle ore invece che alle molecole.

## Terzo passo: quanta trasformazione per ciascuna fascia {#fascia}

La classe divide il giorno in tre fasce e calcola quale quota della trasformazione giornaliera avviene in ciascuna.

| Fascia | Ore | Quota della trasformazione |
|---|---|---|
| intorno al mezzogiorno | 8 | 79 per cento |
| mattina e pomeriggio | 14 | 19 per cento |
| notte | 22 | 2 per cento |

Otto ore su quarantaquattro portano quattro quinti della reazione. Olof fa notare la conseguenza pratica per i materiali esposti: la degradazione di un rivestimento, di un sigillante o di un film si misura in ore di sole invece che in giorni, ed è il motivo per cui i provini della rastrelliera hanno accanto un registratore di temperatura oltre che una data.

## Quarto passo: che cosa cambierebbe l'energia di attivazione {#cambia}

L'ultimo conto mostra quanto il risultato dipenda dalla barriera.

| $E_a$ (kJ mol⁻¹) | Rapporto fra mezzogiorno e notte | Temperatura efficace (°C) |
|---|---|---|
| 30 | 30 | −14 |
| 70 | 2700 | −7 |
| 120 | $7{,}8 \times 10^5$ | −3 |

Più alta è la barriera, più la reazione si concentra nelle ore calde e più la temperatura efficace si avvicina al massimo del giorno. Per una reazione con barriera piccola, invece, la media aritmetica è una buona approssimazione.

La classe ne ricava una regola che vale anche per la Terra: quando si calcola la velocità media di un processo in un ambiente la cui temperatura varia, si deve mediare la costante e non la temperatura.

## Un controllo con i provini {#provini}

La stima si può verificare, e Saoirse Bannon ha fornito i dati. Sulla rastrelliera dei provini esposti, due campioni identici di un sigillante sono stati messi in posizioni diverse: uno al sole pieno, uno all'ombra del pinnacolo maggiore, dove la temperatura di mezzogiorno resta venti gradi più bassa.

Dopo trecento giorni terrestri, il provino al sole ha perso il 34 per cento della sua elasticità, quello in ombra il 9. Il rapporto fra le velocità di degradazione è quindi di circa 3,8.

La classe verifica con il conto. Con un'energia di attivazione di 70 kilojoule per mole e la tabella delle ore, il provino in ombra ha una temperatura efficace di circa meno venti gradi contro i meno sette del provino al sole: il rapporto previsto fra le velocità è $\exp[(70\,000/8{,}314)(1/253 - 1/266)] = e^{1{,}62} = 5{,}1$.

Il conto prevede 5,1 e la misura dà 3,8: l'accordo è ragionevole per una stima costruita su temperature medie di fascia, e la differenza si spiega con la degradazione che dipende anche dalla luce oltre che dalla temperatura. Olof fa notare che un accordo entro il trenta per cento, su un fenomeno che copre un fattore cinque, è un buon risultato.

## Domande {#esercizi}

::: esercizio La costante relativa [medio]
Con $E_a = 70$ kilojoule per mole, quanto vale la costante a meno venti gradi rispetto a quella di mezzogiorno, 279 kelvin?
>>> soluzione
$\exp[(70\,000/8{,}314)(1/279 - 1/253)] = e^{-3{,}10} = 0{,}045$: il quattro e mezzo per cento.
:::

::: esercizio La media sbagliata [medio]
Perché calcolare la costante alla temperatura media del giorno dà un risultato troppo piccolo?
>>> soluzione
Perché la costante dipende in modo esponenziale dalla temperatura, e la media di un esponenziale è maggiore dell'esponenziale della media.
:::

::: esercizio La fascia che conta [medio]
Se la reazione avesse un'energia di attivazione di 30 invece che di 70 kilojoule per mole, la quota di trasformazione nelle otto ore centrali sarebbe maggiore o minore del 79 per cento?
>>> soluzione
Minore: con una barriera più bassa il rapporto fra le velocità di giorno e di notte si riduce, e le ore fredde contribuiscono di più.
:::
