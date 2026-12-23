---
id: m12
titolo: Quanto eccesso dà il puro caso
sottotitolo: Fluttuazioni statistiche e la dimensione del primo sistema replicante
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: eccesso enantiomerico; omochiralità; autocatalisi; miscela racemica
fonti: A. M. Shaw, Astrochemistry, §8.6; J. R. Taylor, An Introduction to Error Analysis, 2ª ed., cap. 10; Libro della galassia, capitolo «Chiralità e omochiralità», sezione Da dove viene la prima asimmetria
c-gr: g/9.81
---

Il frammento di meteorite incastonato nel cippo lungo la pista nord di {{colonia}} pesa sei grammi, e serve a Emmerich Zoll per una stima che si fa a mente.

La domanda è quanto eccesso enantiomerico il puro caso produca, e la risposta dipende da quante molecole si contano.

## Il conto di base {#base}

Se una molecola chirale si forma da reagenti achirali senza catalizzatori chirali, ciascuna molecola ha probabilità un mezzo di essere L e un mezzo di essere D.

Su $N$ molecole, la differenza fra i due conteggi ha valore atteso nullo e scarto tipo

$$\sigma_\Delta = \sqrt{N} .$$

L'eccesso enantiomerico tipico vale quindi

$$ee_{\text{tip}} = \frac{\sqrt{N}}{N} = \frac{1}{\sqrt{N}} .$$

La formula dice tutto: l'eccesso casuale cala come la radice del numero di molecole.

| N | ee tipico |
|---|---|
| 100 | 10 % |
| 10⁴ | 1 % |
| 10⁶ | 0,10 % |
| 10¹² | 1,0×10⁻⁴ % |
| 10¹⁸ | 1,0×10⁻⁷ % |
| 6×10²³ | 1,3×10⁻¹¹ % |

L'ultima riga corrisponde a una mole, cioè a quantità macroscopiche, e mostra che su scala di laboratorio il caso non produce nulla di misurabile.

## Che cosa significa per il volume {#volume}

Il conto diventa interessante quando si traduce il numero di molecole in un volume.

Una soluzione di amminoacidi con concentrazione $10^{-3}$ moli per litro contiene

$$6{,}022\times10^{23} \times 10^{-3} \times 10^{-3} = 6{,}0\times10^{17} \ \text{molecole per centimetro cubo} .$$

Il volume che contiene un milione di molecole vale quindi

$$V = \frac{10^{6}}{6{,}0\times10^{17}} = 1{,}7\times10^{-12} \ \text{cm}^3 ,$$

cioè un cubo di lato

$$l = (1{,}7\times10^{-12})^{1/3} = 1{,}2\times10^{-4} \ \text{cm} = 1{,}2 \ \mu\text{m} .$$

Un volume di poco più di un micrometro di lato contiene un milione di molecole e ha quindi un eccesso casuale tipico dello 0,1 per cento.

| Lato del cubo | Molecole contenute | ee tipico |
|---|---|---|
| 0,12 µm | 1,0×10³ | 3,2 % |
| 1,2 µm | 1,0×10⁶ | 0,10 % |
| 12 µm | 1,0×10⁹ | 3,2×10⁻³ % |
| 120 µm | 1,0×10¹² | 1,0×10⁻⁴ % |

La prima riga è notevole: un volume di un decimo di micrometro, confrontabile con un poro minerale o con una vescicola piccola, ha un eccesso casuale tipico del tre per cento.

## Il collegamento con l'amplificazione {#collegamento}

Il conto da solo non spiega l'omochiralità, perché un eccesso casuale in un volume minuscolo si annulla appena quel volume si mescola con i vicini.

Serve quindi che il sistema sia compartimentato, cioè che il volume con l'eccesso resti separato, e che l'amplificazione agisca prima che il mescolamento lo cancelli.

Il confronto fra i due tempi è il nocciolo della stima.

Il tempo di mescolamento per diffusione su una distanza $l$ vale

$$t_{\text{mix}} \approx \frac{l^2}{6D} ,$$

con $D$ attorno a $10^{-9}$ metri quadrati al secondo per una molecola piccola in acqua.

Per un micrometro:

$$t_{\text{mix}} = \frac{(10^{-6})^2}{6\times10^{-9}} = 1{,}7\times10^{-4} \ \text{s} .$$

L'amplificazione richiede, come il modulo sulla dimostrazione mostra, circa nove tempi caratteristici, e nessuna reazione di amplificazione nota ha tempi caratteristici di decine di microsecondi.

La conclusione è netta: in soluzione libera l'ipotesi del caso non funziona, perché il mescolamento è troppo rapido.

## Dove l'ipotesi può funzionare {#dove}

Perché il caso basti servono barriere.

| Compartimento | Dimensione | Tempo di scambio |
|---|---|---|
| vescicola lipidica | 1 µm | ore o giorni |
| poro minerale chiuso | 0,1-10 µm | giorni o anni |
| inclusione fluida in un cristallo | 1-100 µm | millenni |
| goccia in un'emulsione | 1-50 µm | minuti o ore |

La terza riga è quella che interessa a Ingrid Halvorsen: le inclusioni fluide nei cristalli sono volumi sigillati per tempi geologici, e contengono soluzioni concentrate.

Un'inclusione di dieci micrometri di lato contiene $6{,}0\times10^{8}$ molecole alla concentrazione assunta, quindi ha un eccesso casuale tipico di $4{,}1\times10^{-5}$, cioè lo 0,0041 per cento.

Il valore è piccolo, e l'amplificazione ha in compenso tutto il tempo che le serve.

## La stima finale {#finale}

Mettendo insieme i pezzi, l'ipotesi del caso richiede tre condizioni.

**Prima condizione.** Un compartimento abbastanza piccolo da avere una fluttuazione utile, cioè sotto il micrometro.

**Seconda condizione.** Un isolamento abbastanza lungo da permettere l'amplificazione, cioè giorni o più.

**Terza condizione.** Un meccanismo di amplificazione che funzioni in acqua, che resta da trovare.

Le prime due sono soddisfatte dalle inclusioni fluide più piccole e dai pori minerali; la terza è il problema aperto che accomuna tutte le ipotesi.

Zoll chiude la lezione osservando che la stima lascia l'ipotesi del caso indimostrata e indica dove cercarla, cioè in volumi piccoli, isolati e persistenti: esattamente i minerali che il giacimento di cristalli offre a poche ore di cammino.

## Domande {#esercizi}

::: esercizio L'eccesso casuale [base]
Quante molecole servono perché l'eccesso casuale tipico scenda sotto lo 0,01 per cento?
>>> soluzione
Da $1/\sqrt{N} < 10^{-4}$ si ricava $N > 10^{8}$, cioè cento milioni di molecole.
:::

::: esercizio Il tempo di mescolamento [medio]
Quanto tempo impiega una molecola a mescolarsi per diffusione su 10 micrometri, con $D = 10^{-9}$ metri quadrati al secondo?
>>> soluzione
$t = (10^{-5})^2/(6\times10^{-9}) = 1{,}7\times10^{-2}$ secondi, cioè diciassette millisecondi. Anche su dieci micrometri il mescolamento resta molto più rapido di qualunque reazione chimica di amplificazione.
:::

::: esercizio Il compromesso [avanzato]
L'eccesso casuale cresce al diminuire del volume, mentre l'amplificazione richiede abbastanza molecole da sostenere una reazione. Discutere se esista un volume ottimale e da che cosa dipenda.
>>> soluzione
Un volume troppo piccolo contiene poche molecole, quindi la reazione autocatalitica procede con fluttuazioni grandi e può estinguersi per caso prima di amplificare; un volume troppo grande ha un eccesso iniziale trascurabile.
:::
