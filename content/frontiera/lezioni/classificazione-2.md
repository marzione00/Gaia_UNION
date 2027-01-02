---
unit: classificazione-2
titolo: Regressione logistica
sottotitolo: Una curva che trasforma un punteggio in probabilità, e la sorpresa come errore
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Regressione lineare su una classe binaria
Codifichi *versicolor* con $0$ e *virginica* con $1$, e adatti una retta alla larghezza del petalo. Per un petalo di $2{,}5$ cm la retta risponde $1{,}3$. Per uno di $1{,}0$ risponde $-0{,}16$. Che cosa vuol dire?
:::

Nulla: una probabilità sta fra $0$ e $1$. Serve una funzione che prenda il punteggio di una retta, libero di andare ovunque, e lo trasformi in una probabilità. E serve un modo di misurare l'errore di chi dichiara «$70\%$» e poi scopre com'è andata.

## L'idea in parole {#idea}

::: idea La bilancia degli indizi
Ogni indizio aggiunge un peso su un piatto o sull'altro. Un petalo largo pesa per *virginica*, uno corto per *versicolor*. La lancetta segna la somma: può andare lontanissimo. Una scala curva, sotto la lancetta, traduce la somma in fiducia. Al centro un piccolo peso sposta molto, verso gli estremi non si nota quasi.
:::

La somma dei pesi è una retta, o un piano. La scala curva è la **funzione logistica**.

L'analogia ha due limiti.

- Una bilancia somma pesi indipendenti. Due indizi che dicono la stessa cosa qui si dividono il peso, e i coefficienti vanno letti insieme.
- I pesi veri nessuno li conosce: si stimano, e portano la loro incertezza.

## L'esperimento guidato {#esperimento}

::: previsione Funzione logistica e variazioni del punteggio
Il punteggio di un fiore passa da $0$ a $2$, e la sua probabilità di essere *virginica* da $0{,}50$ a $0{,}88$. Un altro fiore passa da $4$ a $6$. Di quanto cambia la sua probabilità?
( ) Anche lei di $0{,}38$, perché il passo è uguale.
(x) Pochissimo: da $0{,}982$ a $0{,}998$.
( ) Supera $1$.
( ) Si dimezza.
>>> esito
Lo stesso passo nel punteggio moltiplica sempre le **quote** $\tfrac p{1-p}$ per lo stesso numero, qui $e^2\approx 7{,}4$. Vicino a $1$ le quote possono crescere molto mentre la probabilità si muove appena.
:::

::: laboratorio classifica
{"vista":"logistica"}
---
Muovi la retta a mano e guarda la sorpresa media. Poi lasciala trovare al calcolo. Quali fiori restano dalla parte sbagliata?
:::

Il calcolo trova il punteggio $-45{,}3+5{,}75\,\ell+10{,}4\,w$, con lunghezza $\ell$ e larghezza $w$ in centimetri. Il confine è la retta dove il punteggio vale zero. Tre *versicolor* e tre *virginica* restano dalla parte sbagliata: sei su cento, quanto il metodo dei vicini, con tre numeri al posto di cento fiori da ricordare.

## Il formalismo {#formalismo}

::: lettura Regressione logistica
{"w":420,"h":226,"items":[{"t":"line","p":[24,36,396,36],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[24,166,396,166],"c":"muted","w":1.4},{"t":"line","p":[210,166,210,28.2],"c":"muted","w":1.4},{"t":"poly","pts":[[24.0,165.7],[30.2,165.6],[36.4,165.5],[42.6,165.4],[48.8,165.3],[55.0,165.1],[61.2,164.9],[67.4,164.7],[73.6,164.4],[79.8,164.1],[86.0,163.7],[92.2,163.2],[98.4,162.5],[104.6,161.8],[110.8,160.9],[117.0,159.8],[123.2,158.5],[129.4,157.0],[135.6,155.2],[141.8,153.0],[148.0,150.5],[154.2,147.6],[160.4,144.2],[166.6,140.3],[172.8,135.9],[179.0,131.0],[185.2,125.7],[191.4,119.9],[197.6,113.8],[203.8,107.5],[210.0,101.0],[216.2,94.5],[222.4,88.2],[228.6,82.1],[234.8,76.3],[241.0,71.0],[247.2,66.1],[253.4,61.7],[259.6,57.8],[265.8,54.4],[272.0,51.5],[278.2,49.0],[284.4,46.8],[290.6,45.0],[296.8,43.5],[303.0,42.2],[309.2,41.1],[315.4,40.2],[321.6,39.5],[327.8,38.8],[334.0,38.3],[340.2,37.9],[346.4,37.6],[352.6,37.3],[358.8,37.1],[365.0,36.9],[371.2,36.7],[377.4,36.6],[383.6,36.5],[389.8,36.4],[396.0,36.3]],"c":"force","w":3.6,"parte":"s"},{"t":"line","p":[86,162,86,170],"c":"muted","w":1.4},{"t":"text","p":[86,186],"s":"-4","size":13.5,"c":"muted"},{"t":"line","p":[148,162,148,170],"c":"muted","w":1.4},{"t":"text","p":[148,186],"s":"-2","size":13.5,"c":"muted"},{"t":"line","p":[210,162,210,170],"c":"muted","w":1.4},{"t":"text","p":[210,186],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[272,162,272,170],"c":"muted","w":1.4},{"t":"text","p":[272,186],"s":"2","size":13.5,"c":"muted"},{"t":"line","p":[334,162,334,170],"c":"muted","w":1.4},{"t":"text","p":[334,186],"s":"4","size":13.5,"c":"muted"},{"t":"arrow","p":[210,201.1,272,201.1],"c":"force2","w":3,"parte":"z"},{"t":"text","p":[241,221.1],"s":"z = 2","size":16,"c":"force2","parte":"z"},{"t":"line","p":[272,166,272,51.5],"c":"force2","w":1.8,"dash":true,"parte":"z"},{"t":"line","p":[272,51.5,210,51.5],"c":"force","w":1.8,"dash":true,"parte":"s"},{"t":"circle","p":[272,51.5,6],"c":"force","parte":"s"},{"t":"text","p":[202,56.5],"s":"0,88","size":16,"c":"force","a":"end","parte":"s"},{"t":"circle","p":[210,101.0,5],"c":"accent"},{"t":"text","p":[200,106.0],"s":"0,5","size":15,"c":"accent","a":"end"},{"t":"text","p":[30,28],"s":"1","size":14,"c":"muted"}]}
---
Un punteggio di $2$ diventa una probabilità di $0{,}88$. Un punteggio nullo lascia la moneta in equilibrio.

$$P(y=1\mid x)=\sigma(z),\qquad \parte{z}{z=b_0+b_1x_1+\dots+b_px_p},\qquad \parte{s}{\sigma(z)=\frac1{1+e^{-z}}}$$

[z] punteggio : una somma pesata delle misure, che può valere qualunque numero
[s] funzione logistica : porta il punteggio fra $0$ e $1$, con $\sigma(0)=\tfrac12$
:::

Invertendo si trova $z=\ln\tfrac p{1-p}$: il punteggio è il logaritmo delle quote. Da qui il significato dei coefficienti: aumentando $x_j$ di uno, con le altre misure ferme, le quote si **moltiplicano** per $e^{b_j}$.

**La perdita.** Chi dichiara probabilità $p$ per ciò che poi accade paga la sorpresa $-\ln p$: zero se era sicuro e aveva ragione, tantissimo se era sicuro e aveva torto. Con $p_i=\sigma(z_i)$, si rende minima

$$S(b)=-\frac1n\sum_i\big[y_i\ln p_i+(1-y_i)\ln(1-p_i)\big].$$

È la massima verosimiglianza, con il segno cambiato. Si chiama anche **entropia incrociata**.

::: legge Convessità della perdita
Il gradiente è $\nabla S=\tfrac1nX^{\mathsf T}(p-y)$, e la matrice delle derivate seconde è $\tfrac1nX^{\mathsf T}WX$ con $W$ diagonale di elementi $p_i(1-p_i)$. Quindi $S$ è convessa: un solo fondo, e scendendo lo si trova.
:::

La formula del gradiente è identica a quella dei minimi quadrati, con $p$ al posto dei valori previsti. Una soluzione scritta in una riga manca, e si procede per passi. Il metodo di Newton ne chiede una decina.

**Quando i dati si lasciano dividere.** Se una retta separa del tutto le due classi, raddoppiare i coefficienti abbassa ancora la sorpresa: crescono senza fine, e la curva diventa un gradino. Un freno come quello della regressione li tiene finiti.

**Quanto ci si può fidare.** Con molti dati le stime sono quasi normali, e l'inversa di $X^{\mathsf T}WX$, calcolata nel minimo, ne contiene le varianze. Per i petali i due coefficienti sono $5{,}75\pm2{,}31$ e $10{,}4\pm3{,}8$: entrambi lontani da zero più di due errori standard, e ancora molto incerti. Cento fiori fissano bene la posizione del confine e male la ripidità del passaggio, perché soltanto i pochi fiori vicini al confine parlano di quella.

| | Minimi quadrati | Logistica |
|---|---|---|
| risposta | un numero | una probabilità |
| perdita | scarto al quadrato | sorpresa |
| $+1$ in $x_j$ | aggiunge $b_j$ | moltiplica le quote per $e^{b_j}$ |
| soluzione | in una riga | per passi |

::: approfondimento Verhulst e Berkson
La curva logistica fu introdotta da Pierre-François Verhulst fra il $1838$ e il $1845$, per descrivere una popolazione che cresce in fretta e poi rallenta quando le risorse scarseggiano. Un secolo più tardi Joseph Berkson la propose per dosi e risposte dei farmaci, al posto della curva normale allora in uso, e coniò la parola *logit* per il logaritmo delle quote. Molti colleghi la trovarono un gioco di prestigio. Oggi è lo strato finale di gran parte delle reti neurali.
:::

## Le dimostrazioni {#dimostrazione}

**Il gradiente.** Si parte da $\sigma'(z)=\sigma(z)(1-\sigma(z))$. Per un caso la perdita è $\ell=-y\ln p-(1-y)\ln(1-p)$, con derivata rispetto a $z$

$$\Big(-\frac yp+\frac{1-y}{1-p}\Big)p(1-p)=-y(1-p)+(1-y)p=p-y.$$

Poiché $\tfrac{\partial z}{\partial b_j}=x_j$, sommando sui casi si trova $\tfrac1nX^{\mathsf T}(p-y)$. $\square$

**La convessità.** Derivando ancora, $\tfrac{\partial(p-y)}{\partial b_k}=p(1-p)x_k$, quindi la matrice è $\tfrac1n\sum_ip_i(1-p_i)x_ix_i^{\mathsf T}$. Per ogni vettore $v$ si ha $v^{\mathsf T}Hv=\tfrac1n\sum_ip_i(1-p_i)(x_i^{\mathsf T}v)^2\ge0$. $\square$

**Due campane danno una logistica.** Se dentro ogni classe $x$ è normale con la stessa varianza $s^2$ e medie $\mu_0$, $\mu_1$, il logaritmo del rapporto fra le densità è $\tfrac{(\mu_1-\mu_0)x}{s^2}-\tfrac{\mu_1^2-\mu_0^2}{2s^2}$: una retta. Con il teorema di Bayes $P(1\mid x)$ è esattamente una logistica. $\square$

## Esempi svolti {#esempi}

::: esempio Probabilità di un fiore assegnato
Con il punteggio $-45{,}272+5{,}7545\,\ell+10{,}4467\,w$, che probabilità ha di essere *virginica* un petalo di $5{,}0\times1{,}7$? E uno di $4{,}5\times1{,}5$?

**Il primo.** $z=-45{,}272+28{,}773+17{,}759=1{,}26$, quindi $p=\sigma(1{,}26)\approx 0{,}78$.

**Il secondo.** $z=-45{,}272+25{,}895+15{,}670=-3{,}71$, quindi $p\approx 0{,}024$.

**La lettura.** Il primo sta vicino al confine, e la risposta lo dice: «probabilmente *virginica*» è diverso da «*virginica*».
:::

::: esempio Interpretazione di un coefficiente come rapporto di quote
Di quanto si moltiplicano le quote se il petalo si allarga di un millimetro? E se si allunga di un millimetro?

**Largo.** $e^{10{,}4467\cdot0{,}1}\approx 2{,}84$.

**Lungo.** $e^{5{,}7545\cdot0{,}1}\approx 1{,}78$.

**La lettura.** Il confronto fra i due coefficienti vale perché le unità sono le stesse, centimetri. Con unità diverse direbbe poco.
:::

::: esempio Confronto con la perdita logaritmica
Due previsori dicono la probabilità di pioggia per tre giorni: A dichiara $0{,}9$, $0{,}8$, $0{,}1$; B dichiara $0{,}99$, $0{,}99$, $0{,}30$. Piove i primi due giorni e anche il terzo. Chi paga meno?

**A.** $-\ln0{,}9-\ln0{,}8-\ln0{,}1\approx 0{,}105+0{,}223+2{,}303=2{,}63$.

**B.** $0{,}010+0{,}010+1{,}204=1{,}22$.

**La lettura.** Quasi tutto il conto di A viene da un giorno solo. La sorpresa punisce la sicurezza sbagliata, molto più di quanto premi quella giusta.
:::

```python Newton in poche righe
from math import exp, log

x = [1.0, 1.2, 1.3, 1.4, 1.5, 1.5, 1.6, 1.8, 1.8, 1.9, 2.0, 2.1, 2.3, 2.5]
y = [0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 1, 1, 1, 1]
a = b = 0.0
for giro in range(1, 9):
    p = [1 / (1 + exp(-a - b * v)) for v in x]
    w = [q * (1 - q) for q in p]
    ga, gb = sum(q - t for q, t in zip(p, y)), sum((q - t) * v for q, t, v in zip(p, y, x))
    h0, h1, h2 = sum(w), sum(u * v for u, v in zip(w, x)), sum(u * v * v for u, v in zip(w, x))
    d = h0 * h2 - h1 * h1
    a, b = a - (h2 * ga - h1 * gb) / d, b - (h0 * gb - h1 * ga) / d
    p = [1 / (1 + exp(-a - b * v)) for v in x]
    s = -sum(log(q if t else 1 - q) for q, t in zip(p, y)) / len(x)
    if giro in (1, 2, 4, 8):
        print(giro, f"{a:8.3f} {b:7.3f} {s:.5f}")
print("confine", f"{-a / b:.3f}")
>>> uscita
1   -6.145   3.599 0.37596
2   -9.893   5.838 0.32177
4  -13.289   7.873 0.31026
8  -13.355   7.913 0.31026
confine 1.688
```

Dopo otto passi i coefficienti sono fermi. Ogni passo risolve un problema di minimi quadrati pesati, con pesi $p(1-p)$: contano di più i casi incerti.

La probabilità passa da $0{,}1$ a $0{,}9$ quando il punteggio va da $-2{,}2$ a $2{,}2$: con una pendenza di $7{,}9$ per centimetro bastano sei millimetri di petalo. Fuori da quella fascia la risposta è quasi una certezza, dentro conviene guardare un secondo indizio.

## Gli errori tipici {#errori}

::: errore Coefficiente letto come variazione di probabilità
$b_j=0{,}7$ non vuol dire «settanta per cento in più». Le quote si moltiplicano per $e^{0{,}7}\approx 2$, e la probabilità cambia di una quantità che dipende dal punto di partenza.
:::

::: errore Coefficienti divergenti per classi separabili
Se il programma restituisce coefficienti di qualche migliaio, o avverte che non si è fermato, le classi sono separate da una retta. La regola divide bene, e le probabilità che dichiara sono quasi tutte $0$ o $1$, senza giustificazione.
:::

::: errore Forma della frontiera di decisione
La curva a esse è quella della probabilità. Il confine, dove $p=\tfrac12$, è la retta $z=0$. Per un confine curvo servono colonne curve, come $x^2$.
:::

## Esercizi {#esercizi}

::: esercizio Conversione fra probabilità, quote e punteggio [base]
Trova quote e punteggio per $p=0{,}5$, $0{,}8$, $0{,}99$. Che probabilità corrisponde a $z=-2$?
>>> soluzione
**Quote.** $1$, $4$, $99$. **Punteggi.** $0$, $\ln4\approx 1{,}39$, $\ln99\approx 4{,}60$.
---
**Il contrario.** $\sigma(-2)=\tfrac1{1+e^2}\approx 0{,}12$.
:::

::: esercizio Frontiera e probabilità in una variabile [base]
Un modello dà $z=-6+2x$. Trova il confine, la probabilità per $x=4$ e l'effetto di un'unità in più.
>>> soluzione
**Il confine.** $x=3$.
---
**In quattro.** $z=2$, $p\approx 0{,}88$. **Un'unità in più** moltiplica le quote per $e^2\approx 7{,}4$.
:::

::: esercizio Modello con la sola costante [medio]
Con la sola costante $b_0$, mostra che il minimo della sorpresa si ha quando $\sigma(b_0)$ è la quota di uno fra i dati. Con $30$ uno su $100$, quanto valgono $b_0$ e la sorpresa media?
>>> soluzione
**Il gradiente.** $\tfrac1n\sum(p-y_i)=p-\bar y=0$, quindi $p=\bar y$.
---
**I numeri.** $b_0=\ln\tfrac{0{,}3}{0{,}7}\approx -0{,}85$ e sorpresa $-0{,}3\ln0{,}3-0{,}7\ln0{,}7\approx 0{,}61$. È l'entropia di una moneta truccata, e il punteggio da battere.
:::

::: esercizio Passo di discesa del gradiente [medio]
Due casi: $x=1$ con $y=1$ e $x=-1$ con $y=0$, senza costante. Da $b=0$ fai un passo di discesa con lunghezza $1$ sulla sorpresa media. Quanto vale $b$, e quanto è calata la sorpresa?
>>> soluzione
**Il gradiente.** Con $p=\tfrac12$ per entrambi, $\tfrac12\big[(\tfrac12-1)\cdot1+(\tfrac12-0)\cdot(-1)\big]=-\tfrac12$.
---
**Il passo.** $b=0+\tfrac12=0{,}5$. La sorpresa passa da $\ln2\approx 0{,}693$ a $\ln(1+e^{-0{,}5})\approx 0{,}474$.
---
**Continuando.** I due casi sono separati da una retta: $b$ crescerebbe per sempre.
:::

::: esercizio Perdita logaritmica come regola propria [avanzato]
La vera probabilità è $q$ e si dichiara $p$. Mostra che la sorpresa media $-q\ln p-(1-q)\ln(1-p)$ è minima per $p=q$. Vale lo stesso per $q(1-p)^2+(1-q)p^2$? E per la perdita $|y-p|$?
>>> soluzione
**La sorpresa.** La derivata $-\tfrac qp+\tfrac{1-q}{1-p}$ si annulla per $p=q$, ed è crescente.
---
**Il quadrato.** La derivata $-2q(1-p)+2(1-q)p=2(p-q)$: ancora $p=q$.
---
**Il valore assoluto.** $q(1-p)+(1-q)p=q+p(1-2q)$ è una retta in $p$: conviene dichiarare $1$ se $q>\tfrac12$. Una perdita così insegna a mentire.
:::

## Hai capito? {#domande}

::: domanda Interpretazione di un coefficiente negativo
In un modello sul rischio di guasto il coefficiente delle ore di manutenzione è $-0{,}5$. Che cosa dice?
(x) Ogni ora moltiplica le quote di guasto per circa $0{,}61$. | $e^{-0{,}5}\approx 0{,}607$.
( ) Metà dei guasti dipende dalla manutenzione. | Il coefficiente riguarda le quote, e da solo tace sulle cause.
( ) Ogni ora toglie il $50\%$ alla probabilità di guasto. | La probabilità cambia in modo diverso secondo il punto di partenza.
:::

::: domanda Costo di una certezza sbagliata
Un modello dichiara $p=0$ per qualcosa che poi accade. Quanto vale la sua sorpresa media sui mille casi della prova?
(x) Infinita. | $-\ln0$ è infinito, e una media con un termine infinito è infinita.
( ) Dipende dagli altri casi. | Gli altri possono essere perfetti: il conto resta infinito.
( ) Cresce di un millesimo. | Accadrebbe contando gli errori, che pesano tutti uguale.
:::

::: domanda Frontiera circolare con variabili derivate
Una classe sta dentro un cerchio, l'altra fuori. Una regressione logistica su $x_1$ e $x_2$ sbaglia metà dei casi. Che cosa fai?
(x) Aggiungi la colonna $x_1^2+x_2^2$. | Il punteggio diventa una funzione della distanza dal centro, e il confine un cerchio.
( ) Rinunci alla logistica. | Basta darle le colonne giuste.
( ) Aumenti i passi di Newton. | Il minimo è già raggiunto: il migliore confine rettilineo è quello.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un punteggio lineare, passato per la logistica, diventa una probabilità; il confine resta una retta.
- $e^{b_j}$ dice per quanto si moltiplicano le quote a ogni unità in più.
- La sorpresa $-\ln p$ premia chi dichiara le probabilità vere e punisce la sicurezza sbagliata.
- Il minimo è uno solo e si raggiunge per passi, salvo classi del tutto separate.
:::

**Prima di questa lezione**: [Regola di Bayes e vicini più prossimi](unit:classificazione-1); [Stima di massima verosimiglianza](unit:stima-3).

**Dopo questa lezione**: [Scelta della soglia e curva ROC](unit:classificazione-3).

**Per approfondire**: G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, capitolo 4; J. S. Cramer, *The Origins of Logistic Regression*, Tinbergen Institute, 2002.
