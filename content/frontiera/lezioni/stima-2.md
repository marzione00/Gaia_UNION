---
unit: stima-2
titolo: Distorsione, varianza, verosimiglianza
sottotitolo: Che cosa si può chiedere a uno stimatore, e una fonte da cui ricavarne
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Divisore della varianza campionaria
La varianza di un campione si calcola dividendo la somma dei quadrati degli scarti per $n-1$. Gli scarti sono $n$, e la divisione naturale sarebbe per $n$. Ogni calcolatrice scientifica ha due tasti, uno per ciascuna. Chi ha ragione? E, più in generale, quando il problema è nuovo e nessuno ha già scelto la formula, da dove si comincia per costruire uno stimatore?
:::

La prima domanda porta ai requisiti di un buono stimatore: essere centrato, essere poco disperso, avvicinarsi al vero quando i dati crescono. La seconda porta a un'idea che produce stimatori per quasi ogni problema, la **verosimiglianza**.

## L'idea in parole {#idea}

::: idea Il campione è troppo vicino alla propria media
La varianza misura quanto i dati distano dalla media vera $\mu$. Quella è ignota, e al suo posto si usa la media del campione. La media del campione, però, è il punto più vicino a quei dati: la somma dei quadrati attorno a lei è più piccola che attorno a qualunque altro punto, $\mu$ compreso. Dividere per $n$ dà quindi un valore un po' troppo basso, e dividere per $n-1$ lo rialza esattamente della misura giusta.
:::

::: idea Quale mondo rende i dati meno sorprendenti
Per ogni valore possibile del parametro ci si chiede: se fosse questo, quanto sarebbero probabili i dati che ho visto? Il valore che li rende più probabili è la stima di **massima verosimiglianza**.
:::

È il ragionamento di chi trova una pozzanghera sul marciapiede. Un'irrigazione, un tubo rotto, la pioggia: ogni spiegazione rende la pozzanghera più o meno probabile, e si parte da quella che la spiega meglio.

L'analogia ha due limiti.

- Un'astronave che perde acqua spiegherebbe la pozzanghera benissimo. La verosimiglianza confronta quanto bene i dati seguono da un'ipotesi e tace su quanto l'ipotesi fosse plausibile prima.
- Le spiegazioni della pozzanghera sono tre. I valori di un parametro sono di solito infiniti, e il confronto diventa la ricerca del massimo di una funzione.

## L'esperimento guidato {#esperimento}

::: previsione Distorsione della varianza con divisore $n$
Da una popolazione con varianza $1$ si estraggono migliaia di campioni di cinque dati. Per ognuno si calcolano le due varianze. Quanto valgono, in media, e quale delle due sbaglia meno nel complesso?
( ) In media $1$ entrambe.
( ) Quella con $n-1$ in media vale $1$, e ha l'errore tipico minore.
(x) Quella con $n-1$ in media vale $1$, e l'altra ha l'errore tipico minore.
( ) Quella con $n$ in media vale $1$.
>>> esito
Dividendo per $n-1$ la media è $1$, dividendo per $n$ è $\tfrac45$. L'errore tipico però è $0{,}71$ per la prima e $0{,}60$ per la seconda: la stima distorta oscilla meno, e il guadagno supera la distorsione. Il tasto giusto dipende da che cosa si vuole. Per combinare molti campioni serve l'assenza di distorsione; per un campione solo la differenza è piccola rispetto all'incertezza.
:::

::: laboratorio stime
{"vista":"gara","scelte":[{"nome":"Varianza di una campana","problema":"varianza","n":5},{"nome":"Centro di una campana","problema":"centro","forma":"campana","n":10},{"nome":"Centro, con dati lontani","problema":"centro","forma":"code","n":10},{"nome":"Centro di una legge piatta","problema":"centro","forma":"piatta","n":10}],"massimo":60}
---
Nel primo esempio aumenta $n$: a quale numero di dati le due varianze diventano indistinguibili? Negli altri tre il valore vero è sempre $0$. Trova chi vince fra media, mediana e punto a metà fra gli estremi, in ognuna delle tre forme.
:::

Per lo stesso compito, trovare un centro di simmetria, vincono tre stimatori diversi. Con la campana vince la media. Con un dato su dieci molto disperso vince la mediana. Con una legge piatta, che ha bordi netti, vince il punto a metà fra gli estremi. Lo stimatore migliore in assoluto manca: dipende dalla legge dei dati, ed è la verosimiglianza a indicarlo.

## Il formalismo {#formalismo}

::: definizione Consistenza ed efficienza
Uno stimatore è **consistente** se al crescere di $n$ si avvicina al parametro: $P(|\hat\theta_n-\theta|>\varepsilon)\to 0$ per ogni $\varepsilon>0$. Basta che distorsione e varianza tendano a zero. Fra due stimatori centrati è più **efficiente** quello con varianza minore; il rapporto delle varianze dice quanti dati in più servono all'altro.
:::

::: lettura Due modi di sbagliare
{"w":428,"h":196,"items":[{"t":"circle","vuoto":true,"p":[106,88,72],"c":"muted"},{"t":"circle","vuoto":true,"p":[106,88,46],"c":"muted"},{"t":"circle","vuoto":true,"p":[106,88,20],"c":"muted"},{"t":"circle","p":[140,66,5],"c":"force2","parte":"b"},{"t":"circle","p":[148,58,5],"c":"force2","parte":"b"},{"t":"circle","p":[135,55,5],"c":"force2","parte":"b"},{"t":"circle","p":[145,71,5],"c":"force2","parte":"b"},{"t":"circle","p":[153,65,5],"c":"force2","parte":"b"},{"t":"circle","p":[139,61,5],"c":"force2","parte":"b"},{"t":"arrow","p":[106,88,138.3,66.7],"c":"accent","w":2.6,"parte":"d"},{"t":"text","p":[106,184],"s":"distorto, poco disperso","size":15,"c":"force2","parte":"b"},{"t":"circle","vuoto":true,"p":[322,88,72],"c":"muted"},{"t":"circle","vuoto":true,"p":[322,88,46],"c":"muted"},{"t":"circle","vuoto":true,"p":[322,88,20],"c":"muted"},{"t":"circle","p":[278,106,5],"c":"force","parte":"v"},{"t":"circle","p":[352,130,5],"c":"force","parte":"v"},{"t":"circle","p":[330,38,5],"c":"force","parte":"v"},{"t":"circle","p":[300,60,5],"c":"force","parte":"v"},{"t":"circle","p":[374,82,5],"c":"force","parte":"v"},{"t":"circle","p":[298,112,5],"c":"force","parte":"v"},{"t":"text","p":[322,184],"s":"centrato, molto disperso","size":15,"c":"force","parte":"v"}]}
---
$$E\big((\hat\theta-\theta)^2\big)=\parte{d}{b^2}+\parte{v}{\operatorname{Var}(\hat\theta)}$$

[b] $\text{primo bersaglio}$ : colpi raccolti lontano dal centro; altri colpi non aiutano
[d] $b$ : la distanza fra la media dei colpi e il centro
[v] $\text{secondo bersaglio}$ : colpi sparsi attorno al centro; la loro media migliora con altri colpi
:::

::: definizione Verosimiglianza
Siano $x_1,\dots,x_n$ i dati, indipendenti, con legge $f(x;\theta)$. La **verosimiglianza** è la loro probabilità, o densità, letta come funzione del parametro: $L(\theta)=\prod_{i=1}^nf(x_i;\theta)$. Il suo logaritmo è $\ell(\theta)=\sum_i\ln f(x_i;\theta)$.
:::

La formula è la stessa della probabilità; cambia chi resta fermo. In $f(x;\theta)$ come probabilità è fisso $\theta$ e varia $x$, e la somma sui valori di $x$ è uno. Nella verosimiglianza sono fissi i dati e varia $\theta$, e l'area sotto $L$ può essere qualunque. Contano i **rapporti**: $\tfrac{L(\theta_1)}{L(\theta_2)}=8$ dice che i dati sono otto volte più probabili nel primo mondo che nel secondo.

| Legge dei dati | Stima del centro di massima verosimiglianza |
|---|---|
| normale, $\propto e^{-(x-\theta)^2/2\sigma^2}$ | la media |
| doppia esponenziale, $\propto e^{-|x-\theta|/s}$ | la mediana |
| uniforme fra $\theta-a$ e $\theta+a$, con $a$ ignoto | il punto a metà fra gli estremi |

La tabella spiega il laboratorio. Scegliere uno stimatore equivale a scegliere un'ipotesi su come sono dispersi i dati, anche quando nessuno la scrive.

::: approfondimento Ronald Fisher e la verosimiglianza
Nel $1912$ uno studente di matematica, Ronald Fisher, pubblicò un articolo di poche pagine in cui proponeva di scegliere il parametro che rende massima la probabilità dei dati. L'idea circolava già, in forme diverse, da Lambert a Gauss. In dieci anni Fisher ne fece una teoria: nel $1922$ le diede il nome attuale, separò con cura verosimiglianza e probabilità, definì consistenza, efficienza e quantità d'informazione contenuta in un campione. Buona parte del vocabolario di questa stazione viene da quell'articolo.
:::

## Le dimostrazioni {#dimostrazione}

**Perché $n-1$.** Con $\mu$ la media vera, si scrive $x_i-\mu=(x_i-\bar x)+(\bar x-\mu)$. Sommando i quadrati, $\sum_i(x_i-\mu)^2=\sum_i(x_i-\bar x)^2+n(\bar x-\mu)^2$. Prendendo i valori attesi, il primo membro vale $n\sigma^2$ e l'ultimo termine $n\cdot\tfrac{\sigma^2}n=\sigma^2$. Quindi

$$E\Big(\sum_i(X_i-\bar X)^2\Big)=n\sigma^2-\sigma^2=(n-1)\,\sigma^2.\qquad\square$$

**La media è la stima per la campana.** Con $\sigma$ fisso, $\ell(\theta)=-\tfrac1{2\sigma^2}\sum_i(x_i-\theta)^2+\text{costante}$. Rendere massima $\ell$ equivale a rendere minima la somma dei quadrati, e quel minimo è $\bar x$. $\square$

**La mediana per la doppia esponenziale.** Qui $\ell(\theta)=-\tfrac1s\sum_i|x_i-\theta|+\text{costante}$, e la somma delle distanze è minima nella mediana. I minimi quadrati e i minimi scarti assoluti sono la stessa idea applicata a due leggi. $\square$

## Esempi svolti {#esempi}

::: esempio Verosimiglianza di tre ipotesi
In dieci lanci escono sette teste. Confrontare le ipotesi $p=0{,}5$ e $p=0{,}7$. Quanto deve essere favorevole la moneta perché i dati siano il più probabili possibile?

**La verosimiglianza.** $L(p)=p^7(1-p)^3$. Il coefficiente binomiale è uguale per ogni $p$ e si può omettere.

**Il confronto.** $L(0{,}5)=0{,}5^{10}\approx 0{,}000977$; $L(0{,}7)\approx 0{,}00222$. Il rapporto è circa $2{,}3$: un indizio debole.

**Il massimo.** $\ell'(p)=\tfrac7p-\tfrac3{1-p}=0$ per $p=0{,}7$, la quota osservata.
:::

::: esempio Efficienza della mediana
Per una campana la mediana di $n$ dati ha varianza circa $\tfrac{\pi}2\cdot\tfrac{\sigma^2}n$. Quanti dati servono alla mediana per eguagliare una media fatta con $100$? E se la legge è la doppia esponenziale, in cui la varianza della media è $\tfrac{2s^2}n$ e quella della mediana circa $\tfrac{s^2}n$?

**La campana.** $\tfrac\pi2\approx 1{,}57$: servono $157$ dati.

**La doppia esponenziale.** Il rapporto si ribalta: alla mediana ne bastano $50$.

**La lettura.** La robustezza ha un prezzo se i dati sono puliti, e fa risparmiare se hanno code.
:::

Il programma calcola la verosimiglianza di sette successi su dieci lungo una griglia, rispetto al suo massimo.

```python Una verosimiglianza su una griglia
def L(p, successi=7, prove=10):
    return p ** successi * (1 - p) ** (prove - successi)

griglia = [k / 100 for k in range(1, 100)]
migliore = max(griglia, key=L)
print("massimo in", migliore)
for p in (0.1, 0.3, 0.5, 0.7, 0.9):
    r = L(p) / L(migliore)
    print(p, f"{r:.3f}", "#" * round(30 * r))
area = sum(L(p) for p in griglia) / 100
print("area sotto L", f"{area:.6f}")
>>> uscita
massimo in 0.7
0.1 0.000 
0.3 0.034 #
0.5 0.439 #############
0.7 1.000 ##############################
0.9 0.215 ######
area sotto L 0.000758
```

L'ultima riga ricorda che $L$ è priva del significato di densità in $p$: l'area sotto la curva è un numero qualunque, qui $\tfrac1{1320}$. Per ottenere probabilità sui valori di $p$ serve un'opinione di partenza, come nella quarta lezione.

## Gli errori tipici {#errori}

::: errore Verosimiglianza confusa con probabilità
«$p=0{,}7$ ha verosimiglianza $0{,}0022$, quindi è improbabile.» È la probabilità dei dati se $p=0{,}7$, e serve soltanto a confrontare ipotesi sugli stessi dati.
:::

::: errore Media usata per ogni distribuzione
La media è ottima per dati a campana. Con valori lontani o con bordi netti altri stimatori sbagliano due o tre volte meno, a parità di dati.
:::

::: errore Distorsione della deviazione standard
$s^2$ è centrata per $\sigma^2$, eppure $s$ sottostima $\sigma$: la radice di una media supera la media delle radici. La distorsione dipende dalla scala in cui si guarda.
:::

## Esercizi {#esercizi}

::: esercizio Varianza con due divisori [base]
Per i dati $4,6,8$ calcola la varianza dividendo per $n$ e per $n-1$. Se la media vera fosse nota e uguale a $5$, quale formula useresti?
>>> soluzione
**Con la media del campione.** $\bar x=6$, quadrati $4,0,4$: $\tfrac83\approx 2{,}67$ e $\tfrac82=4$.
---
**Con la media vera.** Si usano gli scarti da $5$ e si divide per $n$: $\tfrac{1+1+9}3\approx 3{,}67$. Il meno uno compensa l'uso di $\bar x$ al posto di $\mu$, e qui quel motivo manca.
:::

::: esercizio Rapporto di verosimiglianza fra due urne [base]
L'urna A ha $3$ palline rosse su $10$, l'urna B ne ha $6$ su $10$. Da una delle due si estraggono con ripetizione cinque palline: quattro rosse e una bianca. Quante volte sono più probabili i dati con B che con A?
>>> soluzione
**Le verosimiglianze.** A: $0{,}3^4\cdot 0{,}7=0{,}00567$. B: $0{,}6^4\cdot 0{,}4=0{,}05184$.
---
**Il rapporto.** Circa $9{,}1$ a favore di B.
:::

::: esercizio Combinazione ottimale di due stime [medio]
Due stimatori centrati e indipendenti di $\theta$ hanno varianze $1$ e $4$. Fra le combinazioni $w\hat\theta_1+(1-w)\hat\theta_2$ trova quella con varianza minima. Quanto vale?
>>> soluzione
**La varianza.** $V(w)=w^2+4(1-w)^2$.
---
**Il minimo.** $2w-8(1-w)=0$, $w=0{,}8$: pesi proporzionali all'inverso delle varianze.
---
**Il valore.** $0{,}64+4\cdot 0{,}04=0{,}8$, meno della migliore delle due. La media semplice darebbe $1{,}25$, peggio della prima da sola.
:::

::: esercizio Massima verosimiglianza al bordo [medio]
I dati $2;\ 3{,}5;\ 5$ vengono da una legge uniforme fra $0$ e $\theta$. Scrivi $L(\theta)$ e trova il massimo. Perché annullare la derivata qui fallisce?
>>> soluzione
**La verosimiglianza.** Ogni dato ha densità $\tfrac1\theta$ se $\theta$ è almeno il dato. $L(\theta)=\theta^{-3}$ per $\theta\ge 5$ e $0$ per $\theta<5$.
---
**Il massimo.** $\theta^{-3}$ decresce, quindi il massimo sta nel punto più a sinistra permesso: $\hat\theta=5$, il più grande dei dati.
---
**La derivata.** Vale $-3\theta^{-4}$, sempre negativa: il massimo sta su un bordo in cui $L$ salta. È il caso dei numeri di serie, e la stima è distorta verso il basso.
:::

::: esercizio Divisore di errore quadratico minimo [avanzato]
Per dati normali $S=\sum_i(X_i-\bar X)^2$ ha media $(n-1)\sigma^2$ e varianza $2(n-1)\sigma^4$. Fra gli stimatori $\tfrac Sk$ trova il divisore $k$ con errore quadratico minimo.
>>> soluzione
**L'errore.** $\tfrac{2(n-1)\sigma^4}{k^2}+\left(\tfrac{n-1}k-1\right)^2\sigma^4$. Con $u=\tfrac1k$ e $g=n-1$ diventa $\sigma^4\big((2g+g^2)u^2-2gu+1\big)$.
---
**Il minimo.** $u=\tfrac{g}{2g+g^2}=\tfrac1{g+2}$, cioè $k=n+1$.
---
**Un controllo.** Con $n=5$: dividendo per $4$ l'errore quadratico è $\tfrac24=0{,}5$, per $5$ è $0{,}36$, per $6$ è $\tfrac13$, in unità di $\sigma^4$.
---
**La lettura.** Tre divisori rispondono a tre richieste: $n-1$ centra, $n$ rende massima la verosimiglianza, $n+1$ sbaglia meno.
:::

## Hai capito? {#domande}

::: domanda Media non consistente
Quando la media di un campione smette di avvicinarsi al centro della popolazione?
( ) Quando $n$ è dispari. | La parità di $n$ è irrilevante.
(x) Quando la legge è priva di valore atteso, come in certe code pesanti. | Ogni tanto un valore enorme sposta la media quanto vuole, anche dopo milioni di dati.
( ) Quando i dati sono asimmetrici. | Si avvicina comunque al valore atteso.
:::

::: domanda Interpretazione di un rapporto di verosimiglianza
Per gli stessi dati $L(\theta_1)=3\cdot 10^{-40}$ e $L(\theta_2)=10^{-40}$. Che cosa si conclude?
( ) Entrambe le ipotesi sono quasi impossibili. | Con molti dati ogni sequenza precisa ha probabilità minuscola, anche nell'ipotesi vera.
( ) $\theta_1$ ha probabilità tre volte maggiore di essere vero. | Servirebbe sapere quanto erano plausibili prima dei dati.
(x) I dati sono tre volte più probabili con $\theta_1$ che con $\theta_2$. | È l'informazione che i dati portano sul confronto fra i due valori.
:::

::: domanda Stimatore robusto per dati contaminati
Le misure di uno strumento sono di solito precise, e una volta su dieci danno un valore molto lontano. Quale stimatore del centro conviene?
(x) La mediana. | I valori lontani contano soltanto per il loro posto nella fila.
( ) La media, perché usa tutta l'informazione. | Usa anche quella sbagliata, con tutto il suo peso.
( ) Il punto a metà fra gli estremi. | È deciso proprio dai valori più lontani.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Si divide per $n-1$ perché la media del campione è troppo vicina ai propri dati.
- Consistente: con più dati si avvicina al vero. Efficiente: a parità di dati si disperde meno.
- La verosimiglianza è la probabilità dei dati letta come funzione del parametro; contano i rapporti.
- Media, mediana e punto di mezzo sono le stime giuste per tre leggi diverse.
:::

**Prima di questa lezione**: [Stimatori ed errore quadratico medio](unit:stima-1).

**Dopo questa lezione**: [Stima di massima verosimiglianza](unit:stima-3).

**Per approfondire**: R. A. Fisher, «On the Mathematical Foundations of Theoretical Statistics», *Philosophical Transactions of the Royal Society A*, 1922; Y. Pawitan, *In All Likelihood*, i capitoli 1 e 2.
