---
id: m01
titolo: Il pendolo del nodo di comando
sottotitolo: Capitolo introduttivo sull'analisi delle dimensioni, a partire da un orologio a pendolo portato dalla Terra che nella colonia ritarda; le dimensioni delle grandezze e l'omogeneità delle leggi, gli esponenti come incognite di un sistema lineare, il conteggio dei gruppi adimensionali, il pendolo, i modelli in scala e il numero di Reynolds nell'aria rarefatta del pianeta
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: dimensioni e omogeneità delle leggi; gruppi adimensionali e teorema di Buckingham; similitudine e numero di Reynolds
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «Le dimensioni di una legge», «Gli esponenti formano un sistema lineare» e «Modelli in scala e similitudine»; l'orologio e la galleria del vento della colonia sono di fantasia
---
## Un orologio che ritarda {#orologio}

Nel nodo di comando della colonia {{colonia}}, accanto agli schermi che controllano i moduli e le cupole, è appeso un vecchio orologio a pendolo. Lo ha portato dalla Terra uno dei primi coloni, e da quando è stato rimontato qui ritarda: ogni ora reale ne segna poco meno di cinquantacinque minuti. Bonifacio Brugnoli, il tecnico degli strumenti, ha controllato gli ingranaggi e li ha trovati perfetti. Tecla Pedrazzini porta la classe davanti all'orologio con una domanda: che cosa è cambiato fra la Terra e il pianeta, e di quanto deve cambiare il pendolo per tornare a segnare il tempo giusto? La risposta, si vedrà, si può trovare quasi senza fisica, ragionando soltanto sulle unità di misura.

## Grandezze e dimensioni {#dimensioni}

Una grandezza fisica è un numero accompagnato da un'unità: una lunghezza di 0,99 metri, una durata di due secondi. Cambiando unità il numero cambia, mentre la grandezza resta la stessa; i rapporti fra grandezze dello stesso tipo, invece, restano sempre uguali. Per tenere conto di questo fatto si assegna a ogni grandezza una dimensione, cioè il modo in cui il suo valore numerico cambia quando si cambiano le unità fondamentali. In meccanica bastano tre dimensioni fondamentali: massa, lunghezza e tempo, indicate con $M$, $L$, $T$. Una velocità ha dimensione $LT^{-1}$, un'accelerazione $LT^{-2}$, e se si accetta la seconda legge di Newton una forza ha dimensione $MLT^{-2}$. L'accelerazione di gravità al suolo, che qui vale circa 8,2 metri al secondo quadrato, ha la dimensione di un'accelerazione.

Arcangelo Iacobelli chiede che cosa accada agli angoli. Tecla risponde che un angolo misurato in radianti è il rapporto fra un arco e un raggio, due lunghezze: è un numero puro, privo di dimensione, che resta lo stesso in qualunque sistema di unità. Lo stesso vale per tutti i rapporti fra grandezze omogenee, e sono proprio queste le grandezze che interessano a chi cerca una legge.

## L'omogeneità come controllo {#omogeneita}

Una legge fisica scritta correttamente deve valere in qualunque sistema di unità. Ne segue una condizione semplice e potente: i due membri di un'uguaglianza, e ogni termine di una somma, devono avere la stessa dimensione. Si chiama omogeneità dimensionale. Una formula che sommasse una lunghezza a un tempo sarebbe sbagliata, qualunque cosa voglia descrivere, perché cambiando unità i due termini cambierebbero in modo diverso e l'uguaglianza smetterebbe di valere.

L'omogeneità è una condizione necessaria, e Tecla insiste sul suo limite: può escludere una formula, e lascia indistinguibili due formule entrambe omogenee. Per andare oltre il controllo bisogna trasformare la condizione in equazioni, e qui la matematica dei sistemi lineari diventa lo strumento principale.

## Gli esponenti formano un sistema lineare {#esponenti}

Supponiamo che il periodo $T_p$ di un pendolo possa dipendere soltanto dalla lunghezza del filo $\ell$, dall'accelerazione di gravità $g$, dalla massa $m$ e dall'ampiezza iniziale $\theta_0$, che è un angolo e quindi un numero puro. Cerchiamo un prodotto di potenze $T_p^a\ell^bg^cm^d$ privo di dimensioni. Sostituendo le dimensioni di ciascun fattore si ottiene
$$[T_p^a\ell^bg^cm^d]=M^d\,L^{b+c}\,T^{a-2c},$$
e il prodotto è adimensionale se tutti gli esponenti a destra sono nulli:
$$d=0,\qquad b+c=0,\qquad a-2c=0.$$
È un sistema lineare omogeneo in quattro incognite. Le dimensioni delle quattro grandezze si possono scrivere come colonne di una matrice $D$, con una riga per ciascuna dimensione fondamentale; il vettore degli esponenti deve stare nel nucleo di $D$. Qui la matrice ha rango tre, e il nucleo ha dimensione uno. Scegliendo $a=1$ si ricava $c=1/2$, $b=-1/2$, $d=0$, e il gruppo adimensionale è $T_p\sqrt{g/\ell}$.

Una legge omogenea può dunque collegare questo gruppo soltanto all'altro numero puro disponibile, l'ampiezza:
$$T_p\sqrt{\frac g\ell}=\Phi(\theta_0),\qquad T_p=\Phi(\theta_0)\sqrt{\frac\ell g}.$$
La funzione $\Phi$ resta sconosciuta; l'analisi delle dimensioni non la fornisce. La massa, invece, è sparita: fra le grandezze ammesse nessun'altra contiene la dimensione $M$, quindi nessuna potenza della massa può essere compensata. Arcangelo osserva che il risultato dipende dall'elenco iniziale. Se si aggiungessero l'attrito dell'aria o la dimensione della sfera, comparirebbero altri gruppi, e la conclusione sulla massa andrebbe ricontrollata. Per oscillazioni piccole la dinamica del pendolo dà $\Phi\approx2\pi$; il numero $2\pi$ viene dalle equazioni del moto e da nessun ragionamento sulle unità.

## Quante combinazioni indipendenti {#buckingham}

La procedura vale in generale. Se una legge coinvolge $n$ grandezze e la matrice delle loro dimensioni ha rango $r$, il nucleo ha dimensione $n-r$: esistono $n-r$ gruppi adimensionali indipendenti, e ogni altro gruppo è un prodotto di loro potenze. Il teorema di Buckingham afferma che una relazione fisica omogenea si può sempre riscrivere come relazione fra questi $n-r$ gruppi. Lo assumiamo senza dimostrarlo; il calcolo dei gruppi, invece, è un'applicazione diretta dei sistemi lineari. Resta fuori dal teorema la parte più delicata del lavoro, cioè la scelta delle grandezze pertinenti, che appartiene al modello fisico.

Per il pendolo $n=5$, contando anche l'ampiezza, e $r=3$: i gruppi sono due, $T_p\sqrt{g/\ell}$ e $\theta_0$. Il guadagno è notevole. Una funzione sconosciuta di quattro variabili è diventata una funzione sconosciuta di una sola, che si può determinare con un solo esperimento ripetuto a diverse ampiezze.

## Il pendolo della colonia {#pendolo}

La formula basta a spiegare il ritardo dell'orologio. Con la stessa lunghezza e la stessa ampiezza, il rapporto fra il periodo sul pianeta e quello sulla Terra è
$$\frac{T_p^{\text{pianeta}}}{T_p^{\text{Terra}}}=\sqrt{\frac{g_{\text{Terra}}}{g_{\text{pianeta}}}}=\sqrt{\frac{9{,}81}{8{,}21}}\approx1{,}093.$$
Il pendolo oscilla più lentamente del 9,3 per cento, e l'orologio, che conta le oscillazioni, segna circa 54,9 minuti per ogni ora reale: perde poco più di cinque minuti all'ora, come Bonifacio aveva misurato. Il valore della costante $\Phi$ non è servito, perché si è semplificato nel rapporto.

Per correggere l'orologio bisogna accorciare il pendolo. Il periodo resta lo stesso se il rapporto $\ell/g$ resta lo stesso, quindi la lunghezza va ridotta nella stessa proporzione della gravità, del 16 per cento circa. Un pendolo che sulla Terra batte il secondo, compiendo un'oscillazione completa in due secondi, è lungo circa 0,994 metri; nella colonia deve essere lungo circa 0,832 metri. Bonifacio sposta il peso lungo l'asta del pendolo di sedici centimetri, e il giorno dopo l'orologio sbaglia di meno di un minuto.

## Modelli in scala {#scala}

L'analisi delle dimensioni serve anche a progettare esperimenti. Bonifacio deve verificare la resistenza al vento delle nuove antenne per lo spazio profondo, e vorrebbe provarne un modello in scala nella piccola galleria del vento dell'avamposto. Supponiamo che la forza $F$ del vento su un corpo di forma fissata dipenda dalla sua dimensione caratteristica $L$, dalla velocità $v$ del vento, dalla densità $\rho$ dell'aria e dalla sua viscosità $\eta$, che misura l'attrito interno del gas e ha dimensione $ML^{-1}T^{-1}$. Le grandezze sono cinque, le dimensioni fondamentali tre, e il rango della matrice è tre: i gruppi indipendenti sono due. Una scelta comoda è
$$C=\frac F{\rho v^2L^2},\qquad Re=\frac{\rho vL}\eta,$$
e una legge omogenea ha la forma $C=\Psi(Re)$. Il secondo gruppo è il numero di Reynolds, che confronta gli effetti dell'inerzia dell'aria con quelli della viscosità.

Due corpi della stessa forma, con lo stesso numero di Reynolds, hanno quindi lo stesso coefficiente $C$, anche se la funzione $\Psi$ resta sconosciuta. È il principio della similitudine. Se il modello è dieci volte più piccolo e la galleria usa la stessa aria, il numero di Reynolds resta uguale soltanto se il vento nella galleria è dieci volte più veloce. In quel caso il rapporto fra le forze è $10^2\cdot(1/10)^2=1$: la velocità maggiore compensa esattamente la superficie minore, e la forza misurata sul modello è uguale a quella sull'antenna vera.

## Il numero di Reynolds nell'aria sottile {#reynolds}

Sul pianeta l'aria è rarefatta. Con una pressione di {{pBar|2}} bar, una temperatura di circa 232 kelvin e una composizione fatta per tre quarti di anidride carbonica, la densità vale circa 0,10 chilogrammi per metro cubo, meno di un dodicesimo di quella dell'aria al livello del mare sulla Terra. La viscosità di un gas, invece, dipende pochissimo dalla pressione, e a queste temperature è dello stesso ordine di quella dell'aria terrestre. A parità di dimensione e di velocità, dunque, il numero di Reynolds di un'antenna della colonia è più piccolo di quello di un'antenna uguale sulla Terra di un fattore vicino a dieci. Gli effetti viscosi contano di più, e i dati raccolti nelle gallerie del vento terrestri non si possono trasferire senza controllare questo numero.

Arcangelo prova a calcolare la prova in galleria. Per un vento di 20 metri al secondo, il modello in scala uno a dieci richiederebbe 200 metri al secondo. Bonifacio lo ferma: nell'aria del pianeta il suono viaggia a circa 250 metri al secondo, e a velocità così vicine a quella del suono l'aria si comprime in modo apprezzabile. Entra in gioco un terzo gruppo adimensionale, il rapporto fra la velocità del vento e quella del suono, che nel modello sarebbe dieci volte più grande che nella realtà. La similitudine sarebbe incompleta, e il risultato inaffidabile. La soluzione adottata nei laboratori terrestri è aumentare la densità del gas nella galleria, pressurizzandola: con una densità dieci volte maggiore il numero di Reynolds del modello torna uguale a quello reale senza aumentare la velocità. Bonifacio decide di riempire la galleria con aria compressa a mezzo bar, dieci volte la pressione esterna.

## Che cosa resta fuori dal metodo {#limiti}

Tecla chiude la lezione con un bilancio. L'analisi delle dimensioni ha spiegato il ritardo dell'orologio, ha detto come accorciare il pendolo e come progettare una prova su un modello, usando soltanto le unità di misura e un sistema lineare. Ha lasciato aperte tre questioni: il valore delle funzioni sconosciute come $\Phi$ e $\Psi$, che richiede equazioni del moto o misure; la scelta delle grandezze da includere, che appartiene alla fisica del problema; e la verifica che nessun altro gruppo diventi importante quando si cambia scala, come è accaduto con la velocità del suono.

## Domande di controllo {#controllo}

::: esercizio Le dimensioni della pressione [base]
Una pressione è una forza divisa per una superficie. Scrivi la sua dimensione e verifica che il prodotto di una densità per un'accelerazione e per un'altezza abbia la stessa dimensione.
>>> soluzione
La pressione ha dimensione $MLT^{-2}/L^2=ML^{-1}T^{-2}$. Il prodotto $\rho gh$ ha dimensione $ML^{-3}\cdot LT^{-2}\cdot L=ML^{-1}T^{-2}$: le due grandezze sono omogenee, come richiede la legge della pressione idrostatica.
:::

::: esercizio Due pendoli nella colonia [base]
Due pendoli ideali oscillano nella colonia con la stessa piccola ampiezza; le loro lunghezze stanno nel rapporto 16 a 9. Qual è il rapporto fra i periodi?
>>> soluzione
Il periodo è proporzionale a $\sqrt{\ell/g}$ con la stessa costante e la stessa gravità, quindi il rapporto è $\sqrt{16/9}=4/3$. Non serve conoscere la costante comune.
:::

::: esercizio Il tempo di caduta [medio]
Il tempo $t$ che un sasso impiega a cadere da fermo da un'altezza $h$ possa dipendere da $h$, da $g$ e dalla massa $m$, trascurando l'aria. Trova il gruppo adimensionale e confronta il tempo di caduta da 5 metri nella colonia e sulla Terra.
>>> soluzione
Con $t^ah^bg^cm^d$ si ottiene $d=0$, $b+c=0$, $a-2c=0$, quindi il gruppo $t\sqrt{g/h}$ e la legge $t=K\sqrt{h/g}$. A parità di altezza il rapporto dei tempi è $\sqrt{9{,}81/8{,}21}\approx1{,}09$: nella colonia la caduta dura circa il 9 per cento in più.
:::

::: esercizio Un modello in scala uno a cinque [medio]
Un modello di antenna in scala uno a cinque viene provato con la stessa aria dell'esterno. Quale velocità serve per riprodurre un vento di 12 metri al secondo? Che rapporto ci si aspetta fra le forze, e quale ipotesi bisogna controllare?
>>> soluzione
Per conservare il numero di Reynolds serve una velocità cinque volte maggiore, 60 metri al secondo. Il rapporto fra le forze è $5^2\cdot(1/5)^2=1$. Bisogna controllare che nessun altro gruppo diventi importante: a 60 metri al secondo il rapporto con la velocità del suono, circa 250 metri al secondo, è già vicino a un quarto, e la compressibilità dell'aria potrebbe iniziare a contare.
:::
