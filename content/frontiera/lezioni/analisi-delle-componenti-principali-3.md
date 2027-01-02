---
unit: analisi-delle-componenti-principali-3
titolo: Scelta del numero di componenti
sottotitolo: Centosettantotto vini, tredici misure, e il confronto con il caso
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Analisi chimiche di tre vini
Di centosettantotto vini piemontesi, fatti con uve di tre vitigni, un laboratorio ha misurato alcol, acidi, fenoli, colore, prolina: tredici numeri per bottiglia. Vuoi disegnarli su un foglio. Quante dimensioni nuove servono, e che cosa succede se le misure hanno unità diversissime?
:::

La prolina si misura in centinaia, i fenoli in decimi. Prima di scegliere **quante** componenti tenere bisogna decidere in che scala guardare. Poi serve un modo di distinguere una componente vera da quella che comparirebbe anche in dati senza alcun legame.

## L'idea in parole {#idea}

::: idea Una giuria di tredici persone
Tredici giudici danno un voto a ogni vino. Uno usa voti da $300$ a $1700$, gli altri da $0$ a $20$. Se sommi i voti, decide lui solo. Per dare a tutti lo stesso peso si riporta ogni giudice alla stessa scala: quanto si è scostato dalla **sua** media, in unità della **sua** variabilità.
:::

Ora ogni giudice porta un'unità di varianza. Una componente che ne raccoglie quasi cinque parla per molti giudici insieme. Una che ne raccoglie mezza dice meno di un giudice solo.

L'analogia ha due limiti.

- Mettere tutti alla pari è una scelta. Se le misure hanno già la stessa unità, come i quadretti di un'immagine, può essere sbagliata.
- Anche tredici giudici che votano a caso, su pochi vini, ogni tanto sembrano d'accordo.

## L'esperimento guidato {#esperimento}

::: previsione Dominio di una variabile non standardizzata
Calcoli le componenti sui numeri così come sono. Quanta varianza tiene la prima, e che cosa rappresenta?
( ) Circa il $36\%$: la ricchezza di fenoli.
( ) Circa l'$8\%$, un tredicesimo.
(x) Il $99{,}8\%$: la prolina.
( ) Il $100\%$: i vini sono tutti uguali.
>>> esito
La prolina ha una deviazione di $315$, l'alcol di $0{,}8$. Sui numeri grezzi il primo asse è la prolina con un altro nome, e le altre dodici misure spariscono.
:::

::: laboratorio componenti
{"vista":"vini"}
---
Togli e rimetti la scala comune, e guarda i tre vitigni separarsi. Quante componenti superano quelle nate dal caso?
:::

Con la scala comune le prime due componenti tengono il $55\%$ della varianza, e nel disegno i tre vitigni formano tre nuvole quasi separate. Il metodo non sapeva della loro esistenza.

## Il formalismo {#formalismo}

**La scala comune.** Ogni misura diventa $z_{ij}=\tfrac{x_{ij}-\bar x_j}{s_j}$. Le covarianze delle $z$ sono le **correlazioni** delle misure, e la varianza totale è $p$, il numero delle misure.

Quando conviene? Se le unità sono diverse, quasi sempre. Se sono le stesse e le differenze di varianza hanno un significato, è meglio lasciarle.

::: definizione Criteri di arresto
Con autovalori $\lambda_1\ge\lambda_2\ge\dots$ si tengono

1. abbastanza componenti da arrivare a una quota fissata, per esempio l'$80\%$;
2. quelle con $\lambda_k>1$, sulla scala comune: più lunghe di una misura sola;
3. quelle con $\lambda_k$ maggiore di ciò che si ottiene **mescolando** ogni colonna per conto suo.
:::

La terza si chiama **analisi parallela**. Mescolando una colonna i suoi valori restano gli stessi, e ogni legame con le altre si rompe. Gli autovalori di quella tabella mostrano quanto può fare la sorte con questi $n$ e $p$.

::: lettura La prova sui vini
{"w":418,"h":224,"items":[{"t":"line","p":[40,178,408,178],"c":"muted","w":1.6},{"t":"rect","p":[50.8,18.0,20,160.0],"c":"force","r":1,"parte":"l"},{"t":"text","p":[60.8,196],"s":"1","size":13.5,"c":"muted"},{"t":"rect","p":[78.8,93.1,20,84.9],"c":"force","r":1,"parte":"l"},{"t":"text","p":[88.8,196],"s":"2","size":13.5,"c":"muted"},{"t":"rect","p":[106.8,128.8,20,49.2],"c":"force","r":1,"parte":"l"},{"t":"text","p":[116.8,196],"s":"3","size":13.5,"c":"muted"},{"t":"rect","p":[134.8,146.8,20,31.2],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[144.8,196],"s":"4","size":13.5,"c":"muted"},{"t":"rect","p":[162.8,149.0,20,29.0],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[172.8,196],"s":"5","size":13.5,"c":"muted"},{"t":"rect","p":[190.8,156.2,20,21.8],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[200.8,196],"s":"6","size":13.5,"c":"muted"},{"t":"rect","p":[218.8,159.3,20,18.7],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[228.8,196],"s":"7","size":13.5,"c":"muted"},{"t":"rect","p":[246.8,166.2,20,11.8],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[256.8,196],"s":"8","size":13.5,"c":"muted"},{"t":"rect","p":[274.8,168.2,20,9.8],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[284.8,196],"s":"9","size":13.5,"c":"muted"},{"t":"rect","p":[302.8,169.5,20,8.5],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[312.8,196],"s":"10","size":13.5,"c":"muted"},{"t":"rect","p":[330.8,170.3,20,7.7],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[340.8,196],"s":"11","size":13.5,"c":"muted"},{"t":"rect","p":[358.8,172.3,20,5.7],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[368.8,196],"s":"12","size":13.5,"c":"muted"},{"t":"rect","p":[386.8,174.5,20,3.5],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[396.8,196],"s":"13","size":13.5,"c":"muted"},{"t":"poly","pts":[[60.6,124.4],[88.6,129.5],[116.6,132.4],[144.6,136.2],[172.6,138.4],[200.6,140.7],[228.6,142.8],[256.6,145.2],[284.6,148.0],[312.6,149.7],[340.6,151.8],[368.6,153.1],[396.6,155.3]],"c":"accent","w":3,"parte":"c"},{"t":"circle","p":[60.6,124.4,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[88.6,129.5,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[116.6,132.4,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[144.6,136.2,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[172.6,138.4,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[200.6,140.7,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[228.6,142.8,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[256.6,145.2,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[284.6,148.0,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[312.6,149.7,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[340.6,151.8,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[368.6,153.1,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[396.6,155.3,3.6],"c":"accent","parte":"c"},{"t":"text","p":[78.8,31.8],"s":"4,71","size":15.5,"c":"force","a":"start","parte":"l"},{"t":"text","p":[109.6,99.8],"s":"2,50","size":15.5,"c":"force","a":"start","parte":"l"},{"t":"text","p":[230,113.4],"s":"colonne mescolate","size":15.5,"c":"accent","a":"start","parte":"c"},{"t":"text","p":[224,216],"s":"componente","size":14,"c":"muted"}]}
---
Le tredici misure danno tredici autovalori. Si tiene la componente $k$ finché

$$\parte{l}{\lambda_k}>\parte{c}{\lambda_k^{\text{caso}}}$$

[l] autovalore dei vini : la varianza raccolta dalla componente; le prime tre stanno sopra la riga
[c] autovalore dal caso : superato soltanto nel $5\%$ delle tabelle con le colonne mescolate
:::

| componente | autovalore | dal caso, al $95\%$ | quota raccolta |
|---|---|---|---|
| $1$ | $4{,}71$ | $1{,}58$ | $36\%$ |
| $2$ | $2{,}50$ | $1{,}43$ | $55\%$ |
| $3$ | $1{,}45$ | $1{,}34$ | $67\%$ |
| $4$ | $0{,}92$ | $1{,}23$ | $74\%$ |
| $5$ | $0{,}85$ | $1{,}17$ | $80\%$ |

Le ultime due regole dicono tre. La prima, con l'$80\%$, ne vuole cinque. Quale seguire dipende dallo scopo. Per un disegno bastano due; per dire quante cose diverse raccontano i dati si usa la terza; per preparare un altro modello si sceglie con la validazione incrociata, come ogni manopola.

::: legge Interpretazione di una componente
Sulla scala comune la correlazione fra la misura $j$ e la componente $k$ è $\sqrt{\lambda_k}\,u_{jk}$. Il suo quadrato è la quota della varianza di quella misura raccontata da quella componente.
:::

Nel primo asse pesano flavonoidi ($0{,}42$), fenoli totali ($0{,}40$) e assorbimento ($0{,}38$): si può leggere come ricchezza di fenoli. Nel secondo colore ($0{,}53$), alcol ($0{,}48$) e prolina ($0{,}37$): un vino robusto. Il Barolo è alto in entrambi, il Barbera basso nel primo e alto nel secondo, il Grignolino basso nel secondo.

::: approfondimento Spearman e i fattori dell'intelligenza
Nel $1904$ Charles Spearman notò che i ragazzi bravi in una prova scolastica tendono a esserlo nelle altre, e propose un fattore comune. Da allora la domanda «quanti fattori?» ha diviso la psicologia: due, sette, otto. Il punto delicato è che i conti non lo decidono da soli. La stessa tabella di correlazioni si può raccontare con assi girati in modi diversi, tutti ugualmente precisi. Nel $1965$ John Horn propose di confrontare gli autovalori con quelli di dati senza legami: da quarant'anni gli studi di confronto la indicano fra le regole più affidabili, e i programmi spesso offrono come scelta predefinita la regola dell'uno, che ne tiene troppi.
:::

## Le dimostrazioni {#dimostrazione}

**La somma vale $p$.** Sulla scala comune ogni misura ha varianza $1$, e la somma degli autovalori è la traccia della matrice delle correlazioni, cioè $p$. In media un autovalore vale $1$. $\square$

**Correlazione fra misura e componente.** Con $t_k=\sum_mz_mu_{mk}$ si ha $\operatorname{Cov}(z_j,t_k)=\sum_mR_{jm}u_{mk}=\lambda_ku_{jk}$. La deviazione di $t_k$ è $\sqrt{\lambda_k}$ e quella di $z_j$ è $1$, quindi la correlazione è $\sqrt{\lambda_k}u_{jk}$. Sommando i quadrati su tutte le $k$ si ottiene $\sum_k\lambda_ku_{jk}^2=R_{jj}=1$. $\square$

**Il caso allarga gli autovalori.** Con dati senza legami la matrice vera è l'identità, e ogni autovalore vero vale $1$. Quelli calcolati su $n$ righe si sparpagliano: per $n$ e $p$ grandi stanno fra $\big(1-\sqrt{p/n}\big)^2$ e $\big(1+\sqrt{p/n}\big)^2$, risultato di Marčenko e Pastur. Con $p=13$ e $n=178$ il limite alto è $1{,}61$: la regola dell'uno promuove molte componenti nate dalla sorte. Qui la dimostrazione è solo richiamata.

## Esempi svolti {#esempi}

::: esempio Correlazioni dalla prima componente
Il primo autovalore è $4{,}71$, i pesi dei flavonoidi e delle ceneri sono $0{,}423$ e $-0{,}002$. Quanta varianza di ciascuna misura racconta il primo asse?

**I flavonoidi.** Correlazione $\sqrt{4{,}71}\cdot0{,}423\approx 0{,}92$, al quadrato $84\%$.

**Le ceneri.** Quasi zero: per loro serve un altro asse.

**La lettura.** Una componente riassume bene alcune misure e ne ignora altre. Guardare soltanto la quota totale lo nasconde.
:::

::: esempio Raggruppamento sulle componenti
Con le tre medie i vini si dividono in tre gruppi. L'accordo con i vitigni è $0{,}37$ sui numeri grezzi, $0{,}90$ sulla scala comune con tutte le misure, $0{,}90$ con due sole componenti. Che cosa se ne ricava?

**La scala** conta moltissimo: senza, il metodo raggruppa per prolina.

**Le due componenti** bastano a ritrovare i vitigni quasi come tredici misure: sei vini su $178$ nel gruppo sbagliato contro sei.

**La lettura.** La parte scartata, il $45\%$ della varianza, parlava d'altro.
:::

::: esempio Confronto fra tre regole di arresto
Un questionario con dieci domande e $100$ persone ha autovalori $3{,}1$; $1{,}6$; $1{,}15$; $1{,}02$; $0{,}8$ e poi minori. Quanti fattori?

**La regola dell'uno** dice quattro.

**Il caso.** Il limite alto è $\big(1+\sqrt{0{,}1}\big)^2\approx 1{,}73$, e i successivi un po' meno: circa $1{,}5$ per il secondo e $1{,}35$ per il terzo. Restano due.

**La lettura.** Il terzo e il quarto fattore avrebbero avuto un nome e un capitolo, e sarebbero spariti con altre cento persone.
:::

```python Mescolare le colonne
from math import sqrt
from random import Random

caso = Random(8)
n, p = 80, 6
X = []
for _ in range(n):
    a, b = caso.gauss(0, 1), caso.gauss(0, 1)
    X.append([a, a, a, b, b, 0])
X = [[v + caso.gauss(0, 0.8) for v in r] for r in X]

def autovalori(X):
    C = []
    for c in zip(*X):
        m = sum(c) / n
        s = sqrt(sum((v - m) ** 2 for v in c) / (n - 1))
        C.append([(v - m) / s for v in c])
    S = [[sum(a * b for a, b in zip(c, d)) / (n - 1) for d in C] for c in C]
    L = []
    for _ in range(p):
        v = [1 + 0.1 * j for j in range(p)]
        for _ in range(200):
            w = [sum(a * b for a, b in zip(r, v)) for r in S]
            l = sqrt(sum(c * c for c in w))
            v = [c / l for c in w]
        L.append(l)
        S = [[S[j][k] - l * v[j] * v[k] for k in range(p)] for j in range(p)]
    return sorted(L, reverse=True)

veri = autovalori(X)
prove = []
for _ in range(40):
    C = [list(c) for c in zip(*X)]
    for c in C:
        caso.shuffle(c)
    prove.append(autovalori(list(zip(*C))))
for k in range(p):
    soglia = sorted(r[k] for r in prove)[37]
    print(k + 1, f"{veri[k]:.2f} {soglia:.2f}", "tieni" if veri[k] > soglia else "-")
>>> uscita
1 2.29 1.60 tieni
2 1.54 1.31 tieni
3 0.99 1.11 -
4 0.60 1.02 -
5 0.34 0.89 -
6 0.24 0.75 -
```

Sei misure, due cause nascoste. Il confronto con le colonne mescolate le trova entrambe. La regola dell'uno si sarebbe trovata in dubbio sulla terza.

## Gli errori tipici {#errori}

::: errore Standardizzazione non giustificata
In un'immagine un quadretto quasi sempre bianco ha varianza minuscola. Portandolo a varianza uno, il suo rumore conta quanto il centro della figura.
:::

::: errore Soglia fissa di varianza
Con misure molto rumorose l'$80\%$ contiene soprattutto rumore. Con misure quasi gemelle una componente arriva al $95\%$ e la seconda può contenere la notizia.
:::

::: errore Componenti con autovalori vicini
Le ultime componenti hanno autovalori vicini, quindi assi instabili: con altri vini i loro pesi cambierebbero del tutto.
:::

## Esercizi {#esercizi}

::: esercizio Tre regole per otto variabili [base]
Sulla scala comune otto misure danno autovalori $3{,}2$; $1{,}8$; $1{,}1$; $0{,}7$; $0{,}5$; $0{,}3$; $0{,}25$; $0{,}15$. Quante componenti tengono la regola dell'uno e quella dell'$80\%$?
>>> soluzione
**L'uno.** Tre.
---
**L'ottanta.** La somma è $8$. Le quote raccolte: $40\%$, $62{,}5\%$, $76{,}3\%$, $85\%$. Quattro.
:::

::: esercizio Componenti di due variabili standardizzate [base]
Due misure con correlazione $r$ sono portate sulla scala comune. Trova gli autovalori e gli assi. Quanta varianza tiene il primo per $r=0{,}5$ e $r=0{,}9$?
>>> soluzione
**Gli autovalori.** Di $\begin{pmatrix}1&r\\r&1\end{pmatrix}$ sono $1+r$ e $1-r$, con assi $\tfrac{(1,1)}{\sqrt2}$ e $\tfrac{(1,-1)}{\sqrt2}$.
---
**Le quote.** $\tfrac{1+r}2$: $75\%$ e $95\%$. L'asse è sempre a $45°$, qualunque siano le misure.
:::

::: esercizio Limite di Marčenko e Pastur [medio]
Calcola il limite alto di Marčenko e Pastur per $p=20$ con $n=50$, $n=200$, $n=2000$. Quante righe servono perché sia sotto $1{,}2$? Che cosa dice sulla regola dell'uno?
>>> soluzione
**I valori.** $(1+0{,}632)^2\approx 2{,}66$; $(1+0{,}316)^2\approx 1{,}73$; $(1{,}1)^2=1{,}21$.
---
**Quante righe.** $\sqrt{p/n}<\sqrt{1{,}2}-1\approx 0{,}0954$: $n>\tfrac{20}{0{,}00911}\approx 2196$.
---
**La regola dell'uno** è ragionevole soltanto con moltissime righe per ogni misura.
:::

::: esercizio Regressione sulle componenti principali [medio]
Al posto di $p$ colonne correlate si usano le prime $q$ componenti come colonne di una regressione. Che cosa si guadagna nella stima dei coefficienti? Che cosa si rischia? Come si sceglie $q$?
>>> soluzione
**Il guadagno.** Le colonne sono scorrelate, quindi ogni coefficiente si stima per conto suo. Si evitano le direzioni con varianza quasi nulla, dove l'errore standard esplode.
---
**Il rischio.** La direzione che serve alla risposta può essere fra quelle scartate.
---
**La scelta.** Con la validazione incrociata sull'errore di previsione, ricalcolando media, scala e assi in ogni piega.
:::

::: esercizio Comunalità di una variabile [avanzato]
Sulla scala comune la somma $\sum_{k\le q}\lambda_ku_{jk}^2$ è la quota di varianza della misura $j$ raccontata dalle prime $q$ componenti. Mostra che la media di queste quote sulle misure è la quota totale di varianza tenuta. Per i vini, con due componenti, la quota totale è $55\%$: può esserci una misura raccontata al $90\%$ e una al $5\%$? Verificalo per i flavonoidi (pesi $0{,}423$ e $-0{,}003$) e il magnesio ($0{,}142$ e $0{,}300$).
>>> soluzione
**La media.** $\tfrac1p\sum_j\sum_{k\le q}\lambda_ku_{jk}^2=\tfrac1p\sum_{k\le q}\lambda_k$, perché ogni asse ha lunghezza uno. È la quota totale, dato che $p=\sum_k\lambda_k$.
---
**I flavonoidi.** $4{,}71\cdot0{,}179+2{,}50\cdot0{,}00001\approx 0{,}84$.
---
**Il magnesio.** $4{,}71\cdot0{,}0202+2{,}50\cdot0{,}09\approx 0{,}32$. Una media del $55\%$ può nascondere differenze grandi, quindi conviene guardare misura per misura.
:::

## Hai capito? {#domande}

::: domanda Sensori con la stessa unità
Quattro sensori uguali misurano la stessa temperatura in quattro stanze, in gradi. Vuoi le componenti. Porti tutto sulla stessa scala?
(x) Probabilmente no: che una stanza vari più delle altre è un'informazione. | Se interessa soltanto chi varia insieme a chi, si può fare anche l'altra scelta, dicendolo.
( ) È indifferente: gli assi sono gli stessi. | Cambiano, a meno che le varianze siano già uguali.
( ) Sì, sempre. | Con le stesse unità la scelta è aperta, e le differenze di varianza possono essere la notizia.
:::

::: domanda Autovalori compatibili con il rumore
Su dodici misure in scala comune gli autovalori vanno da $1{,}25$ a $0{,}8$, con mille righe. Che cosa ne ricavi?
( ) Che le prime sei componenti bastano. | Terrebbero poco più della metà della varianza, senza alcuna struttura.
( ) Che c'è un errore di calcolo. | È ciò che ci si aspetta da misure senza legami: il limite della sorte è $1{,}23$.
(x) Che le misure sono quasi scorrelate, e c'è poco da riassumere. | Una nuvola quasi rotonda ha ombre tutte uguali.
:::

::: domanda Gruppi visibili e classi note
Nel disegno delle prime due componenti dei vini compaiono tre nuvole, e nessuno ha dato i vitigni al metodo. Che cosa si può affermare?
( ) Che le altre undici componenti sono rumore. | Possono raccontare l'annata, la zona, la cantina.
(x) Che le direzioni in cui i vini variano di più sono anche quelle in cui i vitigni differiscono. | È una proprietà di questi dati, e poteva andare diversamente.
( ) Che le componenti principali trovano sempre i gruppi. | Cercano varianza. I gruppi compaiono quando ne sono una causa importante.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con unità diverse si porta ogni misura a varianza uno; altrimenti comanda chi ha i numeri più grandi.
- Le componenti da tenere si scelgono secondo lo scopo; mescolando le colonne si vede che cosa farebbe la sorte.
- I pesi, moltiplicati per $\sqrt{\lambda_k}$, sono correlazioni: servono a leggere gli assi.
- Una quota totale alta può lasciare fuori intere misure.
:::

**Dati**: M. Forina e altri, *Wine*, UCI Machine Learning Repository, licenza CC BY 4.0.

**Prima di questa lezione**: [Componenti principali e autovettori](unit:analisi-delle-componenti-principali-2); [Scelta del numero di gruppi](unit:raggruppamento-4).

**Dopo questa lezione**: [Riduzione non lineare della dimensione](unit:analisi-delle-componenti-principali-4).

**Per approfondire**: J. L. Horn, «A Rationale and Test for the Number of Factors in Factor Analysis», *Psychometrika*, 1965; I. T. Jolliffe, *Principal Component Analysis*, 2002.
