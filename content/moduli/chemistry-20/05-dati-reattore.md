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
| 1 | volume da 20 a 10 L | 29,8 | 50,7 | 1,02 | 1,91 |
| 2 | volume da 10 a 20 L | 50,7 | 29,9 | 1,91 | 1,02 |
| 3 | argon fino a raddoppiare la pressione, volume fisso | 29,8 | 29,8 | 1,02 | 2,04 |
| 4 | argon a pressione costante, volume cresciuto di un quarto | 29,8 | 24,9 | 1,02 | 1,02 |
| 5 | da 80 a 110 °C | 29,8 | 36,2 | 1,02 | 1,21 |
| 6 | prelievo del 20 % del dimero | 29,8 | 28,6 | 1,02 | 0,97 |

Le concentrazioni di biossido sono in millimoli al litro.

## Prima osservazione: la compressione e la sua inversa {#compressione}

Le prove 1 e 2 sono una l'inversa dell'altra, e il confronto serve da controllo di coerenza.

Dimezzando il volume, la concentrazione di biossido passa da 29,8 a 50,7 millimoli al litro. Il raddoppio immediato l'avrebbe portata a 59,6, quindi lo spostamento verso il dimero ne ha consumate 8,9, cioè il quindici per cento.

Raddoppiando il volume si torna a 29,9, entro l'errore del valore iniziale. Il sistema è reversibile, e questo conferma che le prove misurano uno spostamento di equilibrio invece che una degradazione o una perdita.

La pressione segue lo stesso schema. Dimezzando il volume la pressione passa da 1,02 a 1,91 bar invece che a 2,04, perché lo spostamento ha fatto sparire molecole.

## Seconda osservazione: i due argon {#argon}

Le prove 3 e 4 sono quelle che il quaderno riporta a pagina intera, perché smentiscono l'applicazione affrettata del principio.

Nella prova 3, l'argon è stato aggiunto a volume fisso fino a raddoppiare la pressione totale. La concentrazione di biossido è rimasta 29,8, identica entro la terza cifra. Il sistema non si è mosso, perché le concentrazioni dei partecipanti non sono cambiate.

Nella prova 4, l'argon è stato aggiunto lasciando il pistone libero, così che la pressione totale restasse a 1,02 bar. Il volume è cresciuto di un quarto e la concentrazione di biossido è scesa a 24,9 millimoli al litro. La sola diluizione l'avrebbe portata a 23,8: il calo minore è il segno che il sistema si è spostato verso il biossido, come in un'espansione.

Il confronto fra le due prove è il dato sperimentale più utile dell'intera giornata, e Ingrid lo fa commentare a ogni tecnico nuovo.

## Terza osservazione: il riscaldamento {#riscaldamento}

La prova 5 mostra l'effetto della temperatura.

Passando da 80 a 110 gradi, cioè da 353 a 383 kelvin, il biossido passa da 29,8 a 36,2 millimoli al litro: un aumento del ventuno per cento per trenta gradi. La reazione è esotermica con un'entalpia di meno 57,2 kilojoule per mole, quindi scaldare la sposta verso i reagenti.

Tutto l'aumento viene dallo spostamento, perché a volume costante il riscaldamento da solo lascia le concentrazioni dove sono. La pressione sale da 1,02 a 1,21 bar, e lì i contributi sono due: il rapporto fra le temperature la porterebbe a 1,11, e il resto viene dalle molecole in più.

## Quarta osservazione: il prelievo {#prelievo}

La prova 6 simula un passo di una sottrazione di prodotto, togliendo di colpo un quinto del dimero presente.

Il biossido scende da 29,8 a 28,6 millimoli al litro, cioè del quattro per cento. Lo spostamento va verso il prodotto, come previsto, perché togliere un prodotto riduce il quoziente e il sistema lo ricostituisce.

L'entità è modesta, e la ragione merita attenzione. Il prelievo è stato fatto una volta sola, e il sistema ha compensato ricostituendo sei decimi del dimero tolto. Il quaderno riporta il confronto con l'impianto dell'acetato: anche lì togliere una volta sola il venti per cento dell'acqua formata sposta la conversione di poco più di due punti, mentre la distillazione continua la porta dal sessantasette al novantadue per cento.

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
Perché togliere una volta sola il venti per cento del dimero sposta il biossido di appena il quattro per cento, mentre la distillazione dell'acqua porta la conversione dell'acetato dal sessantasette al novantadue per cento?
>>> soluzione
Perché la prima è una sottrazione unica, che il sistema compensa ricostituendo circa sei decimi di quanto è stato tolto; la seconda è continua, quindi il quoziente resta sempre sotto la costante e gli spostamenti si accumulano.
:::

::: esercizio I due contributi alla pressione [avanzato]
Nella prova 5, come si separano i due contributi all'aumento di pressione?
>>> soluzione
Moltiplicando la pressione iniziale per il rapporto fra le temperature assolute, che dà la pressione che si avrebbe senza spostamento; il resto dell'aumento si deve alle molecole in più prodotte dalla dissociazione del dimero.
:::
