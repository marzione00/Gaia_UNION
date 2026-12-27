---
unit: analisi-delle-componenti-principali-1
titolo: L'ombra più lunga
sottotitolo: Ridurre due numeri a uno perdendo il meno possibile
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Un numero al posto di due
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

::: previsione Sparse o vicine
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

::: definizione Prima componente principale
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

::: approfondimento Carte geografiche dei geni
Karl Pearson descrisse la retta più vicina a una nuvola nel $1901$; Harold Hotelling, nel $1933$, le diede il nome che usiamo, studiando prove scolastiche. Nel $1978$ Paolo Menozzi, Alberto Piazza e Luca Cavalli-Sforza riassunsero le frequenze di decine di geni in Europa con poche componenti, e le disegnarono su una carta. La prima sfumava dal Medio Oriente verso nord-ovest, come l'arrivo dell'agricoltura. Trent'anni dopo si mostrò che onde simili compaiono anche in dati simulati senza alcuna migrazione: basta che popoli vicini si somiglino. La componente era vera. La storia che raccontava andava dimostrata con altre prove, e in parte lo è stata con il DNA antico.
:::

## Le dimostrazioni {#dimostrazione}

**Sparse o vicine.** Per un punto centrato $x$ e un versore $u$, Pitagora dà $\lVert x\rVert^2=(x\cdot u)^2+\lVert x-(x\cdot u)u\rVert^2$. Sommando sui dati il lato sinistro non dipende da $u$. Quindi rendere massima la prima somma equivale a rendere minima la seconda. $\square$

**Perché gli autovettori.** $S$ è simmetrica: $S=\sum_k\lambda_ku_ku_k^{\mathsf T}$, con $u_k$ perpendicolari di lunghezza uno e $\lambda_1\ge\lambda_2\ge\dots\ge0$. Per un versore $u$ siano $c_k=u\cdot u_k$, con $\sum c_k^2=1$. Allora

$$u^{\mathsf T}Su=\sum_k\lambda_kc_k^2\ \le\ \lambda_1,$$

con uguaglianza per $u=u_1$. Chiedendo $u$ perpendicolare a $u_1$ si ha $c_1=0$, e il massimo diventa $\lambda_2$. $\square$

## Esempi svolti {#esempi}

::: esempio I petali, a mano
La matrice delle covarianze è $\begin{pmatrix}0{,}6816&0{,}2887\\0{,}2887&0{,}1804\end{pmatrix}$. Trova gli autovalori, l'angolo e la quota di varianza del primo asse.

**Gli autovalori.** Somma $0{,}8620$, prodotto $0{,}1230-0{,}0833=0{,}0396$: $0{,}431\pm\sqrt{0{,}1858-0{,}0396}$, cioè $0{,}813$ e $0{,}049$.

**L'angolo.** $\tan2\theta=\tfrac{0{,}5774}{0{,}5012}\approx 1{,}152$: $\theta\approx 24{,}5°$.

**La quota.** $\tfrac{0{,}813}{0{,}862}\approx 94\%$.
:::

::: esempio Un fiore, un numero
Le medie sono $4{,}906$ e $1{,}676$, l'asse $(0{,}910;\,0{,}415)$. Quale numero descrive il petalo $4{,}7\times1{,}4$? Che petalo si ricostruisce?

**L'ombra.** $-0{,}206\cdot0{,}910-0{,}276\cdot0{,}415\approx-0{,}302$.

**Il ritorno.** $4{,}906-0{,}302\cdot0{,}910=4{,}63$ e $1{,}676-0{,}302\cdot0{,}415=1{,}55$.

**La lettura.** Un petalo un po' stretto torna con la larghezza tipica della sua taglia. Ciò che si perde è proprio la sua particolarità.
:::

::: esempio Quando l'ombra lunga inganna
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

::: errore Dimenticare di centrare
Senza sottrarre la media, l'asse punta dall'origine verso il centro della nuvola, e descrive dove stanno i dati invece di come variano.
:::

::: errore Usarla come una regressione
Per prevedere la larghezza dalla lunghezza serve la regressione. La componente principale distribuisce l'errore su entrambe, e le sue previsioni sono peggiori.
:::

::: errore Dare un nome all'asse troppo in fretta
$0{,}91\,\ell+0{,}42\,w$ si può chiamare «taglia». Con tredici misure e segni misti il nome è un'interpretazione, e va presentato così.
:::

## Esercizi {#esercizi}

::: esercizio Ombre semplici [base]
Proietta $(3,4)$ sulle direzioni $(1,0)$, $(0{,}6;\,0{,}8)$ e $(0{,}8;\,-0{,}6)$. Trova ombra e distanza dall'asse in ogni caso, e controlla Pitagora.
>>> soluzione
**Le ombre.** $3$; $5$; $0$.
---
**Le distanze.** $4$; $0$; $5$. La somma dei quadrati è sempre $25$.
:::

::: esercizio Varianza a trenta gradi [base]
Con $S=\begin{pmatrix}4&0\\0&1\end{pmatrix}$ trova la varianza dell'ombra a $0°$, $30°$, $90°$. Qual è la prima componente?
>>> soluzione
**I valori.** $4$; $4\cdot0{,}75+0{,}25=3{,}25$; $1$.
---
**La prima componente** è l'asse orizzontale, con l'$80\%$ della varianza.
:::

::: esercizio Una matrice completa [medio]
$S=\begin{pmatrix}5&2\\2&2\end{pmatrix}$. Trova autovalori, assi, quota del primo, e la varianza dell'ombra a $45°$.
>>> soluzione
**Gli autovalori.** Somma $7$, prodotto $6$: $6$ e $1$.
---
**Gli assi.** $\tfrac{(2,1)}{\sqrt5}$ e $\tfrac{(-1,2)}{\sqrt5}$. Quota $\tfrac67\approx 86\%$.
---
**A $45°$.** $\tfrac{5+4+2}2=5{,}5$, sotto il massimo $6$.
:::

::: esercizio Tre rette [medio]
Con varianze $a=0{,}682$, $c=0{,}180$ e covarianza $b=0{,}289$ trova le pendenze delle due regressioni e della componente principale. Mostra che la terza sta sempre fra le altre due, se $b>0$.
>>> soluzione
**Le regressioni.** $\tfrac ba\approx 0{,}42$; quella di $x$ su $y$, disegnata nello stesso piano, ha pendenza $\tfrac cb\approx 0{,}62$.
---
**La componente.** $\tan24{,}5°\approx 0{,}46$.
---
**Sempre in mezzo.** Dalla prima riga di $Su=\lambda u$: $a+bm=\lambda$ con $m$ la pendenza, dalla seconda $b+cm=\lambda m$. Quindi $m=\tfrac{b+cm}{a+bm}$, che è una media pesata di $\tfrac ba$ e $\tfrac cb$ con pesi $a$ e $bm$.
:::

::: esercizio Il piano migliore [avanzato]
Mostra che fra tutte le coppie di direzioni perpendicolari $u,v$ quella con la somma di varianze più grande è data dai primi due autovettori, e che la somma vale $\lambda_1+\lambda_2$.
>>> soluzione
**I pesi.** Con $w_k=(u\cdot u_k)^2+(v\cdot u_k)^2$ la somma delle varianze è $\sum_k\lambda_kw_k$.
---
**I vincoli.** $w_k$ è il quadrato della lunghezza dell'ombra di $u_k$ sul piano, quindi $0\le w_k\le1$; e $\sum_kw_k=\lVert u\rVert^2+\lVert v\rVert^2=2$.
---
**Il massimo.** Conviene dare peso uno ai due autovalori più grandi. Lo realizza il piano dei primi due autovettori, comunque lo si giri dentro di sé.
:::

## Hai capito? {#domande}

::: domanda Una nuvola rotonda
La nuvola è perfettamente rotonda: gli autovalori sono uguali. Qual è la prima componente?
(x) Qualunque direzione: le ombre sono tutte ugualmente sparse. | Quando due autovalori sono quasi uguali, gli assi sono incerti.
( ) L'asse orizzontale, per convenzione. | Un programma ne restituisce uno, e un altro ne darebbe uno diverso.
( ) Nessuna direzione ha varianza. | Tutte ne hanno, e la stessa.
:::

::: domanda Millimetri per una sola misura
Scrivi la larghezza dei petali in millimetri e lasci la lunghezza in centimetri. Che cosa succede all'asse?
( ) Si allunga e resta nella stessa direzione. | Si allunga in una direzione sola, quindi gira.
( ) Resta uguale: i fiori sono gli stessi. | Sono cambiati i numeri, e il metodo vede quelli.
(x) Gira quasi del tutto verso la larghezza. | La sua varianza è diventata cento volte più grande.
:::

::: domanda Il segno dell'asse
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

**Prima di questa lezione**: [Vibrazioni, inerzia, nuvole di dati](unit:teorema-spettrale-e-forme-quadratiche-4); [Covarianza e indipendenza](unit:variabili-congiunte-2).

**Dopo questa lezione**: [Gli assi di una nuvola](unit:analisi-delle-componenti-principali-2).

**Per approfondire**: I. T. Jolliffe, *Principal Component Analysis*, 2002; J. Novembre, M. Stephens, «Interpreting Principal Component Analyses of Spatial Population Genetic Variation», *Nature Genetics*, 2008.
