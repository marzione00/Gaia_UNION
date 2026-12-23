---
id: m10
titolo: Le colture della miniera
sottotitolo: Sei anni a quattro metri, e una popolazione che ha smesso di cambiare
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: tasso di mutazione; mutazione; rottura del doppio filamento; mutazione vantaggiosa; distribuzione di Poisson
fonti: Serie di lunga durata del programma, stagioni 1-6; Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezione Esperimenti di lunga durata
c-gr: g/9.81
---

La miniera di solfuri a sei chilometri da {{colonia}} fornisce metalli alla colonia e, nel suo ramo esaurito, ospita l'esperimento più lungo del programma.

Il caso riguarda dodici colture lasciate a quattro metri di profondità per sei anni locali.

## L'impianto {#impianto}

| Parametro | Valore |
|---|---|
| profondità | 4,0 m |
| dose giornaliera | 1,6 µGy |
| dose in sei anni locali | 3,3 mGy |
| temperatura | −3 °C, stabile entro un grado |
| colture | 12, in crescita lenta |
| generazioni completate | 1 840 |

La quinta riga distingue questo esperimento da quelli nei pozzi: le colture crescono invece di restare dormienti, quindi riparano i danni e accumulano mutazioni per replicazione.

La sesta riga è il dato che rende l'esperimento prezioso, perché milleottocento generazioni sono abbastanza per osservare l'adattamento.

## Che cosa ci si aspettava {#attese}

| Previsione | Base |
|---|---|
| accumulo di circa 5 mutazioni per genoma | 0,003 per generazione per 1 840 |
| comparsa di varianti adattate al freddo | selezione in condizioni non ottimali |
| nessun effetto della radiazione | dose cento volte sotto quella di raddoppio |

La prima riga si ricava dalla regolarità di Drake, la terza dal confronto con la dose di raddoppio misurata nei pozzi.

## Che cosa si è trovato {#trovato}

| Coltura | Mutazioni accumulate | Varianti adattate al freddo |
|---|---|---|
| 1-4 | 4, 6, 5, 5 | sì in tutte |
| 5-8 | 7, 4, 5, 6 | sì in tutte |
| 9 | 310 | sì |
| 10 | 5 | sì |
| 11 | 290 | sì |
| 12 | 6 | sì |

Le colture nove e undici hanno accumulato cinquanta volte più mutazioni delle altre, e la differenza richiedeva una spiegazione.

| Verifica | Risultato |
|---|---|
| dose ricevuta dalle colture 9 e 11 | identica alle altre |
| posizione nel ramo della miniera | adiacenti alle altre |
| temperatura registrata | identica |
| sequenza dei geni di riparazione | mutata in entrambe |

L'ultima riga identifica la causa: entrambe le colture avevano perso la funzione di un gene della riparazione degli appaiamenti scorretti, diventando ipermutatrici.

## Perché gli ipermutatori compaiono {#ipermutatori}

Un ceppo con riparazione difettosa muta cento volte più del normale, quindi produce più varianti adattate e accumula anche più mutazioni dannose.

| Grandezza | Ceppo normale | Ipermutatore |
|---|---|---|
| tasso relativo | 1 | 50-200 |
| mutazioni per genoma per generazione, misurate qui | 0,003 | 0,19 |
| varianti vantaggiose per generazione in 10⁸ cellule | 300 | 3×10⁴ |
| carico di mutazioni dannose | basso | alto |

La terza riga spiega perché un ipermutatore si affermi in una popolazione che deve adattarsi: produce cento volte più varianti utili, e nelle prime centinaia di generazioni il vantaggio prevale sul carico.

| Fase dell'esperimento | Frazione di ipermutatori |
|---|---|
| generazione 0 | 0 |
| generazione 200 | 2 colture su 12 |
| generazione 900 | 2 su 12 |
| generazione 1 840 | 2 su 12 |

La frazione resta costante dopo la generazione duecento, e il quaderno delle sostituzioni annota che questo è l'esito atteso: l'ipermutatore conviene finché l'adattamento è in corso, e una volta completato il carico di mutazioni dannose ne impedisce l'ulteriore diffusione senza eliminarlo.

## Che cosa il caso stabilisce {#stabilisce}

**Primo punto.** La regolarità di Drake descrive bene le dieci colture normali, con una media di cinque mutazioni e mezzo contro le cinque e mezzo previste.

**Secondo punto.** Gli ipermutatori compaiono spontaneamente e si affermano in una frazione della popolazione quando l'adattamento è in corso.

**Terzo punto.** La radiazione a quattro metri non ha effetto misurabile, come previsto dal confronto con la dose di raddoppio.

Il terzo punto è un risultato negativo utile, perché conferma che l'esperimento di lunga durata misura la mutazione spontanea e non quella indotta, quindi fornisce il riferimento con cui confrontare i pozzi superficiali.

## Il costo di un ipermutatore {#costo}

L'esperimento ha permesso di misurare il carico che un ipermutatore porta, confrontando la velocità di crescita delle colture.

| Coltura | Tipo | Generazioni al giorno |
|---|---|---|
| 1-8, 10, 12 | normale | 0,90 |
| 9 | ipermutatore | 0,85 |
| 11 | ipermutatore | 0,83 |

Lo svantaggio è del sei per cento circa, misurabile perché l'esperimento è lungo.

| Grandezza | Ceppo normale | Ipermutatore |
|---|---|---|
| mutazioni dannose per generazione | 0,0008 | 0,048 |
| riduzione media di efficienza per mutazione dannosa | 1 % | 1 % |
| perdita attesa per generazione | 0,0008 % | 0,048 % |
| perdita osservata | riferimento | 6 % |

La quarta riga eccede di molto la terza, e la spiegazione sta nell'accumulo: dopo milleseicento generazioni un ipermutatore ha accumulato quasi ottanta mutazioni dannose, ciascuna con un effetto piccolo, e il loro prodotto riduce l'efficienza complessiva.

| Generazioni | Mutazioni dannose accumulate | Efficienza relativa prevista |
|---|---|---|
| 0 | 0 | 1,00 |
| 500 | 24 | 0,79 |
| 1 000 | 48 | 0,62 |
| 1 640 | 78 | 0,46 |

La previsione della quarta riga è molto peggiore dell'osservazione, pari al 94 per cento, e la discrepanza indica che la maggior parte delle mutazioni accumulate ha effetto molto inferiore all'uno per cento assunto.

Il quaderno delle sostituzioni annota che questa è la misura più utile emersa dall'esperimento: il carico osservato permette di stimare l'effetto medio di una mutazione dannosa, che risulta dell'ordine di otto centesimi di punto percentuale invece dell'uno per cento usato nelle stime di letteratura.

## Domande {#esercizi}

::: esercizio La previsione di Drake [base]
Con 0,003 mutazioni per genoma per generazione e 1 840 generazioni, quante mutazioni attese?
>>> soluzione
$0{,}003 \times 1\,840 = 5{,}5$ mutazioni per genoma.
:::

::: esercizio Gli ipermutatori [medio]
Perché le colture 9 e 11 avevano accumulato cinquanta volte più mutazioni?
>>> soluzione
Perché avevano perso la funzione di un gene della riparazione degli appaiamenti scorretti, diventando ipermutatrici. Il loro tasso era sessanta volte superiore, e il numero accumulato ne risente in proporzione.
:::

::: esercizio La frazione costante [avanzato]
Perché la frazione di ipermutatori resta a due colture su dodici invece di crescere?
>>> soluzione
Perché il vantaggio di un tasso alto si esaurisce con l'adattamento. Nelle prime generazioni la popolazione è lontana dalle condizioni ottimali e ogni variante utile viene premiata, quindi un ceppo che ne produce cento volte di più si diffonde. Una volta che le varianti vantaggiose principali si sono fissate, le mutazioni ulteriori sono quasi tutte neutre o dannose, e l'ipermutatore porta un carico proporzionale al proprio tasso.
:::
