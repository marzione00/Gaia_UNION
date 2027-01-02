---
unit: spiegabilita-e-limiti-3
titolo: Esempi avversari
sottotitolo: Quanto poco basta per ingannare una rete, e come renderla più solida
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Perturbazione di un segnale stradale
Un cartello di stop ha due strisce di nastro adesivo sopra. Tu lo riconosci senza pensarci. Il sistema di un'auto legge un limite di velocità. Eppure sulle foto di prova aveva un'accuratezza altissima. Che cosa misurava quell'accuratezza, e che cosa dimenticava?
:::

Una prova su casi presi a sorte dice come va **di solito**. Qualcuno che vuole farti sbagliare sceglie invece il caso peggiore. Sono due domande lontane, e una rete può essere eccellente nella prima e fragilissima nella seconda. I casi costruiti apposta per ingannare una rete si chiamano **esempi avversari**.

## L'idea in parole {#idea}

::: idea Mille spinte leggere
Un'automobile in panne pesa una tonnellata, e una persona sola fatica a spostarla. Mettine mille attorno, ognuna con un dito: se ciascuna spinge in una direzione a caso, l'auto resta dov'è. Se tutte spingono dalla stessa parte, parte come un razzo. Nessuna ha fatto uno sforzo visibile.
:::

Un'immagine ha migliaia di punti. Ritoccarli tutti di pochissimo, ognuno nel verso che dà più fastidio alla rete, somma migliaia di spinte minuscole. L'occhio vede la stessa immagine.

L'analogia ha due limiti.

- Le persone devono mettersi d'accordo. Qui la direzione giusta per ogni punto la dà la derivata, con un conto solo.
- Un'auto spinta si vede. Il ritocco resta invisibile, e la rete sbaglia con molta sicurezza.

## L'esperimento guidato {#esperimento}

Una rete riconosce $192$ cifre su $200$ mai viste. Ogni cifra ha $64$ quadretti con un tono fra $0$ e $1$.

::: previsione Rumore casuale e perturbazione avversaria
Cambiamo ogni quadretto di $0{,}1$, in più o in meno. Quante delle $200$ cifre restano riconosciute se il segno è scelto a caso, e quante se è scelto nel verso peggiore?
( ) Circa $190$ in entrambi i casi.
( ) Circa $100$ in entrambi i casi.
(x) $189$ a caso, $101$ nel verso peggiore.
( ) $101$ a caso, $0$ nel verso peggiore.
>>> esito
La grandezza del ritocco è identica. Con $0{,}2$ a caso ne restano $181$, nel verso peggiore $7$. A decidere è l'accordo fra i sessantaquattro piccoli cambiamenti.
:::

::: laboratorio lente
{"vista":"inganno"}
---
Alza piano il ritocco finché la rete legge un'altra cifra. Guarda il disegno del ritocco da solo: somiglia a qualcosa? Cambia campione: ce ne sono di più robusti?
:::

::: laboratorio lente
{"vista":"inganno","scelte":[{"nome":"nel verso peggiore","modo":"gradiente","forza":0.2},{"nome":"a caso","modo":"caso","forza":0.2},{"nome":"a piccoli passi","modo":"passi","forza":0.2}]}
---
Confronta i tre ritocchi con la stessa forza. Per quale dei tre le tue dita, disegnando, avrebbero mai prodotto qualcosa di simile?
:::

## Il formalismo {#formalismo}

::: lettura Il caso peggiore in un riquadro
{"w":424,"h":208,"items":[{"t":"line","p":[262,14,146,200],"c":"ax","w":2.6},{"t":"text","p":[70,34],"s":"è un gatto","size":15.5,"c":"force3"},{"t":"text","p":[348,34],"s":"è un cane","size":15.5,"c":"force2"},{"t":"line","p":[92,64,196,64],"c":"muted","w":2,"parte":"e"},{"t":"line","p":[196,64,196,168],"c":"muted","w":2,"parte":"e"},{"t":"line","p":[196,168,92,168],"c":"muted","w":2,"parte":"e"},{"t":"line","p":[92,168,92,64],"c":"muted","w":2,"parte":"e"},{"t":"arrow","p":[144,116,108,80],"c":"force3","w":2.6,"parte":"c"},{"t":"arrow","p":[144,116,116,156],"c":"force3","w":2.6,"parte":"c"},{"t":"arrow","p":[144,116,195,167],"c":"accent","w":3.8,"parte":"g"},{"t":"circle","p":[144,116,6],"c":"force","fill":true},{"t":"text","p":[48,118],"s":"a caso","size":15,"c":"force3","parte":"c"},{"t":"text","p":[206,178],"s":"nel verso peggiore","size":15,"c":"accent","a":"start","parte":"g"},{"t":"arrow","p":[120,182,144,182],"c":"muted","w":1.8,"parte":"e"},{"t":"arrow","p":[120,182,92,182],"c":"muted","w":1.8,"parte":"e"},{"t":"text","p":[118,200],"s":"ε","size":16,"c":"muted","i":true,"parte":"e"}]}
---
Si ammette ogni ritocco che cambia ciascuna entrata al massimo di $\varepsilon$, e si cerca quello che fa crescere di più la perdita $L$.

$$\max_{\parte{e}{|\delta_i|\le\varepsilon}}L(x+\delta),\qquad\parte{g}{\delta=\varepsilon\,\text{segno}\big(\nabla_xL\big)}$$

[e] il riquadro : tutte le immagini che un occhio direbbe uguali, almeno per $\varepsilon$ piccolo
[g] nel verso peggiore : ogni entrata si muove di $\varepsilon$ nel verso in cui la perdita sale; si arriva a uno spigolo del riquadro
[c] a caso : spinte in disaccordo, che si annullano quasi del tutto
:::

La derivata è la stessa dell'addestramento, calcolata rispetto all'**entrata** invece che ai pesi. Ripetere in piccoli passi, rientrando ogni volta nel riquadro, trova casi ancora peggiori.

::: legge Effetto della dimensione
Per una risposta lineare $w\cdot x$ con $n$ entrate, un ritocco di grandezza $\varepsilon$ con segni a caso la sposta di circa $\varepsilon\lVert w\rVert$, quello peggiore di $\varepsilon\sum_i|w_i|$. Il rapporto cresce come $\sqrt n$: più entrate ci sono, più il caso peggiore si allontana dal caso medio.
:::

**L'inganno passa da una rete all'altra.** I ritocchi di $0{,}2$ costruiti sulla rete del laboratorio, provati su una rete a filtri mai vista, ne abbassano le cifre riconosciute da $189$ a $103$. Un ritocco a caso della stessa grandezza le lascia a $178$. Tenere segreti i pesi protegge poco.

**Come ci si difende.**

- **Addestrarsi sul caso peggiore.** A ogni passo si sostituisce ogni esempio con la sua versione ritoccata, e si impara a riconoscere quella. È la difesa che ha resistito meglio, costa molto, e toglie qualche punto sui casi normali.
- **Dimostrare un raggio.** Per certe reti si calcola quanto può cambiare la risposta dentro il riquadro, e si garantisce che resti la stessa.
- **Non fidarsi di una sola lettura.** Più sensori, più fotogrammi, regole di buon senso: un limite di $80$ a un incrocio merita un dubbio.

**Altri punti deboli**, con la stessa logica.

- **I dati di addestramento.** Chi può inserire esempi truccati insegna alla rete ciò che vuole. Conta sapere da dove viene ogni dato.
- **Le istruzioni nascoste.** Un modello che scrive legge una pagina in cui qualcuno ha nascosto un ordine, e può scambiarlo per una richiesta dell'utente. Il testo letto va trattato come dato, e le azioni importanti confermate da una persona.
- **I segreti ricordati.** Una rete troppo adattata tradisce chi era fra i suoi esempi, perché su quelli è più sicura.

::: approfondimento Scoperta degli esempi avversari
La scoperta è del $2013$: chi la fece cercava di capire che cosa vedono le reti, e trovò che ritocchi invisibili bastavano a rovesciarne la risposta. L'anno dopo un articolo mostrò la foto di un panda, riconosciuto con il $58\%$ di sicurezza. Aggiunto un disturbo che nessuno potrebbe notare, la rete disse «gibbone», sicura al $99\%$. La spiegazione proposta era quella di questa lezione: reti quasi lineari, con migliaia di entrate. In seguito si sono visti occhiali stampati che confondono il riconoscimento dei volti, e oggetti solidi scambiati per altri da ogni angolo.
:::

## Le dimostrazioni {#dimostrazione}

**Il ritocco peggiore di una funzione lineare.** Con $|\delta_i|\le\varepsilon$ si ha $w\cdot\delta=\sum_iw_i\delta_i\le\sum_i|w_i|\,\varepsilon$, e l'uguaglianza vale scegliendo $\delta_i$ con il segno di $w_i$. Per una rete si usa l'approssimazione $L(x+\delta)\approx L(x)+\nabla_xL\cdot\delta$: ecco perché compare il segno del gradiente. $\square$

**Il ritocco a caso.** Con segni indipendenti $\sum_iw_i\delta_i$ ha media zero e varianza $\varepsilon^2\sum_iw_i^2$. Per la disuguaglianza di Cauchy e Schwarz $\sum_i|w_i|\le\sqrt n\,\lVert w\rVert$, e se i pesi hanno grandezze simili ci si arriva vicini: il rapporto fra i due effetti è dell'ordine di $\sqrt n$. Con $64$ entrate può arrivare a $8$, e sulla rete del laboratorio vale in media $5{,}9$. Una foto da un milione di punti può arrivare a mille. $\square$

**Un raggio sicuro.** Se due punteggi differiscono di $m$ e la loro differenza cambia al massimo di $K$ per ogni unità di ritocco, nessun $\varepsilon<\tfrac mK$ può rovesciare la risposta. Per una funzione lineare $K=\sum_i|w_i|$, e il raggio è esatto. $\square$

## Esempi svolti {#esempi}

::: esempio Somma di molte perturbazioni minime
Un classificatore lineare ha $100$ pesi, metà $+0{,}5$ e metà $-0{,}5$, e risponde «sì» quando $w\cdot x>0$. Per un caso $w\cdot x=1{,}2$. Quale $\varepsilon$ basta a rovesciare la risposta? Che effetto fa lo stesso ritocco con segni a caso?

**Il caso peggiore.** $\varepsilon\cdot100\cdot0{,}5=1{,}2$, quindi $\varepsilon=0{,}024$.

**A caso.** Deviazione $0{,}024\cdot0{,}5\cdot\sqrt{100}=0{,}12$: un decimo di quanto serve.

**La lettura.** Ogni entrata cambia di due centesimi e mezzo. Nessuna, da sola, avrebbe insospettito qualcuno.
:::

::: esempio Robustezza verificata con prove casuali
Un'azienda prova il suo classificatore con un milione di ritocchi a caso e nessuno lo inganna. In $100$ dimensioni il caso peggiore dista $10$ deviazioni da quelli a caso. Che cosa ha dimostrato la prova?

**La probabilità** di arrivare a $10$ deviazioni per caso è minore di $e^{-50}\approx 2\cdot10^{-22}$.

**In un milione di prove** se ne aspettano $2\cdot10^{-16}$.

**La lettura.** La prova ha escluso i guasti casuali, e chi cerca il punto debole lo trova al primo colpo. La sicurezza si prova mettendosi nei panni di chi attacca.
:::

::: esempio Accuratezza e robustezza
Una rete normale indovina il $96\%$ dei casi puliti e il $4\%$ di quelli ritoccati; una addestrata sul caso peggiore l'$87\%$ e il $55\%$. Se una quota $q$ dei casi è ritoccata, da quale $q$ conviene la seconda?

**L'uguaglianza.** $0{,}96-0{,}92q=0{,}87-0{,}32q$, quindi $q=\tfrac{0{,}09}{0{,}6}=15\%$.

**La lettura.** Il conto vale se tutti gli errori costano uguale. Per il cartello di un incrocio un solo inganno conta più di molti errori innocui, e la soglia scende.
:::

```python Un segnale solido e cento fragili
from math import exp
from random import Random

r = Random(4)

def esempio():
    y = r.choice((-1, 1))
    solido = y if r.random() < 0.9 else -y
    return [solido] + [0.3 * y + r.gauss(0, 1) for _ in range(100)], y

def segno(v):
    return (v > 0) - (v < 0)

def ritocca(w, x, y, eps, modo):
    if modo == "puliti":
        return x
    if modo == "a caso":
        return [v + r.choice((-eps, eps)) for v in x]
    return [v - eps * y * segno(p) for v, p in zip(x, w)]

def allena(modo, eps):
    w = [0.0] * 101
    for k in range(6000):
        x, y = esempio()
        x = ritocca(w, x, y, eps, modo)
        g = y / (1 + exp(y * sum(p * v for p, v in zip(w, x))))
        passo = 0.03 / (1 + k / 200)
        w = [p + passo * g * v for p, v in zip(w, x)]
    return w

prova = [esempio() for _ in range(1000)]
modi = ("puliti", "a caso", "peggiore")
for nome, modo in (("normale", modi[0]), ("sul peggiore", modi[2])):
    w = allena(modo, 0.6)
    giuste = [sum(sum(p * v for p, v in zip(w, ritocca(w, x, y, 0.6, m))) * y > 0 for x, y in prova)
              for m in modi]
    print(f"{nome:13}", giuste, f"{abs(w[0]) / sum(map(abs, w)):.0%}")
>>> uscita
normale       [998, 997, 1] 3%
sul peggiore  [912, 912, 912] 93%
```

Per ogni addestramento: quante giuste su mille casi puliti, ritoccati a caso, ritoccati nel verso peggiore, e la quota di peso data al segnale solido. Il segnale solido dice il vero nove volte su dieci: la difesa costringe a fidarsi soltanto di quello, regge a ogni ritocco, e si paga con quasi nove errori in più ogni cento casi puliti.

## Gli errori tipici {#errori}

::: errore Difesa provata su attacchi noti
Molte difese pubblicate sono cadute in poche settimane, perché erano state provate contro attacchi che le ignoravano. Una difesa si giudica contro qualcuno che la conosce nei dettagli e cerca di aggirarla.
:::

::: errore Sicurezza dichiarata intesa come prova
Una risposta al $99\%$ può essere sbagliata, e il ritocco peggiore spesso produce risposte **più** sicure di quelle vere. Il numero misura la distanza da un confine, e la direzione giusta per attraversarlo può essere vicinissima.
:::

::: errore Prove su sistemi altrui
Cercare il punto debole è un mestiere utile, e si fa sui propri modelli o con un permesso scritto. Chi trova una falla in un sistema in uso avvisa chi lo gestisce, e gli dà il tempo di ripararla prima di parlarne.
:::

## Esercizi {#esercizi}

::: esercizio Perturbazione di un modello lineare [base]
$w=(2;-1;0{,}5)$ e $x=(0{,}3;0{,}2;0{,}4)$: la risposta è «sì» se $w\cdot x>0$. Trova $w\cdot x$, il ritocco peggiore con $\varepsilon=0{,}2$ e la risposta nuova. Qual è il più piccolo $\varepsilon$ che inganna?
>>> soluzione
**Il punteggio.** $0{,}6-0{,}2+0{,}2=0{,}6$: sì.
---
**Il ritocco.** $\delta=(-0{,}2;+0{,}2;-0{,}2)$ toglie $0{,}2\cdot3{,}5=0{,}7$: il punteggio diventa $-0{,}1$, cioè no.
---
**Il più piccolo.** $\tfrac{0{,}6}{3{,}5}\approx 0{,}171$.
:::

::: esercizio Effetto avversario e dimensione [base]
Tutti i pesi valgono $\pm1$. Quanto vale il rapporto fra effetto peggiore ed effetto tipico a caso con $16$, $784$ e $150\,528$ entrate? L'ultima è una foto $224\times224$ a tre colori.
>>> soluzione
**In generale.** $\tfrac{\varepsilon n}{\varepsilon\sqrt n}=\sqrt n$.
---
**I numeri.** $4$, $28$ e circa $388$: più dettagli entrano, più lo spazio offre direzioni pericolose.
:::

::: esercizio Perturbazione limitata in norma euclidea [medio]
Supponi che il vincolo riguardi la lunghezza totale, $\lVert\delta\rVert\le\rho$, invece che ogni entrata. Qual è il ritocco peggiore per $w\cdot x$? E se si possono cambiare al massimo $k$ entrate, di quanto si vuole ciascuna fra $-1$ e $1$? Quale dei tre descrive meglio un adesivo?
>>> soluzione
**Lunghezza totale.** Per Cauchy e Schwarz conviene $\delta=\rho\,\tfrac w{\lVert w\rVert}$, con effetto $\rho\lVert w\rVert$.
---
**Al massimo $k$ entrate.** Si scelgono le $k$ con $|w_i|$ più grande e si spostano di $1$ nel loro segno: l'effetto è la somma di quei $|w_i|$.
---
**L'adesivo** cambia molto pochi punti vicini fra loro: somiglia al terzo.
:::

::: esercizio Inferenza di appartenenza [medio]
Una rete dà sicurezza sopra $0{,}95$ al $90\%$ degli esempi visti in addestramento e al $30\%$ di quelli nuovi. Un curioso prova la cartella di una persona, che con probabilità $0{,}5$ era fra gli esempi, e ottiene $0{,}98$. Che probabilità le assegna adesso? Perché è un problema, se la rete riguarda una malattia? Come si riduce?
>>> soluzione
**Bayes.** $\tfrac{0{,}5\cdot0{,}9}{0{,}5\cdot0{,}9+0{,}5\cdot0{,}3}=75\%$.
---
**Il problema.** Essere fra gli esempi di uno studio su una malattia rivela qualcosa sulla salute di quella persona.
---
**I rimedi.** Ridurre il sovradattamento, aggiungere un rumore calibrato durante l'addestramento, dare la risposta senza la sicurezza esatta.
:::

::: esercizio Addestramento avversario di un modello lineare [avanzato]
Per un classificatore lineare con perdita $\ln(1+e^{-m})$, dove $m=y\,(w\cdot x)$, mostra che addestrarsi sul caso peggiore entro $\varepsilon$ equivale a usare $m-\varepsilon\sum_i|w_i|$. A quale freno sui pesi somiglia? In che cosa è diverso? Che cosa succede ai pesi piccoli?
>>> soluzione
**La sostituzione.** La perdita cala con $m$, quindi il peggio è rendere $m$ minimo: $\min_\delta y\,w\cdot(x+\delta)=m-\varepsilon\sum_i|w_i|$.
---
**Il freno.** Compare la somma dei valori assoluti, come nel lasso, dentro la perdita invece che accanto: quando un esempio è già riconosciuto con largo margine il freno quasi scompare.
---
**I pesi piccoli** su segnali deboli costano $\varepsilon|w_i|$ e rendono meno di così: vanno a zero. Restano i segnali che superano $\varepsilon$, quelli che il ritocco fatica a cancellare.
:::

## Hai capito? {#domande}

::: domanda Variabile di derivazione nell'attacco
Nel calcolo del ritocco peggiore si deriva la perdita rispetto…
( ) ai pesi, come in addestramento. | I pesi qui restano fermi.
(x) all'immagine in entrata, con i pesi fermi. | Si chiede quale punto conviene schiarire o scurire.
( ) alla risposta giusta. | L'etichetta è un dato, uguale per tutto il conto.
:::

::: domanda Limite delle prove casuali
Un sistema supera $10\,000$ prove con immagini sfocate, storte e rumorose. Che cosa si può affermare?
( ) È sicuro contro chi vuole ingannarlo. | Nessuna di quelle immagini cercava il punto debole.
(x) Regge bene a quei disturbi, se capitano per caso. | È già utile, ed è un'altra domanda rispetto a un attacco.
( ) Nulla: servono milioni di prove. | Anche milioni di prove a caso mancherebbero la direzione peggiore.
:::

::: domanda Segretezza dei pesi e sicurezza
Un'azienda tiene segreti i pesi della sua rete, e si sente protetta. Perché è una protezione debole?
( ) Perché i pesi si indovinano facilmente. | Sono milioni di numeri, e indovinarli è impossibile.
( ) Perché la rete sbaglia comunque qualche volta. | È vero di ogni rete, e il problema qui è un altro.
(x) Perché i ritocchi preparati su un'altra rete funzionano spesso anche sulla sua. | Reti diverse, addestrate su dati simili, si appoggiano agli stessi segnali fragili.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'accuratezza su casi a sorte misura il caso medio, e chi vuole ingannare sceglie il peggiore.
- Molti ritocchi minuscoli e d'accordo spostano la risposta $\sqrt n$ volte più di altrettanti a caso.
- L'inganno passa spesso da una rete a un'altra.
- Ci si difende addestrandosi sul caso peggiore, controllando i dati, e lasciando a una persona le decisioni gravi.
:::

**Prima di questa lezione**: [Algoritmo di retropropagazione](unit:gradiente-e-retropropagazione-2); [Valori di Shapley](unit:spiegabilita-e-limiti-2).

**Dopo questa lezione**: [Equità e affidabilità dei modelli](unit:spiegabilita-e-limiti-4).

**Per approfondire**: I. Goodfellow, J. Shlens, C. Szegedy, «Explaining and Harnessing Adversarial Examples», 2015; A. Madry e altri, «Towards Deep Learning Models Resistant to Adversarial Attacks», 2018; N. Carlini e altri, «On Evaluating Adversarial Robustness», 2019.
