---
unit: doppia-fenditura-e-ampiezze-1
titolo: Interferenza di singoli elettroni
sottotitolo: Ogni arrivo è un punto, la figura è di tutti
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Interferenza con un elettrone alla volta
A Bologna, nel $1974$, tre fisici mandano elettroni verso uno schermo attraverso un dispositivo che offre due strade. Il fascio è così debole che nel microscopio c'è un elettrone alla volta. Ognuno lascia un puntino. I primi puntini sembrano sparsi a caso. Dopo qualche migliaio compaiono strisce regolari, piene e vuote. Con chi si è messo d'accordo ciascun elettrone?
:::

Le strisce sono la firma delle onde: due onde che partono da due aperture vicine si rinforzano in certi posti e si annullano in altri. I puntini sono la firma delle particelle: un colpo solo, in un posto solo. Questa lezione tiene insieme le due cose, con una regola che regge tutta la galassia.

## L'idea in parole {#idea}

::: idea Un teatro che si riempie a file
In un teatro gli spettatori entrano uno per volta e si siedono al buio, senza vedersi. Di nessuno si può dire prima dove si siederà. A luci accese si scopre che certe file sono piene e altre vuote, sempre le stesse, ogni sera. Nessuno spettatore conosce la figura, eppure ciascuno rispetta la stessa tabella di probabilità.
:::

La tabella esiste già per il primo arrivato. È scritta nell'esperimento: quali aperture ci sono, quanto distano, a che velocità si viaggia. Gli arrivi la rendono visibile un punto alla volta, come i lanci di un dado rendono visibile che è truccato.

L'analogia ha due limiti.

- Chiudere una porta del teatro cambia poco la disposizione nelle file. Chiudere una fenditura riempie strisce che erano vuote.
- Uno spettatore è entrato da una porta precisa, anche se nessuno guardava. Per un elettrone questa frase, come vedremo, porta a previsioni sbagliate.

## L'esperimento guidato {#esperimento}

Le misure del laboratorio sono quelle di un esperimento del $2013$: due fenditure larghe $62$ nanometri, a $272$ nanometri una dall'altra, ed elettroni con lunghezza d'onda di $50$ picometri. Lo schermo sta a $24$ centimetri.

::: previsione Effetto di una seconda fenditura
In un punto a $22$ micrometri dal centro, con la sola fenditura sinistra aperta, arrivano $96$ elettroni al minuto. Con la sola destra ne arrivano altri $96$. Si aprono tutte e due. Quanti ne arrivano?
( ) $192$
( ) $96$
(x) Quasi nessuno.
( ) $384$
>>> esito
In quel punto le due strade si annullano. Aggiungere un modo per arrivarci ha tolto gli arrivi. Al centro accade l'opposto: con una fenditura ne arrivano $100$, con due $400$, il doppio della somma. In media sullo schermo il conto torna, perché ciò che manca nelle strisce vuote si trova in quelle piene.
:::

::: laboratorio fenditure
{"vista":"schermo","momento":1}
---
Avanza un passo alla volta: a quanti arrivi cominci a riconoscere le strisce? Poi chiudi una fenditura. Riaprila e avvicina le due fenditure: le strisce si stringono o si allargano?
:::

Con dieci arrivi si vede solo disordine. Con cinquemila la figura è netta, e nei sei micrometri attorno al primo punto buio, da una parte e dall'altra del centro, cadono $12$ elettroni in tutto. Con una fenditura sola, nelle stesse due zone, ne cadono $314$.

## Il formalismo {#formalismo}

Confrontiamo tre esperimenti con lo stesso apparato, ingrandito quanto serve.

| | sabbia | onde sull'acqua | elettroni |
|---|---|---|---|
| come arrivano | un granello alla volta | dappertutto insieme | uno alla volta, in un punto |
| con due aperture | la somma delle due figure | frange | frange, fatte di punti |
| che cosa si somma | le probabilità | le altezze dell'onda | le ampiezze |

::: definizione Ampiezza di arrivo
A ogni punto $x$ dello schermo e a ogni strada si associa un numero complesso, l'**ampiezza** di arrivare in $x$ per quella strada: $\psi_1(x)$ dalla prima fenditura, $\psi_2(x)$ dalla seconda. Se nulla registra la strada percorsa, la probabilità di arrivare vicino a $x$ è proporzionale a

$$P(x)=|\psi_1(x)+\psi_2(x)|^2.$$
:::

Con la sabbia varrebbe $P=P_1+P_2$, dove $P_1=|\psi_1|^2$ e $P_2=|\psi_2|^2$. La differenza fra le due regole è tutta nell'ordine: prima si somma, poi si eleva al quadrato.

Le due ampiezze hanno quasi la stessa grandezza e differiscono per la direzione nel piano complesso, cioè per la **fase**. La fase fa un giro completo ogni volta che la strada si allunga di una **lunghezza d'onda** $\lambda$. Louis de Broglie propose nel $1924$ quanto vale per qualunque particella di massa $m$ e velocità $v$:

$$\lambda=\frac h{m\,v},\qquad h\approx6{,}63\cdot10^{-34}\ \text{J s}.$$

::: lettura Dove cadono le strisce
{"w":440,"h":230,"items":[{"t":"circle","p":[28,110,9],"c":"force"},{"t":"text","p":[12,142],"s":"sorgente","size":14,"c":"muted","a":"start"},{"t":"line","p":[150,24,150,83],"c":"ax","w":5},{"t":"line","p":[150,95,150,125],"c":"ax","w":5},{"t":"line","p":[150,137,150,196],"c":"ax","w":5},{"t":"arrow","p":[38,107,146,90],"c":"accent","w":2,"parte":"u"},{"t":"arrow","p":[38,113,146,130],"c":"accent","w":2,"parte":"u"},{"t":"arrow","p":[155,89,312,66],"c":"accent","w":2,"parte":"u"},{"t":"arrow","p":[155,131,312,68],"c":"accent","w":2,"parte":"u"},{"t":"line","p":[130,89,130,131],"c":"force2","w":2,"parte":"d"},{"t":"text","p":[118,116],"s":"d","size":17,"c":"force2","i":true,"parte":"d"},{"t":"line","p":[316,24,316,196],"c":"ax","w":3},{"t":"line","p":[155,206,311,206],"c":"muted","w":1.4},{"t":"text","p":[233,222],"s":"L","size":16,"c":"muted","i":true},{"t":"poly","pts":[[323.3,24],[325.1,26],[327.6,28],[330.7,30],[334.0,32],[337.3,34],[340.2,36],[342.2,38],[343.1,40],[342.7,42],[340.8,44],[337.8,46],[333.9,48],[329.6,50],[325.8,52],[323.0,54],[322.0,56],[323.2,58],[326.8,60],[332.7,62],[340.6,64],[349.7,66],[359.0,68],[367.4,70],[374.0,72],[377.7,74],[378.0,76],[374.8,78],[368.3,80],[359.3,82],[349.0,84],[338.8,86],[330.0,88],[324.1,90],[322.0,92],[324.2,94],[330.7,96],[340.8,98],[353.4,100],[367.0,102],[380.0,104],[390.6,106],[397.6,108],[400.0,110],[397.6,112],[390.6,114],[380.0,116],[367.0,118],[353.4,120],[340.8,122],[330.7,124],[324.2,126],[322.0,128],[324.1,130],[330.0,132],[338.8,134],[349.0,136],[359.3,138],[368.3,140],[374.8,142],[378.0,144],[377.7,146],[374.0,148],[367.4,150],[359.0,152],[349.7,154],[340.6,156],[332.7,158],[326.8,160],[323.2,162],[322.0,164],[323.0,166],[325.8,168],[329.6,170],[333.9,172],[337.8,174],[340.8,176],[342.7,178],[343.1,180],[342.2,182],[340.2,184],[337.3,186],[334.0,188],[330.7,190],[327.6,192],[325.1,194],[323.3,196]],"c":"force","w":2.8,"parte":"p"},{"t":"line","p":[408,74,408,110],"c":"force3","w":2.2,"parte":"s"},{"t":"text","p":[422,97],"s":"s","size":17,"c":"force3","i":true,"parte":"s"},{"t":"line","p":[396,74,412,74],"c":"force3","w":1.4,"parte":"s"},{"t":"line","p":[402,110,412,110],"c":"force3","w":1.4,"parte":"s"}]}
---
$$\parte{s}{s}=\frac{\lambda\,L}{\parte{d}{d}}$$

Lo schermo è molto più lontano di quanto la figura possa mostrare: $L$ vale quasi un milione di volte $d$.
[u] le due strade : per arrivare in quel punto una è più lunga dell'altra
[d] $d$ : la distanza fra le fenditure, da centro a centro
[p] $P(x)$ : quanto è probabile arrivare a ogni altezza
[s] $s$ : la distanza fra due strisce piene vicine
:::

Con i numeri del laboratorio $s=\tfrac{50\ \text{pm}\cdot0{,}24\ \text{m}}{272\ \text{nm}}\approx 44\ \mu\text{m}$, meno dello spessore di un capello. Un'onda più lunga o due fenditure più vicine allargano la figura.

::: legge Informazione sulla strada e interferenza
Se qualcosa, dentro o fuori dall'apparato, conserva una traccia completa di quale fenditura è stata attraversata, le strisce spariscono e la probabilità torna a essere $P_1(x)+P_2(x)$. Una traccia incompleta le sbiadisce in proporzione.
:::

Conta che la traccia **esista**, anche se nessuno la legge. Il cursore «quanto si sa della strada» del laboratorio fa passare con continuità da una figura all'altra; la regola precisa arriva fra due lezioni.

::: approfondimento Realizzazioni sperimentali
Per decenni questo fu un esperimento mentale. Claus Jönsson, a Tubinga, vide nel $1961$ le frange di elettroni con vere fenditure. Pier Giorgio Merli, Gian Franco Missiroli e Giulio Pozzi, a Bologna, osservarono nel $1974$, e misero in un film, la figura che si forma con un elettrone alla volta; Akira Tonomura e colleghi ne registrarono nel $1989$ una sequenza diventata celebre. Entrambi usavano, al posto delle fenditure, un filo sottilissimo carico che divide il fascio in due. L'esperimento completo, con due fenditure da aprire e chiudere e gli arrivi contati uno per uno, è del $2013$.
:::

## Le dimostrazioni {#dimostrazione}

**La distanza fra le strisce.** Lo schermo è lontano $L$, molto più di $d$ e di $x$. Le due strade verso $x$ sono lunghe $\sqrt{L^2+(x-\tfrac d2)^2}$ e $\sqrt{L^2+(x+\tfrac d2)^2}$. Per $u$ piccolo rispetto a $L$ vale $\sqrt{L^2+u^2}\approx L+\tfrac{u^2}{2L}$, quindi la differenza è

$$\frac{(x+\frac d2)^2-(x-\frac d2)^2}{2L}=\frac{d\,x}L.$$

Le due strade si rinforzano quando la differenza è un numero intero di lunghezze d'onda: $x=k\,\tfrac{\lambda L}d$. Due posti vicini distano $\tfrac{\lambda L}d$. $\square$

**Il termine in più.** Scriviamo $\psi_1=\sqrt{P_1}\,e^{i\alpha}$ e $\psi_2=\sqrt{P_2}\,e^{i\beta}$, con $\varphi=\beta-\alpha$. Allora

$$|\psi_1+\psi_2|^2=P_1+P_2+2\sqrt{P_1P_2}\,\cos\varphi.$$

Con $P_1=P_2$ il totale va da $0$ a $4P_1$. L'ultimo termine è l'**interferenza**. Facendo la media su un giro completo di $\varphi$ si annulla: per questo il numero totale di arrivi è quello previsto con la sabbia. $\square$

**Perché «è passato da una delle due» non funziona.** Se ogni elettrone passasse da una fenditura precisa, e si comportasse come quando l'altra è chiusa, gli arrivi in $x$ sarebbero la somma di due gruppi, e quindi almeno tanti quanti ne arrivano con una fenditura sola. Nel primo punto buio ne arrivano molti meno. Una delle due ipotesi va lasciata cadere. $\square$

## Esempi svolti {#esempi}

::: esempio Lunghezza d'onda dalla tensione di accelerazione
Un elettrone, di massa $9{,}11\cdot10^{-31}\ \text{kg}$, viene accelerato con $600$ volt. Quanto corre e quale lunghezza d'onda ha?

**La velocità.** L'energia è $600\cdot1{,}6\cdot10^{-19}=9{,}6\cdot10^{-17}\ \text{J}$, e da $\tfrac12mv^2$ si ricava $v\approx1{,}45\cdot10^7\ \text{m/s}$, un ventesimo della velocità della luce.

**La lunghezza d'onda.** $\lambda=\tfrac{6{,}63\cdot10^{-34}}{9{,}11\cdot10^{-31}\cdot1{,}45\cdot10^7}\approx 5{,}0\cdot10^{-11}\ \text{m}$, cioè $50$ picometri.

**La lettura.** È la metà del diametro di un atomo di idrogeno. Per questo servono fenditure da nanotecnologia.
:::

::: esempio Tempo di volo e isolamento dell'elettrone
Con quella velocità, quanto impiega dalle fenditure allo schermo? Se ne parte uno al secondo, quanto distano due elettroni consecutivi?

**Il volo.** $\tfrac{0{,}24}{1{,}45\cdot10^7}\approx 1{,}7\cdot10^{-8}$ secondi, diciassette miliardesimi.

**La distanza.** In un secondo il primo percorrerebbe $14\,500$ chilometri. Quando parte il secondo, il primo è un segno sullo schermo da tempo.

**La lettura.** Le frange non possono nascere da urti fra elettroni. Ogni elettrone interferisce con le proprie strade.
:::

::: esempio Lunghezza d'onda di un corpo macroscopico
Una pallina da tennis di $58$ grammi va a $30$ metri al secondo verso due porte larghe, lontane un metro. Il muro sta a cento metri. Quanto distano le strisce?

**La lunghezza d'onda.** $\lambda=\tfrac{6{,}63\cdot10^{-34}}{0{,}058\cdot30}\approx 3{,}8\cdot10^{-34}\ \text{m}$.

**Le strisce.** $s=\tfrac{3{,}8\cdot10^{-34}\cdot100}1=3{,}8\cdot10^{-32}\ \text{m}$: miliardi di miliardi di volte più strette di un atomo.

**La lettura.** La regola è la stessa per tutti. Per la pallina la figura è troppo fitta per qualunque rivelatore, e la media fra pieni e vuoti riproduce la somma della sabbia. In più l'aria e la luce portano via ovunque la traccia della sua strada.
:::

```python Una figura che nasce dal numero
from math import cos, pi, sin
from random import Random

onda, d, larga, L = 50e-12, 272e-9, 62e-9, 0.24

def p(x):
    u = pi * larga * x / (onda * L)
    una = (sin(u) / u) ** 2 if u else 1
    return una * cos(pi * d * x / (onda * L)) ** 2

def arrivi(quanti, r):
    colonne = [0] * 21
    while quanti:
        x = r.uniform(-105e-6, 105e-6)
        if r.random() < p(x):
            colonne[int((x + 105e-6) / 10e-6)] += 1
            quanti -= 1
    return colonne

for n in (20, 200, 20000):
    c = arrivi(n, Random(4))
    print(f"{n:6}", "".join(" .:-=+*#%@"[min(9, 10 * v // max(c))] for v in c))
>>> uscita
    20 :+  +:@  #++    : +  
   200 .=: :=@. +@+ .#:. +=:
 20000 .=- .*%: +@+ :#*. ==.
```

Ogni carattere raccoglie gli arrivi di una fascia larga dieci micrometri. Con venti elettroni è rumore, con ventimila si contano le strisce. Fra le due righe la regola è rimasta uguale: è cambiato soltanto il numero.

## Gli errori tipici {#errori}

::: errore Divisione dell'elettrone in due parti
Nessuno ha mai trovato mezzo elettrone. Ogni rivelatore, sullo schermo o vicino a una fenditura, ne registra uno intero oppure zero. A dividersi sulle due strade sono le ampiezze, che servono a calcolare le probabilità.
:::

::: errore Frange attribuite agli urti fra elettroni
Se nascessero da elettroni che si disturbano a vicenda, sparirebbero mandandoli uno per volta. Restano identiche, e serve solo più pazienza.
:::

::: errore Osservazione confusa con la presenza di un osservatore
Le strisce sbiadiscono quando la strada lascia una traccia in qualcosa: una molecola di gas urtata, un fotone deviato, un rivelatore acceso. La coscienza di chi osserva non entra in nessuna formula.
:::

## Esercizi {#esercizi}

::: esercizio Distanza fra le fenditure per frange più larghe [base]
Con $\lambda=50\ \text{pm}$ e $L=0{,}24\ \text{m}$, a che distanza vanno messe le fenditure per avere strisce ogni $100\ \mu\text{m}$? E quanto diventano larghe le strisce se, con $d=272\ \text{nm}$, la lunghezza d'onda raddoppia?
>>> soluzione
**La distanza.** Da $s=\tfrac{\lambda L}d$ si ha $d=\tfrac{\lambda L}s=\tfrac{50\cdot10^{-12}\cdot0{,}24}{100\cdot10^{-6}}=1{,}2\cdot10^{-7}\ \text{m}$, cioè $120$ nanometri.
---
**L'onda raddoppiata.** $s$ è proporzionale a $\lambda$: da $44$ a $88$ micrometri.
:::

::: esercizio Somma di ampiezze e somma di probabilità [base]
In un punto le due strade hanno ampiezze $0{,}6$ e $-0{,}4$, in un'unità comoda. Quanto vale la probabilità, nella stessa scala, se la strada è ignota? E se è registrata? In un altro punto le ampiezze sono $0{,}6$ e $0{,}4$: rispondi di nuovo.
>>> soluzione
**Strada ignota.** $(0{,}6-0{,}4)^2=0{,}04$ nel primo punto, $(0{,}6+0{,}4)^2=1$ nel secondo.
---
**Strada registrata.** $0{,}36+0{,}16=0{,}52$ in tutti e due.
---
**La media** fra $0{,}04$ e $1$ è ancora $0{,}52$: l'interferenza sposta gli arrivi da un punto all'altro.
:::

::: esercizio Numero di elettroni per distinguere le frange [medio]
In una striscia piena cade il $3\%$ degli elettroni, in una vuota della stessa larghezza lo $0{,}3\%$. Quanti elettroni in tutto servono perché la differenza attesa superi cinque volte l'errore casuale del conteggio più grande?
>>> soluzione
**I conteggi.** Con $n$ elettroni se ne aspettano $0{,}03n$ e $0{,}003n$: la differenza è $0{,}027n$.
---
**L'errore.** Un conteggio di eventi rari oscilla circa della sua radice: $\sqrt{0{,}03n}$.
---
**La condizione.** $0{,}027n>5\sqrt{0{,}03n}$, cioè $\sqrt n>\tfrac{5\sqrt{0{,}03}}{0{,}027}\approx32$, e $n$ poco più di mille.
:::

::: esercizio Risoluzione del microscopio elettronico [medio]
Un microscopio accelera gli elettroni con una tensione $V$ molto maggiore. Trascurando la relatività, mostra che $\lambda$ è proporzionale a $\tfrac1{\sqrt V}$. Quanto vale a $60\,000$ volt, partendo dai $50$ picometri a $600$ volt? Perché conviene una lunghezza d'onda piccola?
>>> soluzione
**La dipendenza.** L'energia $eV=\tfrac12mv^2$ dà $v$ proporzionale a $\sqrt V$, e $\lambda=\tfrac h{mv}$ va come $\tfrac1{\sqrt V}$.
---
**Il valore.** La tensione è cento volte più grande, la lunghezza d'onda dieci volte più piccola: $5$ picometri. La relatività la corregge di qualche percento.
---
**L'utilità.** Un'onda allarga ogni dettaglio più piccolo di lei. Con la luce visibile, a $500$ nanometri, gli atomi restano invisibili.
:::

::: esercizio Contrasto con fenditure disuguali [avanzato]
Una fenditura lascia passare meno elettroni, e nel punto centrale $P_1=1$ e $P_2=\tfrac14$. Quanto valgono il massimo e il minimo della figura? Si chiama **nitidezza** il rapporto $V=\tfrac{P_{\max}-P_{\min}}{P_{\max}+P_{\min}}$: calcolala, e scrivila in generale con $P_1$ e $P_2$.
>>> soluzione
**Massimo e minimo.** Le ampiezze valgono $1$ e $\tfrac12$: $(1+\tfrac12)^2=\tfrac94$ e $(1-\tfrac12)^2=\tfrac14$.
---
**La nitidezza.** $V=\tfrac{9/4-1/4}{9/4+1/4}=\tfrac2{5/2}=0{,}8$.
---
**In generale.** $V=\tfrac{2\sqrt{P_1P_2}}{P_1+P_2}$, che vale $1$ solo se $P_1=P_2$. Una strada quattro volte meno battuta toglie appena un quinto della nitidezza.
:::

## Hai capito? {#domande}

::: domanda Indipendenza degli arrivi successivi
Novecentonovantanove elettroni hanno già disegnato le strisce. Che cosa cambia per il millesimo?
( ) Deve cadere dove mancano punti. | Sarebbe l'errore di chi aspetta un numero in ritardo al lotto.
(x) Nulla: ha la stessa tabella di probabilità del primo. | La figura era già scritta nell'apparato, prima del primo arrivo.
( ) È attirato dalle strisce più piene. | Gli arrivi precedenti non esercitano nessuna forza su di lui.
:::

::: domanda Chiusura di una fenditura in un minimo
In un punto dove con due fenditure non arriva nessuno, si chiude la fenditura destra. Che cosa accade lì?
(x) Cominciano ad arrivare elettroni. | Manca l'ampiezza che annullava l'altra.
( ) Arriva la metà degli elettroni del centro di prima. | Il paragone giusto è con la figura di una fenditura sola.
( ) Resta buio, perché passano meno elettroni. | Passano meno elettroni in tutto, e lì ne arrivano di più.
:::

::: domanda Traccia non osservata della strada
Vicino a una fenditura un gas viene urtato soltanto dagli elettroni che passano di lì. Nessuno controlla il gas. Che figura si forma?
( ) Strisce spostate di mezzo passo. | Uno spostamento verrebbe da una fase uguale per tutti, qui invece resta una traccia.
( ) Le strisce, perché nessuno ha guardato. | Le formule non chiedono se qualcuno guarda.
(x) Due macchie sovrapposte, senza strisce. | La traccia della strada esiste nel gas, e basta questo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Ogni elettrone arriva intero, in un punto che nessuno può prevedere; le strisce appartengono alla probabilità.
- A ogni strada si associa un'ampiezza. Se la strada resta ignota si sommano le ampiezze, poi si eleva al quadrato.
- Aprire una strada in più può togliere arrivi: è l'interferenza.
- Le strisce distano $\tfrac{\lambda L}d$, con $\lambda=\tfrac h{mv}$ per qualunque particella.
- Una traccia della strada, anche mai letta, cancella le strisce.
:::

**Prima di questa lezione**: [Interferenza e interferometri](unit:physics-28); [Complessi, aritmetica e polinomi](unit:math-p03).

**Dopo questa lezione**: [Somma delle ampiezze](unit:doppia-fenditura-e-ampiezze-2); [Ampiezze e interferenza](unit:qubit-1).

**Per approfondire**: R. Feynman, *La fisica di Feynman*, volume III, capitolo 1; P. G. Merli, G. F. Missiroli, G. Pozzi, «On the statistical aspect of electron interference phenomena», 1976; R. Bach e altri, «Controlled double-slit electron diffraction», 2013.
