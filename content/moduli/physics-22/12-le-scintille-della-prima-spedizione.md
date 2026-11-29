---
id: m12
titolo: Le scintille della prima spedizione
sottotitolo: Dati del quaderno di prova lasciato al campo della prima spedizione, che misurò la tensione di scarica fra due elettrodi a distanze diverse nell'aria del pianeta e nell'aria respirabile del laboratorio, e analisi della rigidità dielettrica che se ne ricava, della sua dipendenza dalla densità del gas e delle conseguenze per gli impianti della colonia
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: rigidità dielettrica e scarica nei gas; condensatore piano; campo come gradiente del potenziale; potenziale e differenza di potenziale; conduttori in equilibrio e potere delle punte
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafo «Potenziale, conduttori, capacità e dielettrici»; per il comportamento dei gas compressi, A. G. James, H. McL. Ryan e C. W. Powell, «Electric strength of compressed air in a uniform field», Nature 210 (1966); i dati del quaderno sono di fantasia
c-dr: pBar*293/T
---
## Il quaderno di prova {#quaderno}

Al campo della prima spedizione, fra le baracche di lamiera ormai vuote, la colonia conserva un piccolo museo degli strumenti dei primi arrivati. Uno degli oggetti più consultati è un quaderno di prova dalla copertina bruciacchiata. I tecnici della spedizione dovevano decidere quanto distanziare i conduttori delle linee e degli strumenti esposti all'aria del pianeta, e per saperlo misurarono la tensione che fa scoccare una scintilla fra due elettrodi.

Gli elettrodi erano due dischi di ottone lucidato con il bordo arrotondato, una forma studiata perché fra di essi il campo sia quasi uniforme, come in un condensatore piano. Una vite micrometrica ne regolava la distanza. Un generatore faceva salire lentamente la tensione finché scoccava la scintilla, e un voltmetro elettrostatico registrava il valore. Ogni tensione del quaderno è la mediana di dieci scariche, con una dispersione di qualche percento. Le misure furono ripetute in due ambienti: fuori, nell'aria del pianeta, a {{pBar|1}} bar e {{Tc|0}} gradi, e dentro il laboratorio, nell'aria respirabile a un bar e a 20 gradi.

## I dati {#dati}

| Distanza (mm) | Tensione nel laboratorio (kV) | Tensione nell'aria del pianeta (kV) |
|---|---|---|
| 2 | 7,7 | 50 |
| 5 | 16,6 | 112 |
| 10 | 30,7 | 212 |
| 15 | 44,3 | 305 |
| 20 | 57,7 | 395 |

## Il campo di scarica {#campo}

In un campo uniforme la tensione e il campo sono legati da $V = Ed$, e il rapporto $V/d$ dà il campo a cui l'aria cede. Nel laboratorio il campo di scarica vale 3,9 MV/m a due millimetri e cala lentamente con la distanza, fino a 2,9 MV/m a venti millimetri. Il valore che si cita di solito per l'aria terrestre, circa 3 MV/m, vale per distanze di un centimetro o poco più.

Il campo di scarica cala con la distanza perché la scarica è una valanga. Un elettrone libero, accelerato dal campo, urta una molecola e ne strappa un secondo elettrone, e i due ne strappano altri due, e così via. Su una distanza maggiore la valanga ha più spazio per crescere, e le basta un campo un poco più debole per diventare abbastanza grande da far partire la scintilla. Un modo comodo di descrivere i dati è una retta: con il metodo dei minimi quadrati, nel laboratorio

$$V \approx 2{,}6\ \text{kV} + (2{,}8\ \text{kV/mm})\,d.$$

La pendenza, 2,8 kV per millimetro, cioè 2,8 MV/m, è il campo di scarica per distanze grandi; l'intercetta tiene conto della tensione in più che serve con distanze piccole.

## L'aria del pianeta {#pianeta}

Nell'aria del pianeta ogni scintilla richiede circa sette volte la tensione del laboratorio. La retta dei minimi quadrati diventa

$$V \approx 16\ \text{kV} + (19\ \text{kV/mm})\,d,$$

con un campo di scarica di circa 19 MV/m per le distanze più grandi e di 25 MV/m a due millimetri.

Il risultato si capisce pensando alla valanga. Il passo di un elettrone fra un urto e l'altro è inversamente proporzionale alla densità del gas: in un gas più denso l'elettrone si ferma prima e raccoglie meno energia dal campo fra un urto e l'altro. Per strappare elettroni alle molecole serve allora un campo più intenso, in proporzione alla densità. È il contenuto della legge trovata da Friedrich Paschen nel 1889: in un campo uniforme la tensione di scarica dipende soltanto dal prodotto della pressione per la distanza, a temperatura fissata, o più in generale dal prodotto della densità per la distanza.

L'aria del pianeta, a {{pBar|1}} bar ma a {{Tc|0}} gradi, ha la densità che avrebbe l'aria del laboratorio compressa a circa {{dr|1}} bar a 20 gradi. Secondo la legge di Paschen il campo di scarica dovrebbe crescere più o meno nella stessa proporzione, di circa nove volte. I dati mostrano un aumento di circa sette.

## La differenza {#differenza}

La differenza ha due ragioni. La prima è che l'aria del pianeta, fatta quasi tutta d'azoto e con un po' d'anidride carbonica, ha una composizione diversa da quella del laboratorio, e ogni gas ha la sua curva di Paschen. La seconda riguarda gli elettrodi. Misure sull'aria compressa terrestre hanno mostrato che la legge di Paschen vale bene fino a circa dieci atmosfere, oltre le quali la rigidità cresce meno del previsto. A pressioni alte il campo necessario è così intenso che diventano importanti i difetti microscopici della superficie degli elettrodi: una sporgenza di pochi micrometri, un granello di polvere, una macchia d'ossido concentrano il campo e fanno partire la valanga prima del tempo. Più è ampia la superficie degli elettrodi, più è probabile che contenga un difetto. I dati del quaderno, alla densità equivalente di nove bar, sono vicini a quella soglia, e il loro scostamento cresce con la distanza.

## Che cosa ne fece la colonia {#colonia}

Il quaderno guidò il progetto degli impianti esterni. Un isolatore che sulla Terra dovrebbe separare due conduttori di dieci centimetri per reggere 200 kV, nell'aria del pianeta ne richiede in linea di principio meno di due, e le linee della colonia sono più compatte delle loro sorelle terrestri. I tecnici aggiunsero però due prudenze. Gli elettrodi lucidati del quaderno rappresentano il caso migliore: un conduttore reale ha spigoli, viti e graffi, e il potere delle punte riduce la tensione che sopporta. E la polvere sollevata dalle tempeste, depositandosi sugli isolatori, offre percorsi lungo la superficie che il gas da solo non avrebbe. Per questo le distanze adottate sono il doppio di quelle che i dati suggerirebbero.

## Riassunto {#riassunto}

La tensione di scarica fra due elettrodi in campo uniforme cresce quasi linearmente con la distanza; il campo di scarica, rapporto fra tensione e distanza, cala lentamente con la distanza perché la valanga di elettroni ha più spazio per crescere. Nell'aria del pianeta, densa quanto aria terrestre compressa a circa nove bar, il campo di scarica è circa sette volte quello terrestre. La legge di Paschen prevede un aumento proporzionale alla densità; la differenza si spiega con la composizione del gas e con i difetti degli elettrodi, che contano sempre di più ad alta pressione.

## Domande di controllo {#controllo}

::: esercizio Il campo a un centimetro [base]
Quanto vale il campo di scarica a dieci millimetri nei due ambienti, e qual è il loro rapporto?
>>> soluzione
Nel laboratorio $30{,}7/10 \approx 3{,}1$ kV/mm, cioè 3,1 MV/m; nell'aria del pianeta $212/10 \approx 21$ MV/m. Il rapporto è circa 6,9.
:::

::: esercizio La retta [medio]
Quale tensione prevede la retta del pianeta per una distanza di 30 mm, e perché la previsione va presa con cautela?
>>> soluzione
$V \approx 16 + 19 \cdot 30 \approx 590$ kV. È un'estrapolazione oltre l'intervallo misurato, dove la deviazione dalla legge di Paschen potrebbe crescere ancora.
:::

::: esercizio La densità d'energia [medio]
Quale densità d'energia ha il campo di scarica dell'aria del pianeta a 20 mm, e quante volte quella del laboratorio?
>>> soluzione
$u = \frac12\varepsilon_0E^2 \approx \frac12 \cdot 8{,}85 \times 10^{-12} \cdot (2{,}0 \times 10^7)^2 \approx 1{,}7$ kJ/m³; nel laboratorio, con 2,9 MV/m, circa 37 J/m³. Il rapporto è circa 47, il quadrato del rapporto fra i campi.
:::
