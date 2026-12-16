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

Gli scarti sono positivi in tutte e cinque le righe, e crescono fino al turno dodici, e questo andamento sistematico è il risultato che l'esercitazione serve a far notare.

## L'errore sistematico da scoprire {#errore}

Lo scarto sistematico ha una causa che le classi trovano discutendo, e che Salas lascia scoprire.

Nella procedura i dadi nuovi vengono aggiunti dopo il lancio, quindi non partecipano all'estrazione del turno in cui entrano.

Il modello continuo invece li espone alla perdita fin dall'istante in cui entrano.

La correzione sposta la previsione verso l'alto di un turno, e con essa gli scarti dei turni avanzati scendono sotto l'unità.

| Turno | Previsione corretta | Osservato |
|---|---|---|
| 2 | 15,2 | 11,2 |
| 4 | 21,5 | 19,4 |
| 8 | 29,0 | 29,0 |
| 12 | 32,6 | 33,4 |
| 20 | 35,2 | 35,8 |

La correzione migliora l'accordo nei turni avanzati e lo peggiora nei primi, perché nei primi turni lo sfasamento di un turno pesa molto di più.

La lezione metodologica è che un modello continuo applicato a un processo a passi discreti sbaglia di circa mezzo passo, e che l'errore conta solo quando i passi sono pochi.

## La fluttuazione {#fluttuazione}

L'ultima parte dell'esercitazione riguarda l'ampiezza delle oscillazioni attorno al valore stazionario.

I sei gruppi hanno registrato, negli ultimi dieci turni, uno scarto tipo medio di 5,4 dadi attorno a 36.

La previsione teorica per un processo di nascita e morte è che lo scarto tipo valga la radice del valore stazionario, cioè sei.

L'accordo fra 5,4 e 6,0 chiude l'esercitazione, e introduce il fatto che una concentrazione stazionaria oscilla sempre, con ampiezza relativa tanto minore quanto più grande è il numero di molecole.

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
Spiegare perché la fluttuazione attorno al valore stazionario abbia ampiezza pari alla radice di quel valore, e che cosa implica per le concentrazioni chimiche.
>>> soluzione
Perché l'uscita di ciascun dado è un evento indipendente con probabilità fissa, quindi il numero di uscite per turno segue una distribuzione binomiale, il cui scarto tipo vale la radice del prodotto fra numero di prove e probabilità.
:::
