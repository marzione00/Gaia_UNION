---
id: m08
titolo: Quanto combustibile per una notte
sottotitolo: Un dialogo al campo di una spedizione su {{pianeta}} fra la responsabile dei combustibili e un giovane geologo che deve preparare il carico: la potenza dispersa dalla tenda, le ventidue ore di notte, il confronto fra bruciare metano e scaldare con le batterie, e le pietre che si scaldano di giorno per restituire calore di notte
tipo: dialogo
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: potere calorifico dei combustibili; capacità termica e calore specifico; calore e lavoro; entalpia e variazione di entalpia; ordini di grandezza
fonti: ASHRAE Handbook, Fundamentals, 2021, capitolo 18; Ullmann's Encyclopedia of Industrial Chemistry, voce «Natural Gas», Wiley-VCH; D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 85ª edizione, CRC Press, 2004, sezione 12; Libro della galassia, capitolo «Termochimica e calorimetria», sezioni «Calore e capacità termica» e «I combustibili»
c-notte: dayH/2
---
## La scena {#scena}

Il campo è una tenda rigida ancorata alla roccia, a due giorni di rover da {{colonia}}. La squadra resterà fuori dieci giorni per un rilievo, e Borna, geologo al primo incarico, prepara il carico sotto la supervisione di Eleni Vasilakis, in collegamento dalla colonia. La difficoltà è la notte: il giorno di {{pianeta}} dura circa {{dayH|0}} ore, e la notte, con essa, dura circa {{notte|0}}.

## Il dialogo {#dialogo}

**Borna.** Il manuale della tenda dà una superficie disperdente di venti metri quadrati e un coefficiente di 1,5 watt per metro quadrato e per kelvin. Dentro vogliamo diciotto gradi, e di notte fuori arriva a meno ventidue.

**Eleni.** Comincia dalla potenza. Quanto vale il salto di temperatura?

**Borna.** Quaranta kelvin. Quindi $1{,}5 \times 20 \times 40 = 1200$ watt.

**Eleni.** Un radiatore domestico. E per una notte intera?

**Borna.** Ventidue ore sono 79 200 secondi: 95 megajoule.

**Eleni.** Bene. Ora traduci in metano. La stufa della tenda scarica i fumi all'esterno.

**Borna.** Allora uso il potere calorifico inferiore, 50 megajoule per chilogrammo. Fa 1,9 chilogrammi a notte. Per dieci giorni, cioè cinque notti del pianeta, circa dieci chilogrammi.

**Eleni.** Più il rendimento della stufa, che non è uno.

**Borna.** Con l'85 per cento diventano 11,2 chilogrammi. Meno di quanto temessi.

**Eleni.** Il metano è un combustibile denso d'energia, ed è il motivo per cui la colonia lo produce. Ora confronta con l'altra possibilità: scaldare con la corrente delle batterie.

**Borna.** Novantacinque megajoule sono 26 kilowattora. Le nostre batterie pesano circa cinque chilogrammi per kilowattora, quindi centotrenta chilogrammi per una notte sola. Impossibile.

**Eleni.** Ecco perché si porta un combustibile. Un chilogrammo di metano vale, come energia termica, una settantina di chilogrammi di batteria. La corrente si porta dietro per i motori e gli strumenti, dove serve davvero.

## Le pietre {#pietre}

**Borna.** Nel manuale c'è una nota sull'accumulo termico. Dice di scaldare pietre al sole durante il giorno e tenerle dentro la tenda la notte. Conviene?

**Eleni.** Fai il conto. Il granito ha un calore specifico di 0,79 joule per grammo e per kelvin. Cento chilogrammi di pietre scaldate di sessanta gradi quanto restituiscono?

**Borna.** $100\,000 \times 0{,}79 \times 60$, cioè 4,7 megajoule. Il cinque per cento della notte.

**Eleni.** E quanto pesano?

**Borna.** Cento chilogrammi per cinque per cento. Il metano equivalente pesa cento grammi.

**Eleni.** Quindi?

**Borna.** Le pietre si raccolgono sul posto. Non pesano sul carico, pesano sul lavoro di chi le sposta.

**Eleni.** Esatto, ed è il motivo per cui la nota esiste. L'accumulo in pietre conviene quando il materiale è già lì, mai quando va trasportato. Lo stesso vale per l'acqua: un bidone da cinquanta litri scaldato a cinquanta gradi restituisce, raffreddandosi a venti, poco più di sei megajoule, e il bidone lo porti comunque per bere.

## L'aria della tenda {#aria}

**Borna.** Un'ultima cosa. Quando apro la porta, quanto perdo?

**Eleni.** L'aria di {{pianeta}} è densa: alla pressione di {{pBar|1}} bar, un metro cubo pesa più di quattro chilogrammi e mezzo. Se cambi otto metri cubi d'aria, quanta energia serve per riscaldarla di quaranta gradi?

**Borna.** Trentasette chilogrammi d'aria, con calore specifico circa uno: 1,5 megajoule. Una porta aperta mi costa l'equivalente di venti minuti di stufa.

**Eleni.** E su un pianeta con l'aria della Terra ti costerebbe un quarto di quello. La doppia porta della tenda non è un lusso.

## Il carico finale {#carico}

| Voce | Massa |
|---|---|
| metano per cinque notti | 11,2 kg |
| margine del venti per cento | 2,2 kg |
| bombole e stufa | 9,0 kg |
| totale termico | 22,4 kg |

Borna annota nel quaderno la frase che Eleni gli ripete a ogni spedizione: la prima domanda è sempre quanti watt, la seconda quante ore, e solo la terza quale combustibile.

## Il margine e il freddo vero {#margine}

**Borna.** Un'ultima verifica. Il manuale dà meno ventidue gradi come minimo notturno medio. Se una notte scendesse a meno trentacinque?

**Eleni.** Rifai il conto con il salto giusto.

**Borna.** Il salto diventa cinquantatré kelvin invece di quaranta: la potenza sale a 1590 watt e la notte costa 126 megajoule, cioè 2,5 chilogrammi di metano invece di 1,9. Il trenta per cento in più.

**Eleni.** Ed è il motivo del margine del venti per cento, che copre quasi tre notti eccezionali su cinque. Se le previsioni danno un'ondata di freddo, il margine si porta al quaranta.

**Borna.** Posso anche abbassare la temperatura interna.

**Eleni.** Certo, ed è la leva più efficace, perché il consumo è proporzionale al salto. Scendere da diciotto a quattordici gradi riduce il salto da quaranta a trentasei: il dieci per cento di metano in meno, al prezzo di dormire vestiti. In spedizione si fa.

**Borna.** E isolare meglio la tenda?

**Eleni.** È la leva migliore, perché agisce sul coefficiente, e si decide quando si costruisce la tenda invece che la sera prima di partire. Il doppio telo in dotazione porta il coefficiente da 1,5 a 1,1 watt per metro quadrato e per kelvin: un quarto di metano in meno per tutte le notti.

## Domande {#esercizi}

::: esercizio La tenda più grande [medio]
Una tenda con trenta metri quadrati disperdenti e lo stesso coefficiente, con un salto di trenta kelvin, quanto metano consuma in una notte di {{pianeta}}, con stufa all'85 per cento?
>>> soluzione
La potenza è $1{,}5 \times 30 \times 30 = 1350$ watt; in ventidue ore sono 107 megajoule, cioè $107/(50 \times 0{,}85) \approx 2{,}5$ chilogrammi.
:::

::: esercizio L'accumulo in acqua [medio]
Quanta acqua servirebbe, scaldata a cinquanta gradi e raffreddata a venti, per coprire metà della notte da 95 megajoule?
>>> soluzione
$47{,}5 \times 10^6/(4186 \times 30) \approx 378$ chilogrammi: una massa impossibile da trasportare.
:::
