---
unit: curve-superfici-e-campi-4
titolo: Divergenza, rotore, teorema di Stokes
sottotitolo: Due numeri in ogni punto di un campo, e le leggi della fisica che si scrivono con loro
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Rotazione locale di una corrente
Un fiume scorre dritto, veloce al centro e lento vicino alle rive. Posiamo sull'acqua un piccolo mulinello con quattro pale, libero di girare. Nessun gorgo in vista. Girerà? E se versassimo un colorante, la macchia si allargherebbe o si stringerebbe?
:::

Le due domande chiedono al campo due cose diverse, in un punto solo. Il **rotore** dice quanto il campo fa girare ciò che vi è immerso. La **divergenza** dice quanto il campo si allontana da quel punto, come da una sorgente. Con questi due numeri, e con due teoremi che li legano a ciò che si misura su un bordo, si scrivono il moto dei fluidi, il calore, la gravità e tutto l'elettromagnetismo.

## L'idea in parole {#idea}

::: idea Contare alle porte
Per sapere se dentro un palazzo la gente aumenta basta contare chi entra e chi esce **alle porte**. Se escono più persone di quante ne entrano, dentro c'è una sorgente, oppure il palazzo si sta svuotando. Rimpicciolendo il palazzo fino a un punto, il conto per unità di volume è la divergenza.
:::

Per il rotore si cammina lungo il bordo e si tiene il conto di quanto il campo spinge nel verso del giro. Diviso per l'area, su un cerchio sempre più piccolo, quel conto diventa un numero attaccato al punto: il doppio della velocità con cui girerebbe il mulinello.

In tutti e due i casi ciò che accade **dentro** si legge **sul bordo**. È l'idea del teorema fondamentale del calcolo, che somma una derivata su un intervallo guardando soltanto i due estremi.

Le immagini di palazzi e mulinelli hanno due limiti.

- Rotore e curve sono cose diverse. Un campo con linee diritte può avere rotore, e un campo con linee circolari può averlo nullo: conta come la velocità cambia da una linea a quella vicina.
- Una persona è indivisibile, un fluido ideale no. La divergenza descrive quantità distribuite con continuità, e a scala atomica smette di avere senso.

## L'esperimento guidato {#esperimento}

::: previsione Rotore di un flusso rettilineo
Il campo $\mathbf F=(y,0)$ scorre in orizzontale, tanto più veloce quanto più $y$ è grande. Un mulinello posato in $(0,1)$:
( ) viene trascinato senza girare
(x) viene trascinato e gira in senso orario
( ) resta fermo e gira
>>> esito
La pala in alto è spinta a destra più di quella in basso: il mulinello gira in senso orario. Il rotore è $Q_x-P_y=-1$ in ogni punto, e il segno meno dice proprio questo verso. Le linee di corrente sono tutte diritte.
:::

::: laboratorio campi
{"vista":"vortici","scelte":[{"nome":"fiume dritto","campo":["y","0"],"x":[-3,3],"cy":0,"x0":0,"y0":1,"r":0.8},{"nome":"giostra","campo":["-y","x"],"x":[-3,3],"cy":0,"x0":1,"y0":0.5,"r":0.8},{"nome":"sorgente diffusa","campo":["x","y"],"x":[-3,3],"cy":0,"x0":1,"y0":0.5,"r":0.8},{"nome":"gorgo con un foro al centro","campo":["-y/(x^2+y^2)","x/(x^2+y^2)"],"x":[-3,3],"cy":0,"x0":1.6,"y0":0,"r":0.8},{"nome":"correnti incrociate","campo":["sin(2*y)","cos(2*x)"],"x":[-3,3],"cy":0,"x0":0.8,"y0":0.8,"r":0.6}]}
---
Per ogni campo guarda i due rapporti e i due numeri al centro. Nel «gorgo con un foro al centro» le frecce girano, eppure il cerchio di partenza ha circolazione zero: spostalo finché racchiude il foro. Nelle correnti incrociate stringi il raggio: i rapporti si avvicinano ai valori al centro?
:::

Nel gorgo con il foro la circolazione vale $0$ oppure $2\pi$, e nessun valore intermedio: conta soltanto se il centro è dentro. È il modello di un tornado: attorno, l'aria corre in cerchio senza far girare ciò che trasporta; tutta la rotazione è concentrata nell'occhio.

## Il formalismo {#formalismo}

::: definizione Divergenza e rotore
Per $\mathbf F=(P,Q,R)$ con derivate continue

$$\operatorname{div}\mathbf F=P_x+Q_y+R_z,\qquad\operatorname{rot}\mathbf F=(R_y-Q_z,\;P_z-R_x,\;Q_x-P_y).$$

Nel piano la divergenza è $P_x+Q_y$ e del rotore resta la terza componente. In inglese il rotore si scrive $\operatorname{curl}$.
:::

::: legge Teorema della divergenza e teorema di Stokes
Per un corpo $V$ con superficie $S$ orientata verso l'esterno, e per una superficie $\Sigma$ con bordo $C$,

$$\iint_S\mathbf F\cdot d\mathbf S=\iiint_V\operatorname{div}\mathbf F\,dV,\qquad\oint_C\mathbf F\cdot d\mathbf r=\iint_\Sigma\operatorname{rot}\mathbf F\cdot d\mathbf S.$$
:::

::: lettura Che cosa si misura attorno a un punto
{"w":412,"h":230,"items":[{"t":"poly","pts":[[156.0,104.0],[155.8,99.6],[155.2,95.3],[154.3,91.1],[153.0,86.9],[151.3,82.9],[149.3,79.0],[147.0,75.3],[144.3,71.9],[141.4,68.6],[138.1,65.7],[134.7,63.0],[131.0,60.7],[127.1,58.7],[123.1,57.0],[118.9,55.7],[114.7,54.8],[110.4,54.2],[106.0,54.0],[101.6,54.2],[97.3,54.8],[93.1,55.7],[88.9,57.0],[84.9,58.7],[81.0,60.7],[77.3,63.0],[73.9,65.7],[70.6,68.6],[67.7,71.9],[65.0,75.3],[62.7,79.0],[60.7,82.9],[59.0,86.9],[57.7,91.1],[56.8,95.3],[56.2,99.6],[56.0,104.0],[56.2,108.4],[56.8,112.7],[57.7,116.9],[59.0,121.1],[60.7,125.1],[62.7,129.0],[65.0,132.7],[67.7,136.1],[70.6,139.4],[73.9,142.3],[77.3,145.0],[81.0,147.3],[84.9,149.3],[88.9,151.0],[93.1,152.3],[97.3,153.2],[101.6,153.8],[106.0,154.0],[110.4,153.8],[114.7,153.2],[118.9,152.3],[123.1,151.0],[127.1,149.3],[131.0,147.3],[134.7,145.0],[138.1,142.3],[141.4,139.4],[144.3,136.1],[147.0,132.7],[149.3,129.0],[151.3,125.1],[153.0,121.1],[154.3,116.9],[155.2,112.7],[155.8,108.4],[156.0,104.0]],"close":true,"c":"ax","w":2,"dash":true},{"t":"arrow","p":[152.2,84.9,183.6,71.9],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[125.1,57.8,138.1,26.4],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[86.9,57.8,73.9,26.4],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[59.8,84.9,28.4,71.9],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[59.8,123.1,28.4,136.1],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[86.9,150.2,73.9,181.6],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[125.1,150.2,138.1,181.6],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[152.2,123.1,183.6,136.1],"c":"force","w":3.4,"parte":"d"},{"t":"circle","p":[106,104,5],"c":"accent"},{"t":"poly","pts":[[356.0,104.0],[355.8,99.6],[355.2,95.3],[354.3,91.1],[353.0,86.9],[351.3,82.9],[349.3,79.0],[347.0,75.3],[344.3,71.9],[341.4,68.6],[338.1,65.7],[334.7,63.0],[331.0,60.7],[327.1,58.7],[323.1,57.0],[318.9,55.7],[314.7,54.8],[310.4,54.2],[306.0,54.0],[301.6,54.2],[297.3,54.8],[293.1,55.7],[288.9,57.0],[284.9,58.7],[281.0,60.7],[277.3,63.0],[273.9,65.7],[270.6,68.6],[267.7,71.9],[265.0,75.3],[262.7,79.0],[260.7,82.9],[259.0,86.9],[257.7,91.1],[256.8,95.3],[256.2,99.6],[256.0,104.0],[256.2,108.4],[256.8,112.7],[257.7,116.9],[259.0,121.1],[260.7,125.1],[262.7,129.0],[265.0,132.7],[267.7,136.1],[270.6,139.4],[273.9,142.3],[277.3,145.0],[281.0,147.3],[284.9,149.3],[288.9,151.0],[293.1,152.3],[297.3,153.2],[301.6,153.8],[306.0,154.0],[310.4,153.8],[314.7,153.2],[318.9,152.3],[323.1,151.0],[327.1,149.3],[331.0,147.3],[334.7,145.0],[338.1,142.3],[341.4,139.4],[344.3,136.1],[347.0,132.7],[349.3,129.0],[351.3,125.1],[353.0,121.1],[354.3,116.9],[355.2,112.7],[355.8,108.4],[356.0,104.0]],"close":true,"c":"ax","w":2,"dash":true},{"t":"arrow","p":[358.7,100.6,344.9,67.3],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[340.8,64.3,307.6,50.5],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[302.6,51.3,269.3,65.1],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[266.3,69.2,252.5,102.4],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[253.3,107.4,267.1,140.7],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[271.2,143.7,304.4,157.5],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[309.4,156.7,342.7,142.9],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[345.7,138.8,359.5,105.6],"c":"force2","w":3.4,"parte":"r"},{"t":"circle","p":[306,104,5],"c":"accent"},{"t":"text","p":[106,214],"s":"div F > 0","c":"force","size":17,"parte":"d"},{"t":"text","p":[306,214],"s":"rot F > 0","c":"force2","size":17,"parte":"r"}]}
---
$$\parte{d}{\operatorname{div}\mathbf F}=\lim_{r\to0}\frac{\text{flusso uscente}}{\pi r^2}\qquad\parte{r}{\operatorname{rot}\mathbf F}=\lim_{r\to0}\frac{\text{circolazione}}{\pi r^2}$$

[d] divergenza : quanto esce attraverso il bordo: positiva in una sorgente, negativa in uno scarico
[r] rotore : quanto il campo accompagna un giro: positivo in senso antiorario
:::

Il filo che unisce tutto il settore si vede mettendo in colonna i teoremi.

| Dentro | Sul bordo |
|---|---|
| $\int_a^bf'\,dx$ | $f(b)-f(a)$ |
| $\int_C\nabla U\cdot d\mathbf r$ | $U(B)-U(A)$ |
| $\iint_\Sigma\operatorname{rot}\mathbf F\cdot d\mathbf S$ | $\oint_C\mathbf F\cdot d\mathbf r$ |
| $\iiint_V\operatorname{div}\mathbf F\,dV$ | $\iint_S\mathbf F\cdot d\mathbf S$ |

Due identità vengono dall'uguaglianza delle derivate miste: $\operatorname{rot}\nabla U=\mathbf0$, un gradiente non gira mai, e $\operatorname{div}\operatorname{rot}\mathbf F=0$, un rotore non ha sorgenti.

**Le leggi di bilancio.** Se una quantità di densità $\rho$ si muove con flusso $\mathbf q$ e nessuno ne crea, ciò che esce da un volume è ciò che dentro viene a mancare: $\rho_t+\operatorname{div}\mathbf q=0$. Per il calore, che scorre dal caldo al freddo con $\mathbf q=-k\nabla T$, il bilancio diventa l'**equazione del calore**

$$T_t=\alpha\,(T_{xx}+T_{yy}+T_{zz}).$$

::: approfondimento Equazioni di Maxwell
Nel 1865 James Clerk Maxwell pubblicò la teoria dell'elettromagnetismo in venti equazioni con venti incognite, componente per componente. Vent'anni dopo Oliver Heaviside, un ex telegrafista quasi sordo e senza laurea, le riscrisse con divergenza e rotore. Diventarono quattro: le cariche sono sorgenti del campo elettrico; il campo magnetico è senza sorgenti; un campo magnetico che cambia fa girare quello elettrico; correnti e campi elettrici che cambiano fanno girare quello magnetico. Nel vuoto, applicando il rotore due volte, ne esce un'onda che viaggia a $\tfrac1{\sqrt{\mu_0\varepsilon_0}}=299\,792$ chilometri al secondo. I due numeri sotto la radice si misurano in laboratorio con bobine e condensatori, e il risultato è la velocità della luce. Maxwell ne concluse che la luce è un'onda di quei campi. Una buona notazione, in questo caso, ha mostrato a tutti ciò che era già scritto.
:::

## Le dimostrazioni {#dimostrazione}

**Il teorema della divergenza su una scatola.** Per la terza componente, sulla scatola $[a,b]\times[c,d]\times[e,f]$, il teorema fondamentale in $z$ dà

$$\iiint R_z\,dV=\iint\big(R(x,y,f)-R(x,y,e)\big)\,dx\,dy,$$

cioè il flusso di $(0,0,R)$ attraverso la faccia superiore, con normale verso l'alto, più quello attraverso l'inferiore, con normale verso il basso. Le altre facce sono parallele all'asse $z$ e danno zero. Lo stesso per $P$ e $Q$, e si somma.

**Incollare le scatole.** Due scatole affiancate hanno una faccia in comune: ciò che esce da una entra nell'altra, e i due contributi si cancellano. Resta il bordo esterno. Un corpo qualunque si approssima con scatole sempre più piccole. $\square$

**Da globale a locale.** Applicando il teorema a una pallina di raggio $r$ e dividendo per il volume, a destra resta la media della divergenza, che per continuità tende al suo valore al centro: è il limite della figura. $\square$

## Esempi svolti {#esempi}

::: esempio Gravità all'interno della Terra
Per la gravità $\operatorname{div}\mathbf g=-4\pi G\delta$, con $\delta$ la densità. Trovare $g$ dentro un pianeta uniforme di raggio $R$.

**La simmetria.** Su una sfera di raggio $\rho$ il campo è radiale e ha lo stesso modulo ovunque: il flusso è $-4\pi\rho^2g(\rho)$.

**Il teorema.** Dentro c'è la massa $\tfrac43\pi\rho^3\delta$, quindi $g(\rho)=\tfrac43\pi G\delta\,\rho=g(R)\,\tfrac\rho R$.

**Il senso.** A metà strada verso il centro si pesa la metà, al centro nulla. I gusci esterni sono ininfluenti, qualunque sia il loro spessore: le loro attrazioni si compensano.
:::

::: esempio Circolazione di un uragano
In un uragano a $20°$ di latitudine il vento soffia a $50$ m/s lungo un cerchio di raggio $30$ km. Quanto vale il rotore medio dell'aria all'interno?

**La circolazione.** $2\pi r\,v$, divisa per $\pi r^2$: $\tfrac{2v}r=\tfrac{100}{30\,000}=3{,}3\cdot10^{-3}$ al secondo.

**Il confronto.** La Terra che gira dà all'aria ferma un rotore $2\Omega\sin20°=5\cdot10^{-5}$: l'uragano lo ha moltiplicato per quasi settanta, richiamando aria verso il centro come una pattinatrice che chiude le braccia.
:::

Il programma segue il calore in una sbarra isolata, metà bollente e metà ghiacciata, contando in ogni cella ciò che entra e ciò che esce.

```python Un bilancio cella per cella
n = 20
T = [100.0] * (n // 2) + [0.0] * (n // 2)
quota = 0.25

for istante in range(1, 1601):
    flusso = [0.0] + [quota * (T[i] - T[i + 1]) for i in range(n - 1)] + [0.0]
    T = [T[i] + flusso[i] - flusso[i + 1] for i in range(n)]
    if istante in (1, 25, 100, 400, 1600):
        print(f"{istante:5} passi: {T[0]:6.2f} ... {T[9]:5.2f} | {T[10]:5.2f} ... {T[-1]:5.2f}   media {sum(T) / n:.2f}")
>>> uscita
    1 passi: 100.00 ... 75.00 | 25.00 ...  0.00   media 50.00
   25 passi:  99.54 ... 55.61 | 44.39 ...  0.46   media 50.00
  100 passi:  84.19 ... 52.71 | 47.29 ... 15.81   media 50.00
  400 passi:  55.37 ... 50.42 | 49.58 ... 44.63   media 50.00
 1600 passi:  50.00 ... 50.00 | 50.00 ... 50.00   media 50.00
```

La media resta $50$: ciò che esce da una cella entra in quella accanto, ed è il teorema della divergenza scritto in due righe di codice. Le differenze si spengono, e nessuna temperatura esce mai dall'intervallo di partenza.

## Gli errori tipici {#errori}

::: errore Rotore dedotto dalla forma delle linee
La corrente dritta $(y,0)$ ha rotore $-1$, il gorgo con il foro ha rotore zero. Decide il mulinello, che sente le differenze fra una pala e l'altra.
:::

::: errore Teorema applicato attorno a una singolarità
$\tfrac{\mathbf r}{|\mathbf r|^3}$ ha divergenza zero in ogni punto in cui esiste, e flusso $4\pi$ attraverso ogni sfera attorno all'origine. La sorgente è concentrata proprio nel punto escluso.
:::

::: errore Divergenza trattata come vettore
La divergenza è un numero, il rotore nello spazio è un vettore. Un'espressione come «il rotore della divergenza» è senza significato.
:::

## Esercizi {#esercizi}

::: esercizio Divergenza e rotore nel piano [base]
Per $\mathbf F=(x^2y,\;xy^2)$ trova divergenza e rotore. Dove il campo è senza rotazione?
>>> soluzione
**La divergenza.** $2xy+2xy=4xy$.
---
**Il rotore.** $y^2-x^2$, nullo sulle due rette $y=\pm x$.
:::

::: esercizio Flusso con il teorema della divergenza [base]
Trova il flusso uscente di $\mathbf F=(x,2y,3z)$ attraverso la sfera di raggio $2$.
>>> soluzione
**La divergenza.** $1+2+3=6$, costante.
---
**Il flusso.** $6\cdot\tfrac43\pi\cdot8=64\pi=201$.
---
**Un ricordo.** Con $(0,0,z)$ la divergenza è $1$, e il flusso è il volume: è la coincidenza trovata studiando le superfici.
:::

::: esercizio Campo armonico [medio]
Mostra che $\mathbf F=\nabla(x^2-y^2)$ ha divergenza e rotore nulli. Quale equazione soddisfa un potenziale il cui gradiente ha divergenza zero?
>>> soluzione
**Il campo.** $\mathbf F=(2x,-2y)$: divergenza $2-2=0$, rotore $0$.
---
**L'equazione.** $U_{xx}+U_{yy}=0$, l'equazione di Laplace. La soddisfano la temperatura di una piastra a regime, il potenziale elettrico nel vuoto, la velocità di un fluido che scorre senza vortici.
---
**La sella.** $x^2-y^2$ è una sella, e dev'essere così: le due curvature hanno somma zero, quindi un massimo o un minimo interno è escluso.
:::

::: esercizio Gravità con densità variabile [medio]
Con la densità $\delta=13-10\tfrac\rho R$ dell'esercizio sulla Terra a gusci, trova $g$ a metà strada verso il centro, sapendo che in superficie è $9{,}81$ m/s².
>>> soluzione
**La massa interna.** $4\pi R^3\left(\tfrac{13}3x^3-\tfrac{10}4x^4\right)$ con $x=\tfrac\rho R$: per $x=\tfrac12$ è $4\pi R^3\cdot0{,}385$, per $x=1$ è $4\pi R^3\cdot1{,}833$.
---
**Il campo.** $g\propto\tfrac M{x^2}$, cioè massa diviso distanza al quadrato: $9{,}81\cdot\tfrac{0{,}385}{1{,}833}\cdot4=8{,}25$ m/s².
---
**Il confronto.** Un pianeta uniforme darebbe $4{,}9$. Il nucleo denso tiene alta la gravità ben oltre la superficie.
:::

::: esercizio Nucleo dell'equazione del calore [avanzato]
Verifica che $T(x,t)=\dfrac1{\sqrt{4\pi\alpha t}}\,e^{-x^2/4\alpha t}$ risolve $T_t=\alpha T_{xx}$ e che il calore totale è $1$ a ogni istante. Quanto tempo serve perché la macchia raddoppi la larghezza?
>>> soluzione
**Le derivate.** $T_x=-\tfrac x{2\alpha t}T$ e $T_{xx}=\left(\tfrac{x^2}{4\alpha^2t^2}-\tfrac1{2\alpha t}\right)T$. In $t$: $T_t=\left(\tfrac{x^2}{4\alpha t^2}-\tfrac1{2t}\right)T=\alpha T_{xx}$.
---
**Il totale.** Con $u=\tfrac x{\sqrt{4\alpha t}}$ diventa $\tfrac1{\sqrt\pi}\int e^{-u^2}du=1$: è l'area della campana, calcolata con le polari.
---
**La larghezza.** La varianza è $2\alpha t$, la larghezza cresce come $\sqrt t$: per raddoppiarla serve un tempo **quadruplo**. È la stessa legge con cui un granello di polline si allontana dal punto di partenza nel moto browniano.
:::

## Hai capito? {#domande}

::: domanda Flusso di un campo solenoidale
Un campo ha divergenza zero in tutta una scatola chiusa. Il flusso totale attraverso le sei facce:
( ) È zero faccia per faccia. | Un vento uniforme entra da una faccia ed esce da quella opposta.
(x) È zero in totale. | Tutto ciò che entra esce.
( ) Dipende dalla forma della scatola. | Il teorema vale per ogni forma chiusa.
:::

::: domanda Interpretazione del segno del rotore
In un punto del mare il rotore della corrente è $-0{,}2$ al secondo. Una boa con le pale, lì:
( ) Viene spinta all'indietro. | Il rotore parla di rotazione, la spinta viene dal campo stesso.
(x) Gira in senso orario. | Il segno meno indica il verso orario, a metà di quella rapidità in radianti.
( ) Affonda, perché l'acqua converge. | È la divergenza a dire se l'acqua converge.
:::

::: domanda Rotore di un gradiente
Qualcuno afferma di avere un campo $\mathbf F=\nabla U$, con $U$ liscia, e circolazione $3$ su un cerchio. Che cosa si conclude?
( ) È possibile se il cerchio è grande. | La dimensione è irrilevante: su ogni curva chiusa si torna alla stessa quota.
( ) È possibile se $U$ ha una sella nel cerchio. | Anche attorno a una sella il giro completo dà zero.
(x) C'è un errore. | Il rotore di un gradiente è zero, e per Stokes la circolazione è zero.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La divergenza misura quanto un campo esce da un punto, il rotore quanto vi gira attorno.
- Teorema della divergenza: il flusso attraverso una superficie chiusa è la somma delle sorgenti interne.
- Teorema di Stokes: la circolazione sul bordo è il flusso del rotore attraverso la superficie.
- Bilanci di massa, calore e carica diventano equazioni in ogni punto.
:::

**Prima di questa lezione**: [Lavoro e campi conservativi](unit:curve-superfici-e-campi-3).

**Dopo questa lezione**: il settore di analisi è completo. Un buon passo successivo è [Identità di Parseval e campionamento](unit:serie-di-potenze-e-di-fourier-4), dove l'equazione del calore spegne le armoniche una per una.

**Per approfondire**: H. M. Schey, *Div, Grad, Curl, and All That*; R. P. Feynman, R. B. Leighton e M. Sands, *La fisica di Feynman*, volume 2, i capitoli 2 e 3.
