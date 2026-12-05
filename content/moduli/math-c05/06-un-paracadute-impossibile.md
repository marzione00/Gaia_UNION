---
id: m06
titolo: Un paracadute impossibile
sottotitolo: Stima di Fermi sulla Sonda Tenmar, scesa con i soli retrorazzi; una disequazione dice quanto avrebbe dovuto essere grande un paracadute per un atterraggio sicuro nell'aria sottile, e una catena di disuguaglianze mostra che la conclusione resiste anche alle ipotesi più favorevoli
tipo: stima
livello: applica
minuti: 30
luogo: sito:sonda
concetti: disequazioni lineari; disequazioni di secondo grado; trasformazioni che conservano o invertono il verso; intervalli, intersezione e unione; vincoli geometrici
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Ordine, trasformazioni e dominio» e «Vincoli geometrici e quantità discrete»; i dati della sonda sono quelli registrati al suolo
c-mm: co2*0.044+(1-co2)*0.028
c-rho: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-A: 2*50*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*25)
c-D: sqrt(4*2*50*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*25)/3.14159265)
c-v4: sqrt(2*50*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*12.566))
c-A30: 2*30*g/((pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))*1.4*25)
c-W: 50*g
---
## La sonda dei retrorazzi {#sonda}

La Sonda Tenmar era stata lanciata da {{colonia}} per studiare l'atmosfera. Quattordici anni fa ha perso il contatto ed è scesa con i soli retrorazzi, perché l'aria era troppo rada per un paracadute. Durante la discesa ha misurato pressione e temperatura fino al suolo, dove ha registrato {{pBar|3}} bar e {{Tc|0}} gradi. Galeazzo Malaspina, in visita al relitto della sonda con Vanni Brancaleoni, legge la frase «troppo rada per un paracadute» e chiede quanto rada debba essere l'aria perché un paracadute diventi inutile.

Vanni propone di rovesciare la domanda: invece di chiedersi se un paracadute funzioni, chiedersi quanto grande dovrebbe essere per funzionare. La risposta sarà una disequazione, e la stima mostrerà se il risultato è ragionevole.

## Le ipotesi {#ipotesi}

1. Un atterraggio è sicuro se la velocità al suolo non supera 5 metri al secondo, il limite tipico per strumenti robusti.
2. La massa della sonda è circa 50 kg, con un'incertezza ampia, da 30 a 80 kg.
3. Il paracadute è una calotta con coefficiente di resistenza circa 1,4.
4. Negli ultimi metri la sonda scende alla velocità limite, quando la resistenza dell'aria equilibra il peso.
5. L'aria è un gas ideale, composto per oltre il 90% di anidride carbonica e per il resto di azoto.

## La densità dell'aria {#densita}

Con la legge dei gas ideali, la densità vale $\rho=pM/(RT)$. La massa molare media della miscela è circa {{mm|4}} kg/mol, più alta di quella dell'aria terrestre perché l'anidride carbonica è più pesante dell'azoto. Con una pressione di circa 3300 pascal e una temperatura di circa {{T|0}} kelvin, la densità è circa {{rho|4}} kg/m³: circa sedici volte meno dell'aria terrestre al livello del mare.

## La disequazione dell'area {#area}

Alla velocità limite la resistenza vale $\tfrac12\rho C A v^2$ e uguaglia il peso $mg$, quindi $v^2=2mg/(\rho CA)$. La richiesta di sicurezza è $v\le5$, e poiché le velocità sono positive si può elevare al quadrato senza cambiare il verso: $v^2\le25$, cioè
$$\frac{2mg}{\rho C A}\le25.$$
Tutte le grandezze sono positive, e si possono moltiplicare i due membri per $A$ e dividerli per 25 conservando il verso:
$$A\ge\frac{2mg}{25\,\rho C}.$$
Con $m=50$ kg, $g={{g|2}}$ m/s² e la densità del pianeta si ottiene $A\ge{{A|0}}$ m², cioè un disco di almeno {{D|0}} metri di diametro. Un paracadute da quattro metri, come quelli usati sulla Terra per sonde di questa massa, lascerebbe arrivare la sonda al suolo a circa {{v4|0}} metri al secondo, più di cento chilometri orari.

Galeazzo nota la forma della risposta: un'area minima, una semiretta $[A_{\min};+\infty)$. Qualunque paracadute più grande andrebbe bene, in teoria; in pratica la semiretta va intersecata con un altro vincolo, la dimensione massima di un paracadute che una sonda di 50 kg può portare ripiegato e aprire senza strapparlo. Gli ingegneri della colonia la stimano in qualche decina di metri quadrati. L'intersezione fra $A\ge{{A|0}}$ e $A\le50$, per esempio, è vuota: il sistema di disequazioni è impossibile, e il paracadute non si può fare.

## La conclusione resiste? {#robustezza}

Una stima vale poco se il risultato dipende da ipotesi fragili. Vanni propone di cercare le ipotesi più favorevoli al paracadute e di vedere se la conclusione cambia. La massa più piccola, 30 kg, riduce l'area minima a circa {{A30|0}} m². Un coefficiente di resistenza molto alto, 2, la ridurrebbe ancora di un fattore $1{,}4/2=0{,}7$. Una velocità d'atterraggio di 8 metri al secondo, accettabile soltanto per strumenti rinforzati, la ridurrebbe di un fattore $(5/8)^2\approx0{,}39$. Combinando le tre scelte favorevoli, l'area minima resta oltre i 60 m².

Il ragionamento è una catena di disuguaglianze: ciascuna ipotesi favorevole abbassa il limite inferiore, ma il limite più basso possibile resta sopra il vincolo pratico. Quando una conclusione sopravvive anche alle ipotesi più ottimistiche, la stima è robusta. Galeazzo osserva che la stessa conclusione si poteva intuire dalla densità: un'aria sedici volte più rada richiede, a parità di tutto, un paracadute sedici volte più grande.

## Una scorciatoia con le proporzioni {#proporzioni}

Galeazzo nota che il calcolo completo poteva essere evitato con una proporzione. L'area minima è inversamente proporzionale alla densità dell'aria, a parità di massa, gravità e velocità di atterraggio. Sulla Terra, al livello del mare, per una sonda di 50 kg e un atterraggio a 5 metri al secondo basterebbe un paracadute di circa 23 metri quadrati, come si ottiene dalla stessa formula con la densità terrestre e la gravità terrestre. Sul pianeta la densità è circa sedici volte minore e la gravità un poco maggiore, e l'area minima cresce di un fattore circa $16\cdot1{,}11\approx18$, fino a oltre 400 metri quadrati. La proporzione dà in un rigo l'ordine di grandezza del risultato, e il calcolo completo lo conferma.

## I retrorazzi {#retrorazzi}

Senza paracadute, i retrorazzi devono fare tutto il lavoro. Per restare sospesa la sonda ha bisogno di una spinta almeno pari al peso, $F\ge mg\approx{{W|0}}$ newton. Per frenare, la spinta deve superare il peso: se la sonda scende a 100 metri al secondo e deve fermarsi in 500 metri, la decelerazione necessaria è almeno $v^2/(2h)=10$ metri al secondo quadrato, e la spinta deve essere almeno $m(g+10)$, circa 1040 newton. Anche qui la risposta è una soglia minima, e il progetto dei motori parte da quella disequazione.

Vanni aggiunge un'osservazione sull'altezza. La pressione al suolo è il valore più alto dell'atmosfera; salendo, l'aria si fa ancora più rada, e un paracadute aperto in quota frena ancora meno. La disequazione calcolata al suolo è quindi la più favorevole al paracadute: se fallisce lì, fallisce ovunque lungo la discesa.

## Che cosa resta {#bilancio}

La domanda «funziona un paracadute?» è diventata una disequazione per l'area, risolta con trasformazioni che conservano il verso perché tutte le grandezze erano positive. L'insieme soluzione è una semiretta, che intersecata con un vincolo pratico dà l'insieme vuoto. La robustezza della conclusione si è verificata spingendo ogni ipotesi verso il caso più favorevole. Sulla piana del relitto Galeazzo trova ancora gli ugelli dei retrorazzi, anneriti, e capisce perché la sonda non aveva un paracadute nel carico.

## Domande di controllo {#controllo}

::: esercizio Una velocità più alta [medio]
Se la sonda potesse atterrare a 10 metri al secondo, di quanto si ridurrebbe l'area minima del paracadute rispetto al limite di 5 metri al secondo?
>>> soluzione
L'area minima è inversamente proporzionale al quadrato della velocità ammessa. Raddoppiando la velocità, l'area si riduce a un quarto: circa 103 m² invece di circa 412. Il paracadute resterebbe comunque troppo grande per una sonda di 50 kg.
:::

::: esercizio Il verso conservato [medio]
Nella disequazione $2mg/(\rho CA)\le25$ si è moltiplicato per $A$ senza invertire il verso. Perché è lecito? Che cosa succederebbe se il segno di $A$ fosse ignoto?
>>> soluzione
L'area è positiva, e moltiplicare per un numero positivo conserva il verso. Se il segno fosse ignoto, bisognerebbe separare i casi: con un fattore negativo il verso si invertirebbe. In un problema fisico il significato della grandezza fissa spesso il segno e rende inutile la discussione.
:::

::: esercizio Un sistema impossibile [medio]
Scrivi il sistema formato dalla condizione di sicurezza $A\ge412$ e dal vincolo pratico $A\le50$, e spiega perché è impossibile. Quale vincolo pratico renderebbe il sistema possibile?
>>> soluzione
Il sistema chiede $A\ge412$ e $A\le50$ insieme: le due semirette non hanno punti comuni, perché la prima comincia a destra di dove finisce la seconda. Il sistema diventerebbe possibile soltanto con un vincolo pratico di almeno 412 m², cioè un paracadute di circa 23 metri di diametro.
:::
