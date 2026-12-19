---
id: m09
titolo: Il bilancio stazionario
sottotitolo: Dall'equazione differenziale alla legge di avvicinamento
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: bilancio stazionario; tempo di vita
fonti: quaderno dei bacini di {{colonia}}, quaderno di calcolo; Libro della galassia, capitolo «Biofirme e falsi positivi», sezione Il bilancio di un gas
c-albp: 100*albedo
---

L'arco naturale sul bordo settentrionale del cratere ospita la sala di calcolo del programma, e vi si tiene la sessione sulla relazione del bilancio.

## L'enunciato {#enunciato}

Se un gas con abbondanza $c$ e tempo di vita $\tau$ viene rifornito da una sorgente con flusso costante $F$, l'abbondanza evolve secondo

$$\frac{\mathrm dc}{\mathrm dt}=F-\frac{c}{\tau}$$

e partendo da abbondanza nulla raggiunge il valore stazionario $F\tau$ secondo la legge

$$c(t)=F\tau\left(1-\mathrm e^{-t/\tau}\right).$$

## I passi {#passi}

Il primo passo riguarda la forma del termine di distruzione. Se ogni molecola del gas ha la stessa probabilità di essere distrutta nell'unità di tempo, il numero di molecole distrutte è proporzionale al numero presente, e la costante di proporzionalità è l'inverso del tempo di vita. Il termine di perdita vale perciò $c/\tau$.

Il secondo passo individua lo stato stazionario. Imponendo che la derivata sia nulla si ottiene immediatamente $F=c/\tau$, cioè l'uguaglianza fra produzione e distruzione, da cui $c=F\tau$.

Il terzo passo risolve l'equazione. Si introduce la variabile $u=c-F\tau$, che misura lo scarto dal valore stazionario; derivando si ottiene $\mathrm du/\mathrm dt=\mathrm dc/\mathrm dt$, e sostituendo nell'equazione si trova

$$\frac{\mathrm du}{\mathrm dt}=-\frac{u}{\tau}$$

equazione che descrive un decadimento esponenziale dello scarto, con soluzione $u(t)=u_0\mathrm e^{-t/\tau}$.

Il quarto passo torna alla variabile di partenza. Con $c(0)=0$ si ha $u_0=-F\tau$, quindi $c(t)=F\tau-F\tau\mathrm e^{-t/\tau}$, cioè la legge enunciata. Lo scarto dal valore stazionario decade con lo stesso tempo di vita che governa la distruzione del gas.

## Il tempo di avvicinamento {#avvicinamento}

| Frazione del valore stazionario raggiunta | Tempo necessario |
|---|---|
| 50 per cento | $\tau\ln 2=0{,}69\,\tau$ |
| 63 per cento | $\tau$ |
| 90 per cento | $\tau\ln 10=2{,}30\,\tau$ |
| 99 per cento | $4{,}61\,\tau$ |

Le quattro righe valgono per qualunque gas, perché la legge dipende soltanto dal rapporto fra il tempo trascorso e il tempo di vita.

| Gas | Tempo di vita | Tempo per il novanta per cento |
|---|---|---|
| metano terrestre | 9,1 anni | 21 anni |
| protossido di azoto terrestre | 116 | 267 |
| metano di {{pianeta}} | 240 | 552 |

L'ultima riga ha una conseguenza sulle misure locali: l'abbondanza attuale riflette la produzione media degli ultimi secoli, quindi variazioni recenti dei tappeti microbici resterebbero invisibili nell'atmosfera.

## Dove la dimostrazione si ferma {#limiti}

| Ipotesi | Realtà |
|---|---|
| flusso costante | varia con le stagioni e con la storia del pianeta |
| distruzione proporzionale all'abbondanza | cade quando il gas altera la chimica che lo distrugge |
| atmosfera ben mescolata | cade per gas con tempi di vita brevi |
| tempo di vita costante | dipende dalla composizione, che il gas stesso modifica |

L'ultima riga descrive l'autoinibizione: a grandi abbondanze il metano consuma i radicali che lo distruggono e allunga il proprio tempo di vita, rendendo il bilancio non lineare.

La non linearità ha un effetto misurabile sui modelli dell'Archeano, dove a mille parti per milione il tempo di vita del metano supera i mille anni. Su {{pianeta}}, con dodici parti per milione, la correzione resta entro il dieci per cento, e il registro la riporta come termine di incertezza aggiuntivo.

## La verifica locale {#verifica}

| Grandezza | Valore misurato |
|---|---|
| abbondanza del metano | 12 parti per milione |
| produzione dei tappeti | circa 31 milioni di tonnellate all'anno |
| emissioni geologiche | circa 3 milioni di tonnellate all'anno |
| flusso totale in parti per milione | 0,049 all'anno |
| tempo di vita dedotto | 247 anni |
| tempo di vita da calcolo cinetico | 220 anni |

L'accordo fra le ultime due righe, entro il dodici per cento, costituisce la verifica incrociata della relazione, perché i due valori provengono da catene di misura indipendenti.

## L'uso inverso della relazione {#inverso}

La relazione si usa in due direzioni, e la seconda è quella che interessa l'astrobiologia. Nella direzione diretta, noti il flusso e il tempo di vita, si calcola l'abbondanza attesa, operazione utile per prevedere che cosa un modello di biosfera produrrebbe. Nella direzione inversa, nota l'abbondanza da una misura spettroscopica e stimato il tempo di vita da un modello fotochimico, si ricava il flusso che una sorgente deve fornire.

| Direzione | Dati di partenza | Risultato | Uso |
|---|---|---|---|
| diretta | flusso e tempo di vita | abbondanza attesa | previsione di modelli |
| inversa | abbondanza e tempo di vita | flusso necessario | valutazione di una biofirma |

La direzione inversa è quella praticata sugli esopianeti, e la sua affidabilità dipende interamente dalla stima del tempo di vita, perché l'abbondanza si misura mentre il tempo di vita si calcola.

La propagazione dell'incertezza merita un conto esplicito. Poiché il flusso è il rapporto fra l'abbondanza e il tempo di vita, l'incertezza relativa sul flusso è la somma in quadratura di quelle sui due termini: un venti per cento sull'abbondanza e un fattore due sul tempo di vita danno un fattore due sul flusso, perché il contributo maggiore domina. Il tempo di vita è quindi il termine su cui conviene investire, e la sua stima dipende dal modello fotochimico dell'atmosfera.

| Incertezza sull'abbondanza | Incertezza sul tempo di vita | Incertezza risultante sul flusso |
|---|---|---|
| 20 per cento | 20 per cento | 28 per cento |
| 20 | fattore 2 | fattore 2 |
| fattore 2 | fattore 2 | fattore 2,8 |

La seconda riga descrive la situazione tipica di un esopianeta, e mostra che migliorare la misura dell'abbondanza non ridurrebbe l'incertezza finale finché il tempo di vita resta incerto di un fattore due.

Teodoro Scalise annota che il conto ha una conseguenza sulla pianificazione delle osservazioni. Un programma che impieghi decine di ore per misurare un'abbondanza con precisione del dieci per cento produce un flusso incerto di un fattore due, perché il collo di bottiglia sta nel modello fotochimico: conviene perciò investire nelle misure di laboratorio delle costanti di velocità, che riducono quell'incertezza, invece che in tempo di telescopio aggiuntivo.

## Il caso di una sorgente che cessa {#cessa}

La stessa equazione descrive il decadimento dopo la cessazione di una sorgente, e il caso interessa per due ragioni. La prima è pratica: se la produzione biologica di un pianeta cessasse, il gas resterebbe misurabile per un tempo dell'ordine di qualche volta il tempo di vita, quindi una biofirma può sopravvivere alla biosfera che l'ha prodotta. La seconda è metodologica: il decadimento osservato di un gas fornirebbe una misura diretta del tempo di vita, come il secondo metodo del modulo sul bilancio descrive.

Ponendo il flusso a zero e partendo dal valore stazionario, la soluzione diventa un decadimento esponenziale puro, con l'abbondanza che scende a un decimo dopo 2,3 volte il tempo di vita e a un centesimo dopo 4,6 volte.

| Tempo trascorso | Frazione residua |
|---|---|
| $\tau$ | 0,37 |
| $2{,}3\,\tau$ | 0,10 |
| $4{,}6\,\tau$ | 0,01 |
| $6{,}9\,\tau$ | 0,001 |

Per il metano di {{pianeta}}, con duecentoquaranta anni di tempo di vita, le quattro righe corrispondono a duecentoquaranta, cinquecentocinquanta, millecento e milleseicento anni.

Il risultato ha una conseguenza sulla valutazione delle biofirme che il programma riporta nelle relazioni: una rilevazione di metano su un pianeta stabilisce che una sorgente abbia operato negli ultimi millenni, invece che oggi. La distinzione sembra accademica e diventa rilevante per i pianeti con atmosfere riducenti, dove i tempi di vita raggiungono migliaia di anni: lì una biofirma potrebbe sopravvivere a una biosfera estinta per un tempo confrontabile con la storia di una civiltà.

| Atmosfera | Tempo di vita del metano | Memoria della biofirma |
|---|---|---|
| ossidante, come la Terra | 9 anni | decenni |
| {{pianeta}} | 240 | millenni |
| fortemente riducente | migliaia di anni | decine di millenni |

La terza riga descrive il caso in cui la distinzione fra una biosfera attiva e una estinta diventa inaccessibile alla spettroscopia.

## Domande {#esercizi}

::: esercizio La variabile ausiliaria [base]
Perché la dimostrazione introduce lo scarto dal valore stazionario?
>>> soluzione
Perché quello scarto obbedisce a un decadimento esponenziale puro, equazione la cui soluzione è nota: tornando alla variabile di partenza si ottiene la legge di avvicinamento.
:::

::: esercizio Le tre frazioni [medio]
Quanto tempo serve per raggiungere il novanta per cento del valore stazionario?
>>> soluzione
Il tempo di vita moltiplicato per il logaritmo naturale di dieci, cioè 2,30 volte il tempo di vita: per il metano di {{pianeta}}, con duecentoquaranta anni, servono circa cinquecentocinquanta anni.
:::

::: esercizio La memoria dell'atmosfera [avanzato]
Che cosa implica un tempo di vita di duecentoquaranta anni per le misure locali?
>>> soluzione
Che l'abbondanza misurata riflette la produzione media di circa gli ultimi cinquecento anni invece della produzione attuale. Lo scarto dal valore stazionario decade con lo stesso tempo di vita, quindi un cambiamento del flusso avvenuto dieci anni fa ha modificato l'abbondanza di appena il quattro per cento della variazione finale, differenza inferiore all'incertezza delle misure. L'atmosfera funziona perciò come un filtro che media le variazioni rapide e conserva quelle lente, e per studiare la dinamica recente dei tappeti occorre misurare la produzione sui sedimenti invece dell'abbondanza atmosferica. La stessa proprietà, applicata a un esopianeta, implica che un'abbondanza misurata descriva una media su secoli o millenni.
:::

## Fonti {#fonti}

Quaderno dei bacini di {{colonia}}, quaderno di calcolo. Libro della galassia, capitolo «Biofirme e falsi positivi», sezione Il bilancio di un gas.
