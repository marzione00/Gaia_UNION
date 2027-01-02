---
unit: logica-1
titolo: Proposizioni condizionali e conseguenza logica
sottotitolo: Quattro carte da voltare, e la differenza fra una frase vera e un ragionamento valido
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Selezione di Wason
Ogni carta ha una lettera su una faccia e un numero sull'altra. Si vedono $\mathsf E$, $\mathsf K$, $4$, $7$. Qualcuno afferma: «se su una faccia c'è una vocale, sull'altra c'è un numero pari». Quali carte bisogna voltare per scoprire se ha ragione?
:::

Lo psicologo Peter Wason propose questo gioco negli anni Sessanta a persone istruite, e meno di una su dieci rispose bene. Quasi tutti voltano la $\mathsf E$ e il $4$. La $\mathsf E$ è giusta. Il $4$ è inutile: qualunque lettera nasconda, la regola resta intatta. Serve invece il $7$, perché una vocale sul retro smentirebbe tutto. Il gioco mostra che la parola più comune del ragionamento, «se», è anche quella che si usa peggio. Matematica, informatica e diritto si reggono su di essa.

## L'idea in parole {#idea}

::: idea Cercare un mondo che dica di no
Una conclusione segue dalle premesse quando è impossibile immaginare una situazione in cui le premesse siano vere e la conclusione falsa. Per controllare un ragionamento si cerca dunque una situazione del genere, un **controesempio**. Se se ne trova una sola, il ragionamento cade. Se è impossibile trovarne, il ragionamento è **valido**, qualunque sia l'argomento di cui parla.
:::

Un ragionamento valido somiglia a un tubo senza perdite: se all'ingresso entra acqua pulita, all'uscita esce acqua pulita. Dell'acqua che entra il tubo non risponde. Premesse false possono portare a una conclusione falsa, anche attraverso un ragionamento perfetto.

L'analogia ha due limiti.

- Dell'acqua sporca esce sporca. Da premesse false, invece, può uscire una conclusione vera per caso: «tutti i pesci volano, le rondini sono pesci, quindi le rondini volano».
- Un tubo si prova con molta acqua. Per la validità contano tutte le situazioni possibili: milioni di casi favorevoli la lasciano incerta, e uno solo contrario la nega.

## L'esperimento guidato {#esperimento}

::: previsione Affermazione del conseguente
«Se piove, la strada è bagnata. La strada è bagnata. Quindi piove.» Il ragionamento è valido?
( ) Sì, perché la pioggia bagna la strada.
(x) No, perché la strada può essere bagnata per un altro motivo.
( ) Sì, se la prima frase è vera.
( ) Dipende dal tempo che fa.
>>> esito
Basta un'autobotte che lava la via: le due premesse sono vere e la conclusione falsa. Il «se» va in una sola direzione, dalla pioggia all'acqua per terra. L'errore è così frequente da avere un nome, **affermare il conseguente**, ed è lo stesso che spinge a voltare il $4$.
:::

::: laboratorio verita
{"vista":"segue","scelte":[{"nome":"da p a q","formule":["p -> q","p","q"]},{"nome":"da q a p","formule":["p -> q","q","p"]},{"nome":"da ¬q a ¬p","formule":["p -> q","!q","!p"]},{"nome":"da ¬p a ¬q","formule":["p -> q","!p","!q"]}]}
---
Leggi $p$ come «piove» e $q$ come «la strada è bagnata». La freccia è il «se… allora». Ogni riga della tabella è un mondo possibile. Passa fra i quattro ragionamenti: in quali compare una riga con tutte le premesse vere e la conclusione in rosso? Che mondo descrive?
:::

Due ragionamenti reggono e due cadono, sempre per colpa dello stesso mondo: strada bagnata senza pioggia. Tornando alle carte, la regola «vocale, allora pari» si smentisce in un modo soltanto, con una vocale accanto a un dispari. Si voltano perciò le carte che potrebbero nascondere quella coppia, la $\mathsf E$ e il $7$.

## Il formalismo {#formalismo}

Una **proposizione** è una frase che è vera oppure falsa: «$7$ è primo», «$7$ è pari». Una domanda, un ordine, un gusto restano fuori. Le proposizioni si indicano con lettere, $p,q,r$. Dalla frase $p\to q$, che si legge «se $p$, allora $q$», se ne ricavano altre tre.

::: definizione Diretta, conversa, inversa, contronominale
Data la **diretta** $p\to q$, la **conversa** è $q\to p$, l'**inversa** è $\lnot p\to\lnot q$, la **contronominale** è $\lnot q\to\lnot p$. Il segno $\lnot$ si legge «non».
:::

::: legge Equivalenza della contronominale
La diretta e la contronominale sono vere negli stessi mondi. La conversa e l'inversa sono vere negli stessi mondi fra loro, che in generale sono altri.
:::

::: lettura Un «se» disegnato con due cerchi
{"w":420,"h":244,"items":[{"t":"poly","pts":[[12,10],[408,10],[408,234],[12,234]],"close":true,"c":"force3","w":2,"parte":"f"},{"t":"poly","pts":[[300.0,122.0],[299.6,112.9],[298.4,103.9],[296.5,95.1],[293.7,86.4],[290.3,78.0],[286.1,70.0],[281.2,62.3],[275.7,55.2],[269.5,48.5],[262.8,42.3],[255.7,36.8],[248.0,31.9],[240.0,27.7],[231.6,24.3],[222.9,21.5],[214.1,19.6],[205.1,18.4],[196.0,18.0],[186.9,18.4],[177.9,19.6],[169.1,21.5],[160.4,24.3],[152.0,27.7],[144.0,31.9],[136.3,36.8],[129.2,42.3],[122.5,48.5],[116.3,55.2],[110.8,62.3],[105.9,70.0],[101.7,78.0],[98.3,86.4],[95.5,95.1],[93.6,103.9],[92.4,112.9],[92.0,122.0],[92.4,131.1],[93.6,140.1],[95.5,148.9],[98.3,157.6],[101.7,166.0],[105.9,174.0],[110.8,181.7],[116.3,188.8],[122.5,195.5],[129.2,201.7],[136.3,207.2],[144.0,212.1],[152.0,216.3],[160.4,219.7],[169.1,222.5],[177.9,224.4],[186.9,225.6],[196.0,226.0],[205.1,225.6],[214.1,224.4],[222.9,222.5],[231.6,219.7],[240.0,216.3],[248.0,212.1],[255.7,207.2],[262.8,201.7],[269.5,195.5],[275.7,188.8],[281.2,181.7],[286.1,174.0],[290.3,166.0],[293.7,157.6],[296.5,148.9],[298.4,140.1],[299.6,131.1],[300.0,122.0]],"close":true,"c":"force2","w":3,"parte":"q"},{"t":"poly","pts":[[226.0,136.0],[225.8,131.3],[225.2,126.6],[224.2,122.0],[222.7,117.5],[220.9,113.2],[218.8,109.0],[216.2,105.0],[213.4,101.3],[210.2,97.8],[206.7,94.6],[203.0,91.8],[199.0,89.2],[194.8,87.1],[190.5,85.3],[186.0,83.8],[181.4,82.8],[176.7,82.2],[172.0,82.0],[167.3,82.2],[162.6,82.8],[158.0,83.8],[153.5,85.3],[149.2,87.1],[145.0,89.2],[141.0,91.8],[137.3,94.6],[133.8,97.8],[130.6,101.3],[127.8,105.0],[125.2,109.0],[123.1,113.2],[121.3,117.5],[119.8,122.0],[118.8,126.6],[118.2,131.3],[118.0,136.0],[118.2,140.7],[118.8,145.4],[119.8,150.0],[121.3,154.5],[123.1,158.8],[125.2,163.0],[127.8,167.0],[130.6,170.7],[133.8,174.2],[137.3,177.4],[141.0,180.2],[145.0,182.8],[149.2,184.9],[153.5,186.7],[158.0,188.2],[162.6,189.2],[167.3,189.8],[172.0,190.0],[176.7,189.8],[181.4,189.2],[186.0,188.2],[190.5,186.7],[194.8,184.9],[199.0,182.8],[203.0,180.2],[206.7,177.4],[210.2,174.2],[213.4,170.7],[216.2,167.0],[218.8,163.0],[220.9,158.8],[222.7,154.5],[224.2,150.0],[225.2,145.4],[225.8,140.7],[226.0,136.0]],"close":true,"c":"force","w":3,"parte":"p"},{"t":"text","p":[172,129],"s":"piove","c":"force","size":17,"parte":"p"},{"t":"text","p":[196,44],"s":"bagnata","c":"force2","size":17,"parte":"q"},{"t":"text","p":[356,38],"s":"asciutta","c":"force3","size":17,"parte":"f"},{"t":"circle","p":[158,156,4.5],"c":"force","parte":"p"},{"t":"circle","p":[190,152,4.5],"c":"force","parte":"p"},{"t":"circle","p":[262,98,4.5],"c":"force2","parte":"q"},{"t":"circle","p":[258,160,4.5],"c":"force2","parte":"q"},{"t":"circle","p":[346,128,4.5],"c":"force3","parte":"f"},{"t":"circle","p":[62,206,4.5],"c":"force3","parte":"f"},{"t":"text","p":[322,212],"s":"autobotte","c":"force2","size":14,"parte":"q"},{"t":"line","p":[290,200,264,168],"c":"force2","w":1.4,"dash":true,"parte":"q"}]}
---
$$\parte{p}{p}\;\to\;\parte{q}{q}\qquad\Longleftrightarrow\qquad\parte{f}{\lnot q}\;\to\;\lnot p$$

[p] $p$ : i giorni in cui piove, tutti dentro il cerchio più grande
[q] $q$ : i giorni di strada bagnata: la corona contiene quelli senza pioggia
[f] $\lnot q$ : i giorni asciutti: chi sta fuori dal cerchio grande sta fuori anche dal piccolo
:::

Il disegno contiene tutto. Essere nel cerchio piccolo garantisce di essere nel grande: è la diretta. Essere fuori dal grande garantisce di essere fuori dal piccolo: è la contronominale. Di chi sta nel grande, o fuori dal piccolo, si sa troppo poco, perché c'è la corona.

| Passaggio | Nome | Valido? |
|---|---|---|
| da $p\to q$ e $p$ a $q$ | *modus ponens* | sì |
| da $p\to q$ e $\lnot q$ a $\lnot p$ | *modus tollens* | sì |
| da $p\to q$ e $q$ a $p$ | affermare il conseguente | no |
| da $p\to q$ e $\lnot p$ a $\lnot q$ | negare l'antecedente | no |

In $p\to q$ si dice che $p$ è **sufficiente** per $q$, e che $q$ è **necessaria** per $p$. Avere vent'anni è sufficiente per essere maggiorenni; essere maggiorenni è necessario per averne venti. Quando valgono sia $p\to q$ sia $q\to p$ si scrive $p\leftrightarrow q$, «$p$ se e solo se $q$», e ciascuna è necessaria e sufficiente per l'altra: i due cerchi coincidono.

::: approfondimento Contesto e ragionamento condizionale
Lo stesso gioco cambia volto se le carte rappresentano clienti: su una faccia la bevanda, sull'altra l'età. La regola è «se uno beve birra, ha almeno diciotto anni». Si vedono birra, aranciata, $25$, $16$. Quasi tutti controllano chi beve birra e chi ha sedici anni, cioè le carte giuste. La struttura è identica a quella di Wason, eppure la percentuale di risposte corrette sale da meno del dieci a oltre il settanta. Gli psicologi discutono ancora il motivo: abitudine a certe regole, oppure una capacità speciale di scoprire chi imbroglia. Per chi studia logica la lezione pratica è un'altra. Quando un «se» astratto confonde, conviene tradurlo in una regola con un trasgressore, e chiedersi dove il trasgressore potrebbe nascondersi.
:::

## Le dimostrazioni {#dimostrazione}

**La contronominale dice la stessa cosa.** Sia vera $p\to q$ e supponiamo $\lnot q$. Se valesse $p$, dalla diretta seguirebbe $q$, contro l'ipotesi. Quindi $p$ è falsa, cioè vale $\lnot p$: la contronominale è vera. Partendo dalla contronominale $\lnot q\to\lnot p$ e ripetendo il ragionamento si ottiene $\lnot\lnot p\to\lnot\lnot q$, che è $p\to q$. Ciascuna segue dall'altra. $\square$

**La conversa può dire altro.** Basta un mondo in cui la diretta sia vera e la conversa falsa. Si prenda $q$ vera e $p$ falsa. La regola «se $p$ allora $q$» parla soltanto dei casi in cui $p$ vale, qui è rispettata. La regola «se $q$ allora $p$» è violata. $\square$

## Esempi svolti {#esempi}

::: esempio Condizione necessaria in un bando
«Chi ottiene la borsa ha una media di almeno $27$.» Anna ha $29$, Bruno ha $25$, Carla ha ottenuto la borsa. Che cosa si può concludere?

**La forma.** $p$: ottiene la borsa; $q$: media almeno $27$. La frase è $p\to q$.

**Carla.** Vale $p$: la sua media è almeno $27$, per *modus ponens*.

**Bruno.** Vale $\lnot q$: resta senza borsa, per *modus tollens*.

**Anna.** Vale $q$, e niente ne segue. La media è una condizione necessaria; il bando può chiedere altro.
:::

::: esempio Diagnosi da un sintomo
«Se il disco è guasto, il computer non parte. Il computer non parte. Quindi il disco è guasto.»

**La forma.** Da $p\to q$ e $q$ si passa a $p$: si afferma il conseguente.

**Il controesempio.** Un cavo staccato: disco sano, computer fermo.

**Che cosa resta.** Il sintomo rende il guasto più probabile di prima, e il teorema di Bayes misura di quanto. La logica certifica soltanto le certezze.
:::

::: esempio Transitività dell'implicazione
«Se il server è spento, la pagina non si apre. Se la pagina non si apre, arriva un avviso.» Oggi nessun avviso. Il server è acceso?

**La catena.** Da $p\to q$ e $q\to r$ segue $p\to r$: server spento, allora avviso.

**La contronominale.** Nessun avviso, allora server acceso. La conclusione è valida; che sia anche vera dipende dalle due regole, per esempio dal fatto che la posta degli avvisi funzioni.
:::

Il programma controlla le quattro forme come fa il laboratorio: percorre tutti i mondi, tiene quelli in cui le premesse sono vere, e cerca una conclusione falsa.

```python Un controllore di ragionamenti
from itertools import product

implica = lambda a, b: (not a) or b
forme = {
    "modus ponens":  ([lambda p, q: implica(p, q), lambda p, q: p], lambda p, q: q),
    "modus tollens": ([lambda p, q: implica(p, q), lambda p, q: not q], lambda p, q: not p),
    "conseguente ": ([lambda p, q: implica(p, q), lambda p, q: q], lambda p, q: p),
    "antecedente ": ([lambda p, q: implica(p, q), lambda p, q: not p], lambda p, q: not q),
}
for nome, (premesse, conclusione) in forme.items():
    contro = [(p, q) for p, q in product([True, False], repeat=2)
              if all(f(p, q) for f in premesse) and not conclusione(p, q)]
    print(f"{nome:14}", "valido" if not contro else f"cade con (p, q) = {contro[0]}")
>>> uscita
modus ponens   valido
modus tollens  valido
conseguente    cade con (p, q) = (False, True)
antecedente    cade con (p, q) = (False, True)
```

Il controllo è completo perché i mondi sono quattro. Con frasi che parlano di infiniti numeri l'elenco è impossibile, e al suo posto serve una dimostrazione: è il tema della terza lezione.

## Gli errori tipici {#errori}

::: errore Confusione fra implicazione e conversa
«Tutti i quadrati sono rettangoli» e «tutti i rettangoli sono quadrati» hanno le stesse parole e significati diversi. Prima di usare un teorema conviene chiedersi quale delle due direzioni sia stata dimostrata.
:::

::: errore Validità confusa con verità
«Tutti i numeri primi sono dispari, $2$ è primo, quindi $2$ è dispari» è un ragionamento valido con una premessa falsa. La validità riguarda il passaggio; la verità della conclusione richiede anche premesse vere.
:::

::: errore Implicazione letta come causa
$p\to q$ dice in quali mondi ci si può trovare, e tace sul perché. «Se il barometro scende, arriva il brutto tempo» può essere una regola affidabile; premere la lancetta con un dito lascia il cielo com'era.
:::

## Esercizi {#esercizi}

::: esercizio Traduzione in forma condizionale [base]
Scrivi nella forma $p\to q$: «si entra solo con il biglietto»; «basta la tessera per avere lo sconto»; «per superare l'esame è necessario consegnare il progetto».
>>> soluzione
**La prima.** Se uno entra, allora ha il biglietto. «Solo con» introduce la condizione necessaria, che va dopo la freccia.
---
**La seconda.** Se uno ha la tessera, allora ha lo sconto: la tessera è sufficiente.
---
**La terza.** Se uno supera l'esame, allora ha consegnato il progetto.
:::

::: esercizio Conversa, inversa e contronominale [base]
Scrivi conversa, inversa e contronominale di «se un numero termina per $0$, è divisibile per $5$», e di' quali sono vere.
>>> soluzione
**Conversa.** Se è divisibile per $5$, termina per $0$: falsa, per esempio $15$.
---
**Inversa.** Se l'ultima cifra è diversa da $0$, è impossibile dividerlo per $5$: falsa, con lo stesso $15$.
---
**Contronominale.** Se è impossibile dividerlo per $5$, l'ultima cifra è diversa da $0$: vera, come la diretta.
:::

::: esercizio Verifica di una regola con il minor numero di controlli [medio]
Regola: «se un pacco è fragile, porta l'etichetta rossa». Si vedono quattro schede, ciascuna con il contenuto su una faccia e l'etichetta sull'altra: vetro (fragile), libri (robusti), etichetta rossa, etichetta blu. Quali si voltano?
>>> soluzione
**Il trasgressore.** È un pacco fragile con un'etichetta diversa dalla rossa.
---
**Dove può nascondersi.** Dietro il vetro e dietro l'etichetta blu: si voltano quelle due.
---
**Le altre.** I libri possono avere qualunque etichetta, e un'etichetta rossa su un pacco robusto rispetta la regola.
:::

::: esercizio Condizioni necessarie e sufficienti [medio]
Per un numero intero $n$ di' se la condizione è necessaria, sufficiente, entrambe o nessuna delle due perché $n$ sia divisibile per $6$: $n$ è pari; $n$ è divisibile per $12$; $n$ è pari e divisibile per $3$; $n$ è maggiore di $6$.
>>> soluzione
**Pari.** Necessaria, perché i multipli di $6$ sono pari; insufficiente, per esempio $4$.
---
**Divisibile per $12$.** Sufficiente; superflua per $6$ stesso, quindi manca la necessità.
---
**Pari e divisibile per $3$.** Entrambe: $2$ e $3$ sono primi fra loro.
---
**Maggiore di $6$.** Nessuna delle due: $7$ è maggiore e resta escluso, $6$ è multiplo di se stesso.
:::

::: esercizio Iscrizioni e deduzione per casi [avanzato]
Una scatola contiene l'oro, le altre due sono vuote. Sulla prima è scritto «l'oro è qui», sulla seconda «l'oro non è qui», sulla terza «l'oro non è nella prima». Una sola scritta è vera. Dov'è l'oro?
>>> soluzione
**L'osservazione chiave.** La prima e la terza scritta si negano a vicenda: una delle due è vera, e una falsa, in ogni mondo.
---
**La conseguenza.** L'unica scritta vera è già fra quelle due, quindi la seconda è falsa: l'oro è nella seconda scatola.
---
**La verifica.** Con l'oro nella seconda: prima falsa, seconda falsa, terza vera. Una sola vera, come richiesto.
:::

## Hai capito? {#domande}

::: domanda Equivalenza con la contronominale
«Se una funzione è derivabile, è continua.» Quale frase dice la stessa cosa?
( ) Se è continua, è derivabile. | È la conversa, e il valore assoluto nello zero la smentisce.
(x) Se è discontinua, è priva di derivata. | È la contronominale.
( ) Se è priva di derivata, è discontinua. | È l'inversa, equivalente alla conversa.
:::

::: domanda Confutazione di un'implicazione
Un regolamento dice: «se l'allarme suona, si evacua». Quale fatto lo viola?
( ) Si evacua senza che l'allarme suoni. | La regola tace sui casi senza allarme.
(x) L'allarme suona e tutti restano. | Premessa vera e conclusione falsa: l'unico modo di violare un «se».
( ) L'allarme tace e tutti restano. | Qui la regola è rispettata.
:::

::: domanda Ragionamento valido con conclusione falsa
Un ragionamento valido porta a una conclusione falsa. Che cosa se ne ricava?
(x) Almeno una premessa è falsa. | È la contronominale di «premesse tutte vere, allora conclusione vera».
( ) Tutte le premesse sono false. | Ne basta una.
( ) Il ragionamento era in realtà sbagliato. | La validità è data; la colpa sta in ciò che è entrato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un ragionamento è valido se nessun mondo rende vere le premesse e falsa la conclusione.
- $p\to q$ si viola in un modo solo: $p$ vera e $q$ falsa.
- $p\to q$ equivale a $\lnot q\to\lnot p$; la conversa $q\to p$ è un'altra frase.
- Sufficiente sta prima della freccia, necessaria sta dopo.
:::

**Dopo questa lezione**: [Connettivi e quantificatori](unit:logica-2).

**Per approfondire**: R. Smullyan, *Qual è il titolo di questo libro?*; D. Velleman, *How to Prove It*, il primo capitolo.
