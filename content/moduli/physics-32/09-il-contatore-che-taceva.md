---
id: m09
titolo: Il contatore che taceva
sottotitolo: Scoperta raccontata fra le rovine del faro di Elora, dove un vecchio contatore Geiger ammutolisce davanti a una sorgente troppo intensa, per ripercorrere come nel 1958 il primo satellite americano registrò conteggi che sparivano ad alta quota, come uno studente capì che il contatore era accecato e come il gruppo di James Van Allen scoprì le fasce di particelle intrappolate attorno alla Terra
tipo: scoperta
livello: base
minuti: 30
luogo: sito:faro
concetti: specchi magnetici e fasce di radiazione; aurore e raggi cosmici; raggio di Larmor
fonti: Libro della galassia, capitolo «Particelle cariche nei campi magnetici», paragrafi «Prima di cominciare» e «Fasce di Van Allen e specchi magnetici»; per la cronologia, i resoconti del gruppo dell'Università dello Iowa e il bollettino dell'Anno geofisico internazionale del 1958
---
## Il contatore del faro {#faro}

Il faro di Elora è una torre di pietra senza più tetto su uno scoglio della costa, a nord di {{colonia}}. La prima spedizione vi aveva sistemato una piccola stazione di misura, e fra i calcinacci Ginevra Montaldi e Leandro Bassetti trovano un contatore Geiger ancora funzionante, con il suo altoparlante che crepita. All'aperto il contatore batte qualche colpo al minuto, il fondo dei raggi cosmici e della roccia. Leandro lo avvicina alla sorgente di controllo che Ginevra ha portato dall'infermeria, e i colpi si fanno fitti, poi diventano un ronzio continuo. Quando appoggia il tubo quasi a contatto con la sorgente, l'altoparlante tace e il display segna zero. Leandro pensa di averlo rotto. Ginevra sorride: è successo esattamente questo, nel 1958, al primo satellite americano, e da quel silenzio è nata una scoperta.

## Il primo satellite americano {#explorer}

Il 31 gennaio 1958 gli Stati Uniti lanciarono da Cape Canaveral Explorer 1, quattro mesi dopo lo Sputnik sovietico. Lo strumento principale a bordo era un contatore Geiger costruito all'Università dello Iowa dal gruppo di James Van Allen, con George Ludwig, Carl McIlwain ed Ernest Ray. Doveva contare i raggi cosmici sopra l'atmosfera, per studiare le particelle troppo lente per arrivare al suolo. Il registratore a nastro previsto per il contatore era stato lasciato a terra, e i dati arrivavano soltanto quando il satellite passava sopra una stazione di ricezione.

## I conteggi che sparivano {#sparivano}

I dati furono sconcertanti. A bassa quota il contatore registrava i conteggi attesi; in certi passaggi, quando il satellite saliva verso il punto più alto dell'orbita, i conteggi crescevano e poi scendevano a zero, per tornare normali alla discesa. Il gruppo considerò la possibilità di un guasto. Un contatore che si rompe, però, resta rotto, e quello di Explorer 1 tornava a contare.

McIlwain, rientrato da una spedizione di lanci di razzi, guardò i dati e propose un'altra spiegazione: il flusso di particelle poteva essere così intenso da saturare il tubo. In un contatore Geiger ogni particella provoca una scarica nel gas, e per qualche decina di microsecondi dopo ogni scarica il tubo resta insensibile. Se le particelle arrivano più in fretta di quanto il tubo riesca a recuperare, le scariche si sovrappongono, il tubo resta in conduzione e il circuito di conteggio smette di ricevere impulsi distinti. Un flusso enorme produce zero conteggi. McIlwain verificò l'idea in laboratorio, esponendo un tubo dello stesso tipo a un'intensa sorgente di raggi X: il tubo si comportava come quello in orbita.

## Il registratore di Explorer 3 {#nastro}

Dopo il fallimento del lancio di Explorer 2, il 26 marzo 1958 partì Explorer 3, con lo stesso tipo di contatore e un registratore a nastro in miniatura progettato da Ludwig, che memorizzava i conteggi di un'orbita intera e li trasmetteva in pochi secondi al passaggio sopra una stazione. La registrazione continua chiarì quello che i dati frammentari di Explorer 1 lasciavano soltanto intuire: oltre una certa quota il contatore passava rapidamente da conteggi crescenti al silenzio, e il silenzio durava finché il satellite restava alto. Van Allen, che ricevette i primi dati mentre era a Washington, passò la notte a tracciarne i grafici. Il primo maggio 1958, in una riunione speciale all'Accademia nazionale delle scienze, il gruppo presentò il risultato. Attorno alla Terra esisteva una regione con flussi di particelle almeno mille volte superiori a quelli attesi dai soli raggi cosmici.

## Particelle intrappolate {#trappola}

La spiegazione venne dalla fisica delle cariche nei campi magnetici. All'inizio del Novecento il norvegese Carl Størmer, studiando le aurore, aveva calcolato le traiettorie delle particelle cariche nel campo di un dipolo, e aveva trovato che alcune possono restare legate al campo per lunghi tempi. Le particelle che saturavano il contatore erano protoni ed elettroni intrappolati dal campo terrestre: spiraleggiavano lungo le linee di campo, si riflettevano vicino ai poli, dove il campo è più intenso, e rimbalzavano da un emisfero all'altro. Nei mesi successivi Explorer 4, lanciato in luglio, e la sonda Pioneer 3, lanciata in dicembre verso la Luna senza raggiungerla, attraversarono regioni più lontane e fornirono i dati che portarono a riconoscere una seconda fascia, più esterna. Le due regioni presero il nome di fasce di Van Allen, la prima grande scoperta dell'era spaziale.

## La lezione del silenzio {#lezione}

Ginevra fa notare a Leandro l'aspetto che preferisce di questa storia. Il gruppo dello Iowa avrebbe potuto scartare i dati come un difetto dello strumento. Prese invece sul serio un'anomalia, cercò un meccanismo fisico che la spiegasse, lo verificò in laboratorio e progettò una misura migliore. Per le missioni successive il gruppo costruì contatori schermati e rivelatori diversi, capaci di misurare flussi molto alti senza accecarsi. Il satellite che la base tiene attorno a {{pianeta}} discende da quella lezione: porta tre rivelatori con sensibilità diverse, e quando il primo si satura il secondo continua a contare.

## Il tempo morto {#tempo-morto}

Leandro vuole capire meglio il silenzio del contatore del faro. Ginevra gli mostra un modello semplice. Se un tubo dopo ogni scarica resta insensibile per un tempo $\tau$, e ogni particella che arriva in quel tempo prolunga l'insensibilità, il numero di conteggi al secondo $m$ registrati con un flusso vero di $n$ particelle al secondo vale

$$m = n\,e^{-n\tau}.$$

Per flussi piccoli, con $n\tau \ll 1$, si ha $m \approx n$. Il conteggio raggiunge un massimo quando $n = 1/\tau$ e poi cala: con un flusso dieci volte maggiore, il contatore registra circa un millesimo dei conteggi massimi. Un contatore di questo tipo, guardato da solo, confonde un flusso enorme con un flusso nullo. Il modo per distinguerli è quello che usò il gruppo dello Iowa: seguire il conteggio mentre il flusso cresce, e vedere il massimo prima del silenzio.

## Riassunto {#riassunto}

Explorer 1, lanciato il 31 gennaio 1958, portava un contatore Geiger del gruppo di Van Allen, che ad alta quota smetteva di contare. McIlwain capì che il tubo era saturato da un flusso troppo intenso e lo verificò con una sorgente di raggi X. Explorer 3, lanciato il 26 marzo con un registratore a nastro, confermò il fenomeno, e il primo maggio 1958 il gruppo annunciò una regione con flussi almeno mille volte superiori al previsto. Le particelle erano intrappolate dal campo terrestre, che le riflette vicino ai poli; Explorer 4 e Pioneer 3 rivelarono poi una seconda fascia. Un contatore con tempo morto registra $n\,e^{-n\tau}$ conteggi, che si annullano per flussi molto grandi.

## Domande di controllo {#controllo}

::: esercizio Il tubo che recupera [base]
Un contatore ha un tempo morto di 100 µs. Quanti conteggi al secondo registra al massimo, secondo il modello del testo, e con quale flusso vero?
>>> soluzione
Il massimo si ha per $n = 1/\tau = 10^{4}$ particelle al secondo, con $m = n\,e^{-1} \approx 3700$ conteggi al secondo.
:::

::: esercizio Il flusso dieci volte maggiore [medio]
Con lo stesso contatore il flusso vero sale a $10^{5}$ particelle al secondo. Quanti conteggi registra?
>>> soluzione
$m = 10^{5}\,e^{-10} \approx 10^{5}\times4{,}5\times10^{-5} \approx 4{,}5$ conteggi al secondo, circa un millesimo del massimo.
:::

::: esercizio Due flussi con lo stesso conteggio [avanzato]
Il contatore registra 1000 conteggi al secondo. Mostra che il flusso vero può valere circa 1100 oppure circa 36 000 particelle al secondo, e spiega come distinguere i due casi.
>>> soluzione
Con $n = 1100$ si ha $n\tau = 0{,}11$ e $m = 1100\,e^{-0{,}11} \approx 985$; con $n = 36\,000$ si ha $n\tau = 3{,}6$ e $m = 36\,000\,e^{-3{,}6} \approx 980$. Entrambi i valori danno quasi 1000 conteggi. Per distinguere i casi si avvicina o si allontana la sorgente: se il conteggio cresce avvicinandola, si è sul ramo dei flussi piccoli; se cala, su quello dei flussi grandi.
:::
