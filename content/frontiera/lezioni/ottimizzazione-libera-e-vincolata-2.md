---
unit: ottimizzazione-libera-e-vincolata-2
titolo: Condizioni sufficienti e convessità
sottotitolo: La prova delle derivate seconde, i casi in cui un minimo esiste di sicuro, le funzioni che ne hanno uno solo
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Classificazione dei punti critici
$f=x^3-3xy+y^3$ ha gradiente zero in $(0,0)$ e in $(1,1)$. Sugli assi l'origine sembra un punto qualunque, e in $(1,1)$ il disegno suggerisce una conca. Disegnare non è una prova, e con dieci variabili disegnare è impossibile. Serve un calcolo che, dato un punto critico, dica che cos'è.
:::

Con una variabile basta il segno della derivata seconda. Con due ce ne sono quattro, raccolte nell'hessiana, e il loro «segno» è una nozione più ricca: conta come la matrice agisce in ogni direzione. In questa lezione costruiamo la prova, poi affrontiamo due domande che restano aperte anche quando la prova riesce. Un minimo globale esiste davvero? E se ne trovo uno locale, come faccio a sapere che altrove manca qualcosa di meglio?

## L'idea in parole {#idea}

::: idea Guardare la curvatura in ogni direzione
In un punto critico il primo ordine tace e parla il secondo. Se la superficie si piega in su in **tutte** le direzioni è un minimo, se si piega in giù in tutte è un massimo, se in alcune su e in altre giù è una sella. Bastano due direzioni ben scelte per sapere tutto: quelle degli autovettori dell'hessiana.
:::

Per la domanda globale serve un'altra idea. Si pensi a una ciotola: comunque si unisca con un filo teso due punti della sua superficie, il filo resta sopra la ceramica. Una superficie fatta così si dice **convessa**, e ha una proprietà preziosa: un punto basso rispetto ai vicini è basso rispetto a tutti. Se altrove ci fosse un punto più in basso, il filo che li unisce scenderebbe subito, e già accanto si troverebbe qualcosa di meglio.

La ciotola ha due limiti come immagine.

- Ha un bordo e un fondo. Una funzione convessa può scendere per sempre senza toccare mai il suo valore più basso, come $e^x$ verso sinistra.
- Il fondo di una ciotola è un punto. Una funzione convessa può avere un fondo piatto, con molti minimi tutti alla stessa quota.

## L'esperimento guidato {#esperimento}

::: previsione Hessiana con determinante negativo
In un punto critico $f_{xx}=2$, $f_{yy}=3$, $f_{xy}=4$. Che cos'è?
( ) un minimo, perché le due derivate pure sono positive
(x) una sella
( ) impossibile dirlo
>>> esito
$2\cdot3-4^2=-10<0$. Lungo $(1,-1)$ la curvatura è $2-8+3=-3$: si scende, mentre lungo gli assi si sale. Un termine misto grande vince sempre.
:::

::: laboratorio livelli
{"vista":"gradiente","f":"x^3-3*x*y+y^3","x":[-1.6,2.4],"cy":0.5,"x0":1,"y0":1,"angolo":45,"scelte":[{"nome":"x³ − 3xy + y³","f":"x^3-3*x*y+y^3","x":[-1.6,2.4],"cy":0.5,"x0":1,"y0":1,"angolo":45},{"nome":"x⁴ + y⁴ − 4xy","f":"x^4+y^4-4*x*y","x":[-2,2],"x0":0,"y0":0,"angolo":45},{"nome":"x⁴ + y⁴","f":"x^4+y^4","x":[-2,2],"x0":0,"y0":0,"angolo":0},{"nome":"x³ + y²","f":"x^3+y^2","x":[-2,2],"x0":0,"y0":0,"angolo":0}]}
---
Porta il punto sui punti critici: per la prima funzione sono $(1,1)$ e $(0,0)$, per la seconda $(0,0)$, $(1,1)$ e $(-1,-1)$. Leggi la frase e gira la direzione per verificarla nel profilo. Nelle ultime due il laboratorio dice che il criterio tace: che cosa vedi tu?
:::

In $x^4+y^4$ l'origine è un minimo evidente, e tutte le derivate seconde sono zero. In $x^3+y^2$ è una specie di sella, e il determinante è zero anche lì. Quando il determinante si annulla il secondo ordine è insufficiente, e si guarda la funzione direttamente.

## Il formalismo {#formalismo}

::: legge Criterio delle derivate seconde
Sia $P$ un punto critico di $f$ con derivate seconde continue, e $D=f_{xx}f_{yy}-f_{xy}^2$ in $P$.

- $D>0$ e $f_{xx}>0$: minimo locale. $D>0$ e $f_{xx}<0$: massimo locale.
- $D<0$: sella.
- $D=0$: la prova tace.
:::

In più variabili si guardano gli autovalori dell'hessiana: tutti positivi, minimo; tutti negativi, massimo; di segni diversi, sella. Con due variabili è la stessa regola, perché $D$ è il prodotto dei due autovalori.

::: legge Teorema di Weierstrass
Una funzione continua su un insieme chiuso e limitato ha un minimo e un massimo globali. Se $f$ è continua su tutto il piano e $f\to+\infty$ quando ci si allontana in ogni direzione, ha un minimo globale.
:::

Il teorema rende rigoroso il confronto dei candidati: se si sa che il minimo esiste, e che deve stare fra pochi punti, il più basso di quelli è la risposta.

::: definizione Funzione convessa
$f$ è **convessa** se per ogni coppia di punti e ogni $t$ fra $0$ e $1$

$$f\big((1-t)\,\mathbf p+t\,\mathbf q\big)\le(1-t)\,f(\mathbf p)+t\,f(\mathbf q).$$
:::

::: lettura La corda sopra, la tangente sotto
{"w":412,"h":232,"items":[{"t":"line","p":[8.8,206,398.8,206],"c":"muted","w":1.4},{"t":"line","p":[47.8,82.3,332.5,71.1],"c":"force2","w":3,"parte":"c"},{"t":"poly","pts":[[28.3,56.3],[33.8,63.8],[39.2,71.2],[44.7,78.3],[50.1,85.3],[55.6,92.1],[61.1,98.7],[66.5,105.0],[72.0,111.2],[77.4,117.2],[82.9,122.9],[88.4,128.5],[93.8,133.8],[99.3,138.8],[104.7,143.7],[110.2,148.3],[115.7,152.6],[121.1,156.7],[126.6,160.6],[132.0,164.1],[137.5,167.4],[143.0,170.5],[148.4,173.3],[153.9,175.8],[159.3,178.0],[164.8,179.9],[170.3,181.5],[175.7,182.8],[181.2,183.8],[186.6,184.5],[192.1,184.9],[197.6,185.0],[203.0,184.7],[208.5,184.1],[213.9,183.2],[219.4,182.0],[224.9,180.4],[230.3,178.4],[235.8,176.1],[241.2,173.4],[246.7,170.4],[252.2,167.0],[257.6,163.2],[263.1,159.1],[268.5,154.5],[274.0,149.6],[279.5,144.3],[284.9,138.6],[290.4,132.4],[295.8,125.9],[301.3,119.0],[306.8,111.6],[312.2,103.8],[317.7,95.6],[323.1,86.9],[328.6,77.8],[334.1,68.3],[339.5,58.3],[345.0,47.9],[350.4,37.0],[355.9,25.6]],"c":"ax","w":3.6,"parte":"f"},{"t":"line","p":[137.5,220.0,375.4,113.8],"c":"force","w":2.8,"parte":"t"},{"t":"circle","p":[47.8,82.3,5],"c":"force2","parte":"c"},{"t":"circle","p":[332.5,71.1,5],"c":"force2","parte":"c"},{"t":"circle","p":[235.0,176.4,5.5],"c":"accent","parte":"t"},{"t":"text","p":[180.4,65.1],"s":"corda","size":16,"c":"force2","parte":"c"},{"t":"text","p":[369.9,25.6],"s":"f","size":19,"c":"ax","i":true,"parte":"f"},{"t":"text","p":[369.4,155.8],"s":"tangente","size":16,"c":"force","parte":"t"},{"t":"text","p":[235.0,226],"s":"p","size":17,"c":"accent","i":true}]}
---
$$\parte{t}{f(\mathbf p)+\nabla f(\mathbf p)\cdot(\mathbf q-\mathbf p)}\;\le\;\parte{f}{f(\mathbf q)}\;\le\;\parte{c}{\text{corda}}$$

[c] corda : il segmento fra due punti del grafico: sta sempre sopra
[f] $f$ : la funzione, prigioniera fra le due
[t] tangente : in ogni punto è un pavimento per tutta la funzione
:::

::: legge Convessità e minimi globali
Se $f$ è convessa e differenziabile, ogni punto critico è un minimo globale. Se ha derivate seconde, è convessa quando l'hessiana ha autovalori maggiori o uguali a zero in **ogni** punto.
:::

Somme di funzioni convesse, multipli positivi, il massimo fra due di esse e la composizione con una funzione lineare restano convessi. Per questo i minimi quadrati, $\sum(\mathbf a_i\cdot\mathbf x-b_i)^2$, hanno sempre una risposta trovabile: sono somme di parabole.

| Funzione | Hessiana | Convessa |
|---|---|---|
| $x^2+xy+y^2$ | $\begin{pmatrix}2&1\\1&2\end{pmatrix}$, autovalori $1$ e $3$ | sì |
| $x^2+3xy+y^2$ | $\begin{pmatrix}2&3\\3&2\end{pmatrix}$, autovalori $-1$ e $5$ | no |
| $e^{x+y}$ | $e^{x+y}\begin{pmatrix}1&1\\1&1\end{pmatrix}$, autovalori $0$ e $2e^{x+y}$ | sì, senza minimo |

::: approfondimento Superfici minime e lamine di sapone
Una pellicola di sapone tende a ridurre la propria area, perché ogni centimetro quadrato costa energia. Immergendo un telaio di filo e tirandolo fuori si vede apparire una superficie minima, senza alcun calcolo. Joseph Plateau, fisico belga, passò decenni a studiarle e ne descrisse le leggi nel 1873, dettando le osservazioni ad altri: aveva perso la vista molti anni prima. Fra due lastre di vetro con quattro perni la pellicola disegna la rete di strade più corta che collega quattro città, con incroci a $120$ gradi. C'è un dettaglio istruttivo: a volte la pellicola si ferma in una rete più lunga di quella migliore, e per passare all'altra serve una scossa. La natura trova minimi locali. Dimostrare che sotto un telaio qualunque esiste davvero una superficie di area minima impegnò i matematici fino al 1931.
:::

## Le dimostrazioni {#dimostrazione}

**La prova delle derivate seconde.** In un punto critico Taylor dà $f(P+\mathbf h)-f(P)=\tfrac12\mathbf h^TH\mathbf h+o(|\mathbf h|^2)$. Se $f_{xx}\neq0$ si completa il quadrato:

$$f_{xx}h^2+2f_{xy}hk+f_{yy}k^2=f_{xx}\left(h+\frac{f_{xy}}{f_{xx}}k\right)^2+\frac D{f_{xx}}\,k^2.$$

Se $D>0$ i due coefficienti hanno lo stesso segno, quello di $f_{xx}$: la forma ha segno costante, e domina il resto vicino a $P$. Se $D<0$ i segni sono opposti: scegliendo $k=0$ oppure $h=-\tfrac{f_{xy}}{f_{xx}}k$ si trovano direzioni che salgono e altre che scendono. $\square$

**Nelle convesse locale vuol dire globale.** Sia $\nabla f(\mathbf p)=\mathbf0$. Dalla definizione, per $t>0$, $\tfrac{f(\mathbf p+t(\mathbf q-\mathbf p))-f(\mathbf p)}t\le f(\mathbf q)-f(\mathbf p)$. Per $t\to0$ il primo membro tende a $\nabla f(\mathbf p)\cdot(\mathbf q-\mathbf p)=0$. Quindi $f(\mathbf q)\ge f(\mathbf p)$ per ogni $\mathbf q$. $\square$

## Esempi svolti {#esempi}

::: esempio Classificazione di due punti critici
$f=x^3-3xy+y^3$.

**I candidati.** $3x^2-3y=0$ e $3y^2-3x=0$: $y=x^2$, $x=y^2=x^4$, quindi $x=0$ oppure $x=1$.

**L'hessiana.** $\begin{pmatrix}6x&-3\\-3&6y\end{pmatrix}$, $D=36xy-9$.

**Le risposte.** In $(0,0)$ $D=-9$: sella. In $(1,1)$ $D=27$, $f_{xx}=6$: minimo locale, con $f=-1$. Un minimo globale manca, perché $f\to-\infty$ lungo $x\to-\infty$.
:::

::: esempio Esistenza e calcolo di un minimo globale
$f=x^4+y^4-4xy$.

**Esiste.** I termini di quarto grado vincono lontano, $f\to+\infty$ in ogni direzione: il minimo c'è.

**I candidati.** $4x^3=4y$, $4y^3=4x$: $x^9=x$, quindi $(0,0)$, $(1,1)$, $(-1,-1)$.

**Il confronto.** $f(0,0)=0$, $f(\pm(1,1))=-2$. I due ultimi sono entrambi minimi globali, e l'hessiana è servita soltanto per curiosità: in essi $D=128$, nell'origine $-16$.
:::

::: esempio Retta dei minimi quadrati
Trovare $m,q$ che rendono minima $E=\sum(mx_i+q-y_i)^2$ per i punti $(0,1)$, $(1,3)$, $(2,4)$.

**La convessità.** Somma di quadrati di funzioni lineari in $m$ e $q$: convessa, quindi il punto critico è il minimo globale.

**Il sistema.** $E_m=0$: $5m+3q=11$. $E_q=0$: $3m+3q=8$.

**La retta.** $m=1{,}5$, $q=\tfrac76\approx1{,}17$. Sono le equazioni normali incontrate con le proiezioni.
:::

Il programma classifica i punti critici da solo, con le derivate seconde stimate per differenze finite.

```python Un classificatore di punti critici
def natura(f, x, y, h=1e-3):
    xx = (f(x + h, y) - 2 * f(x, y) + f(x - h, y)) / h**2
    yy = (f(x, y + h) - 2 * f(x, y) + f(x, y - h)) / h**2
    xy = (f(x + h, y + h) - f(x + h, y - h) - f(x - h, y + h) + f(x - h, y - h)) / (4 * h**2)
    D = xx * yy - xy * xy
    if abs(D) < 1e-3:
        return "la prova tace"
    return "sella" if D < 0 else "minimo" if xx > 0 else "massimo"

casi = [
    ("x³ - 3xy + y³", lambda x, y: x**3 - 3 * x * y + y**3, [(0, 0), (1, 1)]),
    ("x⁴ + y⁴ - 4xy", lambda x, y: x**4 + y**4 - 4 * x * y, [(0, 0), (1, 1), (-1, -1)]),
    ("x⁴ + y⁴", lambda x, y: x**4 + y**4, [(0, 0)]),
    ("4xy - x² - 5y²", lambda x, y: 4 * x * y - x**2 - 5 * y**2, [(0, 0)]),
]
for nome, f, punti in casi:
    for p in punti:
        print(f"{nome:15} {str(p):9} {natura(f, *p)}")
>>> uscita
x³ - 3xy + y³   (0, 0)    sella
x³ - 3xy + y³   (1, 1)    minimo
x⁴ + y⁴ - 4xy   (0, 0)    sella
x⁴ + y⁴ - 4xy   (1, 1)    minimo
x⁴ + y⁴ - 4xy   (-1, -1)  minimo
x⁴ + y⁴         (0, 0)    la prova tace
4xy - x² - 5y²  (0, 0)    massimo
```

## Gli errori tipici {#errori}

::: errore Criterio limitato alle derivate pure
Entrambe positive lasciano la porta aperta a una sella. È $f_{xy}$ a decidere, attraverso $D$.
:::

::: errore Determinante nullo interpretato come assenza di estremo
$D=0$ sospende il giudizio. $x^4+y^4$ ha un minimo, $-x^4-y^4$ un massimo, $x^3+y^2$ nessuno dei due, e tutte hanno $D=0$ nell'origine.
:::

::: errore Convessità dedotta da un solo punto
Un'hessiana positiva in $P$ dice che lì vicino c'è una conca. Per la convessità gli autovalori devono essere maggiori o uguali a zero in tutti i punti.
:::

## Esercizi {#esercizi}

::: esercizio Applicazione del criterio dell'hessiana [base]
Trova e classifica i punti critici di $f=x^2-xy+y^2+3x$ e di $g=x^2-4xy+y^2$.
>>> soluzione
**La prima.** $2x-y+3=0$, $2y-x=0$: $(-2,-1)$. $D=4-1=3$, $f_{xx}=2$: minimo, $f=-3$.
---
**La seconda.** Soltanto $(0,0)$, con $D=4-16=-12$: sella.
:::

::: esercizio Quattro punti critici di un polinomio [base]
Classifica con la prova delle derivate seconde i quattro punti critici di $f=x^3-3x+y^3-12y$.
>>> soluzione
**L'hessiana.** $f_{xx}=6x$, $f_{yy}=6y$, $f_{xy}=0$: $D=36xy$.
---
**I punti.** $(1,2)$: $D>0$, $f_{xx}>0$, minimo. $(-1,-2)$: $D>0$, $f_{xx}<0$, massimo. $(1,-2)$ e $(-1,2)$: $D<0$, selle. Coincide con l'analisi fatta separando le variabili.
:::

::: esercizio Estremi globali su un quadrato [medio]
Trova minimo e massimo globali di $f=x^2+y^2-2x$ sul quadrato $0\le x\le3$, $0\le y\le2$.
>>> soluzione
**Dentro.** $2x-2=0$, $2y=0$: $(1,0)$, che sta sul bordo; punti critici interni mancano.
---
**Sul bordo.** $f=(x-1)^2+y^2-1$: è il quadrato della distanza da $(1,0)$, meno $1$.
---
**I valori.** Minimo $-1$ in $(1,0)$. Massimo nel vertice più lontano, $(3,2)$: $f=4+4-1=7$. Weierstrass garantisce che entrambi esistono.
:::

::: esercizio Convessità al variare di un parametro [medio]
Per quali $a$ la funzione $f=x^2+a\,xy+y^2$ è convessa? Che cosa succede nell'origine per $a=2$ e per $a=3$?
>>> soluzione
**L'hessiana.** $\begin{pmatrix}2&a\\a&2\end{pmatrix}$, autovalori $2\pm a$. Entrambi maggiori o uguali a zero per $-2\le a\le2$.
---
**$a=2$.** $f=(x+y)^2$: una valle piatta, con minimi su tutta la retta $x+y=0$.
---
**$a=3$.** Autovalori $5$ e $-1$: sella. È l'esempio del laboratorio nella stazione precedente.
:::

::: esercizio Disuguaglianza fra media aritmetica e geometrica [avanzato]
Usando la convessità di $-\ln x$ dimostra che per $a,b>0$ vale $\sqrt{ab}\le\tfrac{a+b}2$. Come si estende a $n$ numeri?
>>> soluzione
**La convessità.** $(-\ln x)''=\tfrac1{x^2}>0$. Con $t=\tfrac12$: $-\ln\tfrac{a+b}2\le-\tfrac{\ln a+\ln b}2$.
---
**La conclusione.** Cambiando segno, $\ln\sqrt{ab}\le\ln\tfrac{a+b}2$, e il logaritmo è crescente.
---
**In generale.** La disuguaglianza della corda vale per medie di molti punti (disuguaglianza di Jensen): $\sqrt[n]{a_1\cdots a_n}\le\tfrac{a_1+\dots+a_n}n$. La stessa idea dà la non negatività della divergenza fra distribuzioni, vista nel settore di probabilità.
:::

## Hai capito? {#domande}

::: domanda Segni degli autovalori dell'hessiana
In un punto critico gli autovalori dell'hessiana sono $-2$ e $-7$. È:
( ) Un minimo, perché il prodotto è positivo. | Il prodotto positivo esclude la sella; il segno comune dice quale estremo.
(x) Un massimo. | La superficie si piega in giù in ogni direzione.
( ) Una sella. | Servirebbero segni opposti.
:::

::: domanda Conseguenze della convessità
$f$ è convessa e la discesa si è fermata in un punto con gradiente zero. Allora:
(x) Quel punto è un minimo globale. | Per una funzione convessa la tangente orizzontale è un pavimento per tutto il grafico.
( ) Conviene ripartire da altri punti per sicurezza. | Il valore trovato sarebbe lo stesso.
( ) Il minimo è sicuramente uno solo. | Il valore è unico; i punti che lo raggiungono possono essere molti.
:::

::: domanda Condizioni di esistenza di un minimo
Quale funzione continua ha di sicuro un minimo globale?
( ) Una qualunque, definita su tutto il piano. | $x$ scende senza fine.
( ) Una positiva su tutto il piano. | $e^x$ è positiva e il suo estremo inferiore, zero, resta irraggiunto.
(x) Una qualunque, su un disco con il suo bordo. | È il teorema di Weierstrass: insieme chiuso e limitato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $D=f_{xx}f_{yy}-f_{xy}^2$: positivo, un estremo; negativo, una sella; zero, si guarda altrove.
- In più variabili decidono i segni degli autovalori dell'hessiana.
- Su un insieme chiuso e limitato minimo e massimo esistono sempre.
- In una funzione convessa ogni minimo locale è globale.
:::

**Prima di questa lezione**: [Minimi e punti critici](unit:ottimizzazione-libera-e-vincolata-1). Per gli autovalori di una forma: [Il teorema spettrale](unit:teorema-spettrale-e-forme-quadratiche-2).

**Dopo questa lezione**: [Moltiplicatori di Lagrange](unit:ottimizzazione-libera-e-vincolata-3).

**Per approfondire**: S. Boyd e L. Vandenberghe, *Convex Optimization*, i capitoli 2 e 3; C. Isenberg, *The Science of Soap Films and Soap Bubbles*.
