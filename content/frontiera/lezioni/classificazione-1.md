---
unit: classificazione-1
titolo: Regola di Bayes e vicini più prossimi
sottotitolo: Chiedere ai vicini, e il limite che nessuno supera
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Classificazione di un'iris dai petali
Hai i petali di cento iris: cinquanta *versicolor* e cinquanta *virginica*, ciascuno con lunghezza e larghezza. Trovi un fiore nuovo, con un petalo lungo $5{,}0$ cm e largo $1{,}7$. A quale specie lo assegni?
:::

La risposta è una categoria, e questo cambia il gioco. Un errore perde la sua grandezza, perché la specie è giusta oppure sbagliata. Ciò che si impara è un **confine**, che divide il piano dei petali in due zone.

## L'idea in parole {#idea}

::: idea Chiedere in giro
Arrivi in un paese dove una metà della gente dice «panino» e l'altra «michetta». Per sapere come si dice nella via dove ti trovi, chiedi alle case più vicine e segui la maggioranza. Se ascolti una casa sola rischi di trovare un forestiero. Se ascolti tutto il paese ottieni la stessa risposta ovunque.
:::

Il metodo dei **vicini** fa esattamente questo. Tiene in memoria tutti gli esempi, misura le distanze, conta i voti dei $k$ più vicini. Non c'è altro da imparare.

L'analogia ha due limiti.

- In un paese tutti sanno che cosa vuol dire «vicino». Fra due fiori dipende dalle unità: misurando le larghezze in millimetri e le lunghezze in centimetri, contano quasi soltanto le larghezze.
- In una via i vicini sono davvero vicini. Con cento misure per ogni caso, anche il più vicino è lontano.

## L'esperimento guidato {#esperimento}

::: previsione Scelta del numero di vicini
Sui cento petali, giudicando ogni fiore con gli altri novantanove, quale scelta di $k$ sbaglia di più?
( ) $k=1$, perché ascolta un vicino solo.
( ) $k=5$, che sta nel mezzo.
(x) $k=45$, perché ascolta mezzo prato.
( ) Sbagliano tutte uguale, perché i dati sono gli stessi.
>>> esito
Gli errori sono $7$ con un vicino, $6$ da tre a quindici vicini, $9$ con quarantacinque. In questo prato la scelta pesa poco, perché le due specie si mescolano soltanto lungo il confine. Nelle altre raccolte del laboratorio le differenze sono molto più grandi.
:::

::: laboratorio classifica
{"vista":"vicini","scelte":[{"nome":"petali","dati":"petali","k":1},{"nome":"lune","dati":"lune","k":1},{"nome":"anelli","dati":"anelli","k":1},{"nome":"macchie","dati":"macchie","k":1}]}
---
Tocca il piano per interrogare un punto. Poi alza $k$ e guarda le isole sparire dal confine. Con gli anelli, che cosa succede quando $k$ è molto grande?
:::

Con le macchie, un vicino solo sbaglia il $16{,}9\%$ dei mille punti nuovi, quindici ne sbagliano l'$11{,}9\%$. Con gli anelli conviene ascoltare pochi: un vicino sbaglia l'$1{,}1\%$, e con quarantacinque la risposta diventa la stessa ovunque, sbagliata metà delle volte.

## Il formalismo {#formalismo}

Un caso ha misure $x$ e una classe $y$ fra $1,\dots,K$. Una regola di classificazione assegna a ogni $x$ una classe $f(x)$, e il suo rischio è la probabilità di sbagliare, $P(f(x)\ne y)$.

::: legge Ottimalità della regola di Bayes
Se si conoscessero le probabilità $p_c(x)=P(y=c\mid x)$, la regola che in ogni punto sceglie la classe più probabile avrebbe il rischio più piccolo di tutte: $R^*=1-E\big[\max_c\,p_c(x)\big]$. Si chiama regola di **Bayes**.
:::

$R^*$ è un pavimento. Dove due specie hanno petali identici, nessun metodo le distingue, e l'unico rimedio è misurare qualcos'altro.

**I vicini come stima.** Fra i $k$ esempi più vicini a $x$, la quota di quelli di classe $c$ è una stima di $p_c(x)$. La regola sceglie la quota più alta.

::: lettura Il voto dei vicini
{"w":424,"h":196,"items":[{"t":"circle","vuoto":true,"p":[132,100,60],"c":"accent","parte":"q"},{"t":"circle","vuoto":true,"p":[28,140,6],"c":"force"},{"t":"circle","vuoto":true,"p":[40,64,6],"c":"force"},{"t":"circle","vuoto":true,"p":[62,34,6],"c":"force"},{"t":"circle","vuoto":true,"p":[58,166,6],"c":"force"},{"t":"circle","vuoto":true,"p":[224,70,6],"c":"force2"},{"t":"circle","vuoto":true,"p":[236,134,6],"c":"force2"},{"t":"circle","vuoto":true,"p":[210,162,6],"c":"force2"},{"t":"circle","vuoto":true,"p":[202,38,6],"c":"force2"},{"t":"circle","vuoto":true,"p":[118,20,6],"c":"force"},{"t":"circle","vuoto":true,"p":[244,96,6],"c":"force2"},{"t":"line","p":[132,100,98,122],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[98,122,7],"c":"force","parte":"u"},{"t":"line","p":[132,100,144,60],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[144,60,7],"c":"force","parte":"u"},{"t":"line","p":[132,100,172,114],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[172,114,7],"c":"force2","parte":"u"},{"t":"line","p":[132,100,114,70],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[114,70,7],"c":"force","parte":"u"},{"t":"line","p":[132,100,162,140],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[162,140,7],"c":"force2","parte":"u"},{"t":"line","p":[132,100,86,92],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[86,92,7],"c":"force","parte":"u"},{"t":"line","p":[132,100,138,134],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[138,134,7],"c":"force2","parte":"u"},{"t":"circle","p":[132,100,5],"c":"accent"},{"t":"text","p":[330,66],"s":"4 / 7","size":24,"c":"force","parte":"u"},{"t":"text","p":[330,88],"s":"voti alla prima","size":15,"c":"force","parte":"u"},{"t":"text","p":[330,134],"s":"3 / 7","size":24,"c":"force2","parte":"u"},{"t":"text","p":[330,156],"s":"voti alla seconda","size":15,"c":"force2","parte":"u"}]}
---
Sette vicini: quattro voti alla prima classe, tre alla seconda. Vince la prima.

$$\hat p_c(x)=\parte{q}{\frac1k\sum_{i\in N_k(x)}}\parte{u}{[y_i=c]},\qquad \hat f(x)=\arg\max_c\hat p_c(x)$$

[q] media sui vicini : $N_k(x)$ è l'insieme dei $k$ esempi più vicini a $x$
[u] voto : vale $1$ se l'esempio è di classe $c$, altrimenti $0$
:::

La manopola è $k$. Pochi vicini: molta varianza, confine frastagliato. Molti vicini: molta distorsione, confine liscio e in parte cancellato. Con due classi conviene un $k$ dispari, che evita i pareggi.

::: legge Rischio del vicino più prossimo
Quando gli esempi diventano infiniti, il rischio della regola con un vicino solo tende a un valore $R_1$ con $R^*\le R_1\le 2R^*(1-R^*)$ nel caso di due classi.
:::

**La distanza è una scelta.** Prima di misurare si porta ogni colonna alla stessa scala, dividendola per la sua deviazione. Colonne inutili aggiungono distanza a caso e confondono i vicini: qui, a differenza della regressione, nessun coefficiente può spegnerle.

**La solitudine in molte dimensioni.** Per trovare l'$1\%$ degli esempi, sparsi in un cubo, serve un cubetto con lato pari all'$1\%$ del lato in una dimensione, al $10\%$ in due, al $63\%$ in dieci, al $95\%$ in cento. Un vicinato che occupa quasi tutto lo spazio ha smesso di essere un vicinato.

::: approfondimento Dati di Anderson e Fisher
Le misure degli iris furono raccolte dal botanico Edgar Anderson, in parte nella penisola di Gaspé, in Canada. Nel $1936$ Ronald Fisher le usò per mostrare come combinare più misure in una sola che separi i gruppi. Da allora quasi ogni corso e ogni programma le ha usate come primo esempio. Anderson studiava una domanda da botanico: la *versicolor* poteva essere nata dall'incrocio della *virginica* con un'altra specie, e i suoi petali di grandezza intermedia ne erano un indizio.
:::

## Le dimostrazioni {#dimostrazione}

**La regola di Bayes.** Fissato $x$, chi sceglie la classe $c$ sbaglia con probabilità $1-p_c(x)$. Il valore più piccolo si ha con la classe di probabilità massima. Ciò che è migliore in ogni punto è migliore in media. $\square$

**Un vicino solo.** Con infiniti esempi il vicino sta praticamente nello stesso punto $x$, e la sua classe è estratta con le stesse probabilità $p$ e $1-p$, in modo indipendente. Si sbaglia quando le due classi sono diverse: $2p(1-p)$. Sia $r=\min(p,1-p)$ il rischio di Bayes in $x$. Allora $2p(1-p)=2r(1-r)$.

Prendendo la media su $x$: $R_1=2E[r]-2E[r^2]$. Poiché $E[r^2]\ge E[r]^2$, si ha $R_1\le 2R^*(1-R^*)$. Inoltre $2r(1-r)\ge r$, perché $r\le\tfrac12$, quindi $R_1\ge R^*$. $\square$

## Esempi svolti {#esempi}

::: esempio Voto di cinque vicini
Il fiore nuovo ha petalo $(5{,}0;\,1{,}7)$. L'esempio più vicino è una *versicolor* con le stesse misure. Seguono quattro esempi a pari distanza: una *versicolor* $(5{,}1;\,1{,}6)$ e tre *virginica*, due con $(4{,}9;\,1{,}8)$ e una con $(5{,}1;\,1{,}8)$. Che cosa cambia ascoltando un vicino o cinque?

**Un vicino.** La distanza dal primo è zero: *versicolor*.

**Cinque vicini.** Gli altri quattro stanno a $\sqrt{0{,}1^2+0{,}1^2}\approx 0{,}14$: tre voti a due per *virginica*.

**La lettura.** Quel primo fiore è una *versicolor* con petali da *virginica*. Un vicino solo si fida di un'eccezione.
:::

::: esempio Dipendenza dalle unità di misura
Tre case: A ha $100$ m² e $2$ bagni, B ne ha $103$ e $2$, C ne ha $101$ e $5$. Qual è la più simile ad A?

**Così come sono.** $AB=3$ e $AC=\sqrt{1+9}\approx 3{,}2$: quasi pari.

**Alla stessa scala.** Se la deviazione delle superfici è $30$ m² e quella dei bagni $0{,}8$, allora $AB=0{,}10$ e $AC=\sqrt{0{,}03^2+3{,}75^2}\approx 3{,}75$.

**La lettura.** Tre metri quadrati sono un'inezia, tre bagni in più sono un'altra casa. Solo la seconda misura lo sa.
:::

::: esempio Errore di Bayes di due classi normali
Due gruppi ugualmente numerosi hanno una misura normale con deviazione $1$ e medie $0$ e $1{,}8$. Qual è la regola migliore, e quanto sbaglia?

**Il confine.** Le due densità sono uguali a metà strada: $x=0{,}9$.

**L'errore.** $P(Z>0{,}9)\approx 0{,}184$ per entrambi i gruppi.

**La lettura.** Una macchina che con questa sola misura dichiara il $10\%$ di errori ha sbagliato il modo di contarli.
:::

```python Il pavimento e i vicini
from random import Random

caso = Random(5)

def estrai(n):
    c = [caso.randrange(2) for _ in range(n)]
    return sorted((caso.gauss(1.8 * v, 1), v) for v in c)

esempi, nuovi = estrai(400), estrai(2000)

def errore(regola):
    return sum(regola(x) != c for x, c in nuovi) / len(nuovi)

def vicini(k):
    def regola(x):
        p = sorted(esempi, key=lambda e: abs(e[0] - x))[:k]
        return int(2 * sum(c for _, c in p) > k)
    return regola

print("Bayes      ", f"{errore(lambda x: int(x > 0.9)):.3f}")
for k in (1, 5, 25, 101):
    print(f"k = {k:<7}", f"{errore(vicini(k)):.3f}")
>>> uscita
Bayes       0.196
k = 1       0.254
k = 5       0.209
k = 25      0.198
k = 101     0.194
```

Anche con la verità in mano si sbaglia quasi una volta su cinque. Un vicino solo paga di più, e resta sotto il doppio del pavimento. Con molti vicini lo si raggiunge, a meno della sorte dei duemila casi.

## Gli errori tipici {#errori}

::: errore Variabili con unità non omogenee
Una colonna in grammi e una in chilogrammi pesano in modo diverso nella distanza, e la colonna con i numeri più grandi decide da sola. Prima di misurare si divide ogni colonna per la sua deviazione, calcolata sui soli dati da cui si impara.
:::

::: errore Errore sui dati visti con un vicino
Con $k=1$ è sempre zero, perché ogni esempio trova se stesso. Si giudica escludendo il punto, o con dati messi da parte.
:::

::: errore Errore irriducibile ignorato
Se due casi con le stesse misure appartengono a classi diverse, una delle due risposte sarà sbagliata. Si può misurare altro, oppure accettare il pavimento.
:::

## Esercizi {#esercizi}

::: esercizio Classificazione al variare di $k$ [base]
Le distanze dal caso nuovo e le classi sono: $0{,}2$ A; $0{,}5$ B; $0{,}6$ B; $0{,}9$ A; $1{,}1$ A. Che cosa risponde la regola con $k=1$, $3$, $5$? Quanto valgono le quote di A?
>>> soluzione
**Uno.** A, con quota $1$.
---
**Tre.** B, con quota di A pari a $\tfrac13$. **Cinque.** A, con quota $\tfrac35$.
:::

::: esercizio Rischio della regola di Bayes [base]
In una zona del piano $P(\text{virginica}\mid x)=0{,}85$. Che cosa risponde la regola migliore, e con che probabilità sbaglia? E una regola con un vicino solo e infiniti esempi?
>>> soluzione
**La migliore.** Risponde *virginica* e sbaglia con probabilità $0{,}15$.
---
**Un vicino.** $2\cdot0{,}85\cdot0{,}15=0{,}255$, meno del doppio di $0{,}15$.
:::

::: esercizio Maledizione della dimensionalità [medio]
Gli esempi riempiono in modo uniforme un cubo di lato $1$ in $d$ dimensioni. Che lato ha il cubetto che ne contiene un decimo, per $d=1,2,5,20$?
>>> soluzione
**La formula.** $\ell^d=0{,}1$, quindi $\ell=0{,}1^{1/d}$.
---
**I valori.** $0{,}10$, $0{,}32$, $0{,}63$, $0{,}89$.
:::

::: esercizio Regola ottima con costi diversi [medio]
Scambiare un fungo velenoso per buono costa $100$, buttarne uno buono costa $1$. In un punto $P(\text{velenoso})=p$. Per quali $p$ conviene buttarlo?
>>> soluzione
**I due costi attesi.** Tenerlo costa $100p$, buttarlo $1-p$.
---
**Il confronto.** Si butta se $1-p<100p$, cioè $p>\tfrac1{101}\approx 0{,}0099$. La classe più probabile può essere la risposta sbagliata da dare.
:::

::: esercizio Consistenza dei vicini più prossimi [avanzato]
Spiega perché, per avvicinarsi al pavimento con infiniti esempi, servono insieme $k\to\infty$ e $\tfrac kn\to0$. Che cosa va storto se ne manca una?
>>> soluzione
**La varianza.** La quota $\hat p_c$ è una media di $k$ voti, con varianza circa $\tfrac{p_c(1-p_c)}k$: svanisce solo se $k\to\infty$.
---
**La distorsione.** I vicini devono stare vicino a $x$: il vicinato contiene una frazione $\tfrac kn$ degli esempi, e si stringe solo se quella frazione tende a zero.
---
**Se manca la prima** si resta al rischio $R_1$ di pochi vicini. **Se manca la seconda** si fa la media su una zona larga, e il confine si sposta.
:::

## Hai capito? {#domande}

::: domanda Frontiera irregolare con un vicino
Con $k=1$ il piano mostra piccole isole di un colore dentro la zona dell'altro. Che cosa sono?
( ) Zone in cui quella classe è davvero più probabile. | Un solo esempio non basta a dirlo.
(x) Singoli esempi atipici, ciascuno con il suo piccolo territorio. | Alzando $k$ il loro voto viene coperto dagli altri.
( ) Errori di calcolo nelle distanze. | Le distanze sono esatte: è la regola a seguire anche le eccezioni.
:::

::: domanda Effetto di una variabile irrilevante
Aggiungi una colonna di numeri a caso alle due misure dei petali, alla stessa scala. Che cosa succede ai vicini?
( ) Migliorano, perché le misure sono di più. | Contano le misure che parlano della specie.
( ) Nulla, perché la colonna non contiene informazione. | Il metodo non ha modo di accorgersene.
(x) Cambiano: due fiori quasi uguali possono risultare lontani, e gli errori crescono. | La distanza somma tutte le colonne, utili o no.
:::

::: domanda Errore inferiore al limite di Bayes
In un problema $R^*=0{,}12$. Una regola ottiene il $9\%$ di errori su cento casi mai visti. Come lo spieghi?
( ) C'è di certo una fuga di informazione. | Con cento casi basta la sorte, perché l'errore standard è circa il $3\%$.
(x) È compatibile con la sorte. | $0{,}09$ dista da $0{,}12$ un errore standard.
( ) La regola è migliore di quella di Bayes. | Per definizione nessuna lo è.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Classificare è tracciare un confine; la regola migliore sceglie in ogni punto la classe più probabile.
- Il metodo dei vicini stima quelle probabilità con i voti dei $k$ esempi più vicini.
- Pochi vicini seguono le eccezioni, troppi cancellano il confine.
- La distanza dipende dalle unità, e in molte dimensioni tutti sono lontani.
:::

**Prima di questa lezione**: [Distorsione, varianza, rumore](unit:impostazione-e-validazione-2); [Classificazione bayesiana e soglie di decisione](unit:probabilita-e-teorema-di-bayes-4).

**Dopo questa lezione**: [Regressione logistica](unit:classificazione-2).

**Per approfondire**: T. Cover, P. Hart, «Nearest Neighbor Pattern Classification», *IEEE Transactions on Information Theory*, 1967; G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, capitolo 2.
