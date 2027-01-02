---
unit: analisi-delle-componenti-principali-1
titolo: Direzione di massima varianza
sottotitolo: Ridurre due numeri a uno perdendo il meno possibile
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Riduzione di due misure a una
Di cento petali hai lunghezza e larghezza. I due numeri vanno quasi sempre insieme: chi è lungo è anche largo. Puoi tenerne uno solo per fiore. Quale? La lunghezza butta via qualcosa, la larghezza pure. Forse conviene un numero **nuovo**, una mescolanza dei due.
:::

Con tredici misure, o sessantaquattro, la domanda diventa pratica: non si può guardare una nuvola in sessantaquattro dimensioni. Trovare le due direzioni che ne mostrano di più è l'unico modo di farne un disegno.

## L'idea in parole {#idea}

::: idea L'ombra di una matita
Tieni una matita vicino a una lampada. Girandola, la sua ombra sul muro è lunga oppure un puntino. L'ombra lunga ti fa capire che oggetto è. Il puntino quasi nulla. Una nuvola di dati allungata è come la matita: la direzione da cui guardarla è quella in cui la sua ombra è **più sparsa**.
:::

L'analogia ha due limiti.

- L'ombra più lunga mostra dove i dati variano di più. Può darsi che ciò che cerchi stia nella direzione corta.
- Se allunghi una misura cambiando unità, l'ombra gira con lei.

## L'esperimento guidato {#esperimento}

::: previsione Varianza ed errore di proiezione
Giri un asse intorno al centro della nuvola. A ogni angolo misuri due cose: quanto sono sparse le ombre dei punti sull'asse, e quanto i punti distano dall'asse. Quando le ombre sono più sparse, le distanze come sono?
( ) Anche loro massime.
(x) Minime.
( ) Sono indipendenti.
( ) Dipende dalla nuvola.
>>> esito
La varianza delle ombre e la distanza media al quadrato sommano sempre allo stesso numero, $0{,}862$ per i petali. Cercare l'ombra più lunga o la retta più vicina è lo stesso problema.
:::

::: laboratorio componenti
{"vista":"ombra"}
---
Gira l'asse e cerca l'angolo con la varianza più alta. Poi confrontalo con quello trovato dal calcolo.
:::

Per i petali l'ombra più lunga è a $24{,}5°$: il numero nuovo è $0{,}91\,\ell+0{,}42\,w$, con lunghezza e larghezza misurate dalla media. Tiene il $94\%$ della varianza totale. La lunghezza da sola ne terrebbe il $79\%$.

## Il formalismo {#formalismo}

Si centrano i dati, sottraendo a ogni misura la sua media. Una direzione è un vettore $u$ di lunghezza uno. L'ombra del punto $x_i$ è il numero $x_i\cdot u$.

::: lettura Prima componente principale
{"w":418,"h":204,"items":[{"t":"poly","pts":[[352.5,32.7],[350.6,30.1],[347.5,28.1],[343.3,26.6],[338.0,25.8],[331.5,25.5],[324.1,25.8],[315.6,26.8],[306.3,28.3],[296.1,30.4],[285.2,33.1],[273.5,36.3],[261.3,40.0],[248.6,44.2],[235.5,48.8],[222.1,53.9],[208.5,59.4],[194.8,65.1],[181.1,71.2],[167.5,77.6],[154.1,84.1],[141.1,90.8],[128.4,97.6],[116.3,104.5],[104.8,111.3],[94.0,118.1],[84.0,124.8],[74.8,131.3],[66.5,137.6],[59.2,143.6],[53.0,149.4],[47.8,154.8],[43.8,159.8],[41.0,164.4],[39.3,168.6],[38.8,172.2],[39.5,175.3],[41.4,177.9],[44.5,179.9],[48.7,181.4],[54.0,182.2],[60.5,182.5],[67.9,182.2],[76.4,181.2],[85.7,179.7],[95.9,177.6],[106.8,174.9],[118.5,171.7],[130.7,168.0],[143.4,163.8],[156.5,159.2],[169.9,154.1],[183.5,148.6],[197.2,142.9],[210.9,136.8],[224.5,130.4],[237.9,123.9],[250.9,117.2],[263.6,110.4],[275.7,103.5],[287.2,96.7],[298.0,89.9],[308.0,83.2],[317.2,76.7],[325.5,70.4],[332.8,64.4],[339.0,58.6],[344.2,53.2],[348.2,48.2],[351.0,43.6],[352.7,39.4],[353.2,35.8],[352.5,32.7]],"w":2.6,"c":"force3","parte":"s"},{"t":"arrow","p":[23.1,182.8,378.0,21.1],"c":"accent","w":2.8,"parte":"u"},{"t":"line","p":[53.7,153.5,59.5,166.2],"c":"muted","w":1.4},{"t":"circle","p":[53.7,153.5,5],"c":"force"},{"t":"circle","p":[59.5,166.2,4],"c":"force2","parte":"v"},{"t":"line","p":[92.4,171.0,85.0,154.6],"c":"muted","w":1.4},{"t":"circle","p":[92.4,171.0,5],"c":"force"},{"t":"circle","p":[85.0,154.6,4],"c":"force2","parte":"v"},{"t":"line","p":[100.3,125.6,108.6,143.8],"c":"muted","w":1.4},{"t":"circle","p":[100.3,125.6,5],"c":"force"},{"t":"circle","p":[108.6,143.8,4],"c":"force2","parte":"v"},{"t":"line","p":[132.0,142.0,128.7,134.7],"c":"muted","w":1.4},{"t":"circle","p":[132.0,142.0,5],"c":"force"},{"t":"circle","p":[128.7,134.7,4],"c":"force2","parte":"v"},{"t":"line","p":[138.7,103.7,148.7,125.6],"c":"muted","w":1.4},{"t":"circle","p":[138.7,103.7,5],"c":"force"},{"t":"circle","p":[148.7,125.6,4],"c":"force2","parte":"v"},{"t":"line","p":[173.4,136.3,165.1,118.1],"c":"muted","w":1.4},{"t":"circle","p":[173.4,136.3,5],"c":"force"},{"t":"circle","p":[165.1,118.1,4],"c":"force2","parte":"v"},{"t":"line","p":[182.8,99.0,186.9,108.1],"c":"muted","w":1.4},{"t":"circle","p":[182.8,99.0,5],"c":"force"},{"t":"circle","p":[186.9,108.1,4],"c":"force2","parte":"v"},{"t":"line","p":[218.7,120.0,208.7,98.2],"c":"muted","w":1.4},{"t":"circle","p":[218.7,120.0,5],"c":"force"},{"t":"circle","p":[208.7,98.2,4],"c":"force2","parte":"v"},{"t":"line","p":[218.5,76.2,225.1,90.7],"c":"muted","w":1.4},{"t":"circle","p":[218.5,76.2,5],"c":"force"},{"t":"circle","p":[225.1,90.7,4],"c":"force2","parte":"v"},{"t":"line","p":[249.3,90.7,245.1,81.6],"c":"muted","w":1.4},{"t":"circle","p":[249.3,90.7,5],"c":"force"},{"t":"circle","p":[245.1,81.6,4],"c":"force2","parte":"v"},{"t":"line","p":[257.9,51.6,267.0,71.7],"c":"muted","w":1.4},{"t":"circle","p":[257.9,51.6,5],"c":"force"},{"t":"circle","p":[267.0,71.7,4],"c":"force2","parte":"v"},{"t":"line","p":[292.6,79.7,285.2,63.4],"c":"muted","w":1.4},{"t":"circle","p":[292.6,79.7,5],"c":"force"},{"t":"circle","p":[285.2,63.4,4],"c":"force2","parte":"v"},{"t":"line","p":[304.7,43.5,308.8,52.6],"c":"muted","w":1.4},{"t":"circle","p":[304.7,43.5,5],"c":"force"},{"t":"circle","p":[308.8,52.6,4],"c":"force2","parte":"v"},{"t":"line","p":[339.3,51.9,334.3,41.0],"c":"muted","w":1.4},{"t":"circle","p":[339.3,51.9,5],"c":"force"},{"t":"circle","p":[334.3,41.0,4],"c":"force2","parte":"v"},{"t":"text","p":[392.0,23.1],"s":"u","sub":"1","size":19,"c":"accent","i":true,"parte":"u"},{"t":"text","p":[300,150],"s":"sull’asse: le ombre","size":15.5,"c":"force2","parte":"v"},{"t":"text","p":[96,60],"s":"l’ellisse di S","size":15.5,"c":"force3","parte":"s"}]}
---
Ogni punto getta la sua ombra sull'asse. L'ellisse disegna la matrice $S$, e il suo diametro più lungo è l'asse cercato.

$$\parte{u}{u_1}=\arg\max_{\lVert u\rVert=1}\ \parte{v}{\frac1{n-1}\sum_i(x_i\cdot u)^2}=\arg\max_{\lVert u\rVert=1}\ u^{\mathsf T}\parte{s}{S}\,u$$

[u] asse : la direzione dell'ombra più sparsa; i suoi numeri dicono quanto conta ogni misura
[v] varianza dell'ombra : quanto sono sparsi i valori lungo la direzione
[s] matrice delle covarianze : le varianze sulla diagonale, le covarianze fuori
:::

::: legge Autovettori e varianze
L'asse cercato è l'autovettore di $S$ con l'autovalore più grande, e quell'autovalore è la varianza dell'ombra. Il secondo asse è l'autovettore seguente, perpendicolare al primo, e così via. La somma degli autovalori è la varianza totale.
:::

Con due misure si fa a mano. Se $S=\begin{pmatrix}a&b\\b&c\end{pmatrix}$, l'ombra a un angolo $\theta$ ha varianza $a\cos^2\theta+2b\sin\theta\cos\theta+c\sin^2\theta$, massima per $\tan2\theta=\tfrac{2b}{a-c}$.

**Tornare indietro.** Dall'ombra $t_i=x_i\cdot u$ si ricostruisce il punto $\bar x+t_iu$: il punto dell'asse più vicino a quello vero. L'errore medio al quadrato è la varianza lasciata fuori.

**Tre rette diverse.** La regressione di $y$ su $x$ rende minime le distanze **verticali**: tratta $x$ come nota e $y$ come da prevedere. Quella di $x$ su $y$ usa le orizzontali. La componente principale usa le distanze **perpendicolari**, e tratta le due misure alla pari. Per i petali le pendenze sono $0{,}42$, $0{,}62$ e $0{,}46$.

**Quanto è incerto l'asse.** Cento fiori sono un campione, e con altri cento l'angolo sarebbe un po' diverso. Per dati quasi normali il suo errore standard è circa $\sqrt{\tfrac{\lambda_1\lambda_2}{n(\lambda_1-\lambda_2)^2}}$ radianti: per i petali $0{,}026$, cioè un grado e mezzo. La formula dice anche quando preoccuparsi. Se i due autovalori sono vicini il denominatore crolla, e l'asse può puntare quasi ovunque.

**A che cosa serve il numero nuovo.** A ordinare i fiori per taglia, a disegnarli su una riga, a darli in pasto a un altro metodo con una colonna in meno. Serve anche a scoprire i casi strani: un fiore può avere una lunghezza normale e una larghezza normale, ed essere insolito nella combinazione. Lo rivela la **seconda** componente, che per quasi tutti i fiori vale poco e per lui vale molto. Con due misure il risparmio è modesto. Il guadagno vero arriva quando le misure sono decine e raccontano, in fondo, due o tre cose soltanto: è la situazione della prossima lezione, dove sessantaquattro quadretti si riducono a venti numeri.

::: approfondimento Mappe genetiche di Cavalli-Sforza
Karl Pearson descrisse la retta più vicina a una nuvola nel $1901$; Harold Hotelling, nel $1933$, le diede il nome che usiamo, studiando prove scolastiche. Nel $1978$ Paolo Menozzi, Alberto Piazza e Luca Cavalli-Sforza riassunsero le frequenze di decine di geni in Europa con poche componenti, e le disegnarono su una carta. La prima sfumava dal Medio Oriente verso nord-ovest, come l'arrivo dell'agricoltura. Trent'anni dopo si mostrò che onde simili compaiono anche in dati simulati senza alcuna migrazione: basta che popoli vicini si somiglino. La componente era vera. La storia che raccontava andava dimostrata con altre prove, e in parte lo è stata con il DNA antico.
:::

## Le dimostrazioni {#dimostrazione}

**Sparse o vicine.** Per un punto centrato $x$ e un versore $u$, Pitagora dà $\lVert x\rVert^2=(x\cdot u)^2+\lVert x-(x\cdot u)u\rVert^2$. Sommando sui dati il lato sinistro non dipende da $u$. Quindi rendere massima la prima somma equivale a rendere minima la seconda. $\square$

**Perché gli autovettori.** $S$ è simmetrica: $S=\sum_k\lambda_ku_ku_k^{\mathsf T}$, con $u_k$ perpendicolari di lunghezza uno e $\lambda_1\ge\lambda_2\ge\dots\ge0$. Per un versore $u$ siano $c_k=u\cdot u_k$, con $\sum c_k^2=1$. Allora

$$u^{\mathsf T}Su=\sum_k\lambda_kc_k^2\ \le\ \lambda_1,$$

con uguaglianza per $u=u_1$. Chiedendo $u$ perpendicolare a $u_1$ si ha $c_1=0$, e il massimo diventa $\lambda_2$. $\square$

## Esempi svolti {#esempi}

::: esempio Asse principale dalla matrice di covarianza
La matrice delle covarianze è $\begin{pmatrix}0{,}6816&0{,}2887\\0{,}2887&0{,}1804\end{pmatrix}$. Trova gli autovalori, l'angolo e la quota di varianza del primo asse.

**Gli autovalori.** Somma $0{,}8620$, prodotto $0{,}1230-0{,}0833\approx 0{,}0396$: $0{,}431\pm\sqrt{0{,}1858-0{,}0396}$, cioè $0{,}813$ e $0{,}049$.

**L'angolo.** $\tan2\theta=\tfrac{0{,}5774}{0{,}5012}\approx 1{,}152$: $\theta\approx 24{,}5°$.

**La quota.** $\tfrac{0{,}813}{0{,}862}\approx 94\%$.
:::

::: esempio Punteggio di un fiore
Le medie sono $4{,}906$ e $1{,}676$, l'asse $(0{,}910;\,0{,}415)$. Quale numero descrive il petalo $4{,}7\times1{,}4$? Che petalo si ricostruisce?

**L'ombra.** $-0{,}206\cdot0{,}910-0{,}276\cdot0{,}415\approx-0{,}302$.

**Il ritorno.** $4{,}906-0{,}302\cdot0{,}910=4{,}63$ e $1{,}676-0{,}302\cdot0{,}415=1{,}55$.

**La lettura.** Un petalo un po' stretto torna con la larghezza tipica della sua taglia. Ciò che si perde è proprio la sua particolarità.
:::

::: esempio Varianza massima e separazione fra classi
Due classi hanno la stessa forma allungata, $10$ di deviazione in orizzontale e $0{,}5$ in verticale, e centri separati di $4$ in verticale. Che cosa mostra la prima componente?

**Le varianze.** In orizzontale $100$. In verticale $0{,}25+2^2=4{,}25$.

**L'ombra.** L'asse è orizzontale, tiene il $96\%$ della varianza, e mescola del tutto le due classi. La direzione corta le separa a colpo d'occhio.

**La lettura.** Il metodo ignora le etichette. Varianza grande e informazione utile sono cose diverse.
:::

```python Girare l'asse
from math import atan2, cos, degrees, radians, sin

P = [(1.0, 0.8), (2.1, 1.1), (2.9, 1.9), (4.2, 2.0), (5.0, 3.1), (6.1, 2.8), (7.0, 3.9), (7.7, 4.0)]
n = len(P)
mx, my = sum(x for x, _ in P) / n, sum(y for _, y in P) / n
Q = [(x - mx, y - my) for x, y in P]

for g in range(0, 180, 30):
    u, v = cos(radians(g)), sin(radians(g))
    ombre = [x * u + y * v for x, y in Q]
    varianza = sum(t * t for t in ombre) / (n - 1)
    lontani = sum((x - t * u) ** 2 + (y - t * v) ** 2 for (x, y), t in zip(Q, ombre)) / (n - 1)
    print(f"{g:3} {varianza:6.3f} {lontani:6.3f} {varianza + lontani:6.3f}")

a = sum(x * x for x, _ in Q) / (n - 1)
b = sum(x * y for x, y in Q) / (n - 1)
c = sum(y * y for _, y in Q) / (n - 1)
t = atan2(2 * b, a - c) / 2
print("asse", f"{degrees(t):.1f}", f"{a * cos(t) ** 2 + 2 * b * sin(t) * cos(t) + c * sin(t) ** 2:.3f}")
>>> uscita
  0  5.709  1.443  7.151
 30  7.055  0.097  7.151
 60  4.922  2.230  7.151
 90  1.443  5.709  7.151
120  0.097  7.055  7.151
150  2.230  4.922  7.151
asse 26.3 7.084
```

La terza colonna è sempre uguale: ciò che un'ombra guadagna, le distanze lo perdono.

## Gli errori tipici {#errori}

::: errore Dati non centrati
Senza sottrarre la media, l'asse punta dall'origine verso il centro della nuvola, e descrive dove stanno i dati invece di come variano.
:::

::: errore Componente principale usata come regressione
Per prevedere la larghezza dalla lunghezza serve la regressione. La componente principale distribuisce l'errore su entrambe, e le sue previsioni sono peggiori.
:::

::: errore Interpretazione prematura di un asse
$0{,}91\,\ell+0{,}42\,w$ si può chiamare «taglia». Con tredici misure e segni misti il nome è un'interpretazione, e va presentato così.
:::

## Esercizi {#esercizi}

::: esercizio Proiezioni su tre direzioni [base]
Proietta $(3,4)$ sulle direzioni $(1,0)$, $(0{,}6;\,0{,}8)$ e $(0{,}8;\,-0{,}6)$. Trova ombra e distanza dall'asse in ogni caso, e controlla Pitagora.
>>> soluzione
**Le ombre.** $3$; $5$; $0$.
---
**Le distanze.** $4$; $0$; $5$. La somma dei quadrati è sempre $25$.
:::

::: esercizio Varianza in una direzione assegnata [base]
Con $S=\begin{pmatrix}4&0\\0&1\end{pmatrix}$ trova la varianza dell'ombra a $0°$, $30°$, $90°$. Qual è la prima componente?
>>> soluzione
**I valori.** $4$; $4\cdot0{,}75+0{,}25=3{,}25$; $1$.
---
**La prima componente** è l'asse orizzontale, con l'$80\%$ della varianza.
:::

::: esercizio Analisi completa di una covarianza [medio]
$S=\begin{pmatrix}5&2\\2&2\end{pmatrix}$. Trova autovalori, assi, quota del primo, e la varianza dell'ombra a $45°$.
>>> soluzione
**Gli autovalori.** Somma $7$, prodotto $6$: $6$ e $1$.
---
**Gli assi.** $\tfrac{(2,1)}{\sqrt5}$ e $\tfrac{(-1,2)}{\sqrt5}$. Quota $\tfrac67\approx 86\%$.
---
**A $45°$.** $\tfrac{5+4+2}2=5{,}5$, sotto il massimo $6$.
:::

::: esercizio Componente principale e rette di regressione [medio]
Con varianze $a=0{,}682$, $c=0{,}180$ e covarianza $b=0{,}289$ trova le pendenze delle due regressioni e della componente principale. Mostra che la terza sta sempre fra le altre due, se $b>0$.
>>> soluzione
**Le regressioni.** $\tfrac ba\approx 0{,}42$; quella di $x$ su $y$, disegnata nello stesso piano, ha pendenza $\tfrac cb\approx 0{,}62$.
---
**La componente.** $\tan24{,}5°\approx 0{,}46$.
---
**Sempre in mezzo.** Dalla prima riga di $Su=\lambda u$: $a+bm=\lambda$ con $m$ la pendenza, dalla seconda $b+cm=\lambda m$. Quindi $m=\tfrac{b+cm}{a+bm}$, che è una media pesata di $\tfrac ba$ e $\tfrac cb$ con pesi $a$ e $bm$.
:::

::: esercizio Ottimalità del sottospazio principale [avanzato]
Mostra che fra tutte le coppie di direzioni perpendicolari $u,v$ quella con la somma di varianze più grande è data dai primi due autovettori, e che la somma vale $\lambda_1+\lambda_2$.
>>> soluzione
**I pesi.** Con $w_k=(u\cdot u_k)^2+(v\cdot u_k)^2$ la somma delle varianze è $\sum_k\lambda_kw_k$.
---
**I vincoli.** $w_k$ è il quadrato della lunghezza dell'ombra di $u_k$ sul piano, quindi $0\le w_k\le1$; e $\sum_kw_k=\lVert u\rVert^2+\lVert v\rVert^2=2$.
---
**Il massimo.** Conviene dare peso uno ai due autovalori più grandi. Lo realizza il piano dei primi due autovettori, comunque lo si giri dentro di sé.
:::

## Hai capito? {#domande}

::: domanda Autovalori uguali
La nuvola è perfettamente rotonda: gli autovalori sono uguali. Qual è la prima componente?
(x) Qualunque direzione: le ombre sono tutte ugualmente sparse. | Quando due autovalori sono quasi uguali, gli assi sono incerti.
( ) L'asse orizzontale, per convenzione. | Un programma ne restituisce uno, e un altro ne darebbe uno diverso.
( ) Nessuna direzione ha varianza. | Tutte ne hanno, e la stessa.
:::

::: domanda Cambio di unità di una sola variabile
Scrivi la larghezza dei petali in millimetri e lasci la lunghezza in centimetri. Che cosa succede all'asse?
( ) Si allunga e resta nella stessa direzione. | Si allunga in una direzione sola, quindi gira.
( ) Resta uguale: i fiori sono gli stessi. | Sono cambiati i numeri, e il metodo vede quelli.
(x) Gira quasi del tutto verso la larghezza. | La sua varianza è diventata cento volte più grande.
:::

::: domanda Ambiguità di segno di un asse
Il tuo programma dà l'asse $(0{,}91;\,0{,}42)$, quello di un collega $(-0{,}91;\,-0{,}42)$. Chi ha ragione?
(x) Entrambi: è la stessa retta, percorsa nei due versi. | I punteggi cambiano segno tutti insieme.
( ) Nessuno: serve un terzo programma. | Il verso è una convenzione.
( ) Tu: le varianze sono positive. | La varianza dell'ombra è la stessa per i due versi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La prima componente è la direzione in cui l'ombra dei dati è più sparsa.
- È anche la retta più vicina ai punti, misurando in perpendicolare.
- È il primo autovettore della matrice delle covarianze, e l'autovalore è la varianza che mostra.
- Dipende dalle unità di misura e ignora le etichette.
:::

**Prima di questa lezione**: [Modi normali, inerzia, covarianza](unit:teorema-spettrale-e-forme-quadratiche-4); [Covarianza e indipendenza](unit:variabili-congiunte-2).

**Dopo questa lezione**: [Componenti principali e autovettori](unit:analisi-delle-componenti-principali-2).

**Per approfondire**: I. T. Jolliffe, *Principal Component Analysis*, 2002; J. Novembre, M. Stephens, «Interpreting Principal Component Analyses of Spatial Population Genetic Variation», *Nature Genetics*, 2008.
