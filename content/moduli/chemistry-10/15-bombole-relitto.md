---
id: m15
titolo: Le bombole del relitto
sottotitolo: La cronaca di tre giorni in cui il laboratorio dei gas di {{colonia}} recupera quattro bombole senza etichetta da un vecchio cargo precipitato e ne riconosce il contenuto con una bilancia, un manometro e l'equazione di stato
tipo: cronaca
livello: applica
minuti: 40
luogo: sito:relitto
concetti: equazione di stato dei gas ideali; densità e massa molare dei gas; gas reali e fattore di compressibilità; temperatura critica e liquefazione
fonti: E. W. Lemmon, I. H. Bell, M. L. Huber, M. O. McLinden, Thermophysical Properties of Fluid Systems, NIST Chemistry WebBook, SRD 69, National Institute of Standards and Technology; J. H. Dymond, K. N. Marsh, R. C. Wilhoit, K. C. Wong, Virial Coefficients of Pure Gases, Landolt-Börnstein IV/21A, Springer, 2002; Libro della galassia, capitolo «Gas e stato aeriforme», sezioni «L'equazione di stato dei gas ideali» e «I gas reali»
---
## Primo giorno, mattina {#ritrovamento}

Una squadra in tuta rigida, partita per ispezionare un traliccio, segnala un relitto semisepolto a sud-est di {{colonia}}: un cargo automatico, precipitato prima della fondazione della colonia, con il guscio squarciato e la stiva in parte intatta. Fra le casse ci sono quattro bombole d'acciaio, ciascuna da dieci litri, con le valvole chiuse e le etichette bruciate. Il registro delle camere stagne annota l'ingresso delle bombole nel laboratorio di Darko Vuković alle undici, dopo un passaggio in camera stagna e un controllo delle valvole.

## Primo giorno, pomeriggio {#misure}

Darko e i suoi due assistenti lasciano le bombole a temperatura ambiente, 19 gradi, per alcune ore, in modo che il gas all'interno raggiunga la stessa temperatura del laboratorio. Poi collegano a ciascuna un manometro tarato. Tre bombole segnano 40 bar; la quarta, la più pesante, 56 bar. Le pesano piene, con una bilancia che apprezza il grammo, e registrano le masse lorde.

## Secondo giorno {#svuotamento}

Il secondo giorno svuotano le bombole, una alla volta, in un serbatoio di recupero, e le pesano di nuovo vuote, dopo averle portate al vuoto con una pompa. La differenza fra le due pesate dà la massa del gas contenuto. I risultati delle prime tre:

| Bombola | Pressione (bar) | Massa del gas (g) |
|---|---|---|
| A | 40 | 677 |
| B | 40 | 64,7 |
| C | 40 | 542 |

Con l'equazione di stato si ricava il numero di moli, uguale per tutte e tre perché pressione, volume e temperatura sono gli stessi:

$$n = \frac{PV}{RT} = \frac{4{,}0\cdot10^6 \times 0{,}010}{8{,}314 \times 292} \approx 16{,}5\ \text{mol} .$$

Dividendo la massa per le moli si ottengono le masse molari: circa 41,1 grammi per mole per la bombola A, 3,93 per la B, 32,9 per la C. La B contiene quasi certamente elio, la A probabilmente argon, la C forse ossigeno. Ma i valori della A e della C superano di circa il tre per cento quelli tabulati, 39,95 e 32,00, e quello della B è più basso del due per cento. Uno degli assistenti propone di rifare le pesate.

## Secondo giorno, sera {#correzione}

Darko spiega che le pesate sono buone, e che lo scarto ha un'altra causa: a 40 bar nessun gas è perfettamente ideale. Per l'argon e l'ossigeno, a questa temperatura, le attrazioni fra le molecole prevalgono, e il fattore di compressibilità $Z = PV/nRT$ vale circa 0,972: nella bombola ci sono più moli di quante ne preveda l'equazione ideale. Per l'elio, le cui molecole si attirano pochissimo, prevale il volume proprio degli atomi, e $Z$ vale circa 1,019. Correggendo con $n = PV/(ZRT)$, le masse molari diventano 39,9, 4,00 e 32,0: argon, elio e ossigeno, con uno scarto di circa un millesimo al massimo.

Per la bombola C resta un dubbio. Una massa molare di 32 grammi per mole appartiene all'ossigeno, ma anche al silano, $\mathrm{SiH_4}$, un gas usato nell'industria dei semiconduttori, che si incendia spontaneamente all'aria. Darko preferisce una prova sicura. Ne preleva un poco in una provetta e vi introduce un sensore d'ossigeno, che segna quasi il cento per cento; solo allora vi infila un bastoncino di legno appena spento, che si riaccende con una fiamma viva. È ossigeno.

## Terzo giorno {#quarta}

La quarta bombola è la più interessante. Segna 56 bar, e il gas pesa 6,50 chilogrammi. Se fosse un gas ideale, conterrebbe

$$n = \frac{5{,}6\cdot10^6 \times 0{,}010}{8{,}314 \times 292} \approx 23\ \text{mol} ,$$

e avrebbe una massa molare di circa 280 grammi per mole: un valore impossibile per un gas comune. Darko osserva due indizi. Il primo è la pressione: 56 bar a 19 gradi è proprio la tensione di vapore dell'anidride carbonica a quella temperatura. Il secondo viene dalla bombola stessa, che, inclinata lentamente, fa sentire uno sciabordio: dentro c'è un liquido. La bombola contiene anidride carbonica in gran parte liquida, sotto il suo vapore. Finché resta del liquido, la pressione dipende solo dalla temperatura, qualunque sia la quantità contenuta; il manometro non dice quanto gas rimane, e l'unico modo per saperlo è pesare la bombola.

## Che cosa ha imparato il laboratorio {#lezione}

Il registro del laboratorio chiude la cronaca con tre note. Primo: per riconoscere un gas compresso bastano pressione, volume, temperatura e massa, purché si tenga conto del fattore di compressibilità sopra qualche decina di bar. Secondo: due gas con la stessa massa molare si distinguono con una prova chimica. Terzo: un gas sotto la sua temperatura critica, come l'anidride carbonica a 19 gradi, può stare in bombola come liquido, e allora il manometro misura la tensione di vapore. Le quattro bombole, ripulite ed etichettate, sono ora nel magazzino della colonia.

## Terzo giorno, sera {#magazzino}

Prima di portare le bombole in magazzino, Darko controlla un'ultima cosa: che cosa succederebbe se la nicchia del magazzino si scaldasse. Per l'elio, l'argon e l'ossigeno vale la legge di Gay-Lussac: a volume costante la pressione cresce con la temperatura assoluta, e da 19 a 40 gradi passerebbe da 40 a circa 43 bar, lontano dal limite di collaudo. Per la bombola d'anidride carbonica il conto è diverso. Sopra i 31 gradi, la temperatura critica, il liquido scompare, e con 6,5 chilogrammi in dieci litri la pressione salirebbe oltre i cento bar. Per questo le norme terrestri limitano il riempimento delle bombole di anidride carbonica a circa due terzi di chilogrammo per litro, e Darko colloca quella bombola nel punto più fresco del magazzino, lontano dalle pareti esposte al sole.

## Domande {#esercizi}

::: esercizio La bombola di elio [medio]
Senza la correzione per il fattore di compressibilità, di quanto per cento si sbaglia il numero di moli di elio nella bombola B?
>>> soluzione
Il numero vero è $n = PV/(ZRT)$ con $Z = 1{,}019$: quello ideale è più grande di circa l'1,9 per cento.
:::

::: esercizio Quanta anidride carbonica resta [medio]
Dopo un mese d'uso, la bombola D segna ancora 56 bar a 19 gradi, ma il gas pesa 2,5 chilogrammi. Quante moli contiene, e perché la pressione è la stessa?
>>> soluzione
Contiene $2500/44{,}0 \approx 57$ moli. Finché resta liquido, la pressione è la tensione di vapore, che dipende solo dalla temperatura.
:::
