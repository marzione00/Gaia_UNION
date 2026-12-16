---
id: m05
titolo: Il reattore perturbato
sottotitolo: Sei perturbazioni registrate dalla sonda di un reattore in esercizio
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: perturbazione di un equilibrio; quoziente di reazione; variazione di pressione totale; gas inerte a volume costante; aggiunta di un reagente; sottrazione di un prodotto
fonti: O. Levenspiel, Chemical Reaction Engineering, 3ª edizione, Wiley, 1999, capitoli 1 e 5; M. Appl, Ammonia, Wiley-VCH, 1999, capitolo 3; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 15-6; Libro della galassia, capitolo «Perturbazioni dell’equilibrio», sezione «Il principio di Le Chatelier»
---

## Da dove vengono i dati {#provenienza}

Il reattore sperimentale della stazione è un recipiente da venti litri con pistone, riscaldatore, sei sensori e una sonda di campionamento che preleva cento microlitri ogni dieci secondi e li manda a un gascromatografo.

La reazione caricata è la dimerizzazione del biossido di azoto, scelta perché è veloce, reversibile e con un'entalpia grande. La tabella raccoglie sei perturbazioni imposte in sequenza durante una giornata di prove, con la composizione prima e trenta secondi dopo.

| Prova | Perturbazione | NO₂ prima | NO₂ dopo | p prima (bar) | p dopo (bar) |
|---|---|---|---|---|---|
| 1 | volume da 20 a 10 L | 3,40 | 4,82 | 1,02 | 1,79 |
| 2 | volume da 10 a 20 L | 4,82 | 3,41 | 1,79 | 1,02 |
| 3 | argon fino a 2,00 bar, volume fisso | 3,40 | 3,40 | 1,02 | 2,02 |
| 4 | argon a pressione costante | 3,40 | 2,71 | 1,02 | 1,02 |
| 5 | da 80 a 110 °C | 3,40 | 5,98 | 1,02 | 1,21 |
| 6 | prelievo del 20 % del dimero | 3,40 | 3,62 | 1,02 | 0,88 |

Le concentrazioni di biossido sono in millimoli al litro.

## Prima osservazione: la compressione e la sua inversa {#compressione}

Le prove 1 e 2 sono una l'inversa dell'altra, e il confronto serve da controllo di coerenza.

Dimezzando il volume, la concentrazione di biossido passa da 3,40 a 4,82 millimoli al litro. Il raddoppio immediato l'avrebbe portata a 6,80, quindi lo spostamento verso il dimero ne ha consumate 1,98, cioè quasi il trenta per cento.

Raddoppiando il volume si torna a 3,41, entro l'errore del valore iniziale. Il sistema è reversibile, e questo conferma che le prove misurano uno spostamento di equilibrio invece che una degradazione o una perdita.

La pressione segue lo stesso schema. Dimezzando il volume la pressione passa da 1,02 a 1,79 bar invece che a 2,04, perché lo spostamento ha fatto sparire molecole.

## Seconda osservazione: i due argon {#argon}

Le prove 3 e 4 sono quelle che il quaderno riporta a pagina intera, perché smentiscono l'applicazione affrettata del principio.

Nella prova 3, l'argon è stato aggiunto a volume fisso fino a raddoppiare la pressione totale. La concentrazione di biossido è rimasta 3,40, identica entro la terza cifra. Il sistema non si è mosso, perché le concentrazioni dei partecipanti non sono cambiate.

Nella prova 4, l'argon è stato aggiunto lasciando il pistone libero, così che la pressione totale restasse a 1,02 bar. Il volume è cresciuto e la concentrazione di biossido è scesa a 2,71 millimoli al litro. Il calo supera quello della sola diluizione, segno che il sistema si è spostato verso il biossido, come in un'espansione.

Il confronto fra le due prove è il dato sperimentale più utile dell'intera giornata, e Ingrid lo fa commentare a ogni tecnico nuovo.

## Terza osservazione: il riscaldamento {#riscaldamento}

La prova 5 mostra l'effetto della temperatura, e la sua entità sorprende.

Passando da 80 a 110 gradi, cioè da 353 a 383 kelvin, il biossido passa da 3,40 a 5,98 millimoli al litro: un aumento del settantasei per cento per trenta gradi. La reazione è esotermica con un'entalpia di meno 57,2 kilojoule per mole, quindi scaldare la sposta verso i reagenti.

Una parte dell'aumento viene dalla dilatazione impedita, perché il reattore era a volume costante. La separazione dei due contributi si fa calcolando la concentrazione totale di molecole dalla pressione e dalla temperatura, e il risultato è che lo spostamento dell'equilibrio spiega quasi tutto l'aumento.

## Quarta osservazione: il prelievo {#prelievo}

La prova 6 simula una sottrazione continua di prodotto, togliendo di colpo un quinto del dimero presente.

Il biossido sale da 3,40 a 3,62 millimoli al litro, cioè del sei e mezzo per cento. Lo spostamento va verso i reagenti, come previsto, perché togliere un prodotto riduce il quoziente e il sistema lo ricostituisce.

L'entità è modesta, e la ragione merita attenzione. Nel caso in esame il prodotto è la specie maggioritaria, quindi toglierne il venti per cento sposta poco; negli impianti dove il prodotto è minoritario, la stessa frazione sottratta produce spostamenti molto maggiori. Il quaderno riporta il confronto con l'impianto dell'acetato, dove togliere il venti per cento dell'acqua formata sposta la conversione di nove punti.

## Quinta osservazione: che cosa la tabella non dice {#manca}

Ingrid chiude le prove con l'elenco di ciò che i dati non contengono.

I tempi di riassestamento. Tutte le letture sono a trenta secondi, e il reattore potrebbe essere arrivato all'equilibrio in due secondi o esservi ancora in cammino. Una prova con letture ogni secondo è stata programmata.

Le perturbazioni combinate. Tutte le prove cambiano una grandezza alla volta, mentre un impianto reale cambia pressione e temperatura insieme, e la somma degli effetti separati non coincide necessariamente con l'effetto della variazione simultanea.

Le costanti calcolate. La tabella dà composizioni, e la costante a ciascuna temperatura va ricavata, cosa che richiede il coefficiente di estinzione e il bilancio sull'azoto totale.

## Domande {#esercizi}

::: esercizio Il controllo di reversibilità [base]
Perché le prove 1 e 2 insieme valgono più della sola prova 1?
>>> soluzione
Perché il ritorno al valore iniziale dimostra che la variazione osservata è uno spostamento di equilibrio invece di una perdita, di una degradazione o di un errore dello strumento.
:::

::: esercizio I due argon [medio]
Dai dati delle prove 3 e 4, spiega perché l'argon a volume fisso non sposta nulla.
>>> soluzione
Perché non cambia né il numero di moli dei partecipanti né il volume, quindi le loro concentrazioni restano identiche e il quoziente resta uguale alla costante. L'aumento di pressione totale è dovuto al solo argon.
:::

::: esercizio Il prelievo modesto [avanzato]
Perché togliere il venti per cento del dimero sposta il sistema di appena il sei per cento, mentre nell'impianto dell'acetato una sottrazione analoga sposta la conversione di nove punti?
>>> soluzione
Perché qui il dimero è la specie maggioritaria e il sistema ne ricostituisce buona parte con un piccolo consumo di biossido, mentre nell'acetato l'acqua sottratta è una specie il cui calo relativo cambia molto il quoziente.
:::

::: esercizio Il contributo della dilatazione [avanzato]
Nella prova 5, come si separa l'effetto dello spostamento da quello della dilatazione impedita?
>>> soluzione
Calcolando la concentrazione totale di molecole da pressione e temperatura prima e dopo: la parte dell'aumento spiegata dalla sola variazione del numero totale di molecole va attribuita allo spostamento, il resto all'effetto termico sulla densità.
:::
