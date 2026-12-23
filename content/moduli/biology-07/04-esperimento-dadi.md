---
id: m04
titolo: Dadi che nascono e muoiono
sottotitolo: Simulare produzione e decomposizione con un vassoio di dadi
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: valore stazionario; decomposizione del primo ordine; tempo di dimezzamento
fonti: Libro della galassia, capitolo «Miller-Urey e la sintesi prebiotica», sezione Un'esperienza: dadi che nascono e muoiono; J. R. Taylor, An Introduction to Error Analysis, 2ª ed., cap. 11
c-gr: g/9.81
---

Le serre di {{colonia}} ospitano l'esercitazione sui dadi perché sono l'unico ambiente dove il rumore di sessanta dadi lanciati su un vassoio non disturba nessuno.

Vittorio Salas la usa come introduzione al modello dell'accumulo, prima di qualunque formula.

## Materiale e procedura {#procedura}

Servono una sessantina di dadi comuni, un vassoio con i bordi e un foglio a quadretti.

**La procedura si svolge a turni.**

1. Si parte con il vassoio vuoto.
2. A ogni turno si lanciano tutti i dadi presenti nel vassoio.
3. Si tolgono i dadi che mostrano il sei.
4. Si aggiungono sei dadi nuovi.
5. Si conta quanti dadi restano e si annota il numero.

Si ripete per almeno trenta turni e si riporta il conteggio in un grafico.

L'esercitazione prevede poi due varianti: aggiungere tre dadi invece di sei, e togliere i dadi che mostrano cinque oppure sei.

## Che cosa rappresenta {#rappresenta}

La corrispondenza con il modello chimico è punto per punto.

| Elemento dell'esperimento | Grandezza chimica |
|---|---|
| dadi nel vassoio | molecole in soluzione |
| dadi aggiunti per turno | produzione $P$ |
| probabilità di mostrare sei | costante di decomposizione $k$ |
| turno | unità di tempo |
| numero stazionario di dadi | concentrazione stazionaria |

Ogni dado ha probabilità un sesto di essere tolto a ogni turno, indipendentemente da quanto tempo sia rimasto nel vassoio.

Questa indipendenza dal passato è la proprietà che definisce un processo del primo ordine, e l'esperimento la rende tangibile: nessuno guarda da quanti turni un dado sia lì.

Il tempo di dimezzamento si ricava da

$$\left(\frac{5}{6}\right)^{n} = \frac{1}{2} \quad \Longrightarrow \quad n = \frac{\ln 2}{\ln(6/5)} = 3{,}80 \ \text{turni} .$$

## La previsione {#previsione}

Il valore stazionario si ottiene uguagliando i dadi tolti in media a quelli aggiunti.

Se nel vassoio ci sono $N$ dadi, quelli tolti in media a ogni turno sono $N/6$, quindi

$$\frac{N}{6} = 6 \quad \Longrightarrow \quad N = 36 .$$

| Variante | Dadi aggiunti | Probabilità di uscita | N stazionario previsto |
|---|---|---|---|
| base | 6 | 1/6 | 36 |
| produzione dimezzata | 3 | 1/6 | 18 |
| uscita raddoppiata | 6 | 2/6 | 18 |
| entrambe | 3 | 2/6 | 9 |

Le due righe centrali danno lo stesso valore, e questa coincidenza è il punto didattico dell'esercitazione: dimezzare la produzione e dimezzare la stabilità hanno lo stesso effetto sul valore stazionario.

## I risultati della classe {#risultati}

La tabella riporta la media di sei gruppi, con trenta turni ciascuno.

| Turno | Dadi presenti, media dei gruppi |
|---|---|
| 1 | 6,0 |
| 2 | 11,2 |
| 4 | 19,4 |
| 6 | 25,1 |
| 8 | 29,0 |
| 12 | 33,4 |
| 20 | 35,8 |
| 30 | 36,2 |

L'andamento riproduce la curva esponenziale prevista, e il valore finale coincide con la previsione entro l'incertezza.

Il confronto quantitativo si fa con la formula del modello, che per turni interi dà

$$N(t) = 36 \left[1 - \left(\frac{5}{6}\right)^{t}\right] .$$

| Turno | Previsione | Osservato |
|---|---|---|
| 2 | 11,0 | 11,2 |
| 4 | 18,6 | 19,4 |
| 8 | 27,6 | 29,0 |
| 12 | 32,0 | 33,4 |
| 20 | 35,1 | 35,8 |

Gli scarti sono positivi in tutte e cinque le righe, e crescono fino al turno dodici, e questo andamento è quello che l'esercitazione serve a far discutere.

## Uno scarto da giudicare {#errore}

Le classi propongono spesso un errore sistematico, e Salas chiede di metterlo alla prova prima di crederci.

Nella procedura i dadi nuovi entrano dopo il lancio e il conteggio viene per ultimo: la formula per turni interi descrive esattamente questa sequenza.

Aggiungere i dadi prima del lancio esporrebbe subito anche quelli nuovi, e il valore stazionario scenderebbe a trenta, lontano dal dato.

Resta l'ipotesi di un turno contato in meno, cioè di una previsione spostata in avanti di un turno.

| Turno | Previsione spostata di un turno | Osservato |
|---|---|---|
| 2 | 15,2 | 11,2 |
| 4 | 21,5 | 19,4 |
| 8 | 29,0 | 29,0 |
| 12 | 32,6 | 33,4 |
| 20 | 35,2 | 35,8 |

Lo spostamento migliora l'accordo nei turni avanzati e lo rovina nei primi, dove un turno pesa molto di più, quindi anche questa ipotesi cade.

La spiegazione che resta è il caso. Lo scarto tipo di un gruppo è di circa quattro dadi, quindi quello della media di sei gruppi arriva a 1,6, quanto lo scarto più grande della tabella; il segno comune viene dal fatto che ogni turno eredita quasi tutti i dadi del precedente.

## La fluttuazione {#fluttuazione}

L'ultima parte dell'esercitazione riguarda l'ampiezza delle oscillazioni attorno al valore stazionario.

I sei gruppi hanno registrato, negli ultimi dieci turni, uno scarto tipo medio di 3,8 dadi attorno a 36.

La previsione teorica è 4,0: le uscite fluttuano, mentre gli ingressi sono fissi a sei. Se anche gli ingressi fossero casuali, come in una soluzione, lo scarto tipo salirebbe alla radice del valore stazionario, cioè a sei.

L'accordo fra 3,8 e 4,0 chiude l'esercitazione, e introduce il fatto che una concentrazione stazionaria oscilla sempre, con ampiezza relativa tanto minore quanto più grande è il numero di molecole.

Per un volume di soluzione con $10^{15}$ molecole, l'ampiezza relativa della fluttuazione vale una parte su trentadue milioni, quindi invisibile.

## Domande {#esercizi}

::: esercizio Il valore stazionario con otto dadi [base]
Aggiungendo otto dadi per turno e togliendo quelli che mostrano sei, quale valore stazionario si prevede?
>>> soluzione
$N/6 = 8$, quindi $N = 48$ dadi.
:::

::: esercizio Il tempo di dimezzamento [medio]
Quale tempo di dimezzamento ha un processo in cui si tolgono i dadi che mostrano quattro, cinque o sei?
>>> soluzione
La probabilità di sopravvivere a un turno vale un mezzo, quindi il tempo di dimezzamento è esattamente un turno.
:::

::: esercizio Perché l'ampiezza è la radice [avanzato]
Spiegare perché in una soluzione la fluttuazione attorno al valore stazionario abbia ampiezza pari alla radice di quel valore, e che cosa implica per le concentrazioni chimiche.
>>> soluzione
Perché l'arrivo e la scomparsa di ciascuna molecola sono eventi indipendenti con probabilità fissa, quindi il numero di molecole presenti segue una distribuzione di Poisson, il cui scarto tipo vale la radice della media. Con molte molecole l'ampiezza relativa diventa invisibile. Nei dadi gli ingressi sono fissi, quindi lo scarto è minore.
:::
