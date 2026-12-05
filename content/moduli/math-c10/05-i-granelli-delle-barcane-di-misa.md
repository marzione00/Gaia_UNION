---
id: m05
titolo: I granelli delle barcane di Misa
sottotitolo: Laboratorio sulle dune a mezzaluna, dove trenta granelli di sabbia misurati al microscopio diventano una tabella di frequenze, un istogramma con classi di ampiezza diversa, una media, una mediana e una deviazione standard, e il registro del vento mostra una variabile per cui la media non ha senso
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:barcane
concetti: distribuzioni di frequenza e istogrammi; media, mediana e moda; varianza e deviazione standard; conclusioni proporzionate ai dati
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Raccolta e rappresentazione dei dati», con il sottoparagrafo «Dati e distribuzioni di frequenza», «Centro e dispersione» e «Scegliere una conclusione proporzionata ai dati»; le misure sono di fantasia
---
## Le dune a mezzaluna {#dune}

Le Barcane di Misa sono quattro dune a mezzaluna, alte da 3,1 a 6,9 metri, con le corna rivolte verso nord-ovest: il vento dominante soffia da sud-est. Le barcane si formano dove il vento soffia quasi sempre dalla stessa direzione e la sabbia è poca; il fianco esposto al vento è dolce, quello opposto ripido, vicino all'angolo di riposo della sabbia. Annunziata Varchi porta qui la classe per un laboratorio di statistica, con un microscopio portatile, un righello e il registro del vento della stazione più vicina a {{colonia}}.

## Le misure {#misure}

Ippolito Gualandi preleva un pizzico di sabbia dalla cresta della duna più bassa e ne mette trenta granelli sotto il microscopio, che ha una scala graduata al centesimo di millimetro. Ordinati dal più piccolo al più grande, i diametri sono, in millimetri:

0,12; 0,14; 0,15; 0,16; 0,17; 0,17; 0,18; 0,18; 0,19; 0,19; 0,20; 0,20; 0,20; 0,21; 0,21; 0,22; 0,22; 0,23; 0,23; 0,24; 0,25; 0,26; 0,27; 0,28; 0,30; 0,32; 0,35; 0,38; 0,42; 0,48.

Annunziata chiede di dichiarare prima di ogni calcolo che cosa è stato misurato: il diametro di trenta granelli presi dalla cresta di una duna, in un giorno, con uno strumento che legge il centesimo di millimetro. Una conclusione sui granelli di tutte le dune richiederebbe altri campioni, presi in punti diversi.

## Tabella e istogramma {#tabella}

Trenta valori sono troppi da leggere uno per uno, e la classe li raggruppa in classi:

| classe (mm) | 0,10-0,15 | 0,15-0,20 | 0,20-0,25 | 0,25-0,30 | 0,30-0,50 |
|---|---|---|---|---|---|
| granelli | 2 | 8 | 10 | 4 | 6 |

Ogni classe comprende il suo estremo sinistro ed esclude il destro, tranne l'ultima, che li comprende entrambi. Le frequenze assolute sommano a 30, quelle relative a 1; la classe più numerosa, quella fra 0,20 e 0,25 millimetri, è la classe modale.

Per l'istogramma Ippolito disegna cinque barre alte quanto le frequenze, e Annunziata lo ferma. L'ultima classe è larga 0,20 millimetri, quattro volte le altre, e una barra alta 6 farebbe sembrare quella classe più ricca di quanto sia. In un istogramma con classi di ampiezza diversa è l'area della barra a rappresentare la frequenza, e l'altezza è la densità, cioè la frequenza divisa per l'ampiezza. Misurando le ampiezze in unità di 0,05 millimetri, le altezze diventano 2, 8, 10, 4 e $6/4=1{,}5$: la coda dei granelli grossi è lunga e bassa.

## Il centro {#centro}

La somma dei trenta diametri è 7,12 millimetri, e la media è $7{,}12/30\approx0{,}237$ millimetri. La mediana è il valore centrale dei dati ordinati: con trenta valori, la media del quindicesimo e del sedicesimo, $(0{,}21+0{,}22)/2=0{,}215$ millimetri. La moda, il valore più frequente, è 0,20 millimetri, che compare tre volte.

La media supera la mediana, e Annunziata chiede perché. I pochi granelli grossi, fino a 0,48 millimetri, spingono la media verso l'alto, mentre la mediana dipende soltanto dalla posizione centrale e ignora quanto siano grandi i valori estremi. Ippolito prova a sostituire l'ultimo granello con uno di 0,98 millimetri: la media sale a circa 0,254, la mediana resta 0,215. Una distribuzione con una coda lunga verso destra si dice asimmetrica, e in essa la media e la mediana raccontano cose diverse.

Con i dati raggruppati, i singoli valori non sono più disponibili. Usando i punti medi delle classi e le frequenze, la media stimata è $(0{,}125\cdot2+0{,}175\cdot8+0{,}225\cdot10+0{,}275\cdot4+0{,}40\cdot6)/30\approx0{,}247$ millimetri, un centesimo in più della media vera. La differenza viene dall'ultima classe, larga, in cui i granelli si addensano verso il basso e il punto medio li sovrastima. La media calcolata dalle classi è una stima, da dichiarare come tale.

## La dispersione {#dispersione}

Il centro non dice quanto i valori siano sparsi. Il campo di variazione, massimo meno minimo, è $0{,}48-0{,}12=0{,}36$ millimetri, ma dipende soltanto dai due valori estremi. La varianza usa tutti i dati: è la media dei quadrati degli scarti dalla media,
$$\sigma^2=\frac1n\sum_{i=1}^{n}(x_i-\bar x)^2,$$
e per i trenta granelli vale circa 0,0068 millimetri quadrati. La deviazione standard, la sua radice, torna all'unità dei dati: circa 0,082 millimetri. Ippolito nota che gli scarti dalla media, prima di essere elevati al quadrato, sommano a zero, come per ogni insieme di dati: per questo la dispersione si misura con i quadrati, che sono tutti positivi.

## Il vento {#vento}

L'ultima parte del laboratorio usa il registro del vento: 60 letture, una ogni sei ore per quindici giorni. Il vento è venuto da sud-est 34 volte, da est 10, da sud 8, da altre direzioni 8. La variabile è qualitativa: le direzioni hanno nomi e nessun ordine numerico utile. Ha senso la moda, il sud-est, con una frequenza relativa di $34/60\approx57\%$, e hanno senso le frequenze relative di ciascuna direzione; non ha senso una «direzione media» calcolata con i nomi, né una mediana.

La moda spiega la forma delle dune: un vento che soffia per più di metà del tempo dalla stessa direzione spinge la sabbia sempre verso nord-ovest, e le barcane rivolgono le corna in quella direzione.

## Che cosa resta {#bilancio}

Un laboratorio di statistica comincia dichiarando che cosa si è misurato, su quali oggetti e con quale strumento. Una tabella di frequenze riassume i dati, e in un istogramma con classi di ampiezza diversa l'altezza è la densità, perché l'area rappresenta la frequenza. La media usa tutti i valori ed è sensibile a quelli estremi, la mediana dipende dalla posizione centrale, la moda dal valore più frequente; in una distribuzione asimmetrica le tre misure differiscono. La media calcolata dalle classi è una stima. La varianza e la deviazione standard misurano la dispersione con i quadrati degli scarti. Per una variabile qualitativa hanno senso soltanto la moda e le frequenze. La classe scrive sul quaderno: i granelli della cresta hanno una mediana di 0,215 millimetri e una coda di granelli grossi.

## Domande di controllo {#controllo}

::: esercizio Una mediana con un numero dispari di dati [medio]
Se si toglie il granello più grosso, quali sono la nuova mediana e la nuova media dei 29 granelli?
>>> soluzione
La mediana è il quindicesimo valore, 0,21 millimetri. La media è $(7{,}12-0{,}48)/29\approx0{,}229$ millimetri.
:::

::: esercizio Altezze di un istogramma [medio]
Tre classi di tempi, $[0;5)$, $[5;10)$ e $[10;30]$ minuti, hanno frequenze 10, 15 e 20. Calcola le altezze delle barre in osservazioni al minuto.
>>> soluzione
Le ampiezze sono 5, 5 e 20: altezze $10/5=2$, $15/5=3$ e $20/20=1$. L'ultima classe, la più numerosa, ha la barra più bassa.
:::

::: esercizio Una varianza a mano [medio]
Calcola media, varianza e deviazione standard di 2, 4, 4, 6.
>>> soluzione
Media 4; scarti $-2$, 0, 0, 2; quadrati 4, 0, 0, 4; varianza $8/4=2$; deviazione standard $\sqrt2\approx1{,}41$.
:::
