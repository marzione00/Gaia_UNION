---
unit: metodi-kernel-2
titolo: Il trucco del kernel
sottotitolo: Lavorare in mille dimensioni senza mai andarci
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Classe centrale non separabile linearmente
Una dose bassa non cura, una dose alta fa male, una dose media guarisce. Su una retta, i pazienti guariti stanno in mezzo e gli altri ai due lati. Nessuna soglia li separa. Eppure un metodo che traccia soltanto soglie può risolvere il problema, se prima si aggiunge una colonna.
:::

La colonna è $x^2$. Sollevando ogni punto all'altezza del suo quadrato, i guariti restano in basso e una retta orizzontale li divide dagli altri. Con molte misure, però, le colonne da aggiungere diventano milioni. Il trucco sta nel non scriverle mai.

## L'idea in parole {#idea}

::: idea Conoscersi soltanto per somiglianza
Un archivista bendato deve ordinare fotografie di volti. Può soltanto chiedere a un assistente: «quanto si somigliano queste due?». Con abbastanza risposte può raggrupparle, dividerle, dire a quali somiglia una foto nuova. Il colore di un occhio gli resterà ignoto, e per il suo lavoro le somiglianze bastano.
:::

La funzione che risponde alla domanda si chiama **kernel**.

L'analogia ha due limiti.

- Le somiglianze di un kernel devono essere coerenti fra loro. Una tabella di voti dati a caso può essere impossibile da realizzare con dei punti.
- L'archivista impara dalle risposte. Il kernel lo sceglie chi costruisce il modello, prima di vedere i dati.

## L'esperimento guidato {#esperimento}

::: previsione Numero di monomi
Una cifra scritta a mano ha $64$ quadretti. Vuoi tutte le colonne fatte con prodotti di al massimo quattro quadretti. Quante sono?
( ) $256$.
( ) Circa $4000$.
(x) Più di $800\,000$.
( ) $64^4$, quasi diciassette milioni.
>>> esito
Sono $\binom{68}4=814\,385$. Il kernel $(x\cdot x'+1)^4$ dà lo stesso prodotto scalare fra due cifre con $64$ moltiplicazioni, una somma e una potenza.
:::

::: laboratorio margine
{"vista":"salita"}
---
Solleva i punti e guarda quando una riga orizzontale li divide. Poi leggi la tabella delle somiglianze: con quale kernel i due gruppi si vedono già a occhio?
:::

Nella tabella ogni casella è una coppia di pazienti, e il colore dice quanto si somigliano. Con il prodotto semplice le dosi basse somigliano fra loro e sono l'opposto delle alte, eppure appartengono allo stesso gruppo: la tabella racconta una storia sbagliata. Con la campana compaiono tre quadrati lungo la diagonale, uno per le dosi basse, uno per le medie, uno per le alte. Il gruppo di mezzo ora si vede, e un metodo che legge soltanto la tabella lo può isolare.

## Il formalismo {#formalismo}

Una funzione $\varphi$ porta ogni punto in uno spazio con più coordinate. Un confine dritto lassù è curvo quaggiù.

::: lettura Kernel
{"w":422,"h":212,"items":[{"t":"poly","pts":[[29.0,14.1],[33.0,25.5],[37.1,36.5],[41.1,47.1],[45.1,57.4],[49.2,67.2],[53.2,76.7],[57.2,85.8],[61.3,94.5],[65.3,102.8],[69.3,110.7],[73.4,118.2],[77.4,125.4],[81.4,132.1],[85.5,138.5],[89.5,144.5],[93.5,150.1],[97.6,155.3],[101.6,160.2],[105.6,164.6],[109.7,168.7],[113.7,172.3],[117.7,175.6],[121.8,178.5],[125.8,181.0],[129.8,183.2],[133.9,184.9],[137.9,186.3],[141.9,187.2],[146.0,187.8],[150.0,188.0],[154.0,187.8],[158.1,187.2],[162.1,186.3],[166.1,184.9],[170.2,183.2],[174.2,181.0],[178.2,178.5],[182.3,175.6],[186.3,172.3],[190.3,168.7],[194.4,164.6],[198.4,160.2],[202.4,155.3],[206.5,150.1],[210.5,144.5],[214.5,138.5],[218.6,132.1],[222.6,125.4],[226.6,118.2],[230.7,110.7],[234.7,102.8],[238.7,94.5],[242.8,85.8],[246.8,76.7],[250.8,67.2],[254.9,57.4],[258.9,47.1],[262.9,36.5],[267.0,25.5],[271.0,14.1]],"c":"muted","w":1.6},{"t":"line","p":[18,188,282,188],"c":"muted","w":1.4},{"t":"line","p":[18,144.3,282,144.3],"c":"accent","w":2.4,"dash":true,"parte":"f"},{"t":"line","p":[35.6,188,35.6,32.5],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[35.6,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[35.6,32.5,5.5],"c":"force2","parte":"f"},{"t":"line","p":[53.2,188,53.2,76.7],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[53.2,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[53.2,76.7,5.5],"c":"force2","parte":"f"},{"t":"line","p":[66.4,188,66.4,105.0],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[66.4,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[66.4,105.0,5.5],"c":"force2","parte":"f"},{"t":"line","p":[110.4,188,110.4,169.4],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[110.4,188,5],"c":"force","parte":"k"},{"t":"circle","p":[110.4,169.4,5.5],"c":"force","parte":"f"},{"t":"line","p":[128.0,188,128.0,182.2],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[128.0,188,5],"c":"force","parte":"k"},{"t":"circle","p":[128.0,182.2,5.5],"c":"force","parte":"f"},{"t":"line","p":[150,188,150,188],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[150,188,5],"c":"force","parte":"k"},{"t":"circle","p":[150,188,5.5],"c":"force","parte":"f"},{"t":"line","p":[163.2,188,163.2,185.9],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[163.2,188,5],"c":"force","parte":"k"},{"t":"circle","p":[163.2,185.9,5.5],"c":"force","parte":"f"},{"t":"line","p":[185.2,188,185.2,173.3],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[185.2,188,5],"c":"force","parte":"k"},{"t":"circle","p":[185.2,173.3,5.5],"c":"force","parte":"f"},{"t":"line","p":[224.8,188,224.8,121.5],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[224.8,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[224.8,121.5,5.5],"c":"force2","parte":"f"},{"t":"line","p":[242.4,188,242.4,86.6],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[242.4,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[242.4,86.6,5.5],"c":"force2","parte":"f"},{"t":"line","p":[260.0,188,260.0,44.2],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[260.0,188,5],"c":"force2","parte":"k"},{"t":"circle","p":[260.0,44.2,5.5],"c":"force2","parte":"f"},{"t":"text","p":[296,131.3],"s":"lassù basta","size":15,"c":"accent","a":"start","parte":"f"},{"t":"text","p":[296,149.3],"s":"una riga","size":15,"c":"accent","a":"start","parte":"f"},{"t":"text","p":[296,186],"s":"quaggiù nessuna","size":15,"c":"ax","a":"start","parte":"k"},{"t":"text","p":[296,204],"s":"soglia li divide","size":15,"c":"ax","a":"start","parte":"k"}]}
---
I punti vicini allo zero contro quelli lontani. Con la coordinata in più $x^2$ si alzano su una parabola, e i due gruppi si separano con una riga.

$$\parte{k}{K(x,x')}=\parte{f}{\varphi(x)\cdot\varphi(x')}$$

[k] somiglianza : un numero calcolato dai due punti di partenza, senza passare dalle nuove coordinate
[f] prodotto scalare lontano : quello che si otterrebbe scrivendo tutte le nuove coordinate
:::

Nella strada più larga i dati compaiono soltanto in prodotti $x_i\cdot x_j$. Si sostituiscono con $K(x_i,x_j)$, e la regola diventa

$$f(x)=\sum_i\alpha_iy_i\,K(x_i,x)+b.$$

| kernel | formula | nuove coordinate |
|---|---|---|
| lineare | $x\cdot x'$ | le stesse |
| polinomio di grado $d$ | $(x\cdot x'+1)^d$ | $\binom{p+d}d$, tutti i prodotti fino a $d$ misure |
| gaussiano, o campana | $e^{-\gamma\lVert x-x'\rVert^2}$ | infinite |

Il kernel gaussiano vale $1$ fra un punto e se stesso e cala con la distanza. Il parametro $\gamma$ dice quanto in fretta: è l'inverso di una distanza al quadrato, oltre la quale due punti si ignorano.

::: legge Caratterizzazione dei kernel ammissibili
Una funzione simmetrica $K$ è un prodotto scalare in qualche spazio se e solo se, per ogni scelta di punti, la tabella $K_{ij}=K(x_i,x_j)$ soddisfa $\sum_{i,j}c_ic_jK_{ij}\ge0$ per tutti i numeri $c_i$.
:::

Con questa regola si costruiscono kernel per oggetti privi di coordinate, come parole, molecole, grafi. Basta una misura di somiglianza coerente. Somme e prodotti di kernel sono ancora kernel.

**Il prezzo.** Si evitano le colonne e si paga in righe. La tabella ha $n^2$ numeri: con mille dati un milione, con centomila dieci miliardi. I kernel brillano con pochi dati e molte misure.

**Altri metodi con lo stesso trucco.** La strada più larga è soltanto il primo caso. Nella regressione con il freno $\lambda$ la soluzione si può scrivere come somma sui dati, e la previsione diventa

$$f(x)=\sum_ic_iK(x_i,x),\qquad c=(K+\lambda I)^{-1}y.$$

È una curva ottenuta sommando una campana per ogni dato, ciascuna con la sua altezza. Anche i gruppi, le distanze, le componenti principali si riscrivono così: ovunque si trovi un prodotto scalare fra due dati, si può mettere una somiglianza.

**Quale scegliere.** Il lineare se le misure sono già tantissime, come le parole di un testo. Il polinomio se contano i prodotti fra poche misure. La campana negli altri casi, con le misure portate sulla stessa scala e $\gamma$ scelto con la validazione.

::: approfondimento Teorema di Mercer e kernel per sequenze
Il teorema sulle somiglianze lecite viene da un lavoro di James Mercer del $1909$ sulle equazioni integrali. A usarlo per riconoscere forme furono Mark Ajzerman, Emmanuil Braverman e Lev Rozonoer a Mosca nel $1964$. Nel $1992$ Bernhard Boser, Isabelle Guyon e Vladimir Vapnik lo unirono alla strada più larga. Dieci anni dopo, un kernel che conta quante brevi sequenze di amminoacidi due proteine hanno in comune permise di assegnarle alle loro famiglie senza allinearle una per una. Per calcolarlo le proteine restano parole: nessuno ne scrive le coordinate.
:::

## Le dimostrazioni {#dimostrazione}

**Il quadrato, scritto per esteso.** Con due misure

$$(x\cdot x'+1)^2=1+2x_1x_1'+2x_2x_2'+x_1^2x_1'^2+x_2^2x_2'^2+2x_1x_2x_1'x_2',$$

cioè $\varphi(x)\cdot\varphi(x')$ con $\varphi(x)=\big(1,\sqrt2x_1,\sqrt2x_2,x_1^2,x_2^2,\sqrt2x_1x_2\big)$. $\square$

**La condizione è necessaria.** Se $K_{ij}=\varphi(x_i)\cdot\varphi(x_j)$, allora $\sum c_ic_jK_{ij}=\big\lVert\sum_ic_i\varphi(x_i)\big\rVert^2\ge0$. $\square$

**Con un numero finito di punti è sufficiente.** Una tabella simmetrica così ha autovalori $\lambda_k\ge0$ e autovettori $u_k$, e $K_{ij}=\sum_k\lambda_ku_{ik}u_{jk}$. Le coordinate $\varphi_k(x_i)=\sqrt{\lambda_k}\,u_{ik}$ la realizzano. $\square$

**La campana ha infinite coordinate.** Con una misura,

$$e^{-\gamma(x-x')^2}=e^{-\gamma x^2}e^{-\gamma x'^2}\sum_{k=0}^\infty\frac{(2\gamma)^k}{k!}x^kx'^k,$$

quindi $\varphi_k(x)=e^{-\gamma x^2}\sqrt{\tfrac{(2\gamma)^k}{k!}}\,x^k$ per $k=0,1,2,\dots$ $\square$

## Esempi svolti {#esempi}

::: esempio Frontiera di un kernel quadratico
Nel laboratorio, con il kernel $(xx'+1)^2$, la strada più larga tocca tre punti: $-1{,}9$ e $1{,}7$ fuori, $0{,}8$ dentro, con $\alpha=0{,}0635$, $0{,}2820$, $0{,}3455$ e $b=1{,}658$. Dove cambia la risposta?

**La funzione.** Sviluppando i quadrati e sommando con i segni, $f(x)\approx1{,}658-0{,}165x-0{,}823x^2$.

**Gli zeri.** $x\approx-1{,}52$ e $x\approx1{,}32$: in mezzo i guariti.

**La lettura.** Il metodo sapeva tracciare soltanto confini dritti. Quaggiù ha prodotto due soglie.
:::

::: esempio Distanza nello spazio delle caratteristiche
Quanto distano $\varphi(x)$ e $\varphi(x')$ con il kernel gaussiano? Calcola per $\gamma=1$ e due punti a distanza $0{,}5$ e $3$.

**La formula.** $\lVert\varphi(x)-\varphi(x')\rVert^2=K(x,x)-2K(x,x')+K(x',x')=2-2K(x,x')$.

**I numeri.** $\sqrt{2-2e^{-0{,}25}}\approx 0{,}67$ e $\sqrt{2-2e^{-9}}\approx 1{,}41$.

**La lettura.** Tutti i punti stanno su una sfera di raggio uno, e i lontani finiscono quasi perpendicolari.
:::

::: esempio Costo del kernel e delle coordinate esplicite
Hai $n$ dati con $p$ misure e vuoi i prodotti a due a due. Scrivere le colonne costa circa $n\,p^2/2$ numeri, la tabella del kernel $n^2$. Con $p=64$, quale è più piccola per $n=500$? E per $n=50\,000$?

**Pochi dati.** Colonne $500\cdot2048\approx 10^6$; tabella $250\,000$: vince il kernel.

**Molti dati.** $10^8$ contro $2{,}5\cdot10^9$: conviene scrivere le colonne.

**La lettura.** Il pareggio è a $n=p^2/2$. Con la campana le colonne sono infinite, e il confronto finisce lì.
:::

```python Un percettrone che vede somiglianze
from math import cos, exp, pi, sin
from random import Random

caso = Random(3)
def anello(n, a, b):
    punti = []
    for _ in range(n):
        r, t = caso.uniform(a, b), caso.uniform(0, 2 * pi)
        punti.append((r * cos(t), r * sin(t)))
    return punti

def raccolta(n):
    d = [(p, 1) for p in anello(n, 0, 1)] + [(p, -1) for p in anello(n, 1.3, 2.3)]
    caso.shuffle(d)
    return d

kernel = {
    "lineare": lambda u, v: u[0] * v[0] + u[1] * v[1] + 1,
    "quadrato": lambda u, v: (u[0] * v[0] + u[1] * v[1] + 1) ** 2,
    "campana": lambda u, v: exp(-((u[0] - v[0]) ** 2 + (u[1] - v[1]) ** 2)),
}
visti, nuovi = raccolta(60), raccolta(500)
for nome, K in kernel.items():
    a = [0] * len(visti)
    def f(x):
        return sum(c * s * K(p, x) for c, (p, s) in zip(a, visti) if c)
    for giro in range(50):
        sbagli = 0
        for i, (p, s) in enumerate(visti):
            if s * f(p) <= 0:
                a[i] += 1
                sbagli += 1
        if not sbagli:
            break
    errore = sum(s * f(p) <= 0 for p, s in nuovi) / len(nuovi)
    print(f"{nome:9} {giro + 1:3} {sum(1 for c in a if c):4} {errore:.3f}")
>>> uscita
lineare    50   91 0.380
quadrato    2   12 0.034
campana     2    9 0.008
```

È lo stesso percettrone della lezione precedente. Al posto dei coefficienti ricorda quante volte ha sbagliato ogni dato, e interroga soltanto il kernel. Le colonne dicono i giri, i dati ricordati, l'errore su mille punti nuovi. Con il prodotto semplice i cinquanta giri finiscono senza trovare un confine, perché un disco e l'anello che lo circonda restano mescolati per ogni retta. Con gli altri due bastano due giri, e a decidere sono una decina di dati su centoventi.

## Gli errori tipici {#errori}

::: errore Funzione non semidefinita positiva
$K(x,x')=-\lVert x-x'\rVert$ sembra ragionevole, e la sua tabella viola la condizione. Il problema della strada perde la convessità, e il programma può restituire risultati senza senso.
:::

::: errore Separabilità in dimensione elevata
In uno spazio abbastanza grande qualunque insieme di punti distinti si separa, anche con le classi assegnate a sorte. Zero errori sui dati visti, con un kernel ricco, è la norma.
:::

::: errore Pesi delle variabili con un kernel non lineare
Con un kernel curvo il peso di una singola misura non esiste più. Per capire che cosa guarda il modello si provano le sue risposte, mescolando una colonna alla volta.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo di tre kernel [base]
Per $x=(1,2)$ e $x'=(3,1)$ calcola il kernel lineare, quello quadrato $(x\cdot x'+1)^2$, la campana con $\gamma=0{,}1$.
>>> soluzione
**I primi due.** $x\cdot x'=5$; $(5+1)^2=36$.
---
**La campana.** La distanza al quadrato è $4+1=5$: $e^{-0{,}5}\approx 0{,}607$.
:::

::: esercizio Coordinate di un kernel quadratico [base]
Per $K(x,x')=(x\cdot x')^2$ con due misure trova $\varphi$, e verificala con $x=(1,2)$, $x'=(3,1)$.
>>> soluzione
**Le coordinate.** $\varphi(x)=(x_1^2,\sqrt2x_1x_2,x_2^2)$.
---
**Il controllo.** $(1,2\sqrt2,4)\cdot(9,3\sqrt2,1)=9+12+4=25=5^2$.
:::

::: esercizio Validità di una funzione kernel [medio]
Su due punti una somiglianza dà la tabella $\begin{pmatrix}1&2\\2&1\end{pmatrix}$. Può venire da un kernel? E $K(x,x')=xx'-1$ per numeri reali? E $K(x,x')=\min(x,x')$ per numeri positivi, sui punti $1$ e $3$?
>>> soluzione
**La tabella.** Con $c=(1,-1)$: $1-4+1=-2<0$. No: due punti non possono somigliarsi più di quanto somiglino a se stessi.
---
**La seconda.** $K(0,0)=-1$: una lunghezza al quadrato negativa. No.
---
**Il minimo.** $\begin{pmatrix}1&1\\1&3\end{pmatrix}$: $c_1^2+2c_1c_2+3c_2^2=(c_1+c_2)^2+2c_2^2\ge0$. Sì, ed è vero per ogni scelta di punti: conta la parte comune dei segmenti $[0,x]$ e $[0,x']$.
:::

::: esercizio Distanza dal centro di un gruppo [medio]
Hai $m$ punti di un gruppo e un kernel. Trova la distanza al quadrato fra $\varphi(x)$ e la media delle $\varphi(x_i)$, usando soltanto $K$. Come se ne ricava un classificatore?
>>> soluzione
**La distanza.** $K(x,x)-\tfrac2m\sum_iK(x,x_i)+\tfrac1{m^2}\sum_{i,j}K(x_i,x_j)$.
---
**Il classificatore.** Si calcola per ogni classe e si sceglie il centro più vicino. L'ultimo termine è una costante di ogni gruppo.
:::

::: esercizio Somma e prodotto di kernel [avanzato]
Mostra che se $K_1$ e $K_2$ sono kernel lo sono anche $K_1+K_2$ e $K_1K_2$. Deduci che per insiemi finiti $K(A,B)=2^{|A\cap B|}$ è un kernel.
>>> soluzione
**La somma.** Si affiancano le coordinate: $\varphi=(\varphi_1,\varphi_2)$.
---
**Il prodotto.** Si prendono tutti i prodotti $\varphi_{1,a}(x)\,\varphi_{2,b}(x)$: la loro somma su $a$ e $b$ dà $\big(\varphi_1\cdot\varphi_1'\big)\big(\varphi_2\cdot\varphi_2'\big)$.
---
**Gli insiemi.** $2^{|A\cap B|}=\prod_e(1+[e\in A][e\in B])$, prodotto di kernel. Le coordinate sono i sottoinsiemi: $\varphi_S(A)=1$ se $S\subseteq A$, e $2^{|A\cap B|}$ conta i sottoinsiemi comuni.
:::

## Hai capito? {#domande}

::: domanda Condizione per applicare un kernel
Che cosa permette di usare un kernel in un metodo?
( ) Che i dati abbiano poche misure. | Anzi, i kernel servono soprattutto quando le misure sono tante.
( ) Che le classi siano due. | Vale anche per la regressione, i gruppi, le componenti principali.
(x) Che i dati compaiano soltanto attraverso prodotti scalari. | Allora si sostituisce ogni prodotto con $K$, e il resto rimane uguale.
:::

::: domanda Kernel gaussiano molto stretto
Con $\gamma$ enorme, che aspetto ha la tabella delle somiglianze?
( ) Numeri a caso. | Ogni numero è fissato dalla distanza fra i due punti.
(x) Uno sulla diagonale, quasi zero altrove. | Ogni punto somiglia soltanto a se stesso: il modello impara a memoria.
( ) Tutti uno. | È il caso opposto, $\gamma$ vicino a zero.
:::

::: domanda Dati conservati dopo l'addestramento
Dopo l'addestramento, che cosa bisogna conservare per classificare casi nuovi con un kernel gaussiano?
( ) Tutti i dati. | Quelli con $\alpha_i=0$ non entrano nella somma.
(x) I vettori di supporto, i loro $\alpha_iy_i$ e $b$. | Ogni previsione è una somma di somiglianze con loro.
( ) Le infinite coordinate di $w$. | Nessuno le ha mai scritte.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Aggiungendo coordinate, un confine dritto lassù diventa curvo quaggiù.
- Un kernel calcola il prodotto scalare lontano restando fra i dati di partenza.
- È lecito se ogni sua tabella è semidefinita positiva; somme e prodotti di kernel sono kernel.
- Si risparmia sulle colonne e si paga sulle righe: la tabella ha $n^2$ numeri.
:::

**Prima di questa lezione**: [Classificatori a massimo margine](unit:metodi-kernel-1); [Il teorema spettrale](unit:teorema-spettrale-e-forme-quadratiche-2).

**Dopo questa lezione**: [Margine morbido](unit:metodi-kernel-3).

**Per approfondire**: B. Schölkopf, A. J. Smola, *Learning with Kernels*, 2002; C. Leslie, E. Eskin, W. S. Noble, «The Spectrum Kernel», *Pacific Symposium on Biocomputing*, 2002.
