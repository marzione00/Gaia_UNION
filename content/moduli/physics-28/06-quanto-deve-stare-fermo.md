---
id: m06
titolo: Quanto deve stare fermo
sottotitolo: Stima fatta sul bordo del cratere di Alton, dove la colonia valuta di installare il laboratorio centrale dell'interferometro, per calcolare di quanto si allunga un banco d'acciaio con la temperatura, quante frange passano mentre il suolo senza aria si scalda alla luce della stella, quanto devono essere uguali i cammini perché la luce bianca di una stella dia frange, e perché il fondo di un cratere può essere il posto più tranquillo del pianeta
tipo: stima
livello: applica
minuti: 30
luogo: raro:cratere
concetti: coerenza; differenza di cammino; interferometri astronomici; misure di lunghezza con la luce
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafi «Fase, cammino e coerenza» e «Interferometri astronomici»
c-ts: ((1-albedo)*flux*1361/5.67e-8)^0.25-273
c-st: 1.2e-5*2*200*1000
c-ab: 100*(1-albedo)
---
## Il cratere di Alton {#cratere}

Il cratere di Alton è una conca larga un chilometro e profonda un centinaio di metri, a mezz'ora di rover dal borgo di {{colonia}}, aperta da un meteorite molto tempo fa. Aurelio Brambilla vi porta Nicolò Arena con un termometro a infrarossi e un taccuino. La colonia vuole costruire un nuovo laboratorio centrale per l'interferometro, quello in cui la luce dei telescopi viene ricombinata, e uno dei siti proposti è il fondo del cratere. Aurelio chiede a Nicolò di stimare quanto debba stare fermo il laboratorio perché le frange restino stabili.

## Il suolo senza aria {#suolo}

Senza atmosfera, il suolo del pianeta non è protetto dalla luce della stella né trattenuto di notte da una coperta d'aria. Con la stella allo zenit, un suolo che assorbe il {{ab|0}}% della luce e la riemette come un corpo nero raggiunge una temperatura di circa {{ts|0}} gradi; di notte, senza aria che conservi il calore, crolla di più di cento gradi. Nicolò punta il termometro sul bordo del cratere illuminato e legge una temperatura vicina a quella della stima; sul fondo, ancora in ombra, molto meno.

## Il banco d'acciaio {#banco}

L'acciaio si dilata di circa dodici milionesimi della sua lunghezza per ogni grado. Un banco d'acciaio di due metri si allunga quindi di circa 24 micrometri per ogni grado di riscaldamento. In un interferometro con un laser da 532 nanometri, dove ogni frangia corrisponde a uno spostamento di mezza lunghezza d'onda, 266 nanometri, quei 24 micrometri fanno passare circa novanta frange: un grado di temperatura cambiato su un braccio basta a far scorrere le frange come le immagini di un film.

Se il banco fosse esposto al ciclo del suolo, con escursioni di duecento gradi fra il giorno e la notte, si allungherebbe e si accorcerebbe ogni giorno di circa {{st|1}} millimetri. Le frange scorrerebbero a decine di migliaia. Per questo nessun interferometro sta al sole: il laboratorio va sepolto, isolato e regolato in temperatura, e i banchi si fanno con materiali speciali. Una lega di ferro e nichel chiamata invar si dilata dieci volte meno dell'acciaio, alcune ceramiche vetrose cento volte meno.

## La coerenza della luce stellare {#coerenza}

Il laser ha una lunghezza di coerenza di metri, e le sue frange restano visibili anche se i cammini differiscono di molto. La luce di una stella è un'altra cosa. Attraverso un filtro che lascia passare una banda larga dieci nanometri intorno a 550, la luce mantiene la sua fase per un tratto dell'ordine di $\lambda^2/\Delta\lambda$, cioè circa

$$\frac{(550\ \text{nm})^2}{10\ \text{nm}} \approx 30\ \mu\text{m}.$$

I due cammini che portano la luce di una stella dai due telescopi al laboratorio, lunghi centinaia di metri, devono essere uguali entro qualche micrometro, altrimenti le frange spariscono. Senza filtro, con tutta la luce visibile, la lunghezza di coerenza scende a circa un micrometro. È il motivo per cui le linee di ritardo dell'interferometro devono essere tanto precise, e per cui la temperatura dei condotti conta quanto quella dei banchi.

## Quanto deve stare fermo il laser {#laser}

Anche la sorgente deve stare ferma, nel senso della frequenza. Se i due bracci di un interferometro differiscono di una lunghezza $\Delta L$, la differenza di fase fra le due onde vale $2\pi\nu\Delta L/c$, dove $\nu$ è la frequenza della luce; se la frequenza cambia di $\delta\nu$, la fase cambia di $2\pi\,\delta\nu\,\Delta L/c$. Perché le frange si spostino meno di un decimo di frangia serve

$$\delta\nu < \frac{c}{10\,\Delta L}.$$

Con bracci diversi di un metro la frequenza deve restare ferma entro trenta milioni di hertz, su una frequenza di circa 560 mila miliardi di hertz per la luce verde: cinque parti su cento milioni. Con bracci diversi di cento metri, come nel primo interferometro provato dai coloni nella miniera di Marsol, il limite scende a trecentomila hertz, cinque parti su dieci miliardi. Un laser a diodo senza stabilizzazione cambia frequenza di miliardi o decine di miliardi di hertz per ogni grado di temperatura, e va quindi termostatato e agganciato a un riferimento. Con bracci uguali la frequenza pesa molto meno: per questo, dove si può, gli interferometri si costruiscono simmetrici, e nelle linee di ritardo i cammini si pareggiano il più possibile.

## Il fondo del cratere {#fondo}

Nicolò osserva che il fondo del cratere resta in ombra per buona parte del giorno, perché le pareti nascondono la stella quando è bassa, e che di notte le pareti restituiscono un poco del calore accumulato. Le escursioni di temperatura sul fondo sono quindi minori che sulla piana. Aurelio aggiunge che le pareti del cratere riparano anche dalle schegge degli impatti più vicini, che sulla piana volano lontano senza aria che le freni, e che il fondo, coperto da uno spesso strato di polvere fine, smorza le vibrazioni del suolo. Sono tre buone ragioni per il cratere. Ce n'è una contraria: i condotti che portano la luce dai telescopi della piana al laboratorio dovrebbero scendere per cento metri lungo le pareti, e ogni curva aggiunge specchi e perdite.

## Riassunto {#riassunto}

Senza aria il suolo del pianeta si scalda fino a circa {{ts|0}} °C con la stella allo zenit e si raffredda di più di cento gradi di notte. Un banco d'acciaio di due metri si allunga di 24 µm per grado, abbastanza per far scorrere novanta frange; con le escursioni del suolo scorrerebbero a decine di migliaia, e per questo i banchi sono sepolti, termostatati e fatti di invar o di ceramiche vetrose. La luce di una stella filtrata a 10 nm ha una lunghezza di coerenza di circa 30 µm, e i cammini dell'interferometro vanno uguagliati entro qualche micrometro. Il fondo di un cratere offre temperature più stabili, riparo dalle schegge e un suolo che smorza le vibrazioni.

## Domande di controllo {#controllo}

::: esercizio Il banco di invar [base]
Di quanto si allunga per ogni grado un banco di invar di 2 m, con un coefficiente di $1{,}2 \times 10^{-6}$ per grado?
>>> soluzione
$1{,}2 \times 10^{-6} \times 2 = 2{,}4 \times 10^{-6}$ m, cioè 2,4 µm.
:::

::: esercizio Le frange di un grado [medio]
Quante frange passano con un laser da 633 nm se un braccio d'acciaio di 0,50 m si scalda di un grado?
>>> soluzione
L'allungamento è $1{,}2 \times 10^{-5} \times 0{,}50 = 6 \times 10^{-6}$ m; ogni frangia corrisponde a 316,5 nm, e passano circa 19 frange.
:::

::: esercizio Il filtro stretto [medio]
Quale lunghezza di coerenza ha la luce di una stella filtrata in una banda di 1 nm intorno a 656 nm?
>>> soluzione
$\lambda^2/\Delta\lambda = (656)^2/1 \approx 4{,}3 \times 10^{5}$ nm, circa 0,43 mm.
:::
