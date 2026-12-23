---
id: m14
titolo: Quando Ohm si piega
sottotitolo: Limiti del modello, discussi nella miniera abbandonata davanti a un vecchio quadro di controllo pieno di sensori e di schede elettroniche, sui materiali che conducono meglio al caldo, sui superconduttori che smettono di opporsi alla corrente, sui fili più sottili del cammino degli elettroni, sui contatti di un atomo e sui circuiti troppo lunghi per essere trattati come circuiti
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: legge di Ohm e resistenza; modello di Drude; gas di Fermi di Sommerfeld; resistività e sua dipendenza dalla temperatura; frequenza di plasma e profondità di pelle; circuito RLC, impedenza e risonanza
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafi «Corrente e conservazione locale della carica» e «Risposta elettromagnetica dei solidi: Drude e Sommerfeld», con la nota sui limiti del circuito concentrato e la sezione sui limiti dei modelli quasi liberi
---
## Il quadro della miniera {#quadro}

La miniera Oraver fu chiusa quando l'impianto della regolite del borgo cominciò a produrre metalli più a buon mercato. Nella sua galleria principale resta il quadro di controllo dei ventilatori, un armadio pieno di schede elettroniche, sensori di temperatura e relè. Ignacio Valdivia ci accompagna Pietro Sartori per recuperare quello che si può, e gli mostra componenti che con la legge di Ohm hanno un rapporto difficile. La legge, gli ricorda, è una relazione fra corrente e campo valida per certi materiali in certe condizioni, e il modello di Drude che la spiega ha confini precisi.

## Materiali che conducono meglio al caldo {#termistori}

Fra i sensori del quadro ci sono piccoli dischi neri, i termistori. La loro resistenza cala, invece di crescere, quando la temperatura sale, e in modo molto più marcato di quanto quella di un metallo cresca: un termistore può dimezzare la sua resistenza per un aumento di una ventina di gradi. Sono fatti di semiconduttori, materiali in cui gli elettroni liberi a temperatura ambiente sono pochissimi, e il calore ne libera altri.

Il modello di Drude e quello di Sommerfeld trattano gli elettroni come un gas libero e non sanno spiegare perché alcuni materiali conducano e altri no. La spiegazione richiede le bande d'energia della meccanica quantistica: in un cristallo gli elettroni possono avere soltanto certe energie, e un materiale conduce se l'ultima banda occupata è riempita soltanto in parte. In un isolante l'ultima banda è piena, e un intervallo d'energia proibito la separa dalla successiva; in un semiconduttore l'intervallo è abbastanza piccolo da essere superato da una parte degli elettroni grazie all'agitazione termica. La stessa teoria spiega perché alcuni metalli, come lo zinco e il berillio, si comportano nell'effetto Hall come se la corrente fosse portata da cariche positive: un comportamento che un gas di elettroni liberi non potrebbe avere.

## La resistenza che sparisce {#superconduttori}

Nel 1911 Heike Kamerlingh Onnes, a Leida, raffreddò del mercurio con l'elio liquido e vide la sua resistenza scendere bruscamente a zero sotto i 4,2 kelvin. Una corrente avviata in un anello superconduttore continua a circolare per anni senza alcun generatore. Il modello di Drude prevede che la resistività cali al calare della temperatura fino a un valore minimo, fissato dagli urti con le impurità, che resterebbero anche allo zero assoluto; un crollo improvviso a zero gli è del tutto estraneo. La superconduttività è un fenomeno collettivo, in cui gli elettroni si accoppiano attraverso le vibrazioni del reticolo e si muovono tutti insieme in uno stato quantistico, e fu spiegata soltanto nel 1957 da John Bardeen, Leon Cooper e Robert Schrieffer.

Nemmeno le notti più fredde del pianeta si avvicinano a quelle temperature. I materiali superconduttori scoperti negli anni Ottanta lavorano sopra i 77 kelvin dell'azoto liquido, ma restano lontanissimi dai duecento e più kelvin dell'altopiano.

## Fili più sottili del cammino degli elettroni {#nanofili}

Ignacio indica una scheda di calcolo. Dentro i suoi circuiti integrati le piste di rame che collegano i transistor hanno larghezze di poche decine di nanometri, paragonabili al cammino libero medio degli elettroni nel rame, circa quaranta nanometri. Quando il filo è così sottile gli elettroni urtano le sue pareti più spesso degli ioni, e la resistività cresce rispetto al valore del rame massiccio. La formula $R = \rho L/A$ continua a valere, ma con una $\rho$ che dipende dalle dimensioni del filo.

Nelle stesse piste la densità di corrente raggiunge valori enormi, e il flusso degli elettroni finisce per spingere gli atomi del metallo, che migrano lentamente lungo la pista. In anni di funzionamento si formano vuoti e accumuli che possono interrompere un collegamento. Il fenomeno, l'elettromigrazione, è uno dei limiti alla durata dei circuiti integrati, ed è tanto più rapido quanto più la pista è calda.

## Un atomo alla volta {#quanto}

Se il filo si riduce ancora, fino a un contatto largo un solo atomo, gli elettroni lo attraversano senza urti, e la resistenza smette di dipendere dalla lunghezza e dalla resistività. Le misure su contatti di questo tipo mostrano una conduttanza, l'inverso della resistenza, che assume valori multipli di una quantità fissa,

$$G_0 = \frac{2e^2}{h} \approx 7{,}75 \times 10^{-5}\ \text{S},$$

corrispondente a una resistenza di circa 12,9 kΩ per ciascun canale di conduzione. In questo regime, detto balistico, la resistenza nasce dal raccordo fra il contatto minuscolo e i conduttori più grandi ai suoi lati, e la legge di Ohm nella sua forma locale cessa di avere senso.

## Circuiti troppo lunghi {#concentrato}

L'ultimo limite riguarda il modo stesso in cui si descrive un circuito. Le leggi di Kirchhoff trattano la tensione e la corrente come grandezze che hanno lo stesso valore lungo un filo e cambiano nello stesso istante dappertutto. È l'approssimazione dei parametri concentrati, valida quando le dimensioni del circuito sono molto minori della lunghezza d'onda dei segnali. A 50 Hz la lunghezza d'onda è di seimila chilometri, e ogni impianto della colonia è piccolo. A 120 MHz, la frequenza delle comunicazioni con le navette, la lunghezza d'onda è di due metri e mezzo, e un cavo d'antenna di qualche metro contiene più onde intere.

In quella situazione la corrente in un punto del cavo è diversa da quella in un punto vicino, l'onda viaggia lungo il cavo e può riflettersi alle estremità come un'onda in una corda, e la tensione fra i conduttori dipende dalla posizione. Il cavo va trattato come una linea di trasmissione, con una capacità e un'induttanza distribuite lungo tutta la lunghezza, e alla fine con le equazioni di Maxwell. Il circuito RLC concentrato, con i suoi tre componenti, è una descrizione utile soltanto finché i componenti sono piccoli rispetto all'onda.

## Riassunto {#riassunto}

La legge di Ohm e il modello di Drude hanno confini precisi. I semiconduttori conducono meglio al caldo, e la differenza fra conduttori, isolanti e semiconduttori richiede le bande d'energia, che spiegano anche il segno anomalo dell'effetto Hall in alcuni metalli. Sotto una temperatura critica alcuni materiali diventano superconduttori, con resistenza nulla, un fenomeno collettivo e quantistico. Nei fili più sottili del cammino libero la resistività cresce, le correnti intense fanno migrare gli atomi, e nei contatti atomici la conduttanza si presenta in multipli di $2e^2/h$. Quando il circuito è lungo quanto la lunghezza d'onda dei segnali, la descrizione a parametri concentrati va sostituita da quella delle linee di trasmissione.

## Domande di controllo {#controllo}

::: esercizio La lunghezza d'onda [base]
Quanto vale la lunghezza d'onda di un segnale a 1 GHz, e si può trattare come circuito concentrato una scheda di 20 cm?
>>> soluzione
$\lambda = 3 \times 10^8/10^9 = 0{,}30$ m; la scheda è paragonabile alla lunghezza d'onda, e l'approssimazione concentrata non basta.
:::

::: esercizio Tre canali [medio]
Un contatto atomico ha tre canali di conduzione aperti. Quanto vale la sua resistenza?
>>> soluzione
La conduttanza è $3G_0 \approx 2{,}3 \times 10^{-4}$ S, e la resistenza circa $12{,}9/3 \approx 4{,}3$ kΩ.
:::

::: esercizio Il termistore [medio]
Un termistore vale 10 kΩ a 25 °C e 5,0 kΩ a 45 °C; un filo di rame che vale 10 Ω a 25 °C quanto vale a 45 °C? Che cosa distingue i due comportamenti?
>>> soluzione
Il rame vale $10(1 + 0{,}0039 \cdot 20) \approx 10{,}8$ Ω: cresce di meno del dieci percento. Il termistore dimezza: nei semiconduttori il calore libera nuovi portatori di carica, nei metalli il loro numero resta fisso e il calore aumenta soltanto gli urti.
:::
