---
id: m12
titolo: La luce delle serre di Solsol
sottotitolo: Otto misure delle ore di luce nel corso dell'anno, raccolte nelle serre della colonia, ricostruiscono una sinusoide; livello medio, ampiezza e fase si leggono dai dati, gli scarti controllano il modello, e una disequazione dice per quanti giorni le serre fanno a meno delle lampade
tipo: dati
livello: applica
minuti: 35
luogo: sito:serre
concetti: sinusoidi, ampiezza, periodo e fase; disequazioni goniometriche; funzioni goniometriche inverse; selezione delle soluzioni in un intervallo
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Dal cerchio al tempo: costruire una sinusoide» e «Disequazioni goniometriche»; i dati del sensore sono di fantasia, arrotondati al decimo di ora
c-dd: year/8
c-om: 2*3.14159265/year
c-d1: 0.4115*year/(2*3.14159265)
c-d2: (3.14159265-0.4115)*year/(2*3.14159265)
c-nd: (3.14159265+0.823)*year/(2*3.14159265)
---
## Le serre e le stagioni {#serre}

Nelle Domus vitreae Solsol cinque coltivatori producono una parte del cibo di {{colonia}}. La stella, una nana gialla, dà alle serre {{flux|2}} volte la luce che la Terra riceve dal Sole, e un anno del pianeta dura {{year|0}} giorni terrestri: le serre seguono stagioni proprie. Le colture più esigenti richiedono almeno 18 ore di luce in ogni giorno del pianeta, che dura circa {{dayH|1}} ore, e quando la luce naturale non basta i coltivatori accendono le lampade. Ottavia Lanzoni porta la classe nelle serre per rispondere a una domanda dei coltivatori: per quanti giorni dell'anno le lampade servono?

## I dati {#dati}

Il sensore delle serre registra la durata della luce in ogni giorno del pianeta. Nicolò Fabbriani estrae dal registro dell'ultimo anno otto valori, a intervalli di circa {{dd|0}} giorni terrestri, a partire dall'equinozio di primavera:

| giorno $d$ | 0 | 75 | 151 | 226 | 302 | 377 | 452 | 528 |
|---|---|---|---|---|---|---|---|---|
| ore di luce | 16,9 | 18,8 | 19,6 | 18,7 | 17,0 | 15,1 | 14,3 | 15,1 |

I valori salgono, raggiungono un massimo, scendono a un minimo e risalgono: un andamento periodico, con periodo uguale all'anno. Ottavia propone di descriverlo con una sinusoide,
$$L(d)=D+A\sin\big(\omega\,(d-d_0)\big),\qquad\omega=\frac{2\pi}{{{year|0}}}\approx{{om|4}}\ \text{radianti al giorno}.$$

## Livello medio, ampiezza, fase {#parametri}

Il livello medio $D$ è la media dei valori di un anno intero: la somma degli otto dati è 135,5, e la media circa 16,94 ore. Nicolò nota che è circa metà del giorno del pianeta: in media, nel corso dell'anno, la stella resta sopra l'orizzonte per metà del tempo.

L'ampiezza $A$ è metà dell'escursione fra il massimo e il minimo: $(19{,}6-14{,}3)/2=2{,}65$ ore.

La fase si ricava dall'istante in cui la curva passa per il livello medio salendo. All'equinozio, $d=0$, la luce vale 16,9 ore, praticamente il livello medio, e nei giorni successivi cresce: si può prendere $d_0=0$. Il modello è
$$L(d)=16{,}94+2{,}65\sin(\omega d).$$
Il massimo cade a un quarto di periodo, intorno al giorno 151, e il minimo a tre quarti, intorno al giorno 452, come nei dati.

## Gli scarti {#scarti}

La classe controlla il modello sugli altri punti. Per $d=75$ l'angolo $\omega d$ è circa $44{,}8°$, il seno circa 0,705, e il modello prevede $16{,}94+1{,}87=18{,}81$ ore, contro 18,8 misurate. Per $d=226$, circa $135°$, il modello prevede ancora 18,81, contro 18,7; per $d=377$ e $d=528$ prevede circa 15,07, contro 15,1 in entrambi i casi. Gli scarti, fra $-0{,}11$ e $+0{,}03$ ore, sono dell'ordine dell'arrotondamento dei dati, e la sinusoide descrive bene la luce dell'anno.

Ottavia spiega perché la sinusoide funziona. La durata della luce dipende dalla latitudine delle serre e dalla declinazione della stella, l'angolo che indica sopra quale parallelo la stella culmina. Con l'asse del pianeta inclinato di circa 19 gradi e un'orbita quasi circolare, la declinazione segue quasi una sinusoide nel corso dell'anno, e a latitudini moderate la durata della luce varia quasi in proporzione alla declinazione. La relazione esatta è più complicata, e vicino ai poli la sinusoide smetterebbe di funzionare: in certi periodi la stella non tramonterebbe mai, e la durata della luce resterebbe ferma all'intero giorno.

## I giorni senza lampade {#disequazione}

Le lampade sono superflue quando la luce naturale dura almeno 18 ore:
$$16{,}94+2{,}65\sin(\omega d)\ge18\quad\Longleftrightarrow\quad\sin(\omega d)\ge0{,}40.$$
Sulla circonferenza goniometrica sono i punti con ordinata almeno 0,40, l'arco in alto fra $\arcsin0{,}40\approx0{,}4115$ radianti e il suo supplementare, $\pi-0{,}4115\approx2{,}730$. Tornando ai giorni, si divide per $\omega$:
$$\frac{0{,}4115}\omega\le d\le\frac{2{,}730}\omega,$$
cioè circa dal giorno {{d1|0}} al giorno {{d2|0}}. Nel resto dell'anno, circa {{nd|0}} giorni su {{year|0}}, servono le lampade.

Nicolò ripete il ragionamento per una seconda coltura, che chiede almeno 15 ore: la disequazione diventa $\sin(\omega d)\ge-0{,}73$, e i giorni esclusi formano soltanto l'arco in basso, intorno al minimo. La classe scopre che la stessa sinusoide risponde a tutte le soglie: cambia soltanto la retta orizzontale con cui si taglia la circonferenza.

## Quanto cambia la luce ogni giorno {#variazione}

Un coltivatore chiede in quale stagione la luce cambi più in fretta da un giorno all'altro. Nicolò guarda il grafico: intorno al massimo e al minimo la curva è quasi piatta, intorno agli equinozi è più ripida. Dal giorno 0 al giorno 1 il modello dà una variazione di $2{,}65\sin(\omega)\approx2{,}65\cdot0{,}0104\approx0{,}028$ ore, quasi un minuto e quaranta secondi; dal giorno 151 al giorno 152, vicino al massimo, la variazione è di pochi decimillesimi di ora, circa un secondo. La pendenza di una sinusoide è massima dove la curva attraversa il livello medio e nulla agli estremi, come la velocità dell'ombra di una coppetta che gira. Per i coltivatori significa che il calendario delle lampade va seguito con più attenzione nelle settimane intorno agli equinozi.

## Un modello che prevede {#previsione}

I coltivatori chiedono il calendario dell'anno successivo. Il modello è periodico, e basta aggiungere {{year|0}} giorni a ogni data: le lampade si potranno spegnere intorno al giorno {{d1|0}} dopo il prossimo equinozio, e andranno riaccese intorno al giorno {{d2|0}}. Ottavia avverte che la previsione vale finché le serre restano come sono: un nuovo edificio che facesse ombra, o un telo più opaco, abbasserebbe la luce disponibile e sposterebbe le date. Il modello descrive la luce che arriva alla serra, e va ricontrollato ogni volta che cambia la serra.

## Il calendario delle colture {#calendario}

L'anno lungo del pianeta cambia anche il lavoro dei coltivatori. Una coltura di pomodori richiede circa 120 giorni dalla semina al raccolto, e la finestra senza lampade, dal giorno {{d1|0}} al giorno {{d2|0}}, dura circa 222 giorni: basta per un ciclo completo con largo margine, e per un secondo ciclo soltanto con le lampade nelle ultime settimane. I coltivatori decidono di seminare il primo ciclo all'apertura della finestra e il secondo subito dopo il raccolto, accettando di accendere le lampade per le ultime due o tre settimane. Il modello della luce diventa così uno strumento di programmazione, oltre che di descrizione.

## Che cosa dicono i dati {#bilancio}

Dati periodici si descrivono con una sinusoide: il livello medio è la media su un periodo, l'ampiezza metà dell'escursione, la fase l'istante in cui la curva passa per il livello medio salendo. Gli scarti fra i dati e il modello lo controllano, e la teoria spiega perché funziona e dove smetterebbe di farlo. La luce cambia più in fretta intorno agli equinozi, dove la sinusoide attraversa il livello medio. Una disequazione sulla sinusoide si risolve sulla circonferenza e si riporta al tempo dividendo per la pulsazione. Le serre di Solsol hanno ora un calendario delle lampade, ricavato da otto misure e da una funzione.

## Domande di controllo {#controllo}

::: esercizio Il valore al giorno 100 [medio]
Con il modello, quante ore di luce ha il giorno 100 dopo l'equinozio?
>>> soluzione
$\omega\cdot100\approx1{,}042$ radianti, circa $59{,}7°$, con seno circa 0,863: $L\approx16{,}94+2{,}29\approx19{,}2$ ore.
:::

::: esercizio Il minimo [medio]
In quale giorno cade il minimo della luce, e quanto vale?
>>> soluzione
Il seno vale $-1$ quando $\omega d=3\pi/2$, cioè a tre quarti dell'anno, intorno al giorno 452. Il minimo vale $16{,}94-2{,}65\approx14{,}3$ ore.
:::

::: esercizio Una soglia più bassa [medio]
Per quanti giorni dell'anno la luce supera le 16,94 ore?
>>> soluzione
$\sin(\omega d)>0$ per $0<\omega d<\pi$, cioè per metà dell'anno: circa 302 giorni, fra l'equinozio di primavera e quello d'autunno.
:::

::: esercizio La variazione agli equinozi [medio]
Di quante ore cambia la luce fra il giorno 0 e il giorno 10, secondo il modello?
>>> soluzione
$2{,}65\sin(10\,\omega)\approx2{,}65\sin(0{,}104)\approx2{,}65\cdot0{,}104\approx0{,}28$ ore, circa 17 minuti.
:::
