---
unit: integrali-propri-e-impropri-4
titolo: Integrali impropri
sottotitolo: Regioni infinite con area finita, dalla fuga di un razzo alla vita media di un atomo
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Lavoro su una distanza infinita
Un razzo deve allontanarsi dalla Terra senza più tornare. La gravità lo tira sempre, a qualunque distanza, e la strada è infinita: il lavoro da fare è una somma di infiniti contributi positivi. Eppure alla partenza basta una velocità di $11{,}2$ chilometri al secondo. Come può una spesa che continua per sempre avere un totale finito?
:::

La stessa domanda si era posta per le serie: infiniti addendi possono avere una somma. Qui gli addendi sono strisce, e la regione si estende senza fine lungo l'asse, oppure si alza senza fine vicino a un punto. In entrambi i casi l'integrale si definisce come limite di integrali ordinari. Poi serve un criterio per sapere se quel limite esiste, spesso senza calcolarlo.

## L'idea in parole {#idea}

::: idea Una gara fra larghezza e altezza
La regione si allunga e si assottiglia insieme. Se si assottiglia abbastanza in fretta l'area ha un tetto; se si assottiglia troppo piano cresce oltre ogni limite. Il confine passa per $\tfrac1x$, che sta dalla parte sbagliata.
:::

Si pensi a una striscia di vernice che un pittore stende camminando in linea retta. A ogni passo ne lascia una riga più sottile. Se ogni riga è la metà della precedente, un secchio basta per l'eternità, e avanza. Se le righe calano come $\tfrac12,\tfrac13,\tfrac14,\dots$ nessun secchio è abbastanza grande, perché il fabbisogno cresce sempre, anche se con una lentezza esasperante.

Lo stesso vale in verticale. Sotto $\tfrac1{\sqrt x}$ fra $0$ e $1$ la regione è alta senza limite, e la sua area è $2$: la guglia è infinita e così sottile che contiene poco.

L'analogia ha due limiti.

- Il pittore procede a passi. Un integrale scorre con continuità, e il confronto con una serie va giustificato.
- La vernice ha uno spessore minimo, quello di una molecola. L'area matematica può essere sottile quanto si vuole.

## L'esperimento guidato {#esperimento}

::: previsione Divergenza logaritmica
L'area sotto $\tfrac1x$ da $1$ a $1\,000\,000$ vale circa:
( ) $1$
(x) $14$
( ) $1000$
( ) $500\,000$
>>> esito
È $\ln(10^6)=13{,}8$. L'area cresce di $2{,}3$ ogni volta che la distanza si moltiplica per dieci. Per arrivare a $100$ servirebbe $x\approx2{,}7\cdot10^{43}$. Cresce senza fine, e nessun esperimento numerico la distinguerebbe a colpo sicuro da una che si ferma.
:::

::: laboratorio funzioni
{"vista":"improprio","f":"1/x^2","a":1,"b":3,"fino":1000,"limite":1,"scelte":[{"nome":"1/x²","f":"1/x^2","a":1,"b":3,"fino":1000,"limite":1},{"nome":"1/x","f":"1/x","a":1,"b":3,"fino":1000,"limite":null},{"nome":"1/x^(3/2)","f":"1/x^1.5","a":1,"b":3,"fino":1000,"limite":2},{"nome":"e^(−x)","f":"exp(-x)","a":0,"b":2,"fino":20,"limite":1}]}
---
Per ogni funzione cerca il punto $b$ dopo il quale manca meno di $0{,}01$ al valore limite. In quale caso basta poco, in quale serve andare lontanissimo? Poi confronta $\tfrac1x$ con $\tfrac1{x^{1{,}5}}$ nei primi dieci passi: a occhio, si riconosce quella che si ferma?
:::

Per $e^{-x}$ basta arrivare a $4{,}6$; per $\tfrac1{x^2}$ serve $100$; per $\tfrac1{x^{1{,}5}}$ servirebbe $40\,000$, oltre la corsa del laboratorio. Vicino all'origine le tre curve si somigliano. Decide il comportamento lontano, e lì contano soltanto gli ordini di grandezza. È la ragione per cui un calcolo numerico da solo può ingannare: una somma che si muove poco può essere vicina al suo valore finale, oppure può essere un logaritmo che cresce con pazienza. Prima si stabilisce che l'integrale converge, poi si calcola.

## Il formalismo {#formalismo}

::: definizione Integrale improprio
$\displaystyle\int_a^\infty f(x)\,dx=\lim_{b\to\infty}\int_a^bf(x)\,dx$. Se $f$ è illimitata vicino ad $a$, $\displaystyle\int_a^bf(x)\,dx=\lim_{c\to a^+}\int_c^bf(x)\,dx$. L'integrale **converge** se il limite esiste ed è finito, altrimenti **diverge**.
:::

::: lettura L'area raccolta e la coda
{"w":412,"h":250,"items":[{"t":"poly","pts":[[78,216],[78.0,64.0],[80.1,75.5],[82.2,85.7],[84.2,94.8],[86.3,103.0],[88.4,110.4],[90.5,117.1],[92.6,123.2],[94.6,128.8],[96.7,133.8],[98.8,138.4],[100.9,142.7],[103.0,146.6],[105.0,150.2],[107.1,153.5],[109.2,156.6],[111.3,159.5],[113.4,162.1],[115.4,164.6],[117.5,166.9],[119.6,169.1],[121.7,171.1],[123.8,173.0],[125.8,174.8],[127.9,176.4],[130.0,178.0],[132.1,179.5],[134.2,180.9],[136.2,182.2],[138.3,183.4],[140.4,184.6],[142.5,185.7],[144.6,186.8],[146.6,187.8],[148.7,188.7],[150.8,189.6],[152.9,190.5],[155.0,191.3],[157.0,192.1],[159.1,192.8],[161.2,193.5],[163.3,194.2],[165.4,194.8],[167.4,195.5],[169.5,196.0],[171.6,196.6],[173.7,197.2],[175.8,197.7],[177.8,198.2],[179.9,198.7],[182.0,199.1],[184.1,199.6],[186.2,200.0],[188.2,200.4],[190.3,200.8],[192.4,201.2],[194.5,201.5],[196.6,201.9],[198.6,202.2],[200.7,202.5],[202.8,202.9],[202.8,216]],"close":true,"fill":true,"c":"force2","parte":"a"},{"t":"poly","pts":[[202.8,216],[202.8,202.9],[206.1,203.3],[209.4,203.8],[212.7,204.2],[216.0,204.6],[219.3,205.0],[222.6,205.4],[225.9,205.7],[229.1,206.0],[232.4,206.4],[235.7,206.7],[239.0,206.9],[242.3,207.2],[245.6,207.5],[248.9,207.7],[252.2,208.0],[255.5,208.2],[258.8,208.4],[262.1,208.6],[265.4,208.8],[268.7,209.0],[272.0,209.2],[275.3,209.4],[278.5,209.6],[281.8,209.7],[285.1,209.9],[288.4,210.0],[291.7,210.2],[295.0,210.3],[298.3,210.5],[301.6,210.6],[304.9,210.7],[308.2,210.8],[311.5,211.0],[314.8,211.1],[318.1,211.2],[321.4,211.3],[324.7,211.4],[327.9,211.5],[331.2,211.6],[334.5,211.7],[337.8,211.8],[341.1,211.9],[344.4,211.9],[347.7,212.0],[351.0,212.1],[354.3,212.2],[357.6,212.3],[360.9,212.3],[364.2,212.4],[367.5,212.5],[370.8,212.5],[374.1,212.6],[377.3,212.7],[380.6,212.7],[383.9,212.8],[387.2,212.9],[390.5,212.9],[393.8,213.0],[397.1,213.0],[400.4,213.1],[400.4,216]],"close":true,"fill":true,"c":"force","parte":"c"},{"t":"line","p":[20.8,216,405.6,216],"c":"muted","w":1.4},{"t":"line","p":[26,225.1,26,26.0],"c":"muted","w":1.4},{"t":"poly","pts":[[72.8,28.3],[78.3,65.5],[83.7,92.6],[89.2,113.0],[94.6,128.8],[100.1,141.1],[105.6,151.1],[111.0,159.1],[116.5,165.8],[121.9,171.3],[127.4,176.0],[132.9,180.0],[138.3,183.4],[143.8,186.4],[149.2,188.9],[154.7,191.2],[160.2,193.2],[165.6,194.9],[171.1,196.5],[176.5,197.9],[182.0,199.1],[187.5,200.2],[192.9,201.2],[198.4,202.2],[203.8,203.0],[209.3,203.8],[214.8,204.5],[220.2,205.1],[225.7,205.7],[231.1,206.2],[236.6,206.7],[242.1,207.2],[247.5,207.6],[253.0,208.0],[258.4,208.4],[263.9,208.7],[269.4,209.1],[274.8,209.4],[280.3,209.6],[285.7,209.9],[291.2,210.2],[296.7,210.4],[302.1,210.6],[307.6,210.8],[313.0,211.0],[318.5,211.2],[324.0,211.4],[329.4,211.5],[334.9,211.7],[340.3,211.8],[345.8,212.0],[351.3,212.1],[356.7,212.2],[362.2,212.4],[367.6,212.5],[373.1,212.6],[378.6,212.7],[384.0,212.8],[389.5,212.9],[394.9,213.0],[400.4,213.1]],"c":"ax","w":3},{"t":"line","p":[202.8,223.6,202.8,121.8],"c":"force3","w":2.6,"dash":true,"parte":"b"},{"t":"text","p":[202.8,240],"s":"b","size":18,"c":"force3","i":true,"parte":"b"},{"t":"text","p":[78,237],"s":"1","size":16,"c":"muted"},{"t":"text","p":[154.6,112.4],"s":"1 − 1/b","size":17,"c":"force2","a":"start","parte":"a"},{"t":"text","p":[274.4,185.6],"s":"1/b","size":17,"c":"force","parte":"c"},{"t":"text","p":[345.2,185.6],"s":"coda","size":15,"c":"force","parte":"c"}]}
---
$$\int_1^\infty\frac{dx}{x^2}=\parte{a}{1-\frac1b}+\parte{c}{\frac1b}\qquad\parte{b}{b\to\infty}$$

[a] $1-\tfrac1b$ : l'area già raccolta, un integrale ordinario
[c] $\tfrac1b$ : la coda, infinita per lunghezza e sempre più leggera
[b] $b$ : il confine mobile: spostandolo la coda svanisce
:::

::: legge Integrali delle potenze
$\displaystyle\int_1^\infty\frac{dx}{x^p}$ converge per $p>1$, con valore $\tfrac1{p-1}$, e diverge per $p\le1$. $\displaystyle\int_0^1\frac{dx}{x^p}$ converge per $p<1$, con valore $\tfrac1{1-p}$, e diverge per $p\ge1$.
:::

Le due metà si rispecchiano. Lontano serve scendere in fretta, vicino a zero serve salire piano. La funzione $\tfrac1x$ sta proprio sul confine e fallisce in entrambe.

Quasi tutti gli altri integrali si giudicano per confronto, senza calcolarli. Con $f$ e $g$ positive:

- se $f\le g$ e $\int g$ converge, converge anche $\int f$; se $f\ge g$ e $\int g$ diverge, diverge anche $\int f$;
- se $\tfrac fg$ tende a un numero positivo, i due integrali hanno lo stesso destino: basta il termine dominante;
- se $\int|f|$ converge, converge anche $\int f$: i segni possono soltanto aiutare.

Un integrale con più difficoltà si divide in pezzi con una difficoltà ciascuno, e deve convergere ogni pezzo. $\int_0^\infty\tfrac{dx}{\sqrt x\,(1+x)}$ è cattivo ai due estremi: vicino a zero somiglia a $x^{-1/2}$ e converge, lontano somiglia a $x^{-3/2}$ e converge. Con la sostituzione $x=t^2$ si trova anche il valore, $\pi$.

Lo stesso confronto lega integrali e serie. Se $f$ è positiva e decrescente, $\sum f(n)$ e $\int_1^\infty f(x)\,dx$ convergono insieme o divergono insieme: le strisce larghe uno a destra stanno sotto la curva, quelle a sinistra sopra. Per questo $\sum\tfrac1n$ diverge come il logaritmo e $\sum\tfrac1{n^2}$ converge.

::: approfondimento Solido di Torricelli
Facendo ruotare $y=\tfrac1x$, per $x\ge1$, attorno all'asse si ottiene una tromba lunga all'infinito. Il suo volume è $\int_1^\infty\tfrac\pi{x^2}dx=\pi$; la sua superficie supera $2\pi\int_1^\infty\tfrac{dx}x$, che è infinita. Si può riempire di vernice e manca la vernice per dipingerla. Evangelista Torricelli scoprì il risultato nel 1641, e i filosofi ne furono turbati: Hobbes scrisse che per capirlo occorreva essere pazzi, più che logici o geometri. Il paradosso si scioglie guardando le unità: il volume si misura in metri cubi, la superficie in metri quadrati, e per dipingere si usa uno strato di spessore costante, che dopo un certo punto è più largo della tromba stessa.
:::

## Le dimostrazioni {#dimostrazione}

**Le potenze lontano.** Per $p\neq1$ si ha $\int_1^bx^{-p}dx=\tfrac{b^{1-p}-1}{1-p}$. Se $p>1$ la potenza $b^{1-p}$ tende a zero e resta $\tfrac1{p-1}$; se $p<1$ cresce senza limite. Per $p=1$ l'integrale è $\ln b$, che diverge. $\square$

**Il confronto.** Sia $0\le f\le g$. La funzione $A(b)=\int_a^bf$ è crescente, perché $f\ge0$, e resta sotto $\int_a^\infty g$. Una funzione crescente e limitata ha limite, per la completezza dei numeri reali. $\square$

**La coda della campana.** Per $x\ge L$ vale $1\le\tfrac xL$, quindi $\int_L^\infty e^{-x^2}dx\le\tfrac1L\int_L^\infty x\,e^{-x^2}dx=\tfrac{e^{-L^2}}{2L}$. Per $L=5$ il tetto è $1{,}4\cdot10^{-12}$: fermarsi lì basta per qualunque uso. $\square$

## Esempi svolti {#esempi}

::: esempio Velocità di fuga
Quanto lavoro serve per portare una massa $m$ dalla superficie della Terra, di raggio $R=6371$ km, infinitamente lontano?

**L'integrale.** La forza a distanza $r$ è $mg\tfrac{R^2}{r^2}$, con $g=9{,}81$ m/s². $L=\int_R^\infty mg\tfrac{R^2}{r^2}\,dr=mgR^2\left[-\tfrac1r\right]_R^\infty=mgR$.

**Il significato.** Uscire dal pozzo per sempre costa quanto salire di un raggio terrestre con gravità costante.

**La velocità.** $\tfrac12mv^2=mgR$ dà $v=\sqrt{2gR}=11{,}2$ km/s, uguale per un sasso e per un'astronave. Il conto trascura l'aria, che per un lancio vero aggiunge una spesa consistente nei primi chilometri.
:::

::: esempio Vita media di un nucleo radioattivo
Un nucleo di carbonio 14 decade con densità di probabilità $\lambda e^{-\lambda t}$, e metà dei nuclei decade in $5730$ anni. Qual è la vita media?

**Il totale.** $\int_0^\infty\lambda e^{-\lambda t}dt=\big[-e^{-\lambda t}\big]_0^\infty=1$: prima o poi ogni nucleo decade.

**La media.** Per parti, $\int_0^\infty t\,\lambda e^{-\lambda t}dt=\big[-t\,e^{-\lambda t}\big]_0^\infty+\int_0^\infty e^{-\lambda t}dt=\tfrac1\lambda$.

**Il numero.** Da $e^{-5730\lambda}=\tfrac12$ si ha $\tfrac1\lambda=\tfrac{5730}{\ln2}=8267$ anni, più della metà vita: i pochi nuclei longevi alzano la media.
:::

::: esempio Criterio del confronto
Converge $\int_1^\infty\tfrac{\sqrt x+3}{x^2+\sin x}\,dx$? E quanto pesa la coda dopo $x=10\,000$?

**Il termine dominante.** Lontano il numeratore si comporta come $\sqrt x$, il denominatore come $x^2$: il rapporto con $x^{-3/2}$ tende a $1$. Poiché $\tfrac32>1$, converge.

**La coda.** Circa $\int_{10^4}^\infty x^{-3/2}dx=\tfrac2{\sqrt{10^4}}=0{,}02$. Per avere tre decimali giusti con le sole strisce servirebbe arrivare oltre i sedici milioni; conviene aggiungere la stima della coda al valore calcolato.
:::

Il programma taglia la campana $e^{-x^2}$ sempre più lontano. La seconda colonna è l'area fino al taglio, la terza il tetto della coda.

```python Tagliare una coda con garanzia
from math import exp, pi, sqrt

def area(L, n=2000):
    h = L / n
    return h * sum(exp(-((k + 0.5) * h) ** 2) for k in range(n))

for L in (1, 2, 3, 4, 5):
    tetto = exp(-L * L) / (2 * L)
    print(f"L = {L}: {area(L):.7f}   {tetto:.1e}")
print(f"valore esatto: {sqrt(pi) / 2:.7f}")
>>> uscita
L = 1: 0.7468241   1.8e-01
L = 2: 0.8820814   4.6e-03
L = 3: 0.8862073   2.1e-05
L = 4: 0.8862269   1.4e-08
L = 5: 0.8862269   1.4e-12
valore esatto: 0.8862269
```

Con $L=4$ le sette cifre scritte sono già tutte giuste. Il valore $\tfrac{\sqrt\pi}2$ si dimostra con gli integrali doppi, in una delle prossime stazioni.

## Gli errori tipici {#errori}

::: errore Integrando infinitesimo e convergenza
$\tfrac1x$ tende a zero e la sua area è infinita. Andare a zero è necessario nei casi ordinari e resta insufficiente: conta la velocità.
:::

::: errore Compensazione di due infiniti
$\int_{-\infty}^\infty x\,dx$ sembra zero per simmetria. La definizione chiede che le due metà convergano ciascuna per conto suo, e qui entrambe divergono: l'integrale non esiste.
:::

::: errore Singolarità interna trascurata
$\int_0^3\tfrac{dx}{(x-1)^2}$ è improprio in $x=1$, dentro l'intervallo. Si divide lì, e ciascun pezzo diverge. Gli estremi sono soltanto il primo posto in cui guardare.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo di due integrali impropri [base]
Calcola $\int_0^\infty e^{-3x}dx$ e $\int_0^1\tfrac{dx}{\sqrt x}$.
>>> soluzione
**Il primo.** $\left[-\tfrac13e^{-3x}\right]_0^b=\tfrac13(1-e^{-3b})\to\tfrac13$.
---
**Il secondo.** $\big[2\sqrt x\big]_c^1=2-2\sqrt c\to2$ per $c\to0^+$.
:::

::: esercizio Studio della convergenza [base]
Decidi senza calcolare: $\int_1^\infty\tfrac{dx}{x^2+\sqrt x}$, $\int_1^\infty\tfrac{x}{x^2+5}\,dx$, $\int_0^1\tfrac{\cos x}{x^{1/3}}\,dx$.
>>> soluzione
**Il primo.** Sta sotto $\tfrac1{x^2}$: converge.
---
**Il secondo.** Lontano si comporta come $\tfrac1x$: diverge.
---
**Il terzo.** Vicino a zero è come $x^{-1/3}$, con $p=\tfrac13<1$: converge.
:::

::: esercizio Energia dissipata da un condensatore [medio]
Un condensatore di capacità $C$, carico alla tensione $V$, si scarica su una resistenza $R$. La potenza dissipata è $P(t)=\tfrac{V^2}Re^{-2t/RC}$. Trova l'energia totale. Che ruolo ha $R$?
>>> soluzione
**L'integrale.** $\int_0^\infty\tfrac{V^2}Re^{-2t/RC}dt=\tfrac{V^2}R\cdot\tfrac{RC}2=\tfrac12CV^2$.
---
**La lettura.** $R$ si cancella: decide in quanto tempo l'energia esce, mentre il totale era già scritto nella carica iniziale.
:::

::: esercizio Funzione Gamma e fattoriale [medio]
Mostra che $\Gamma_n=\int_0^\infty x^ne^{-x}dx$ soddisfa $\Gamma_n=n\,\Gamma_{n-1}$ e deduci $\Gamma_n=n!$.
>>> soluzione
**Le parti.** $\big[-x^ne^{-x}\big]_0^\infty+n\int_0^\infty x^{n-1}e^{-x}dx$, e il primo termine è zero perché l'esponenziale batte ogni potenza.
---
**La catena.** $\Gamma_0=\int_0^\infty e^{-x}dx=1$, quindi $\Gamma_n=n(n-1)\cdots1=n!$.
---
**Il guadagno.** L'integrale ha senso anche per $n=\tfrac12$: il fattoriale si estende ai numeri che stanno fra gli interi, e $\Gamma_{1/2}=\tfrac{\sqrt\pi}2$.
:::

::: esercizio Integrale di Dirichlet [avanzato]
Dimostra per parti che $\int_1^\infty\tfrac{\sin x}x\,dx$ converge. Perché il confronto con $\tfrac1x$ da solo lascia la domanda aperta?
>>> soluzione
**Le parti.** $\int_1^b\tfrac{\sin x}x\,dx=\left[-\tfrac{\cos x}x\right]_1^b-\int_1^b\tfrac{\cos x}{x^2}\,dx$.
---
**I due pezzi.** Il primo tende a $\cos1$. Il secondo converge assolutamente, perché $\left\vert\tfrac{\cos x}{x^2}\right\vert\le\tfrac1{x^2}$.
---
**Il confronto.** $\left\vert\tfrac{\sin x}x\right\vert\le\tfrac1x$, che diverge: un tetto infinito è privo di informazione. In effetti $\int_1^\infty\left\vert\tfrac{\sin x}x\right\vert dx$ diverge, e la convergenza viene dalle cancellazioni, come nella serie armonica a segni alterni.
:::

## Hai capito? {#domande}

::: domanda Maggiorazione e valore dell'integrale
$0\le f(x)\le\tfrac5{x^3}$ per $x\ge1$, con $f$ continua. Che cosa si sa di $\int_1^\infty f(x)\,dx$?
( ) Vale $\tfrac52$. | Quello è il valore del tetto, e l'integrale di $f$ può essere più piccolo.
(x) Converge, a un valore fra $0$ e $\tfrac52$. | Il confronto dà la convergenza e un tetto: $5\cdot\tfrac12$.
( ) Niente, finché manca una primitiva. | Il confronto serve proprio a farne a meno.
:::

::: domanda Divergenza vicino a zero
Quale di questi integrali fra $0$ e $1$ diverge?
( ) $\int_0^1x^{-0{,}9}dx$ | $p=0{,}9<1$: converge a $10$.
(x) $\int_0^1x^{-1{,}1}dx$ | $p=1{,}1>1$: vicino a zero sale troppo in fretta.
( ) $\int_0^1\ln x\,dx$ | Il logaritmo sale più piano di ogni potenza: vale $-1$.
:::

::: domanda Criterio dell'integrale
Sapendo che $\int_2^\infty\tfrac{dx}{x\ln x}$ diverge, che cosa si conclude su $\sum_{n\ge2}\tfrac1{n\ln n}$?
(x) Diverge anche la serie. | La funzione è positiva e decrescente: integrale e serie hanno lo stesso destino.
( ) La serie converge, perché somma soltanto punti isolati. | Ogni termine vale quanto una striscia larga uno.
( ) Niente: integrali e serie sono oggetti diversi. | Il criterio integrale li collega, sotto queste ipotesi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un integrale improprio è un limite di integrali ordinari.
- Lontano $\tfrac1{x^p}$ converge per $p>1$, vicino a zero per $p<1$.
- Il termine dominante decide, per confronto.
- Prima di calcolare si cercano i punti cattivi, anche dentro l'intervallo.
:::

**Prima di questa lezione**: [Ricerca delle primitive](unit:integrali-propri-e-impropri-3).

**Dopo questa lezione**: [Serie di potenze](unit:serie-di-potenze-e-di-fourier-1).

**Per approfondire**: P. Mancosu, *Philosophy of Mathematics and Mathematical Practice in the Seventeenth Century*, sulla tromba di Torricelli; M. Spivak, *Calculus*, il capitolo 19.
