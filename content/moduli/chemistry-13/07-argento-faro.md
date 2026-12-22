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

::: figura libro-ione-comune
{"w":640,"h":306,"items":[{"t":"axes","o":[90,250],"x":[520,""],"y":[200,""],"sx":80,"sy":30,"xt":[[1,"−6"],[2,"−5"],[3,"−4"],[4,"−3"],[5,"−2"],[6,"−1"],[7,"0"]],"yt":[[1,"−9"],[2,"−8"],[3,"−7"],[4,"−6"],[5,"−5"]]},{"t":"text","p":[40,30],"s":"log s (s in mol/L)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"log [Cl⁻] aggiunto","c":"ax","size":13,"a":"end"},{"t":"plot","o":[90,250],"sx":80,"sy":30,"pts":[[0.0,5.1223545],[0.05333,5.1221412],[0.10667,5.1219001],[0.16,5.1216274],[0.21333,5.1213192],[0.26667,5.1209706],[0.32,5.1205766],[0.37333,5.120131],[0.42667,5.1196272],[0.48,5.1190576],[0.53333,5.1184136],[0.58667,5.1176855],[0.64,5.1168622],[0.69333,5.1159314],[0.74667,5.1148791],[0.8,5.1136892],[0.85333,5.1123441],[0.90667,5.1108232],[0.96,5.1091039],[1.01333,5.1071602],[1.06667,5.1049629],[1.12,5.1024791],[1.17333,5.0996716],[1.22667,5.0964986],[1.28,5.0929126],[1.33333,5.0888607],[1.38667,5.0842831],[1.44,5.0791126],[1.49333,5.0732742],[1.54667,5.066684],[1.6,5.0592485],[1.65333,5.0508641],[1.70667,5.0414169],[1.76,5.0307817],[1.81333,5.0188231],[1.86667,5.005396],[1.92,4.990347],[1.97333,4.9735177],[2.02667,4.9547486],[2.08,4.9338847],[2.13333,4.9107829],[2.18667,4.8853207],[2.24,4.8574053],[2.29333,4.8269833],[2.34667,4.7940478],[2.4,4.7586433],[2.45333,4.7208653],[2.50667,4.6808563],[2.56,4.6387965],[2.61333,4.5948918],[2.66667,4.5493612],[2.72,4.5024244],[2.77333,4.4542916],[2.82667,4.4051565],[2.88,4.3551921],[2.93333,4.3045487],[2.98667,4.2533544],[3.04,4.2017162],[3.09333,4.1497228],[3.14667,4.0974462],[3.2,4.0449449],[3.25333,3.9922657],[3.30667,3.9394461],[3.36,3.8865159],[3.41333,3.8334987],[3.46667,3.7804131],[3.52,3.7272739],[3.57333,3.6740926],[3.62667,3.6208783],[3.68,3.5676381],[3.73333,3.5143777],[3.78667,3.4611014],[3.84,3.4078128],[3.89333,3.3545144],[3.94667,3.3012084],[4.0,3.2478964],[4.05333,3.1945798],[4.10667,3.1412596],[4.16,3.0879365],[4.21333,3.0346112],[4.26667,2.9812841],[4.32,2.9279557],[4.37333,2.8746262],[4.42667,2.8212958],[4.48,2.7679648],[4.53333,2.7146333],[4.58667,2.6613014],[4.64,2.6079692],[4.69333,2.5546368],[4.74667,2.5013041],[4.8,2.4479713],[4.85333,2.3946384],[4.90667,2.3413054],[4.96,2.2879723],[5.01333,2.2346392],[5.06667,2.181306],[5.12,2.1279728],[5.17333,2.0746396],[5.22667,2.0213063],[5.28,1.9679731],[5.33333,1.9146398],[5.38667,1.8613065],[5.44,1.8079732],[5.49333,1.7546399],[5.54667,1.7013065],[5.6,1.6479732],[5.65333,1.5946399],[5.70667,1.5413066],[5.76,1.4879732],[5.81333,1.4346399],[5.86667,1.3813066],[5.92,1.3279733],[5.97333,1.2746399],[6.02667,1.2213066],[6.08,1.1679733],[6.13333,1.1146399],[6.18667,1.0613066],[6.24,1.0079733],[6.29333,0.9546399],[6.34667,0.9013066],[6.4,0.8479733]],"c":"force2","w":2.4},{"t":"plot","o":[90,250],"sx":80,"sy":30,"pts":[[0,5.1239866],[6.4,5.1239866]],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[98.0,88.3],"s":"acqua pura: 1,33×10⁻⁵ M","c":"muted","size":11,"a":"start"},{"t":"circle","p":[570,212.6,5],"c":"force4"},{"t":"text","p":[560,216.6],"s":"NaCl 0,10 M: 1,8×10⁻⁹ M","c":"force4","size":11,"a":"end"}]}
---
Solubilità del cloruro d'argento in funzione della concentrazione di ione cloruro aggiunto, in scala logaritmica, calcolata con il solo prodotto di solubilità. Finché il cloruro aggiunto è molto minore di $1{,}3\times10^{-5}\un{M}$ la solubilità resta quella in acqua pura; oltre, la concentrazione degli ioni argento liberi diminuisce di dieci volte per ogni aumento di dieci volte del cloruro.
:::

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
