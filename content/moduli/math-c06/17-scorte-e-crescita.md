---
id: m17
titolo: Le scorte di ghiaccio e la colonia che cresce
sottotitolo: Quanto dura una riserva quando il consumo aumenta ogni anno, e chi deve decidere
tipo: societa
livello: applica
minuti: 30
luogo: sito:miniera, sito:avamposto
concetti: equazioni esponenziali; fattore di crescita e tasso percentuale; tempo di raddoppio; regola del 70; limiti della crescita esponenziale e modello logistico; logaritmo naturale
fonti: Matematica di base, dispensa del corso; A. A. Bartlett, Forgotten fundamentals of the energy crisis, American Journal of Physics 46 (1978); i dati delle scorte sono di fantasia
c-Rs: 50000
c-C0: 500
c-Tc0: Rs/C0
c-r5: 0.05
c-T5: ln(1+r5*Rs/C0)/r5
c-r2: 0.02
c-T2: ln(1+r2*Rs/C0)/r2
c-R2: 2*Rs
c-T5b: ln(1+r5*R2/C0)/r5
c-d5: 70/5
---
## La riserva sotto la miniera {#riserva}

Sotto la miniera attiva della zona i geologi hanno trovato uno strato di ghiaccio d'acqua mescolato a roccia: è la principale riserva d'acqua della colonia {{colonia}}, che ne ricava acqua potabile, ossigeno e idrogeno. Le stime indicano circa {{Rs}} tonnellate d'acqua estraibili. Oggi la colonia ne consuma circa {{C0}} tonnellate all'anno. Una divisione dà la risposta che compare in tutti i discorsi pubblici: la riserva basta per {{Tc0|0}} anni.

La responsabile delle scorte, Amira Selassié, sa che il numero è fuorviante. La colonia cresce: arrivano nuovi coloni, si aprono nuove serre, si costruiscono nuovi laboratori. Negli ultimi anni il consumo d'acqua è aumentato di circa il 5% all'anno. Questo modulo calcola quanto dura davvero la riserva e discute una domanda che la matematica da sola lascia aperta, cioè chi decide quanto deve crescere la colonia.

## Il calcolo con un consumo che cresce {#calcolo}

Se il consumo cresce del 5% all'anno in modo continuo, il consumo annuo dopo $t$ anni è $C_0 e^{rt}$, con $r = 0{,}05$. Il consumo totale dall'inizio fino al tempo $T$ è l'area sotto la curva del consumo, che per un'esponenziale vale

$$\int_0^T C_0 e^{rt}\,\mathrm{d}t = \frac{C_0}{r}\left(e^{rT} - 1\right).$$

La riserva si esaurisce quando il consumo totale uguaglia la riserva $R$. Risolvendo l'equazione esponenziale con il logaritmo si ottiene il tempo di esaurimento:

$$T = \frac{1}{r}\,\ln\!\left(1 + \frac{rR}{C_0}\right).$$

Con i numeri della colonia, $T \approx {{T5|0}}$ anni. La riserva che «basta per cento anni» basta per poco più di un terzo di quel tempo, se la crescita del 5% continua. Con una crescita del 2% annuo durerebbe circa {{T2|0}} anni.

## La scoperta di una nuova riserva {#doppia}

Un risultato del calcolo sorprende chi lo vede per la prima volta. Si supponga che i geologi scoprano un secondo strato di ghiaccio, grande quanto il primo, e che la riserva raddoppi. Con il consumo costante la durata raddoppierebbe, da cento a duecento anni. Con il consumo che cresce del 5% annuo la durata passa da {{T5|0}} a circa {{T5b|0}} anni: appena una dozzina di anni in più. La ragione è il tempo di raddoppio del consumo, circa {{d5|0}} anni secondo la regola del 70: alla fine del periodo la colonia consuma in pochi anni quanto aveva consumato in tutti i decenni precedenti, e una riserva doppia viene esaurita dopo un solo raddoppio in più del consumo.

Il fisico statunitense Albert Bartlett ha dedicato a questo fatto molte lezioni e un articolo del 1978, sostenendo che l'incapacità di capire la funzione esponenziale fosse uno dei problemi più seri dell'umanità. Il suo esempio preferito era proprio questo: con una crescita costante dei consumi, anche scoperte enormi di nuove risorse spostano il momento dell'esaurimento di poco.

## Che cosa dice e che cosa non dice la matematica {#limiti}

Il calcolo poggia su ipotesi che vanno dichiarate. Suppone che il consumo cresca allo stesso ritmo per decenni, mentre la crescita di una colonia rallenta quando le risorse si fanno scarse, come nel modello logistico. Suppone che l'acqua consumata sia perduta, mentre la colonia ne ricicla una parte, e un riciclo più efficiente riduce il consumo netto. Suppone che la riserva sia nota con precisione, mentre le stime geologiche hanno incertezze del 20 o 30%. Ogni ipotesi diversa cambia il risultato.

La matematica, però, fornisce una conclusione solida che resiste a queste incertezze: finché il consumo cresce in modo esponenziale, la durata di qualunque riserva finita è governata dal logaritmo della riserva, e quindi cresce molto lentamente quando la riserva aumenta. Una politica che contasse soltanto sulla scoperta di nuove riserve, senza intervenire sulla crescita dei consumi, è destinata a deludere.

## La domanda per la colonia {#domanda}

A questo punto la questione esce dalla matematica. La colonia può scegliere fra strade diverse, ciascuna con costi e benefici.

- **Rallentare la crescita**, per esempio limitando gli arrivi di nuovi coloni. Allunga la durata della riserva, ma riduce le persone che possono beneficiare della colonia e la sua capacità di fare ricerca.
- **Ridurre il consumo per persona**, con un riciclo più spinto. Richiede investimenti e una certa disciplina da parte di tutti, ma non limita la crescita.
- **Cercare altre fonti**, come l'estrazione dell'acqua dai minerali idratati o il ghiaccio delle calotte polari. Costa energia e tempo, e la matematica mostra che da sola sposta poco il problema.
- **Accettare l'esaurimento**, pianificando il trasferimento della colonia o la sua riduzione fra qualche decennio. È una scelta legittima, se presa consapevolmente.

Chi deve decidere? Gli abitanti attuali, che subiscono le restrizioni, o devono contare anche le persone che arriveranno, che erediteranno la riserva consumata? È una domanda di equità fra generazioni che sulla Terra si pone per le falde acquifere, i combustibili fossili e il clima. La matematica lascia aperta la domanda, ma impedisce di discuterla con numeri sbagliati: il «cento anni» del discorso pubblico, confrontato con i {{T5|0}} del calcolo, cambia la natura del dibattito.

## Domande di controllo {#controllo}

::: esercizio La crescita che si ferma [medio]
Se la colonia riuscisse a fermare la crescita dei consumi oggi, mantenendo il consumo a {{C0}} tonnellate all'anno, quanto durerebbe la riserva? E se la fermasse fra quattordici anni, dopo un raddoppio del consumo?
>>> soluzione
Con il consumo costante di oggi la riserva dura {{Tc0|0}} anni. Fermando la crescita dopo un raddoppio, nei primi quattordici anni si consumano circa $\frac{C_0}{r}(e^{0{,}7} - 1) \approx 10\,000$ tonnellate, e il resto, circa 40 000 tonnellate, viene consumato al ritmo di 1000 tonnellate all'anno in circa 40 anni: in tutto una cinquantina d'anni.
:::

::: esercizio La regola del 70 alla prova [base]
Con una crescita del 2% annuo, in quanti anni raddoppia il consumo d'acqua?
>>> soluzione
Circa 70/2 = 35 anni. Il valore esatto è $\ln 2/0{,}02 \approx 34{,}7$ anni con la crescita continua.
:::
