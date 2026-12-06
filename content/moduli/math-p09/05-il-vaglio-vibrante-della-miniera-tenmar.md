---
id: m05
titolo: Il vaglio vibrante della miniera Tenmar
sottotitolo: Laboratorio sulle frequenze di una macchina, registrate con un accelerometro a diverse velocità di campionamento; i picchi che compaiono nella trasformata, le frequenze travestite quando si campiona troppo di rado, la regola della metà della frequenza di campionamento, una luce stroboscopica che ferma una ruota e la risoluzione fissata dalla durata della registrazione
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:miniera
concetti: campionamento e aliasing; trasformata discreta di Fourier; trasformata veloce di Fourier; traslazioni, fasi e filtri
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Quattro campioni, quattro frequenze», «Raddoppiare il problema dividendolo in due», «Misure regolari e frequenze indistinguibili» e «Dal blocco di dati a un segnale continuo»; il vaglio, la ruota e le misure sono di fantasia
---
## Una macchina che vibra {#vaglio}

Nella miniera Tenmar tre persone estraggono silicati per il vetro e per i semiconduttori della colonia {{colonia}}, e un rover porta il carico alla base, a settecento metri. Prima del trasporto il minerale passa su un vaglio vibrante, una rete d'acciaio scossa da un motore con un contrappeso eccentrico, che separa i granuli fini da quelli grossi. Nevio Bortolotti, responsabile della miniera, ha montato sul telaio del vaglio un accelerometro per sorvegliarne le vibrazioni, e chiede alla classe di Gelsomina Rapisarda di aiutarlo a leggere i dati. Arduino Tamburrini porta un registratore che può campionare il segnale a diverse velocità.

## Il materiale e il metodo {#metodo}

Il motore del vaglio gira a 24 giri al secondo, e il contrappeso scuote il telaio alla stessa frequenza, 24 cicli al secondo. Un piccolo sbilanciamento della rete produce anche un'oscillazione a 48 cicli al secondo, e i cuscinetti dell'albero emettono una vibrazione debole a circa 130 cicli al secondo. La classe registra un secondo di segnale a tre velocità di campionamento: 1000, 200 e 50 campioni al secondo. Per ogni registrazione Arduino calcola la trasformata discreta di Fourier con l'algoritmo veloce, e la classe legge le frequenze dei picchi. Con un secondo di registrazione i coefficienti corrispondono a frequenze distanti un ciclo al secondo l'una dall'altra.

## Le misure {#misure}

La classe riporta i picchi osservati, fra zero e metà della frequenza di campionamento, nella tabella seguente.

| campioni al secondo | picchi osservati, in cicli al secondo |
|---|---|
| 1000 | 24, 48, 130 |
| 200 | 24, 48, 70 |
| 50 | 24, 2, 20 |

Con 1000 campioni al secondo compaiono le tre vibrazioni attese. Con 200 campioni al secondo il picco a 130 è sparito ed è comparso un picco a 70. Con 50 campioni al secondo si vedono 24, 2 e 20 cicli al secondo, e nessuno dei due picchi nuovi corrisponde a qualcosa di fisico nel vaglio. Olindo Ceccarelli chiede se il registratore sia guasto.

## Frequenze travestite {#aliasing}

Gelsomina spiega che il registratore funziona. Un'oscillazione di frequenza $f$ campionata negli istanti $j/f_s$ dà i valori $e^{2\pi ifj/f_s}$, e sostituendo $f$ con $f+mf_s$, con $m$ intero, si moltiplica ogni campione per $e^{2\pi imj}=1$: i campioni restano identici. Per un segnale reale, inoltre, le frequenze $f$ e $-f$ danno la stessa sequenza di valori. Quindi ogni frequenza viene vista come la frequenza fra $0$ e $f_s/2$ che le corrisponde a meno di multipli di $f_s$ e di un cambio di segno. Il fenomeno si chiama aliasing.

Con 200 campioni al secondo, la vibrazione a 130 equivale a $130-200=-70$, cioè a 70 cicli al secondo. Con 50 campioni al secondo, la vibrazione a 48 equivale a $48-50=-2$, cioè a 2 cicli al secondo, e quella a 130 equivale a $130-150=-20$, cioè a 20. Soltanto la vibrazione a 24, sotto la metà di 50, viene vista correttamente in tutte e tre le registrazioni. La classe ricava la regola: una frequenza viene rappresentata fedelmente soltanto se è minore della metà della frequenza di campionamento.

Nevio chiede come si possa evitare l'inganno quando non si sa in anticipo quali frequenze siano presenti. Arduino mostra il filtro che sta davanti al registratore: un circuito che attenua le vibrazioni sopra una certa frequenza prima del campionamento. Con il filtro inserito e regolato sotto i 100 cicli al secondo, la registrazione a 200 campioni mostra soltanto i picchi a 24 e a 48: la vibrazione dei cuscinetti è persa, ma almeno non compare travestita. Per sorvegliare i cuscinetti serve una frequenza di campionamento più alta, superiore a 260 campioni al secondo, con un filtro adatto.

## Una ruota che sembra ferma {#stroboscopio}

Arduino propone un secondo esperimento, che rende l'aliasing visibile a occhio nudo. Sull'albero del vaglio c'è una ruota con sei raggi; a 24 giri al secondo un raggio passa per la stessa posizione 144 volte al secondo. La classe spegne le luci del capannone e illumina la ruota con una lampada stroboscopica, che emette lampi brevissimi a una frequenza regolabile. Con 144 lampi al secondo la ruota sembra ferma, perché a ogni lampo un raggio occupa la posizione del precedente. Con 72 lampi al secondo sembra ancora ferma, perché fra un lampo e l'altro passano esattamente due raggi. Con 145 lampi al secondo la ruota sembra girare lentamente all'indietro: fra un lampo e l'altro i raggi avanzano un po' meno della distanza fra due raggi, e l'occhio interpreta lo spostamento come un arretramento.

Gelsomina collega l'esperimento alla formula. La frequenza apparente è $144-145=-1$ passaggio di raggio al secondo, cioè la ruota sembra girare all'indietro di un sesto di giro al secondo. È lo stesso effetto delle ruote dei carri che sembrano girare al contrario nei film, ripresi con un numero fisso di fotogrammi al secondo.

## La risoluzione delle frequenze {#risoluzione}

Nell'ultima prova Nevio chiede di distinguere la vibrazione del motore, a 24 cicli al secondo, da quella di un secondo motore installato accanto, che gira a 24,5 giri al secondo. Con un secondo di registrazione i coefficienti distano un ciclo al secondo, e i due motori finiscono nello stesso picco allargato. Con quattro secondi di registrazione i coefficienti distano un quarto di ciclo al secondo, e i due picchi si separano. Olindo osserva che la frequenza di campionamento fissa la frequenza più alta che si può vedere, mentre la durata della registrazione fissa la distanza minima fra due frequenze che si possono distinguere.

Gelsomina aggiunge un'avvertenza. Se il blocco registrato non contiene un numero intero di oscillazioni, la trasformata lo tratta come un periodo che si ripete con un salto fra la fine e l'inizio, e l'energia di una sola frequenza si sparpaglia su molti coefficienti vicini. Il motore a 24,5 giri, in un secondo di registrazione, compie 24 giri e mezzo, e il suo picco si spalma fra i coefficienti di 24 e di 25.

## Che cosa resta {#bilancio}

Il laboratorio mostra le due grandezze che governano una registrazione. La frequenza di campionamento decide quali frequenze si vedono correttamente: soltanto quelle sotto la sua metà, mentre le altre compaiono travestite, a meno che un filtro non le elimini prima. La durata decide quanto vicine possono essere due frequenze distinguibili. La lampada stroboscopica rende visibile lo stesso fenomeno che la trasformata rivela nei numeri.

## Domande di controllo {#controllo}

::: esercizio Il travestimento di 90 cicli [base]
Con 100 campioni al secondo, a quale frequenza fra 0 e 50 compare una vibrazione a 90 cicli al secondo?
>>> soluzione
$90-100=-10$, quindi a 10 cicli al secondo.
:::

::: esercizio La frequenza minima di campionamento [base]
Quale frequenza di campionamento serve, almeno, per vedere correttamente una vibrazione a 130 cicli al secondo?
>>> soluzione
Serve una frequenza di campionamento maggiore di $2\cdot130=260$ campioni al secondo.
:::

::: esercizio La ruota a 140 lampi [medio]
La ruota a sei raggi gira a 24 giri al secondo, illuminata da 140 lampi al secondo. Come sembra muoversi?
>>> soluzione
I raggi passano 144 volte al secondo, e la frequenza apparente è $144-140=4$ passaggi al secondo in avanti: la ruota sembra girare lentamente nel verso giusto, a $4/6$ di giro al secondo.
:::
