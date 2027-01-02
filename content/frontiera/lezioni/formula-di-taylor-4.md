---
unit: formula-di-taylor-4
titolo: Derivate numeriche ed errori di arrotondamento
sottotitolo: Piccole oscillazioni, orizzonti, e il passo sotto il quale un calcolo peggiora
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Passo ottimale del rapporto incrementale
Per derivare il seno con un programma si calcola $\tfrac{\sin(1+h)-\sin1}h$ con $h$ sempre più piccolo. Con $h=10^{-4}$ l'errore è $4\cdot10^{-5}$, con $h=10^{-8}$ è $3\cdot10^{-9}$. Con $h=10^{-12}$ risale a $4\cdot10^{-5}$. Perché avvicinarsi al limite peggiora il risultato, e qual è il passo migliore?
:::

La formula di Taylor dà metà della risposta, l'aritmetica del calcolatore l'altra metà. È un esempio di come gli sviluppi vengono usati ogni giorno: per sapere quanto sbaglia un metodo, per sceglierne uno migliore a parità di fatica, per sostituire una legge complicata con una semplice nella zona che interessa. In questa lezione li vediamo all'opera nel calcolo numerico, in fisica e perfino in riva al mare.

## L'idea in parole {#idea}

::: idea Due errori che tirano in versi opposti
Un passo grande sbaglia perché la curva piega. Un passo piccolo sbaglia perché sottrae due numeri quasi uguali, e ciò che resta è fatto delle ultime cifre, le meno sicure. Il passo migliore sta dove i due errori si equivalgono.
:::

È come misurare lo spessore di un foglio con un righello. Un foglio solo è troppo sottile per le tacche. Una pila di mille dà una buona misura, purché i fogli siano tutti uguali; se cambiano lungo la pila, la media racconta un foglio che non esiste. Si sceglie una pila abbastanza alta da leggerla bene e abbastanza bassa da essere omogenea.

L'analogia ha due limiti.

- Il righello ha una tacca fissa. Un calcolatore conserva circa sedici cifre significative, quindi il suo errore è proporzionale alla grandezza dei numeri che maneggia.
- Con i fogli il compromesso è l'unica strada. Con le formule si può cambiare metodo, e una sottrazione più furba riduce il primo errore senza toccare il secondo.

## L'esperimento guidato {#esperimento}

::: previsione Differenza centrale
Invece di $\tfrac{f(x+h)-f(x)}h$ si usa $\tfrac{f(x+h)-f(x-h)}{2h}$. Per $f=\sin$ in $1$ con $h=0{,}1$ il primo sbaglia di $0{,}043$. E il secondo?
( ) di circa $0{,}021$, la metà
( ) di circa $0{,}01$
(x) di circa $0{,}0009$
( ) l'errore è zero
>>> esito
Negli sviluppi di $f(x+h)$ e $f(x-h)$ i termini in $h^2$ sono uguali e nella differenza spariscono. L'errore passa da $\tfrac h2|f''|$ a $\tfrac{h^2}6|f'''|$: da $0{,}043$ a $0{,}0009$, con lo stesso numero di valutazioni.
:::

::: laboratorio funzioni
{"vista":"tangente","f":"sin(x)","x":[-1,3],"c":1,"h":0.5,"tangente":true,"scelte":[{"nome":"sin x","f":"sin(x)","x":[-1,3],"c":1,"h":0.5},{"nome":"eˣ","f":"exp(x)","x":[-1,2],"c":0,"h":0.5},{"nome":"x²","f":"x^2","x":[-1,3],"c":1,"h":0.5}]}
---
Leggi «differenza fra le due» con $h$ vicino a $0{,}5$, $0{,}1$ e $0{,}01$. Di quanto si riduce quando $h$ si divide per dieci? Confronta con $\tfrac h2f''(c)$, che per $\sin x$ in $1$ vale $-0{,}42\,h$ e per $x^2$ esattamente $h$.
:::

L'errore della secante segue $h$ alla prima potenza: dieci volte più vicino, dieci volte meno errore. Per la parabola la regola è esatta, perché le derivate dopo la seconda sono zero. Il laboratorio si ferma a $h=10^{-3}$, prima che l'arrotondamento si faccia sentire; il programma più avanti prosegue fino in fondo.

## Il formalismo {#formalismo}

::: definizione Errore di troncamento e di arrotondamento
L'errore di **troncamento** viene dai termini di Taylor lasciati fuori da un metodo. L'errore di **arrotondamento** viene dalle cifre che la macchina scarta: ogni valore $f(x)$ porta un errore relativo fino a circa $\varepsilon\approx10^{-16}$. Un metodo ha **ordine** $p$ se il troncamento è proporzionale a $h^p$.
:::

::: lettura Il passo che conviene
{"w":412,"h":236,"items":[{"t":"line","p":[54,210.2,376.4,210.2],"c":"muted","w":1.4},{"t":"line","p":[54,210.2,54,54.2],"c":"muted","w":1.4},{"t":"poly","pts":[[64.4,102.3],[69.4,104.8],[74.5,107.3],[79.5,109.8],[84.5,112.4],[89.5,114.9],[94.6,117.4],[99.6,119.9],[104.6,122.4],[109.6,124.9],[114.7,127.4],[119.7,129.9],[124.7,132.5],[129.7,135.0],[134.8,137.5],[139.8,140.0],[144.8,142.5],[149.9,145.0],[154.9,147.5],[159.9,150.0],[164.9,152.5],[170.0,155.0],[175.0,157.3],[180.0,159.4],[185.0,161.1],[190.1,162.0],[195.1,161.8],[200.1,160.7],[205.1,158.8],[210.2,156.6],[215.2,154.2],[220.2,151.8],[225.3,149.3],[230.3,146.8],[235.3,144.2],[240.3,141.7],[245.4,139.2],[250.4,136.7],[255.4,134.2],[260.4,131.7],[265.5,129.2],[270.5,126.7],[275.5,124.1],[280.5,121.6],[285.6,119.1],[290.6,116.6],[295.6,114.1],[300.7,111.6],[305.7,109.1],[310.7,106.5],[315.7,104.0],[320.8,101.5],[325.8,99.0],[330.8,96.5],[335.8,94.0],[340.9,91.5],[345.9,89.0],[350.9,86.4],[355.9,83.9],[361.0,81.4],[366.0,78.9]],"c":"ax","w":3},{"t":"line","p":[116.4,203.7,366,78.9],"c":"force","w":2.4,"dash":true,"parte":"t"},{"t":"line","p":[64.4,102.3,267.2,203.7],"c":"force2","w":2.4,"dash":true,"parte":"a"},{"t":"line","p":[191.8,210.2,191.8,162.1],"c":"accent","w":1.8,"dash":true,"parte":"m"},{"t":"circle","p":[191.8,162.1,5.5],"c":"accent","parte":"m"},{"t":"text","p":[371.2,134.8],"s":"troncamento","size":15,"c":"force","a":"end","parte":"t"},{"t":"text","p":[100.8,100.2],"s":"arrotondamento","size":15,"c":"force2","a":"start","parte":"a"},{"t":"text","p":[62,60.2],"s":"errore","size":14.5,"c":"muted","a":"start"},{"t":"text","p":[80,230.2],"s":"10⁻¹²","size":14,"c":"muted"},{"t":"text","p":[184,230.2],"s":"10⁻⁸","size":14,"c":"muted"},{"t":"text","p":[288,230.2],"s":"10⁻⁴","size":14,"c":"muted"},{"t":"text","p":[360.8,230.2],"s":"passo h","size":14.5,"c":"muted"}]}
---
$$\text{errore}\;\approx\;\parte{t}{\frac h2|f''|}\;+\;\parte{a}{\frac{2\varepsilon}h|f|}\qquad\parte{m}{h\approx\sqrt\varepsilon}$$

[t] $\tfrac h2|f''|$ : troncamento: cala quando il passo si accorcia
[a] $\tfrac{2\varepsilon}h|f|$ : arrotondamento: diviso per un passo minuscolo diventa enorme
[m] $h\approx\sqrt\varepsilon$ : il fondo della valle, attorno a $10^{-8}$
:::

Con lo stesso ragionamento si giudica ogni formula alle differenze.

| Formula | Troncamento | Passo migliore |
|---|---|---|
| $\tfrac{f(x+h)-f(x)}h$ | $\tfrac h2f''$ | circa $10^{-8}$ |
| $\tfrac{f(x+h)-f(x-h)}{2h}$ | $\tfrac{h^2}6f'''$ | circa $10^{-5}$ |
| $\tfrac{f(x+h)-2f(x)+f(x-h)}{h^2}$ | $\tfrac{h^2}{12}f^{(4)}$ | circa $10^{-4}$ |

L'ultima approssima la derivata seconda ed è il mattone con cui si simulano onde, calore e vibrazioni.

In fisica il secondo ordine ha un nome proprio: **oscillatore armonico**. Se un'energia potenziale $V(x)$ ha un minimo in $x_0$, il termine lineare è zero e $V(x)\approx V(x_0)+\tfrac12V''(x_0)(x-x_0)^2$. È l'energia di una molla con costante $k=V''(x_0)$. Un pendolo, una corda, un ponte, due atomi legati: vicino all'equilibrio sono tutti molle, qualunque sia la legge esatta. Per questo la stessa equazione torna in ogni capitolo di fisica, e per questo il pendolo misura il tempo: finché l'arco è piccolo, il periodo dipende soltanto dalla lunghezza e dalla gravità.

::: approfondimento Cancellazione numerica
Chiedere a un calcolatore $\tfrac{1-\cos x}{x^2}$ con $x=10^{-8}$ dà zero, mentre il valore giusto è $\tfrac12$. Il coseno differisce da $1$ di $5\cdot10^{-17}$, meno della più piccola differenza rappresentabile, e viene arrotondato a $1$ esatto. Le cifre utili muoiono nella sottrazione: è la **cancellazione**. Il rimedio è riscrivere la stessa quantità in una forma senza sottrazioni, $\tfrac{2\sin^2(x/2)}{x^2}$, che dà $0{,}5$. Per lo stesso motivo le librerie offrono una funzione apposita per $e^x-1$ e una per $\ln(1+x)$: vicino a zero usano lo sviluppo e saltano la sottrazione. Due formule uguali per un matematico possono essere molto diverse per una macchina.
:::

## Le dimostrazioni {#dimostrazione}

**La differenza centrale.** $f(x\pm h)=f(x)\pm hf'(x)+\tfrac{h^2}2f''(x)\pm\tfrac{h^3}6f'''(x)+o(h^3)$. Sottraendo, i termini senza doppio segno si cancellano: $f(x+h)-f(x-h)=2hf'(x)+\tfrac{h^3}3f'''(x)+o(h^3)$. Si divide per $2h$. $\square$

**Il passo migliore.** L'errore totale è al massimo $e(h)=\tfrac{A}2h+\tfrac{2B\varepsilon}h$, con $A=|f''|$ e $B=|f|$. $e'(h)=\tfrac A2-\tfrac{2B\varepsilon}{h^2}=0$ dà $h=2\sqrt{\tfrac{B\varepsilon}A}$: se $A$ e $B$ sono simili, è dell'ordine di $\sqrt\varepsilon=10^{-8}$, e l'errore minimo ha la stessa grandezza. Metà delle sedici cifre è il prezzo della derivata. $\square$

## Esempi svolti {#esempi}

::: esempio Distanza dell'orizzonte
Da un'altezza $h$ sul mare, a che distanza si vede l'orizzonte? Il raggio della Terra è $R=6371$ km.

**La formula esatta.** Il raggio visivo è tangente alla sfera: $d=\sqrt{(R+h)^2-R^2}=\sqrt{2Rh+h^2}$.

**Lo sviluppo.** $d=\sqrt{2Rh}\,\sqrt{1+\tfrac h{2R}}\approx\sqrt{2Rh}\left(1+\tfrac h{4R}\right)$: il secondo fattore è uno a meno di un milionesimo, per una persona in piedi.

**I numeri.** Con gli occhi a $1{,}7$ m, $4{,}7$ km. Da un faro di $100$ m, $36$ km. Da un aereo a $10$ km, $357$ km, e la correzione conta soltanto $140$ metri.
:::

::: esempio Approssimazione armonica di un potenziale
Due atomi di argon a distanza $r$ hanno energia $V(r)=4\left(\tfrac1{r^{12}}-\tfrac1{r^6}\right)$, in unità adatte. Quale molla li descrive vicino all'equilibrio?

**L'equilibrio.** $V'(r)=4\left(-\tfrac{12}{r^{13}}+\tfrac6{r^7}\right)=0$ dà $r_0^6=2$, $r_0\approx1{,}122$, con $V(r_0)=-1$.

**La costante.** $V''(r)=4\left(\tfrac{156}{r^{14}}-\tfrac{42}{r^8}\right)$; in $r_0$ vale $\tfrac{72}{\sqrt[3]2}\approx57{,}1$.

**Fin dove vale.** Allungando il legame del $2\%$ l'energia vera è $-0{,}987$, quella della molla $-0{,}986$. Al $5\%$ sono $-0{,}936$ e $-0{,}910$: gli atomi si lasciano allontanare più volentieri di una molla, ed è per questo che i solidi, scaldandosi, si dilatano.
:::

Il programma misura i due errori scendendo con il passo.

```python La valle dell'errore
from math import cos, sin

print("     h     in avanti   centrale")
for k in (1, 2, 4, 5, 6, 8, 10, 12):
    h = 10.0 ** -k
    avanti = (sin(1 + h) - sin(1)) / h
    centrale = (sin(1 + h) - sin(1 - h)) / (2 * h)
    print(f"1e-{k:02}  {abs(avanti - cos(1)):10.0e} {abs(centrale - cos(1)):10.0e}")
>>> uscita
     h     in avanti   centrale
1e-01       4e-02      9e-04
1e-02       4e-03      9e-06
1e-04       4e-05      9e-10
1e-05       4e-06      1e-11
1e-06       4e-07      3e-11
1e-08       3e-09      3e-09
1e-10       6e-08      6e-08
1e-12       4e-05      1e-05
```

La differenza centrale tocca il suo fondo a $h=10^{-5}$ con undici cifre buone; quella in avanti arriva al suo a $h=10^{-8}$, con otto. Oltre il fondo i due metodi perdono terreno insieme, e nessuna formula può restituire le cifre che la sottrazione ha già cancellato.

## Gli errori tipici {#errori}

::: errore Riduzione indefinita del passo
In matematica il limite è per $h\to0$; in un calcolatore l'errore di arrotondamento cresce come $\tfrac1h$. Il passo si sceglie, e di solito è fra $10^{-5}$ e $10^{-8}$.
:::

::: errore Approssimazione usata fuori dal suo dominio
$\sin\theta\approx\theta$ regge per un pendolo che oscilla di dieci gradi. Per una giostra che arriva a novanta il periodo vero è più lungo del $18\%$.
:::

::: errore Confusione fra ordine e precisione
Un metodo di ordine $2$ batte uno di ordine $1$ quando $h$ è piccolo. Con un passo grande, su una funzione che oscilla in fretta, può sbagliare di più.
:::

## Esercizi {#esercizi}

::: esercizio Differenza centrale per il logaritmo [base]
Con $\ln2{,}1=0{,}741937$ e $\ln1{,}9=0{,}641854$ stima la derivata del logaritmo in $2$. Prevedi l'errore con la tabella.
>>> soluzione
**La stima.** $\tfrac{0{,}741937-0{,}641854}{0{,}2}=0{,}500415$.
---
**L'errore previsto.** $f'''=\tfrac2{x^3}=\tfrac14$, quindi $\tfrac{0{,}01}6\cdot\tfrac14=0{,}000417$. Il valore vero è $\tfrac12$: torna.
:::

::: esercizio Regola del settanta [base]
Un capitale cresce del $r\%$ l'anno. Usa $\ln(1+x)\approx x$ per mostrare che raddoppia in circa $\tfrac{70}r$ anni. Quanto sbaglia la regola al $2\%$ e al $10\%$?
>>> soluzione
**L'equazione.** $\left(1+\tfrac r{100}\right)^n=2$ dà $n=\tfrac{\ln2}{\ln(1+r/100)}\approx\tfrac{0{,}693}{r/100}=\tfrac{69{,}3}r$.
---
**I confronti.** Al $2\%$: $35$ contro $35{,}0$. Al $10\%$: $7$ contro $7{,}27$, perché $\ln1{,}1=0{,}0953$ è più piccolo di $0{,}1$.
:::

::: esercizio Accelerazione da posizioni misurate [medio]
Un'auto viene ripresa ogni mezzo secondo: posizioni $10{,}0$, $16{,}2$, $23{,}4$ metri. Stima velocità e accelerazione nell'istante centrale. Se ogni posizione ha un'incertezza di $5$ cm, quanto è affidabile l'accelerazione?
>>> soluzione
**La velocità.** $\tfrac{23{,}4-10{,}0}{1}=13{,}4$ m/s.
---
**L'accelerazione.** $\tfrac{23{,}4-32{,}4+10{,}0}{0{,}25}=4{,}0$ m/s².
---
**L'incertezza.** Nel caso peggiore il numeratore sbaglia di $4\cdot0{,}05=0{,}2$ m, e l'accelerazione di $0{,}8$ m/s². Per la velocità l'errore è al massimo $0{,}1$ m/s. Derivare due volte amplifica il rumore dei dati.
:::

::: esercizio Riscrittura di una differenza di radici [medio]
Per $x$ grande $\sqrt{x+1}-\sqrt x$ perde cifre. Riscrivila senza sottrazioni e trova come va a zero.
>>> soluzione
**La forma sicura.** Moltiplicando e dividendo per la somma: $\tfrac1{\sqrt{x+1}+\sqrt x}$.
---
**Lo sviluppo.** $\sqrt x\left(\sqrt{1+\tfrac1x}-1\right)\approx\sqrt x\cdot\tfrac1{2x}=\tfrac1{2\sqrt x}$.
---
**Un esempio.** Per $x=10^{16}$ il valore è $5\cdot10^{-9}$; la sottrazione diretta dà zero, perché $10^{16}+1$ e $10^{16}$ hanno la stessa scrittura nella macchina.
:::

::: esercizio Estrapolazione di Richardson [avanzato]
Sia $D(h)$ la differenza centrale. Mostra che $\dfrac{4D(h/2)-D(h)}3$ ha errore dell'ordine di $h^4$. Prova con $\sin$ in $1$ e $h=0{,}1$.
>>> soluzione
**Lo sviluppo.** $D(h)=f'+ah^2+bh^4+\dots$ con $a=\tfrac{f'''}6$: le potenze dispari mancano per simmetria.
---
**La combinazione.** $4D(h/2)=4f'+ah^2+\tfrac b4h^4$. Sottraendo $D(h)$ il termine in $h^2$ sparisce: resta $3f'-\tfrac34bh^4$.
---
**La prova.** Gli errori di $D(0{,}1)$ e $D(0{,}05)$ sono $9{,}0\cdot10^{-4}$ e $2{,}3\cdot10^{-4}$; quello della combinazione è $1{,}1\cdot10^{-7}$. Si chiama estrapolazione di Richardson, e si applica a ogni metodo di cui si conosce la forma dell'errore.
:::

## Hai capito? {#domande}

::: domanda Errore totale in funzione del passo
Riducendo $h$ da $10^{-9}$ a $10^{-11}$ l'errore di una derivata numerica in avanti aumenta. Quale errore domina?
( ) Il troncamento. | Quello è proporzionale a $h$ e diminuisce.
(x) L'arrotondamento. | La sottrazione lascia poche cifre, e dividere per $h$ ne ingrandisce l'errore.
( ) Un errore di programmazione. | Il comportamento è previsto: viene dal numero finito di cifre.
:::

::: domanda Universalità dell'approssimazione armonica
Vicino a un punto di equilibrio stabile l'energia si approssima con una parabola perché:
( ) Le forze in natura sono lineari. | Quasi nessuna lo è, lontano dall'equilibrio.
(x) In un minimo il termine lineare è zero e il primo che resta è quadratico. | È lo sviluppo di Taylor nel punto in cui $V'=0$ e $V''>0$.
( ) L'attrito rende trascurabili gli altri termini. | L'approssimazione vale anche senza attrito.
:::

::: domanda Ordine del metodo e riduzione dell'errore
Un metodo ha errore $h$, un altro $h^2$, con costanti simili. Dimezzando il passo:
( ) Entrambi gli errori si dimezzano. | Vale per il primo.
(x) Il primo errore si divide per $2$, il secondo per $4$. | L'ordine è l'esponente con cui l'errore segue il passo.
( ) Il secondo metodo costa quattro volte tanto. | Il costo dipende dal numero di valutazioni, qui uguale per entrambi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Lo sviluppo dice l'ordine di un metodo numerico; la macchina mette un limite dal basso.
- Una differenza simmetrica cancella un termine e regala un ordine.
- Vicino a un minimo ogni energia è una molla.
- Le sottrazioni fra numeri quasi uguali si riscrivono.
:::

**Prima di questa lezione**: [Calcolo con gli sviluppi](unit:formula-di-taylor-3).

**Dopo questa lezione**: [Integrale definito](unit:integrali-propri-e-impropri-1).

**Per approfondire**: N. J. Higham, *Accuracy and Stability of Numerical Algorithms*, il primo capitolo; R. P. Feynman, R. B. Leighton e M. Sands, *La fisica di Feynman*, volume 1, il capitolo 21.
