---
unit: regressione-2
titolo: Il modello lineare
sottotitolo: Curve, potenze e stagioni con lo stesso calcolo della retta
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Terza legge di Keplero
Di otto pianeti conosci la distanza dal Sole e la durata dell'anno. Il grafico è una curva che sale sempre più in fretta. I minimi quadrati, fin qui, hanno adattato rette. Serve un metodo nuovo per ogni curva?
:::

Basta quasi sempre cambiare le colonne. Se al posto di distanza e durata si scrivono i loro logaritmi, gli otto pianeti si mettono in fila su una retta quasi perfetta. Un solo calcolo serve per rette, parabole, potenze, onde e differenze fra gruppi, e porta con sé gli errori standard di ogni coefficiente.

## L'idea in parole {#idea}

::: idea Un miscuglio di colonne
Un modello lineare è una tavolozza. Ogni colonna di numeri è un colore di base: tutti uno, le $x$, le $x^2$, un'onda. I coefficienti dicono quanto metterne di ognuno. I minimi quadrati cercano il miscuglio che si avvicina di più alla colonna dei dati.
:::

«Lineare» riguarda i coefficienti: si moltiplica e si somma. Le colonne possono essere curve quanto si vuole.

L'analogia ha due limiti.

- Un pittore toglie un colore soltanto coprendolo. Qui un coefficiente può essere negativo.
- Aggiungere colori avvicina sempre di più alla tinta voluta. Aggiungere colonne avvicina sempre di più ai dati visti, caso compreso, e può allontanare da quelli futuri.

## L'esperimento guidato {#esperimento}

::: previsione Precisione della pendenza e ampiezza di $x$
Si misurano dieci valori di $y$ con $x$ fra $0$ e $10$, poi altri dieci con $x$ fra $2{,}5$ e $7{,}5$. Il rumore è uguale. Che cosa succede all'errore standard della pendenza?
( ) Resta uguale, perché $n$ è lo stesso.
( ) Si dimezza, perché i punti sono più ravvicinati.
(x) Raddoppia.
( ) Quadruplica.
>>> esito
L'errore è $\tfrac\sigma{\sqrt{S_{xx}}}$ e $S_{xx}$ si divide per quattro: raddoppia. Per rimediare con il numero servirebbero quaranta misure al posto di dieci. Scegliere bene dove misurare è gratuito, misurare di più costa.
:::

::: laboratorio regressione
{"vista":"ventaglio","intercetta":2,"pendenza":0.8,"rumore":1.5,"n":10,"ampiezza":1}
---
Il disegno mostra quaranta rette calcolate su quaranta campioni diversi. Stringi le $x$ e guarda il ventaglio aprirsi. Poi trova tre modi diversi di dimezzare la sua apertura.
:::

Le tre strade sono scritte nella formula: dimezzare $\sigma$ con uno strumento migliore, quadruplicare i dati, raddoppiare l'intervallo delle $x$. Hanno costi molto diversi, e la terza si decide prima di cominciare. Con più colonne vale lo stesso principio: ciò che conta è quanto le colonne sono lunghe e quanto si distinguono l'una dall'altra.

## Il formalismo {#formalismo}

Con $n$ osservazioni e $p$ colonne, uno compreso, si scrive $y=X\beta+\varepsilon$: $X$ ha una riga per osservazione e una colonna per ogni spiegazione.

::: legge Stima e incertezza
Se le colonne di $X$ sono indipendenti, $b=(X^{\mathsf T}X)^{-1}X^{\mathsf T}y$. Se gli scarti hanno media zero, uguale varianza $\sigma^2$ e sono incorrelati, allora $E(b)=\beta$ e $\operatorname{Var}(b)=\sigma^2(X^{\mathsf T}X)^{-1}$. L'errore standard di $b_j$ è $s\sqrt{c_{jj}}$, con $c_{jj}$ il posto $j$ sulla diagonale di $(X^{\mathsf T}X)^{-1}$ e $s^2=\tfrac{\sum e_i^2}{n-p}$.
:::

| Modello | Colonne | Il coefficiente dice |
|---|---|---|
| retta | $1,\ x$ | quanto cresce $y$ per unità di $x$ |
| parabola | $1,\ x,\ x^2$ | quanto curva |
| potenza $y=ax^k$ | $1,\ \ln x$, con $\ln y$ | l'esponente $k$ |
| crescita $y=ae^{kx}$ | $1,\ x$, con $\ln y$ | il tasso $k$ |
| onda di periodo $T$ | $1,\ \sin\tfrac{2\pi t}T,\ \cos\tfrac{2\pi t}T$ | ampiezza e fase |

::: lettura Un triangolo rettangolo fra i dati
{"w":430,"h":212,"items":[{"t":"poly","pts":[[60,210],[22,146],[366,146],[410,210]],"close":true,"fill":true,"c":"muted"},{"t":"line","p":[330,178,330,48],"c":"force2","w":4,"parte":"e"},{"t":"line","p":[44,178,330,178],"c":"force3","w":4,"parte":"m"},{"t":"line","p":[44,178,330,48],"c":"force","w":4,"parte":"t"},{"t":"poly","pts":[[316,178],[316,164],[330,164]],"c":"text","w":1.8},{"t":"text","p":[40,72],"s":"scarti dalla media","size":15,"c":"force","a":"start","parte":"t"},{"t":"text","p":[186,199],"s":"parte spiegata","size":15,"c":"force3","parte":"m"},{"t":"text","p":[342,118],"s":"residui","size":15,"c":"force2","a":"start","parte":"e"}]}
---
$$\parte{t}{\sum(y_i-\bar y)^2}=\parte{m}{\sum(\hat y_i-\bar y)^2}+\parte{e}{\sum e_i^2}\qquad R^2=\frac{\parte{m}{\text{spiegata}}}{\parte{t}{\text{totale}}}$$

[t] $y-\bar y$ : quanto i dati si allontanano dalla loro media
[m] $\hat y-\bar y$ : l'ombra sul piano delle colonne, la parte che il modello riproduce
[e] $e=y-\hat y$ : ciò che resta, perpendicolare a tutte le colonne
:::

**Servono davvero le colonne?** Se fossero inutili, la parte spiegata sarebbe soltanto rumore proiettato su $p-1$ direzioni. Il rapporto fra i due pezzi, ognuno diviso per il numero delle proprie direzioni,

$$F=\frac{\sum(\hat y_i-\bar y)^2/(p-1)}{\sum e_i^2/(n-p)},$$

sarebbe vicino a $1$, con una legge nota che porta il nome di Fisher. Con una colonna sola $F=t^2$.

**Il prezzo di una colonna.** $R^2$ sale sempre, anche con una colonna di numeri a caso. L'$R^2$ corretto, $1-(1-R^2)\tfrac{n-1}{n-p}$, fa pagare ogni colonna e scende quando il guadagno è inferiore al caso.

::: approfondimento Elefante di von Neumann
Nel $1953$ il giovane Freeman Dyson andò a Chicago a mostrare a Enrico Fermi dei calcoli che riproducevano bene i suoi esperimenti. Fermi chiese quanti parametri liberi avesse usato. Quattro, rispose Dyson. Fermi ricordò una battuta dell'amico John von Neumann: con quattro parametri era capace di disegnare un elefante, e con cinque gli faceva muovere la proboscide. Il colloquio finì lì, e Dyson raccontò di essergli stato grato per tutta la vita, perché quella teoria era davvero sbagliata. Un accordo vale poco se il modello era libero di piegarsi in ogni direzione.
:::

## Le dimostrazioni {#dimostrazione}

**Media e varianza di b.** Con $A=(X^{\mathsf T}X)^{-1}X^{\mathsf T}$ si ha $b=Ay=\beta+A\varepsilon$, perché $AX=I$. Quindi $E(b)=\beta$ e $\operatorname{Var}(b)=\sigma^2AA^{\mathsf T}=\sigma^2(X^{\mathsf T}X)^{-1}$. $\square$

**Gauss e Markov: fra i centrati lineari nessuno fa meglio.** Sia $\tilde b=(A+D)y$ un altro stimatore lineare e centrato per ogni $\beta$. Da $(A+D)X=I$ segue $DX=0$, quindi $DA^{\mathsf T}=DX(X^{\mathsf T}X)^{-1}=0$ e

$$\operatorname{Var}(\tilde b)=\sigma^2(A+D)(A+D)^{\mathsf T}=\sigma^2AA^{\mathsf T}+\sigma^2DD^{\mathsf T}.$$

Sulla diagonale $DD^{\mathsf T}$ ha somme di quadrati: ogni varianza cresce o resta uguale. Le campane non sono mai servite. $\square$

**Il triangolo.** I residui sono perpendicolari a tutte le colonne, quindi a $\hat y$ e alla colonna di uno. Perciò $\hat y-\bar y$ ed $e$ sono perpendicolari, e vale il teorema di Pitagora. $\square$

## Esempi svolti {#esempi}

::: esempio Regressione in scala logaritmica
Per gli otto pianeti si adatta $\ln T=b_0+b_1\ln d$, con la distanza in unità astronomiche e il periodo in anni. Il programma qui sotto dà $b_1=1{,}4998$ con errore $0{,}0001$. Che legge è?

**L'esponente.** $T\propto d^{1{,}5}$, cioè $T^2\propto d^3$: la terza legge di Keplero.

**L'altezza.** $b_0\approx 0$, perché nelle unità scelte la Terra ha $d=1$ e $T=1$.

**La lettura.** Il modello lineare trova l'esponente senza che nessuno glielo suggerisca. Il motivo di quell'esponente è un altro discorso, e lo diede Newton.
:::

::: esempio Regressione armonica
Dodici temperature medie mensili seguono un'onda con periodo di dodici mesi. Con le colonne $1$, $\sin\tfrac{2\pi t}{12}$, $\cos\tfrac{2\pi t}{12}$ i minimi quadrati danno i coefficienti $13$, $-5$, $-8$. Quanto vale l'escursione, e in quale mese cade il minimo?

**L'ampiezza.** $\sqrt{5^2+8^2}\approx 9{,}4$ gradi: la temperatura va da circa $3{,}6$ a $22{,}4$.

**Il minimo.** L'onda si scrive $13-9{,}4\cos\tfrac{2\pi(t-t_0)}{12}$ con $\tan\tfrac{2\pi t_0}{12}=\tfrac58$, quindi $t_0\approx 1{,}07$: a gennaio, se $t=1$ indica quel mese.

**La lettura.** Ampiezza e ritardo sono incogniti e compaiono dentro il coseno, un problema curvo. Scritti come somma di seno e coseno diventano due coefficienti lineari.
:::

::: esempio Aggiunta di una variabile e $R^2$ corretto
Con venti osservazioni e due spiegazioni $R^2=0{,}50$. Aggiungendo una terza colonna $R^2=0{,}505$. Conviene?

**Prima.** $1-0{,}5\cdot\tfrac{19}{17}\approx 0{,}44$.

**Dopo.** $1-0{,}495\cdot\tfrac{19}{16}\approx 0{,}41$: scende.

**La lettura.** Una colonna a caso farebbe salire $R^2$ in media di $\tfrac{0{,}5}{17}\approx 0{,}03$. Questa ha portato $0{,}005$: meno del rumore.
:::

```python Gli otto pianeti
from math import exp, log, sqrt

distanza = [0.387, 0.723, 1.000, 1.524, 5.203, 9.537, 19.19, 30.07]
anno = [0.2408, 0.6152, 1.0000, 1.8808, 11.862, 29.447, 84.017, 164.79]
x = [log(d) for d in distanza]
y = [log(t) for t in anno]
n = len(x)
mx, my = sum(x) / n, sum(y) / n
Sxx = sum((v - mx) ** 2 for v in x)
b1 = sum((v - mx) * (w - my) for v, w in zip(x, y)) / Sxx
b0 = my - b1 * mx
s = sqrt(sum((w - b0 - b1 * v) ** 2 for v, w in zip(x, y)) / (n - 2))
print("esponente", f"{b1:.4f}", "+/-", f"{s / sqrt(Sxx):.4f}")
print("fattore", f"{exp(b0):.4f}")
print("Cerere, a 2,77", f"{exp(b0) * 2.77 ** b1:.2f}")
>>> uscita
esponente 1.4998 +/- 0.0001
fattore 1.0001
Cerere, a 2,77 4.61
```

L'ultima riga prevede l'anno di Cerere, un corpo fuori dall'elenco: il valore osservato è $4{,}60$. Una previsione riuscita su un caso nuovo vale più di qualunque $R^2$.

## Gli errori tipici {#errori}

::: errore Linearità nei coefficienti
$y=b_0+b_1x+b_2x^2$ è lineare nei coefficienti ed è una parabola. $y=\tfrac{a\,x}{c+x}$ è fuori dalla famiglia: $c$ sta al denominatore, e il minimo va cercato per passi.
:::

::: errore Scelta del modello con $R^2$ massimo
Vince sempre quello con più colonne. Il confronto si fa sull'$R^2$ corretto, sull'$F$ delle colonne aggiunte, o meglio su dati lasciati da parte.
:::

::: errore Errori relativi nella scala logaritmica
Adattando $\ln y$ si rendono minimi gli errori relativi: il $10\%$ in più pesa uguale su $5$ e su $5000$. Se gli errori di misura sono assoluti, i dati piccoli finiscono per contare troppo.
:::

## Esercizi {#esercizi}

::: esercizio Riconoscimento di modelli lineari [base]
Quali modelli si adattano con i minimi quadrati lineari, anche dopo una trasformazione? (a) $y=a+\tfrac bx$; (b) $y=a\,e^{bx}$; (c) $y=a+b\ln x$; (d) $y=a+e^{bx}$.
>>> soluzione
**I primi tre.** (a) con la colonna $\tfrac1x$; (b) passando a $\ln y$; (c) con la colonna $\ln x$.
---
**Il quarto.** La somma impedisce al logaritmo di separare i due pezzi: resta fuori.
:::

::: esercizio Modello di crescita esponenziale [base]
Per una coltura di batteri $\ln y=2{,}0+0{,}10\,x$, con $x$ in ore. Di quanto cresce ogni ora, in percentuale? In quanto tempo raddoppia?
>>> soluzione
**Ogni ora.** Il fattore è $e^{0{,}10}\approx 1{,}105$: il $10{,}5\%$.
---
**Il raddoppio.** $\tfrac{\ln2}{0{,}10}\approx 6{,}9$ ore.
:::

::: esercizio Scomposizione delle somme dei quadrati [medio]
Per i cinque punti $(1,2),(2,4),(3,5),(4,4),(5,5)$ la retta è $2{,}2+0{,}6x$. Verifica la relazione fra le tre somme di quadrati, calcola $R^2$, $F$ e confronta $F$ con $t^2$.
>>> soluzione
**Le somme.** Totale: $4+0+1+0+1=6$. Spiegata: $0{,}6^2\cdot 10=3{,}6$. Residui: $2{,}4$.
---
**I rapporti.** $R^2=0{,}6$ e $F=\tfrac{3{,}6/1}{2{,}4/3}=4{,}5$.
---
**Il confronto.** $t=\tfrac{0{,}6}{0{,}283}\approx 2{,}12$, e $2{,}12^2\approx 4{,}5$.
:::

::: esercizio Disegno fattoriale con quattro prove [medio]
Un cuoco vuole stimare l'effetto di sale e forno con quattro prove. Codifica $-1$ e $1$ i due livelli. Schema A: $(-1,-1),(-1,1),(1,-1),(1,1)$. Schema B: due prove con tutto a $-1$, una con il solo sale a $1$, una con il solo forno a $1$. Trova la varianza dell'effetto del sale nei due schemi, con $c_{jj}=\tfrac38$ nel secondo.
>>> soluzione
**Lo schema A.** Le tre colonne sono perpendicolari: $X^{\mathsf T}X=4I$ e la varianza è $\tfrac{\sigma^2}4=0{,}25\,\sigma^2$.
---
**Lo schema B.** $0{,}375\,\sigma^2$.
---
**La lettura.** Cambiare una cosa alla volta sembra più ordinato e spreca informazione. Nello schema A ogni prova lavora per entrambi gli effetti.
:::

::: esercizio Minimi quadrati pesati [avanzato]
Ogni $y_i$ è la media di $m_i$ misure, quindi ha varianza $\tfrac{\sigma^2}{m_i}$. Mostra che moltiplicando la riga $i$ di $X$ e di $y$ per $\sqrt{m_i}$ si torna alle ipotesi del teorema, e scrivi la somma che si rende minima.
>>> soluzione
**Gli scarti.** $\sqrt{m_i}\,\varepsilon_i$ ha varianza $m_i\cdot\tfrac{\sigma^2}{m_i}=\sigma^2$, uguale per tutti.
---
**La somma.** $\sum_im_i\,(y_i-x_i^{\mathsf T}\beta)^2$: i minimi quadrati **pesati**. Chi ha più misure alle spalle attira di più la retta.
---
**La soluzione.** $b=(X^{\mathsf T}WX)^{-1}X^{\mathsf T}Wy$, con $W$ diagonale di pesi $m_i$. Con la sola colonna di uno si ritrova la media pesata degli studi.
:::

## Hai capito? {#domande}

::: domanda Variabile priva di relazione con $y$
Aggiungi al modello una colonna di numeri estratti a sorte. Che cosa fanno $R^2$ e l'errore di previsione su dati nuovi?
( ) Restano uguali entrambi, perché la colonna è inutile. | Uguali lo sarebbero soltanto se il suo coefficiente fosse esattamente zero.
(x) $R^2$ sale un poco, l'errore di solito peggiora. | La colonna insegue il rumore dei dati visti.
( ) $R^2$ scende, l'errore sale. | $R^2$ non può scendere aggiungendo una colonna.
:::

::: domanda Ipotesi del teorema di Gauss-Markov
Che cosa serve perché i minimi quadrati siano i migliori fra gli stimatori lineari centrati?
( ) Che gli scarti siano normali. | Serve per i test con pochi dati, e il teorema ne fa a meno.
(x) Che gli scarti abbiano media zero, uguale varianza e nessun legame fra loro. | Se una cade, i pesi giusti sono altri.
( ) Che le colonne siano perpendicolari. | È comodo, e basta che siano indipendenti.
:::

::: domanda Interpretazione di un esponente
Per gli animali si trova $\ln(\text{consumo})=b_0+0{,}75\,\ln(\text{massa})$. Se la massa si moltiplica per $16$, il consumo si moltiplica per
( ) $16$ | Accadrebbe con esponente $1$.
( ) $12$ | È $0{,}75\cdot 16$: in una potenza l'esponente non moltiplica.
(x) $8$ | $16^{0{,}75}=2^3$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un modello lineare è una somma di colonne pesate: rette, curve, potenze e onde usano lo stesso calcolo.
- $\sigma^2(X^{\mathsf T}X)^{-1}$ contiene l'incertezza di ogni coefficiente e dipende da dove si misura.
- Totale, spiegata e residui formano un triangolo rettangolo; $F$ ne confronta i cateti.
- $R^2$ cresce con ogni colonna: da solo è un cattivo giudice.
:::

**Prima di questa lezione**: [Regressione lineare semplice](unit:regressione-1); [Regressione, taratura, incertezza](unit:ortogonalita-e-minimi-quadrati-4).

**Dopo questa lezione**: [Regressione multipla](unit:regressione-3).

**Per approfondire**: J. J. Faraway, *Linear Models with R*, i capitoli da 2 a 4; F. Dyson, «A Meeting with Enrico Fermi», *Nature*, 2004.
