---
id: m12
titolo: La velocità del pianeta
sottotitolo: Dati del registro conservato al campo della prima spedizione, che per più di tre anni misurò con uno spettrografo la velocità radiale di una stella lontana vicina al piano dell'orbita, e analisi che dalle oscillazioni di quella velocità ricava la velocità del pianeta lungo l'orbita, il raggio dell'orbita e la massa della stella attorno a cui il pianeta gira
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: spettrografi e velocità radiali; potere risolutivo di un reticolo; reticoli di diffrazione
fonti: Libro della galassia, capitolo «Diffrazione e potere risolutivo», paragrafo «Spettrografi e velocità radiali»; per la misura terrestre della velocità orbitale con le velocità radiali, la motivazione della medaglia d'oro della Royal Astronomical Society del 1905; i dati del registro e il nome di chi lo compilò sono di fantasia
c-kk: 2*pi*a*1.496e11/(year*86400)/1000
c-aa: 19.75e3*year*86400/(2*pi)/1.496e11
c-ms: (19.75e3*year*86400/(2*pi)/1.496e11)^3/(year/365.25)^2
c-yy: year/365.25
---
## Il registro della stella {#registro}

Al campo della prima spedizione, in un modulo che fungeva da osservatorio, la base di {{colonia}} ha ritrovato il registro di Corinna Rinaldini, l'astronoma della spedizione. Per più di tre anni terrestri, una notte ogni cinque mesi circa, Rinaldini aveva puntato il piccolo spettrografo della spedizione su una stella lontana, scelta perché si trova quasi esattamente nel piano dell'orbita del pianeta, e ne aveva misurato la velocità radiale confrontando le sue righe con quelle di una lampada di riferimento. Lo scopo era misurare il moto del pianeta stesso. La stella lontana ha una velocità propria costante; il pianeta, girando attorno alla sua stella, ora le corre incontro, ora se ne allontana, e la velocità misurata oscilla con il ritmo dell'anno del pianeta, che dura circa {{yy|2}} anni terrestri.

## I dati {#dati}

Il registro riporta le velocità già corrette per la rotazione del pianeta, che aggiunge ogni giorno alcune centinaia di metri al secondo. Rinaldini stimava l'incertezza di ogni misura in circa trenta metri al secondo. Le velocità positive indicano allontanamento.

| Giorni dall'inizio | Velocità radiale (km/s) |
|---|---|
| 0 | 27,97 |
| 150 | 27,33 |
| 300 | 23,41 |
| 450 | 16,79 |
| 600 | 8,62 |
| 750 | 0,47 |
| 900 | −6,26 |
| 1050 | −10,43 |
| 1200 | −11,18 |

## La forma della curva {#forma}

Ettore Valsecchi, a cui Iñaki Echeverría affida l'analisi, disegna i punti in funzione del tempo. La velocità scende dolcemente da quasi 28 chilometri al secondo a circa −11, con la forma di un tratto di onda: piatta all'inizio, ripida a metà, di nuovo piatta alla fine. È il segno di un moto circolare visto di taglio. Se il pianeta percorre la sua orbita con velocità $v$ e la stella lontana sta nel piano dell'orbita, la componente della velocità del pianeta verso la stella varia come $v\cos(2\pi t/P)$, dove $P$ è il periodo dell'orbita. Alla velocità propria della stella, costante, si somma quindi una sinusoide di ampiezza $v$.

Le misure coprono poco più di metà dell'anno del pianeta, abbastanza per vedere un massimo vicino all'inizio e un minimo vicino alla fine.

## L'ampiezza e la velocità propria {#ampiezza}

Il metodo più semplice prende il valore più alto e il più basso della tabella. La loro semisomma dà la velocità propria della stella lontana, $(27{,}97 - 11{,}18)/2 \approx 8{,}40$ chilometri al secondo, in allontanamento. La loro semidifferenza dà l'ampiezza, $(27{,}97 + 11{,}18)/2 \approx 19{,}58$ chilometri al secondo. Questo valore è un poco troppo piccolo, perché il massimo e il minimo veri cadono fra due misure. Iñaki mostra a Ettore come adattare ai nove punti una sinusoide con il periodo dell'anno, noto dalle posizioni delle stelle: il calcolo trova il massimo cinquanta giorni dopo l'inizio, un'ampiezza di $19{,}75 \pm 0{,}02$ chilometri al secondo e la stessa velocità propria di 8,40. I residui, le differenze fra i punti e la curva, stanno tutti entro trenta metri al secondo, in accordo con l'incertezza dichiarata.

## La scelta della stella {#scelta}

Iñaki fa notare a Ettore che il risultato dipende da una scelta fatta da Rinaldini prima di cominciare: quale stella guardare. Serviva una stella con una velocità propria costante, e quindi una stella singola, senza compagne che la facessero oscillare a loro volta, e senza pulsazioni che spostassero le sue righe. Rinaldini scelse una gigante arancione di cui i cataloghi riportavano una velocità stabile da decenni, ricca di righe sottili e abbastanza brillante per lo spettrografo della spedizione. Serviva poi una stella vicina al piano dell'orbita del pianeta. Se la stella si trova a un angolo $\beta$ sopra quel piano, il pianeta le corre incontro soltanto con la componente $v\cos\beta$ della sua velocità, e l'ampiezza misurata si riduce di conseguenza. La stella scelta da Rinaldini sta a circa un grado dal piano, e il fattore $\cos\beta$ vale 0,9998: un errore trascurabile.

## Il raggio dell'orbita {#raggio}

Con l'ampiezza in mano, il raggio dell'orbita segue da un conto di geometria. In un periodo il pianeta percorre una circonferenza di raggio $a$ alla velocità $v$, e

$$a = \frac{vP}{2\pi}.$$

Con $v = 19{,}75$ chilometri al secondo e un periodo di {{yy|2}} anni, cioè circa $1{,}92 \times 10^{8}$ secondi, il raggio vale circa $6{,}0 \times 10^{11}$ metri, {{aa|2}} unità astronomiche. È lo stesso valore che i coloni ricavano oggi dalla posizione delle stelle e dai segnali delle sonde, e che corrisponde a una velocità orbitale di {{kk|2}} chilometri al secondo: la misura di Rinaldini, con uno spettrografo da campo, era corretta al millesimo.

## La massa della stella {#massa}

Ettore fa un passo in più. Conoscendo il raggio dell'orbita e il periodo, la terza legge di Keplero dà la massa della stella:

$$M = \frac{4\pi^2 a^3}{GP^2}.$$

Espressa in masse solari, con $a$ in unità astronomiche e $P$ in anni, la formula diventa semplicemente $M = a^3/P^2$. Con i valori trovati la stella ha una massa di circa {{ms|2}} masse solari, un valore tipico per una stella bianco-azzurra di tipo A. Lo spettrografo, puntato su un'altra stella, ha pesato la stella del pianeta.

## Il precedente terrestre {#terra}

Sulla Terra lo stesso metodo fu usato all'inizio del Novecento. La velocità orbitale della Terra, circa trenta chilometri al secondo, fa oscillare con un periodo di un anno le velocità radiali delle stelle vicine all'eclittica. L'astronomo tedesco Friedrich Küstner misurò queste oscillazioni con gli spettrografi fotografici del suo tempo e ne ricavò la velocità orbitale della Terra, e con essa la scala del sistema solare; nel 1905 la Royal Astronomical Society gli conferì la medaglia d'oro, citando fra i suoi meriti proprio questa determinazione pionieristica dalle velocità lungo la linea di vista. Oggi gli spettrografi che cercano pianeti attorno ad altre stelle correggono le loro misure per il moto della Terra con una precisione di centimetri al secondo.

## Riassunto {#riassunto}

Il registro della prima spedizione segue per più di tre anni la velocità radiale di una stella lontana vicina al piano dell'orbita, corretta per la rotazione del pianeta. Le velocità descrivono un tratto di sinusoide: la semisomma degli estremi dà la velocità propria della stella, 8,40 km/s, e un adattamento con il periodo noto dà un'ampiezza di 19,75 km/s, la velocità orbitale del pianeta. Da $a = vP/(2\pi)$ segue un raggio di circa 4,0 unità astronomiche, e dalla terza legge di Keplero, $M = a^3/P^2$ in unità solari, una massa della stella di circa 1,8 masse solari. Sulla Terra Küstner misurò allo stesso modo la velocità orbitale terrestre, premiato nel 1905.

## Domande di controllo {#controllo}

::: esercizio La riga spostata [base]
Di quanto si sposta una riga a 500 nm per una velocità radiale di 19,75 km/s?
>>> soluzione
$\Delta\lambda = 500 \times 19\,750/(3{,}00 \times 10^{8}) \approx 0{,}033$ nm.
:::

::: esercizio Il potere risolutivo necessario [medio]
Lo spettrografo della spedizione aveva un potere risolutivo di 20 000. Quale velocità corrisponde a un elemento di risoluzione, e quante volte più fine era la precisione di trenta metri al secondo?
>>> soluzione
$c/R = 3{,}00 \times 10^{5}/20\,000 = 15$ km/s, e trenta metri al secondo sono 500 volte meno: la posizione delle righe si misura molto meglio della loro larghezza.
:::

::: esercizio Una stella fuori dal piano [avanzato]
Se la stella lontana fosse stata 30° sopra il piano dell'orbita, quale ampiezza avrebbe misurato Rinaldini, e quale raggio dell'orbita avrebbe ricavato ignorando l'inclinazione?
>>> soluzione
L'ampiezza sarebbe stata $19{,}75 \times \cos 30° \approx 17{,}1$ km/s, e il raggio ricavato circa il 13% più piccolo, circa 3,5 unità astronomiche.
:::
