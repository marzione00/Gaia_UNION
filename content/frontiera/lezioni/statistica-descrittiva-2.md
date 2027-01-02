---
unit: statistica-descrittiva-2
titolo: Quantili, scarti, asimmetria
sottotitolo: Descrivere una distribuzione intera con pochi numeri che resistono
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scala logaritmica per masse molto diverse
Vuoi confrontare la massa di tre gruppi di mammiferi: roditori, carnivori, ungulati. Fra un topo e una giraffa c'è un fattore sessantamila. Se disegni le masse su un asse comune, i roditori diventano un solo punto schiacciato contro lo zero. Se dai media e deviazione standard, la deviazione supera la media, e sembra che esistano animali di massa negativa. Come si descrive una distribuzione così?
:::

Media e deviazione standard descrivono bene i dati che si raccolgono in modo simmetrico attorno a un centro. Per tutti gli altri servono strumenti che seguano la forma dei dati: i quantili, che contano invece di misurare, e il cambio di scala.

## L'idea in parole {#idea}

::: idea Tagliare la fila in parti uguali
Metti i dati in fila e taglia la fila in quattro parti con lo stesso numero di persone. I tre punti di taglio si chiamano **quartili**, e quello di mezzo è la mediana. La metà centrale dei dati sta fra il primo e il terzo. Con i due estremi si hanno cinque numeri, e in cinque numeri si legge dove sono i dati, quanto si allargano e da quale parte pendono.
:::

È il metodo con cui si legge la crescita di un bambino. Il pediatra dice che la bambina è «al settantacinquesimo percentile» di altezza, cioè che settantacinque bambine su cento della sua età sono più basse. Nessuna formula, nessuna ipotesi sulla forma della distribuzione: un posto in fila.

L'analogia ha due limiti.

- Il posto in fila tace sulle distanze. Fra il novantesimo e il novantunesimo percentile possono esserci due millimetri oppure un milione di euro.
- Con pochi dati il taglio cade fra due persone, e serve una convenzione per scegliere il numero. Le librerie ne usano più d'una.

## L'esperimento guidato {#esperimento}

::: previsione Effetto di un errore di battitura
In un elenco di cento altezze, una persona di $172$ centimetri viene scritta come $1720$. Quale riassunto resta praticamente uguale?
( ) La media.
( ) La deviazione standard.
(x) Lo scarto fra il primo e il terzo quartile.
( ) Il massimo.
>>> esito
La media sale di circa quindici centimetri, la deviazione standard passa da una decina di centimetri a più di centocinquanta, il massimo diventa l'errore stesso. I quartili si spostano al massimo di un posto nella fila. Una misura che sopporta dati sbagliati si dice **robusta**.
:::

::: laboratorio dati
{"vista":"confronto","unita":"kg","gruppi":[{"nome":"roditori","valori":[0.02,0.3,0.35,4,20,50]},{"nome":"carnivori","valori":[0.07,4,6,40,190,450]},{"nome":"ungulati","valori":[25,60,160,500,800,1200]}]}
---
Sono masse tipiche, in chilogrammi, di sei specie per gruppo. Accendi l'asse a potenze di dieci. Quale gruppo ha la scatola più larga sull'asse ordinario? E su quello nuovo? La tabella sotto è cambiata?
:::

Sull'asse ordinario gli ungulati sembrano il gruppo più vario. Sull'asse a potenze di dieci i più vari sono roditori e carnivori, le cui specie differiscono per fattori di migliaia. La tabella resta identica: i quantili seguono la trasformazione, perché l'ordine dei dati è lo stesso.

## Il formalismo {#formalismo}

::: definizione Quantile
Siano $x_{(1)}\le x_{(2)}\le\dots\le x_{(n)}$ i dati in ordine. Il **quantile** di livello $p$ lascia alla sua sinistra circa una quota $p$ dei dati. La convenzione più usata nei programmi prende la posizione $h=1+(n-1)p$ e, se $h$ cade fra due posti, interpola fra i due valori.
:::

I **quartili** $Q_1,Q_2,Q_3$ sono i quantili di livello $0{,}25$, $0{,}5$, $0{,}75$; i percentili hanno livello $\tfrac k{100}$. Lo **scarto interquartile** $Q_3-Q_1$ misura la larghezza della metà centrale.

::: lettura La scatola con i baffi
{"w":430,"h":176,"items":[{"t":"circle","p":[64,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[98,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[115,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[149,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[166,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[183,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[217,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[234,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[404,34,6.5],"c":"force2","parte":"d"},{"t":"line","p":[64,84,115,84],"c":"force3","w":2,"parte":"q"},{"t":"line","p":[217,84,234,84],"c":"force3","w":2,"parte":"q"},{"t":"rect","vuoto":true,"p":[115,67.0,102,34],"c":"force3","parte":"q"},{"t":"line","p":[166,67.0,166,101.0],"c":"force3","w":4,"parte":"q"},{"t":"circle","vuoto":true,"p":[404,84,6],"c":"force2","parte":"l"},{"t":"text","p":[115,124],"s":"Q₁","size":17,"c":"force3","i":true,"parte":"q"},{"t":"text","p":[166,124],"s":"Q₂","size":17,"c":"force3","i":true,"parte":"q"},{"t":"text","p":[217,124],"s":"Q₃","size":17,"c":"force3","i":true,"parte":"q"},{"t":"line","p":[115,142,217,142],"c":"accent","w":3,"parte":"i"},{"t":"text","p":[166,162],"s":"scarto fra quartili 6","size":15,"c":"accent","parte":"i"},{"t":"text","p":[404,112],"s":"lontano","size":15,"c":"force2","parte":"l"}]}
---
$$\parte{i}{Q_3-Q_1}=11-5=6\qquad\parte{l}{22}>\parte{q}{Q_3}+1{,}5\cdot\parte{i}{6}=20$$

[d] $\text{dati}$ : nove valori in ordine, $2,4,5,7,8,9,11,12,22$
[q] $Q_1,Q_2,Q_3$ : i bordi della scatola e la linea della mediana
[i] $Q_3-Q_1$ : lo scarto interquartile, la larghezza della scatola
[l] $22$ : oltre una volta e mezza la scatola il dato si disegna da solo, e il baffo si ferma a $12$
:::

La regola di una volta e mezza è una convenzione di John Tukey. Su dati a forma di campana segnala circa sette valori ogni mille, quindi un punto isolato in un campione grande è normale. Un punto isolato chiede di essere guardato, e va eliminato soltanto quando si scopre un errore.

::: definizione Scarto mediano assoluto
Lo **scarto mediano assoluto** è la mediana delle distanze dalla mediana. Su dati a forma di campana vale circa $0{,}67\,\sigma$, quindi $1{,}48$ volte lo scarto mediano è una stima di $\sigma$ che resiste agli errori.
:::

Per sapere quanto una misura è robusta si calcola il suo **punto di rottura**: la quota di dati che bisogna falsificare per portarla dove si vuole. Per la media e la deviazione standard è zero, basta un dato solo. Per lo scarto interquartile è un quarto. Per la mediana e per lo scarto mediano è metà, e di più è impossibile: oltre la metà, i dati falsi sono la maggioranza.

::: definizione Asimmetria e punteggi
Il **punteggio standard** di un dato è $z_i=\dfrac{x_i-\bar x}{s}$, quante deviazioni standard dista dalla media. L'**asimmetria** è la media dei cubi $z_i^3$, calcolati con $n$ al posto di $n-1$: positiva se la coda lunga sta a destra, negativa se sta a sinistra.
:::

Molte grandezze nascono da moltiplicazioni: masse, redditi, tempi, concentrazioni. Per loro la scala naturale è quella dei logaritmi, dove un fattore diventa una distanza. Il centro naturale è la **media geometrica** $\sqrt[n]{x_1x_2\cdots x_n}$, cioè l'esponenziale della media dei logaritmi.

::: approfondimento John Tukey e l'analisi esplorativa
Nel $1977$ John Tukey pubblicò *Exploratory Data Analysis*, un libro di metodi da fare con carta e matita. La sua tesi: prima di chiedere ai dati di confermare un'idea bisogna lasciarli parlare, con disegni rapidi che mostrino anche ciò che non si cercava. La scatola con i baffi viene da lì. Tukey era anche un ottimo inventore di parole: la prima volta che «bit» comparve in un testo pubblicato, un articolo di Shannon, fu attribuita a lui.
:::

## Le dimostrazioni {#dimostrazione}

**I quantili seguono le trasformazioni crescenti.** Sia $g$ crescente. L'ordine di $g(x_1),\dots,g(x_n)$ è lo stesso di $x_1,\dots,x_n$, quindi il dato di posto $k$ va nel dato di posto $k$. Quando il taglio cade su un dato, la mediana dei logaritmi è il logaritmo della mediana. Se cade fra due dati l'uguaglianza è approssimata, perché interpolare prima o dopo la trasformazione dà numeri un po' diversi. $\square$

**La media geometrica è al massimo quella aritmetica.** Il logaritmo è concavo, quindi la media dei logaritmi è al massimo il logaritmo della media: $\tfrac1n\sum_i\ln x_i\le\ln\bar x$. Basta prendere l'esponenziale. L'uguaglianza vale soltanto con dati tutti uguali. $\square$

**Il punto di rottura della mediana.** Se i dati falsi sono meno della metà, almeno un dato vero sta a sinistra del centro della fila e almeno uno a destra, oppure il centro è un dato vero: la mediana resta fra il minimo e il massimo dei dati veri. Se sono più della metà occupano anche il centro, e la mediana va dove vogliono. $\square$

## Esempi svolti {#esempi}

::: esempio Calcolo dei quartili
Le masse dei carnivori sono $0{,}07;\ 4;\ 6;\ 40;\ 190;\ 450$ chilogrammi. Calcolare quartili, media e media geometrica.

**Le posizioni.** Con $n=6$: $h=1+5p$, cioè $2{,}25$, $3{,}5$ e $4{,}75$.

**I valori.** $Q_1=4+0{,}25\cdot 2=4{,}5$. $Q_2=\tfrac{6+40}2=23$. $Q_3=40+0{,}75\cdot 150=152{,}5$.

**Le medie.** Quella aritmetica è $115$ chilogrammi, più di quattro specie su sei. Quella geometrica è circa $13{,}4$, vicina al centro della fila.
:::

::: esempio Confronto di punteggi standardizzati
Anna prende $28$ in un esame con media $24$ e deviazione $2$. Bruno prende $29$ in un esame con media $26$ e deviazione $3$. Chi si è distinto di più rispetto al proprio corso?

**I punteggi.** Anna: $z=\tfrac{28-24}2=2$. Bruno: $z=\tfrac{29-26}3=1$.

**La lettura.** Anna sta due deviazioni sopra il suo gruppo, Bruno una. Se i voti avessero forma di campana, sopra Anna starebbe circa il $2\%$ dei compagni, sopra Bruno il $16\%$.

**Il limite.** Il conto delle percentuali usa la campana. Con dati asimmetrici si guarda direttamente il percentile.
:::

Il programma sporca un elenco di misure con un errore di battitura e confronta le due famiglie di riassunti.

```python Un errore, due famiglie di riassunti
from statistics import mean, median, quantiles, stdev

def riassumi(v):
    q1, _, q3 = quantiles(v, n=4, method="inclusive")
    m = median(v)
    scarto = median(abs(x - m) for x in v)
    return mean(v), stdev(v), m, q3 - q1, 1.4826 * scarto

altezze = [158, 161, 163, 165, 167, 168, 170, 171, 172, 174, 177, 183]
sporche = [1720 if x == 172 else x for x in altezze]
for v in (altezze, sporche):
    print(*(f"{x:7.1f}" for x in riassumi(v)))
>>> uscita
  169.1     7.0   169.0     8.0     6.7
  298.1   447.8   169.0    10.2     8.2
```

Le prime due colonne sono media e deviazione standard, le altre mediana, scarto interquartile e scarto mediano corretto. L'errore distrugge le prime e sfiora le altre. Confrontare le due famiglie è un modo rapido per scoprire dati sospetti.

## Gli errori tipici {#errori}

::: errore Eliminazione dei valori isolati
La regola dei baffi segnala, e lascia a noi la decisione. Un valore lontano può essere un errore di battitura, un guasto dello strumento oppure la scoperta più interessante della raccolta. Si controlla da dove viene, e si scrive che cosa si è fatto.
:::

::: errore Intervallo simmetrico per dati asimmetrici
Per i carnivori darebbe un intervallo da circa $-240$ a $470$ chilogrammi. Per grandezze positive con una coda lunga si usano i quantili, oppure si passa ai logaritmi.
:::

::: errore Percentili trattati come misure
Passare dal cinquantesimo al sessantesimo percentile può richiedere un centimetro, dal novantesimo al centesimo venti. Le differenze fra posti in fila valgono distanze diverse in punti diversi.
:::

## Esercizi {#esercizi}

::: esercizio Diagramma a scatola e baffi [base]
Disegna la scatola con i baffi di $3,5,6,7,8,9,10,12,25$. C'è un valore isolato?
>>> soluzione
**I quartili.** $n=9$, posizioni $3$, $5$, $7$: $Q_1=6$, $Q_2=8$, $Q_3=10$.
---
**I limiti.** Lo scarto è $4$. I limiti sono $6-6=0$ e $10+6=16$.
---
**Il disegno.** I baffi vanno da $3$ a $12$; $25$ si disegna da solo.
:::

::: esercizio Punteggi standardizzati e valori [base]
In un test la media è $500$ e la deviazione $100$. Quale punteggio standard ha chi ottiene $630$? Quale punteggio ha preso chi sta $1{,}5$ deviazioni sotto la media?
>>> soluzione
**In avanti.** $z=\tfrac{630-500}{100}=1{,}3$.
---
**Indietro.** $500-1{,}5\cdot 100=350$.
:::

::: esercizio Media geometrica dei rendimenti [medio]
Un investimento cresce del $50\%$ il primo anno e perde il $40\%$ il secondo. Qual è la crescita media annua? Confrontala con la media aritmetica delle percentuali.
>>> soluzione
**I fattori.** Il capitale viene moltiplicato per $1{,}5$ e poi per $0{,}6$, in tutto $0{,}9$.
---
**La media giusta.** Il fattore annuo costante è $\sqrt{0{,}9}\approx 0{,}949$: una perdita del $5{,}1\%$ all'anno.
---
**Il confronto.** La media aritmetica, $+5\%$, promette un guadagno a chi ha perso il $10\%$ del capitale.
:::

::: esercizio Frazione di valori isolati in una legge normale [medio]
Per una legge normale $Q_1$ e $Q_3$ stanno a $\pm 0{,}674\,\sigma$ dalla media. Dove cadono i limiti della regola di Tukey? Quanti punti isolati ti aspetti in un campione di mille dati?
>>> soluzione
**I limiti.** Lo scarto è $1{,}349\,\sigma$. Il limite superiore è $0{,}674+1{,}5\cdot 1{,}349\approx 2{,}70$ deviazioni.
---
**La quota.** $P(|Z|>2{,}70)\approx 0{,}007$: circa sette su mille.
---
**La lettura.** In un campione grande i cerchietti oltre i baffi sono attesi, e il loro numero cresce con $n$.
:::

::: esercizio Scarto mediano assoluto di una legge normale [avanzato]
Dimostra che per una legge normale lo scarto mediano assoluto vale $q\,\sigma$ con $\Phi(q)=0{,}75$. Ricava il fattore $1{,}4826$ del programma.
>>> soluzione
**La mediana.** Per simmetria è $\mu$. Lo scarto mediano è il numero $d$ per cui $P(|X-\mu|\le d)=\tfrac12$.
---
**La probabilità.** Con $d=q\sigma$ si ha $P(|Z|\le q)=2\Phi(q)-1=\tfrac12$, cioè $\Phi(q)=0{,}75$ e $q\approx 0{,}6745$.
---
**Il fattore.** $\sigma=\tfrac dq\approx\tfrac d{0{,}6745}=1{,}4826\,d$. Vale per la campana; per altre forme il fattore cambia.
:::

## Hai capito? {#domande}

::: domanda Mediana e trasformazioni monotone
Nove concentrazioni hanno mediana $100$. Quanto vale la mediana dei loro logaritmi in base dieci?
( ) Serve conoscere tutti i dati. | Servirebbe per la media; la mediana dipende soltanto dal valore centrale.
(x) $2$ | Il quinto valore della fila resta il quinto anche dopo il logaritmo.
( ) $\log_{10}$ della media. | La media dei dati e la loro mediana sono cose diverse.
:::

::: domanda Asimmetria letta da una scatola
In una scatola con i baffi la mediana è vicina a $Q_1$ e il baffo destro è molto lungo. Che forma hanno i dati?
( ) Simmetrica, con pochi dati a destra. | In una distribuzione simmetrica la mediana sta al centro della scatola.
( ) A due gobbe. | La scatola la nasconderebbe: per vederla serve disegnare i dati.
(x) Asimmetrica, con la coda lunga a destra. | Ogni quarto dei dati verso destra occupa un tratto più lungo del precedente.
:::

::: domanda Indici resistenti per un sensore difettoso
Un sensore dà ogni tanto valori assurdi, al massimo in un caso su dieci. Quale coppia descrive meglio le misure buone?
( ) Minimo e massimo. | Sono i primi a essere occupati dai valori assurdi.
(x) Mediana e scarto mediano assoluto. | Reggono finché i valori assurdi sono meno della metà.
( ) Media e deviazione standard. | Un solo valore assurdo può spostarle entrambe quanto vuole.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- I quantili tagliano la fila dei dati: contano posti, e seguono ogni trasformazione crescente.
- Mediana, quartili ed estremi stanno in una scatola con i baffi; i punti isolati vanno guardati.
- Mediana e scarto mediano resistono finché i dati sbagliati sono meno della metà.
- Per grandezze che nascono da moltiplicazioni si usano logaritmi e media geometrica.
:::

**Prima di questa lezione**: [Indici di posizione e di dispersione](unit:statistica-descrittiva-1).

**Dopo questa lezione**: [Istogrammi e stima della densità](unit:statistica-descrittiva-3).

**Per approfondire**: J. W. Tukey, *Exploratory Data Analysis*; R. A. Maronna, R. D. Martin e V. J. Yohai, *Robust Statistics*, il capitolo introduttivo.
