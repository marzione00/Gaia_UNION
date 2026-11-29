---
id: m05
titolo: Il pendolo del campo
sottotitolo: Un laboratorio rapido con un filo, una sfera di piombo e un cronometro trovati fra l'attrezzatura, per misurare il campo gravitazionale del pianeta con il periodo di un pendolo e confrontarlo con quello che si ricava dalla massa e dal raggio
tipo: laboratorio
livello: base
minuti: 40
luogo: minore:attrezzatura
concetti: campo gravitazionale; gravità superficiale; massa e peso; massa inerziale e massa gravitazionale; legge di gravitazione universale
fonti: Libro della galassia, capitolo «Gravitazione», paragrafo «Campo gravitazionale, massa e peso»; misure di Mateus Ribeiro, dati di fantasia costruiti per l'esercizio
c-t1: 2*pi*sqrt(1/g)
c-gg: 6.6743e-11*M/(R*1000)^2
c-te: 2*pi*sqrt(1/9.81)
c-lc: 0.994*g/9.81
c-dl: (0.994-0.994*g/9.81)*100
c-lo: 60*(1-sqrt(g/9.81))
---
## La domanda {#domanda}

Fra l'attrezzatura di un vecchio laboratorio, smontato quando la scuola di {{colonia}} si trasferì in un edificio nuovo, Mateus Ribeiro trova una sfera di piombo con un gancio, un rotolo di filo d'acciaio sottile, un metro rigido e un cronometro. Con questo materiale si può fare la misura più semplice della gravità: il periodo di un pendolo. La domanda del laboratorio è una sola. Il campo gravitazionale misurato con il pendolo coincide con quello che si calcola dalla massa e dal raggio del pianeta?

## Il principio {#principio}

Un pendolo semplice, una massa piccola appesa a un filo di lunghezza $L$, oscilla con un periodo che per piccole ampiezze vale

$$ T = 2\pi \sqrt{\frac{L}{g}} . $$

La massa della sfera manca dalla formula, ed è un'altra conseguenza dell'uguaglianza fra massa inerziale e massa gravitazionale. Il peso, che riporta la sfera verso il basso, è proporzionale alla massa gravitazionale; l'inerzia, che si oppone ai cambiamenti di velocità, alla massa inerziale. Il loro rapporto è lo stesso per tutti i corpi, e il periodo dipende soltanto dalla lunghezza e dal campo. Misurati $L$ e $T$, il campo si ricava come $g = 4\pi^2 L/T^2$.

## Il montaggio {#montaggio}

Mateus appende il filo a un gancio fissato sotto una trave, regola la lunghezza finché la distanza fra il punto di sospensione e il centro della sfera misura 1,000 m, con un'incertezza di circa un millimetro, e lascia oscillare la sfera con un'ampiezza di pochi gradi. Per ridurre l'errore dei riflessi cronometra venti oscillazioni di seguito: un errore di un decimo di secondo nell'avviare e fermare il cronometro, ripartito su venti periodi, pesa venti volte meno. Ripete la misura cinque volte.

## I dati {#dati}

| prova | tempo per 20 oscillazioni (s) |
|---:|---:|
| 1 | 45,95 |
| 2 | 46,08 |
| 3 | 46,01 |
| 4 | 46,15 |
| 5 | 45,93 |

La media è 46,02 s, con una deviazione standard di circa 0,09 s. Il periodo vale 2,301 s. L'incertezza della media dei cinque tempi è la deviazione standard divisa per la radice di cinque, circa 0,04 s, che sul periodo diventa 0,002 s, meno di una parte su mille.

## Il calcolo {#calcolo}

Con $L = 1{,}000$ m e $T = 2{,}301$ s, il campo vale

$$ g = \frac{4\pi^2 \times 1{,}000}{2{,}301^2} \approx 7{,}46\ \text{m/s}^2 . $$

L'incertezza relativa su $g$ è la somma di quella su $L$, una parte su mille, e del doppio di quella su $T$, perché $T$ compare al quadrato: circa due parti e mezza su mille, cioè circa 0,02 m/s². Il risultato è $g = 7{,}46 \pm 0{,}02$ m/s².

## Il confronto {#confronto}

Dalla massa e dal raggio del pianeta, noti dalle misure orbitali della nave, la legge di gravitazione dà $GM/R^2$, circa {{gg|2}} m/s², a cui si sottrae la piccola correzione dovuta alla rotazione del pianeta, qualche centesimo di metro al secondo quadrato alle latitudini della colonia. Il valore che i geofisici della colonia usano, {{g|2}} m/s², coincide con quello di Mateus entro l'incertezza. Il pendolo ha pesato il campo del pianeta con un filo e un cronometro.

Sulla Terra lo stesso pendolo oscillerebbe con un periodo di circa {{te|2}} s, più breve, perché il campo è più intenso. Un orologio a pendolo costruito sulla Terra e portato sul pianeta resterebbe indietro di circa {{lo|0}} minuti ogni ora: per farlo andare a tempo, bisognerebbe accorciarne il pendolo nella stessa proporzione del campo.

## Le fonti d'errore {#errori}

Mateus elenca nel quaderno le cause che potrebbero falsare il risultato, e per ciascuna una verifica. L'ampiezza: per oscillazioni ampie il periodo cresce un poco; a cinque gradi l'effetto è di cinque parti su diecimila, sotto l'incertezza. La lunghezza: va misurata fino al centro della sfera, e il filo si allunga un poco sotto il peso; Mateus la rimisura con la sfera appesa. La massa del filo e la dimensione della sfera, che rendono il pendolo un poco diverso da un pendolo semplice: con un filo sottile e una sfera di due centimetri, l'effetto è trascurabile. L'aria, che frena il pendolo e ne aumenta di pochissimo il periodo: sul pianeta è sottile, e l'effetto è ancora più piccolo che sulla Terra.

## Il pendolo nella storia {#storia}

Mateus annota, prima delle domande, un paragrafo che Lucía Ferreyra gli ha suggerito. Il pendolo è stato per due secoli lo strumento principale per misurare la gravità. Nel 1672 l'astronomo francese Jean Richer, portato un orologio a pendolo da Parigi alla Guyana, si accorse che l'orologio rallentava di circa due minuti e mezzo al giorno, e che per farlo andare a tempo doveva accorciarne il pendolo: vicino all'equatore il campo è più debole. Newton e Huygens ne dedussero che la Terra ruota e che è schiacciata ai poli. Da allora i geodeti trasportarono pendoli tarati in ogni angolo della Terra, e dalle loro misure nacque la prima carta della gravità del pianeta. Il pendolo di Mateus appartiene a quella tradizione: ogni misura del periodo, con la lunghezza nota, è una misura del campo nel luogo in cui il pendolo oscilla.

## Ripetere altrove {#altrove}

Lucía propone a Mateus di portare il pendolo in tre luoghi: il molo, la cima dell'isola e il fondo della miniera. Le differenze di campo fra questi luoghi, qualche centinaio di milligal al massimo, sono parti su diecimila del campo, e il pendolo di Mateus, con la sua incertezza di qualche parte su mille, le confonderebbe con il rumore della misura. Per vederle bisognerebbe contare molte più oscillazioni, centinaia invece di venti, oppure confrontare due pendoli identici con un orologio comune, come fece Airy nella miniera inglese. Mateus decide di provarci con duecento oscillazioni e un cronometro elettronico comandato da una fotocellula, e annota la previsione nel quaderno prima di salire sulla cima: il periodo dovrebbe allungarsi di circa sei decimi di millisecondo.

## Domande di controllo {#controllo}

::: esercizio Un pendolo di mezzo metro [base]
Quale periodo ci si aspetta, sul pianeta, per un pendolo lungo 0,500 m?
>>> soluzione
Il periodo è proporzionale alla radice della lunghezza: $2{,}301/\sqrt2 \approx 1{,}627$ s.
:::

::: esercizio L'orologio terrestre [medio]
Di quanto bisognerebbe accorciare il pendolo di un orologio, lungo 0,994 m e tarato sulla Terra, perché batta i secondi anche sul pianeta?
>>> soluzione
A parità di periodo, la lunghezza è proporzionale a $g$: $0{,}994 \times {{g|2}}/9{,}81$, circa {{lc|3}} m, cioè circa {{dl|0}} cm più corto.
:::

::: esercizio La cima dell'isola [medio]
Mateus porta il pendolo da un metro sulla cima dell'isola, dove il campo è più basso di circa 370 milligal. Di quanto cambierebbe il periodo? Riuscirebbe a misurare la differenza con il suo metodo?
>>> soluzione
La variazione relativa di $g$ è circa $3{,}7 \times 10^{-3}/7{,}46 \approx 5 \times 10^{-4}$, e il periodo cresce della metà, circa $2{,}5 \times 10^{-4}$, cioè circa 0,6 millisecondi. Con un'incertezza di 2 millisecondi sul periodo, la differenza sfuggirebbe: servirebbero molte più oscillazioni o un orologio più preciso.
:::
