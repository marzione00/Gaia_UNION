---
id: m17
titolo: L'entalpia di formazione dell'ossido di magnesio
sottotitolo: La relazione di laboratorio di una classe di {{colonia}}, scritta nel vecchio laboratorio della miniera abbandonata di {{pianeta}}: due misure nel calorimetro a tazza, un valore di tabella preso in prestito e la legge di Hess che, combinandoli, dà il calore di una reazione che la scuola non potrebbe mai eseguire
tipo: relazione
livello: applica
minuti: 50
luogo: sito:miniera-abbandonata
concetti: legge di Hess; entalpie standard di formazione; calorimetro a pressione costante; capacità termica e calore specifico; entalpia e variazione di entalpia
fonti: A. I. Vogel, Vogel's Textbook of Quantitative Chemical Analysis, 6ª edizione, Prentice Hall, 2000, capitolo 10; J. D. Cox, D. D. Wagman, V. A. Medvedev, CODATA Key Values for Thermodynamics, Hemisphere, 1989; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998, voce «MgO»; Libro della galassia, capitolo «Termochimica e calorimetria», sezione «La legge di Hess»
---
## Scopo {#scopo}

Il vecchio laboratorio della miniera abbandonata di {{pianeta}}, dove si analizzavano i minerali, ha ancora i banchi e una cappa funzionante, e la classe di Tiago Ferreira lo usa per gli esperimenti che richiedono acidi. L'obiettivo di oggi è misurare l'entalpia standard di formazione dell'ossido di magnesio, cioè il calore della reazione

$$\mathrm{Mg(s) + \tfrac{1}{2}\,O_2 \longrightarrow MgO(s)} .$$

La reazione diretta è spettacolare e inutilizzabile: il magnesio brucia con una fiamma accecante, a temperatura altissima, e nessun calorimetro della scuola la conterrebbe. Su {{pianeta}}, per di più, l'aria è priva d'ossigeno, e la combustione richiederebbe ossigeno puro dalle bombole. La legge di Hess permette di arrivare allo stesso numero con due reazioni mansuete.

## Il progetto delle misure {#progetto}

Le due reazioni misurabili sono l'attacco del magnesio metallico e quello del suo ossido da parte dell'acido cloridrico:

$$\mathrm{Mg + 2\,HCl \longrightarrow MgCl_2 + H_2} \qquad \Delta H_1$$

$$\mathrm{MgO + 2\,HCl \longrightarrow MgCl_2 + H_2O} \qquad \Delta H_2$$

Alla coppia si aggiunge un terzo dato, che la classe prende dalle tabelle invece di misurarlo, perché richiederebbe la combustione dell'idrogeno:

$$\mathrm{H_2 + \tfrac{1}{2}\,O_2 \longrightarrow H_2O(l)} \qquad \Delta H_3 = -285{,}8\ \text{kJ mol}^{-1} .$$

Combinando la prima, l'inversa della seconda e la terza si ottiene la reazione cercata, e quindi

$$\Delta H^\circ_{\mathrm{f}}(\mathrm{MgO}) = \Delta H_1 - \Delta H_2 + \Delta H_3 .$$

## Apparato {#apparato}

Calorimetro a tazza con costante 20 joule per kelvin, termometro al decimo di grado, agitatore, bilancia al milligrammo; acido cloridrico 1,00 molare; nastro di magnesio pulito con carta abrasiva; ossido di magnesio in polvere, essiccato in stufa. Il magnesio libera idrogeno: la cappa resta accesa e nessuna fiamma è ammessa sul banco.

## Procedura {#procedura}

In cento millilitri d'acido cloridrico 1,00 molare, misurati con una pipetta e lasciati stabilizzare nella tazza, si versano 0,300 grammi di magnesio, e si segue la temperatura ogni quindici secondi fino a tre minuti dopo il massimo. Si ripete l'operazione con cento millilitri d'acido fresco e 0,800 grammi d'ossido di magnesio. In entrambi i casi l'acido è in eccesso, perché contiene 0,100 moli contro le 0,0247 e 0,0397 moli richieste dalla stechiometria.

La temperatura finale si ottiene estrapolando indietro il tratto di raffreddamento, come prescrive il modulo sui calorimetri.

## Dati {#dati}

| Prova | Massa (g) | Moli | $\Delta T$ (K) | $q$ (J) | $\Delta H$ (kJ mol⁻¹) |
|---|---|---|---|---|---|
| magnesio | 0,300 | 0,01234 | 12,6 | 5530 | −448 |
| ossido | 0,800 | 0,01985 | 6,5 | 2850 | −144 |

Il calore si calcola con $q = (m\,c + C_{\text{cal}})\,\Delta T$, con la massa della soluzione assunta pari a cento grammi e il calore specifico dell'acqua.

## Analisi {#analisi}

Applicando la combinazione prevista:

$$\Delta H^\circ_{\mathrm{f}}(\mathrm{MgO}) = -448 - (-144) + (-285{,}8) = -590\ \text{kJ mol}^{-1} .$$

Il valore accettato è $-601{,}6$ kilojoule per mole: la misura della classe si discosta dell'1,9 per cento, un risultato buono per un calorimetro a tazza.

Gli studenti verificano il segno di ciascun termine prima di sommare, perché è l'errore più frequente di questo esperimento: la seconda reazione entra con il segno cambiato, essendo percorsa al contrario, e scambiare i due segni produrrebbe un valore di $-878$, sbagliato di quasi il cinquanta per cento.

## Fonti di errore {#errori}

La prima è la perdita di calore verso l'ambiente, che abbassa entrambe le misure dello stesso verso: nella combinazione, però, i due errori si sottraggono in parte, perché $\Delta H_2$ entra con il segno opposto. È la ragione per cui il risultato finale è più accurato di quanto le due misure singole lascerebbero sperare.

La seconda è l'ossido superficiale del nastro di magnesio, che lo fa pesare più del metallo che contiene e abbassa il calore per mole: per questo il nastro si pulisce con la carta abrasiva appena prima della pesata.

La terza è l'ossido di magnesio in polvere, che assorbe umidità e anidride carbonica dall'aria trasformandosi in idrossido e carbonato; un campione vecchio dà un calore minore, perché una parte della polvere ha già reagito. La classe ha usato polvere essiccata in stufa il giorno prima.

La quarta è lo scioglimento lento dell'ossido, che richiede quasi due minuti contro i venti secondi del metallo: più la reazione dura, più calore se ne va nell'ambiente durante la misura, e l'estrapolazione diventa importante.

## Conclusioni {#conclusioni}

Due misure su meno di un grammo di sostanza ciascuna, condotte a temperatura ambiente in un bicchiere di polistirolo, più un valore di tabella, danno il calore di una reazione che avviene a duemila gradi con una fiamma che non si può guardare. La relazione si chiude con la frase che Tiago ha fatto scrivere a tutti: la legge di Hess è il modo in cui si misura ciò che sfugge a ogni misura diretta.

Gli studenti aggiungono un'osservazione pratica. Il terzo dato, l'entalpia di formazione dell'acqua, è stato preso dalle tabelle; e quelle tabelle sono a loro volta il risultato di misure fatte con lo stesso metodo, combinando reazioni accessibili. L'intero edificio delle entalpie di formazione poggia su un numero ristretto di misure dirette, collegate fra loro dalla legge di Hess.

## La verifica con un terzo campione {#verifica}

Per controllare la misura dell'ossido, la classe ha ripetuto la seconda prova con una polvere presa da un barattolo aperto da mesi. L'aumento di temperatura è stato di 5,4 gradi invece di 6,5, cioè un calore per mole di $-120$ kilojoule contro i $-144$ del campione fresco.

La differenza si spiega con l'alterazione della polvere. L'ossido di magnesio all'aria assorbe acqua e anidride carbonica, trasformandosi in idrossido e in carbonato; quelle due sostanze reagiscono con l'acido liberando meno calore dell'ossido, perché hanno già compiuto una parte del cammino. La classe ha verificato l'ipotesi riscaldando un campione del barattolo vecchio a quattrocento gradi, che decompone l'idrossido e il carbonato restituendo l'ossido: ripetuta la misura, il valore è tornato a $-142$ kilojoule per mole.

Il controllo insegna due cose. La prima è che un reagente va considerato parte dell'apparato sperimentale, e la sua storia conta quanto la taratura del termometro. La seconda è che un'anomalia, se si ha un'ipotesi, si può provare: scaldare la polvere e rifare la misura ha trasformato un sospetto in una conclusione.

## Domande {#esercizi}

::: esercizio Il segno invertito [medio]
Quale valore si otterrebbe sommando i tre termini senza invertire il segno della seconda reazione? Di quanto sarebbe l'errore?
>>> soluzione
$-448 - 144 - 285{,}8 = -878$ kilojoule per mole, sbagliato di 288, cioè del 48 per cento.
:::

::: esercizio Il magnesio ossidato [medio]
Se il nastro di magnesio contenesse il 5 per cento in massa d'ossido, quale calore per mole si misurerebbe, partendo dal valore vero di $-466{,}9$?
>>> soluzione
Le moli di metallo sarebbero il 95 per cento di quelle calcolate dalla massa, e il calore per mole risulterebbe $0{,}95 \times 466{,}9 \approx 444$ kilojoule, con un errore in difetto del 5 per cento.
:::
