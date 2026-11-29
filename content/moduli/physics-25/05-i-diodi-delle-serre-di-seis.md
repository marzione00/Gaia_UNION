---
id: m05
titolo: I diodi delle serre di Seis
sottotitolo: Esperimento nella cabina di servizio delle serre abbandonate di Seis, dove una studentessa recupera i diodi luminosi delle vecchie lampade di coltivazione, misura per ciascuno la tensione alla quale comincia a emettere luce e ricava la costante di Planck dalla pendenza di una retta, discutendo poi che cosa rende la misura approssimata e come la cambia il freddo
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre-abbandonate
concetti: radiazione di corpo nero e ipotesi di Planck; energia e quantità di moto del fotone; bande nei solidi e tecnologie quantistiche
fonti: Libro della galassia, capitolo «Fotoni ed energia quantizzata», paragrafo «Casi di studio e attività sperimentali», attività «Stima della costante di Planck con LED»; i valori misurati sono di fantasia
c-dvl: 0.002*(20-Tc)
---
## Le lampade dimenticate {#lampade}

Le serre di Seis furono chiuse quando {{colonia}} costruì impianti di coltivazione più vicini ai blocchi abitati. Sotto le cupole spente restano i pannelli delle vecchie lampade, file di diodi luminosi rossi e blu che un tempo davano alle piante la luce adatta alla fotosintesi, e accanto a essi una scatola di diodi di ricambio di altri colori: arancio, giallo, verde e violetto. La cabina di servizio all'ingresso è ancora pressurizzata e riscaldata, perché fa da rifugio lungo la pista. Ottavia Carrara ci porta un alimentatore a bassa tensione, un potenziometro, una resistenza di protezione, un voltmetro e un tubo di cartone nero, e si propone di misurare con questi oggetti una delle costanti fondamentali della natura.

## L'idea della misura {#idea}

Un diodo luminoso è una giunzione fra due semiconduttori. Quando la tensione applicata è abbastanza grande, gli elettroni attraversano la giunzione, scendono dalla banda di conduzione alla banda di valenza e cedono l'energia del salto a un fotone. L'energia di quel fotone è circa uguale all'ampiezza della banda proibita del materiale, e la luce emessa ha un colore preciso. La tensione minima che fa accendere il diodo deve fornire a ogni elettrone un'energia comparabile:

$$eV_s \approx h\nu = \frac{hc}{\lambda}.$$

Se la relazione vale per diodi di colori diversi, il grafico della tensione di soglia in funzione della frequenza della luce è una retta con pendenza $h/e$. Misurando la pendenza e moltiplicandola per la carica elementare, Ottavia ottiene la costante di Planck.

## Il procedimento {#procedimento}

Ottavia monta il diodo in serie con una resistenza da un kiloohm e con il potenziometro, che le permette di alzare la tensione a passi di un centesimo di volt. Il voltmetro misura la tensione ai capi del diodo stesso. Il tubo nero, chiuso a un'estremità dal diodo, le permette di guardare all'interno nel buio completo.

Il punto delicato è il criterio di accensione. Un diodo passa gradualmente dal buio alla luce ed emette pochissimo già prima della soglia, e l'occhio adattato al buio coglie un bagliore che un rivelatore meno sensibile ignorerebbe. Ottavia sceglie un criterio e lo applica a tutti i diodi allo stesso modo: la tensione alla quale, dopo due minuti di adattamento al buio, vede per la prima volta il bagliore nel tubo. Ripete ogni lettura tre volte, salendo lentamente, e annota la media.

Le lunghezze d'onda di picco le prende dalle schede tecniche dei diodi, che la scatola di ricambi conserva ancora.

## I dati {#dati}

| Colore | $\lambda$ (nm) | $\nu$ ($10^{14}$ Hz) | $V_s$ (V) |
|---|---|---|---|
| rosso | 630 | 4,76 | 1,74 |
| arancio | 605 | 4,96 | 1,81 |
| giallo | 590 | 5,08 | 1,86 |
| verde | 525 | 5,71 | 2,10 |
| blu | 470 | 6,38 | 2,37 |
| violetto | 405 | 7,40 | 2,78 |

I punti stanno su una retta con scarti di pochi millesimi di volt. La pendenza della retta che li approssima meglio è circa $3{,}94 \times 10^{-15}$ volt per hertz, e il prodotto per la carica elementare dà

$$h \approx 3{,}94 \times 10^{-15}\ \text{V·s} \times 1{,}602 \times 10^{-19}\ \text{C} \approx 6{,}3 \times 10^{-34}\ \text{J·s},$$

meno del cinque per cento sotto il valore esatto, $6{,}626 \times 10^{-34}$ J·s. La retta taglia l'asse delle tensioni a circa $-0{,}14$ V invece di passare per l'origine.

## Che cosa rende la misura approssimata {#approssimazioni}

Ottavia elenca le ragioni per cui la relazione $eV_s = h\nu$ vale soltanto in modo approssimato. La luce di un diodo colorato occupa una banda di lunghezze d'onda larga venti o trenta nanometri, e il valore di picco della scheda tecnica può differire di qualche nanometro da quello del singolo esemplare. La soglia dipende dal criterio: con un rivelatore elettronico che segna l'accensione a una corrente fissata, i valori cambierebbero di qualche centesimo di volt, in modo diverso da un colore all'altro. I diodi rossi e quelli blu sono fatti di materiali diversi, e la loro tensione di soglia contiene contributi che dipendono dalla struttura della giunzione. L'intercetta diversa da zero raccoglie una parte di questi effetti. La pendenza ne risente meno, perché misura come la soglia cambia da un colore all'altro, e per questo l'esperimento dà la costante di Planck con un errore di pochi per cento.

## La misura al freddo {#freddo}

Per curiosità Ottavia porta i diodi fuori dalla cabina, nell'aria delle serre a {{Tc|0}} gradi, e ripete le misure collegandoli con cavi lunghi. Tutte le soglie salgono, di circa {{dvl|2}} volt. Il freddo allarga la banda proibita dei semiconduttori e sposta un poco il colore verso il blu; la tensione di accensione di un diodo cresce di circa due millesimi di volt per ogni grado di raffreddamento. Lo spostamento è quasi uguale per tutti i colori, e quindi la pendenza resta entro pochi per cento dal valore misurato al caldo: il freddo sposta la retta verso l'alto lasciandone quasi invariata l'inclinazione. La costante di Planck che se ne ricava è la stessa, come deve essere per una costante della natura.

## Per la sicurezza {#sicurezza}

Le tensioni sono basse e innocue, ma la resistenza di protezione è indispensabile: senza di essa, poco sopra la soglia, la corrente in un diodo cresce rapidissimamente e lo distrugge. I diodi violetti emettono vicino all'ultravioletto, e guardarli da vicino quando sono accesi a piena corrente affatica gli occhi; nel tubo nero Ottavia li osserva soltanto al bagliore della soglia.

## Riassunto {#riassunto}

Un diodo luminoso emette fotoni con energia vicina all'ampiezza della sua banda proibita, e comincia a farlo quando la tensione applicata fornisce a ogni elettrone un'energia comparabile. Le tensioni di soglia di diodi di colori diversi, in funzione della frequenza della luce, si allineano su una retta la cui pendenza è $h/e$. Con un criterio d'accensione uguale per tutti, Ottavia ottiene $h \approx 6{,}3 \times 10^{-34}$ J·s, a meno del cinque per cento dal valore esatto. La larghezza dello spettro dei diodi, il criterio di accensione e la struttura delle giunzioni rendono la relazione approssimata; il freddo alza tutte le soglie quasi della stessa quantità e lascia invariata la pendenza.

## Domande di controllo {#controllo}

::: esercizio L'energia del fotone verde [base]
Calcola in elettronvolt l'energia di un fotone da 525 nm e confrontala con la tensione di soglia del diodo verde.
>>> soluzione
$E = 1240/525 \approx 2{,}36$ eV, circa un quarto di volt sopra la soglia misurata di 2,10 V. Lo scarto si accorda con l'intercetta negativa della retta.
:::

::: esercizio Due punti soli [medio]
Stima $h$ usando soltanto il diodo rosso e quello violetto.
>>> soluzione
$h = e\,\Delta V/\Delta\nu = 1{,}602 \times 10^{-19} \times (2{,}78 - 1{,}74)/(2{,}64 \times 10^{14}) \approx 6{,}3 \times 10^{-34}$ J·s, quasi uguale al valore del fit, perché i punti sono ben allineati.
:::

::: esercizio Un diodo infrarosso [medio]
Un diodo infrarosso da telecomando emette a 940 nm. Quale tensione di soglia ti aspetti, usando la retta dei dati?
>>> soluzione
$\nu = 3{,}19 \times 10^{14}$ Hz, e $V_s \approx 3{,}94 \times 10^{-15} \times 3{,}19 \times 10^{14} - 0{,}14 \approx 1{,}12$ V. I diodi infrarossi di questo tipo si accendono infatti poco sopra un volt.
:::

::: esercizio Il diodo bianco [avanzato]
Perché un diodo bianco, che emette luce di tutti i colori, sarebbe inutile per questa misura?
>>> soluzione
Un diodo bianco contiene un diodo blu ricoperto da una sostanza fluorescente che assorbe una parte della luce blu e la riemette a lunghezze d'onda maggiori. La sua soglia è quella del diodo blu, mentre la luce che si vede ha un colore medio senza una frequenza definita, e associargli una frequenza darebbe un punto fuori dalla retta.
:::
