---
id: m02
titolo: Il gel delle serre di Pamar
sottotitolo: Capitolo applicativo sulla diffusione, a partire dai nutrienti che si spargono in un substrato di gel e dal calore che attraversa i letti di coltura; il cammino casuale e il passaggio al continuo, la legge di Fick con il bilancio di conservazione, i modi che si spengono ciascuno con il proprio tempo, il nucleo gaussiano e la condizione di stabilità di uno schema numerico
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: cammino casuale e diffusione; legge di Fick e bilancio di conservazione; decadimento dei modi nell'equazione del calore; nucleo gaussiano e convoluzione continua; schema esplicito e condizione di stabilità
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Un cammino casuale e il passaggio al continuo», «Il flusso di materia e il flusso di calore», «Ogni frequenza possiede un proprio tempo di decadimento» e «Conservare la quantità mentre diminuiscono i contrasti», e problemi AV-P09.02 e AV-P09.04; il gel, i letti di coltura e le misure sono di fantasia
---
## Nutrienti in un letto di gel {#gel}

Nelle serre di Pamar otto coltivatori producono cibo per la colonia {{colonia}}. La stella dà a questa distanza più del doppio dell'energia che la Terra riceve dal Sole, e sotto i vetri filtranti le piante crescono in fretta, se ricevono acqua e nutrienti. Filomena Zappalà, una delle coltivatrici, mostra alla classe di Gelsomina Rapisarda i letti di coltura: strati di gel trasparente, nei quali i nutrienti vengono iniettati in punti precisi e poi si spargono da soli verso le radici. Olindo Ceccarelli chiede quanto tempo impieghi un nutriente iniettato a raggiungere una radice a qualche centimetro di distanza, e se il tempo cresca in proporzione alla distanza come per un oggetto che si muove a velocità costante. Gelsomina propone di costruire il modello partendo dal moto delle singole molecole.

## Un cammino casuale {#cammino}

Una molecola di nutriente nel gel viene urtata di continuo dalle molecole d'acqua. Gelsomina la descrive con un modello semplice: a intervalli di durata $\tau$ la molecola fa un passo di lunghezza $a$ verso destra o verso sinistra, con uguale probabilità e indipendentemente dai passi precedenti. Se $p_j^n$ è la probabilità di trovarla nel sito $ja$ dopo $n$ passi, la molecola che arriva nel sito $j$ proviene da uno dei due vicini, quindi
$$p_j^{n+1}=\tfrac12p_{j-1}^n+\tfrac12p_{j+1}^n.$$
Dopo $n$ passi indipendenti lo spostamento medio è zero, e la varianza è $na^2$, perché le varianze di passi indipendenti si sommano. Ponendo $D=a^2/(2\tau)$ e $t=n\tau$, la varianza vale $2Dt$: lo spostamento tipico cresce come la radice del tempo.

Gelsomina fa poi il passaggio al continuo. Si sostituisce la probabilità con una densità $u(x,t)$, si sottrae il valore precedente, si divide per $\tau$, e si sommano gli sviluppi di Taylor di $u(x+a,t)$ e $u(x-a,t)$, nei quali i termini dispari si cancellano. Facendo tendere $a$ e $\tau$ a zero con $D$ fissato, si ottiene l'equazione della diffusione
$$u_t=D\,u_{xx}.$$
Gelsomina precisa che si tratta di un limite formale, coerente con la scala già trovata: la dimostrazione rigorosa della convergenza dei cammini casuali richiede strumenti più avanzati.

## La legge di Fick {#fick}

Filomena preferisce ragionare con le concentrazioni. Sia $c(x,t)$ la concentrazione del nutriente, in moli per metro cubo, e $J$ il flusso, la quantità che attraversa una superficie unitaria in un secondo verso le $x$ crescenti. Per una fettina di gel fra $x$ e $x+\Delta x$, la variazione della quantità contenuta è il flusso entrante meno quello uscente; passando al limite si ottiene l'equazione di continuità $c_t=-J_x$. Questo bilancio esprime soltanto la conservazione della materia. Per chiudere il modello serve una legge del materiale, la prima legge di Fick:
$$J=-D\,c_x.$$
Il segno meno dice che il flusso va verso le concentrazioni minori. La legge è un fatto sperimentale, valido entro certe condizioni, e si aggiunge alla conservazione come informazione indipendente sul materiale. Combinando le due relazioni, con $D$ costante, si ritrova $c_t=D\,c_{xx}$; se $D$ dipende dalla posizione, il termine corretto è $(D\,c_x)_x$.

Filomena misura in uno strato sottile di gel una concentrazione che scende linearmente da 3 a 1 mole per metro cubo in 2 millimetri. Con un coefficiente di diffusione di $10^{-9}$ metri quadrati al secondo, tipico di piccole molecole in acqua, il gradiente vale $-1000$ moli per metro alla quarta, e il flusso $10^{-6}$ moli per metro quadrato al secondo. Se le estremità mantengono quel profilo, il flusso è lo stesso in ogni punto: ogni fettina riceve quanto perde, e la concentrazione resta ferma mentre la materia continua a scorrere.

Olindo calcola la risposta alla sua domanda: con $D=10^{-9}$ metri quadrati al secondo, lo spostamento tipico $\sqrt{2Dt}$ vale circa 2,7 millimetri dopo un'ora e circa 13 millimetri dopo un giorno terrestre. Per arrivare a una radice distante tre centimetri servono diversi giorni. Filomena conferma: per questo i nutrienti vengono iniettati vicino alle radici, a pochi millimetri di distanza, e il gel viene rimescolato dall'acqua di irrigazione ogni giorno.

## Il calore nei letti di coltura {#calore}

Lo stesso linguaggio descrive il calore. In un letto di coltura la temperatura $T$ soddisfa un bilancio analogo, con il flusso termico dato dalla legge di Fourier $q=-\kappa T_x$, dove $\kappa$ è la conducibilità termica. Se la capacità termica per unità di volume $\rho c_p$ è costante, si ottiene
$$T_t=\alpha\,T_{xx},\qquad\alpha=\frac\kappa{\rho c_p}.$$
La diffusività termica $\alpha$ si misura, come $D$, in metri quadrati al secondo. Il modello trascura la convezione e l'irraggiamento, che nelle serre contano; per il suolo umido dei letti Filomena usa un valore di circa $5\cdot10^{-7}$ metri quadrati al secondo.

## Ogni frequenza si spegne con un proprio tempo {#modi}

Gelsomina considera un letto lungo $L$, con le estremità mantenute alla temperatura dell'aria, e chiama $u$ la differenza fra la temperatura del letto e quella dell'aria, nulla agli estremi. Le oscillazioni compatibili con questi bordi sono $\sin(n\pi x/L)$, e ciascuna si spegne con un proprio esponenziale:
$$u(x,t)=\sum_nb_n\,e^{-\alpha(n\pi/L)^2t}\sin\frac{n\pi x}L.$$
Raddoppiare l'indice quadruplica la velocità di decadimento: i dettagli fini scompaiono prima dei contrasti ampi. Per un letto lungo 10 centimetri il tempo caratteristico del primo modo, $L^2/(\alpha\pi^2)$, vale circa 34 minuti; quello del terzo modo è nove volte più breve. Se all'inizio il profilo è $20\sin(\pi x/L)+5\sin(3\pi x/L)$ gradi, dopo un tempo caratteristico il primo termine si è ridotto a circa 7,4 gradi e il secondo a meno di un millesimo di grado: il profilo è ormai una sola semionda.

Per il nutriente nel gel lo stesso calcolo dà tempi molto più lunghi. Con $D=10^{-9}$ e una striscia lunga 10 centimetri, il tempo caratteristico del primo modo è di circa 12 giorni terrestri. Olindo nota che la stessa equazione, con coefficienti diversi, descrive processi che durano minuti e processi che durano settimane. Gelsomina aggiunge una regola pratica che discende dalla formula: il tempo necessario per uniformare un contrasto su una distanza $\ell$ è dell'ordine di $\ell^2/D$. Dimezzare la distanza riduce il tempo a un quarto, e decuplicarla lo moltiplica per cento. Per questo un nutriente che arriva in pochi minuti a una radice distante un millimetro impiega giorni per una radice distante qualche centimetro, e per questo gli impianti che devono mescolare in fretta una sostanza la agitano invece di aspettare la diffusione.

Le condizioni al bordo decidono anche che cosa si conserva. Integrando l'equazione sulla lunghezza del letto si trova che la quantità totale cambia soltanto per i flussi agli estremi. Con estremi isolati la temperatura media resta costante, e la soluzione tende a quella media; con estremi mantenuti a temperatura fissa il letto scambia calore con l'esterno, e la soluzione tende a zero.

## Una macchia che si allarga {#gauss}

Filomena inietta una piccola goccia di nutriente nel centro di un letto lungo. Sulla retta intera una quantità inizialmente concentrata in un punto si distribuisce secondo il nucleo gaussiano
$$G(x,t)=\frac1{\sqrt{4\pi Dt}}\exp\Big(-\frac{x^2}{4Dt}\Big),$$
che ha area 1 per ogni $t>0$, varianza $2Dt$, larghezza che cresce come $\sqrt t$ e altezza che diminuisce come $1/\sqrt t$. Una goccia che all'inizio ha già un profilo gaussiano con deviazione standard $\sigma_0$ resta gaussiana, con varianza $\sigma_0^2+2Dt$. Per passare da una deviazione standard di 0,20 millimetri a una di 0,60 millimetri servono
$$t=\frac{(6\cdot10^{-4})^2-(2\cdot10^{-4})^2}{2\cdot10^{-9}}=160\ \text{secondi}.$$
Triplicare la larghezza richiede un tempo otto volte più lungo di quello impiegato per arrivare alla larghezza iniziale partendo da zero, perché a crescere linearmente è la varianza. Un profilo iniziale qualunque si ottiene sommando gaussiane centrate in ogni suo punto: è una convoluzione continua.

## Un calcolo che deve restare stabile {#schema}

Per simulare la diffusione al calcolatore Arduino Tamburrini usa una griglia di passo $\Delta x$ e un passo temporale $\Delta t$, con la regola
$$u_j^{n+1}=(1-2r)\,u_j^n+r\,u_{j-1}^n+r\,u_{j+1}^n,\qquad r=\frac{D\,\Delta t}{(\Delta x)^2}.$$
Per $0\le r\le\frac12$ il nuovo valore è una media pesata dei tre precedenti e resta compreso fra il minimo e il massimo di questi. Su una griglia periodica un'oscillazione $e^{ij\theta}$ viene moltiplicata a ogni passo per $1-4r\sin^2(\theta/2)$, e il valore assoluto di questo fattore resta al massimo 1 per ogni frequenza soltanto se $r\le\frac12$. Con $D=10^{-5}$ metri quadrati al secondo e $\Delta x=1$ millimetro, il passo temporale deve essere al massimo 0,05 secondi. Con $\Delta t=0{,}1$ secondi si ha $r=1$, e l'oscillazione alternata della griglia viene moltiplicata per $-3$ a ogni passo: il calcolo, che dovrebbe smussare il profilo, lo riempie di oscillazioni crescenti. Ridurre il passo spaziale impone di ridurre il passo temporale in proporzione al quadrato. Arduino osserva che il vincolo riguarda il metodo di calcolo, mentre il fenomeno fisico è sempre stabile: la diffusione vera smussa ogni profilo, e uno schema diverso, che usa i valori del passo successivo, permette passi temporali più lunghi al prezzo di risolvere un sistema di equazioni a ogni passo.

## Domande di controllo {#controllo}

::: esercizio La varianza dopo cento passi [base]
Una molecola fa 100 passi indipendenti di 1 micrometro, verso destra o verso sinistra con uguale probabilità. Qual è la deviazione standard della sua posizione?
>>> soluzione
La varianza è $100\cdot(1\ \mu\text{m})^2$, quindi la deviazione standard è 10 micrometri.
:::

::: esercizio Un flusso [base]
Con $D=2\cdot10^{-9}$ metri quadrati al secondo e una concentrazione che scende di 4 moli per metro cubo in 1 millimetro, quanto vale il flusso?
>>> soluzione
Il gradiente è $-4000$ moli per metro alla quarta, e $J=2\cdot10^{-9}\cdot4000=8\cdot10^{-6}$ moli per metro quadrato al secondo, verso le concentrazioni minori.
:::

::: esercizio Il secondo modo [medio]
In un letto con estremi a temperatura fissa, di quanto si riduce in un tempo caratteristico del primo modo l'ampiezza del secondo modo?
>>> soluzione
Il secondo modo decade con tasso quattro volte maggiore, quindi in un tempo caratteristico del primo modo si riduce del fattore $e^{-4}\approx0{,}018$.
:::

::: esercizio Il passo massimo [medio]
Per il nutriente nel gel, con $D=10^{-9}$ metri quadrati al secondo e una griglia di passo 0,1 millimetri, quale passo temporale massimo garantisce la stabilità dello schema esplicito?
>>> soluzione
Serve $\Delta t\le(\Delta x)^2/(2D)=(10^{-4})^2/(2\cdot10^{-9})=5$ secondi.
:::
