---
unit: modelli-generativi-2
titolo: Apprendimento di una distribuzione
sottotitolo: Coprire tutto o scegliere il meglio: due modi di sbagliare
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Imitazione di una distribuzione bimodale
Un ristorante serve solo piatti molto dolci e piatti molto salati. Il primo imitatore assaggia tutto e cucina un piatto medio, né dolce né salato. Il secondo rifà alla perfezione un solo piatto dolce, sempre quello. Chi ha imitato meglio il ristorante?
:::

Dipende dalla domanda. Se si vuole che ogni piatto servito sia credibile, vince il secondo. Se si vuole che ogni piatto del ristorante possa uscire dalla sua cucina, vince il primo, a fatica. Un modello che genera deve scegliere come contare i propri errori, e quella scelta decide il suo carattere.

## L'idea in parole {#idea}

::: idea Il falsario e il perito
Un falsario dipinge quadri nello stile di un maestro. Un perito, che ha davanti quadri veri e falsi mescolati, prova a riconoscerli. Ogni volta che il perito indovina, il falsario impara da che cosa è stato tradito. Ogni volta che il falsario lo inganna, il perito affina l'occhio. Se la gara dura abbastanza, alla fine il perito tira a sorte.
:::

Sono due reti che si addestrano una contro l'altra. Il falsario lavora senza mai vedere un quadro vero. Riceve soltanto i giudizi del perito.

L'analogia ha due limiti.

- Un falsario che trova un quadro capace di ingannare il perito può dipingere sempre quello. Nessuno, nella gara, gli chiede varietà.
- Fra persone la gara converge perché tutti e due sanno giudicare. Fra due reti può oscillare senza fine.

## L'esperimento guidato {#esperimento}

::: previsione Verso della divergenza e normale ottimale
La forma da imitare ha due gobbe uguali, in $-2$ e in $2$, strette. Il modello può essere soltanto **una** campana, di centro e larghezza a scelta. Qual è la migliore?
( ) Quella al centro, larga: copre tutte e due.
( ) Quella stretta sopra una delle due gobbe.
(x) Dipende da come si contano gli errori.
( ) Nessuna: una campana ha una gobba sola.
>>> esito
Chi deve dare probabilità a **tutto ciò che accade** sceglie centro $0$ e larghezza $2{,}09$, e metà delle volte produce valori che nella forma vera quasi mancano. Chi deve produrre **soltanto cose credibili** sceglie centro $-2$ e larghezza $0{,}6$, oppure la gemella a destra, e ignora metà del mondo.
:::

::: laboratorio genera
{"vista":"copre","media":0,"larga":1}
---
Cerca a mano la campana che rende minimo il primo prezzo, poi quella che rende minimo il secondo. I due pulsanti danno le soluzioni.
:::

I prezzi sono molto diversi. La campana stretta paga $0{,}69$ nel verso in cui è la migliore e più di $10$ nell'altro: per lei i valori della seconda gobba sono quasi impossibili, e quando arrivano la sorpresa è enorme.

## Il formalismo {#formalismo}

::: lettura Due versi, due prezzi
{"w":420,"h":192,"items":[{"t":"poly","pts":[[20,162],[20.0,162.0],[29.5,162.0],[39.0,162.0],[48.5,161.9],[58.0,161.8],[67.5,161.1],[77.0,159.4],[86.5,155.2],[96.0,147.1],[105.5,134.6],[115.0,119.7],[124.5,107.1],[134.0,102.2],[143.5,107.1],[153.0,119.7],[162.5,134.6],[172.0,147.1],[181.5,155.2],[191.0,159.4],[200.5,161.1],[210.0,161.5],[219.5,161.1],[229.0,159.4],[238.5,155.2],[248.0,147.1],[257.5,134.6],[267.0,119.7],[276.5,107.1],[286.0,102.2],[295.5,107.1],[305.0,119.7],[314.5,134.6],[324.0,147.1],[333.5,155.2],[343.0,159.4],[352.5,161.1],[362.0,161.8],[371.5,161.9],[381.0,162.0],[390.5,162.0],[400.0,162.0],[400,162]],"close":true,"fill":true,"c":"force","parte":"p"},{"t":"line","p":[12.4,162,407.6,162],"c":"muted","w":1.4},{"t":"poly","pts":[[20.0,162.0],[23.2,162.0],[26.3,162.0],[29.5,162.0],[32.7,162.0],[35.8,162.0],[39.0,162.0],[42.2,162.0],[45.3,162.0],[48.5,161.9],[51.7,161.9],[54.8,161.9],[58.0,161.8],[61.2,161.6],[64.3,161.4],[67.5,161.1],[70.7,160.7],[73.8,160.2],[77.0,159.4],[80.2,158.3],[83.3,156.9],[86.5,155.2],[89.7,153.0],[92.8,150.3],[96.0,147.1],[99.2,143.4],[102.3,139.2],[105.5,134.6],[108.7,129.7],[111.8,124.7],[115.0,119.7],[118.2,115.0],[121.3,110.7],[124.5,107.1],[127.7,104.4],[130.8,102.7],[134.0,102.2],[137.2,102.7],[140.3,104.4],[143.5,107.1],[146.7,110.7],[149.8,115.0],[153.0,119.7],[156.2,124.7],[159.3,129.7],[162.5,134.6],[165.7,139.2],[168.8,143.4],[172.0,147.1],[175.2,150.3],[178.3,153.0],[181.5,155.2],[184.7,156.9],[187.8,158.3],[191.0,159.4],[194.2,160.1],[197.3,160.7],[200.5,161.1],[203.7,161.3],[206.8,161.5],[210.0,161.5],[213.2,161.5],[216.3,161.3],[219.5,161.1],[222.7,160.7],[225.8,160.1],[229.0,159.4],[232.2,158.3],[235.3,156.9],[238.5,155.2],[241.7,153.0],[244.8,150.3],[248.0,147.1],[251.2,143.4],[254.3,139.2],[257.5,134.6],[260.7,129.7],[263.8,124.7],[267.0,119.7],[270.2,115.0],[273.3,110.7],[276.5,107.1],[279.7,104.4],[282.8,102.7],[286.0,102.2],[289.2,102.7],[292.3,104.4],[295.5,107.1],[298.7,110.7],[301.8,115.0],[305.0,119.7],[308.2,124.7],[311.3,129.7],[314.5,134.6],[317.7,139.2],[320.8,143.4],[324.0,147.1],[327.2,150.3],[330.3,153.0],[333.5,155.2],[336.7,156.9],[339.8,158.3],[343.0,159.4],[346.2,160.2],[349.3,160.7],[352.5,161.1],[355.7,161.4],[358.8,161.6],[362.0,161.8],[365.2,161.9],[368.3,161.9],[371.5,161.9],[374.7,162.0],[377.8,162.0],[381.0,162.0],[384.2,162.0],[387.3,162.0],[390.5,162.0],[393.7,162.0],[396.8,162.0],[400.0,162.0]],"c":"force","w":2.8,"parte":"p"},{"t":"poly","pts":[[20.0,160.0],[24.2,159.8],[28.4,159.5],[32.7,159.2],[36.9,158.8],[41.1,158.4],[45.3,158.0],[49.6,157.5],[53.8,157.0],[58.0,156.5],[62.2,155.9],[66.4,155.3],[70.7,154.6],[74.9,153.9],[79.1,153.2],[83.3,152.4],[87.6,151.5],[91.8,150.7],[96.0,149.7],[100.2,148.8],[104.4,147.8],[108.7,146.8],[112.9,145.7],[117.1,144.7],[121.3,143.6],[125.6,142.5],[129.8,141.4],[134.0,140.3],[138.2,139.2],[142.4,138.1],[146.7,137.0],[150.9,135.9],[155.1,134.9],[159.3,134.0],[163.6,133.0],[167.8,132.1],[172.0,131.3],[176.2,130.6],[180.4,129.9],[184.7,129.3],[188.9,128.8],[193.1,128.4],[197.3,128.0],[201.6,127.8],[205.8,127.7],[210.0,127.6],[214.2,127.7],[218.4,127.8],[222.7,128.0],[226.9,128.4],[231.1,128.8],[235.3,129.3],[239.6,129.9],[243.8,130.6],[248.0,131.3],[252.2,132.1],[256.4,133.0],[260.7,134.0],[264.9,134.9],[269.1,135.9],[273.3,137.0],[277.6,138.1],[281.8,139.2],[286.0,140.3],[290.2,141.4],[294.4,142.5],[298.7,143.6],[302.9,144.7],[307.1,145.7],[311.3,146.8],[315.6,147.8],[319.8,148.8],[324.0,149.7],[328.2,150.7],[332.4,151.5],[336.7,152.4],[340.9,153.2],[345.1,153.9],[349.3,154.6],[353.6,155.3],[357.8,155.9],[362.0,156.5],[366.2,157.0],[370.4,157.5],[374.7,158.0],[378.9,158.4],[383.1,158.8],[387.3,159.2],[391.6,159.5],[395.8,159.8],[400.0,160.0]],"c":"force2","w":3,"parte":"a"},{"t":"poly","pts":[[35.2,162.0],[37.4,162.0],[39.6,162.0],[41.8,162.0],[44.0,161.9],[46.2,161.9],[48.4,161.9],[50.6,161.8],[52.8,161.8],[55.0,161.7],[57.2,161.6],[59.4,161.4],[61.5,161.2],[63.7,160.9],[65.9,160.5],[68.1,160.0],[70.3,159.4],[72.5,158.7],[74.7,157.7],[76.9,156.6],[79.1,155.1],[81.3,153.4],[83.5,151.4],[85.7,148.9],[87.9,146.1],[90.1,142.8],[92.3,139.1],[94.5,134.9],[96.7,130.2],[98.9,125.1],[101.1,119.5],[103.3,113.4],[105.5,107.1],[107.7,100.4],[109.8,93.6],[112.0,86.8],[114.2,80.0],[116.4,73.4],[118.6,67.1],[120.8,61.3],[123.0,56.1],[125.2,51.7],[127.4,48.1],[129.6,45.5],[131.8,43.8],[134.0,43.3],[136.2,43.8],[138.4,45.5],[140.6,48.1],[142.8,51.7],[145.0,56.1],[147.2,61.3],[149.4,67.1],[151.6,73.4],[153.8,80.0],[156.0,86.8],[158.2,93.6],[160.3,100.4],[162.5,107.1],[164.7,113.4],[166.9,119.5],[169.1,125.1],[171.3,130.2],[173.5,134.9],[175.7,139.1],[177.9,142.8],[180.1,146.1],[182.3,148.9],[184.5,151.4],[186.7,153.4],[188.9,155.1],[191.1,156.6],[193.3,157.7],[195.5,158.7],[197.7,159.4],[199.9,160.0],[202.1,160.5],[204.3,160.9],[206.5,161.2],[208.6,161.4],[210.8,161.6],[213.0,161.7],[215.2,161.8],[217.4,161.8],[219.6,161.9],[221.8,161.9],[224.0,161.9],[226.2,162.0],[228.4,162.0],[230.6,162.0],[232.8,162.0]],"c":"accent","w":3,"parte":"b"},{"t":"line","p":[58,158,58,166],"c":"muted","w":1.4},{"t":"text","p":[58,182],"s":"−4","size":13.5,"c":"muted"},{"t":"line","p":[134,158,134,166],"c":"muted","w":1.4},{"t":"text","p":[134,182],"s":"−2","size":13.5,"c":"muted"},{"t":"line","p":[210,158,210,166],"c":"muted","w":1.4},{"t":"text","p":[210,182],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[286,158,286,166],"c":"muted","w":1.4},{"t":"text","p":[286,182],"s":"2","size":13.5,"c":"muted"},{"t":"line","p":[362,158,362,166],"c":"muted","w":1.4},{"t":"text","p":[362,182],"s":"4","size":13.5,"c":"muted"},{"t":"text","p":[306,60],"s":"forma vera","size":15,"c":"force","a":"start","parte":"p"},{"t":"text","p":[214,114],"s":"copre","size":15,"c":"force2","parte":"a"},{"t":"text","p":[152,34],"s":"sceglie","size":15,"c":"accent","a":"start","parte":"b"}]}
---
Sia $p$ la forma vera e $q$ il modello. La divergenza si può calcolare nei due versi:

$$\parte{a}{D(p\Vert q)=\int p\,\ln\frac pq},\qquad \parte{b}{D(q\Vert p)=\int q\,\ln\frac qp}$$

[p] forma vera : ciò che si vuole imitare; di solito se ne conoscono soltanto esempi
[a] copre : cresce senza limite se $q$ è quasi zero dove $p$ mette probabilità; il modello si allarga
[b] sceglie : cresce senza limite se $q$ mette probabilità dove $p$ è quasi zero; il modello si restringe
:::

**Massimizzare la verosimiglianza copre.** Con molti esempi, rendere massima la probabilità media che il modello dà ai dati equivale a rendere minima $D(p\Vert q)$. Lo fanno i modelli che scrivono testi e le clessidre variazionali. Il loro difetto tipico è dare un po' di probabilità anche a cose strane.

**La gara.** Un generatore $g$ trasforma rumore $z$ in esempi. Un giudice $d$ dà a ogni esempio la probabilità che sia vero. I due giocano

$$\min_g\;\max_d\;\;\mathbb E_{x\sim p}\big[\ln d(x)\big]+\mathbb E_z\big[\ln\big(1-d(g(z))\big)\big].$$

Si alternano un passo del giudice e un passo del generatore, che riceve il gradiente **attraverso** il giudice. Questi modelli si chiamano *reti generative avversarie*. Il generatore produce esempi, e tace sulla loro probabilità.

Il loro difetto tipico è il **crollo**: il generatore trova pochi esempi che ingannano il giudice e produce sempre quelli.

| famiglia | come impara | punto forte | punto debole |
|---|---|---|---|
| un pezzo alla volta | verosimiglianza esatta | copre, si misura bene | lenta: un passo per pezzo |
| clessidra variazionale | verosimiglianza approssimata | codice compatto | disegni sfocati |
| gara fra due reti | giudizio di un avversario | esempi nitidi, un passo solo | addestramento instabile, poca varietà |
| dal rumore | molti piccoli compiti di pulizia | nitidi e vari | molti passi per esempio |

::: legge Fedeltà e varietà
Un generatore si giudica con due domande separate. Quanti dei suoi esempi sembrano veri? Quanti degli esempi veri potrebbe produrre? Un numero solo che le mescola nasconde quale delle due sta fallendo.
:::

::: approfondimento Origine delle reti antagoniste
Ian Goodfellow raccontò di aver avuto l'idea della gara una sera del $2014$, discutendo con colleghi in un locale di Montréal: tornò a casa, la programmò, e funzionò al primo tentativo. In pochi anni si passò da cifre sgranate a volti indistinguibili da fotografie. Intorno al $2021$ i metodi che partono dal rumore la superarono per varietà e stabilità. La gara resta utile dove serve un solo passo veloce, per esempio per ingrandire un'immagine mentre la si guarda.
:::

## Le dimostrazioni {#dimostrazione}

**Verosimiglianza e divergenza.** Si ha $D(p\Vert q)=\int p\ln p-\int p\ln q$. Il primo termine non dipende dal modello, il secondo è la log-probabilità media che $q$ dà agli esempi veri, stimata da $\tfrac1n\sum_i\ln q(x_i)$. Minimizzare la divergenza e massimizzare la verosimiglianza sono la stessa cosa. $\square$

**La campana che copre.** Con $q$ di media $m$ e larghezza $s$: $-\mathbb E_p[\ln q]=\ln s+\tfrac12\ln2\pi+\tfrac{\mathbb E_p[(x-m)^2]}{2s^2}$. In $m$ è minima per $m=\mathbb E_p[x]$. Derivando in $s$ si trova $s^2=\mathbb E_p[(x-m)^2]$: media e varianza della forma vera. Per due gobbe in $\pm c$ larghe $\sigma$ si ottiene $s^2=c^2+\sigma^2$. $\square$

**La campana che sceglie paga al massimo $\ln2$.** Prendiamo $q$ uguale a una delle due gobbe. Dappertutto $p\ge\tfrac12q$, perché l'altra gobba aggiunge qualcosa di positivo. Quindi $\ln\tfrac qp\le\ln2$, e $D(q\Vert p)\le\ln2\approx 0{,}693$. $\square$

**Il giudice migliore.** A generatore fisso, con distribuzione $q$, il guadagno del giudice è $\int\big(p\ln d+q\ln(1-d)\big)$. Punto per punto, la funzione $p\ln d+q\ln(1-d)$ è massima per $d=\tfrac p{p+q}$. Se $q=p$ il giudice risponde sempre $\tfrac12$, e il guadagno vale $-2\ln2$. In generale vale $-2\ln2+D\big(p\Vert\tfrac{p+q}2\big)+D\big(q\Vert\tfrac{p+q}2\big)$: il generatore vince soltanto quando $q=p$. $\square$

## Esempi svolti {#esempi}

::: esempio Normale di massima verosimiglianza per due mode
Due gobbe uguali in $\pm2$, larghe $0{,}6$. Quale campana rende massima la verosimiglianza? Con quale probabilità produce un valore fra $-0{,}8$ e $0{,}8$, dove la forma vera quasi manca?

**I parametri.** Media $0$, larghezza $\sqrt{4+0{,}36}\approx 2{,}088$.

**Il vuoto.** $\tfrac{0{,}8}{2{,}088}\approx 0{,}383$ deviazioni: probabilità circa $30\%$. Nella forma vera, $\tfrac{2-0{,}8}{0{,}6}=2$ deviazioni: circa il $2\%$.

**La lettura.** Quasi un esempio su tre cade dove i veri sono rarissimi. È il prezzo di coprire con uno strumento troppo semplice: con due campane il problema sparirebbe.
:::

::: esempio Discriminatore ottimo
In una certa zona cadono il $6\%$ degli esempi veri e il $2\%$ di quelli generati. Che cosa risponde lì il giudice migliore? In quale verso spinge il generatore?

**La risposta.** $\tfrac{6}{6+2}=0{,}75$: più probabile vero.

**La spinta.** Il generatore cerca zone in cui il giudice è fiducioso: produrrà di più lì, finché la quota sale al $6\%$ e la risposta scende a $0{,}5$.
:::

::: esempio Fedeltà e copertura
Il generatore $A$ produce volti credibili nel $95\%$ dei casi, e fra i suoi volti si ritrova il $20\%$ dei tipi presenti nella raccolta. Il generatore $B$ ha $70\%$ e $85\%$. Quale scegli per illustrare un articolo? Quale per allenare un sistema di riconoscimento?

**L'articolo.** Serve un'immagine credibile alla volta: $A$.

**L'allenamento.** Serve la varietà: con $A$ il sistema vedrebbe sempre gli stessi tipi, e fallirebbe con gli altri. $B$, scartando a mano le immagini brutte.

**La lettura.** Le persone poco presenti nei dati sono le prime a sparire quando un generatore crolla.
:::

```python Il prezzo nei due versi
from math import exp, log, pi, sqrt

def campana(m, s):
    return lambda x: exp(-((x - m) / s) ** 2 / 2) / (s * sqrt(2 * pi))

a, b = campana(-2, 0.6), campana(2, 0.6)
def vera(x):
    return (a(x) + b(x)) / 2

def prezzo(p, q, h=0.01):
    return sum(p(x) * log(p(x) / q(x)) * h for x in [k * h for k in range(-900, 901)])

for m, s in ((0, 2.088), (0, 1), (-2, 0.6), (-2, 1.2)):
    q = campana(m, s)
    print(f"{m:3} {s:5} {prezzo(vera, q):7.3f} {prezzo(q, vera):6.3f}")
>>> uscita
  0 2.088   0.555  1.272
  0     1   1.499  2.136
 -2   0.6  10.419  0.692
 -2   1.2   2.404  1.223
```

Colonne: centro, larghezza, prezzo di chi deve coprire, prezzo di chi può scegliere. La prima riga vince nella terza colonna, la terza riga vince nella quarta.

## Gli errori tipici {#errori}

::: errore Valutazione su esempi scelti
Una vetrina di dieci immagini perfette dice che il generatore **può** produrle. Tace su quante ne ha scartate chi le ha scelte, e su quanto si somiglino le altre mille.
:::

::: errore Asimmetria della divergenza
$D(p\Vert q)$ e $D(q\Vert p)$ sono numeri diversi, qui $0{,}56$ e $1{,}27$ per la stessa coppia di curve. Prima di minimizzare si decide quale dei due errori costa di più.
:::

::: errore Discriminatore troppo forte
Se il giudice riconosce tutti i falsi con certezza, la sua risposta è quasi zero ovunque, e il suo gradiente anche: il generatore non sa da che parte migliorare. Si tengono i due alla pari.
:::

## Esercizi {#esercizi}

::: esercizio Media e varianza di una distribuzione bimodale [base]
Una forma ha due gobbe strette: il $75\%$ in $0$ e il $25\%$ in $8$. Quale campana la copre meglio? Il suo centro cade in una zona popolata?
>>> soluzione
**La media.** $0{,}25\cdot8=2$. **La varianza.** $0{,}75\cdot4+0{,}25\cdot36=12$, larghezza $3{,}46$.
---
**Il centro** sta in $2$, dove non cade nessun esempio.
:::

::: esercizio Discriminatore ottimo in tre zone [base]
In tre zone le quote di esempi veri sono $0{,}5$, $0{,}3$, $0{,}2$, quelle dei generati $0{,}5$, $0{,}5$, $0$. Che cosa risponde il giudice migliore in ognuna? Quale difetto del generatore rivela la terza?
>>> soluzione
**Le risposte.** $0{,}5$; $\tfrac{0{,}3}{0{,}8}=0{,}375$; $1$.
---
**Il difetto.** La terza specie manca del tutto: un quinto del mondo.
:::

::: esercizio Probabilità nulla e divergenza infinita [medio]
Tre esiti hanno probabilità vere $(0{,}5;0{,}4;0{,}1)$. Il modello $q_1$ dice $(0{,}6;0{,}4;0)$, il modello $q_2$ dice $(0{,}4;0{,}3;0{,}3)$. Calcola le divergenze nei due versi. Quale modello preferisce chi copre? E chi sceglie?
>>> soluzione
**Chi copre.** $D(p\Vert q_1)$ è infinita, perché $q_1$ dichiara impossibile un esito che accade. $D(p\Vert q_2)=0{,}5\ln1{,}25+0{,}4\ln1{,}333+0{,}1\ln0{,}333\approx 0{,}117$. Vince $q_2$.
---
**Chi sceglie.** $D(q_1\Vert p)=0{,}6\ln1{,}2+0\approx 0{,}109$. $D(q_2\Vert p)=0{,}4\ln0{,}8+0{,}3\ln0{,}75+0{,}3\ln3\approx 0{,}154$. Vince $q_1$.
:::

::: esercizio Memorizzazione degli esempi [medio]
Un generatore ripete a caso una delle immagini di addestramento. Come va con la fedeltà? E con la varietà? Come va con immagini nuove tenute da parte? Quale misura aggiungeresti per smascherarlo?
>>> soluzione
**Fedeltà** perfetta: sono immagini vere. **Varietà** ottima rispetto alla raccolta.
---
**Con immagini nuove** la probabilità che assegna è zero: verosimiglianza pessima.
---
**La misura.** Per ogni immagine generata, la distanza dalla più vicina dell'addestramento, confrontata con la stessa distanza calcolata per immagini vere nuove. Se è molto più piccola, sta ricopiando.
:::

::: esercizio Oscillazione di un gioco a somma zero [avanzato]
Due giocatori scelgono $x$ e $y$. Il primo vuole minimizzare $xy$, il secondo massimizzarlo. Partono da $(1,0)$ e fanno insieme un passo di gradiente lungo $\eta$. Mostra che la distanza dall'equilibrio $(0,0)$ cresce a ogni passo. Che cosa insegna sull'addestramento della gara?
>>> soluzione
**Il passo.** $x'=x-\eta y$, $y'=y+\eta x$.
---
**La distanza.** $x'^2+y'^2=x^2-2\eta xy+\eta^2y^2+y^2+2\eta xy+\eta^2x^2=(1+\eta^2)(x^2+y^2)$: cresce sempre, e i due girano in tondo allontanandosi.
---
**La lezione.** Scendere un gradiente porta a un minimo quando si gioca da soli. In due, la stessa regola può mancare l'equilibrio: per questo si aggiungono freni al giudice, passi diversi per i due, medie dei pesi nel tempo.
:::

## Hai capito? {#domande}

::: domanda Collasso delle mode
Un generatore addestrato con la gara produce volti perfetti, e sono quasi tutti la stessa persona. Che cosa è successo?
(x) È crollato su ciò che inganna meglio il giudice. | Nella gara la varietà non viene premiata in modo diretto.
( ) Ha visto poche immagini. | Può capitare anche con milioni di volti.
( ) Il giudice è troppo debole per riconoscere i volti. | I volti sono perfetti: per ognuno, da solo, il giudice ha ragione a esitare.
:::

::: domanda Comportamento della massima verosimiglianza
Un modello addestrato con la verosimiglianza deve descrivere dati con molti gruppi, ed è troppo semplice per farlo. Come sbaglia?
( ) Ne sceglie uno e lo imita bene. | È il comportamento dell'altra divergenza.
( ) Rifiuta i dati. | Dà sempre la soluzione migliore fra quelle che sa descrivere.
(x) Si allarga su tutti i gruppi, e dà probabilità anche al vuoto in mezzo. | Lasciare scoperto un gruppo gli costerebbe carissimo.
:::

::: domanda Discriminatore all'equilibrio
Se la gara raggiunge il suo equilibrio, che cosa risponde il giudice?
( ) Dice sempre «vero». | Metà degli esempi sono falsi: sbaglierebbe metà delle volte con certezza, e pagherebbe caro.
( ) Riconosce tutti i falsi. | Allora il generatore avrebbe ancora qualcosa da migliorare.
(x) Un mezzo per ogni esempio. | Veri e generati hanno la stessa distribuzione, e nulla permette di distinguerli.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Imitare una distribuzione richiede di scegliere quale errore costa di più: dimenticare qualcosa, o inventare cose incredibili.
- La verosimiglianza copre; l'altro verso della divergenza sceglie.
- Un falsario e un perito che gareggiano danno esempi nitidi, con il rischio di poca varietà.
- Fedeltà e varietà si misurano separatamente.
:::

**Prima di questa lezione**: [Modelli generativi e classificatori](unit:modelli-generativi-1); [Entropia, divergenza, informazione](unit:entropia-e-informazione-2).

**Dopo questa lezione**: [Modelli di diffusione](unit:modelli-generativi-3).

**Per approfondire**: I. Goodfellow e altri, «Generative Adversarial Nets», 2014; C. Bishop, *Pattern Recognition and Machine Learning*, capitolo 10; S. Prince, *Understanding Deep Learning*, capitoli 14 e 15.
