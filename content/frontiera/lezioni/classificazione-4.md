---
unit: classificazione-4
titolo: Classificazione a più classi
sottotitolo: Dai punteggi a dieci probabilità, e quanto crederci
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Riconoscimento di una cifra manoscritta
Una cifra scritta a mano arriva come una griglia di otto per otto quadretti, ognuno con diciassette toni di grigio. Le risposte possibili sono dieci. Una sola logistica distingue due specie. Come si passa a dieci, e che cosa vuol dire «è un $5$ al $62\%$»?
:::

Sono due domande. La prima è tecnica, e ha una soluzione elegante. La seconda riguarda la fiducia: un modello può indovinare spesso e dichiarare sicurezze sbagliate.

## L'idea in parole {#idea}

::: idea Dieci giudici con una maschera
Dieci giudici, uno per cifra. Ognuno ha una maschera trasparente sulla quale ha segnato dove si aspetta inchiostro e dove lo trova sospetto. La appoggia sul foglio e dà un voto. I dieci voti poi si trasformano in dieci quote che sommano a cento: chi stacca gli altri si prende quasi tutto, due voti vicini si dividono la torta.
:::

La maschera è l'elenco dei coefficienti di una classe, uno per quadretto. Il modello le impara tutte e dieci insieme.

L'analogia ha due limiti.

- I giudici non sono esperti di cifre. Un quadretto spostato di uno cambia tutti i voti, mentre per l'occhio la cifra è la stessa.
- Le quote sommano a cento anche davanti a una macchia o a una lettera A: qualcuno vince comunque.

## L'esperimento guidato {#esperimento}

::: previsione Effetto della temperatura sulle probabilità
Prima di trasformarli in quote, si dividono i dieci voti per $2$. Quante delle duecento risposte cambiano?
( ) La metà.
( ) Quelle più incerte.
(x) Nessuna.
( ) Tutte.
>>> esito
Il voto più alto resta il più alto. Cambia la sicurezza dichiarata, che in media scende dal $91\%$ al $70\%$: il numero di errori è lo stesso, undici, e la fiducia da dare a ogni risposta è un'altra.
:::

::: laboratorio classifica
{"vista":"cifre"}
---
Guarda soltanto le cifre sbagliate: quante avresti sbagliato anche tu? Poi cerca la temperatura che rende minima la sorpresa media.
:::

Il modello ha imparato su trecento cifre e ne riconosce $189$ su duecento nuove. Dichiara in media una sicurezza del $90{,}6\%$ e ha ragione il $94{,}5\%$ delle volte: è un po' troppo modesto. Dividendo i voti per $0{,}7$ la sorpresa media scende da $0{,}194$ a $0{,}179$.

## Il formalismo {#formalismo}

::: lettura Da punteggi a probabilità
{"w":424,"h":176,"items":[{"t":"text","p":[34,60],"s":"z = 2","size":16,"c":"force"},{"t":"arrow","p":[62,54,88,54],"c":"muted","w":1.8},{"t":"rect","p":[96,40,110.8,28],"c":"force","r":2,"parte":"e"},{"t":"text","p":[212.83584148395977,60],"s":"7,39","size":15,"c":"force","a":"start","parte":"e"},{"t":"text","p":[34,104],"s":"z = 1","size":16,"c":"force2"},{"t":"arrow","p":[62,98,88,98],"c":"muted","w":1.8},{"t":"rect","p":[96,84,40.8,28],"c":"force2","r":2,"parte":"e"},{"t":"text","p":[142.77422742688566,104],"s":"2,72","size":15,"c":"force2","a":"start","parte":"e"},{"t":"text","p":[34,148],"s":"z = 0","size":16,"c":"force3"},{"t":"arrow","p":[62,142,88,142],"c":"muted","w":1.8},{"t":"rect","p":[96,128,15.0,28],"c":"force3","r":2,"parte":"e"},{"t":"text","p":[117.0,148],"s":"1,00","size":15,"c":"force3","a":"start","parte":"e"},{"t":"rect","p":[262,78,99.8,36],"c":"force","r":1,"parte":"p"},{"t":"text","p":[311.89307168311166,134],"s":"0,665","size":14.5,"c":"force","parte":"p"},{"t":"rect","p":[361.8,78,36.7,36],"c":"force2","r":1,"parte":"p"},{"t":"text","p":[380.14077869533315,134],"s":"0,245","size":14.5,"c":"force2","parte":"p"},{"t":"rect","p":[398.5,78,13.5,36],"c":"force3","r":1,"parte":"p"},{"t":"text","p":[398,72],"s":"0,090","size":14.5,"c":"force3","parte":"p"},{"t":"text","p":[150,22],"s":"esponenziali","size":14,"c":"muted"},{"t":"text","p":[337,22],"s":"divisi per la somma","size":14,"c":"muted"},{"t":"text","p":[337,44],"s":"11,11","size":17,"c":"accent","parte":"s"},{"t":"arrow","p":[337,50,337,72],"c":"accent","w":2,"parte":"s"}]}
---
I punteggi $2$, $1$ e $0$ diventano $7{,}39$, $2{,}72$ e $1$. Divisi per la loro somma danno le tre quote.

$$z_k=b_k+w_k^{\mathsf T}x,\qquad \parte{p}{p_k}=\frac{\parte{e}{e^{z_k}}}{\parte{s}{\sum_je^{z_j}}}$$

[p] probabilità della classe : positiva, e le $K$ probabilità sommano a $1$
[e] peso : l'esponenziale del punteggio; un punto in più moltiplica la quota per $e$ rispetto alle altre
[s] somma dei pesi : su tutte le classi, la torta da dividere
:::

La funzione si chiama **softmax**: è un massimo addolcito. Con due classi e un solo punteggio libero ridà la logistica. La perdita resta la sorpresa media $-\tfrac1n\sum_i\ln p_{y_i}(x_i)$, e il gradiente ha la forma già vista: per la classe $k$ è la media di $(p_k-[y=k])\,x$.

Per le cifre i coefficienti sono $10\times(64+1)=650$, con trecento esempi. Serve un freno, lo stesso della regressione.

::: legge Geometria delle regioni di decisione
Il confine fra due classi è l'iperpiano $z_j=z_k$, e la regione di ogni classe è un poliedro convesso. Se due cifre $5$ sono riconosciute, ogni media pesata delle loro griglie lo è.
:::

**La tabella degli scambi.** Una riga per ogni cifra vera, una colonna per ogni cifra dichiarata. Sulla diagonale le risposte giuste. Fuori, gli scambi, che quasi mai sono simmetrici: qui tre $8$ sono presi per $1$ e due $5$ per $9$. Una quota d'errore sola nasconde tutto questo.

**La taratura.** Un modello è **tarato** se, fra i casi a cui dà il $70\%$, ha ragione circa il $70\%$ delle volte. Si raccolgono le previsioni in fasce di sicurezza, e in ogni fascia si confronta la sicurezza media con la quota di risposte giuste. La media degli scarti, pesata con i casi, è l'errore di taratura.

**La temperatura.** Al posto di $z$ si usa $z/T$, e $T$ si sceglie su dati tenuti da parte, rendendo minima la sorpresa. Con $T>1$ le probabilità si avvicinano fra loro, con $T<1$ si allontanano. L'ordine delle classi resta, quindi restano gli errori.

| temperatura | sicurezza media | sorpresa | errore di taratura | giuste |
|---|---|---|---|---|
| $0{,}5$ | $96{,}5\%$ | $0{,}202$ | $2{,}0\%$ | $189$ |
| $1$ | $90{,}6\%$ | $0{,}194$ | $3{,}9\%$ | $189$ |
| $2$ | $69{,}9\%$ | $0{,}434$ | $24{,}6\%$ | $189$ |

::: approfondimento Distribuzione di Boltzmann e softmax
Nella fisica statistica un sistema a temperatura $T$ occupa uno stato di energia $E$ con probabilità proporzionale a $e^{-E/k_BT}$: è la legge di Boltzmann. Con $z=-E$ e unità in cui $k_B=1$, la formula è identica a quella di oggi. A temperatura alta tutti gli stati diventano ugualmente probabili, a temperatura vicina a zero resta soltanto quello di energia minima. Il nome *softmax* arrivò intorno al $1990$ con John Bridle, che cercava un modo di leggere come probabilità le uscite di una rete neurale.
:::

## Le dimostrazioni {#dimostrazione}

**Il gradiente.** Per un caso di classe $y$ la perdita è $\ell=-z_y+\ln\sum_je^{z_j}$. Derivando rispetto a $z_k$ si ottiene

$$-[y=k]+\frac{e^{z_k}}{\sum_je^{z_j}}=p_k-[y=k],$$

e con $\tfrac{\partial z_k}{\partial w_k}=x$ segue la formula. $\square$

**Due classi.** Con $K=2$ si ha $p_1=\tfrac{e^{z_1}}{e^{z_0}+e^{z_1}}=\sigma(z_1-z_0)$: conta la differenza dei punteggi, che è ancora una somma pesata delle misure. $\square$

**Le regioni convesse.** La classe $k$ vince dove $z_k-z_j\ge0$ per ogni $j$. Ogni condizione è un semispazio, e l'intersezione di semispazi è convessa. $\square$

**La temperatura migliore.** Sia $\beta=\tfrac1T$. La sorpresa media è $\tfrac1n\sum_i\big[-\beta z_{y_i}+\ln\sum_je^{\beta z_j}\big]$, convessa in $\beta$, con derivata $\tfrac1n\sum_i\big[\sum_jp_jz_j-z_{y_i}\big]$. Nel minimo il punteggio che il modello si aspetta è uguale, in media, a quello della classe vera. $\square$

## Esempi svolti {#esempi}

::: esempio Softmax di tre punteggi
I punteggi di tre classi sono $2$, $1$, $0$. Quali probabilità danno? E con $T=2$, e con $T=0{,}5$?

**Temperatura uno.** $e^2+e+1\approx 11{,}11$: $0{,}665$, $0{,}245$, $0{,}090$.

**Temperatura due.** $e+e^{0{,}5}+1\approx 5{,}37$: $0{,}506$, $0{,}307$, $0{,}186$.

**Temperatura un mezzo.** $e^4+e^2+1\approx 62{,}99$: $0{,}867$, $0{,}117$, $0{,}016$.

**La lettura.** L'ordine è sempre lo stesso. Cambia quanto il primo stacca gli altri.
:::

::: esempio Dati di autori diversi
Le cinquecento cifre del laboratorio vengono da una raccolta scritta da tredici persone, mescolate fra imparare e provare. Il $94{,}5\%$ vale per la calligrafia di chiunque?

**Il conto della sorte.** Con duecento casi l'errore standard è $\sqrt{\tfrac{0{,}945\cdot0{,}055}{200}}\approx 1{,}6\%$.

**Il conto delle persone.** Ogni mano compare in entrambi i gruppi: il modello ha già visto come quella persona scrive il $7$. Per una mano nuova ci si aspetta di meno.

**La lettura.** Chi raccolse i dati lo sapeva, e tenne separate le persone: trenta per imparare e altre tredici per provare.
:::

::: esempio Verifica della calibrazione
Un modello dà a $40$ casi una sicurezza media del $95\%$ e ne indovina $36$; ad altri $60$ una del $65\%$ e ne indovina $42$. Quanto vale l'errore di taratura?

**Le fasce.** $\tfrac{36}{40}=90\%$, scarto $5$ punti. $\tfrac{42}{60}=70\%$, scarto $5$ punti.

**La media.** $0{,}4\cdot5+0{,}6\cdot5=5$ punti.

**La lettura.** In media la sicurezza è $77\%$ e le risposte giuste sono il $78\%$: guardando soltanto le medie il modello sembra perfetto.
:::

```python Tre classi, mille passi
from math import exp, log
from random import Random

caso = Random(2)
centri = [(0, 0), (3, 0), (1.5, 2.2)]
def nuvola(n):
    return [((caso.gauss(a, 1), caso.gauss(b, 1), 1), k)
            for k, (a, b) in enumerate(centri) for _ in range(n)]

def quote(W, x):
    z = [sum(w * v for w, v in zip(r, x)) for r in W]
    e = [exp(v - max(z)) for v in z]
    return [v / sum(e) for v in e]

dati, nuovi = nuvola(60), nuvola(200)
W = [[0.0] * 3 for _ in range(3)]
for giro in range(1001):
    P = [quote(W, x) for x, _ in dati]
    if giro in (0, 10, 100, 1000):
        s = -sum(log(p[k]) for p, (_, k) in zip(P, dati)) / len(dati)
        print(f"{giro:4} {s:.4f}")
    for k in range(3):
        for j in range(3):
            g = sum((p[k] - (c == k)) * x[j] for p, (x, c) in zip(P, dati))
            W[k][j] -= 0.5 * g / len(dati)
T = [[0] * 3 for _ in range(3)]
for x, c in nuovi:
    p = quote(W, x)
    T[c][p.index(max(p))] += 1
for riga in T:
    print(riga)
>>> uscita
   0 1.0986
  10 0.5071
 100 0.3607
1000 0.3542
[167, 13, 20]
[11, 174, 15]
[10, 17, 173]
```

Al passo zero tutte le quote sono un terzo, e la sorpresa è $\ln3\approx 1{,}0986$: è il punto di partenza di qualunque modello con tre classi alla pari.

## Gli errori tipici {#errori}

::: errore Uscite normalizzate lette come probabilità
Dieci numeri positivi che sommano a uno hanno la forma di probabilità. Che lo siano davvero si controlla sui dati, con la taratura. Una rete grande, addestrata a lungo, è spesso troppo sicura di sé.
:::

::: errore Ingressi estranei e sicurezza del modello
Davanti a una lettera, il modello delle cifre può dichiarare «$7$, al $98\%$». Le quote confrontano le dieci classi fra loro. Nessuna di esse vuol dire «nessuna delle dieci».
:::

::: errore Traboccamento numerico nella softmax
Con punteggi intorno a $1000$, $e^{1000}$ supera ogni numero rappresentabile. Si sottrae prima il massimo: le probabilità restano uguali, e l'esponente più grande diventa zero.
:::

## Esercizi {#esercizi}

::: esercizio Probabilità da punteggi logaritmici [base]
I punteggi sono $0$, $\ln2$, $\ln5$. Trova le tre probabilità e la sorpresa se la classe vera è la seconda.
>>> soluzione
**Le quote.** $1$, $2$, $5$ su $8$: $0{,}125$, $0{,}25$, $0{,}625$.
---
**La sorpresa.** $-\ln0{,}25\approx 1{,}39$.
:::

::: esercizio Richiamo e precisione per classe [base]
Righe vere, colonne dichiarate: gatto $(40,8,2)$, volpe $(5,30,5)$, lupo $(0,4,6)$. Trova la quota di risposte giuste, il richiamo di ogni classe e la precisione di «lupo».
>>> soluzione
**In tutto.** $\tfrac{40+30+6}{100}=76\%$. **Richiami.** $\tfrac{40}{50}=80\%$, $\tfrac{30}{40}=75\%$, $\tfrac6{10}=60\%$.
---
**La precisione di «lupo».** $\tfrac6{2+5+6}\approx 46\%$: più di metà dei lupi annunciati è altro.
:::

::: esercizio Non unicità dei pesi [medio]
Mostra che aggiungere lo stesso vettore a tutte le maschere $w_k$ lascia uguali le probabilità. Quanti coefficienti bastano davvero per $K$ classi e $p$ misure? Che cosa fa il freno, in questo caso?
>>> soluzione
**Il conto.** Ogni punteggio cresce della stessa quantità $c=v^{\mathsf T}x$, e $\tfrac{e^{z_k+c}}{\sum e^{z_j+c}}=\tfrac{e^{z_k}}{\sum e^{z_j}}$.
---
**Quanti.** Si può azzerare una maschera: bastano $(K-1)(p+1)$ coefficienti, $585$ per le cifre.
---
**Il freno** sceglie, fra le infinite soluzioni equivalenti, quella con i coefficienti più piccoli: la somma delle maschere è zero.
:::

::: esercizio Classificatori uno contro tutti [medio]
Tre logistiche separate rispondono «è un gatto?» $0{,}6$, «è una volpe?» $0{,}5$, «è un lupo?» $0{,}1$. Che cosa non torna se le si legge come una distribuzione? Che risposta dai? Quando tre domande separate sono la scelta giusta?
>>> soluzione
**La somma** è $1{,}2$. Ogni modello è stato adattato per conto suo, e nessuno sapeva degli altri.
---
**La risposta.** Il punteggio più alto: gatto. Per avere quote si può dividere per la somma, oppure adattare insieme le tre classi.
---
**Separate** vanno bene quando le etichette possono valere insieme, come «c'è un albero» e «c'è una casa» nella stessa foto.
:::

::: esercizio Temperatura per un modello sempre corretto [avanzato]
Sui dati di scelta un modello mette sempre al primo posto la classe vera. Quale temperatura rende minima la sorpresa? E se sbaglia un caso su mille? Che cosa insegna sul modo di tarare?
>>> soluzione
**Sempre giusto.** La derivata rispetto a $\beta$ è la media di $\sum_jp_jz_j-z_y$. Se $z_y$ è sempre il massimo, ogni termine è negativo: conviene $\beta\to\infty$, cioè $T\to0$. La sicurezza dichiarata va al $100\%$.
---
**Un errore su mille.** Per quel caso $z_y$ sta sotto il massimo, e con $\beta$ grande il suo termine tende a $\max z-z_y>0$, mentre gli altri vanno a zero: esiste un minimo con $T>0$.
---
**La lezione.** Tarare sui dati con cui si è imparato, dove il modello indovina quasi sempre, spinge verso una sicurezza eccessiva. La temperatura si sceglie su casi nuovi.
:::

## Hai capito? {#domande}

::: domanda Significato della calibrazione
Un modello ben tarato dichiara il $60\%$ per cento casi diversi. Quanti ne sbaglia, circa?
( ) Dipende dal numero delle classi. | La promessa riguarda la risposta dichiarata, comunque siano divise le altre quote.
(x) Quaranta. | È ciò che la taratura promette: ha ragione sei volte su dieci.
( ) Nessuno: il $60\%$ basta per vincere sulle altre classi. | Vincere sulle altre classi decide la risposta, e la risposta può essere sbagliata.
:::

::: domanda Effetti della temperatura su errori e sicurezza
Un modello ha troppi errori e dichiara sicurezze troppo alte. Con la temperatura che cosa si può correggere?
( ) Gli errori. | Per quelli servono altre misure, altri dati o un altro modello.
(x) Le sicurezze. | L'ordine dei punteggi resta, e con lui le risposte.
( ) Entrambi. | Dividere tutti i punteggi per lo stesso numero lascia davanti chi era davanti.
:::

::: domanda Aggiunta di una classe residuale
Aggiungi al modello delle cifre un'undicesima classe, «altro», con esempi di lettere. Davanti a un disegno di un gatto sei al sicuro?
( ) Sì, purché la sicurezza sia alta. | Lontano dagli esempi un modello lineare è spesso ancora più sicuro.
( ) Sì: tutto ciò che è estraneo finisce in «altro». | «Altro» ha imparato le lettere, e un gatto può cadere ovunque.
(x) No: il modello conosce soltanto gli estranei che ha visto. | Aiuta con le lettere. Per il resto serve un controllo di quanto il caso somiglia ai dati.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con molte classi si dà un punteggio a ognuna, e la softmax lo trasforma in quote che sommano a uno.
- La tabella degli scambi dice quali classi si confondono, e in quale verso.
- Un modello è tarato se la sicurezza che dichiara coincide con la frequenza con cui ha ragione.
- La temperatura corregge la sicurezza e lascia uguali le risposte.
:::

**Dati**: E. Alpaydin, C. Kaynak, *Optical Recognition of Handwritten Digits*, UCI Machine Learning Repository, licenza CC BY 4.0.

**Prima di questa lezione**: [Regressione logistica](unit:classificazione-2); [Fuga di informazione e cambi di distribuzione](unit:impostazione-e-validazione-4).

**Dopo questa lezione**: [Alberi di decisione](unit:alberi-ed-ensemble-1); [Componenti principali e autovettori](unit:analisi-delle-componenti-principali-2).

**Per approfondire**: T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, capitolo 4; C. Guo e altri, «On Calibration of Modern Neural Networks», *ICML*, 2017.
