---
unit: alberi-ed-ensemble-1
titolo: Alberi di decisione
sottotitolo: Un modello che si legge come una serie di domande
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Domande binarie e numero di casi
Qualcuno pensa a un oggetto. Tu puoi fare venti domande a cui si risponde sì o no. Se scegli bene, venti bastano per distinguere più di un milione di oggetti. Si può fare lo stesso gioco con un fiore, un paziente, una richiesta di prestito?
:::

Il risultato è un **albero di decisione**: si parte dalla radice, ogni risposta sceglie un ramo, e in fondo c'è una foglia con la conclusione. Il suo pregio è che una persona può leggerlo, e dire dove è in disaccordo.

## L'idea in parole {#idea}

::: idea Il triage al pronto soccorso
All'ingresso di un pronto soccorso un infermiere fa poche domande, sempre in ordine. Respira? È cosciente? Sanguina? Ogni risposta decide la domanda seguente, e dopo tre o quattro si assegna un colore. Nessuno calcola una somma pesata di venti misure: servono domande nette, una alla volta.
:::

L'analogia ha due limiti.

- Le domande del triage le hanno scritte medici con un motivo. Quelle di un albero le sceglie un calcolo, e possono andare bene sui dati per ragioni sbagliate.
- Il triage è stabile. Un albero cresciuto su dati appena diversi può cominciare da un'altra domanda.

## L'esperimento guidato {#esperimento}

::: previsione Albero con una sola suddivisione
Per separare i cento petali, il calcolo sceglie una domanda sola: «la larghezza supera $1{,}75$ cm?». Quanti fiori finiscono dalla parte sbagliata?
( ) Circa quaranta.
( ) Circa venti.
(x) Sei.
( ) Nessuno.
>>> esito
Cinque *virginica* con il petalo stretto e una *versicolor* con il petalo largo. È lo stesso risultato della regressione logistica con due misure, ottenuto con una soglia che si può ricordare a memoria.
:::

::: laboratorio alberi
{"vista":"albero"}
---
Alza il numero di domande in fila e guarda insieme l'albero e le regioni. Tocca un punto per seguire la sua strada. Quando le domande in più smettono di servire?
:::

Con tre domande in fila gli errori sui fiori visti scendono a due. Lasciando fuori un fiore alla volta e ricostruendo l'albero, ne sbaglia nove invece dei sette dell'albero con una domanda sola.

## Il formalismo {#formalismo}

::: lettura Albero di decisione
{"w":432,"h":204,"items":[{"t":"line","p":[132,34,90,92],"c":"muted","w":2},{"t":"line","p":[132,34,192,92],"c":"muted","w":2},{"t":"line","p":[90,92,54,150],"c":"muted","w":2},{"t":"line","p":[90,92,126,150],"c":"muted","w":2},{"t":"circle","p":[132,34,5],"c":"ax"},{"t":"circle","p":[90,92,5],"c":"ax"},{"t":"text","p":[132,20],"s":"larghezza ≤ 1,75 ?","size":14.5,"c":"ax"},{"t":"text","p":[84,74],"s":"lunghezza","size":14.5,"c":"ax","a":"end"},{"t":"text","p":[78,92],"s":"≤ 4,95 ?","size":14.5,"c":"ax","a":"end"},{"t":"circle","p":[54,150,11],"c":"force","parte":"c"},{"t":"text","p":[54,180],"s":"47:1","size":14.5,"c":"force","parte":"c"},{"t":"circle","p":[126,150,11],"c":"force2","parte":"c"},{"t":"text","p":[126,180],"s":"2:4","size":14.5,"c":"force2","parte":"c"},{"t":"circle","p":[192,92,11],"c":"force2","parte":"c"},{"t":"text","p":[192,122],"s":"1:45","size":14.5,"c":"force2","parte":"c"},{"t":"rect","vuoto":true,"p":[252,99.5,83.9,76.5],"c":"force","r":1,"parte":"r"},{"t":"rect","vuoto":true,"p":[335.9,99.5,88.1,76.5],"c":"force2","r":1,"parte":"r"},{"t":"rect","vuoto":true,"p":[252,23.0,172,76.5],"c":"force2","r":1,"parte":"r"},{"t":"circle","p":[325.1,131.0,4],"c":"force"},{"t":"circle","p":[316.5,122.0,4],"c":"force"},{"t":"circle","p":[264.9,167.0,4],"c":"force"},{"t":"circle","p":[295.0,140.0,4],"c":"force"},{"t":"circle","p":[290.7,158.0,4],"c":"force"},{"t":"circle","p":[312.2,149.0,4],"c":"force"},{"t":"circle","p":[342.3,113.0,4],"c":"force"},{"t":"circle","p":[338.0,122.0,4],"c":"force2"},{"t":"circle","p":[363.8,131.0,4],"c":"force2"},{"t":"circle","p":[372.4,113.0,4],"c":"force2"},{"t":"circle","p":[381.0,32.0,4],"c":"force2"},{"t":"circle","p":[376.7,68.0,4],"c":"force2"},{"t":"circle","p":[363.8,95.0,4],"c":"force2"},{"t":"circle","p":[406.8,68.0,4],"c":"force2"},{"t":"circle","p":[342.3,41.0,4],"c":"force2"},{"t":"circle","p":[359.5,68.0,4],"c":"force2"},{"t":"circle","p":[329.4,95.0,4],"c":"force"},{"t":"circle","p":[333.7,95.0,4],"c":"force2"},{"t":"text","p":[338,196],"s":"lunghezza","size":14,"c":"muted"},{"t":"text","p":[338,14],"s":"larghezza ↑","size":14,"c":"muted"}]}
---
Due domande e tre foglie: lo stesso albero disegnato come percorso e come mappa. Sotto ogni foglia, quante *versicolor* e quante *virginica* contiene.

$$f(x)=\sum_{m=1}^{M}\parte{c}{c_m}\,\parte{r}{[x\in R_m]}$$

[c] risposta della foglia : la classe più frequente fra i suoi dati, oppure la loro media se si prevede un numero
[r] regione : il rettangolo dei punti che danno le stesse risposte, e quindi arrivano alla stessa foglia
:::

Ogni nodo interno chiede «$x_j\le s$?». Una domanda così taglia lo spazio con un piano perpendicolare a un asse, quindi le foglie sono rettangoli, o scatole con più misure. Insieme coprono tutto lo spazio senza sovrapporsi.

**Quanto è grande.** Con $d$ domande in fila le foglie sono al massimo $2^d$. Per isolare $M$ oggetti ne servono almeno $\log_2M$: venti domande bastano per $2^{20}=1\,048\,576$. Un albero su dati veri è di solito sbilanciato, con rami lunghi dove le classi si mescolano.

::: legge Invarianza per trasformazioni crescenti
Se si sostituisce una misura $x_j$ con $g(x_j)$, dove $g$ è crescente, l'albero che si ottiene divide i dati nello stesso modo. Centimetri o pollici, valori o logaritmi danno lo stesso albero.
:::

**Quando fermarsi.** Facendo domande a oltranza si arriva a foglie con un solo esempio, e l'errore sui dati visti va a zero. Fermarsi presto è rischioso, perché una domanda inutile può prepararne una ottima. Conviene crescere un albero grande e poi **potarlo**. A ogni foglia si assegna un prezzo $\alpha$, e si cerca il sottoalbero che rende minimo

$$\text{errori}(T)+\alpha\,|T|,$$

dove $|T|$ è il numero di foglie. Al crescere di $\alpha$ si ottiene una fila di alberi sempre più piccoli, uno dentro l'altro. Quale tenere lo decide la validazione incrociata.

| domande in fila | foglie | errori sui visti | errori lasciando fuori uno |
|---|---|---|---|
| $1$ | $2$ | $6$ | $7$ |
| $2$ | $4$ | $4$ | $8$ |
| $3$ | $6$ | $2$ | $9$ |
| senza limite | $7$ | $1$ | $9$ |

Un errore resta anche senza limite: due fiori con le stesse misure appartengono a specie diverse, e nessuna domanda li separa.

::: approfondimento Origine degli alberi CART
Nel $1984$ Leo Breiman, Jerome Friedman, Richard Olshen e Charles Stone pubblicarono il libro che ha dato forma al metodo, *Classification and Regression Trees*. Si apre con un ospedale di San Diego, dove per ogni paziente colpito da infarto si raccoglievano diciannove misure nelle prime ventiquattro ore. L'albero ne usa tre: la pressione più bassa registrata, l'età, un segno nel ritmo del cuore. Con quelle separa i pazienti ad alto rischio. L'idea era più antica: già nel $1963$ James Morgan e John Sonquist dividevano così le famiglie nei sondaggi sociali.
:::

## Le dimostrazioni {#dimostrazione}

**Le foglie sono al massimo $2^d$.** Con $d=0$ c'è una foglia sola. Una domanda in più in fila sostituisce ogni foglia con due al massimo, quindi il limite raddoppia. $\square$

**Le unità.** Una soglia fra due valori consecutivi $a<b$ manda da una parte i dati con $x_j\le a$. Se $g$ è crescente, $x_j\le a$ equivale a $g(x_j)\le g(a)$: le divisioni possibili dei dati sono le stesse, e qualunque criterio basato sui conteggi sceglie la stessa. $\square$

**Il prezzo di un ramo.** Sia $T_t$ il ramo sotto il nodo $t$, con $|T_t|$ foglie, e sia $R(t)$ l'errore se il ramo diventa una foglia. Tenerlo costa $R(T_t)+\alpha|T_t|$, tagliarlo $R(t)+\alpha$. Il taglio conviene quando

$$\alpha\ \ge\ g(t)=\frac{R(t)-R(T_t)}{|T_t|-1}.$$

Alzando $\alpha$ da zero, il primo ramo a cadere è quello con $g(t)$ più piccolo. Si ricalcola e si continua: ecco la fila di alberi, trovata senza provare tutti i sottoalberi. $\square$

## Esempi svolti {#esempi}

::: esempio Lettura di un albero di decisione
Prima domanda: larghezza $\le1{,}75$? Se sì: lunghezza $\le4{,}95$? Se sì, *versicolor* ($47$ su $48$); se no, *virginica* ($4$ su $6$). Se la prima risposta è no: *virginica* ($45$ su $46$). Che cosa dice di $(5{,}0;\,1{,}7)$ e di $(4{,}5;\,1{,}5)$?

**Il primo.** Stretto, lungo: *virginica*, con una foglia piccola e mescolata. La fiducia è $\tfrac46\approx 67\%$.

**Il secondo.** Stretto, corto: *versicolor*, $98\%$.

**La lettura.** Le quote di una foglia sono le sue probabilità. Con sei esempi valgono poco, e conviene dirlo.
:::

::: esempio Potatura di un albero
L'albero senza limiti ha sette foglie e un errore. Togliendo i rami uno alla volta si passa a $6$ foglie con $1$ errore, $3$ con $4$, $2$ con $6$, $1$ con $50$. A quali prezzi avvengono i passaggi?

**Il conto.** $\tfrac{1-1}{1}=0$; $\tfrac{4-1}{6-3}=1$; $\tfrac{6-4}{1}=2$; $\tfrac{50-6}{1}=44$.

**La lettura.** Fra $2$ e $44$ vince sempre l'albero con una domanda. Un intervallo così largo segnala che la prima domanda conta e le altre poco.
:::

::: esempio Frontiera obliqua approssimata a gradini
Nel quadrato di lato uno la classe è «alta» se $x+y>1$. Quanta area sbaglia un albero con una domanda? E con $k$ strisce verticali uguali, ognuna con la sua soglia su $y$?

**Una domanda.** $x\le\tfrac12$: restano due triangoli di area $\tfrac18$, in tutto $\tfrac14$.

**Le strisce.** In ognuna, larga $\tfrac1k$, la soglia a metà lascia due triangolini di base e altezza $\tfrac1{2k}$: in tutto $k\cdot2\cdot\tfrac1{8k^2}=\tfrac1{4k}$.

**La lettura.** Per dimezzare l'errore servono il doppio delle foglie. Con la colonna $x+y$ basta una domanda sola.
:::

```python Un albero scritto come coppie
albero = ("larghezza", 1.75,
          ("lunghezza", 4.95, "versicolor", "virginica"),
          "virginica")

def rispondi(nodo, fiore):
    while isinstance(nodo, tuple):
        misura, soglia, si, no = nodo
        nodo = si if fiore[misura] <= soglia else no
    return nodo

def regole(nodo, finora=()):
    if not isinstance(nodo, tuple):
        print("; ".join(finora), "->", nodo)
        return
    misura, soglia, si, no = nodo
    regole(si, finora + (f"{misura} <= {soglia}",))
    regole(no, finora + (f"{misura} > {soglia}",))

regole(albero)
for l, w in ((5.0, 1.7), (4.5, 1.5), (4.8, 1.8)):
    print(l, w, rispondi(albero, {"lunghezza": l, "larghezza": w}))
>>> uscita
larghezza <= 1.75; lunghezza <= 4.95 -> versicolor
larghezza <= 1.75; lunghezza > 4.95 -> virginica
larghezza > 1.75 -> virginica
5.0 1.7 virginica
4.5 1.5 versicolor
4.8 1.8 virginica
```

Ogni foglia si traduce in una regola «se, e se, allora». È il motivo per cui un albero piccolo si può discutere con chi conosce il problema.

## Gli errori tipici {#errori}

::: errore Prima suddivisione letta come causa
La domanda in cima è quella che divide meglio questi dati. Può essere il riflesso di un'altra grandezza che nessuno ha misurato, e cambiare il suo valore può lasciare tutto come prima.
:::

::: errore Variabile esclusa creduta irrilevante
Se due misure dicono quasi la stessa cosa, l'albero ne usa una e l'altra sparisce. Togliendo la prima, la seconda prende il suo posto e il risultato cambia poco.
:::

::: errore Errore nullo sui dati di addestramento
Un albero senza limiti arriva quasi sempre a zero errori sui dati con cui è cresciuto, anche se le classi sono state assegnate a sorte. Quel numero descrive la sua memoria.
:::

## Esercizi {#esercizi}

::: esercizio Classificazione con un albero [base]
Un albero chiede: temperatura $>38$? Se no, «a casa». Se sì: tosse? Se sì «visita», se no «esami». Quante regioni ci sono? Che cosa si dice a chi ha $38{,}5$ senza tosse, e a chi ha $37$ con tosse?
>>> soluzione
**Le regioni** sono tre, quante le foglie.
---
**Le risposte.** «Esami» al primo. «A casa» al secondo: della tosse, sotto i $38$ gradi, l'albero non chiede.
:::

::: esercizio Numero minimo di domande [base]
Quante domande sì o no servono, al minimo, per distinguere $100$ oggetti? E le parole di un dizionario di $60\,000$ voci? Con quante foglie si ferma un albero con otto domande in fila?
>>> soluzione
**Cento.** $2^6=64<100\le128=2^7$: sette.
---
**Il dizionario.** $2^{15}=32\,768$ e $2^{16}=65\,536$: sedici. **Otto domande.** Al massimo $256$ foglie.
:::

::: esercizio Costo di complessità di un ramo [medio]
Un nodo con $30$ errori, se diventa foglia, ha sotto di sé un ramo con $4$ foglie e $18$ errori. Un altro ne ha $12$ da foglia, e un ramo con $2$ foglie e $9$ errori. Quale si pota per primo? A quale prezzo cadono entrambi?
>>> soluzione
**I prezzi.** $\tfrac{30-18}{3}=4$ e $\tfrac{12-9}{1}=3$.
---
**L'ordine.** Prima il secondo, a $\alpha=3$. Da $\alpha=4$ in poi cadono entrambi.
:::

::: esercizio Albero di regressione [medio]
Cinque case hanno superficie $50$, $60$, $80$, $120$, $150$ metri quadri e prezzo $100$, $110$, $150$, $240$, $260$ migliaia di euro. Con una sola domanda, quale soglia rende minima la somma dei quadrati degli scarti dentro le due foglie: $70$ oppure $100$? Che cosa risponde l'albero per una casa di $300$ metri quadri?
>>> soluzione
**Settanta.** Medie $105$ e $216{,}7$: scarti $50$ e $6866{,}7$, in tutto circa $6917$.
---
**Cento.** Medie $120$ e $250$: scarti $1400$ e $200$, in tutto $1600$. Vince $100$.
---
**Trecento metri.** L'albero risponde $250$, come per una casa di $121$: fuori dai dati la sua previsione è piatta.
:::

::: esercizio Numero di foglie per classi casuali [avanzato]
Hai $n$ punti, tutti con valori diversi della prima misura, e classi assegnate a sorte. Mostra che esiste un albero senza errori con al massimo $n$ foglie, e che il numero di domande in fila può essere ridotto a $\lceil\log_2n\rceil$. Quante divisioni diverse può scegliere la prima domanda, con $p$ misure?
>>> soluzione
**Senza errori.** Si ordinano i punti e si mette una soglia fra ogni coppia di vicini: $n-1$ domande, $n$ foglie con un punto ciascuna.
---
**In poche domande.** Si taglia sempre a metà. Dopo $d$ domande in ogni regione restano al massimo $\lceil n/2^d\rceil$ punti, uno solo quando $2^d\ge n$.
---
**Le prime domande.** Ogni misura con valori tutti diversi offre $n-1$ divisioni: al massimo $p(n-1)$.
:::

## Hai capito? {#domande}

::: domanda Invarianza rispetto alle unità
Prima di far crescere un albero, un collega divide ogni misura per il suo scarto quadratico. Che cosa cambia?
( ) L'albero migliora, perché le misure diventano confrontabili. | Succede con i vicini. Qui ogni domanda riguarda una misura sola.
( ) La prima domanda, che passa alla misura più grande. | La scelta dipende dai conteggi delle classi, e quelli restano.
(x) I numeri scritti nelle domande; le divisioni dei dati restano le stesse. | Conta soltanto l'ordine dei valori.
:::

::: domanda Instabilità di un albero
Togli dieci dati su cento, ricostruisci l'albero e la prima domanda è diversa. Che cosa è successo, probabilmente?
( ) C'è un errore nel programma. | Con dati diversi un risultato diverso è legittimo.
(x) Due domande valevano quasi lo stesso, e pochi dati hanno deciso fra le due. | È l'instabilità tipica degli alberi: qui larghezza e lunghezza guadagnano $0{,}390$ e $0{,}374$.
( ) I dieci dati tolti erano sbagliati. | Bastano dieci dati qualunque, se la gara è serrata.
:::

::: domanda Foglia con un solo dato
Una foglia contiene un solo dato, di classe A. Per un caso nuovo che ci cade dentro l'albero dichiara «A, al $100\%$». Come la leggi?
(x) Come un'ipotesi appoggiata a un caso solo. | Per questo si pota, o si chiede un numero minimo di dati per foglia.
( ) Come una certezza, perché nella foglia non ci sono altri. | Un esempio solo non può mostrare quanto spesso la classe cambia lì intorno.
( ) Come un errore: una foglia con un dato non può rispondere. | Risponde, e può anche indovinare. Manca la misura della fiducia.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un albero di decisione è una fila di domande sì o no; ogni foglia è un rettangolo con una risposta.
- Contano gli ordini dei valori: le unità di misura sono irrilevanti.
- Lasciato crescere impara a memoria. Si pota dando un prezzo a ogni foglia, scelto con la validazione.
- È leggibile e instabile: pochi dati diversi possono cambiare la prima domanda.
:::

**Prima di questa lezione**: [Validazione incrociata](unit:impostazione-e-validazione-3); [Regola di Bayes e vicini più prossimi](unit:classificazione-1).

**Dopo questa lezione**: [Criteri di suddivisione](unit:alberi-ed-ensemble-2).

**Per approfondire**: L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984; G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, capitolo 8.
