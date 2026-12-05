---
id: m06
titolo: L'energia del cratere Coros
sottotitolo: Stima dell'energia dell'impatto che scavò un cratere recente, costruita come una catena di funzioni dal diametro del cratere a quello del corpo, alla massa e all'energia; la composizione dà una legge con il cubo, la dilatazione spiega perché un cratere doppio vale otto volte l'energia, e l'inversa risale dall'energia alla dimensione
tipo: stima
livello: applica
minuti: 35
luogo: raro:cratere
concetti: composizione di funzioni; dilatazioni; funzione inversa; crescita e decrescenza; funzione, dominio e codominio
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Comporre funzioni e controllare gli ingressi», «Crescita, simmetrie e trasformazioni» e «Iniettività, suriettività e possibilità di invertire»; per l'energia del tritolo, 4,184 MJ al chilogrammo per convenzione
c-ekg: vesc*vesc/2
c-d: 61/20
c-mt: 7800*3.14159265/6*pow(61/20,3)/1000
c-E: 7800*3.14159265/6*pow(61/20,3)*vesc*vesc*1e6/2
c-kt: 7800*3.14159265/6*pow(61/20,3)*vesc*vesc*1e6/2/4.184e12
c-kk: 7800*3.14159265/6/8000*vesc*vesc*1e6/2
c-E2: 7800*3.14159265/6*pow(30/20,3)*vesc*vesc*1e6/2/4.184e12
---
## Un cratere giovane {#cratere}

Il Cratere Coros è largo 61 metri e profondo 6, con il bordo ancora netto: l'erosione non ha avuto il tempo di arrotondarlo, e il cratere è recente. Sul bordo sono sparsi frammenti di ferro e nichel, resti del corpo che lo ha scavato. Tobia Ranuzzi chiede a Benedetta Marangoni quanta energia sia servita, e Benedetta propone di stimarla con una catena di funzioni, ciascuna semplice, in cui l'uscita di un anello diventa l'ingresso del successivo.

## Le ipotesi {#ipotesi}

1. Un cratere da impatto è circa venti volte più largo del corpo che lo scava. Il fattore varia fra i crateri, e la stima ne terrà conto alla fine.
2. Il corpo è una sfera di ferro e nichel, con una densità di circa 7800 kg/m³.
3. Il corpo colpisce il suolo con una velocità uguale alla velocità di fuga del pianeta, circa {{vesc|1}} km/s. Un corpo che arriva da lontano raggiunge almeno quella velocità prima di entrare nell'atmosfera; l'aria densa, {{pBar|2}} bar al suolo, lo frena e ne consuma una parte, e la velocità all'impatto può essere minore. L'ipotesi dà quindi una stima per eccesso.

## La catena delle funzioni {#catena}

Il primo anello trasforma il diametro $D$ del cratere nel diametro $d$ del corpo: $d(D)=D/20$. Con $D=61$ metri si ottiene $d\approx{{d|2}}$ metri.

Il secondo anello trasforma il diametro nella massa. Il volume di una sfera di diametro $d$ è $\tfrac\pi6d^3$, e la massa è il volume per la densità: $m(d)=7800\cdot\tfrac\pi6\,d^3$ chilogrammi. Con il diametro trovato la massa è circa {{mt|0}} tonnellate.

Il terzo anello trasforma la massa nell'energia cinetica: $E(m)=\tfrac12mv^2$. Con $v$ uguale alla velocità di fuga, ogni chilogrammo porta $\tfrac12v^2\approx{{ekg|0}}$ megajoule, più di venti volte l'energia di un chilogrammo di tritolo, fissata per convenzione in 4,184 megajoule. Per l'intero corpo l'energia è circa {{E}} joule, cioè l'equivalente di circa {{kt|1}} chilotoni di tritolo.

## La composizione {#composizione}

La catena è una composizione di tre funzioni, $E\circ m\circ d$, e si può scrivere come una sola formula del diametro del cratere:
$$E(D)=\frac12v^2\cdot7800\cdot\frac\pi6\cdot\left(\frac D{20}\right)^3=k\,D^3,$$
con $k\approx{{kk}}$ joule al metro cubo. La costante raccoglie la densità, la forma, il fattore venti e la velocità; la variabile compare al cubo.

Tobia controlla il dominio. Ogni anello accetta l'uscita del precedente: diametri positivi diventano masse positive, e masse positive diventano energie positive. Il dominio della composizione è l'insieme dei diametri positivi per i quali le ipotesi restano valide. Benedetta avverte che quell'insieme ha un limite in basso: con {{pBar|2}} bar l'atmosfera frena e consuma i corpi piccoli, e al suolo arrivano soltanto i più grandi. Un cratere di pochi metri, con questa catena, darebbe un'energia sbagliata, perché il suo corpo avrebbe perso gran parte della velocità nell'aria.

## Una dilatazione e un'inversa {#dilatazione}

La legge $E=kD^3$ dice come cambia l'energia quando cambia il cratere. Raddoppiando il diametro, l'energia diventa $k(2D)^3=8kD^3$: otto volte più grande. Moltiplicare l'ingresso per 2 moltiplica l'uscita per $2^3$, perché la massa cresce con il volume. Un cratere di 30 metri, circa metà del Coros, corrisponderebbe a circa {{E2|2}} chilotoni, quasi un ottavo.

La funzione $E(D)$ è strettamente crescente sui diametri positivi, e quindi invertibile:
$$D(E)=\sqrt[3]{\frac Ek}.$$
L'inversa serve a una domanda pratica. I sensori sismici della colonia registrano a volte impatti lontani, e ne stimano l'energia; dall'energia, l'inversa dà la larghezza del cratere da cercare. Un impatto otto volte meno energetico del Coros lascerebbe un cratere largo la metà, perché $\sqrt[3]{1/8}=\tfrac12$.

## Quanto vale la stima {#incertezza}

Benedetta chiede alla classe quale ipotesi pesa di più. Il fattore venti è il più incerto: in molti crateri il rapporto fra cratere e corpo è più vicino a dieci, secondo il terreno e l'angolo d'impatto. Con un fattore dieci il corpo avrebbe diametro doppio, e per la legge del cubo un'energia otto volte maggiore. La densità, fra un corpo roccioso e uno ferroso, cambia il risultato di un fattore due o tre; la velocità entra al quadrato e, se l'atmosfera ha frenato il corpo a metà della velocità di fuga, divide l'energia per quattro. Gli effetti in parte si compensano, e la stima onesta è un ordine di grandezza: qualche chilotone, con un'incertezza di un fattore dieci in ciascun verso.

Tobia nota che la composizione amplifica le incertezze del primo anello. Un errore del 10% sul fattore venti diventa un errore di circa il 30% sull'energia, perché $1{,}1^3\approx1{,}33$. Una legge con il cubo rende sensibili le uscite agli errori sugli ingressi.

## Lo stesso cratere sulla Terra {#terra}

Tobia chiede quanto cambierebbe la stima per un cratere uguale sulla Terra. Un corpo che arriva da lontano colpisce la Terra almeno alla sua velocità di fuga, circa 11,2 km/s, e ogni chilogrammo porta allora circa 63 megajoule, contro i {{ekg|0}} del pianeta. L'energia per chilogrammo dipende dal quadrato della velocità, e il rapporto fra le due è $({{vesc|1}}/11{,}2)^2$, circa una volta e mezza.

Con le stesse ipotesi sul fattore venti e sulla densità, la funzione terrestre $E_T(D)$ si ottiene da quella del pianeta con una dilatazione verticale: $E_T(D)=c\,E(D)$, con $c$ uguale al reciproco di quel rapporto. I due grafici hanno la stessa forma, una curva con il cubo, e differiscono soltanto per la scala delle ordinate. Benedetta avverte che la somiglianza vale dentro le ipotesi della catena: sulla Terra, con un'atmosfera diversa e una gravità minore, anche il rapporto fra cratere e corpo potrebbe cambiare, e la dilatazione sarebbe soltanto la prima correzione.

## Che cosa resta {#bilancio}

Una stima complessa si costruisce come una catena di funzioni semplici, e la catena è una composizione, che va controllata anello per anello sui domini. La composizione delle tre funzioni dà una legge del tipo $kD^3$, e la dilatazione dell'ingresso di un fattore due moltiplica l'uscita per otto. La funzione è crescente e si inverte con una radice cubica. Per lo stesso cratere sulla Terra la curva si dilata in verticale, perché la velocità minima d'impatto è minore. Le ipotesi decidono il risultato, e quelle che entrano con un esponente pesano di più. Il cratere Coros ha richiesto qualche chilotone, e Benedetta fa scrivere il risultato con il suo intervallo.

## Domande di controllo {#controllo}

::: esercizio Un cratere più grande [medio]
Un cratere largo 183 metri, tre volte il Coros, quanta energia richiederebbe rispetto al Coros, con le stesse ipotesi?
>>> soluzione
L'energia va come il cubo del diametro: $3^3=27$ volte quella del Coros, cioè circa $27\cdot{{kt|1}}$ chilotoni.
:::

::: esercizio La catena al contrario [medio]
Con le stesse ipotesi, quale diametro di cratere corrisponde a un impatto di 1 chilotone, cioè $4{,}184\cdot10^{12}$ joule?
>>> soluzione
$D=\sqrt[3]{E/k}$. Il rapporto fra l'energia cercata e quella del Coros è $1/{{kt|2}}$, quindi $D=61\cdot\sqrt[3]{1/{{kt|2}}}$, cioè circa 45 metri.
:::

::: esercizio L'errore sul fattore [medio]
Se il fattore fra cratere e corpo fosse 15 al posto di 20, di quanto cambierebbe l'energia stimata?
>>> soluzione
Il corpo sarebbe più grande di un fattore $20/15=\tfrac43$, e l'energia di $(\tfrac43)^3\approx2{,}37$: più del doppio.
:::
