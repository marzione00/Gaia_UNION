---
id: m05
titolo: Costanti di Michaelis e numeri di turnover
sottotitolo: Dieci enzimi misurati, e che cosa i loro numeri dicono
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: equazione di Michaelis-Menten; numero di turnover; efficienza catalitica; enzima
fonti: A. Bar-Even et al., Biochemistry 50, 4402 (2011); L. Michaelis, M. L. Menten, Biochemische Zeitschrift 49, 333 (1913); Libro della galassia, capitolo «Energia, enzimi e catalisi», sezione La cinetica di Michaelis e Menten
c-gr: g/9.81
---

La stazione di {{colonia}} tiene l'archivio delle costanti misurate sugli enzimi che la colonia usa, e la tabella principale di quell'archivio è il contenuto di questo modulo.

## I dieci enzimi {#dieci}

| Enzima | Km (mmol/L) | kcat (s⁻¹) | kcat/Km (L/(mol·s)) |
|---|---|---|---|
| catalasi | 25 | 1,0×10⁷ | 4,0×10⁸ |
| anidrasi carbonica | 12 | 1,0×10⁶ | 8,3×10⁷ |
| trioso fosfato isomerasi | 0,47 | 4,3×10³ | 9,1×10⁶ |
| fumarasi | 0,005 | 8,0×10² | 1,6×10⁸ |
| acetilcolinesterasi | 0,095 | 1,4×10⁴ | 1,5×10⁸ |
| ureasi | 25 | 1,0×10⁴ | 4,0×10⁵ |
| chimotripsina | 15 | 1,0×10² | 6,7×10³ |
| lisozima | 0,006 | 0,5 | 8,3×10⁴ |
| DNA polimerasi | 0,01 | 15 | 1,5×10⁶ |
| rubisco | 0,012 | 3,3 | 2,8×10⁵ |

L'ultima colonna, l'efficienza catalitica, copre quasi cinque ordini di grandezza, dai seimilasettecento litri per mole al secondo della chimotripsina ai quattrocento milioni della catalasi.

## Che cosa il limite di diffusione significa {#diffusione}

Il valore massimo possibile per l'efficienza catalitica è fissato dalla velocità con cui il substrato raggiunge il sito attivo per diffusione.

La stima si ottiene dalla formula di Smoluchowski per la frequenza degli incontri fra due molecole in soluzione:

$$k_{\text{diff}} = 4\pi (D_1 + D_2) (r_1 + r_2) N_A ,$$

con coefficienti di diffusione dell'ordine di $10^{-9}$ metri quadrati al secondo per una molecola piccola e raggi di qualche nanometro.

Con $D_1 + D_2 = 1{,}1\times10^{-9}$ e $r_1 + r_2 = 3{,}5$ nanometri:

$$k_{\text{diff}} = 4\pi \times 1{,}1\times10^{-9} \times 3{,}5\times10^{-9} \times 6{,}022\times10^{23} = 2{,}9\times10^{7} \ \text{m}^3/(\text{mol}\cdot\text{s}) ,$$

cioè $2{,}9\times10^{10}$ litri per mole al secondo.

Il valore è l'ordine di grandezza del limite, e l'enzima migliore della tabella, la catalasi, arriva a poco più dell'uno per cento di esso.

Gli enzimi che si avvicinano al limite si chiamano catalizzatori perfetti, nel senso che quasi ogni incontro con il substrato produce una reazione.

| Enzima | Frazione del limite di diffusione |
|---|---|
| catalasi | 1,4 % |
| fumarasi | 0,55 % |
| acetilcolinesterasi | 0,52 % |
| trioso fosfato isomerasi | 0,031 % |
| chimotripsina | 2×10⁻⁵ % |

Il valore della trioso fosfato isomerasi è riferito al substrato totale. L'enzima agisce soltanto sulla forma aldeidica libera, pochi per cento del totale, e riferita a quella forma la sua efficienza sale a 2,4×10⁸, vicina alle prime della tabella.

L'ultima riga mostra quanto lo spazio di miglioramento sia ampio per la maggior parte degli enzimi, e la letteratura ne trae una conclusione importante: la selezione naturale spinge verso il limite di diffusione soltanto gli enzimi la cui velocità limita davvero la cellula.

## Perché la rubisco è lenta {#rubisco}

La rubisco, l'enzima che fissa l'anidride carbonica nella fotosintesi, ha un numero di turnover di 3,3 al secondo, cioè tre milioni di volte minore di quello della catalasi.

È anche l'enzima più abbondante della biosfera terrestre, con una massa stimata di centinaia di milioni di tonnellate.

Le due cose sono legate: poiché l'enzima è lento, le piante devono produrne quantità enormi per fissare il carbonio che serve.

| Grandezza | Rubisco | Catalasi |
|---|---|---|
| numero di turnover (s⁻¹) | 3,3 | 1,0×10⁷ |
| molecole necessarie per 1 mol/s di prodotto | 1,8×10²³ | 6,0×10¹⁶ |
| massa corrispondente (kg) | 164 | 2,5×10⁻⁵ |

La seconda riga si ottiene dividendo il numero di Avogadro per il numero di turnover, la terza moltiplicando per la massa molare dell'enzima, circa 540 chilogrammi per mole per la rubisco e 250 per la catalasi.

Il confronto spiega perché la lentezza di un enzima si paghi in massa, e perché la rubisco sia l'esempio classico di un enzima che la selezione ha lasciato lento. La sua lentezza dipende dalla difficoltà di distinguere l'anidride carbonica dall'ossigeno, e ogni aumento di velocità finora osservato nelle varianti naturali si accompagna a una perdita di selettività.

## Le misure locali {#locali}

Il laboratorio ha rimisurato quattro enzimi delle serre a temperature diverse, perché le serre lavorano a diciotto gradi invece che a venticinque.

| Enzima | Km a 25 °C | Km a 18 °C | kcat a 25 °C | kcat a 18 °C |
|---|---|---|---|---|
| catalasi | 25 | 22 | 1,0×10⁷ | 6,1×10⁶ |
| ureasi | 25 | 24 | 1,0×10⁴ | 5,8×10³ |
| invertasi | 26 | 25 | 2,0×10² | 1,2×10² |
| perossidasi | 2,1 | 1,9 | 1,5×10³ | 9,0×10² |

Le costanti di Michaelis cambiano poco, i numeri di turnover calano del quaranta per cento circa.

La differenza ha una spiegazione termodinamica: la costante di Michaelis dipende da un rapporto fra costanti di velocità, quindi le dipendenze dalla temperatura si compensano in parte, mentre il numero di turnover dipende da una sola costante.

Il rapporto fra i numeri di turnover dà l'energia di attivazione del passo catalitico:

$$E_a = R \, \frac{\ln(1{,}0\times10^{7}/6{,}1\times10^{6})}{1/291 - 1/298} = 8{,}314 \times \frac{0{,}494}{8{,}07\times10^{-5}} = 50{,}9 \ \text{kJ/mol} ,$$

un valore tipico per una reazione enzimatica.

Il risultato pratico per la colonia è che abbassare la temperatura delle serre di sette gradi riduce del quaranta per cento la velocità dei processi enzimatici, e questo entra nel bilancio fra costo del riscaldamento e resa delle colture.

## Perché le costanti di Michaelis somigliano alle concentrazioni fisiologiche {#fisiologiche}

Un'osservazione ricorrente nell'archivio riguarda il confronto fra la costante di Michaelis di un enzima e la concentrazione del suo substrato nella cellula.

| Enzima | Km (mmol/L) | Concentrazione fisiologica del substrato (mmol/L) | Rapporto |
|---|---|---|---|
| esochinasi | 0,05 | 0,1 | 2,0 |
| piruvato chinasi | 0,3 | 0,5 | 1,7 |
| gliceraldeide fosfato deidrogenasi | 0,09 | 0,06 | 0,7 |
| fosfofruttochinasi | 0,1 | 0,2 | 2,0 |
| aldolasi | 0,02 | 0,03 | 1,5 |
| mediana | | | 1,7 |

I rapporti stanno tutti fra 0,5 e 3, cioè le concentrazioni fisiologiche cadono vicino alla costante di Michaelis.

La coincidenza ha una spiegazione evolutiva che la letteratura considera solida.

Un enzima con costante molto maggiore della concentrazione lavorerebbe lontanissimo dalla saturazione, quindi sprecherebbe capacità catalitica: la cellula produrrebbe proteina inutilizzata.

Un enzima con costante molto minore lavorerebbe sempre saturato, quindi la sua velocità sarebbe insensibile alla concentrazione del substrato e la via non potrebbe essere regolata.

| Regime | Conseguenza | Giudizio evolutivo |
|---|---|---|
| Km molto maggiore della concentrazione | proteina sprecata | svantaggioso |
| Km vicina alla concentrazione | metà capacità usata, sensibilità ancora alta | ottimale |
| Km molto minore | saturazione permanente, nessuna regolazione | svantaggioso |

La riga centrale è il compromesso, e la sensibilità ne è la ragione principale: alla concentrazione pari alla costante, una variazione dell'uno per cento del substrato produce una variazione dello 0,5 per cento della velocità, cioè la risposta massima compatibile con un uso ragionevole dell'enzima.

Kovalenko usa questa osservazione per una verifica diagnostica: quando una misura dà una costante di Michaelis molto lontana dalla concentrazione fisiologica nota, conviene sospettare un errore di misura oppure un substrato sbagliato, prima di concludere che l'enzima sia mal adattato.

Il laboratorio ha applicato il criterio tre volte, e in due casi ha trovato un errore: una volta un tampone che inibiva l'enzima, una volta un substrato contaminato.

## Domande {#esercizi}

::: esercizio L'efficienza catalitica [base]
Un enzima ha costante di Michaelis di 0,2 mmol/L e numero di turnover di 500 s⁻¹. Quale efficienza catalitica?
>>> soluzione
$500/2{,}0\times10^{-4} = 2{,}5\times10^{6}$ litri per mole al secondo.
:::

::: esercizio La massa di enzima [medio]
Quanti chilogrammi di un enzima con numero di turnover di 10 s⁻¹ e massa molare di 300 kg/mol servono per produrre una mole di prodotto al secondo?
>>> soluzione
Servono $6{,}022\times10^{23}/10 = 6{,}0\times10^{22}$ molecole, cioè 0,10 moli, quindi 30 chilogrammi.
:::

::: esercizio Il compromesso della rubisco [avanzato]
Perché la selezione naturale non ha reso veloce la rubisco, se la sua lentezza costa alle piante una massa enorme di proteina?
>>> soluzione
Perché la velocità e la selettività dipendono dallo stesso passo del meccanismo. La rubisco deve distinguere l'anidride carbonica dall'ossigeno, due molecole di dimensioni simili, e lo fa stabilizzando uno stato di transizione che somiglia al prodotto della reazione con l'anidride carbonica: più questo stato è stabilizzato, più l'enzima è selettivo e più lentamente rilascia il prodotto.
:::
