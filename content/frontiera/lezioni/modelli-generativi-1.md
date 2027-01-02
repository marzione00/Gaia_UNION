---
unit: modelli-generativi-1
titolo: Modelli generativi e classificatori
sottotitolo: Comprimere una cifra in due numeri, e poi scegliere i numeri a piacere
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Discriminazione e generazione
Una rete sa dire che questo disegno è un $7$. Adesso chiedile il contrario: disegna un $7$ che nessuno ha mai scritto. Le stanze di otto quadretti per otto con diciassette toni sono più degli atomi di una galassia, e quasi tutte sembrano nebbia. Come si trovano, fra tutte, quelle che sembrano una cifra?
:::

Le griglie possibili sono $17^{64}$, circa $10^{78}$. Le cifre ne occupano un angolo minuscolo e ben fatto: da un $7$ si passa a un altro $7$ con piccole deformazioni. Se si trova una **mappa** di quell'angolo, inventare diventa facile: basta indicare un punto.

## L'idea in parole {#idea}

::: idea La descrizione al telefono
Devi far disegnare una cifra a un amico al telefono, e puoi dirgli soltanto **due numeri**. Vi accordate prima, provando con centinaia di cifre: tu impari quali due numeri dire, lui che cosa disegnare quando li sente. Con due numeri soli siete costretti a dirvi l'essenziale: «alta o bassa, aperta o chiusa». Quando l'accordo funziona, lui può farne a meno di te: gli basta scegliere due numeri a caso e disegnare.
:::

La tua parte si chiama **codificatore**, la sua **disegnatore**. I due numeri sono il **codice**, e il piano dei codici si chiama anche **spazio latente**.

L'analogia ha due limiti.

- Due persone userebbero parole. Qui il significato dei due numeri nasce dall'addestramento, e quasi mai corrisponde a una qualità con un nome.
- L'amico si accorgerebbe di un messaggio senza senso. Il disegnatore disegna qualcosa per **qualunque** coppia di numeri, anche lontana da tutte quelle sentite.

## L'esperimento guidato {#esperimento}

::: previsione Interpolazione fra due codici
Nel piano dei codici il centro degli $1$ e il centro dei $7$ sono due punti distinti. Se si chiede al disegnatore il punto a metà del segmento che li unisce, che cosa disegna?
( ) Un $1$ e un $7$ sovrapposti, con toni dimezzati.
( ) Un $4$, che è a metà fra $1$ e $7$.
(x) Una figura intermedia, che somiglia a ciò che sta in quel punto del piano.
( ) Nebbia.
>>> esito
La striscia in basso nel laboratorio mostra otto passi del cammino: l'asta si inclina, compare il tratto in alto. Lungo la strada si attraversa la zona di un'altra cifra, l'$8$, e se ne vede la traccia. Il piano è una mappa di forme, e fra due città si passa per i paesi che ci sono.
:::

::: laboratorio genera
{"vista":"piano","x":0.4,"y":0.9,"da":1,"a":7}
---
Tocca il piano dove le cifre sono fitte, poi in una zona vuota, poi molto lontano dal centro. Quando smetti di riconoscere una cifra?
:::

Con due numeri si perde molto. Su duecento cifre nuove l'errore medio per quadretto è $0{,}037$; chi disegna sempre la cifra media sbaglia di $0{,}073$. Metà strada, con $64$ toni ridotti a $2$.

## Il formalismo {#formalismo}

::: lettura Una clessidra
{"w":416,"h":178,"items":[{"t":"rect","p":[18,48,88,88],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[40.5,48.5,10,10],"c":"force","r":1},{"t":"rect","p":[51.5,48.5,10,10],"c":"force","r":1},{"t":"rect","p":[62.5,48.5,10,10],"c":"force","r":1},{"t":"rect","p":[73.5,48.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,59.5,10,10],"c":"force","r":1},{"t":"rect","p":[40.5,59.5,10,10],"c":"force","r":1},{"t":"rect","p":[73.5,59.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,59.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,70.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,70.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,81.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,81.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,92.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,92.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,103.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,103.5,10,10],"c":"force","r":1},{"t":"rect","p":[29.5,114.5,10,10],"c":"force","r":1},{"t":"rect","p":[40.5,114.5,10,10],"c":"force","r":1},{"t":"rect","p":[73.5,114.5,10,10],"c":"force","r":1},{"t":"rect","p":[84.5,114.5,10,10],"c":"force","r":1},{"t":"rect","p":[40.5,125.5,10,10],"c":"force","r":1},{"t":"rect","p":[51.5,125.5,10,10],"c":"force","r":1},{"t":"rect","p":[62.5,125.5,10,10],"c":"force","r":1},{"t":"rect","p":[73.5,125.5,10,10],"c":"force","r":1},{"t":"poly","pts":[[118,44],[184,78],[184,106],[118,140]],"close":true,"c":"force2","w":2.6,"parte":"c"},{"t":"text","p":[148,97],"s":"c","size":19,"c":"force2","i":true,"parte":"c"},{"t":"circle","p":[206,80,9],"c":"accent","parte":"z"},{"t":"circle","p":[206,104,9],"c":"accent","parte":"z"},{"t":"poly","pts":[[228,78],[294,44],[294,140],[228,106]],"close":true,"c":"force3","w":2.6,"parte":"d"},{"t":"text","p":[264,97],"s":"g","size":19,"c":"force3","i":true,"parte":"d"},{"t":"rect","p":[310,48,88,88],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[332.9,48.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[343.9,48.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[354.9,48.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[365.9,48.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,59.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[332.9,59.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[365.9,59.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,59.9,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,70.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,70.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,81.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,81.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,92.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,92.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,103.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,103.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[321.9,114.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[332.9,114.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[365.9,114.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[376.9,114.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[332.9,125.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[343.9,125.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[354.9,125.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"rect","p":[365.9,125.8,9.3,9.3],"c":"force3","r":1,"parte":"d"},{"t":"text","p":[62,32],"s":"64 toni","size":15,"c":"force"},{"t":"text","p":[206,56],"s":"2 numeri","size":15,"c":"accent","parte":"z"},{"t":"text","p":[354,32],"s":"rifatta","size":15,"c":"force3","parte":"d"},{"t":"text","p":[148,166],"s":"codifica","size":15,"c":"force2","parte":"c"},{"t":"text","p":[264,166],"s":"disegna","size":15,"c":"force3","parte":"d"}]}
---
Il codificatore $c$ riduce $x$ a un codice $z$ con pochi numeri, il disegnatore $g$ lo riapre. Si addestrano insieme, chiedendo che l'uscita somigli all'ingresso.

$$\min\;\frac1n\sum_i\big\lVert x_i-\parte{d}{g}\big(\parte{c}{c}(x_i)\big)\big\rVert^2,\qquad \parte{z}{z=c(x)}$$

[c] codifica : una rete che si stringe, da $64$ a $2$ numeri
[z] codice : il collo della clessidra; più è stretto, più la rete deve scegliere che cosa conservare
[d] disegna : una rete che si allarga, da $2$ a $64$; da sola è già una macchina che inventa
:::

Nessuna etichetta: la risposta giusta è l'ingresso stesso. Se $c$ e $g$ sono lineari si ritrova la proiezione sulle prime componenti principali. Con le attivazioni il piano può essere curvo.

**Un modello che genera** ha bisogno di un'altra cosa: sapere quali codici scegliere. La clessidra lascia nel piano buchi in cui nessuno ha controllato che cosa venga disegnato. Il rimedio è chiedere che i codici si dispongano come una distribuzione nota, da cui sia facile estrarre.

**La clessidra variazionale** codifica ogni esempio con una piccola **campana**, di centro $\mu(x)$ e larghezza $\sigma(x)$, estrae $z$ da lì, e paga una multa se quelle campane si allontanano da una sola campana standard:

$$\lVert x-g(z)\rVert^2+\beta\,\sum_j\tfrac12\big(\mu_j^2+\sigma_j^2-1-\ln\sigma_j^2\big),\qquad z=\mu+\sigma\,\epsilon.$$

La multa è la divergenza fra due campane. Il primo termine vuole codici ben separati, il secondo li stringe attorno all'origine: ne esce un piano senza buchi, in cui punti vicini danno disegni simili. Per inventare si estrae $z$ dalla campana standard e si calcola $g(z)$.

::: legge Modelli discriminativi e modelli generativi
Un modello che **distingue** impara $P(y\mid x)$: data l'immagine, la classe. Un modello che **genera** impara $P(x)$, oppure $P(x\mid y)$: quali immagini esistono, e con quale frequenza. Con il secondo e la regola di Bayes si ottiene anche il primo.
:::

Generare è molto più difficile. Per distinguere due specie di fiori basta un confine; per disegnarne uno bisogna sapere tutto ciò che un fiore può essere.

::: approfondimento Dagli autocodificatori ai modelli variazionali
Reti che copiano il proprio ingresso passando per una strettoia furono studiate già negli anni Ottanta. Nel $2006$ Geoffrey Hinton e Ruslan Salakhutdinov mostrarono che, con molti strati, riassumono immagini e documenti meglio delle componenti principali. La versione con le campane è del $2013$, di Diederik Kingma e Max Welling: collegava le reti alla statistica bayesiana, e dava per la prima volta un modo semplice di addestrare generatori con la retropropagazione. Una clessidra del genere sta ancora oggi dentro molti programmi che creano immagini.
:::

## Le dimostrazioni {#dimostrazione}

**La multa fra due campane.** In una dimensione, con $q$ di media $\mu$ e larghezza $\sigma$, e $p$ standard:

$$D(q\Vert p)=\mathbb E_q\Big[-\ln\sigma-\frac{(z-\mu)^2}{2\sigma^2}+\frac{z^2}2\Big]=-\ln\sigma-\frac12+\frac{\mu^2+\sigma^2}2,$$

perché $\mathbb E_q[(z-\mu)^2]=\sigma^2$ e $\mathbb E_q[z^2]=\mu^2+\sigma^2$. È zero soltanto se $\mu=0$ e $\sigma=1$. $\square$

**Far passare il gradiente attraverso il caso.** Se $z$ si estraesse da una campana con parametri $\mu,\sigma$, la derivata rispetto a loro non avrebbe senso lungo un'estrazione. Scrivendo $z=\mu+\sigma\epsilon$, con $\epsilon$ estratto da una campana fissa, si ha $\tfrac{\partial z}{\partial\mu}=1$ e $\tfrac{\partial z}{\partial\sigma}=\epsilon$: il caso è un ingresso come gli altri, e il gradiente gli passa accanto. $\square$

**Clessidra lineare e componenti principali.** Con $c$ e $g$ lineari e codice di $k$ numeri, $g(c(x))$ sta in un sottospazio di dimensione $k$. Fra i punti di un sottospazio il più vicino a $x$ è la sua proiezione, e il sottospazio che rende minima la somma delle distanze al quadrato è quello delle prime $k$ componenti principali. La rete trova quel sottospazio, con assi in genere diversi. $\square$

## Esempi svolti {#esempi}

::: esempio Dimensione dello spazio delle immagini
Quante cifre diverse di otto quadretti per otto si possono scrivere con diciassette toni? E con immagini di $256\times256$ punti a tre colori e $256$ toni, quante cifre decimali ha il numero delle possibilità?

**Le piccole.** $17^{64}=10^{64\cdot\log_{10}17}=10^{64\cdot1{,}230}\approx 10^{78{,}7}$.

**Le grandi.** $256^{196\,608}$, cioè $196\,608\cdot2{,}408\approx 473\,000$ cifre.

**La lettura.** Pescare un volto a caso fra queste è impossibile. Un generatore restringe la ricerca a poche centinaia di numeri ben disposti.
:::

::: esempio Divergenza di Kullback-Leibler di un codice
Un esempio è codificato con $\mu=(1{,}2;-0{,}5)$ e $\sigma=(0{,}4;1)$. Quanto vale la multa, con $\beta=1$?

**Prima coordinata.** $\tfrac12(1{,}44+0{,}16-1-\ln0{,}16)=\tfrac12(0{,}6+1{,}833)\approx 1{,}216$.

**Seconda.** $\tfrac12(0{,}25+1-1-0)=0{,}125$. **In tutto** $1{,}34$ nat.

**La lettura.** La prima coordinata porta un'informazione precisa e lontana dal centro, e la paga. La seconda dice poco e costa poco.
:::

::: esempio Classificazione con modelli generativi
Un generatore per ogni classe dà a un'immagine $P(x\mid\text{gatto})=2\cdot10^{-6}$ e $P(x\mid\text{lince})=5\cdot10^{-6}$. Nel parco i gatti sono venti volte più delle linci. Che cosa si conclude?

**Bayes.** I pesi sono $2\cdot20=40$ e $5\cdot1=5$: gatto con probabilità $\tfrac{40}{45}\approx 89\%$.

**La lettura.** L'immagine somiglia più a una lince. La rarità delle linci pesa di più.
:::

```python Una clessidra da un numero solo
from random import Random

r = Random(7)
dati = []
for _ in range(300):
    t = r.gauss(0, 1)
    dati.append([2 * t + r.gauss(0, 0.1), -t + r.gauss(0, 0.1), 0.5 * t + r.gauss(0, 0.1)])

c = [0.1, 0.1, 0.1]
g = [0.1, 0.2, 0.1]

def errore():
    s = 0
    for x in dati:
        z = sum(a * b for a, b in zip(c, x))
        s += sum((b * z - v) ** 2 for b, v in zip(g, x))
    return s / len(dati)

print(f"{errore():.3f}")
for giro in range(2000):
    dc, dg = [0.0] * 3, [0.0] * 3
    for x in dati:
        z = sum(a * b for a, b in zip(c, x))
        e = [b * z - v for b, v in zip(g, x)]
        s = sum(p * q for p, q in zip(e, g))
        dg = [d + 2 * p * z for d, p in zip(dg, e)]
        dc = [d + 2 * s * v for d, v in zip(dc, x)]
    c = [a - 0.02 * d / 300 for a, d in zip(c, dc)]
    g = [a - 0.02 * d / 300 for a, d in zip(g, dg)]
print(f"{errore():.3f}")
print([round(v / g[1], 2) for v in g])
print([round(b * 1.0, 2) for b in g], "<- codice 1")
>>> uscita
5.470
0.020
[-1.99, 1.0, -0.5]
[0.88, -0.44, 0.22] <- codice 1
```

Tre numeri per esempio, uno solo nel codice. La rete trova la direzione $(2,-1,0{,}5)$ lungo la quale i dati variano davvero: la terza riga la mostra divisa per la seconda coordinata. L'ultima riga è un esempio inventato, quello con codice $1$.

## Gli errori tipici {#errori}

::: errore Spazio dei codici privo di struttura
Una clessidra semplice sa riaprire i codici che ha visto. In mezzo possono esserci zone mai provate, dove il disegno è privo di senso. Per generare serve una regola su quali codici estrarre, e un addestramento che riempia i buchi.
:::

::: errore Significato attribuito agli assi
Nel piano delle cifre viene voglia di dire «il primo numero è l'inclinazione». Riaddestrando con altri pesi di partenza il piano può ruotare, riflettersi, deformarsi. Contano le vicinanze.
:::

::: errore Media delle possibilità ed errore quadratico
Chi rende minimo l'errore quadratico disegna la **media** delle possibilità compatibili col codice, e una media di molte cifre è sfocata. Il difetto viene dalla misura dell'errore, più che dalla rete.
:::

## Esercizi {#esercizi}

::: esercizio Parametri di un autocodificatore [base]
La rete del laboratorio ha strati $64$, $40$, $2$, $40$, $64$. Quanti pesi ha, soglie comprese? Quanti ne usa chi vuole soltanto inventare?
>>> soluzione
**Il codificatore.** $40\cdot65+2\cdot41=2682$. **Il disegnatore.** $40\cdot3+64\cdot41=2744$.
---
**In tutto** $5426$. Per inventare basta il disegnatore.
:::

::: esercizio Codice con penalità nulla [base]
Quale codice paga multa zero? Quanto si paga per $\mu=0$ e $\sigma=0{,}1$? E per $\mu=3$, $\sigma=1$?
>>> soluzione
**Zero** per $\mu=0$, $\sigma=1$: un codice uguale per tutti, che non racconta nulla.
---
**Stretto.** $\tfrac12(0{,}01-1+4{,}605)\approx 1{,}81$. **Lontano.** $\tfrac12\cdot9=4{,}5$.
:::

::: esercizio Peso della penalità [medio]
Che cosa succede ai disegni e al piano se $\beta$ è quasi zero? E se è enorme? Come sceglieresti $\beta$?
>>> soluzione
**Quasi zero.** Le campane si stringono a punti e si allontanano: disegni fedeli, buchi nel piano, invenzioni cattive.
---
**Enorme.** Tutti i codici diventano la stessa campana standard: il disegnatore non riceve notizie e disegna sempre la cifra media.
---
**La scelta.** Si guardano entrambe le cose su dati tenuti da parte: quanto bene si ricostruisce, e quanto sono credibili i disegni nati da codici estratti.
:::

::: esercizio Rilevazione di anomalie con un autocodificatore [medio]
Una clessidra è addestrata su suoni di un motore sano. Come la useresti per accorgerti di un guasto, senza aver mai registrato un guasto? Quale rischio corri se la strettoia è troppo larga?
>>> soluzione
**L'uso.** Si fa passare il suono nuovo e si misura l'errore di ricostruzione. Un motore sano si rifà bene; un guasto contiene forme mai viste, e l'errore cresce. La soglia si sceglie su suoni sani tenuti da parte.
---
**Il rischio.** Con una strettoia larga la rete impara a copiare qualunque cosa, guasti compresi, e l'errore resta basso.
:::

::: esercizio Ricostruzione ottima con due possibilità [avanzato]
Dato un codice $z$, metà delle immagini compatibili ha un certo quadretto a $1$ e metà a $0$. Quale valore disegna una rete che rende minimo l'errore quadratico? E una che rende minimo l'errore assoluto? E una che deve dare una **probabilità** per ogni valore? Che cosa insegna sulle immagini sfocate?
>>> soluzione
**Quadratico.** $\tfrac12(v-1)^2+\tfrac12v^2$ è minimo in $v=\tfrac12$: grigio, che nessuna immagine vera ha.
---
**Assoluto.** $\tfrac12|v-1|+\tfrac12|v|=\tfrac12$ per ogni $v$ fra $0$ e $1$: indifferente.
---
**Con le probabilità** la risposta è «metà e metà», e **estraendo** si ottiene un quadretto nitido, $0$ oppure $1$.
---
**La lezione.** La nitidezza torna quando il modello descrive una distribuzione e ne estrae un caso, al posto di darne la media.
:::

## Hai capito? {#domande}

::: domanda Funzione del collo di bottiglia
Che cosa costringe la clessidra a imparare qualcosa di utile, invece di copiare l'ingresso?
(x) La strettoia. | Con pochi numeri a disposizione sopravvive soltanto ciò che serve a distinguere gli esempi.
( ) Le etichette degli esempi. | Qui le etichette mancano: la risposta è l'ingresso.
( ) Il numero degli strati. | Una rete profonda senza strettoia può comunque copiare.
:::

::: domanda Codice lontano dai dati
Chiedi al disegnatore il codice $(9,-9)$, mentre tutti gli esempi stanno fra $-3$ e $3$. Che cosa ottieni?
( ) La cifra più vicina a quel punto. | Il disegnatore ignora gli esempi: calcola e basta.
(x) Un disegno qualunque, su cui nessuno ha mai controllato la rete. | La rete dà sempre un'uscita; lontano dagli esempi manca ogni garanzia.
( ) Un errore: il punto è fuori dalla mappa. | La funzione $g$ è definita ovunque.
:::

::: domanda Modello discriminativo e generazione
Un modello distingue perfettamente fotografie di gatti e di cani. Se ne può ricavare un generatore di gatti?
( ) Sì, invertendo la rete. | Moltissime immagini, quasi tutte nebbia, ricevono «gatto» con sicurezza alta.
( ) Sì, scegliendo l'immagine con la probabilità più alta. | Si ottengono spesso trame strane, che convincono solo la rete.
(x) No: conosce il confine fra le due classi, e ignora come sono fatte le immagini vere. | Per generare serve un modello di $P(x)$, molto più ricco di un confine.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una clessidra comprime un esempio in pochi numeri e lo rifà; il disegnatore, da solo, inventa.
- Codici vicini danno disegni simili, e fra due esempi si cammina.
- Per estrarre codici buoni li si spinge a disporsi come una campana, senza buchi.
- Generare chiede di sapere com'è fatto tutto il mondo degli esempi, molto più di un confine.
:::

**Dati**: E. Alpaydin, C. Kaynak, *Optical Recognition of Handwritten Digits*, UCI Machine Learning Repository, licenza CC BY 4.0.

**Prima di questa lezione**: [Neurone artificiale e approssimazione universale](unit:gradiente-e-retropropagazione-1); [Componenti principali e autovettori](unit:analisi-delle-componenti-principali-2).

**Dopo questa lezione**: [Apprendimento di una distribuzione](unit:modelli-generativi-2).

**Per approfondire**: D. Kingma, M. Welling, «Auto-Encoding Variational Bayes», 2013; G. Hinton, R. Salakhutdinov, «Reducing the Dimensionality of Data with Neural Networks», *Science*, 2006; S. Prince, *Understanding Deep Learning*, capitoli 14 e 17.
