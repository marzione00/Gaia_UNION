---
unit: stima-1
titolo: Stimatori ed errore quadratico medio
sottotitolo: Da pochi numeri di serie a quanti ne esistono
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Numero di taxi di una città
Sei appena arrivato in una città i cui taxi sono numerati da $1$ in poi, senza salti. Nella prima ora ne vedi passare quattro: il $19$, il $40$, il $42$ e il $60$. Quanti taxi ci sono in tutto? Sessanta è il minimo possibile. Ti serve un numero solo, il migliore che riesci a dare.
:::

Il numero dei taxi esiste, è fissato, e nessuno te lo dice. Hai quattro dati presi a caso e devi trasformarli in una risposta. Ogni ricetta che fa questo lavoro si chiama **stimatore**, e di ricette ne esistono molte. La domanda interessante è come scegliere fra loro prima di conoscere la verità.

## L'idea in parole {#idea}

::: idea Giudicare la ricetta, lasciando stare il piatto
Con quattro numeri ogni ricetta può essere fortunata o sfortunata, e un caso solo dice poco. Si giudica allora la ricetta: si immagina di usarla in mille città di cui si conosce la risposta, e si guarda dove cadono le mille stime. Una buona ricetta le raccoglie vicino al vero.
:::

È il modo in cui si sceglie un arciere. Una freccia nel centro può essere un colpo di fortuna. Cento frecce mostrano se il tiro è centrato e se è raccolto, due qualità diverse: un arciere può mandare tutte le frecce nello stesso punto, venti centimetri a destra del bersaglio.

L'analogia ha due limiti.

- L'arciere vede il bersaglio e può correggersi. Chi stima vede una sola freccia e il bersaglio resta coperto.
- Le cento frecce dell'arciere sono vere. I mille campioni di una ricetta di solito esistono soltanto nel calcolo o nella simulazione.

## L'esperimento guidato {#esperimento}

::: previsione Confronto fra tre stimatori
Chi vede $19,40,42,60$ propone tre ricette. Prima: il numero più grande visto. Seconda: il doppio della media, meno uno, perché la media di $1,\dots,N$ è $\tfrac{N+1}2$. Terza: il più grande, allargato di un tratto pari alla distanza media fra i numeri. Quale sbaglierà di meno, usata molte volte?
( ) La prima, perché usa un numero visto davvero.
( ) La seconda, perché usa tutti i dati.
(x) La terza.
( ) Sono equivalenti: vedono gli stessi dati.
>>> esito
La prima sbaglia sempre dalla stessa parte: il più grande visto è al massimo il più grande che esiste. La seconda è centrata e molto dispersa, e a volte dà risposte assurde, più piccole di un numero già visto. La terza corregge la prima usando i vuoti fra i numeri. Il laboratorio misura le differenze.
:::

::: laboratorio stime
{"vista":"gara","problema":"numeri","vero":100,"n":4,"massimo":40}
---
La città ha cento taxi e se ne vedono quattro, per duemila volte. Confronta le tre file di colonne: quale è centrata sulla linea tratteggiata? Quale è più stretta? Aumenta il numero dei dati fino a venti: quale stimatore migliora di più?
:::

Con quattro taxi il più grande visto sta in media venti posti sotto il vero. Il doppio della media è centrato e sbaglia di circa $28$. Il massimo allargato è centrato e sbaglia di circa $20$. Con venti taxi l'errore del doppio della media è ancora attorno a $12$, quello del massimo allargato è sceso a poco più di $4$.

## Il formalismo {#formalismo}

::: definizione Parametro, stimatore, stima
Un **parametro** $\theta$ è un numero fisso e ignoto che descrive la popolazione. Uno **stimatore** $\hat\theta=t(X_1,\dots,X_n)$ è una funzione dei dati, quindi una variabile casuale. Una **stima** è il numero che si ottiene con i dati visti.
:::

La legge di $\hat\theta$ al variare dei campioni si chiama **legge campionaria**. Tutto ciò che si dice della qualità di uno stimatore riguarda lei.

::: definizione Distorsione ed errore quadratico medio
La **distorsione** è $b=E(\hat\theta)-\theta$. L'**errore quadratico medio** è $E\big((\hat\theta-\theta)^2\big)=\operatorname{Var}(\hat\theta)+b^2$. La sua radice è l'errore tipico, nella stessa unità di $\theta$.
:::

Per i numeri di serie da $1$ a $N$, estratti senza ripetizione, sia $M$ il più grande degli $n$ visti. Vale $E(M)=\dfrac{n\,(N+1)}{n+1}$, quindi lo stimatore

$$\hat N=M\left(1+\frac1n\right)-1$$

ha distorsione zero.

::: lettura Il più grande e il vuoto che lo segue
{"w":426,"h":176,"items":[{"t":"line","p":[22.0,96,408.1,96],"c":"muted","w":2},{"t":"line","p":[22.0,92.0,22.0,100.0],"c":"muted","w":1.4},{"t":"text","p":[22.0,116.0],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[121.0,92.0,121.0,100.0],"c":"muted","w":1.4},{"t":"text","p":[121.0,116.0],"s":"20","size":13.5,"c":"muted"},{"t":"line","p":[220.0,92.0,220.0,100.0],"c":"muted","w":1.4},{"t":"text","p":[220.0,116.0],"s":"40","size":13.5,"c":"muted"},{"t":"line","p":[319.0,92.0,319.0,100.0],"c":"muted","w":1.4},{"t":"text","p":[319.0,116.0],"s":"60","size":13.5,"c":"muted"},{"t":"circle","p":[116.0,96,7],"c":"force","parte":"x"},{"t":"text","p":[116.0,78],"s":"19","size":15,"c":"force","parte":"x"},{"t":"circle","p":[220.0,96,7],"c":"force","parte":"x"},{"t":"text","p":[211.0,78],"s":"40","size":15,"c":"force","parte":"x"},{"t":"circle","p":[229.9,96,7],"c":"force","parte":"x"},{"t":"text","p":[238.9,78],"s":"42","size":15,"c":"force","parte":"x"},{"t":"circle","p":[319.0,96,7],"c":"force","parte":"x"},{"t":"text","p":[319.0,78],"s":"60","size":15,"c":"force","parte":"x"},{"t":"line","p":[319.0,140,388.3,140],"c":"accent","w":4,"parte":"g"},{"t":"text","p":[353.7,162],"s":"tratto medio 14","size":15,"c":"accent","parte":"g"},{"t":"line","p":[388.3,46,388.3,140],"c":"force3","w":2.6,"dash":true,"parte":"n"},{"t":"text","p":[388.3,36],"s":"74","size":18,"c":"force3","parte":"n"},{"t":"line","p":[319.0,104,319.0,140],"c":"accent","w":1.4,"dash":true,"parte":"g"}]}
---
$$\parte{n}{\hat N}=\parte{x}{60}+\parte{g}{\left(\frac{60}4-1\right)}=60+\parte{g}{14}=\parte{n}{74}$$

[x] $19,40,42,60$ : i numeri visti dividono la fila in tratti
[g] $\tfrac Mn-1$ : quanti numeri mancano in media in ogni tratto prima di un numero visto
[n] $\hat N$ : dopo il più grande si aggiunge un tratto medio
:::

| Stimatore | Con $19,40,42,60$ | Distorsione | Errore tipico, $N=100$ |
|---|---|---|---|
| $M$ | $60$ | $-19{,}2$ | $25{,}0$ |
| $2\bar x-1$ | $79{,}5$ | $0$ | $28{,}4$ |
| $M(1+\tfrac1n)-1$ | $74$ | $0$ | $20{,}1$ |

La distorsione da sola inganna in entrambi i versi. Il doppio della media è centrato ed è il peggiore dei tre. Il massimo semplice è molto distorto e batte comunque il doppio della media, perché è meno disperso.

::: approfondimento Problema dei carri armati tedeschi
Durante la seconda guerra mondiale gli Alleati volevano sapere quanti carri armati produceva la Germania. Le spie parlavano di circa $1400$ al mese. Un gruppo di statistici studiò i numeri di serie stampati sui pezzi dei carri catturati e, con il metodo di questa lezione, ne stimò circa $250$. Dopo la guerra i registri tedeschi diedero ragione agli statistici, con uno scarto di pochi carri. La lezione vale anche per chi pubblica numeri in fila: gli identificativi progressivi di ordini, fatture o utenti raccontano a chiunque quanto è grande un'azienda.
:::

## Le dimostrazioni {#dimostrazione}

**Il valore atteso del massimo.** Gli $n$ numeri visti dividono gli altri $N-n$ in $n+1$ tratti: prima del più piccolo, fra due consecutivi, dopo il più grande. Le scelte di $n$ numeri fra $N$ sono tutte equiprobabili, e spostare un tratto al posto di un altro trasforma una scelta in un'altra. I tratti hanno quindi la stessa legge e la stessa media, $\tfrac{N-n}{n+1}$. Dopo il più grande restano $N-M$ numeri, quindi

$$E(M)=N-\frac{N-n}{n+1}=\frac{n(N+1)}{n+1}.\qquad\square$$

**Lo stimatore centrato.** $E\!\left(M\,\tfrac{n+1}n-1\right)=(N+1)-1=N$. $\square$

**L'errore quadratico.** Sia $m=E(\hat\theta)$. Sviluppando $(\hat\theta-m+m-\theta)^2$ e prendendo la media, il doppio prodotto è $2(m-\theta)E(\hat\theta-m)=0$. Restano la varianza e $b^2$. $\square$

## Esempi svolti {#esempi}

::: esempio Stima inferiore a un valore osservato
Si vedono i taxi $2$, $5$, $8$ e $57$. Che cosa rispondono i tre stimatori?

**Il massimo.** $57$.

**Il doppio della media.** $\bar x=18$, quindi $2\cdot 18-1=35$. È impossibile: esiste un taxi numero $57$.

**Il massimo allargato.** $57\cdot 1{,}25-1=70{,}25$, cioè circa $70$.

**La lettura.** La media usa tutti i dati e li usa male. Per questo problema tutta l'informazione su $N$ sta nel numero di dati e nel più grande.
:::

::: esempio Distorsione e dispersione di due strumenti
Due termometri misurano la stessa temperatura. Il primo legge in media $0{,}5$ gradi in più, con deviazione $0{,}2$. Il secondo è centrato, con deviazione $1$. Quale conviene con una lettura sola? E facendo la media di $25$ letture?

**Una lettura.** Errori tipici: $\sqrt{0{,}2^2+0{,}5^2}\approx 0{,}54$ contro $1$. Meglio il primo.

**Venticinque.** Le deviazioni si dividono per $5$: $\sqrt{0{,}04^2+0{,}5^2}\approx 0{,}50$ contro $0{,}2$. Meglio il secondo.

**La lettura.** La media cura la dispersione e lascia intatta la distorsione. Se la distorsione è nota, però, basta sottrarla, e il primo torna il migliore.
:::

Il programma mette alla prova i tre stimatori su ventimila città immaginarie da cento taxi.

```python La gara dei tre stimatori
import random
from math import sqrt

ricette = {
    "massimo": lambda v: max(v),
    "doppio": lambda v: 2 * sum(v) / len(v) - 1,
    "allargato": lambda v: max(v) * (1 + 1 / len(v)) - 1,
}
random.seed(2)
N, n, prove = 100, 4, 20000
campioni = [random.sample(range(1, N + 1), n) for _ in range(prove)]
for nome, f in ricette.items():
    stime = [f(v) for v in campioni]
    media = sum(stime) / prove
    errore = sqrt(sum((s - N) ** 2 for s in stime) / prove)
    print(f"{nome:9} {f([19, 40, 42, 60]):5.1f} {media:6.1f} {errore:5.1f}")
>>> uscita
massimo    60.0   80.7  25.2
doppio     79.5  100.1  28.4
allargato  74.0   99.9  20.2
```

Le colonne sono la risposta con i quattro taxi visti, la media delle ventimila stime e l'errore tipico. I due stimatori centrati hanno media vicina a cento; il migliore ha l'errore più piccolo.

## Gli errori tipici {#errori}

::: errore Stimatore giudicato da una sola stima
«Il doppio della media ha dato $101$, quindi è ottimo.» Una freccia fortunata. La qualità sta nella legge campionaria, che si calcola o si simula.
:::

::: errore Assenza di distorsione come primo criterio
Uno stimatore centrato può essere pessimo, uno poco distorto ottimo. Conta l'errore complessivo, e la distorsione è una delle sue due parti.
:::

::: errore Meccanismo di raccolta ignorato
Se i taxi con numero alto lavorano soprattutto di notte, chi li osserva di giorno sottostima il totale, qualunque formula usi. Il calcolo suppone che ogni taxi abbia la stessa probabilità di passare.
:::

## Esercizi {#esercizi}

::: esercizio Stima del numero di biglietti [base]
I biglietti sono numerati da $1$ a $N$. Ne vedi cinque: $12,31,58,77,120$. Calcola le tre stime di $N$.
>>> soluzione
**Il massimo.** $120$.
---
**Il doppio della media.** La somma è $298$, la media $59{,}6$: $118{,}2$, meno del numero più grande visto.
---
**Il massimo allargato.** $120\cdot 1{,}2-1=143$.
:::

::: esercizio Scomposizione dell'errore quadratico [base]
Uno stimatore ha varianza $9$ e distorsione $-4$. Quanto vale l'errore tipico? E quello di uno stimatore centrato con varianza $16$?
>>> soluzione
**Il primo.** $\sqrt{9+16}=5$.
---
**Il secondo.** $\sqrt{16}=4$: sbaglia meno, benché sia più disperso.
:::

::: esercizio Numerosità per un errore relativo assegnato [medio]
La varianza del massimo allargato è $\dfrac{(N+1)(N-n)}{n(n+2)}$. Calcola l'errore tipico per $N=100$ con $n=4$ e con $n=16$. Di quanto migliora quadruplicando i dati? Confrontalo con il miglioramento di una media.
>>> soluzione
**Con quattro.** $\tfrac{101\cdot 96}{24}=404$, radice $20{,}1$.
---
**Con sedici.** $\tfrac{101\cdot 84}{288}\approx 29{,}5$, radice $5{,}4$.
---
**Il confronto.** L'errore si divide per $3{,}7$, quasi quattro. Quello di una media si divide per $\sqrt4=2$. Il massimo impara come $\tfrac1n$ perché il bordo di una popolazione si trova più in fretta del suo centro.
:::

::: esercizio Varianza del doppio della media [medio]
Un numero estratto a caso fra $1$ e $N$ ha varianza $\tfrac{N^2-1}{12}$. Per estrazioni con ripetizione calcola la varianza di $2\bar X-1$ e l'errore tipico con $N=100$, $n=4$. Perché la tabella dice $28{,}4$, un po' meno?
>>> soluzione
**La varianza.** $4\cdot\tfrac{N^2-1}{12n}=\tfrac{N^2-1}{3n}$.
---
**L'errore.** $\sqrt{\tfrac{9999}{12}}\approx 28{,}9$.
---
**La differenza.** Senza ripetizione la varianza va moltiplicata per $\tfrac{N-n}{N-1}=\tfrac{96}{99}$: $\sqrt{\tfrac{101\cdot 96}{12}}\approx 28{,}4$. Chi è già passato non può ripassare, e ogni taxi nuovo porta un po' più d'informazione.
:::

::: esercizio Distorsione vantaggiosa [avanzato]
Nel caso continuo, $X_1,\dots,X_n$ uniformi fra $0$ e $\theta$, il massimo $M$ ha $E(M)=\tfrac{n}{n+1}\theta$ ed $E(M^2)=\tfrac{n}{n+2}\theta^2$. Fra gli stimatori $cM$ trova quello con errore quadratico minimo. È centrato?
>>> soluzione
**L'errore.** $E((cM-\theta)^2)=\theta^2\left(\tfrac{c^2n}{n+2}-\tfrac{2cn}{n+1}+1\right)$.
---
**Il minimo.** La derivata in $c$ si annulla per $c=\tfrac{n+2}{n+1}$. Lo stimatore centrato ha invece $c=\tfrac{n+1}n$, un po' più grande.
---
**I valori.** Con $c=\tfrac{n+2}{n+1}$ l'errore quadratico è $\tfrac{\theta^2}{(n+1)^2}$; con quello centrato $\tfrac{\theta^2}{n(n+2)}$, appena più grande.
---
**La lettura.** Accettando una piccola distorsione si riduce l'errore complessivo. È un baratto che torna in tutto l'apprendimento automatico.
:::

## Hai capito? {#domande}

::: domanda Casualità dello stimatore
«Lo stimatore $\hat N$ è una variabile casuale.» Che cosa cambia a caso?
(x) Il campione, e con lui il risultato della ricetta. | Un'altra ora di osservazione darebbe altri quattro numeri e un'altra stima.
( ) Il numero vero di taxi. | È fisso: lo ignoriamo, e resta lo stesso.
( ) La formula. | È decisa prima e resta uguale per ogni campione.
:::

::: domanda Correzione del massimo campionario
Perché il numero più grande visto sottostima quasi sempre il totale?
( ) Perché i taxi con numero alto sono di meno. | Ogni numero compare una volta sola, alto o basso che sia.
(x) Uguaglia il totale soltanto se fra i pochi visti c'è proprio l'ultimo. | In tutti gli altri casi resta sotto, e mai sopra.
( ) Perché quattro dati sono pochi per calcolare un massimo. | Il massimo si calcola con qualunque numero di dati; la distorsione diminuisce al crescere di $n$ e resta negativa.
:::

::: domanda Confronto fra laboratori
Il laboratorio A è centrato con deviazione $3$. Il laboratorio B ha distorsione $1$ e deviazione $2$. Ti serve una misura sola. Quale scegli?
( ) A, perché è centrato. | Il suo errore tipico è $3$.
(x) B. | $\sqrt{2^2+1^2}\approx 2{,}24$ è minore di $3$.
( ) Sono pari. | $\sqrt{4+1}$ e $3$ sono diversi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Uno stimatore è una ricetta; si giudica su tutti i campioni che avrebbero potuto uscire.
- L'errore complessivo unisce varianza e quadrato della distorsione.
- Ricette diverse usano gli stessi dati con efficacia molto diversa.
- Per i numeri di serie si prende il più grande visto e si aggiunge un tratto medio.
:::

**Prima di questa lezione**: [Indici di posizione e di dispersione](unit:statistica-descrittiva-1); [Stabilità della media campionaria](unit:teoremi-limite-1).

**Dopo questa lezione**: [Distorsione, varianza, verosimiglianza](unit:stima-2).

**Per approfondire**: R. Ruggles e H. Brodie, «An Empirical Approach to Economic Intelligence in World War II», *Journal of the American Statistical Association*, 1947; L. Wasserman, *All of Statistics*, il capitolo 6.
