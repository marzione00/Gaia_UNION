---
unit: serie-di-potenze-e-di-fourier-1
titolo: Serie di potenze
sottotitolo: Un polinomio che continua senza fine, e la zona in cui ha senso
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Serie del logaritmo e calcolo di Newton
Nel 1665 Cambridge chiuse per la peste e Isaac Newton, ventiduenne, tornò in campagna. Fra le carte di quei mesi c'è un calcolo di $\ln1{,}1$ con più di cinquanta cifre decimali, fatto sommando $0{,}1-\tfrac{0{,}1^2}2+\tfrac{0{,}1^3}3-\dots$ Ogni termine aggiunge circa una cifra. Con lo stesso metodo $\ln2$ richiederebbe un migliaio di termini per averne tre, e $\ln3$ sfuggirebbe del tutto. Che cosa distingue questi tre casi?
:::

Un polinomio di Taylor si ferma a un grado e sbaglia un poco. Se si lascia crescere il grado senza fine si ottiene una **serie di potenze**: per ogni $x$ è una serie numerica, e quindi può convergere oppure no. Dove converge definisce una funzione, che si deriva, si integra e si calcola come un polinomio. Questa lezione cerca il confine della zona buona e mostra quanto si può fare standoci dentro.

## L'idea in parole {#idea}

::: idea La serie geometrica, con pesi variabili
$1+x+x^2+x^3+\dots$ converge a $\tfrac1{1-x}$ quando $|x|<1$, perché ogni termine è una frazione fissa del precedente. In una serie di potenze qualunque i coefficienti cambiano, e resta vero lo stesso fatto: vicino al centro le potenze schiacciano i coefficienti, lontano vengono travolte da loro.
:::

Si pensi a una stazione radio. Attorno al trasmettitore il segnale è nitido; allontanandosi si arriva a un cerchio oltre il quale si riceve soltanto rumore. Il centro della serie è il trasmettitore e il raggio della zona buona si chiama **raggio di convergenza**. Ci sono emittenti che coprono tutto il mondo, come l'esponenziale, e altre che si sentono soltanto in un quartiere.

Il raggio è una proprietà della funzione oltre che della formula. $\tfrac1{1-x}$ esplode in $1$, e nessuna serie con centro in $0$ può superare quel punto: il raggio è la distanza dal primo guasto. Spostando il centro in $-2$ il guasto dista $3$, e il raggio diventa $3$.

L'analogia ha due limiti.

- Una radio si affievolisce a poco a poco. Una serie di potenze ha un confine netto: dentro converge, fuori diverge.
- Sul confine esatto, nei due punti a distanza uguale al raggio, può succedere qualunque cosa, e va controllato caso per caso.

## L'esperimento guidato {#esperimento}

::: previsione Serie usata fuori dal raggio di convergenza
Si approssima $\ln3=1{,}0986$ mettendo $x=2$ in $x-\tfrac{x^2}2+\tfrac{x^3}3-\dots$ Che cosa succede aggiungendo termini?
( ) la stima migliora sempre, anche se lentamente
( ) si ferma vicino a un valore sbagliato
(x) oscilla sempre più lontano
>>> esito
I termini sono $\tfrac{2^n}n$ con segno alterno: $2$, $2$, $2{,}7$, $4$, $6{,}4$, $10{,}7$… Crescono, e le somme rimbalzano sempre più in alto e più in basso: $2$; $0$; $2{,}7$; $-1{,}3$; $5{,}1$; $-5{,}6$. Oltre il raggio ogni termine in più peggiora le cose.
:::

::: laboratorio funzioni
{"vista":"taylor","f":"ln(1+x)","x":[-0.95,2.5],"y":[-3,3],"c":0,"grado":4,"punto":0.5,"scelte":[{"nome":"ln(1 + x)","f":"ln(1+x)","x":[-0.95,2.5],"y":[-3,3],"c":0,"grado":4,"punto":0.5},{"nome":"1/(1 − x)","f":"1/(1-x)","x":[-2.5,0.9],"y":[-2,6],"c":0,"grado":4,"punto":-0.5},{"nome":"1/(1 − x), centro −1","f":"1/(1-x)","x":[-3.5,0.9],"y":[-2,6],"c":-1,"grado":4,"punto":-2},{"nome":"eˣ","f":"exp(x)","x":[-4,3],"y":[-3,12],"c":0,"grado":4,"punto":-2}]}
---
Aumenta il grado e guarda dove il polinomio si stacca dalla curva. Per il logaritmo il distacco si ferma attorno a $x=1$. Poi confronta $\tfrac1{1-x}$ con i due centri: di quanto si allarga la zona buona spostandosi in $-1$?
:::

Con centro $0$ la zona buona di $\tfrac1{1-x}$ è $(-1,1)$, con centro $-1$ è $(-3,1)$: il bordo destro resta fermo sul guasto, quello sinistro si allontana. L'esponenziale non ha guasti e i polinomi continuano a inseguirla, un grado dopo l'altro, a qualunque distanza.

## Il formalismo {#formalismo}

::: definizione Serie di potenze
Una **serie di potenze** di centro $c$ è $\sum_{n=0}^\infty a_n(x-c)^n$. Il suo **raggio di convergenza** $R$ è il numero, eventualmente $0$ o infinito, per cui la serie converge quando $|x-c|<R$ e diverge quando $|x-c|>R$.
:::

::: lettura Dentro e fuori dal raggio
{"w":412,"h":250,"items":[{"t":"rect","p":[54,16,236,226],"c":"body","parte":"r"},{"t":"line","p":[12.7,150,402.1,150],"c":"muted","w":1.4},{"t":"line","p":[290,17.4,290,241.0],"c":"force2","w":2,"dash":true,"parte":"r"},{"t":"line","p":[54,17.4,54,241.0],"c":"force2","w":2,"dash":true,"parte":"r"},{"t":"poly","pts":[[68.2,227.7],[71.9,223.5],[75.6,219.3],[79.3,215.4],[82.9,211.5],[86.6,207.8],[90.3,204.2],[94.0,200.7],[97.7,197.3],[101.4,194.1],[105.1,191.0],[108.8,187.9],[112.5,185.0],[116.2,182.2],[119.9,179.5],[123.6,176.9],[127.3,174.4],[131.0,171.9],[134.7,169.6],[138.4,167.3],[142.1,165.1],[145.8,163.0],[149.5,161.0],[153.2,159.0],[156.9,157.1],[160.6,155.3],[164.3,153.5],[168.0,151.8],[171.7,150.1],[175.4,148.5],[179.1,147.0],[182.8,145.5],[186.5,144.0],[190.2,142.5],[193.9,141.1],[197.6,139.8],[201.3,138.4],[205.0,137.1],[208.7,135.8],[212.4,134.6],[216.1,133.3],[219.8,132.1],[223.4,130.8],[227.1,129.6],[230.8,128.4],[234.5,127.2],[238.2,125.9],[241.9,124.7],[245.6,123.5],[249.3,122.2],[253.0,120.9],[256.7,119.7],[260.4,118.3],[264.1,117.0],[267.8,115.6],[271.5,114.2],[275.2,112.8],[278.9,111.3],[282.6,109.8],[286.3,108.3],[290.0,106.7]],"c":"force3","w":2,"parte":"r"},{"t":"poly","pts":[[290.0,106.7],[291.1,106.2],[292.3,105.7],[293.4,105.1],[294.6,104.6],[295.7,104.1],[296.8,103.6],[298.0,103.0],[299.1,102.5],[300.3,101.9],[301.4,101.4],[302.5,100.8],[303.7,100.3],[304.8,99.7],[306.0,99.1],[307.1,98.5],[308.3,97.9],[309.4,97.3],[310.5,96.7],[311.7,96.1],[312.8,95.5],[314.0,94.9],[315.1,94.3],[316.2,93.6],[317.4,93.0],[318.5,92.3],[319.7,91.7],[320.8,91.0],[321.9,90.3],[323.1,89.7],[324.2,89.0],[325.4,88.3],[326.5,87.6],[327.6,86.9],[328.8,86.2],[329.9,85.4],[331.1,84.7],[332.2,83.9],[333.3,83.2],[334.5,82.4],[335.6,81.7],[336.8,80.9],[337.9,80.1],[339.0,79.3],[340.2,78.5],[341.3,77.7],[342.5,76.9],[343.6,76.0],[344.8,75.2],[345.9,74.4],[347.0,73.5],[348.2,72.6],[349.3,71.8],[350.5,70.9],[351.6,70.0],[352.7,69.1],[353.9,68.1],[355.0,67.2],[356.2,66.3],[357.3,65.3],[358.4,64.4]],"c":"force3","w":2.6,"parte":"o"},{"t":"text","p":[363.4,69.4],"s":"n = 3","size":14,"c":"force3","a":"start","parte":"o"},{"t":"poly","pts":[[68.2,235.5],[71.9,230.2],[75.6,225.1],[79.3,220.3],[82.9,215.7],[86.6,211.3],[90.3,207.2],[94.0,203.2],[97.7,199.4],[101.4,195.8],[105.1,192.3],[108.8,189.0],[112.5,185.9],[116.2,182.9],[119.9,180.0],[123.6,177.3],[127.3,174.6],[131.0,172.1],[134.7,169.7],[138.4,167.4],[142.1,165.2],[145.8,163.0],[149.5,161.0],[153.2,159.0],[156.9,157.1],[160.6,155.3],[164.3,153.5],[168.0,151.8],[171.7,150.1],[175.4,148.5],[179.1,147.0],[182.8,145.5],[186.5,144.0],[190.2,142.6],[193.9,141.2],[197.6,139.8],[201.3,138.5],[205.0,137.2],[208.7,136.0],[212.4,134.7],[216.1,133.6],[219.8,132.4],[223.4,131.3],[227.1,130.2],[230.8,129.2],[234.5,128.2],[238.2,127.2],[241.9,126.3],[245.6,125.4],[249.3,124.6],[253.0,123.8],[256.7,123.1],[260.4,122.4],[264.1,121.8],[267.8,121.3],[271.5,120.8],[275.2,120.4],[278.9,120.1],[282.6,119.9],[286.3,119.7],[290.0,119.7]],"c":"force4","w":2,"parte":"r"},{"t":"poly","pts":[[290.0,119.7],[291.1,119.7],[292.3,119.7],[293.4,119.7],[294.6,119.7],[295.7,119.8],[296.8,119.8],[298.0,119.9],[299.1,120.0],[300.3,120.1],[301.4,120.2],[302.5,120.3],[303.7,120.4],[304.8,120.6],[306.0,120.7],[307.1,120.9],[308.3,121.0],[309.4,121.2],[310.5,121.4],[311.7,121.7],[312.8,121.9],[314.0,122.1],[315.1,122.4],[316.2,122.6],[317.4,122.9],[318.5,123.2],[319.7,123.6],[320.8,123.9],[321.9,124.2],[323.1,124.6],[324.2,125.0],[325.4,125.4],[326.5,125.8],[327.6,126.2],[328.8,126.7],[329.9,127.1],[331.1,127.6],[332.2,128.1],[333.3,128.6],[334.5,129.2],[335.6,129.7],[336.8,130.3],[337.9,130.9],[339.0,131.5],[340.2,132.2],[341.3,132.8],[342.5,133.5],[343.6,134.2],[344.8,134.9],[345.9,135.7],[347.0,136.4],[348.2,137.2],[349.3,138.0],[350.5,138.9],[351.6,139.7],[352.7,140.6],[353.9,141.5],[355.0,142.5],[356.2,143.4],[357.3,144.4],[358.4,145.4]],"c":"force4","w":2.6,"parte":"o"},{"t":"text","p":[363.4,150.4],"s":"n = 4","size":14,"c":"force4","a":"start","parte":"o"},{"t":"poly","pts":[[68.2,252.2],[71.9,243.4],[75.6,235.6],[79.3,228.5],[82.9,222.0],[86.6,216.2],[90.3,210.9],[94.0,206.0],[97.7,201.5],[101.4,197.3],[105.1,193.4],[108.8,189.8],[112.5,186.5],[116.2,183.3],[119.9,180.3],[123.6,177.4],[127.3,174.7],[131.0,172.2],[134.7,169.7],[138.4,167.4],[142.1,165.2],[145.8,163.1],[149.5,161.0],[153.2,159.0],[156.9,157.1],[160.6,155.3],[164.3,153.5],[168.0,151.8],[171.7,150.1],[175.4,148.5],[179.1,147.0],[182.8,145.5],[186.5,144.0],[190.2,142.6],[193.9,141.2],[197.6,139.8],[201.3,138.5],[205.0,137.2],[208.7,135.9],[212.4,134.7],[216.1,133.5],[219.8,132.3],[223.4,131.2],[227.1,130.1],[230.8,129.0],[234.5,127.9],[238.2,126.8],[241.9,125.8],[245.6,124.8],[249.3,123.7],[253.0,122.7],[256.7,121.7],[260.4,120.7],[264.1,119.7],[267.8,118.7],[271.5,117.7],[275.2,116.6],[278.9,115.4],[282.6,114.1],[286.3,112.8],[290.0,111.2]],"c":"force","w":2,"parte":"r"},{"t":"poly","pts":[[290.0,111.2],[290.8,110.9],[291.6,110.5],[292.4,110.1],[293.2,109.7],[294.0,109.3],[294.8,108.9],[295.6,108.5],[296.5,108.0],[297.3,107.6],[298.1,107.1],[298.9,106.6],[299.7,106.1],[300.5,105.6],[301.3,105.0],[302.1,104.5],[302.9,103.9],[303.7,103.3],[304.5,102.6],[305.3,102.0],[306.1,101.3],[306.9,100.6],[307.7,99.9],[308.5,99.1],[309.4,98.3],[310.2,97.5],[311.0,96.6],[311.8,95.7],[312.6,94.8],[313.4,93.8],[314.2,92.8],[315.0,91.8],[315.8,90.7],[316.6,89.6],[317.4,88.4],[318.2,87.2],[319.0,85.9],[319.8,84.5],[320.6,83.2],[321.4,81.7],[322.3,80.2],[323.1,78.7],[323.9,77.0],[324.7,75.3],[325.5,73.6],[326.3,71.7],[327.1,69.8],[327.9,67.8],[328.7,65.8],[329.5,63.6],[330.3,61.4],[331.1,59.0],[331.9,56.6],[332.7,54.1],[333.5,51.4],[334.3,48.7],[335.2,45.8],[336.0,42.9],[336.8,39.8],[337.6,36.6],[338.4,33.3]],"c":"force","w":2.6,"parte":"o"},{"t":"text","p":[343.4,49.3],"s":"n = 9","size":14,"c":"force","a":"start","parte":"o"},{"t":"poly","pts":[[74.1,242.1],[79.4,229.8],[84.8,219.8],[90.2,211.5],[95.5,204.3],[100.9,198.0],[106.3,192.3],[111.6,187.3],[117.0,182.6],[122.4,178.4],[127.8,174.4],[133.1,170.8],[138.5,167.4],[143.9,164.2],[149.2,161.2],[154.6,158.3],[160.0,155.6],[165.3,153.0],[170.7,150.6],[176.1,148.2],[181.4,146.0],[186.8,143.9],[192.2,141.8],[197.5,139.8],[202.9,137.9],[208.3,136.1],[213.7,134.3],[219.0,132.6],[224.4,130.9],[229.8,129.3],[235.1,127.7],[240.5,126.2],[245.9,124.7],[251.2,123.3],[256.6,121.9],[262.0,120.5],[267.3,119.2],[272.7,117.9],[278.1,116.7],[283.5,115.4],[288.8,114.2],[294.2,113.0],[299.6,111.9],[304.9,110.8],[310.3,109.7],[315.7,108.6],[321.0,107.5],[326.4,106.5],[331.8,105.5],[337.1,104.5],[342.5,103.5],[347.9,102.6],[353.2,101.6],[358.6,100.7],[364.0,99.8],[369.4,98.9],[374.7,98.0],[380.1,97.1],[385.5,96.3],[390.8,95.5],[396.2,94.6]],"c":"ax","w":3.2},{"t":"circle","p":[172,150,5.5],"c":"accent","parte":"c"},{"t":"text","p":[159,170],"s":"0","size":16,"c":"accent","parte":"c"},{"t":"text","p":[302,170],"s":"1","size":16,"c":"force2","parte":"r"},{"t":"text","p":[37,170],"s":"−1","size":16,"c":"force2","parte":"r"},{"t":"text","p":[172,40.8],"s":"converge","size":15,"c":"force2","parte":"r"},{"t":"text","p":[349.0,233.2],"s":"diverge","size":15,"c":"force","parte":"o"}]}
---
$$\ln(1+x)=\sum_{n=1}^\infty\frac{(-1)^{n+1}}n\,(x-\parte{c}{0})^n\qquad\parte{r}{|x|<1}\qquad\parte{o}{|x|>1}$$

[c] $0$ : il centro: lì tutti i polinomi coincidono con la funzione
[r] $|x|<1$ : la zona buona: ogni grado in più avvicina
[o] $|x|>1$ : fuori: ogni grado in più allontana
:::

Quasi tutte le serie utili discendono da tre.

| Funzione | Serie | Raggio |
|---|---|---|
| $\tfrac1{1-x}$ | $1+x+x^2+x^3+\dots$ | $1$ |
| $e^x$ | $1+x+\tfrac{x^2}{2!}+\tfrac{x^3}{3!}+\dots$ | infinito |
| $(1+x)^\alpha$ | $1+\alpha x+\tfrac{\alpha(\alpha-1)}{2!}x^2+\dots$ | $1$, se $\alpha$ non è intero positivo |

Dalle tre si ottengono le altre con operazioni permesse dentro il raggio.

::: legge Derivazione e integrazione termine a termine
Se $f(x)=\sum a_nx^n$ ha raggio $R$, dentro il raggio $f$ è derivabile e

$$f'(x)=\sum_{n\ge1}n\,a_nx^{n-1},\qquad\int_0^xf(t)\,dt=\sum_{n\ge0}\frac{a_n}{n+1}x^{n+1}.$$

Le due nuove serie hanno lo stesso raggio $R$.
:::

Esempi di discendenza. Mettendo $-x$ al posto di $x$ nella prima e integrando si ha $\ln(1+x)$. Mettendo $-x^2$ e integrando si ha

$$\arctan x=x-\frac{x^3}3+\frac{x^5}5-\frac{x^7}7+\dots$$

Derivando $\tfrac1{1-x}$ si ha $\tfrac1{(1-x)^2}=1+2x+3x^2+\dots$ Nessuna derivata successiva è stata calcolata nel centro: le serie si costruiscono a pezzi, come i polinomi della stazione precedente.

La serie si può leggere anche come una definizione. Per una funzione senza nome, come l'area sotto $e^{-x^2}$, la serie $x-\tfrac{x^3}3+\tfrac{x^5}{10}-\tfrac{x^7}{42}+\dots$ è la sua scheda completa: con quella si calcola il valore in ogni punto, si derivano le proprietà, si scrive il programma. Molte funzioni della fisica matematica sono nate così, come soluzioni di un'equazione scritte in potenze.

::: approfondimento Funzioni generatrici
Una serie di potenze può anche servire da armadio: i coefficienti sono i cassetti e $x$ è soltanto un'etichetta che li tiene in ordine. Si mettano i numeri di Fibonacci, $0,1,1,2,3,5,8,\dots$, come coefficienti di $F(x)=x+x^2+2x^3+3x^4+5x^5+\dots$ La regola «ognuno è la somma dei due precedenti» diventa $F(x)=x+xF(x)+x^2F(x)$, e quindi $F(x)=\tfrac x{1-x-x^2}$. L'infinità dei conigli sta in una frazione. Mettendo $x=\tfrac1{10}$ si legge $\tfrac{10}{89}=0{,}1123595\dots$: le prime cifre sono $1,1,2,3,5$, poi i riporti confondono la fila. Il raggio di questa serie è $0{,}618$, l'inverso del rapporto aureo, perché il rapporto fra un numero e il precedente tende a $1{,}618$. Queste serie, dette funzioni generatrici, contano alberi, parole e strade nelle lezioni di matematica discreta.
:::

## Le dimostrazioni {#dimostrazione}

**Il logaritmo, compreso il bordo.** La somma geometrica finita dà, per ogni $t\neq-1$,

$$\frac1{1+t}=1-t+t^2-\dots+(-1)^{n-1}t^{n-1}+\frac{(-1)^nt^n}{1+t}.$$

Integrando fra $0$ e $x$, con $0\le x\le1$, si ottiene $\ln(1+x)=x-\tfrac{x^2}2+\dots+(-1)^{n-1}\tfrac{x^n}n+r_n$, dove

$$|r_n|=\int_0^x\frac{t^n}{1+t}\,dt\le\int_0^xt^n\,dt=\frac{x^{n+1}}{n+1}.$$

Il resto tende a zero per ogni $x$ fra $0$ e $1$, estremi inclusi. In particolare $\ln2=1-\tfrac12+\tfrac13-\tfrac14+\dots$, con un errore dell'ordine di $\tfrac1n$: per questo è così lenta. Per $x=0{,}1$ l'errore è sotto $\tfrac{10^{-n-1}}{n+1}$, e si guadagna più di una cifra a ogni passo. $\square$

## Esempi svolti {#esempi}

::: esempio Formula di Machin per $\pi$
La serie dell'arcotangente in $x=1$ dà $\tfrac\pi4=1-\tfrac13+\tfrac15-\dots$, lentissima. John Machin nel 1706 usò $\tfrac\pi4=4\arctan\tfrac15-\arctan\tfrac1{239}$. Quanto rende?

**I due pezzi.** Cinque termini per $\tfrac15$, due per $\tfrac1{239}$: gli argomenti sono piccoli e le potenze crollano.

**Il risultato.** $3{,}14159268$, con errore $3\cdot10^{-8}$. La serie in $x=1$ con sette termini sbaglia già alla prima decimale.

**La lezione.** La stessa funzione, calcolata più vicino al centro, costa milioni di volte meno. Machin ottenne cento decimali con la penna.
:::

::: esempio Integrale di $\tfrac{\sin x}{x}$
Calcolare $\int_0^1\tfrac{\sin x}x\,dx$.

**La serie.** $\tfrac{\sin x}x=1-\tfrac{x^2}{3!}+\tfrac{x^4}{5!}-\tfrac{x^6}{7!}+\dots$, valida ovunque.

**L'integrale.** $1-\tfrac1{3\cdot3!}+\tfrac1{5\cdot5!}-\tfrac1{7\cdot7!}=1-\tfrac1{18}+\tfrac1{600}-\tfrac1{35280}=0{,}946083$.

**L'errore.** La serie ha segni alterni e termini che calano: l'errore è più piccolo del primo termine omesso, $\tfrac1{9\cdot9!}=3\cdot10^{-7}$.
:::

::: esempio Serie dell'energia relativistica
In relatività l'energia di una massa $m$ con velocità $v$ è $E=\tfrac{mc^2}{\sqrt{1-v^2/c^2}}$. Che cosa resta a velocità ordinarie?

**La serie.** Il binomio con $\alpha=-\tfrac12$ dà $(1-u)^{-1/2}=1+\tfrac u2+\tfrac38u^2+\dots$, per $|u|<1$. Qui $u=\tfrac{v^2}{c^2}$, e il raggio $1$ dice che la formula vale per ogni velocità sotto quella della luce.

**I termini.** $E=mc^2+\tfrac12mv^2+\tfrac38\tfrac{mv^4}{c^2}+\dots$ Il primo è l'energia a riposo, il secondo l'energia cinetica della fisica classica, il terzo la prima correzione.

**Quanto pesa.** Il terzo diviso il secondo è $\tfrac34\tfrac{v^2}{c^2}$. Per un satellite a $7{,}7$ km/s vale $5\cdot10^{-10}$; per un elettrone a un decimo della velocità della luce, lo $0{,}75\%$, ed è già misurabile.
:::

Il programma rifà il conto di Newton con cinquanta cifre, contando i termini, e poi prova con $x=0{,}9$.

```python Il logaritmo di Newton
from decimal import Decimal as D, getcontext

getcontext().prec = 60

def logaritmo(x):
    somma, potenza, n = D(0), D(1), 0
    while True:
        n += 1
        potenza *= x
        termine = potenza / n
        if termine < D(10) ** -51:
            return somma, n - 1
        somma += termine if n % 2 else -termine

for x in ("0.1", "0.9"):
    valore, quanti = logaritmo(D(x))
    print(f"ln(1 + {x}) con {quanti} termini:")
    print(" ", str(valore)[:52])
>>> uscita
ln(1 + 0.1) con 49 termini:
  0.09531017980432486004395212328076509222060536530864
ln(1 + 0.9) con 1048 termini:
  0.64185388617239477599103597720348932963627777267035
```

Una cinquantina di termini vicino al centro, più di mille vicino al bordo, per le stesse cinquanta cifre.

## Gli errori tipici {#errori}

::: errore Somma assegnata a una serie divergente
Con $x=2$ in $1+x+x^2+\dots=\tfrac1{1-x}$ si leggerebbe $1+2+4+8+\dots=-1$. La frazione ha senso in $2$, la serie no: l'uguaglianza vale dove vale la serie.
:::

::: errore Raggio non aggiornato dopo una sostituzione
In $\tfrac1{1-3x}=\sum3^nx^n$ la condizione è $|3x|<1$, quindi il raggio è $\tfrac13$. Sostituendo si trasforma anche la disuguaglianza.
:::

::: errore Serie ritenuta inutile fuori dal raggio
Si può quasi sempre riportare il punto dentro. Per $\ln3$ si scrive $\ln3=-\ln\tfrac13=-2\ln\tfrac1{\sqrt3}$, oppure si usa $\ln\tfrac{1+y}{1-y}$ con $y=\tfrac12$, che converge bene.
:::

## Esercizi {#esercizi}

::: esercizio Serie ottenute per sostituzione [base]
Scrivi i primi quattro termini e il raggio di $\tfrac1{1+3x}$, $e^{-2x}$, $\tfrac x{1-x^2}$.
>>> soluzione
**La prima.** $1-3x+9x^2-27x^3$, con $R=\tfrac13$.
---
**La seconda.** $1-2x+2x^2-\tfrac43x^3$, con raggio infinito.
---
**La terza.** $x+x^3+x^5+x^7$, con $R=1$.
:::

::: esercizio Numero di termini per una precisione assegnata [base]
Quanti termini di $x-\tfrac{x^2}2+\tfrac{x^3}3-\dots$ bastano per $\ln1{,}2$ con errore sotto $10^{-5}$?
>>> soluzione
**Il tetto.** $\tfrac{0{,}2^{n+1}}{n+1}$: per $n=5$ vale $1{,}1\cdot10^{-5}$, per $n=6$ vale $1{,}8\cdot10^{-6}$.
---
**Il risultato.** Sei termini garantiscono la precisione: $0{,}182320$, contro $0{,}182322$.
:::

::: esercizio Derivazione della serie geometrica [medio]
Deriva la serie geometrica per trovare $\sum_{n\ge1}n\,x^n$, poi calcola $\tfrac12+\tfrac24+\tfrac38+\tfrac4{16}+\dots$
>>> soluzione
**La derivata.** $\sum n\,x^{n-1}=\tfrac1{(1-x)^2}$.
---
**La serie cercata.** Si moltiplica per $x$: $\sum n\,x^n=\tfrac x{(1-x)^2}$, per $|x|<1$.
---
**Il valore.** In $\tfrac12$: $\tfrac{1/2}{1/4}=2$. È il numero medio di lanci per vedere la prima testa.
:::

::: esercizio Serie accelerata per i logaritmi [medio]
Sottrai le serie di $\ln(1+y)$ e $\ln(1-y)$ e usa il risultato per stimare $\ln2$ con tre termini.
>>> soluzione
**La sottrazione.** $\ln\tfrac{1+y}{1-y}=2\left(y+\tfrac{y^3}3+\tfrac{y^5}5+\dots\right)$: le potenze pari spariscono.
---
**Il punto.** $\tfrac{1+y}{1-y}=2$ per $y=\tfrac13$, ben dentro il raggio.
---
**La stima.** $2\left(\tfrac13+\tfrac1{81}+\tfrac1{1215}\right)=0{,}69300$, contro $0{,}69315$. La serie originale con tre termini dava $0{,}833$.
:::

::: esercizio Formula di Binet [avanzato]
Parti da $F(x)=\tfrac x{1-x-x^2}$ e, con i fratti semplici, trova una formula diretta per il numero di Fibonacci $F_n$.
>>> soluzione
**I fattori.** $1-x-x^2=(1-\varphi x)(1-\psi x)$ con $\varphi=\tfrac{1+\sqrt5}2$ e $\psi=\tfrac{1-\sqrt5}2$.
---
**I fratti.** $F(x)=\tfrac1{\sqrt5}\left(\tfrac1{1-\varphi x}-\tfrac1{1-\psi x}\right)$: a denominatore comune il numeratore è $\tfrac{(\varphi-\psi)x}{\sqrt5}=x$.
---
**I coefficienti.** Due serie geometriche: $F_n=\tfrac{\varphi^n-\psi^n}{\sqrt5}$. Per $n=10$ dà $55$. Poiché $|\psi|<1$, $F_n$ è l'intero più vicino a $\tfrac{\varphi^n}{\sqrt5}$.
:::

## Hai capito? {#domande}

::: domanda Convergenza da un punto noto
Una serie di potenze di centro $2$ converge in $x=5$. Che cosa si sa di $x=0$?
(x) Converge anche lì. | $5$ dista $3$ dal centro, quindi $R\ge3$, e $0$ dista $2$.
( ) Diverge, perché $0$ sta dall'altra parte. | Conta la distanza dal centro, uguale nei due versi.
( ) Niente di sicuro. | Sarebbe vero per $x=-1$, che sta esattamente a distanza $3$.
:::

::: domanda Raggio di $\tfrac1{5-x}$
Con centro in $0$, la serie di $\tfrac1{5-x}$ ha raggio:
( ) $1$ | È il raggio della geometrica in $x$; qui la quantità piccola è $\tfrac x5$.
(x) $5$ | $\tfrac1{5-x}=\tfrac15\cdot\tfrac1{1-x/5}$, e il guasto sta in $5$.
( ) infinito | La funzione esplode in $5$, e una serie convergente lì sarebbe finita.
:::

::: domanda Operazioni termine a termine
Dentro il raggio di convergenza una serie di potenze si può derivare termine per termine. Il raggio della serie derivata:
( ) Si riduce, perché compaiono i fattori $n$. | $n$ cresce troppo piano per contrastare una potenza.
(x) Resta lo stesso. | La serie si può derivare quante volte si vuole.
( ) Raddoppia. | Il guasto della funzione resta dov'era, e con lui il confine.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una serie di potenze converge entro un raggio attorno al centro e diverge oltre.
- Il raggio arriva fino al primo guasto della funzione.
- Dentro il raggio si deriva e si integra come un polinomio.
- Più il punto è vicino al centro, meno termini servono.
:::

**Prima di questa lezione**: [Resto di Lagrange](unit:formula-di-taylor-2).

**Dopo questa lezione**: [Il raggio di convergenza](unit:serie-di-potenze-e-di-fourier-2).

**Per approfondire**: E. Hairer e G. Wanner, *Analysis by Its History*, il capitolo I; H. S. Wilf, *generatingfunctionology*.
