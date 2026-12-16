---
id: m01
titolo: La collina che ogni reazione deve scavalcare
sottotitolo: La barriera di energia e il complesso attivato, la distribuzione delle energie molecolari che decide quante particelle la superano, e il motivo per cui su {{pianeta}}, dove fa {{Tc|0}} gradi, la frazione che ce la fa è così piccola
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: barriera di energia; complesso attivato; energia di attivazione; distribuzione delle energie molecolari; ordini di grandezza
fonti: S. Arrhenius, Über die Reaktionsgeschwindigkeit bei der Inversion von Rohrzucker durch Säuren, Zeitschrift für physikalische Chemie 4 (1889) 226-248; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17D; K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitolo 4; Libro della galassia, capitolo «Temperatura e attivazione», sezioni «La barriera di energia», «Il complesso attivato» e «Quante molecole superano la barriera»
c-rt: 8.314*T/1000
---
## Il reattore riscaldato {#reattore}

Il reparto chimico di {{colonia}} ha sei reattori, e tutti hanno una camicia di riscaldamento. Zeynep Aydın la mostra alla classe di Ingvild Rasch e spiega la voce di spesa che ne deriva: più della metà dell'energia del reparto se ne va per tenere caldi i reattori, e nessuno dei processi funzionerebbe alla temperatura della superficie.

«La domanda di oggi», dice, «è perché una reazione che altrove avviene da sola, qui, abbia bisogno che qualcuno la paghi.»

## Perché serve energia per cominciare {#serve}

Una reazione esotermica libera energia, e sembrerebbe quindi che debba avvenire da sola, in discesa. L'esperienza dice il contrario: una miscela di metano e ossigeno resta intatta per anni, e basta una scintilla perché bruci tutta in un istante.

La spiegazione è che fra i reagenti e i prodotti c'è una collina. Perché due molecole reagiscano, i legami vecchi devono cominciare a rompersi prima che quelli nuovi si siano formati, e in quel momento intermedio il sistema ha un'energia maggiore sia dei reagenti sia dei prodotti. L'altezza di quella collina, misurata dai reagenti, è l'**energia di attivazione**, indicata con $E_a$.

## Il complesso attivato {#complesso}

La configurazione che sta sulla cima della collina si chiama complesso attivato, o stato di transizione. Si tratta di un arrangiamento istantaneo di atomi, con legami a metà strada fra quelli dei reagenti e quelli dei prodotti, che dura il tempo di una vibrazione molecolare, cioè qualche decimo di milionesimo di miliardesimo di secondo. Chiamarlo sostanza sarebbe improprio.

Chi arriva in cima può ricadere dalla parte da cui è venuto oppure proseguire verso i prodotti. Il complesso attivato, quindi, sfugge a ogni tentativo di isolarlo, ed è questa la differenza con un intermedio, che invece è una sostanza vera, con una sua piccola valle sul profilo di energia.

## Il profilo di energia {#profilo}

Il disegno che riassume tutto questo è il profilo di energia della reazione: in ascissa il cammino che porta dai reagenti ai prodotti, in ordinata l'energia.

| Grandezza | Che cosa misura | Che cosa decide |
|---|---|---|
| energia di attivazione diretta | altezza della collina dai reagenti | la velocità della reazione diretta |
| energia di attivazione inversa | altezza della collina dai prodotti | la velocità della reazione inversa |
| differenza fra le due | dislivello fra reagenti e prodotti | la variazione di entalpia della reazione |

La terza riga è la relazione che lega questo capitolo alla termochimica: la differenza fra le due energie di attivazione è l'entalpia di reazione, cioè il dislivello. Ne segue una conseguenza che gli studenti trovano chiarificatrice: una reazione molto esotermica ha un'energia di attivazione inversa molto grande, e quindi la reazione inversa è lentissima.

## La distribuzione delle energie {#distribuzione}

Resta la domanda decisiva: quante molecole hanno, in un dato istante, energia sufficiente per salire?

In un gas o in una soluzione le molecole non hanno tutte la stessa energia. Gli urti la ridistribuiscono di continuo, e il risultato è una distribuzione: molte molecole con energia vicina alla media, poche con energia molto minore, poche con energia molto maggiore. La coda ad alta energia della distribuzione è ciò che conta, perché solo quelle molecole possono reagire.

La frazione di molecole con energia almeno pari a $E_a$ vale, con buona approssimazione,

$$f = e^{-E_a/RT} ,$$

dove $R$ è la costante dei gas e $T$ la temperatura assoluta. È il fattore di Boltzmann, e tutta la dipendenza della velocità dalla temperatura viene da lì.

## I numeri {#numeri}

Zeynep mette i numeri, perché l'esponenziale è difficile da immaginare. Alla temperatura della colonia, venti gradi, $RT$ vale 2,44 kilojoule per mole; alla temperatura della superficie di {{pianeta}}, {{Tc|0}} gradi, vale {{rt|2}}.

| $E_a$ (kJ mol⁻¹) | $f$ a 20 °C | $f$ a {{Tc|0}} °C | rapporto |
|---|---|---|---|
| 20 | $2{,}7 \times 10^{-4}$ | $9{,}7 \times 10^{-5}$ | 2,8 |
| 50 | $1{,}2 \times 10^{-9}$ | $9{,}3 \times 10^{-11}$ | 13 |
| 80 | $5{,}6 \times 10^{-15}$ | $8{,}9 \times 10^{-17}$ | 63 |
| 120 | $4{,}1 \times 10^{-22}$ | $8{,}3 \times 10^{-25}$ | 500 |

Due cose colpiscono la classe. La prima è quanto piccola sia la frazione: con un'energia di attivazione tipica di 50 kilojoule per mole, a temperatura ambiente, soltanto una molecola su un miliardo ha energia sufficiente, e la reazione avviene comunque perché le molecole sono moltissime e gli urti rapidissimi.

La seconda è l'ultima colonna. Trentatré gradi di differenza cambiano la frazione di un fattore che va da tre a cinquecento, a seconda della barriera. È la ragione per cui la temperatura è il fattore più potente della cinetica, e perché i reattori della colonia sono scaldati.

## Perché la barriera esiste {#perche}

Ingvild chiede da dove venga la collina, visto che i prodotti stanno più in basso dei reagenti.

Zeynep risponde con un'immagine. Due molecole che si avvicinano devono prima vincere la repulsione fra le loro nuvole elettroniche, e questo costa energia. Poi, perché i legami nuovi si formino, quelli vecchi devono allungarsi e indebolirsi, e anche questo costa. Il guadagno arriva soltanto alla fine, quando i legami nuovi si completano. Il bilancio, lungo il cammino, prima sale e poi scende.

Ne segue che l'altezza della barriera dipende da quanto forti sono i legami da rompere e da quanto il cammino permette di formare i nuovi mentre i vecchi si rompono. Le reazioni fra ioni di carica opposta in soluzione, dove nessun legame covalente va rotto, hanno barriere piccolissime e sono quasi istantanee; quelle che richiedono di rompere un doppio legame o un anello hanno barriere grandi e sono lente.

## Che cosa succede quando si scalda {#scaldare}

Ingvild chiede che cosa cambi, nella distribuzione, quando si alza la temperatura. Zeynep disegna due curve sovrapposte, una per la temperatura bassa e una per quella alta.

La curva calda è più bassa e più larga: la media si sposta verso destra, e soprattutto la coda ad alta energia si alza molto. La frazione di molecole oltre la soglia, che è l'area sotto la coda, cresce quindi in modo sproporzionato rispetto allo spostamento della media.

È il punto che gli studenti devono portare a casa. Scaldando di trenta gradi, l'energia media delle molecole cresce di circa il dieci per cento, mentre la frazione capace di reagire può crescere di dieci o cento volte. La velocità di una reazione dipende dalla coda della distribuzione, e le code sono sensibilissime.

Zeynep aggiunge l'osservazione che riguarda l'impianto. Poiché la dipendenza è esponenziale, scaldare un reattore da venti a cinquanta gradi conviene moltissimo; scaldarlo da duecento a duecentotrenta conviene molto meno, perché a quel punto la coda è già popolata. Il guadagno per grado cala al crescere della temperatura, ed è la ragione per cui i processi industriali hanno una temperatura ottimale invece di andare sempre più in alto.

## La reazione che non parte {#parte}

C'è un ultimo caso che la classe discute: la miscela di metano e ossigeno che resta intatta per anni e che una scintilla fa bruciare in un istante.

La scintilla scalda un volumetto minuscolo a qualche migliaio di gradi. Lì la frazione di molecole oltre la barriera diventa grande, la reazione parte, e poiché è esotermica scalda il gas intorno, che a sua volta reagisce. Il fronte si propaga, e la combustione attraversa tutta la miscela in frazioni di secondo.

L'esempio mostra due cose. La prima è che l'energia di attivazione va fornita soltanto all'inizio, perché la reazione poi si mantiene da sola. La seconda è che una reazione esotermica con una barriera alta è un sistema instabile che aspetta: su {{pianeta}}, dove tutto è lento, questo è l'unico modo in cui una sorpresa rapida può ancora capitare.

## Che cosa serve ricordare {#ricordare}

Fra reagenti e prodotti c'è una barriera di energia, e il suo culmine è il complesso attivato, che dura il tempo di una vibrazione. L'altezza della barriera dai reagenti è l'energia di attivazione; la differenza fra le barriere nei due versi è l'entalpia di reazione. La frazione di molecole capaci di superarla vale $e^{-E_a/RT}$, e questa dipendenza esponenziale dalla temperatura è il motore di tutto il capitolo.

## Un conto per il reparto {#reparto}

Prima di lasciare il reparto, la classe fa il conto che interessa Bakary Traoré. Il reattore principale lavora a settanta gradi, e la reazione ha un'energia di attivazione di 62 kilojoule per mole. Quanto costerebbe lasciarlo alla temperatura della galleria, venti gradi?

La frazione attiva passerebbe da $e^{-62/2{,}85}$ a $e^{-62/2{,}44}$, cioè da $3{,}6 \times 10^{-10}$ a $9{,}0 \times 10^{-12}$, quaranta volte meno. Un ciclo da sei ore ne richiederebbe dieci giorni.

Bakary ribalta il conto. Scaldare il reattore da venti a settanta gradi costa, per ogni ciclo, l'energia necessaria a portare duecento litri di miscela e il metallo del reattore a cinquanta gradi sopra l'ambiente, più le perdite per sei ore: in tutto una sessantina di kilowattora. Tenere lo stesso reattore occupato per dieci giorni invece che per sei ore costerebbe molto di più, in spazio e in sorveglianza, e la colonia produrrebbe quaranta volte meno.

«L'energia di attivazione», conclude Zeynep, «è una tassa che si paga in calore o in tempo. Noi la paghiamo in calore, perché il tempo qui è la cosa che scarseggia di più.»

## Domande {#esercizi}

::: esercizio La frazione attiva [base]
Quale frazione di molecole ha energia almeno pari a 40 kilojoule per mole a 293 kelvin, sapendo che $RT$ vale 2,44 kilojoule per mole?
>>> soluzione
$f = e^{-40/2{,}44} = e^{-16{,}4} \approx 7{,}4 \times 10^{-8}$, cioè una su tredici milioni.
:::

::: esercizio Le due barriere [base]
Una reazione ha energia di attivazione diretta di 60 e inversa di 95 kilojoule per mole. Quanto vale l'entalpia di reazione? È esotermica o endotermica?
>>> soluzione
$\Delta H = 60 - 95 = -35$ kilojoule per mole: esotermica.
:::
