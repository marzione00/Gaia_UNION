---
unit: stima-3
titolo: Stima di massima verosimiglianza
sottotitolo: Cercare il massimo della verosimiglianza e leggere quanto è appuntito
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Durata stimata da dati censurati
Otto lampade dello stesso tipo vengono accese insieme. La prova dura dieci mesi. Sei si guastano, dopo $1{,}2$, $2{,}5$, $3{,}1$, $4{,}7$, $6{,}0$ e $8{,}5$ mesi. Le altre due, alla fine, sono ancora accese. Quanto dura in media una lampada di questo tipo?
:::

La media dei sei guasti è $4{,}3$ mesi e scarta proprio le due lampade migliori. Contare le due superstiti come guaste al decimo mese dà $5{,}75$, ancora troppo poco: dureranno di più, e nessuno sa quanto. Serve un metodo che accetti un'informazione del tipo «almeno dieci». La verosimiglianza lo fa senza alcun trucco.

## L'idea in parole {#idea}

::: idea La posizione della cima e la sua forma
La curva della verosimiglianza porta due messaggi. La **posizione** del massimo è la stima. La **forma** attorno al massimo dice quanto fidarsi: una cima stretta esclude i valori vicini, una cima larga li lascia quasi tutti in gara.
:::

Immagina di cercare il punto più alto di un paesaggio nella nebbia, con un altimetro impreciso. Su una guglia lo trovi al metro. Su un altopiano puoi essere lontano cento metri e leggere quasi la stessa quota.

L'analogia ha due limiti.

- Il paesaggio esiste prima di chi lo esplora. La curva della verosimiglianza nasce dai dati: con altri dati cambia tutta, cima compresa.
- L'altimetro è impreciso, mentre $L$ si calcola esattamente. L'incertezza sta nel caso che ha prodotto i dati.

## L'esperimento guidato {#esperimento}

::: previsione Precisione e quantità di dati
Con $7$ successi su $10$ la stima è $0{,}7$. Con $28$ su $40$ è ancora $0{,}7$. Che cosa cambia nella curva di $\ln L$?
( ) Niente: la stima è la stessa.
( ) La cima si sposta un po' verso $0{,}5$.
(x) La cima resta lì e diventa larga circa la metà.
( ) La cima diventa larga un quarto.
>>> esito
I logaritmi si sommano, quindi quattro copie degli stessi dati moltiplicano per quattro la profondità della curva in ogni punto. Una parabola quattro volte più profonda raggiunge la stessa quota a metà distanza dalla cima. È la solita radice di $n$, letta sulla forma della curva.
:::

::: laboratorio stime
{"vista":"verosimiglianza","scelte":[{"nome":"Sette successi su dieci","modello":"moneta","dati":[1,1,0,1,1,0,1,1,1,0],"valore":0.5},{"nome":"Le otto lampade","modello":"attese","dati":[1.2,2.5,3.1,4.7,6,8.5,-10,-10],"valore":4},{"nome":"Arrivi in otto minuti","modello":"arrivi","dati":[2,4,3,1,5,3,2,4],"valore":2}]}
---
Sposta il valore di prova e cerca la cima. Poi aggiungi copie dei dati e osserva la fascia dei valori ancora credibili. Nelle lampade le due barre aperte sono quelle ancora accese: quale lato della cima scende più lentamente?
:::

Per le lampade la cima sta a $7{,}7$ mesi. I valori che la verosimiglianza lascia in gara vanno da $3{,}8$ a $19{,}3$: la fascia è molto più lunga a destra. Sei guasti bastano a escludere durate brevissime e dicono poco su quelle lunghe, perché le lampade migliori sono uscite dalla prova prima di mostrare quanto valevano.

## Il formalismo {#formalismo}

::: definizione Stima di massima verosimiglianza
$\hat\theta$ è il valore che rende massima $\ell(\theta)=\ln L(\theta)$. Se il massimo è interno e $\ell$ è derivabile, risolve $\ell'(\hat\theta)=0$. La derivata $\ell'$ si chiama **punteggio**.
:::

::: definizione Informazione di Fisher
È la curvatura media della cima: $I(\theta)=-E\big(\ell''(\theta)\big)$. Per $n$ dati indipendenti con la stessa legge vale $n$ volte quella di un dato. L'**errore standard** della stima è circa $\dfrac1{\sqrt{I(\hat\theta)}}$.
:::

::: lettura Una soglia, due larghezze
{"w":420,"h":208,"items":[{"t":"line","p":[54.0,178,397.2,178],"c":"muted","w":1.6},{"t":"text","p":[98.0,197],"s":"0,3","size":13.5,"c":"muted"},{"t":"text","p":[186.0,197],"s":"0,5","size":13.5,"c":"muted"},{"t":"text","p":[274.0,197],"s":"0,7","size":13.5,"c":"muted"},{"t":"text","p":[362.0,197],"s":"0,9","size":13.5,"c":"muted"},{"t":"poly","pts":[[81.3,159.4],[86.4,151.6],[91.6,144.3],[96.7,137.3],[101.9,130.7],[107.1,124.4],[112.2,118.5],[117.4,112.8],[122.5,107.4],[127.7,102.2],[132.8,97.3],[138.0,92.6],[143.1,88.2],[148.3,83.9],[153.5,79.9],[158.6,76.0],[163.8,72.4],[168.9,68.9],[174.1,65.6],[179.2,62.5],[184.4,59.6],[189.5,56.8],[194.7,54.2],[199.9,51.7],[205.0,49.4],[210.2,47.3],[215.3,45.3],[220.5,43.5],[225.6,41.8],[230.8,40.3],[235.9,38.9],[241.1,37.7],[246.3,36.7],[251.4,35.8],[256.6,35.1],[261.7,34.5],[266.9,34.2],[272.0,34.0],[277.2,34.0],[282.3,34.3],[287.5,34.7],[292.6,35.4],[297.8,36.3],[303.0,37.4],[308.1,38.9],[313.3,40.6],[318.4,42.6],[323.6,45.0],[328.7,47.9],[333.9,51.1],[339.0,54.9],[344.2,59.2],[349.4,64.2],[354.5,70.0],[359.7,76.7],[364.8,84.6],[370.0,93.9],[375.1,105.2],[380.3,119.0],[385.4,136.5],[390.6,159.9]],"c":"force","w":3,"parte":"d"},{"t":"poly","pts":[[176.3,155.0],[179.2,148.1],[182.1,141.4],[185.0,135.0],[187.9,128.7],[190.8,122.6],[193.7,116.8],[196.5,111.1],[199.4,105.6],[202.3,100.4],[205.2,95.3],[208.1,90.4],[211.0,85.8],[213.9,81.3],[216.8,77.0],[219.7,72.9],[222.5,69.0],[225.4,65.4],[228.3,61.9],[231.2,58.6],[234.1,55.5],[237.0,52.6],[239.9,49.9],[242.8,47.4],[245.7,45.1],[248.6,43.0],[251.4,41.1],[254.3,39.4],[257.2,38.0],[260.1,36.7],[263.0,35.7],[265.9,34.9],[268.8,34.4],[271.7,34.1],[274.6,34.0],[277.4,34.2],[280.3,34.6],[283.2,35.3],[286.1,36.2],[289.0,37.5],[291.9,39.0],[294.8,40.8],[297.7,43.0],[300.6,45.4],[303.5,48.2],[306.3,51.3],[309.2,54.8],[312.1,58.7],[315.0,62.9],[317.9,67.6],[320.8,72.8],[323.7,78.4],[326.6,84.5],[329.5,91.1],[332.3,98.3],[335.2,106.1],[338.1,114.6],[341.0,123.7],[343.9,133.7],[346.8,144.4],[349.7,156.1]],"c":"force2","w":3,"parte":"q"},{"t":"line","p":[71.6,91.6,392.8,91.6],"c":"accent","w":1.8,"dash":true,"parte":"s"},{"t":"line","p":[274.0,34,274.0,178],"c":"force3","w":1.8,"dash":true,"parte":"m"},{"t":"text","p":[124.4,78],"s":"n = 10","size":16,"c":"force","parte":"d"},{"t":"text","p":[172.8,150],"s":"n = 40","size":16,"c":"force2","a":"end","parte":"q"},{"t":"text","p":[274.0,22],"s":"0,7","size":16,"c":"force3","parte":"m"}]}
---
$$\parte{m}{\ell(\hat\theta)}-\ell(\theta)\approx\frac{I(\hat\theta)}2\,(\theta-\hat\theta)^2\le\parte{s}{1{,}92}$$

[m] $\hat\theta=0{,}7$ : la cima è nello stesso posto per le due curve
[d] $n=10$ : poca informazione, curva larga: restano credibili i valori fra $0{,}39$ e $0{,}92$
[q] $n=40$ : quattro volte l'informazione: fra $0{,}55$ e $0{,}83$
[s] $1{,}92$ : la soglia, metà di $1{,}96^2$: sotto, i dati sono più di $6{,}8$ volte meno probabili che in cima
:::

| Dati | Stima $\hat\theta$ | Informazione |
|---|---|---|
| $k$ successi su $n$ | $\tfrac kn$ | $\tfrac{n}{p(1-p)}$ |
| conteggi di Poisson | $\bar x$ | $\tfrac n\lambda$ |
| normale, $\sigma$ nota | $\bar x$ | $\tfrac n{\sigma^2}$ |
| durate esponenziali, $d$ guasti | $\tfrac{\text{tempo totale}}d$ | $\tfrac d{\theta^2}$ |

Per $n$ grande, sotto condizioni che le leggi della tabella soddisfano, la stima di massima verosimiglianza ha quattro proprietà.

- È **consistente**: si avvicina al valore vero.
- È **quasi normale**, con centro $\theta$ e varianza $\tfrac1{I(\theta)}$.
- È **efficiente**: nessuno stimatore centrato ha varianza minore di $\tfrac1{I(\theta)}$, come si vedrà nella prossima lezione.
- **Segue i cambi di variabile**: la stima di $g(\theta)$ è $g(\hat\theta)$. Se una lampada dura in media $7{,}7$ mesi, il tasso di guasto stimato è $\tfrac1{7{,}7}$ al mese.

::: approfondimento Abraham Wald e la selezione dei sopravvissuti
Nel $1943$ Abraham Wald, matematico fuggito dall'Austria, lavorava a New York in un gruppo di statistici al servizio delle forze armate americane e affrontò un problema di dati incompleti. Si conoscevano i fori di proiettile sugli aerei rientrati, e nulla di quelli abbattuti. Wald scrisse la probabilità di tutto ciò che si vedeva, aerei mancanti compresi, e ne ricavò quanto era pericoloso un colpo in ogni zona. Le parti con pochi fori sugli aerei tornati erano le più vulnerabili: chi veniva colpito lì di solito non tornava. Il ragionamento è quello delle lampade ancora accese. Ciò che manca dai dati ha una probabilità, e quella probabilità entra nel conto.
:::

## Le dimostrazioni {#dimostrazione}

**Il punteggio ha media zero.** Per ogni $\theta$ vale $\int f(x;\theta)\,dx=1$. Derivando rispetto a $\theta$ sotto il segno di integrale, $\int f'\,dx=0$. Poiché $f'=f\cdot(\ln f)'$, si ottiene $E\big((\ln f)'\big)=0$.

**L'informazione è la varianza del punteggio.** Derivando ancora $\int f\cdot(\ln f)'\,dx=0$ si trova $\int f\cdot\big((\ln f)'\big)^2dx+\int f\cdot(\ln f)''\,dx=0$. Il primo termine è la varianza del punteggio, il secondo la curvatura media cambiata di segno.

**Perché la stima è quasi normale.** Vicino al valore vero $\theta$, $0=\ell'(\hat\theta)\approx\ell'(\theta)+(\hat\theta-\theta)\,\ell''(\theta)$, quindi $\hat\theta-\theta\approx\dfrac{\ell'(\theta)}{-\ell''(\theta)}$. Il numeratore è una somma di $n$ termini indipendenti con media zero e varianza totale $I$: per il teorema limite centrale è quasi normale. Il denominatore è una somma di $n$ termini e si concentra attorno a $I$. Il quoziente ha varianza circa $\tfrac{I}{I^2}=\tfrac1I$. $\square$

**La soglia.** In quell'approssimazione $2\big(\ell(\hat\theta)-\ell(\theta)\big)\approx I\,(\hat\theta-\theta)^2$ è il quadrato di una normale standard, minore di $1{,}96^2=3{,}84$ nel $95\%$ dei campioni. Dividendo per due si trova $1{,}92$. $\square$

## Esempi svolti {#esempi}

::: esempio Stima di massima verosimiglianza di una durata
Con durate esponenziali di media $\theta$, una lampada guasta al tempo $t$ contribuisce con la densità $\tfrac1\theta e^{-t/\theta}$, una ancora accesa al tempo $t$ con la probabilità $e^{-t/\theta}$ di durare di più. Trovare la stima e il suo errore.

**La curva.** Con $d$ guasti e tempo totale $T$ di accensione, $\ell(\theta)=-d\ln\theta-\tfrac T\theta$.

**La cima.** $-\tfrac d\theta+\tfrac T{\theta^2}=0$ dà $\hat\theta=\tfrac Td$. Qui $T=26+20=46$ mesi e $d=6$: $\hat\theta\approx 7{,}67$.

**L'errore.** $\tfrac{\hat\theta}{\sqrt d}\approx 3{,}1$ mesi. Contano i guasti visti, sei, e il numero di lampade entra soltanto attraverso il tempo totale.
:::

::: esempio Intervallo di Wald e intervallo di verosimiglianza
Per le lampade confrontare $\hat\theta\pm 1{,}96\cdot\text{errore}$ con la fascia della soglia $1{,}92$.

**La prima.** $7{,}67\pm 6{,}13$: da $1{,}5$ a $13{,}8$ mesi.

**La seconda.** Da $3{,}8$ a $19{,}3$ mesi.

**La lettura.** La prima suppone una cima a forma di parabola, e con sei guasti la curva è storta: $1{,}5$ mesi è un valore del tutto incredibile, visto che sei lampade su otto hanno superato i tre mesi. La seconda legge la curva com'è.
:::

Molti problemi mancano di una formula per il massimo. Un correttore di bozze registra gli errori soltanto delle pagine che ne hanno almeno uno: sessanta pagine, da uno a cinque errori. Con conteggi di Poisson privi dello zero, la cima risolve $\dfrac{\lambda}{1-e^{-\lambda}}=\bar x$, e il programma la cerca per bisezione.

```python Un massimo senza formula
from math import exp

pagine = {1: 30, 2: 18, 3: 8, 4: 3, 5: 1}
n = sum(pagine.values())
media = sum(k * q for k, q in pagine.items()) / n

basso, alto = 0.001, 20.0
while alto - basso > 1e-9:
    meta = (basso + alto) / 2
    if meta / (1 - exp(-meta)) < media:
        basso = meta
    else:
        alto = meta
zero = exp(-basso)
print("media vista", f"{media:.3f}")
print("stima", f"{basso:.3f}")
print("pagine senza errori", round(n * zero / (1 - zero)))
>>> uscita
media vista 1.783
stima 1.295
pagine senza errori 23
```

La media delle pagine viste esagera il tasso di errore, perché le pagine pulite sono sparite dai dati. La stima lo corregge e, come regalo, dice quante pagine pulite c'erano all'incirca.

## Gli errori tipici {#errori}

::: errore Dati censurati scartati
Le lampade ancora accese, i pazienti ancora vivi, i clienti ancora abbonati sono informazione. Toglierli accorcia ogni durata stimata.
:::

::: errore Stima senza incertezza
«La durata media è $7{,}67$ mesi» promette una precisione che sei guasti non hanno. Accanto alla stima va l'errore, o meglio la fascia dei valori credibili.
:::

::: errore Modello accettato senza verifica
La cima esiste anche quando il modello è sbagliato: è il meno peggiore fra i valori di quel modello. Lampade che invecchiano hanno durate lontane dall'esponenziale, e la formula darebbe comunque un numero.
:::

## Esercizi {#esercizi}

::: esercizio Stima della media di Poisson [base]
In nove ore arrivano in tutto $36$ messaggi, con conteggi di Poisson. Stima il tasso orario e il suo errore standard.
>>> soluzione
**La stima.** $\hat\lambda=\bar x=4$.
---
**L'errore.** $\sqrt{\tfrac{\hat\lambda}n}=\sqrt{\tfrac49}\approx 0{,}67$ messaggi all'ora.
:::

::: esercizio Durata di batterie con prova interrotta [base]
Venti batterie lavorano per $100$ ore ciascuna, o fino al guasto. Quattro si guastano, dopo $30,50,70,90$ ore. Con durate esponenziali, stima la durata media.
>>> soluzione
**Il tempo totale.** $240+16\cdot 100=1840$ ore.
---
**La stima.** $\tfrac{1840}4=460$ ore, con errore $\tfrac{460}{\sqrt4}=230$. La media dei soli guasti, $60$, sarebbe sbagliata di quasi otto volte.
:::

::: esercizio Invarianza della stima di massima verosimiglianza [medio]
Per le lampade del problema stima la probabilità che una duri più di un anno. Perché basta sostituire $\hat\theta$?
>>> soluzione
**La formula.** Per una durata esponenziale $P(T>12)=e^{-12/\theta}$.
---
**Il valore.** $e^{-12/7{,}67}\approx 0{,}21$.
---
**Il motivo.** Ogni valore di $\theta$ corrisponde a un solo valore di $q=e^{-12/\theta}$ con la stessa verosimiglianza. La cima si trova quindi nel punto corrispondente. Anche la fascia si trasporta: da $e^{-12/3{,}78}\approx 0{,}04$ a $e^{-12/19{,}3}\approx 0{,}54$.
:::

::: esercizio Informazione di Fisher di una proporzione [medio]
L'informazione di $n$ lanci è $\tfrac n{p(1-p)}$. Per quale $p$ è minima? Quanti lanci servono per un errore di $0{,}01$ con $p=\tfrac12$ e con $p=0{,}02$? Che cosa resta scomodo nel secondo caso?
>>> soluzione
**Il minimo.** $p(1-p)$ è massimo in $\tfrac12$, dove l'informazione vale $4n$.
---
**I lanci.** $n=\tfrac{p(1-p)}{0{,}01^2}$: $2500$ e $196$.
---
**Lo scomodo.** Con $p=0{,}02$ un errore di $0{,}01$ è metà del valore da stimare. Per le quote piccole conta l'errore relativo, $\sqrt{\tfrac{1-p}{np}}$, che dipende dal numero di successi attesi $np$.
:::

::: esercizio Stima congiunta di media e varianza [avanzato]
Per $n$ dati normali con $\mu$ e $\sigma^2$ ignoti trova le stime di massima verosimiglianza. La stima di $\sigma^2$ è centrata?
>>> soluzione
**La curva.** $\ell=-\tfrac n2\ln\sigma^2-\tfrac1{2\sigma^2}\sum_i(x_i-\mu)^2$, a meno di una costante.
---
**La media.** Per ogni $\sigma^2$ il massimo in $\mu$ è $\bar x$.
---
**La varianza.** Con $v=\sigma^2$: $-\tfrac n{2v}+\tfrac S{2v^2}=0$, quindi $\hat v=\tfrac Sn$, con $S=\sum_i(x_i-\bar x)^2$.
---
**La distorsione.** $E(\hat v)=\tfrac{n-1}n\sigma^2$: la stima è un po' bassa. La massima verosimiglianza promette consistenza ed efficienza per $n$ grande, e lascia una piccola distorsione che svanisce come $\tfrac1n$.
:::

## Hai capito? {#domande}

::: domanda Precisione e numero di guasti
Nella prova delle lampade l'errore relativo è $\tfrac1{\sqrt d}$, con $d$ guasti. Che cosa lo riduce?
( ) Fermare la prova al primo guasto. | Con un guasto solo l'errore relativo è del cento per cento.
( ) Misurare i tempi al secondo. | La precisione dell'orologio è già ben oltre quella che i sei guasti permettono.
(x) Più lampade, oppure una prova più lunga: entrambe producono più guasti. | Conta quanti guasti si vedono in tutto, comunque si ottengano.
:::

::: domanda Verosimiglianza piatta
La curva $\ell(\theta)$ è quasi orizzontale fra $2$ e $9$, con il massimo in $5$. Che cosa scrivi nel rapporto?
( ) $\theta=5$. | Nasconde che quasi ogni valore fra $2$ e $9$ spiega i dati altrettanto bene.
(x) Una stima di $5$, con valori credibili da circa $2$ a $9$. | Posizione e larghezza della cima insieme.
( ) Che il metodo ha fallito. | Il metodo ha funzionato: ha mostrato che i dati sono poco informativi.
:::

::: domanda Stima di una funzione del parametro
La stima di massima verosimiglianza di un'area è $\hat A=49$ metri quadri. Quale è quella del lato del quadrato?
( ) Un po' meno di $7$, per via della distorsione. | La distorsione può esserci, e la definizione di massimo resta quella: $7$.
( ) Serve rifare il calcolo con i dati grezzi. | Darebbe di nuovo $7$, perché le due curve hanno la stessa altezza nei punti corrispondenti.
(x) $7$ metri. | La stima segue ogni cambio di variabile invertibile.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La stima di massima verosimiglianza è la cima della curva; l'errore ne è la larghezza.
- L'informazione di Fisher è la curvatura della cima e cresce in proporzione ai dati.
- Un dato incompleto entra nel calcolo con la sua probabilità.
- Quando la curva è storta conviene leggere la fascia della soglia $1{,}92$.
:::

**Prima di questa lezione**: [Distorsione, varianza, verosimiglianza](unit:stima-2).

**Dopo questa lezione**: [Stima bayesiana e limite di Cramér e Rao](unit:stima-4).

**Per approfondire**: M. Mangel e F. J. Samaniego, «Abraham Wald's Work on Aircraft Survivability», *Journal of the American Statistical Association*, 1984; Y. Pawitan, *In All Likelihood*, i capitoli 2 e 11.
