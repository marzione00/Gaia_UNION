---
id: m13
titolo: Riaprire la miniera Cadu
sottotitolo: La colonia valuta se riaprire una miniera esaurita per estrarre il rame che resta negli scarti; il bilancio giornaliero è un polinomio di terzo grado nel ritmo di estrazione, i suoi zeri sono le soglie di pareggio, la tabella dei segni indica i ritmi convenienti, e un costo fisso più alto trasforma due soglie in uno zero doppio
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: zeri di un polinomio; criterio delle radici razionali; regola di Ruffini; tabella dei segni; disequazioni polinomiali; molteplicità di uno zero
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafi «Molteplicità e cambiamento di segno» e «Radici razionali e fattori quadratici», ed esercizi svolti A.03 e A.10; il modello di bilancio è di fantasia
---
## Una miniera da riaprire {#miniera}

La Miniera Cadu fu chiusa sette anni fa, quando il filone di rame e di ferro si esaurì. Spedire il minerale in orbita significava vincere la velocità di fuga del pianeta, e l'operazione era diventata più costosa del carico. Negli scarti accumulati attorno ai pozzi resta però una quantità apprezzabile di rame, che la colonia {{colonia}} potrebbe usare per i propri cavi, senza spedirlo da nessuna parte. Orsola Zanetti propone di riaprire la miniera con una squadra ridotta, e l'ufficio di pianificazione le consegna un modello del bilancio giornaliero. Graziella Ingrassia ne fa un caso per la classe.

## Il modello {#modello}

Il bilancio è misurato in ore di lavoro: le ore che il rame recuperato fa risparmiare alla colonia, meno le ore spese per estrarlo e trattarlo. In funzione del ritmo di estrazione $q$, in tonnellate di scarti trattati al giorno, l'ufficio ha stimato
$$N(q)=-0{,}002\,q^3+0{,}06\,q^2+1{,}2\,q-16.$$
Il termine noto, $-16$, dice che tenere aperta la miniera senza estrarre nulla costa sedici ore di lavoro al giorno, fra manutenzione, sorveglianza ed energia. Il termine principale, negativo, dice che a ritmi molto alti il bilancio peggiora: le macchine si usurano, gli scarti più poveri rendono meno, e servono turni in più.

## Le soglie di pareggio {#pareggio}

La domanda di Orsola è: per quali ritmi la miniera conviene? Servono gli zeri di $N$, i ritmi in cui il bilancio è esattamente in pareggio. Ilde Vaccari moltiplica per $-500$ per avere coefficienti interi e coefficiente principale 1:
$$q^3-30\,q^2-600\,q+8000=0.$$
I candidati razionali sono i divisori di 8000, positivi e negativi, molti. Ilde comincia da quelli plausibili per un ritmo di estrazione, fra 5 e 50, e prova con lo schema di Ruffini: con $q=10$, sui coefficienti 1, $-30$, $-600$, 8000, la riga dà 1, $-20$, $-800$ e resto 0. Il ritmo di 10 tonnellate al giorno è una soglia di pareggio, e il quoziente si scompone: $q^2-20q-800=(q-40)(q+20)$, perché due numeri con somma $-20$ e prodotto $-800$ sono $-40$ e 20. Quindi
$$N(q)=-0{,}002\,(q-10)(q-40)(q+20).$$
La radice $-20$ è un ritmo negativo, privo di senso; restano due soglie, 10 e 40 tonnellate al giorno.

## La tabella dei segni {#segni}

Per $q\ge0$ il fattore $q+20$ è positivo, e il segno di $N$ è quello di $-(q-10)(q-40)$:

| $q$ | $0\le q<10$ | $10<q<40$ | $q>40$ |
|---|---|---|---|
| $q-10$ | $-$ | $+$ | $+$ |
| $q-40$ | $-$ | $-$ | $+$ |
| $N(q)$ | $-$ | $+$ | $-$ |

La miniera conviene per ritmi fra 10 e 40 tonnellate al giorno. Sotto le 10 tonnellate il rame recuperato non ripaga i costi fissi; sopra le 40 l'usura e gli scarti poveri mangiano il guadagno. La disequazione $N(q)>0$ ha soluzione $10<q<40$.

## Il ritmo migliore {#ritmo}

Fra due zeri il bilancio ha un massimo, che per un polinomio di terzo grado non sta necessariamente a metà. Ilde tabula con lo schema di Ruffini: $N(20)=-16+24+24-16=16$; $N(25)\approx20{,}3$; $N(27)\approx20{,}8$; $N(30)=-54+54+36-16=20$. Il massimo, circa 21 ore al giorno, si trova intorno a 27 tonnellate, più vicino alla soglia alta che alla bassa. Le macchine recuperabili nella miniera trattano al più 30 tonnellate al giorno, e il ritmo migliore sta dentro questo limite.

Orsola fa notare che fra 24 e 30 tonnellate il bilancio cambia di meno di due ore: la scelta del ritmo è robusta, e conviene stare un po' sotto il massimo, intorno alle 25 tonnellate, per risparmiare le macchine.

## Con un solo turno {#turno}

Orsola aggiunge un vincolo che l'ufficio non aveva considerato. All'inizio la squadra potrà lavorare con un solo turno al giorno, e con un turno le macchine trattano al più 20 tonnellate. Il problema diventa massimizzare $N(q)$ per $10<q\le20$. Nella tabella dei segni il bilancio è positivo in tutto l'intervallo, e i valori crescono da 10 a 20: $N(15)\approx8{,}8$, $N(18)\approx13{,}4$, $N(20)=16$. Con un solo turno conviene lavorare al massimo consentito, 20 tonnellate, con un bilancio di 16 ore al giorno; il secondo turno, che porterebbe il ritmo verso 25, aggiungerebbe circa quattro ore. Ilde nota che il massimo di una funzione su un intervallo può cadere all'estremo, quando il punto più alto della curva sta fuori.

## Che cosa succede se i costi crescono {#costi}

Graziella introduce un'incertezza. L'ufficio ha dubbi sui costi fissi: se la sorveglianza dei pozzi richiedesse più personale, il termine noto scenderebbe. Con un costo fisso aggiuntivo $F$, il bilancio diventa $N(q)-F$, e il suo grafico scende di $F$. Le due soglie si avvicinano: con $F=10$ ore la convenienza si restringe a un intervallo attorno a 27, fra circa 16 e 37 tonnellate, che Ilde trova tabulando i valori, perché il nuovo polinomio non ha radici razionali semplici.

Con $F$ pari al massimo, circa 20,8 ore, le due soglie si incontrano nel ritmo di circa 27,3 tonnellate: il grafico di $N(q)-F$ tocca l'asse e torna sotto. Le due radici semplici sono diventate una radice doppia, e la miniera si ripagherebbe appena, a un solo ritmo. Con $F$ ancora più grande il polinomio resta negativo per ogni ritmo positivo, e riaprire non conviene mai. Ilde nota che la transizione è quella della piena del fiume: due zeri semplici vicini, uno zero doppio, nessuno zero.

Ilde chiede infine se il modello possa essere controllato prima della prova. Orsola ha i registri degli ultimi mesi di attività della miniera, quando il ritmo variava da 12 a 30 tonnellate al giorno. I bilanci registrati allora, ricalcolati in ore di lavoro, stanno tutti entro tre ore dal polinomio dell'ufficio: un buon segno, anche se le condizioni di sette anni fa non erano quelle di oggi, quando si lavorerebbe sugli scarti invece che sul filone.

## La decisione {#decisione}

La classe scrive a Orsola e al consiglio una nota con tre punti. Con i costi stimati, la miniera conviene per ritmi fra 10 e 40 tonnellate al giorno, con il massimo intorno a 27; si propone un ritmo di 25 tonnellate. Il margine al ritmo proposto è di circa 20 ore di lavoro al giorno: se i costi fissi crescessero di più di questa cifra, la riapertura non converrebbe più. Le stime dell'ufficio vanno verificate con un mese di prova. Il consiglio approva la prova.

## Che cosa resta {#bilancio}

Un bilancio descritto da un polinomio ha come zeri le soglie di pareggio, che il criterio delle radici razionali e la regola di Ruffini possono trovare quando sono numeri semplici. La tabella dei segni indica dove il bilancio è positivo, e fra due zeri c'è un massimo da cercare con una tabella. Aumentare un costo fisso abbassa il grafico, avvicina le soglie, e al limite le fonde in uno zero doppio. Le radici prive di senso fisico, come un ritmo negativo, si scartano. Il primo carico di rame recuperato arriva alla colonia alla fine del mese di prova.

## Domande di controllo {#controllo}

::: esercizio Una soglia diversa [avanzato]
Scomponi $q^3-32\,q^2-60\,q+3600$ sapendo che ha una radice intera fra 10 e 15, e indica le soglie positive.
>>> soluzione
Fra i divisori di 3600 compresi fra 10 e 15, il 12 funziona: $1728-4608-720+3600=0$. Ruffini con 1, $-32$, $-60$, 3600 dà 1, $-20$, $-300$ e resto 0, e $q^2-20q-300=(q-30)(q+10)$. Le soglie positive sono 12 e 30.
:::

::: esercizio Il bilancio a 35 tonnellate [avanzato]
Calcola $N(35)$ con il modello della miniera Cadu, usando la forma scomposta.
>>> soluzione
$N(35)=-0{,}002\cdot25\cdot(-5)\cdot55=13{,}75$ ore al giorno.
:::

::: esercizio Lo zero doppio [avanzato]
Un bilancio è $M(q)=-0{,}01\,(q-20)^2(q+30)$. Per quali ritmi positivi la miniera conviene?
>>> soluzione
Per $q>0$ il fattore $q+30$ è positivo e $(q-20)^2$ è positivo o nullo: $M(q)\le0$, con $M(20)=0$. La miniera si ripaga appena a 20 tonnellate e non conviene a nessun altro ritmo.
:::

::: esercizio Il bilancio a 12 tonnellate [avanzato]
Calcola $N(12)$ con la forma scomposta e confrontalo con la soglia di pareggio.
>>> soluzione
$N(12)=-0{,}002\cdot2\cdot(-28)\cdot32\approx3{,}6$ ore al giorno: appena sopra la soglia di 10 tonnellate il bilancio è già positivo, ma piccolo.
:::
