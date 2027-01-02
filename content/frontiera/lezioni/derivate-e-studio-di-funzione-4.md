---
unit: derivate-e-studio-di-funzione-4
titolo: Problemi di ottimo e propagazione degli errori
sottotitolo: Ricerca del valore migliore, misure inesatte, e due metodi con cui un programma usa la derivata per cercare
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Superficie minima a volume assegnato
Una lattina deve contenere $330$ millilitri. Si può fare alta e stretta oppure bassa e larga. Quale forma usa meno metallo?
:::

Troppo stretta, la parete laterale diventa enorme; troppo larga, lo diventano i due dischi. In mezzo c'è un punto di equilibrio, e la derivata lo trova. Ogni problema di scelta con un parametro ha questa struttura: un effetto che migliora, uno che peggiora, un punto in cui si compensano. La seconda parte della lezione mostra che cosa fa un calcolatore quando l'equazione $f'=0$ è impossibile da risolvere a mano: segue la pendenza.

## L'idea in parole {#idea}

::: idea Al meglio, piccoli cambiamenti sono gratis
Se spostando il parametro un poco a destra si migliora, il punto migliore sta più a destra. Se si peggiora in entrambe le direzioni, si è arrivati. Nel punto migliore la derivata è zero, e per questo muoversi di poco cambia pochissimo: chi manca l'ottimo dell'$1\%$ perde di solito un decimillesimo.
:::

Chi cerca il fondo di una valle nella nebbia sente la pendenza sotto i piedi e fa un passo in discesa. Ripete finché il terreno è piatto. Vede un metro attorno a sé, e quel metro basta per scegliere la direzione.

L'analogia ha due limiti.

- Il camminatore si ferma nella prima conca. Se la valle vera è più in là, oltre una collina, il metodo lo ignora.
- Il passo di una persona è lungo più o meno sempre uguale. Per un programma la lunghezza del passo è una scelta, e sbagliarla può farlo rimbalzare da un versante all'altro.

## L'esperimento guidato {#esperimento}

::: previsione Discesa con passo eccessivo
Si cerca il minimo di $f(x)=(x-1)^2$ partendo da $x=3$, con la regola $x\leftarrow x-\eta f'(x)$. Che cosa accade con $\eta=1{,}05$?
( ) Si arriva al minimo più in fretta.
( ) Si arriva al minimo in un passo.
(x) Si rimbalza da una parte all'altra, sempre più lontano.
( ) Si resta fermi.
>>> esito
$f'(x)=2(x-1)$, quindi la distanza da $1$ si moltiplica per $1-2\eta=-1{,}1$: cambia lato e cresce del $10\%$ ogni volta. Dopo venti passi si è a $14{,}5$. Con $\eta=0{,}1$ il fattore è $0{,}8$, con $\eta=0{,}5$ è zero e basta un passo. La serie geometrica decide anche qui.
:::

::: laboratorio funzioni
{"vista":"studio","f":"2*pi*x^2+660/x","x":[1.5,7],"y":[200,520],"c":2.5,"scelte":[{"nome":"metallo della lattina","f":"2*pi*x^2+660/x","x":[1.5,7],"y":[200,520],"c":2.5},{"nome":"due valli","f":"x^4/4-x^3/3-x^2+1","x":[-1.9,2.9],"c":-1.5}]}
---
La prima curva è la superficie della lattina in funzione del raggio, in centimetri. Trova il raggio migliore e guarda quanto cambia la superficie se lo sbagli di mezzo centimetro. Nella seconda ci sono due valli: partendo da $-1{,}5$ e scendendo sempre, in quale si finisce? È la più profonda?
:::

Il raggio migliore è circa $3{,}75$ cm. Mezzo centimetro di errore costa meno del $2\%$ di metallo in più: attorno all'ottimo la curva è piatta, e chi progetta può usare quella libertà per altri scopi, come una lattina più comoda da tenere in mano. Nella seconda curva da $-1{,}5$ si scende in $x=-1$, dove la funzione vale circa $0{,}58$; la valle vera è in $x=2$, a $-1{,}67$. La discesa trova un minimo locale, e la partenza decide quale.

## Il formalismo {#formalismo}

Un problema di ottimo si imposta in quattro passi: scegliere la variabile; scrivere la quantità da ottimizzare; usare i vincoli per restare con una variabile sola; confrontare punti stazionari ed estremi.

::: definizione Propagazione degli errori
Se $y=f(x)$ e $x$ ha un errore piccolo $\Delta x$, allora $\Delta y\approx f'(x)\,\Delta x$. In termini relativi $\dfrac{\Delta y}y\approx\dfrac{x f'(x)}{f(x)}\cdot\dfrac{\Delta x}x$. Per $y=x^n$ l'errore relativo si moltiplica per $n$.
:::

::: definizione Metodo di Newton e discesa del gradiente
**Metodo di Newton** per $f(x)=0$: $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$. **Discesa del gradiente** per il minimo di $f$: $x_{n+1}=x_n-\eta f'(x_n)$, con $\eta>0$ il passo.
:::

::: lettura Scendere lungo la tangente
{"w":412,"h":212,"items":[{"t":"line","p":[24,168,392,168],"c":"muted","w":1.6},{"t":"poly","pts":[[72.8,192.9],[81.6,191.5],[90.4,189.8],[99.2,188.0],[108.0,185.9],[116.8,183.6],[125.6,181.1],[134.4,178.4],[143.2,175.5],[152.0,172.3],[160.8,168.9],[169.6,165.4],[178.4,161.5],[187.2,157.5],[196.0,153.3],[204.8,148.8],[213.6,144.1],[222.4,139.2],[231.2,134.1],[240.0,128.8],[248.8,123.3],[257.6,117.5],[266.4,111.5],[275.2,105.3],[284.0,98.9],[292.8,92.2],[301.6,85.4],[310.4,78.3],[319.2,71.0],[328.0,63.5],[336.8,55.8],[345.6,47.9],[354.4,39.7],[363.2,31.3],[372.0,22.7]],"c":"ax","w":3},{"t":"line","p":[203.7,177.7,361.4,33.4],"c":"force3","w":2.4,"parte":"p"},{"t":"line","p":[345.6,168,345.6,47.9],"c":"force2","w":2.4,"dash":true,"parte":"f"},{"t":"line","p":[214.3,168,214.3,143.8],"c":"muted","w":1.6,"dash":true},{"t":"line","p":[169.9,168,214.3,143.8],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[345.6,47.9,5.5],"c":"ax"},{"t":"circle","p":[214.3,143.8,5],"c":"ax"},{"t":"circle","p":[345.6,168,5.5],"c":"force","parte":"x"},{"t":"circle","p":[214.3,168,5.5],"c":"accent","parte":"n"},{"t":"text","p":[345.6,190],"s":"xₙ","size":17,"i":true,"c":"force","parte":"x"},{"t":"text","p":[218.3,190],"s":"xₙ₊₁","size":17,"i":true,"c":"accent","parte":"n"},{"t":"text","p":[353.6,112.9],"s":"f(xₙ)","size":15,"i":true,"c":"force2","a":"start","parte":"f"},{"t":"text","p":[259.4,94.4],"s":"tangente","size":14.5,"c":"force3","a":"end","parte":"p"}]}
---
$$\parte{n}{x_{n+1}}=\parte{x}{x_n}-\frac{\parte{f}{f(x_n)}}{\parte{p}{f'(x_n)}}$$

[x] $x_n$ : il tentativo attuale
[f] $f(x_n)$ : quanto manca allo zero, in altezza
[p] $f'(x_n)$ : la pendenza della tangente: altezza divisa per pendenza dà lo spostamento
[n] $x_{n+1}$ : dove la tangente taglia l'asse: il nuovo tentativo
:::

| Metodo | Che cosa usa | Velocità vicino alla soluzione | Rischio |
|---|---|---|---|
| bisezione | il segno di $f$ | una cifra ogni $3{,}3$ passi | nessuno, se il segno cambia |
| Newton | $f$ e $f'$ | le cifre giuste raddoppiano | parte lontano e scappa |
| discesa | $f'$ | errore ridotto di un fattore fisso | passo troppo lungo, valle sbagliata |

::: approfondimento Discesa del gradiente nelle reti neurali
Una rete neurale ha una funzione di perdita $L$ che dipende da milioni o miliardi di parametri, e l'addestramento è una discesa: si calcola la derivata di $L$ rispetto a ciascun parametro con la retropropagazione, si fa un passo nella direzione che scende, si ricomincia. La derivata esatta richiederebbe di guardare tutti i dati; se ne usa un piccolo gruppo estratto a caso, che dà una pendenza approssimata e quasi gratis. Il rumore introdotto si è rivelato utile, perché aiuta a uscire dalle conche poco profonde. La scelta di $\eta$, detta *learning rate*, resta la più delicata: troppo piccola e si aspetta per settimane, troppo grande e la perdita esplode in pochi passi. Il comportamento osservato in questa lezione con $(x-1)^2$ è lo stesso, un parametro alla volta.
:::

## Le dimostrazioni {#dimostrazione}

**Newton raddoppia le cifre.** Sia $f(c)=0$, con $f'(c)\neq0$ e $f''$ continua. Applicando due volte il valor medio, $f(x)=f'(x)(x-c)+r$ con $|r|\le M(x-c)^2$, dove $M$ limita $|f''|$ vicino a $c$. Allora $x_{n+1}-c=x_n-c-\dfrac{f(x_n)}{f'(x_n)}=-\dfrac r{f'(x_n)}$, e $|x_{n+1}-c|\le K|x_n-c|^2$. Se l'errore è $10^{-3}$, il successivo è dell'ordine di $10^{-6}$. $\square$

**La discesa converge per passi piccoli.** Sia $0<m\le f''\le M$, e $c$ il minimo. Per il valor medio $f'(x)=f''(\xi)(x-c)$, quindi $x_{n+1}-c=(1-\eta f''(\xi))(x_n-c)$. Se $0<\eta<\tfrac2M$ il fattore ha valore assoluto minore di $1$, uniformemente: la mappa è una contrazione. $\square$

## Esempi svolti {#esempi}

::: esempio Proporzioni ottimali di un cilindro
Rendere minima la superficie di un cilindro di volume $V=330$ cm³.

**Una variabile sola.** $h=\tfrac V{\pi r^2}$, quindi $S(r)=2\pi r^2+2\pi r h=2\pi r^2+\tfrac{2V}r$.

**La derivata.** $4\pi r-\tfrac{2V}{r^2}=0$ dà $r^3=\tfrac V{2\pi}$, $r\approx3{,}745$ cm.

**La forma.** $h=\tfrac V{\pi r^2}=2r\approx7{,}49$ cm: altezza uguale al diametro. $S\approx264{,}4$ cm². Le lattine vere sono più alte: con $r=3{,}3$ cm si usa soltanto l'$1{,}5\%$ in più.
:::

::: esempio Prezzo di massimo profitto
A prezzo $p$ si vendono $1000-20p$ copie di un manuale; ognuna costa $10$ euro. Quale prezzo rende di più?

**Il guadagno.** $G(p)=(p-10)(1000-20p)=-20p^2+1200p-10\,000$.

**La derivata.** $-40p+1200=0$: $p=30$, $400$ copie, $8000$ euro.

**L'equilibrio.** In quel punto un euro in più guadagna $400$ euro sulle copie vendute e ne perde $20\cdot20=400$ sulle copie mancate.
:::

::: esempio Errore sul volume di una sfera
Una sfera ha raggio $5{,}0\pm0{,}1$ cm. Con quale errore si conosce il volume?

**La derivata.** $V=\tfrac43\pi r^3$, $V'=4\pi r^2\approx314$ cm².

**L'errore.** $314\cdot0{,}1\approx31$ cm³ su $524$.

**In proporzione.** $2\%$ sul raggio, $6\%$ sul volume: l'esponente $3$ triplica l'errore.
:::

Il programma confronta bisezione, Newton e discesa sullo stesso problema, il minimo di $\tfrac{x^4}4-\tfrac{x^2}2-x$, dove la derivata è $x^3-x-1$.

```python Tre modi di cercare
c = 1.3247179572447460
f = lambda x: x ** 3 - x - 1
f1 = lambda x: 3 * x * x - 1

a, b, x, y = 1.0, 2.0, 1.5, 1.5
print("passo  bisezione   Newton     discesa")
for n in range(1, 7):
    m = (a + b) / 2
    a, b = (a, m) if f(a) * f(m) <= 0 else (m, b)
    x = x - f(x) / f1(x)
    y = y - 0.1 * f(y)
    print(f"{n:5}  {abs((a + b) / 2 - c):9.1e}  {abs(x - c):9.1e}  {abs(y - c):9.1e}")
>>> uscita
passo  bisezione   Newton     discesa
    1    7.5e-02    2.3e-02    8.8e-02
    2    5.0e-02    4.8e-04    4.7e-02
    3    1.2e-02    2.2e-07    2.6e-02
    4    1.9e-02    4.4e-14    1.5e-02
    5    3.4e-03    0.0e+00    8.4e-03
    6    4.4e-03    0.0e+00    4.8e-03
```

Newton arriva alla precisione della macchina in cinque passi. La discesa procede con regolarità, e si paga il fatto che usa meno informazioni: con milioni di parametri quella parsimonia diventa il suo pregio.

## Gli errori tipici {#errori}

::: errore Funzione obiettivo errata
Il prezzo che rende massimo l'incasso, $25$ euro, è diverso da quello che rende massimo il guadagno, $30$. Prima della derivata va deciso che cosa conta.
:::

::: errore Vincoli del dominio trascurati
Un raggio negativo, metà di una persona, un prezzo a cui si vendono $-50$ copie: la formula li accetta, il problema no. Il massimo può trovarsi sul bordo dei valori permessi.
:::

::: errore Metodo di Newton da un punto arbitrario
Per $\arctan x=0$, partendo da $1{,}5$, il metodo salta a $-1{,}69$, poi a $2{,}32$, poi a $-5{,}11$, e scappa. Si parte vicino, magari dopo qualche passo di bisezione.
:::

## Esercizi {#esercizi}

::: esercizio Recinto rettangolare di area massima [base]
Con $200$ m di rete si recinta un terreno rettangolare lungo un fiume, che fa da quarto lato. Quale forma ha l'area massima?
>>> soluzione
**L'area.** Due lati $x$ e uno $200-2x$: $A=x(200-2x)$.
---
**L'ottimo.** $200-4x=0$: $x=50$, il lato lungo il fiume $100$, area $5000$ m². Metà della rete va al lato lungo.
:::

::: esercizio Metodo di Newton per la radice quadrata [base]
Scrivi il metodo di Newton per $x^2-a=0$. Che cosa riconosci? Fai due passi per $a=10$ da $x_0=3$.
>>> soluzione
**La formula.** $x-\dfrac{x^2-a}{2x}=\dfrac12\left(x+\dfrac ax\right)$: il metodo antico delle radici.
---
**I passi.** $3{,}16667$; $3{,}162281$. Il valore vero è $3{,}162278$.
:::

::: esercizio Distanza minima da una parabola [medio]
Quale punto della parabola $y=x^2$ è più vicino a $(0,2)$? Perché il vertice è una risposta sbagliata?
>>> soluzione
**La distanza al quadrato.** $D(x)=x^2+(x^2-2)^2=x^4-3x^2+4$. Rendere minimo il quadrato equivale a rendere minima la distanza.
---
**I punti stazionari.** $4x^3-6x=0$: $x=0$ e $x=\pm\sqrt{1{,}5}\approx\pm1{,}22$.
---
**Il confronto.** $D(0)=4$, $D(\pm\sqrt{1{,}5})=1{,}75$: distanza $1{,}32$. Il vertice è un massimo locale della distanza.
:::

::: esercizio Condizione di convergenza sul passo [medio]
Per $f(x)=5x^2$ con la regola $x\leftarrow x-\eta f'(x)$: per quali $\eta$ si converge? Qual è il migliore? Se la funzione fosse $5x^2$ in una direzione e $\tfrac12y^2$ in un'altra, con lo stesso $\eta$, che cosa accadrebbe?
>>> soluzione
**Il fattore.** $1-10\eta$: converge per $0<\eta<0{,}2$. Il migliore è $0{,}1$, un passo solo.
---
**Due direzioni.** Per $y$ il fattore è $1-\eta$. Con $\eta=0{,}1$ la prima è risolta subito e la seconda si riduce soltanto del $10\%$ a passo.
---
**La lettura.** La direzione ripida limita il passo, quella dolce detta l'attesa. È la difficoltà principale nell'addestrare modelli con molti parametri.
:::

::: esercizio Legge di Snell dal tempo minimo [avanzato]
La luce va da un punto nell'aria a uno nell'acqua per la strada più rapida. Le velocità sono $v_1$ e $v_2$. Dimostra che nel punto in cui attraversa la superficie $\dfrac{\sin\theta_1}{v_1}=\dfrac{\sin\theta_2}{v_2}$.
>>> soluzione
**Il tempo.** Punti a distanza $a$ e $b$ dalla superficie, separati in orizzontale da $d$, attraversamento in $x$: $T(x)=\dfrac{\sqrt{a^2+x^2}}{v_1}+\dfrac{\sqrt{b^2+(d-x)^2}}{v_2}$.
---
**La derivata.** $\dfrac x{v_1\sqrt{a^2+x^2}}-\dfrac{d-x}{v_2\sqrt{b^2+(d-x)^2}}=0$.
---
**Gli angoli.** Le due frazioni, tolte le velocità, sono i seni degli angoli con la verticale: la legge di Snell.
---
**È un minimo.** $T$ è somma di funzioni convesse, quindi il punto stazionario è l'unico minimo.
:::

## Hai capito? {#domande}

::: domanda Insensibilità vicino all'ottimo
Il raggio migliore è $3{,}745$ cm e si usa $3{,}7$. Perché la superficie resta quasi uguale?
( ) Perché $3{,}7$ è un arrotondamento corretto. | Lo stesso arrotondamento lontano dall'ottimo costerebbe molto di più.
(x) Perché nell'ottimo la derivata è zero. | Lo scarto cresce con il quadrato dell'errore sul raggio.
( ) Perché il volume è fisso. | Il volume è fisso per ogni raggio.
:::

::: domanda Errore relativo di una potenza
L'energia cinetica dipende dal quadrato della velocità. Se la velocità è nota al $3\%$, l'energia è nota a circa:
( ) $3\%$ | Varrebbe per una dipendenza proporzionale.
( ) $9\%$ | L'errore si moltiplica per l'esponente; elevarlo al quadrato darebbe $0{,}09\%$.
(x) $6\%$ | L'errore relativo si moltiplica per l'esponente $2$.
:::

::: domanda Limiti della discesa del gradiente
La discesa del gradiente con passi piccoli si ferma in un punto. Quel punto è di sicuro:
(x) Un punto dove la derivata è quasi zero. | Di solito un minimo locale; se la funzione è convessa, il minimo assoluto.
( ) Il minimo assoluto. | Dipende dalla valle in cui si è partiti.
( ) Il punto più vicino alla partenza. | Conta la pendenza lungo la strada.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una variabile, un vincolo, una derivata, e il confronto con gli estremi.
- Attorno all'ottimo piccoli errori costano pochissimo.
- $\Delta y\approx f'(x)\,\Delta x$; per $x^n$ l'errore relativo si moltiplica per $n$.
- Newton raddoppia le cifre, e vuole una buona partenza. La discesa vuole il passo giusto.
:::

**Prima di questa lezione**: [Studio di funzione](unit:derivate-e-studio-di-funzione-3).

**Dopo questa lezione**: [Polinomio di Taylor](unit:formula-di-taylor-1).

**Per approfondire**: S. Boyd e L. Vandenberghe, *Convex Optimization*, i capitoli 1 e 9; A. Quarteroni, R. Sacco, F. Saleri e P. Gervasio, *Matematica numerica*, il capitolo 6.
