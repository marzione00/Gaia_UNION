---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalle equazioni lineari ai sistemi con parametro, dalle equazioni frazionarie a quelle irrazionali, con i viaggi dei rover verso le miniere, la fascia intorno al lago di lava, il rettangolo che contiene un arco di roccia e un sistema che amplifica gli errori
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: equazioni lineari; equazioni con parametro; equazioni frazionarie e dominio; formula risolutiva e discriminante; relazioni fra coefficienti e radici; equazioni di grado superiore e sostituzione; equazioni con valore assoluto; equazioni irrazionali e verifica; sistemi lineari e posizione delle rette; metodo di Cramer; sistemi non lineari; dal testo all'equazione
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Ripasso e collegamenti» e «Quesiti a scelta multipla»; problemi originali scritti per questo pianeta
c-xf: 26*(sqrt(1.5)-1)
---
## I dati {#dati}

Una parte dei problemi si basa sui dati raccolti intorno a {{colonia}}. La Miniera Tenli è a 1,6 km dalla colonia, la Miniera Lora a 1,0 km. Il Lago di lava Coros è largo 52 m, sul fondo di un cratere a pozzo profondo 13 m. L'Arco di Lerton è largo 45 m e alto 31 m. La gravità del pianeta è {{g|2}} m/s² e la pressione al suolo {{pBar|1}} bar. Per gli altri problemi bastano i numeri del testo.

## Come verificare un risultato {#verifica}

Ogni soluzione si controlla sostituendola nell'equazione o nel sistema di partenza, prima di qualunque trasformazione. Per un sistema la verifica riguarda tutte le equazioni. Per le equazioni frazionarie, irrazionali e con valore assoluto si controlla anche che il valore rispetti il dominio, la condizione di segno o l'intervallo in cui è stato trovato. Per un problema concreto, infine, si confronta il risultato con il significato delle grandezze: una distanza negativa o un numero di viaggi frazionario segnalano un errore o una domanda impossibile.

## Livello base {#base}

::: esercizio Una lineare [base]
Risolvi $3(x-2)+4=2x+5$.
>>> soluzione
Sviluppando, $3x-2=2x+5$, quindi $x=7$. Verifica: $3\cdot5+4=19$ e $14+5=19$.
:::

::: esercizio Identità o impossibile [base]
Stabilisci la natura di $4x-2(2x-1)=2$ e di $4x-2(2x-1)=5$.
>>> soluzione
Il primo membro, sviluppato, vale $4x-4x+2=2$ per ogni $x$. La prima uguaglianza è quindi un'identità, vera per ogni $x$; la seconda si riduce a $2=5$ ed è impossibile.
:::

::: esercizio Una frazionaria [base]
Risolvi $\dfrac{2x+1}{x-1}=3$.
>>> soluzione
Il dominio esclude $x=1$. Moltiplicando per $x-1$: $2x+1=3x-3$, quindi $x=4$, che appartiene al dominio. Verifica: $9/3=3$.
:::

::: esercizio La formula risolutiva [base]
Risolvi $2x^2-3x-2=0$ e controlla con somma e prodotto delle radici.
>>> soluzione
$\Delta=9+16=25$, quindi $x=(3\pm5)/4$, cioè 2 e $-\tfrac12$. Somma $\tfrac32=-b/a$ e prodotto $-1=c/a$: il controllo torna.
:::

::: esercizio I viaggi dei rover [base]
In una settimana un rover compie 12 viaggi di andata e ritorno, alcuni alla Miniera Tenli e altri alla Miniera Lora, percorrendo in tutto 30 km. Quanti viaggi ha fatto verso ciascuna miniera?
>>> soluzione
Un viaggio di andata e ritorno è lungo 3,2 km verso Tenli e 2,0 km verso Lora. Con $x$ e $y$ viaggi: $x+y=12$ e $3{,}2x+2y=30$. Sostituendo $y=12-x$: $1{,}2x+24=30$, quindi $x=5$ e $y=7$. Verifica: $16+14=30$.
:::

## Livello medio {#medio}

::: esercizio Un parametro al quadrato [medio]
Discuti l'equazione $(a^2-1)\,x=a+1$ al variare di $a$.
>>> soluzione
Il coefficiente $a^2-1$ si annulla per $a=1$ e $a=-1$. Per $a=1$ l'equazione è $0=2$, impossibile. Per $a=-1$ è $0=0$, indeterminata. Per gli altri valori $x=(a+1)/(a^2-1)=1/(a-1)$. I due casi speciali hanno esiti diversi, e per questo vanno trattati separatamente.
:::

::: esercizio Una biquadratica [medio]
Risolvi $x^4-13x^2+36=0$.
>>> soluzione
Con $t=x^2\ge0$: $t^2-13t+36=0$, con soluzioni 4 e 9, entrambe positive. Le quattro soluzioni sono $\pm2$ e $\pm3$.
:::

::: esercizio Un valore assoluto [medio]
Risolvi $|x-3|=2x$.
>>> soluzione
Il secondo membro deve essere positivo o nullo, quindi $x\ge0$. Per $x\ge3$: $x-3=2x$ dà $x=-3$, fuori dall'intervallo. Per $0\le x<3$: $3-x=2x$ dà $x=1$, accettabile. Resta soltanto $x=1$, confermato dalla verifica: $|{-2}|=2$.
:::

::: esercizio Una radice nota [medio]
Per quale valore di $k$ l'equazione $x^2-kx+12=0$ ha la radice 3? Qual è l'altra radice?
>>> soluzione
Il prodotto delle radici vale 12, quindi l'altra radice è 4. La somma vale $k$, quindi $k=7$. Verifica: $9-21+12=0$.
:::

::: esercizio Metà del lago [medio]
Intorno al Lago di lava Coros si vuole una fascia di larghezza costante con area pari a metà dell'area del lago. Quanto deve essere larga?
>>> soluzione
Con raggio 26 m e larghezza $x$: $\pi(26+x)^2-\pi\cdot26^2=\tfrac12\pi\cdot26^2$, cioè $(26+x)^2=1{,}5\cdot26^2$. La soluzione positiva è $x=26(\sqrt{1{,}5}-1)\approx{{xf|2}}$ m; quella negativa è esclusa dal significato del problema.
:::

## Livello avanzato {#avanzato}

::: esercizio Due radici [avanzato]
Risolvi $\sqrt{2x+7}-\sqrt{x+3}=1$.
>>> soluzione
Il dominio è $x\ge-3$. Isolando una radice: $\sqrt{2x+7}=1+\sqrt{x+3}$, con entrambi i membri positivi; elevando, $2x+7=x+4+2\sqrt{x+3}$, cioè $x+3=2\sqrt{x+3}$. Con $u=\sqrt{x+3}\ge0$: $u^2=2u$, quindi $u=0$ oppure $u=2$, cioè $x=-3$ oppure $x=1$. La verifica conferma entrambe: $1-0=1$ e $3-2=1$.
:::

::: esercizio Cramer con parametro [avanzato]
Discuti il sistema $kx+2y=1$, $2x+ky=1$ al variare di $k$.
>>> soluzione
$D=k^2-4$, $D_x=k-2$, $D_y=k-2$. Per $k\neq\pm2$ la soluzione è unica: $x=y=(k-2)/(k^2-4)=1/(k+2)$. Per $k=2$ i tre determinanti sono nulli e le due equazioni coincidono, $2x+2y=1$: infinite soluzioni. Per $k=-2$ si ha $D=0$ e $D_x=-4\neq0$: sistema impossibile.
:::

::: esercizio Il rettangolo dell'arco [avanzato]
Un rettangolo ha perimetro 152 m e area 1395 m². Trova i lati, e confrontali con le misure dell'Arco di Lerton.
>>> soluzione
Con lati $x$ e $y$: $x+y=76$ e $xy=1395$. I lati sono le radici di $t^2-76t+1395=0$, con $\Delta=5776-5580=196$: $t=(76\pm14)/2$, cioè 45 e 31. Sono la larghezza e l'altezza dell'arco: il rettangolo è quello che lo contiene.
:::

::: esercizio Il sorpasso che non avviene [avanzato]
Un rover parte dalla colonia verso la Miniera Tenli a 4 m/s; dieci minuti dopo ne parte un secondo, sulla stessa pista, a 6 m/s. Dopo quanto tempo il secondo raggiunge il primo? Il sorpasso avviene prima della miniera?
>>> soluzione
Con $t$ i secondi dalla partenza del primo: $4t=6(t-600)$, quindi $t=1800$ s, a una distanza di 7,2 km. La miniera è a 1,6 km: il primo rover vi arriva dopo 400 s e il secondo dopo $600+267\approx867$ s. Il sorpasso calcolato cade fuori dal dominio del problema, e sulla pista reale non avviene.
:::

::: esercizio Un sistema che amplifica [avanzato]
Risolvi $x+y=3$, $x+0{,}99\,y=2{,}98$; poi ripeti con 2,97 al posto di 2,98. Calcola il determinante e spiega che cosa è successo.
>>> soluzione
Sottraendo: $0{,}01\,y=0{,}02$, quindi $y=2$ e $x=1$. Con 2,97: $0{,}01\,y=0{,}03$, quindi $y=3$ e $x=0$. Il determinante vale $0{,}99-1=-0{,}01$, piccolo rispetto ai coefficienti: le rette sono quasi parallele, e un centesimo di differenza nei dati sposta la soluzione di un'unità.
:::
