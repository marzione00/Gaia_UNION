---
id: m12
titolo: La linea nelle stagioni
sottotitolo: Dati del registro di manutenzione conservato al campo della prima spedizione, con la resistenza della linea della miniera misurata dieci volte in un anno del pianeta insieme alla temperatura del suolo, e analisi della dipendenza della resistività dalla temperatura, del coefficiente che se ne ricava e dello scarto che rivelò un giunto in rovina
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: resistività e sua dipendenza dalla temperatura; legge di Ohm e resistenza; potenza ed effetto Joule; resistori in serie e in parallelo
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafo «Resistenza e resistività»; i dati del registro sono di fantasia
c-yd: year/10
---
## Il registro {#registro}

Al campo della prima spedizione, nella baracca che oggi fa da archivio della colonia, è conservato il registro di manutenzione della linea che porta l'energia alla miniera. Ispezionare cinque chilometri di cavo interrato era difficile, e i primi tecnici presero l'abitudine di misurarne la resistenza a intervalli regolari: una volta ogni {{yd|0}} giorni terrestri circa, dieci volte in un anno del pianeta. A ogni misura annotavano anche la temperatura del suolo alla profondità del cavo, letta da un termometro interrato a metà percorso.

La misura si faceva a linea staccata, collegando i due conduttori fra loro all'estremità della miniera e facendo passare una corrente nota dal lato del borgo. Il rapporto fra la tensione misurata e la corrente dava la resistenza del percorso completo, dieci chilometri d'alluminio con una sezione di 120 mm².

## I dati {#dati}

| Misura | Temperatura del suolo (°C) | Resistenza (Ω) |
|---|---|---|
| 1 | −15 | 1,903 |
| 2 | −22 | 1,834 |
| 3 | −31 | 1,760 |
| 4 | −40 | 1,676 |
| 5 | −48 | 1,610 |
| 6 | −54 | 1,553 |
| 7 | −50 | 1,592 |
| 8 | −41 | 1,666 |
| 9 | −30 | 1,796 |
| 10 | −20 | 1,905 |

## La stagione nella resistenza {#stagione}

Il suolo, a mezzo metro di profondità, segue con ritardo le stagioni del pianeta: in un anno la sua temperatura passa da circa −15 a −54 gradi e ritorna. La resistenza della linea segue la temperatura: cala d'inverno e cresce d'estate. Riportando la resistenza in funzione della temperatura, le prime otto misure stanno quasi esattamente su una retta. Il metodo dei minimi quadrati dà

$$R \approx 2{,}033\ \Omega + (0{,}00887\ \Omega/^\circ\text{C})\cdot T.$$

La pendenza dice di quanto cresce la resistenza per ogni grado: poco meno di nove millesimi di ohm. Prolungando la retta fino a 20 gradi, dove sono riferite le tabelle, si ottiene $R_{20} \approx 2{,}210$ Ω.

## Il coefficiente di temperatura {#coefficiente}

La relazione lineare fra resistività e temperatura si scrive $R = R_{20}[1 + \alpha(T - 20)]$, e la pendenza della retta è quindi $R_{20}\alpha$. Il coefficiente di temperatura dell'alluminio risulta

$$\alpha = \frac{0{,}00887}{2{,}210} \approx 0{,}0040\ ^\circ\text{C}^{-1},$$

in accordo con il valore delle tabelle per l'alluminio puro. Anche $R_{20}$ si può confrontare con il valore atteso: dieci chilometri di alluminio con 120 mm² di sezione e una resistività di $2{,}65 \times 10^{-8}$ Ω·m danno $2{,}65 \times 10^{-8} \cdot 10^4/1{,}2 \times 10^{-4} \approx 2{,}21$ Ω. Le misure confermano che la linea è fatta del materiale e della sezione dichiarati, e che i giunti lungo il percorso aggiungono una resistenza trascurabile.

Il freddo è un alleato: nel cuore dell'inverno del pianeta la linea ha una resistenza del 30% inferiore a quella che avrebbe a 20 gradi, e a parità di corrente le sue perdite per effetto Joule calano nella stessa proporzione.

## Lo scarto {#scarto}

Le ultime due misure non seguono la retta. La nona, a −30 gradi, dovrebbe valere secondo la retta circa 1,767 Ω, e invece vale 1,796 Ω, quasi tre centesimi di ohm in più. La decima, a −20 gradi, è di cinque centesimi sopra il valore atteso, 1,856 Ω. Lo scarto è piccolo, meno del tre percento della resistenza totale, ma è dieci volte maggiore della dispersione delle prime otto misure intorno alla retta, che non supera quattro millesimi di ohm. E cresce da una misura all'altra.

Un errore di misura avrebbe prodotto scarti casuali, positivi e negativi. Uno scarto sistematico e crescente indica che qualcosa nella linea cambia. I tecnici pensarono a un giunto: la linea era fatta di tratti di cavo uniti da manicotti a compressione, e un manicotto che si allenta o si corrode aggiunge una resistenza di contatto che cresce nel tempo. Cinque centesimi di ohm sembrano poca cosa, ma con 60 ampere in servizio corrispondono a $0{,}05 \cdot 60^2 = 180$ W concentrati in un manicotto lungo pochi centimetri, sotto mezzo metro di regolite che isola bene il calore.

## La riparazione {#riparazione}

Per trovare il giunto difettoso i tecnici misurarono le cadute di tensione lungo la linea dai pozzetti d'ispezione, ogni chilometro, facendo passare una corrente nota. Un chilometro di uno dei due conduttori, a −20 gradi, ha una resistenza di circa 0,19 Ω, e con una corrente di prova di 10 A la caduta di tensione su ogni tratto avrebbe dovuto essere di circa 1,9 V. Lungo un conduttore senza diramazioni la corrente è la stessa in ogni tratto, e le cadute, come in una serie di resistori, si sommano: un tratto con un giunto difettoso doveva distinguersi per una caduta maggiore delle altre. Fra il terzo e il quarto pozzetto la caduta era di 2,4 V, mezzo volt più degli altri tratti, quanto ci si aspetta da una resistenza aggiuntiva di cinque centesimi di ohm. Lo scavo rivelò un manicotto annerito, con l'isolante intorno ammorbidito dal calore. Dopo la riparazione la misura successiva tornò sulla retta, e da allora la colonia controlla la resistenza della linea a ogni stagione, confrontandola con la retta del registro.

## Rame o alluminio {#materiale}

Il registro conserva anche la discussione con cui la prima spedizione scelse il materiale della linea. Il rame conduce meglio: la sua resistività è circa due terzi di quella dell'alluminio, e a parità di sezione la linea avrebbe avuto una resistenza minore. Ma ogni chilogrammo di metallo doveva arrivare dalla Terra o essere estratto e raffinato sul posto, e la grandezza che contava era la massa necessaria per ottenere una certa resistenza. Per una linea di lunghezza fissata la massa è proporzionale al prodotto della resistività per la densità: $1{,}68 \times 10^{-8} \cdot 8960$ per il rame, $2{,}65 \times 10^{-8} \cdot 2700$ per l'alluminio. Il secondo prodotto è meno della metà del primo. A parità di resistenza, un conduttore d'alluminio ha una sezione più grande di circa il sessanta percento, ma pesa meno della metà. Per questo anche sulla Terra le grandi linee aeree sono quasi tutte d'alluminio, mentre il rame resta nei cavi corti e negli avvolgimenti, dove conta lo spazio.

::: esercizio La sezione equivalente [medio]
Quale sezione di rame avrebbe la stessa resistenza dei 120 mm² d'alluminio della linea, e quale rapporto fra le masse ne risulta?
>>> soluzione
$A_{\text{Cu}} = 120 \cdot 1{,}68/2{,}65 \approx 76$ mm². Il rapporto fra le masse è $(76 \cdot 8960)/(120 \cdot 2700) \approx 2{,}1$: il rame peserebbe più del doppio.
:::

## Riassunto {#riassunto}

La resistenza della linea della miniera cresce linearmente con la temperatura del suolo, e la pendenza della retta dei minimi quadrati, divisa per la resistenza a 20 gradi, dà il coefficiente di temperatura dell'alluminio, circa 0,0040 per grado; la resistenza estrapolata a 20 gradi coincide con quella prevista dalla resistività e dalla geometria. Al freddo del pianeta la linea perde meno energia. Uno scarto sistematico e crescente rispetto alla retta rivelò un giunto che si stava degradando, in cui la resistenza di contatto concentrava quasi duecento watt.

## Domande di controllo {#controllo}

::: esercizio La resistenza a −60 gradi [base]
Quale resistenza prevede la retta per una temperatura del suolo di −60 °C?
>>> soluzione
$R \approx 2{,}033 + 0{,}00887 \cdot (-60) \approx 1{,}50$ Ω.
:::

::: esercizio Le perdite d'estate e d'inverno [medio]
Con 60 A, quanto vale la potenza persa nella linea a −15 °C e a −54 °C?
>>> soluzione
$RI^2$: $1{,}903 \cdot 3600 \approx 6{,}9$ kW e $1{,}553 \cdot 3600 \approx 5{,}6$ kW.
:::

::: esercizio Il manicotto [medio]
Se la resistenza del manicotto difettoso fosse arrivata a 0,20 Ω, quale potenza vi si sarebbe concentrata con 60 A, e quale frazione delle perdite dell'intera linea a −20 °C?
>>> soluzione
$0{,}20 \cdot 3600 = 720$ W. La linea sana a −20 °C vale circa 1,856 Ω e perde circa 6,7 kW: il manicotto da solo ne aggiungerebbe circa l'undici percento, concentrato in pochi centimetri.
:::
