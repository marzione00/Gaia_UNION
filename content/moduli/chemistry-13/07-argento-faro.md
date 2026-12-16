---
id: m07
titolo: La cartuccia d'argento del faro
sottotitolo: Due errori nel registro del faro di {{pianeta}}: un sale d'argento scelto confrontando i prodotti di solubilità di sali di formula diversa, che rilascia nell'acqua venti volte più argento del previsto, e un calcolo che aveva dimenticato il cloruro già presente nel serbatoio
tipo: errore
livello: base
minuti: 30
luogo: sito:faro
concetti: confronto delle solubilità; solubilità molare; effetto dello ione comune; prodotto di solubilità
fonti: World Health Organization, Guidelines for Drinking-water Quality, 4ª edizione con addendum, 2022, scheda sull'argento; D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 85ª edizione, CRC Press, 2004, sezione 8; Libro della galassia, capitolo «Solubilità ed equilibrio eterogeneo», sezioni «Confrontare le solubilità», «L'effetto dello ione comune» ed «Errori frequenti»
---
## La prima annotazione {#annotazione}

Il faro che segnala la pista di {{colonia}} ha un serbatoio d'acqua per il custode, riempito una volta al mese. Per impedire che vi crescano batteri, il manuale prevede una cartuccia contenente un sale d'argento poco solubile: gli ioni argento che si sciolgono nell'acqua, in quantità piccolissime, bastano a disinfettarla. Le linee guida per l'acqua potabile considerano accettabile fino a circa un decimo di milligrammo d'argento per litro. Il magazzino offre due sali: cloruro d'argento, con un prodotto di solubilità di $1{,}77\cdot10^{-10}$, e carbonato d'argento, con $8{,}5\cdot10^{-12}$. Il custode sceglie il carbonato, e annota nel registro: «Scelto il sale con il prodotto di solubilità più piccolo, rilascia meno argento.» Un mese dopo, l'analisi dell'acqua trova circa trenta milligrammi d'argento per litro, trecento volte il limite.

## Dove sta l'errore {#errore}

I prodotti di solubilità di sali di formula diversa non si confrontano direttamente. Il cloruro d'argento libera un argento per ogni cloruro, e $K_{\mathrm{sp}} = s^2$; il carbonato d'argento, $\mathrm{Ag_2CO_3}$, libera due argenti per ogni carbonato, e $K_{\mathrm{sp}} = (2s)^2 s = 4s^3$. Calcolando le solubilità:

$$s_{\mathrm{AgCl}} = \sqrt{1{,}77\cdot10^{-10}} \approx 1{,}3\cdot10^{-5}\ \text{mol/L} , \qquad s_{\mathrm{Ag_2CO_3}} = \sqrt[3]{\frac{8{,}5\cdot10^{-12}}{4}} \approx 1{,}3\cdot10^{-4}\ \text{mol/L} .$$

Il carbonato si scioglie dieci volte di più, in moli. E poiché ogni unità di carbonato libera due argenti, l'argento in soluzione è $2{,}6\cdot10^{-4}$ moli per litro, circa 28 milligrammi, contro circa 1,4 per il cloruro: venti volte di più. Il prodotto di solubilità del carbonato è più piccolo perché contiene una concentrazione al quadrato, e il quadrato di un numero piccolo è ancora più piccolo; ma la solubilità è più grande.

## La seconda annotazione {#seconda}

Il custode sostituisce la cartuccia con il cloruro d'argento, e calcola che l'acqua conterrà 1,4 milligrammi d'argento per litro: ancora quattordici volte il limite. Preoccupato, annota di dover cercare un sale ancora meno solubile. Ma l'analisi successiva trova soltanto due centesimi di milligrammo per litro, settanta volte meno del calcolo. Questa volta l'errore è nel calcolo, e a favore della sicurezza.

## Dove sta il secondo errore {#ione-comune}

L'acqua del serbatoio non è acqua pura. Viene dall'impianto della colonia e contiene circa 35 milligrammi di cloruro per litro, cioè circa un millesimo di mole per litro. Il cloruro già presente è uno ione comune, e riduce la solubilità del cloruro d'argento. La concentrazione dell'argento all'equilibrio è

$$[\mathrm{Ag^+}] = \frac{K_{\mathrm{sp}}}{[\mathrm{Cl^-}]} = \frac{1{,}77\cdot10^{-10}}{1{,}0\cdot10^{-3}} \approx 1{,}8\cdot10^{-7}\ \text{mol/L} ,$$

circa 0,019 milligrammi per litro, in accordo con l'analisi. Il calcolo per l'acqua pura vale soltanto per l'acqua pura; in un'acqua che contiene già uno degli ioni del sale, la solubilità può essere decine o migliaia di volte più bassa.

## Un controllo di buon senso {#buonsenso}

Iker Olabarria, che porta la classe al faro, chiede come il custode avrebbe potuto accorgersi del primo errore con un controllo rapido. La risposta è guardare le formule prima dei numeri: due sali con formule di tipo diverso, uno a uno e due a uno, si confrontano soltanto dopo averne calcolato le solubilità. Per il secondo errore il controllo è chiedersi che cosa c'è già nell'acqua: un'analisi completa del serbatoio, con il cloruro, il solfato e il carbonato, avrebbe mostrato subito lo ione comune.

## La correzione nel registro {#correzione}

Sotto le due annotazioni, la responsabile della manutenzione ha aggiunto due righe. Per confrontare la solubilità di sali di formula diversa si calcolano le solubilità, invece di leggere i prodotti di solubilità. E la solubilità di un sale si calcola nell'acqua in cui il sale lavorerà, con gli ioni che quell'acqua già contiene.

## Lo stesso errore altrove {#altrove}

Gli stessi due errori ricompaiono in molti campi. In farmacia, un farmaco poco solubile somministrato come sale con un'altra formula può sciogliersi molto di più o molto di meno del previsto, se si confrontano i prodotti di solubilità senza calcolare le solubilità. In medicina, la solubilità dell'ossalato di calcio nei reni dipende dal calcio e dall'ossalato già presenti nell'urina, e un calcolo fatto per l'acqua pura sottovaluterebbe il rischio di calcoli. In geologia, la solubilità di un minerale in un'acqua di falda dipende da tutti gli ioni che quell'acqua contiene, e le tabelle per l'acqua pura danno soltanto un punto di partenza. In ognuno di questi casi le due regole del registro del faro valgono senza modifiche.

## Domande {#esercizi}

::: esercizio Il cromato e il cloruro [base]
Il cromato d'argento ha $K_{\mathrm{sp}} = 1{,}12\cdot10^{-12}$. Calcola la concentrazione di argento in una soluzione satura in acqua pura, e confrontala con quella del cloruro d'argento.
>>> soluzione
$s = \sqrt[3]{1{,}12\cdot10^{-12}/4} \approx 6{,}5\cdot10^{-5}$ moli per litro, e $[\mathrm{Ag^+}] = 2s \approx 1{,}3\cdot10^{-4}$: circa dieci volte quella del cloruro d'argento, $1{,}3\cdot10^{-5}$.
:::

::: esercizio Più cloruro [base]
Se l'acqua del serbatoio contenesse 70 milligrammi di cloruro per litro, quanto argento scioglierebbe la cartuccia di cloruro d'argento?
>>> soluzione
Il cloruro è circa $2{,}0\cdot10^{-3}$ moli per litro: $[\mathrm{Ag^+}] \approx 8{,}9\cdot10^{-8}$ moli per litro, circa 0,010 milligrammi per litro, la metà di prima.
:::

::: esercizio La solubilità corretta [base]
In un'acqua con $5{,}0\cdot10^{-4}$ moli per litro di cloruro, quanto argento scioglie una cartuccia di cloruro d'argento?
>>> soluzione
$[\mathrm{Ag^+}] = 1{,}77\cdot10^{-10}/5{,}0\cdot10^{-4} \approx 3{,}5\cdot10^{-7}$ moli per litro, circa 0,038 milligrammi per litro.
:::
