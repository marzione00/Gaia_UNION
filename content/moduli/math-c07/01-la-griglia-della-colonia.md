---
id: m01
titolo: La griglia della colonia
sottotitolo: Capitolo di campo nella colonia simbiotica, dove un cartografo disegna i baccelli abitativi su una griglia di coordinate, per imparare la distanza fra due punti ricavata dal teorema di Pitagora, il punto medio, il concetto di luogo geometrico e l'asse di un segmento controllato nei due versi
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: coordinate cartesiane; distanza fra due punti; punto medio; luogo geometrico; asse di un segmento
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Pitagora e distanza cartesiana», «Coordinate, distanze e punti medi» ed «Equazioni di luoghi e appartenenza»; unità «Geometria analitica» del percorso guidato
c-p10: 10*gRel
---
## Una mappa da rifare {#mappa}

La colonia {{colonia}} è cresciuta senza un piano rigido. Intorno alla sala centrale si sono aggiunti, anno dopo anno, baccelli abitativi, torri vive, serre a membrana e bioreattori, collegati da passerelle che seguono il terreno. L'aria al suolo ha una pressione di {{pBar|2}} bar e una temperatura media di {{Tc|0}} gradi, e con una gravità di {{gRel|2}} volte quella terrestre dieci tonnellate di materiale pesano quanto {{p10|1}} tonnellate sulla Terra. Le vecchie mappe sono schizzi a mano, e il consiglio ha chiesto al cartografo Ercole Canossa di rifarle in modo che chiunque possa calcolare distanze e posizioni senza misurarle di nuovo.

Ercole accoglie in laboratorio la classe di Ludmilla Ghislieri. Fulvio Gherardesca, uno studente, chiede come si faccia a «calcolare» una distanza invece di misurarla. Ercole risponde che basta una griglia, un teorema antico e un po' di algebra.

## La griglia {#griglia}

Ercole fissa l'origine nel centro della sala centrale. Traccia due rette perpendicolari: l'asse $x$ verso est e l'asse $y$ verso nord, con la stessa unità di misura, un metro. Ogni punto della colonia è individuato da una coppia ordinata di numeri, le sue coordinate: la prima dice di quanti metri ci si sposta verso est, la seconda di quanti verso nord. Un numero negativo indica lo spostamento opposto, verso ovest o verso sud. Il baccello della scuola sta in $A(10,10)$, a dieci metri a est e dieci a nord del centro. Il bioreattore principale sta in $B(50,40)$.

L'ordine dei numeri conta. Il punto $(50,40)$ e il punto $(40,50)$ sono diversi, e scambiarli è uno degli errori più comuni nelle mappe. Le coordinate trasformano ogni punto della colonia in una coppia di numeri, e ogni domanda geometrica in un calcolo.

## Il teorema di Pitagora {#pitagora}

Per calcolare una distanza serve il teorema di Pitagora: in un triangolo rettangolo il quadrato dell'ipotenusa è uguale alla somma dei quadrati dei cateti. Ludmilla mostra alla classe la dimostrazione che preferisce. Si prendono quattro copie di un triangolo rettangolo con cateti $a$ e $b$ e ipotenusa $c$, e le si dispone dentro un quadrato di lato $a+b$, una per angolo, con le ipotenuse rivolte verso l'interno. Al centro resta un quadrato di lato $c$: ciascuno dei suoi angoli è retto, perché gli altri due angoli acuti di ogni triangolo sommano 90 gradi.

Confrontando le aree, il quadrato grande vale $(a+b)^2$, e contiene quattro triangoli di area $ab/2$ e il quadrato centrale di area $c^2$:
$$(a+b)^2=4\cdot\frac{ab}2+c^2,\qquad a^2+2ab+b^2=2ab+c^2,\qquad c^2=a^2+b^2.$$
La dimostrazione vale per ogni triangolo rettangolo, anche se il disegno ne mostra uno solo, perché non usa nessuna misura particolare.

Fulvio chiede se valga anche il viceversa: se in un triangolo il quadrato di un lato è uguale alla somma dei quadrati degli altri due, il triangolo è rettangolo? Ludmilla risponde di sì, e che Euclide lo dimostra nella proposizione 48 del primo libro degli Elementi, subito dopo il teorema. I costruttori della colonia lo usano per tracciare angoli retti sul terreno con una corda divisa in tratti di 3, 4 e 5 metri.

## La distanza fra due punti {#distanza}

Per andare dalla scuola $A(10,10)$ al bioreattore $B(50,40)$ ci si sposta di $50-10=40$ metri verso est e di $40-10=30$ metri verso nord. I due spostamenti sono i cateti di un triangolo rettangolo con l'ipotenusa sul segmento $AB$, perché gli assi sono perpendicolari. Per Pitagora,
$$AB=\sqrt{40^2+30^2}=\sqrt{2500}=50\ \text{metri}.$$
In generale, per $A(x_1,y_1)$ e $B(x_2,y_2)$ gli spostamenti lungo gli assi sono $x_2-x_1$ e $y_2-y_1$, che possono essere negativi; le lunghezze dei cateti sono i loro valori assoluti, ma elevando al quadrato il segno scompare, e la formula è
$$AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.$$
Scambiare i due punti cambia il segno degli spostamenti e lascia invariata la distanza. Fulvio verifica con la torre viva più alta, in $C(-20,25)$: dalla scuola, gli spostamenti sono $-30$ e $15$, e la distanza è $\sqrt{900+225}=\sqrt{1125}\approx33{,}5$ metri.

Su una sola retta la formula si riduce a $|x_2-x_1|$, il valore assoluto della differenza delle ascisse: la distanza è sempre positiva o nulla, mentre lo spostamento ha un segno e indica un verso.

## Distanze in linea d'aria e lungo le passerelle {#passerelle}

Fulvio fa notare che dalla scuola al bioreattore nessuno cammina in linea d'aria: le passerelle principali corrono da est a ovest e da nord a sud. Lungo le passerelle il percorso è di 40 metri verso est e 30 verso nord, 70 metri in tutto, mentre la distanza in linea d'aria è 50. Ercole spiega che entrambe le misure sono utili. La prima, la somma dei valori assoluti degli spostamenti, serve per calcolare i tempi di cammino; la seconda serve per i cavi, le antenne e tutto ciò che va dritto. La distanza in linea d'aria non supera mai quella lungo le passerelle, perché in un triangolo l'ipotenusa è più corta della somma dei cateti, e le due coincidono soltanto quando uno dei due spostamenti è nullo.

## Il punto medio {#medio}

La colonia vuole installare un ripetitore radio a metà strada fra la scuola e il bioreattore. Il punto medio di un segmento dimezza entrambi gli spostamenti, quindi le sue coordinate sono le medie delle coordinate degli estremi:
$$M=\left(\frac{x_1+x_2}2,\frac{y_1+y_2}2\right).$$
Per $A(10,10)$ e $B(50,40)$ si ottiene $M(30,25)$. Fulvio controlla con le distanze: da $M$ alla scuola, $\sqrt{20^2+15^2}=25$ metri; da $M$ al bioreattore, ancora 25 metri. Il punto medio è equidistante dagli estremi e sta sul segmento.

## Oltre il punto medio {#divisione}

Alla fine il ripetitore va spostato dal punto medio, perché il terreno in quel punto è troppo morbido. Ercole propone di spostarlo a un quarto del percorso dalla scuola. Lo stesso ragionamento del punto medio funziona con qualunque frazione: un punto che si trova a una frazione $t$ del percorso da $A$ a $B$ si ottiene aggiungendo alle coordinate di $A$ la frazione $t$ di ciascuno spostamento,
$$P=\big(x_1+t\,(x_2-x_1),\;y_1+t\,(y_2-y_1)\big).$$
Con $t=\tfrac14$ si ottiene $P(10+10,\;10+7{,}5)=(20;17{,}5)$. Il punto medio è il caso $t=\tfrac12$, gli estremi i casi $t=0$ e $t=1$. Fulvio controlla che la distanza da $A$ sia un quarto di 50 metri: $\sqrt{10^2+7{,}5^2}=12{,}5$. La formula descrive tutti i punti del segmento quando $t$ varia fra 0 e 1, ed è il primo esempio di una curva descritta da un parametro.

## La scala della mappa {#scala}

Per la stampa, Ercole riduce la mappa in scala 1:500: un centimetro sul foglio corrisponde a 500 centimetri, cioè 5 metri, sul terreno. Fulvio si chiede se le formule valgano ancora sul foglio. Ridurre la mappa significa dividere tutte le coordinate per lo stesso numero: la scuola passa da $(10,10)$ metri a $(2,2)$ centimetri, il bioreattore da $(50,40)$ metri a $(10,8)$ centimetri. Le differenze delle coordinate si dividono per lo stesso fattore, e con esse la distanza, perché

$$\sqrt{(kx)^2+(ky)^2}=k\sqrt{x^2+y^2}\quad\text{per ogni }k>0.$$

Sul foglio la scuola e il bioreattore distano $\sqrt{64+36}=10$ centimetri, che corrispondono ai 50 metri calcolati sul terreno. Anche il punto medio si trasforma nello stesso modo: il punto medio sul foglio corrisponde al punto medio sul terreno. Una scala conserva le forme, gli angoli e i rapporti fra le distanze.

Le aree si comportano in modo diverso. Una serra rettangolare di 20 metri per 12, cioè 240 metri quadrati, sul foglio diventa un rettangolo di 4 centimetri per 2,4, cioè 9,6 centimetri quadrati. Entrambi i lati si dividono per 500, e l'area si divide per $500^2=250\,000$: infatti 240 metri quadrati sono 2 400 000 centimetri quadrati, e divisi per 250 000 danno 9,6. Ludmilla segnala l'errore tipico, dividere l'area per il fattore di scala invece che per il suo quadrato.

## I luoghi geometrici {#luoghi}

Ercole introduce un'idea più generale. Un luogo geometrico è l'insieme di tutti e soli i punti che hanno una certa proprietà. La circonferenza è il luogo dei punti a una distanza fissata da un centro; la sua equazione traduce la proprietà in un'uguaglianza fra coordinate. Per esempio, il luogo dei punti a 50 metri dalla sala centrale è descritto da $x^2+y^2=2500$: il bioreattore $(50,40)$ non vi appartiene, perché $2500+1600$ supera 2500; il punto $(30,40)$ sì, perché $900+1600=2500$. Verificare se un punto appartiene a un luogo significa sostituire entrambe le coordinate nell'equazione.

Un'equazione in $x$ e $y$ descrive una curva, che può anche essere diversa dal grafico di una funzione: la circonferenza ha due punti con la stessa ascissa, uno sopra e uno sotto il centro, e quindi non si può scrivere come $y$ uguale a un'unica espressione di $x$.

## L'asse di un segmento {#asse}

Il consiglio chiede un posto per un nuovo pozzo, equidistante da due baccelli abitativi, uno in $P_1(-20,0)$ e l'altro in $P_2(20,0)$. Ercole chiede alla classe di trovare tutti i punti possibili. Un punto generico $P(x,y)$ deve soddisfare $PP_1=PP_2$. Le distanze sono positive o nulle, quindi si possono confrontare i loro quadrati senza cambiare la condizione:
$$(x+20)^2+y^2=(x-20)^2+y^2,\qquad x^2+40x+400=x^2-40x+400,\qquad80x=0.$$
Resta $x=0$, mentre $y$ è libero. Il luogo è la retta verticale per l'origine: perpendicolare al segmento $P_1P_2$ e passante per il suo punto medio. È l'asse del segmento.

Ludmilla insiste su un controllo che spesso si dimentica. Il calcolo ha mostrato che ogni punto equidistante ha $x=0$; bisogna mostrare anche il viceversa, cioè che ogni punto con $x=0$ è equidistante. Preso $P(0,y)$, le due distanze valgono entrambe $\sqrt{400+y^2}$. L'equazione descrive quindi tutti e soli i punti richiesti. Senza il controllo nei due versi, un'equazione potrebbe contenere punti in più o perderne qualcuno.

Il pozzo può stare in qualunque punto dell'asse, e la scelta dipenderà da altro: il terreno, la falda, la distanza dalle passerelle. La matematica ha ridotto un'infinità di posti possibili a una retta.

## Che cosa resta {#bilancio}

Una griglia di coordinate trasforma i punti in coppie di numeri. Il teorema di Pitagora, dimostrato confrontando aree, dà la distanza fra due punti a partire dagli spostamenti lungo gli assi; il punto medio ha per coordinate le medie delle coordinate. Un luogo geometrico è l'insieme dei punti con una proprietà, e la sua equazione si ottiene traducendo la proprietà per un punto generico; il controllo nei due versi garantisce che l'equazione descriva tutti e soli quei punti. L'asse di un segmento, luogo dei punti equidistanti dagli estremi, è la prima retta trovata con questo metodo. La nuova mappa di Ercole, appesa nella sala centrale, porta una griglia di dieci metri e le coordinate di ogni baccello.

## Domande di controllo {#controllo}

::: esercizio Una distanza [base]
Calcola la distanza fra $A(1,2)$ e $B(4,6)$ e il punto medio del segmento.
>>> soluzione
Gli spostamenti sono $4-1=3$ e $6-2=4$, quindi $AB=\sqrt{9+16}=5$. Il punto medio è $M\left(\tfrac{1+4}2,\tfrac{2+6}2\right)=\left(\tfrac52,4\right)$.
:::

::: esercizio Appartenenza [base]
I punti $(3,4)$, $(-4,3)$ e $(2,2)$ appartengono al luogo $x^2+y^2=25$? Che cosa descrive il luogo?
>>> soluzione
$9+16=25$ e $16+9=25$: i primi due appartengono. $4+4=8$, diverso da 25: il terzo no. Il luogo è la circonferenza di centro l'origine e raggio 5, l'insieme dei punti a distanza 5 dall'origine.
:::

::: esercizio Un asse [base]
Trova il luogo dei punti equidistanti da $A(0,0)$ e $B(4,0)$ e controlla che $P(2,3)$ vi appartenga.
>>> soluzione
Da $x^2+y^2=(x-4)^2+y^2$ si ottiene $8x=16$, cioè $x=2$: la retta verticale per il punto medio $(2,0)$. Per $P(2,3)$ le due distanze valgono entrambe $\sqrt{4+9}=\sqrt{13}$.
:::
