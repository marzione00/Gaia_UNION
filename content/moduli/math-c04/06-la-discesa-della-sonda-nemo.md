---
id: m06
titolo: La discesa della Bolis Nemo
sottotitolo: Stima di Fermi della velocità con cui una sonda è scesa al suolo appesa al paracadute, ricavando la densità dell'aria da un'equazione lineare e la velocità da un'equazione di secondo grado pura, con le ipotesi dichiarate e l'incertezza che ne deriva
tipo: stima
livello: applica
minuti: 30
luogo: sito:sonda
concetti: dal testo all'equazione; equazioni lineari; formula risolutiva e discriminante; insieme soluzione; proporzioni
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Costruire l'equazione dal testo» ed «Equazioni lineari e parametri»; i dati della sonda sono quelli registrati al suolo
c-mm: co2*0.044+(1-co2)*0.028
c-pm: pPa/1e6
c-rho: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-v: sqrt(2*50*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*12.566))
c-vt: sqrt(2*50*9.81/(1.225*1.4*12.566))
c-tk: 1000/sqrt(2*50*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*12.566))/60
---
## La sonda nella pianura {#sonda}

La Bolis Nemo era stata lanciata da {{colonia}} per studiare l'atmosfera. Sei anni fa ha perso il contatto ed è scesa con il paracadute; durante la discesa ha misurato pressione e temperatura fino al suolo, dove ha registrato {{pBar|2}} bar e {{Tc|0}} gradi. Oggi giace in una pianura di cenere, con il paracadute ancora steso accanto. Arrigo Sacchetti e Livia Righini la raggiungono per recuperare la memoria degli strumenti, e Livia si chiede a che velocità la sonda abbia toccato il suolo.

Arrigo propone una stima alla Fermi. I dati esatti della sonda sono nell'archivio della colonia, ma prima di consultarli vuole vedere quanto si può capire con un modello semplice, ipotesi dichiarate e un paio di equazioni.

## Le ipotesi {#ipotesi}

1. Negli ultimi metri la sonda scendeva a velocità costante: il peso era equilibrato dalla resistenza dell'aria sul paracadute. È la velocità limite, raggiunta in pochi secondi quando l'aria è densa.
2. La massa della sonda con il paracadute era circa 50 kg, un valore tipico per strumenti di questa classe; l'incertezza è grande, forse da 30 a 80 kg.
3. Il paracadute, aperto, era un disco di circa 4 metri di diametro, con un'area di circa 12,6 m², e un coefficiente di resistenza di circa 1,4, un valore comune per le calotte emisferiche.
4. L'aria è un gas ideale, composta quasi tutta di azoto con una piccola frazione di anidride carbonica.

## La densità dell'aria {#densita}

La legge dei gas ideali lega pressione $p$, densità $\rho$, temperatura assoluta $T$ e massa molare $M$:
$$p=\frac{\rho R T}{M},$$
con $R=8{,}314$ J/(mol·K). Rispetto alla densità, l'equazione è lineare: moltiplicando per $M$ e dividendo per $RT$, entrambi positivi, si ottiene
$$\rho=\frac{pM}{RT}.$$
La massa molare media dell'aria, con le frazioni del pianeta, è circa {{mm|4}} kg/mol. Con $p\approx{{pm|2}}\cdot10^6$ Pa e $T\approx{{T|0}}$ K la densità vale circa {{rho|1}} kg/m³, quasi sedici volte quella dell'aria terrestre al livello del mare, 1,225 kg/m³. Il dato spiega già metà della risposta: un paracadute che spinge contro un'aria così densa frena molto di più.

## L'equazione della velocità limite {#velocita}

A velocità costante le forze si equilibrano. La resistenza dell'aria su un paracadute cresce con il quadrato della velocità, $F=\tfrac12\rho C A v^2$, dove $C$ è il coefficiente di resistenza e $A$ l'area. Il peso è $mg$. L'equilibrio dà l'equazione
$$\frac12\rho C A\,v^2=mg,$$
di secondo grado nell'incognita $v$ e priva del termine di primo grado. Isolando il quadrato, $v^2=2mg/(\rho CA)$, e le soluzioni sono due numeri opposti. Il modulo della velocità è positivo, e la soluzione negativa descrive soltanto un moto con il verso opposto, che per una sonda in discesa non ha senso fisico. Resta
$$v=\sqrt{\frac{2mg}{\rho CA}}.$$
Con $m=50$ kg, $g={{g|2}}$ m/s², $\rho\approx{{rho|1}}$ kg/m³, $C=1{,}4$ e $A\approx12{,}6$ m², si ottiene $v\approx{{v|1}}$ m/s, poco più di un passo lento. L'ultimo chilometro di discesa avrebbe richiesto circa {{tk|0}} minuti, se la densità fosse rimasta costante; in realtà più in alto l'aria è un poco meno densa e la sonda scendeva un poco più in fretta.

## L'incertezza {#incertezza}

La massa è il dato più incerto, fra 30 e 80 kg. La velocità è proporzionale alla radice quadrata della massa, quindi l'intervallo di masse, largo un fattore $80/30\approx2{,}7$, diventa un intervallo di velocità largo $\sqrt{2{,}7}\approx1{,}6$: la velocità sta fra circa 1,5 e 2,4 m/s. Lo stesso vale per l'area del paracadute: un'area metà di quella supposta aumenterebbe la velocità di un fattore $\sqrt2$. La radice smorza le incertezze relative, e per questo la stima resta utile anche con ipotesi grossolane.

Il risultato si scrive «circa 2 metri al secondo, con un'incertezza di qualche decimo». Scrivere più cifre suggerirebbe una conoscenza della massa e del paracadute che la stima non ha.

## Il controllo delle unità {#unita}

Prima di fidarsi del numero, Livia controlla che la formula dia davvero una velocità. Nel radicando compaiono una massa per un'accelerazione, cioè una forza in newton, divisa per una densità per un'area: $\text{kg}\cdot\text{m}\,\text{s}^{-2}$ diviso $\text{kg}\,\text{m}^{-3}\cdot\text{m}^2$, cioè $\text{m}^2\,\text{s}^{-2}$. La radice quadrata dà metri al secondo. Il coefficiente di resistenza è un numero puro e non cambia le unità. Lo stesso controllo, applicato alla legge dei gas, dà chilogrammi al metro cubo per la densità. Un errore nell'impostazione delle equazioni, come una densità al posto di una pressione, si scoprirebbe qui prima di qualunque calcolo.

## Il confronto con la Terra {#terra}

Sulla Terra, con la stessa sonda e lo stesso paracadute, la velocità limite al livello del mare sarebbe circa {{vt|1}} m/s. Il rapporto fra le due velocità si può prevedere senza rifare il calcolo, perché $v$ è proporzionale a $\sqrt{g/\rho}$: la gravità più forte del pianeta accelera la discesa di un fattore $\sqrt{1{,}29}\approx1{,}14$, l'aria più densa la rallenta di un fattore circa $\sqrt{16}=4$. L'effetto dell'aria vince, e sul pianeta la sonda scende circa tre volte e mezzo più lentamente che sulla Terra.

Arrigo aggiunge un'osservazione pratica. A due metri al secondo l'energia dell'impatto equivale a quella di una caduta libera da circa 15 centimetri. Lo scafo della sonda è infatti intatto, e la memoria degli strumenti, che ha continuato a registrare durante la discesa, ha buone probabilità di essere ancora leggibile.

## Che cosa resta {#bilancio}

La stima ha usato due equazioni: una lineare, la legge dei gas risolta rispetto alla densità, e una di secondo grado pura, l'equilibrio fra peso e resistenza risolto rispetto alla velocità. In entrambe la trasformazione è stata lecita perché le quantità per cui si è diviso erano sicuramente positive, e nella seconda il significato fisico ha scelto una delle due soluzioni. L'incertezza sulle ipotesi si è ridotta passando attraverso una radice, e il confronto con la Terra si è fatto con una proporzione. Quando Livia, tornata alla colonia, consulta l'archivio, trova registrata una velocità finale di poco inferiore ai due metri al secondo.

## Domande di controllo {#controllo}

::: esercizio Un paracadute più piccolo [medio]
Se il paracadute avesse un diametro di 2 metri invece di 4, a parità di tutto il resto, quale velocità limite ti aspetteresti? Ragiona con le proporzioni prima di calcolare.
>>> soluzione
L'area dipende dal quadrato del diametro: dimezzando il diametro l'area diventa un quarto. La velocità è proporzionale a $1/\sqrt A$, quindi raddoppia: circa 4 metri al secondo invece di circa 2.
:::

::: esercizio La soluzione negativa [medio]
L'equazione $\tfrac12\rho CA\,v^2=mg$ ha due soluzioni. Spiega perché ne resta una sola, e in quale problema la soluzione negativa avrebbe un significato.
>>> soluzione
Le due soluzioni sono opposte. Se $v$ indica il modulo della velocità, deve essere positivo, e la soluzione negativa va scartata. Se invece $v$ indicasse la componente verticale con un verso fissato, per esempio positiva verso l'alto, la soluzione negativa sarebbe proprio quella giusta per una discesa: il significato dipende da come si è definita l'incognita.
:::

::: esercizio La densità su un altro pianeta [medio]
Su un pianeta con la stessa composizione dell'aria, una pressione di 5 bar e una temperatura di 300 K, quale densità avrebbe l'aria? Usa la legge dei gas come equazione lineare in $\rho$.
>>> soluzione
Con $\rho=pM/(RT)$, $p=5\cdot10^5$ Pa, $M\approx0{,}028$ kg/mol, $R=8{,}314$ e $T=300$ K, si ottiene $\rho\approx5{,}6$ kg/m³. Il controllo delle unità: Pa per kg/mol diviso J/mol dà kg/m³, perché un pascal è un joule al metro cubo.
:::
