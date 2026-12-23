---
id: m16
titolo: L'acqua delle Domus vitreae Casol
sottotitolo: Una decisione comune sulla riserva d'acqua della colonia; la differenza fra una velocità di consumo e una quantità accumulata, un calo che rallenta senza fermarsi, una scadenza calcolata con un integrale, le stagioni che si compensano in un anno e il modo di presentare i dati perché tutti possano decidere
tipo: societa
livello: base
minuti: 35
luogo: sito:serre
concetti: teorema fondamentale del calcolo; somme di Riemann e integrale; derivata seconda e convessità; derivata come approssimazione lineare
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «Il teorema fondamentale e le primitive», «Rettangoli, sezioni e integrale di Riemann» e «Dalla pendenza locale a un controllo su un intervallo»; la riserva d'acqua e le decisioni del consiglio sono di fantasia
---
## Una riserva che scende {#riserva}

Nelle Domus vitreae Casol quattro coltivatori producono cibo per la colonia {{colonia}}. La luce della stella arancione è abbondante, più di sei volte quella che la Terra riceve dal Sole, e le serre seguono stagioni proprie, perché un anno dura soltanto {{year|0}} giorni terrestri. L'acqua, invece, è scarsa: la colonia la ricava dall'aria con i processori atmosferici e la conserva in una riserva comune. Due serre, negli anni passati, sono state abbandonate dopo che un fungo parassita aveva distrutto i raccolti, e anche lì l'acqua doveva arrivare dalla colonia. Ora il consiglio deve decidere come ripartire l'acqua, e Gilberta Mazzocchi propone alla classe di preparare i dati per l'assemblea.

Tarcisio Pignatelli, che cura i processori, fornisce i numeri. La riserva contiene 1200 m³. I processori ne producono in media 20 m³ al giorno, e la colonia, serre comprese, ne consuma 35. Sotto i 300 m³ scatta il razionamento d'emergenza.

## Una velocità e una quantità {#velocita}

Gilberta scrive due grandezze diverse alla lavagna. La prima è la quantità d'acqua nella riserva, $L(t)$, in metri cubi. La seconda è la velocità con cui cambia, $L'(t)$, in metri cubi al giorno: la produzione meno il consumo, oggi $20-35=-15$. Per il teorema fondamentale del calcolo la quantità in un istante futuro è la quantità di oggi più l'integrale della velocità:
$$L(t)=L(0)+\int_0^t\bigl(\text{produzione}-\text{consumo}\bigr)\,ds.$$
Con una velocità costante di $-15$ m³ al giorno, la riserva perde 900 m³, e arriva alla soglia di 300 m³, in 60 giorni.

Ninfa Bellagamba osserva che nelle discussioni della colonia le due grandezze si confondono spesso. «Il consumo è diminuito» parla della velocità; «la riserva è aumentata» parla della quantità. Una frase può essere vera mentre l'altra è falsa.

## Un calo che rallenta {#rallenta}

Il consiglio approva un primo risparmio: le serre riducono l'irrigazione, e il consumo scende da 35 a 28 m³ al giorno. Il giorno dopo, un manifesto nella sala comune annuncia: «Il problema dell'acqua è risolto, il calo si è quasi dimezzato». Gilberta chiede alla classe di controllare. La velocità è passata da $-15$ a $-8$ m³ al giorno: il calo è davvero quasi dimezzato, ma la riserva continua a scendere. La soglia di 300 m³ si raggiunge ora in $900/8\approx112$ giorni invece di 60. Il risparmio ha guadagnato tempo, e il problema resta.

Ninfa disegna il grafico della riserva: una curva che scende, prima ripida e poi meno ripida. Chi guarda il grafico in fretta vede la curva «girare verso l'alto» e pensa che la riserva stia risalendo. Gilberta spiega la differenza fra la derivata prima e la derivata seconda. La curva è convessa, perché la velocità di discesa diminuisce, cioè la derivata seconda è positiva; ma la derivata prima resta negativa, e finché è negativa la riserva scende. Perché la riserva smetta di scendere serve un consumo non superiore alla produzione, 20 m³ al giorno.

Gilberta mette in guardia anche sul terzo grafico, quello dei giorni alla soglia. Quel numero si ottiene prolungando in linea retta la riserva con la velocità di oggi: è una tangente, e come ogni tangente vale bene vicino al presente e sempre meno lontano. Se il consumo cambia, o la produzione segue le stagioni, la scadenza si sposta. Ninfa propone di ricalcolarla ogni settimana e di mostrarla insieme a una fascia che tenga conto delle variazioni possibili, perché una sola data, scritta in grande su un manifesto, darebbe un'idea di precisione che i dati non hanno.

## Le stagioni {#stagioni}

Tarcisio aggiunge un dettaglio. La produzione dei processori varia con l'umidità dell'aria, che segue le stagioni del pianeta. In media vale 20 m³ al giorno, ma oscilla fra 14 e 26 nel corso di un anno di {{year|0}} giorni. Ninfa chiede se le stagioni cambino il bilancio. Gilberta risponde con un integrale: l'oscillazione attorno alla media, sommata su un anno intero, dà zero, perché i giorni sopra la media compensano esattamente quelli sotto. Su un anno contano soltanto le medie.

Le stagioni contano però per il minimo. Se il consumo fosse esattamente uguale alla produzione media, la riserva oscillerebbe durante l'anno: nei mesi secchi scenderebbe, in quelli umidi risalirebbe. Con un'oscillazione della produzione di 6 m³ al giorno attorno alla media, la riserva oscillerebbe di circa 90 m³ fra il suo massimo e il suo minimo. Tarcisio conclude che la soglia d'emergenza va confrontata con il minimo stagionale, più basso del valore medio.

## Dati per decidere insieme {#assemblea}

La classe prepara per l'assemblea tre grafici: la quantità d'acqua nella riserva, la velocità con cui cambia, e il numero di giorni che mancano alla soglia se la velocità restasse quella attuale. Gilberta insiste che ogni grafico indichi le unità, metri cubi oppure metri cubi al giorno, perché la confusione nasce quasi sempre da lì.

All'assemblea i coltivatori delle diverse serre discutono la ripartizione. Le Domus vitreae Casol, con quattro coltivatori, producono meno cibo delle serre più grandi, ma coltivano le varietà che resistono meglio alla siccità. Un coltivatore propone di ripartire l'acqua in proporzione al cibo prodotto; un altro di proteggere le colture che si perderebbero per sempre con un'interruzione dell'irrigazione. Ninfa osserva che la scelta fra queste proposte spetta all'assemblea, mentre la matematica dice con precisione quanto tempo ciascuna lascia prima della soglia: con un consumo di 24 m³ al giorno la riserva perde 4 m³ al giorno e arriva alla soglia in 225 giorni, con 20 m³ al giorno resta stabile.

Il consiglio decide di portare il consumo a 22 m³ al giorno, con una riduzione distribuita fra tutti i settori della colonia, e di installare un nuovo processore che aggiungerà 3 m³ al giorno entro un anno terrestre. Tarcisio calcola che con questi numeri la riserva tornerà a crescere, di circa 1 m³ al giorno, quando il processore sarà in funzione.

## Che cosa resta {#bilancio}

Una quantità accumulata e la sua velocità di variazione sono grandezze diverse, con unità diverse, legate dal teorema fondamentale: la quantità futura è quella attuale più l'integrale della velocità. Un calo che rallenta resta un calo finché la velocità è negativa, anche se il grafico è convesso. Le oscillazioni stagionali si compensano su un anno intero, e contano per i minimi. Presentare separatamente quantità, velocità e tempi alla soglia, con le loro unità, permette a una comunità di discutere le scelte su una base comune, lasciando alle persone la decisione su che cosa proteggere.

## Domande di controllo {#controllo}

::: esercizio La scadenza [base]
Con 1200 m³ nella riserva, una produzione di 20 m³ al giorno e un consumo di 30 m³ al giorno, dopo quanti giorni si arriva alla soglia di 300 m³?
>>> soluzione
La riserva perde 10 m³ al giorno; per perdere 900 m³ servono 90 giorni.
:::

::: esercizio Vero o falso [base]
Il consumo passa da 30 a 25 m³ al giorno con una produzione di 20. Valuta le frasi «il consumo è diminuito» e «la riserva sta crescendo».
>>> soluzione
La prima è vera: la velocità di consumo è scesa. La seconda è falsa: la riserva continua a perdere 5 m³ al giorno, più lentamente di prima.
:::

::: esercizio Il nuovo processore [medio]
Con un consumo di 22 m³ al giorno e una produzione media di 20, il nuovo processore entra in funzione dopo 200 giorni e aggiunge 3 m³ al giorno. Quanto vale la riserva dopo 300 giorni, partendo da 1200 m³?
>>> soluzione
Nei primi 200 giorni la riserva perde $2\cdot200=400$ m³, e scende a 800. Nei 100 giorni successivi guadagna $1\cdot100=100$ m³: dopo 300 giorni contiene 900 m³.
:::
