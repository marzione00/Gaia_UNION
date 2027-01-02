---
unit: variabili-congiunte-4
titolo: Correlazione, causalità, confondimento
sottotitolo: Come due numeri possono andare insieme per la ragione sbagliata
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Confronto fra due cure per i calcoli renali
Due cure per i calcoli renali furono confrontate su settecento pazienti. La cura A riusciva di più nei calcoli piccoli, e anche in quelli grandi. Nel totale riusciva di più la cura B. Le cifre erano corrette. Quale cura scegliere?
:::

Il caso, pubblicato nel 1986, è un esempio reale di un paradosso che porta il nome di Edward Simpson. Le tabelle congiunte lo spiegano in poche righe, e mostrano perché una correlazione, anche fortissima, può indicare la direzione opposta a quella di una causa. Chi analizza dati incontra tre trappole ricorrenti: una terza variabile che muove le altre due, una selezione che crea legami dal nulla, un rumore che li nasconde.

## L'idea in parole {#idea}

::: idea Chi muove i fili
Quando due burattini si muovono insieme, tre spiegazioni sono possibili. Il primo tira il secondo; il secondo tira il primo; un burattinaio nascosto li muove entrambi. La correlazione registra il movimento comune e tace su chi lo produce. Per scoprirlo bisogna intervenire: bloccare un burattino e guardare se l'altro si ferma.
:::

I gelati e gli annegamenti crescono negli stessi mesi. Vietare i gelati lascerebbe il mare com'è: il burattinaio è l'estate.

L'analogia ha due limiti.

- Esiste una quarta possibilità, che il teatro ignora: il pubblico vede soltanto alcune scene. Se si osservano solo i casi selezionati, due grandezze indipendenti possono sembrare legate.
- Bloccare un burattino è facile, assegnare a caso una malattia o un reddito è impossibile o ingiusto. In quei casi si cercano confronti fra gruppi simili, con cautela.

## L'esperimento guidato {#esperimento}

::: previsione Paradosso di Simpson
La cura A riesce nel $93\%$ dei calcoli piccoli e nel $73\%$ dei grandi; la cura B nell'$87\%$ e nel $69\%$. Può B avere un totale migliore?
( ) No, è aritmeticamente impossibile.
(x) Sì, se B è stata usata soprattutto nei casi facili.
( ) Sì, ma soltanto con campioni piccoli.
( ) Sì, ma allora B è davvero migliore.
>>> esito
Il totale è una media pesata, e i pesi sono diversi. A fu usata su $87$ casi piccoli e $263$ grandi, B su $270$ piccoli e $80$ grandi. Le percentuali complessive sono $\tfrac{273}{350}=78\%$ per A e $\tfrac{289}{350}\approx 83\%$ per B: il confronto misura soprattutto quanto erano difficili i casi.
:::

::: laboratorio congiunte
{"righe":[0,1],"colonne":[0,1],"pesi":[[77,273],[61,289]]}
---
È la tabella complessiva: riga $0$ la cura A, riga $1$ la cura B; colonna $1$ i successi. Tocca una riga alla volta e leggi la probabilità di successo. Poi apri «Cambia i pesi delle caselle» e inserisci soltanto i calcoli piccoli: $6$ e $81$ per A, $36$ e $234$ per B.
:::

Nel totale il successo è $0{,}78$ per A e $0{,}8257$ per B, e la correlazione fra cura B e successo è positiva. Con i soli calcoli piccoli diventa $0{,}931$ contro $0{,}8667$: la correlazione cambia segno. Con i grandi, $192$ successi su $263$ e $55$ su $80$, vince ancora A. Chi deve scegliere conosce la dimensione del proprio calcolo, quindi legge la riga giusta: la cura A.

## Il formalismo {#formalismo}

::: definizione Confondente
$Z$ è un **confondente** per il legame fra $X$ e $Y$ se influenza sia $X$ sia $Y$. Dentro ogni valore di $Z$ il legame può essere diverso, o opposto, rispetto al totale.
:::

::: legge Aggiustamento per un confondente
Se $Z$ è l'unico confondente, l'effetto di fissare $X=x$ si calcola pesando ogni gruppo con la sua frequenza nella popolazione intera: $\sum_z P(Y=1\mid X=x,Z=z)\,P(Z=z)$.
:::

Nel totale ingenuo, invece, i pesi sono $P(Z=z\mid X=x)$: la composizione del gruppo che ha ricevuto quella cura. Qui sta tutta la differenza.

::: lettura Rifare la media con gli stessi pesi
{"w":440,"h":248,"items":[{"t":"line","p":[20,196,424,196],"c":"ax","w":1.6},{"t":"rect","vuoto":true,"p":[31.8,42.4,22.5,153.6],"c":"force","r":3,"parte":"p"},{"t":"text","p":[43,34.4],"s":"93%","size":14,"c":"force","parte":"p"},{"t":"text","p":[43,188],"s":"A","size":14,"c":"force"},{"t":"rect","vuoto":true,"p":[76.9,52.9,40.2,143.1],"c":"force2","r":3},{"t":"text","p":[97,44.9],"s":"87%","size":14,"c":"force2"},{"t":"text","p":[97,188],"s":"B","size":14,"c":"force2"},{"t":"text","p":[70,216],"s":"piccoli","size":14.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[153.2,75.5,39.5,120.5],"c":"force","r":3,"parte":"g"},{"t":"text","p":[173,67.5],"s":"73%","size":14,"c":"force","parte":"g"},{"t":"text","p":[173,188],"s":"A","size":14,"c":"force"},{"t":"rect","vuoto":true,"p":[216.1,82.5,21.8,113.5],"c":"force2","r":3},{"t":"text","p":[227,74.5],"s":"69%","size":14,"c":"force2"},{"t":"text","p":[227,188],"s":"B","size":14,"c":"force2"},{"t":"text","p":[200,216],"s":"grandi","size":14.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[283.0,67.3,48.0,128.7],"c":"force","r":3},{"t":"text","p":[307,59.3],"s":"78%","size":14,"c":"force"},{"t":"text","p":[307,188],"s":"A","size":14,"c":"force"},{"t":"rect","vuoto":true,"p":[337.0,59.7,48.0,136.3],"c":"force2","r":3},{"t":"text","p":[361,51.7],"s":"83%","size":14,"c":"force2"},{"t":"text","p":[361,188],"s":"B","size":14,"c":"force2"},{"t":"text","p":[334,216],"s":"totale","size":14.5,"c":"muted"},{"t":"text","p":[222,238],"s":"la larghezza è il numero di pazienti","size":13.5,"c":"muted"}]}
---
$$\begin{aligned}\text{A: }&\parte{p}{0{,}931}\cdot\parte{w}{0{,}51}+\parte{g}{0{,}730}\cdot\parte{w}{0{,}49}\approx 0{,}83\\ \text{B: }&0{,}867\cdot 0{,}51+0{,}688\cdot 0{,}49\approx 0{,}78\end{aligned}$$

[p] $0{,}931$ : il successo di A nei calcoli piccoli
[g] $0{,}730$ : il successo di A nei calcoli grandi
[w] $0{,}51,\ 0{,}49$ : le quote di calcoli piccoli e grandi fra tutti i pazienti, uguali per le due cure
:::

Il modo migliore di eliminare i confondenti, noti e ignoti, è l'assegnazione a caso. Se una moneta decide chi riceve la cura, i due gruppi hanno in media la stessa composizione, e il confronto dei totali è onesto. È il principio degli studi clinici controllati e delle prove A/B sui siti web.

| Trappola | Che cosa accade | Rimedio |
|---|---|---|
| confondente | $Z$ muove $X$ e $Y$ | separare i gruppi, o assegnare a caso |
| selezione | si osservano solo certe combinazioni di $X$ e $Y$ | chiedersi chi manca nei dati |
| rumore di misura | la correlazione osservata è più debole di quella vera | misurare meglio, o ripetere |
| molte prove | fra mille coppie alcune sembrano legate | verificare su dati nuovi |

::: legge Attenuazione
Se si osserva $X'=X+\varepsilon$, con rumore indipendente di varianza $\sigma_\varepsilon^2$, allora $\rho(X',Y)=\rho(X,Y)\,\sqrt{\dfrac{\sigma_X^2}{\sigma_X^2+\sigma_\varepsilon^2}}$.
:::

::: approfondimento Paradosso di Berkson
Nel 1946 Joseph Berkson notò che fra i ricoverati di un ospedale due malattie indipendenti possono apparire legate. Per essere ricoverati basta averne una: chi è in ospedale senza la prima ha quasi certamente la seconda, e ne nasce una correlazione negativa. La porta d'ingresso seleziona, e la selezione produce il legame. Lo stesso accade fra talento e fortuna in chi ha avuto successo, fra bellezza e bravura degli attori famosi, fra velocità e precisione dei programmi che si continuano a usare. Fuori dalla porta il legame svanisce. Prima di interpretare una correlazione conviene chiedersi come quei dati sono arrivati sul tavolo.
:::

## Le dimostrazioni {#dimostrazione}

**Il paradosso richiede pesi diversi.** Siano $a_z=P(Y=1\mid A,z)$ e $b_z$ lo stesso per B, con $a_z>b_z$ in ogni gruppo. Con gli stessi pesi $w_z$ si ha $\sum_zw_za_z-\sum_zw_zb_z=\sum_zw_z(a_z-b_z)>0$. Se il totale si rovescia, i pesi delle due cure sono diversi, e la composizione dei gruppi dipende dalla cura. $\square$

**L'attenuazione.** $\operatorname{Cov}(X+\varepsilon,Y)=\operatorname{Cov}(X,Y)$, perché il rumore è indipendente da $Y$. La varianza invece cresce a $\sigma_X^2+\sigma_\varepsilon^2$. Dividendo, $\rho(X',Y)=\tfrac{\operatorname{Cov}(X,Y)}{\sigma_Y\sqrt{\sigma_X^2+\sigma_\varepsilon^2}}=\rho(X,Y)\tfrac{\sigma_X}{\sqrt{\sigma_X^2+\sigma_\varepsilon^2}}$. $\square$

**Un confondente solo.** Se $X=aZ+\varepsilon_1$ e $Y=bZ+\varepsilon_2$, con rumori indipendenti, allora $\operatorname{Cov}(X,Y)=ab\operatorname{Var}(Z)$, diversa da zero benché nessuna delle due agisca sull'altra. Fissato $Z$, restano i soli rumori e la covarianza sparisce. $\square$

## Esempi svolti {#esempi}

::: esempio Mortalità e gravità dei pazienti
Un ospedale grande ha una mortalità del $3\%$, uno piccolo del $2\%$. Nel grande $600$ pazienti su mille sono gravi, con mortalità $4{,}5\%$, e gli altri hanno mortalità $0{,}75\%$; nel piccolo i gravi sono $100$ su mille, con mortalità $6{,}5\%$, e gli altri hanno mortalità $1{,}5\%$. Quale è più sicuro?

**I totali.** Grande: $27+3=30$ su mille. Piccolo: $6{,}5+13{,}5=20$ su mille.

**Il confronto giusto.** Per un paziente grave $4{,}5\%$ contro $6{,}5\%$; per uno lieve $0{,}75\%$ contro $1{,}5\%$. Il grande è più sicuro per tutti.

**La lettura.** Una classifica fatta sui totali premierebbe chi cura casi facili, e spingerebbe gli ospedali a evitare quelli gravi.
:::

::: esempio Attenuazione dovuta al rumore di misura
Le ore di sonno e la prontezza dei riflessi hanno correlazione $0{,}6$. Il sonno viene misurato con un questionario impreciso: l'errore ha la stessa varianza della grandezza. Quale correlazione si osserva?

**Il fattore.** $\sqrt{\tfrac{1}{1+1}}\approx 0{,}707$.

**La correlazione.** $0{,}6\cdot 0{,}707\approx 0{,}42$; la varianza spiegata scende dal $36\%$ al $18\%$.

**Il rimedio.** Con la media di quattro misure indipendenti la varianza dell'errore scende a un quarto, e la correlazione osservata risale a $0{,}6\sqrt{0{,}8}\approx 0{,}54$.
:::

::: esempio Correlazioni spurie in confronti multipli
Si confrontano mille coppie di grandezze che nella realtà si ignorano, e si chiama «interessante» ogni coppia con un legame così forte che per caso capiterebbe una volta su cento. Quante ne risultano?

**La media.** $1000\cdot 0{,}01=10$ scoperte, tutte false.

**Almeno una.** $1-0{,}99^{1000}\approx 0{,}99996$: praticamente certo.

**Il rimedio.** Ripetere la verifica delle dieci su dati nuovi: ne sopravvive in media una ogni dieci serie di questo tipo.
:::

Il programma estrae talento e fortuna indipendenti e guarda soltanto chi ha una somma alta.

```python Una selezione crea un legame
import random

def correlazione(coppie):
    n = len(coppie)
    mx = sum(x for x, _ in coppie) / n
    my = sum(y for _, y in coppie) / n
    c = sum((x - mx) * (y - my) for x, y in coppie)
    vx = sum((x - mx) ** 2 for x, _ in coppie)
    vy = sum((y - my) ** 2 for _, y in coppie)
    return c / (vx * vy) ** 0.5

random.seed(4)
tutti = [(random.gauss(0, 1), random.gauss(0, 1)) for _ in range(100_000)]
famosi = [(x, y) for x, y in tutti if x + y > 2]
print("tutti: ", len(tutti), abs(round(correlazione(tutti), 1)))
print("famosi:", round(len(famosi) / 1000), "%", round(correlazione(famosi), 1))
>>> uscita
tutti:  100000 0.0
famosi: 8 % -0.7
```

Nella popolazione il legame è nullo. Fra i famosi chi ha poco talento ha avuto molta fortuna, e la correlazione è fortemente negativa.

## Gli errori tipici {#errori}

::: errore Stratificazione per una conseguenza
Separare per $Z$ aiuta se $Z$ è una causa comune. Se $Z$ è una conseguenza di $X$ e di $Y$, come il ricovero, separare crea il legame che si voleva evitare. La scelta dipende da come funziona il fenomeno, e i soli numeri la lasciano aperta.
:::

::: errore Correlazione confusa con grandezza dell'effetto
Una correlazione di $0{,}95$ può accompagnare un effetto minuscolo, misurato con grande precisione. La grandezza sta nella pendenza della retta.
:::

::: errore Assenza di causa dedotta da una correlazione debole
Il rumore di misura la abbassa, e un effetto forte in pochi casi si diluisce nella media.
:::

## Esercizi {#esercizi}

::: esercizio Individuazione di una causa comune [base]
Proponi una causa comune plausibile per ciascuna coppia. (a) Numero di pompieri accorsi e danni dell'incendio. (b) Misura delle scarpe dei bambini e bravura nella lettura. (c) Numero di cicogne e di nascite nelle regioni d'Europa.
>>> soluzione
**(a)** La grandezza dell'incendio.
---
**(b)** L'età.
---
**(c)** L'estensione della regione, e la vita in campagna: territori grandi hanno più di tutto.
:::

::: esercizio Standardizzazione di un confronto [base]
Il metodo A riesce in $18$ casi facili su $20$ e in $40$ difficili su $80$; B in $64$ facili su $80$ e in $8$ difficili su $20$. Confronta i totali e i singoli gruppi, poi ricalcola con pesi uguali per facili e difficili.
>>> soluzione
**I totali.** A: $58\%$. B: $72\%$.
---
**I gruppi.** Facili $90\%$ contro $80\%$; difficili $50\%$ contro $40\%$: A vince in entrambi.
---
**Con pesi uguali.** A $70\%$, B $60\%$.
:::

::: esercizio Correlazione prodotta da un confondente [medio]
$Z$, $\varepsilon_1$, $\varepsilon_2$ sono indipendenti con varianza $1$; $X=Z+\varepsilon_1$ e $Y=Z+\varepsilon_2$. Quanto vale la correlazione fra $X$ e $Y$? E con $X=2Z+\varepsilon_1$?
>>> soluzione
**Il primo caso.** Covarianza $1$, varianze $2$ e $2$: $\rho=\tfrac12$.
---
**Il secondo.** Covarianza $2$, varianze $5$ e $2$: $\tfrac2{\sqrt{10}}\approx 0{,}63$.
---
**La lettura.** Una correlazione notevole, e nessuna delle due agisce sull'altra.
:::

::: esercizio Correlazione indotta dalla selezione [medio]
Due malattie indipendenti colpiscono ciascuna il $10\%$ delle persone. È ricoverato chi ne ha almeno una. Fra i ricoverati, quanto è probabile avere la seconda per chi ha la prima? E per chi è senza la prima?
>>> soluzione
**Chi ha la prima.** È ricoverato comunque: la seconda ha probabilità $10\%$.
---
**Chi è senza la prima.** È in ospedale soltanto se ha la seconda: $100\%$.
---
**La conclusione.** Dentro l'ospedale la prima malattia sembra proteggere dalla seconda. Fuori sono indipendenti.
:::

::: esercizio Costruzione di un'inversione di Simpson [avanzato]
Nei casi facili A riesce con probabilità $0{,}9$ e B con $0{,}8$; nei difficili $0{,}5$ e $0{,}4$. Sia $f$ la quota di casi facili trattati con A e $g$ quella con B. Per quali $f$ e $g$ il totale di B supera quello di A?
>>> soluzione
**I totali.** A: $0{,}5+0{,}4f$. B: $0{,}4+0{,}4g$.
---
**La condizione.** $0{,}4g>0{,}1+0{,}4f$, cioè $g-f>0{,}25$.
---
**In generale.** Il ribaltamento chiede uno sbilanciamento nella composizione maggiore del vantaggio della cura diviso per la differenza di difficoltà fra i gruppi: $\tfrac{0{,}1}{0{,}4}$.
---
**L'uso.** Se si stima quanto può essere sbilanciato un confondente ignoto, si capisce se basta a spiegare l'effetto osservato.
:::

## Hai capito? {#domande}

::: domanda Funzione dell'assegnazione casuale
In uno studio la cura viene assegnata lanciando una moneta. Perché?
( ) Per avere due gruppi della stessa grandezza. | La grandezza uguale si può ottenere anche scegliendo; il caso serve a qualcos'altro.
(x) Per rendere simile la composizione dei gruppi, anche per ciò che nessuno ha misurato. | Il caso ignora ogni caratteristica dei pazienti, e così spezza i legami con i confondenti.
( ) Per escludere che il risultato sia dovuto al caso. | Le oscillazioni casuali restano, e si valutano con la statistica.
:::

::: domanda Condizionamento su un effetto comune
Fra i laureati di un corso molto selettivo chi ha studiato meno risulta più dotato. Nella popolazione i due tratti sono indipendenti. La spiegazione?
( ) Studiare riduce il talento. | Il legame nasce dalla selezione, e fuori dal corso manca.
( ) Il talento fa passare la voglia di studiare. | È possibile, e i dati si spiegano anche senza.
(x) Si laurea chi ha abbastanza dell'uno o dell'altro. | Fra i selezionati, poco studio rivela molto talento.
:::

::: domanda Effetto del rumore sulla correlazione
Uno strumento rumoroso misura $X$. Rispetto alla correlazione vera, in media quella osservata è:
(x) Più vicina a zero. | Il rumore aumenta la varianza di $X$ e lascia uguale la covarianza.
( ) Più grande. | Un rumore indipendente da $Y$ aggiunge soltanto dispersione.
( ) Uguale: gli errori si compensano. | Si compensano nella media di $X$, mentre la varianza cresce.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un totale può rovesciare il verdetto di tutti i suoi gruppi, se la composizione è diversa.
- Per una causa comune si confronta a parità di condizioni, o si assegna a caso.
- La selezione crea legami, il rumore di misura li indebolisce.
- La correlazione è un indizio da interpretare con un'idea di come i dati sono nati.
:::

**Prima di questa lezione**: [Somme, previsione, media condizionata](unit:variabili-congiunte-3).

**Dopo questa lezione**: [Stabilità della media campionaria](unit:teoremi-limite-1).

**Per approfondire**: J. Pearl e D. Mackenzie, *The Book of Why*; C. R. Charig e altri, «Comparison of treatment of renal calculi», *British Medical Journal*, 1986, da cui vengono i dati sui calcoli.
