---
id: m05
titolo: La curva di risonanza
sottotitolo: Esperimento nel campo della prima spedizione, dove un generatore di segnali e un oscilloscopio trovati in un container permettono di tracciare punto per punto la risposta di un circuito con bobina, condensatore e resistenza, per misurare la frequenza di risonanza e la larghezza della banda, ricavare il fattore di qualità e, cambiando condensatore, l'induttanza della bobina
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: oscillazioni LC; risonanza e fattore di qualità; corrente alternata e impedenza
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Oscillazioni LC», «Smorzamento e risonanza» e «Corrente alternata e potenza»
---
## Il banco nel container {#banco}

Il campo della prima spedizione è un gruppo di container pressurizzati a qualche chilometro da {{colonia}}, che i primi coloni abitarono prima di scavare i moduli sotterranei. Uno di essi è rimasto un piccolo laboratorio di elettronica, con un generatore di segnali, un oscilloscopio a due canali e cassetti pieni di componenti. Tiziana Moretto vi porta Matilde Rovelli per misurare la bobina che Matilde vuole usare nella sua radio. Sulla bobina non è scritto nulla, e il modo più preciso per conoscerne l'induttanza, dice Tiziana, è farla risuonare.

## Il circuito {#circuito}

Matilde collega in serie la bobina, un condensatore da 1,0 nanofarad e una resistenza da 10 ohm, e alimenta il tutto con il generatore, regolato per dare una tensione sinusoidale di 1,0 volt di ampiezza. L'oscilloscopio misura la tensione ai capi della resistenza, che è proporzionale alla corrente: $V_R = RI$. Il filo della bobina ha anch'esso una resistenza, che Matilde misura con un multimetro: 5 ohm. La resistenza totale del circuito vale quindi circa 15 ohm. Alla risonanza, quando le reattanze della bobina e del condensatore si compensano, l'impedenza si riduce a questi 15 ohm, e la corrente vale $1{,}0/15$, circa 67 milliampere, con una tensione di 0,67 volt sulla resistenza da 10 ohm.

## La prima curva {#curva}

Matilde fa variare la frequenza del generatore a passi e annota l'ampiezza della tensione sulla resistenza.

| Frequenza (kHz) | Tensione sulla resistenza (V) |
|---|---|
| 440 | 0,12 |
| 470 | 0,22 |
| 490 | 0,44 |
| 500 | 0,64 |
| 505 | 0,66 |
| 515 | 0,48 |
| 540 | 0,21 |
| 570 | 0,13 |

Riportati in un grafico, i punti disegnano una campana stretta con il massimo vicino a 503 chilohertz. Tiziana le fa notare due cose. Sotto la risonanza prevale la reattanza del condensatore, sopra quella della bobina, e la campana è quasi simmetrica soltanto vicino al massimo. Inoltre, sull'oscilloscopio, la tensione sulla resistenza è in ritardo rispetto a quella del generatore sopra la risonanza e in anticipo sotto, ed è in fase proprio al massimo: lo sfasamento cambia segno passando per la frequenza propria.

## Il fattore di qualità {#qualita}

La larghezza della banda si misura fra le due frequenze in cui la potenza dissipata è la metà di quella massima, cioè in cui la tensione sulla resistenza è il massimo diviso per $\sqrt2$: $0{,}67/1{,}41$, circa 0,47 volt. Matilde interpola fra i punti della tabella e trova circa 492 e 516 chilohertz, una banda larga 24 chilohertz. Il fattore di qualità vale

$$Q = \frac{f_0}{\Delta f} \approx \frac{503}{24} \approx 21.$$

Tiziana le propone di confrontarlo con la formula $Q = \sqrt{L/C}/R$, che però richiede l'induttanza. È il passo successivo.

## Quattro condensatori {#condensatori}

Matilde ripete la ricerca del massimo con quattro condensatori diversi, senza tracciare ogni volta tutta la curva.

| Capacità (nF) | Frequenza di risonanza (kHz) |
|---|---|
| 1,0 | 502 |
| 2,2 | 341 |
| 4,7 | 231 |
| 10 | 160 |

Se la frequenza vale $1/(2\pi\sqrt{LC})$, allora $1/f_0^2 = 4\pi^2LC$, e riportando $1/f_0^2$ in funzione della capacità i punti devono cadere su una retta che passa per l'origine, con pendenza $4\pi^2L$. Matilde calcola $1/f_0^2$: circa 3,97, 8,60, 18,7 e 39,1 in unità di $10^{-12}$ secondi al quadrato. I punti stanno quasi esattamente su una retta. Dall'ultimo punto, il più preciso perché la capacità è la più grande, ottiene

$$L = \frac{1}{4\pi^2f_0^2C} = \frac{1}{39{,}5\times(1{,}60\times10^{5})^2\times1{,}0\times10^{-8}}\ \text{H} \approx 99\ \mu\text{H}.$$

Con questo valore la formula del fattore di qualità dà $\sqrt{10^{-4}/10^{-9}}/15 \approx 21$, in accordo con la larghezza della banda.

## Gli errori {#errori}

Tiziana chiede a Matilde perché l'ultimo punto sia il più affidabile. I fili del circuito, la bobina stessa e l'ingresso dell'oscilloscopio aggiungono una piccola capacità parassita, di qualche decina di picofarad, che si somma a quella del condensatore. Con 10 nanofarad è trascurabile; con 1 nanofarad sposta la frequenza di circa l'uno per cento. C'è poi la tolleranza dei condensatori, che il produttore garantisce entro il 5 per cento: l'errore sulla capacità passa per metà sulla frequenza e per intero sull'induttanza ricavata. Un modo migliore, suggerisce Tiziana, è usare la pendenza della retta di tutti i punti, che media gli errori dei singoli condensatori. Matilde rifà il conto e trova di nuovo circa 99 microhenry. La bobina della radio ha un'induttanza di circa 100 microhenry, con un'incertezza del 3 o 4 per cento.

## Il circuito lasciato libero {#libero}

Tiziana propone un secondo modo di misurare il fattore di qualità, che non richiede di tracciare la curva. Matilde imposta il generatore in modo che mandi un breve impulso e poi taccia, e guarda sull'oscilloscopio la tensione sulla resistenza. Dopo l'impulso il circuito oscilla da solo, alla sua frequenza propria, con un'ampiezza che si riduce a ogni ciclo: una sinusoide racchiusa in un inviluppo che cala come $e^{-Rt/(2L)}$. Matilde conta i cicli che servono perché l'ampiezza scenda a circa il 37 per cento, cioè di un fattore $e$: ne conta circa sette. In un tempo $2L/R$ il circuito compie $f_0\cdot2L/R$ oscillazioni, e poiché $Q = 2\pi f_0L/R$, il numero di cicli vale $Q/\pi$. Con sette cicli si ottiene $Q \approx 22$, in accordo con la larghezza della banda. Il metodo è rapido, ma meno preciso: contare i cicli su un inviluppo che cala con continuità lascia un'incertezza di mezzo ciclo, cioè del 7 per cento.

## Per la radio {#radio}

Con 100 microhenry, per sintonizzarsi su un segnale a 1 megahertz serve una capacità di circa 250 picofarad, e su 500 chilohertz di circa un nanofarad. Il condensatore variabile di Matilde arriva a 500 picofarad, e la radio coprirà le frequenze da circa 700 chilohertz in su. La banda di 24 chilohertz, però, è larga: per separare due sorgenti vicine servirebbe un fattore di qualità più alto, cioè una bobina con meno resistenza. Matilde decide di riavvolgerla con un filo più grosso.

## Domande di controllo {#controllo}

::: esercizio La frequenza prevista [base]
Con 100 µH e 2,2 nF, quale frequenza di risonanza prevedi? Concorda con la misura?
>>> soluzione
$f_0 = 1/(2\pi\sqrt{10^{-4}\times2{,}2\times10^{-9}}) = 1/(2\pi\times4{,}69\times10^{-7}) \approx 339$ kHz, in accordo con i 341 kHz misurati entro l'uno per cento.
:::

::: esercizio La corrente fuori risonanza [medio]
A 470 kHz, con 100 µH, 1,0 nF e 15 Ω, quanto valgono le reattanze e l'impedenza? Quale tensione prevedi sulla resistenza da 10 Ω, con 1,0 V dal generatore?
>>> soluzione
$X_L = 2\pi\times4{,}7\times10^{5}\times10^{-4} \approx 295$ Ω, $X_C = 1/(2\pi\times4{,}7\times10^{5}\times10^{-9}) \approx 339$ Ω, $Z = \sqrt{15^2 + 44^2} \approx 46$ Ω. La corrente vale circa 22 mA, e la tensione sulla resistenza circa 0,22 V, come misurato.
:::

::: esercizio Il filo più grosso [avanzato]
Riavvolgendo la bobina con un filo più grosso, la sua resistenza scende da 5 a 1 Ω, e la resistenza di misura resta di 10 Ω. Come cambiano il fattore di qualità e la larghezza della banda? Che cosa conviene fare con la resistenza di misura nella radio?
>>> soluzione
La resistenza totale scende a 11 Ω, $Q = 316/11 \approx 29$ e la banda a circa $503/29 \approx 17$ kHz. Nella radio la resistenza di misura va tolta: con la sola bobina, $Q = 316/1 \approx 316$ e la banda scende a circa 1,6 kHz.
:::
