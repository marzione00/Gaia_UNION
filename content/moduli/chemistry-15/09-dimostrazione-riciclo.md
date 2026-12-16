---
id: m09
titolo: Le formule del riciclo, ricavate
sottotitolo: In un impianto abbandonato di {{pianeta}}, Ingrid Solbakken ricava con l'algebra le tre formule del riciclo: la portata che attraversa il reattore, quella che torna indietro, la corrente da spurgare perché gli inerti non si accumulino, e dimostra perché le rese dei passaggi in fila si moltiplicano
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: riciclo e spurgo; bilanci di materia; regime stazionario; resa complessiva delle sintesi a più passaggi; conversione e selettività
fonti: R. M. Felder, R. W. Rousseau, Elementary Principles of Chemical Processes, 3ª edizione, Wiley, 2005, capitolo 4; O. Levenspiel, Chemical Reaction Engineering, 3ª edizione, Wiley, 1999, capitolo 6; Libro della galassia, capitolo «Resa e bilanci di materia», sezioni «Il riciclo» e «Sintesi a più passaggi»
---
## L'impianto fermo {#impianto}

A una curva della galleria principale di {{pianeta}} c'è un impianto abbandonato: il primo forno della colonia, sostituito da quello nuovo e lasciato in posa con tutte le sue tubazioni. Ingrid Solbakken ci porta gli studenti più grandi di Elif Karaca perché i tubi, qui, si vedono tutti. C'è il reattore, il condensatore, la linea che riporta il gas all'ingresso e, su quella linea, una valvoletta con una targhetta scolorita: spurgo.

«Le formule che userete», dice Ingrid, «si ricavano in dieci minuti con l'algebra, e vale la pena ricavarle una volta invece di impararle a memoria. Tutte e tre vengono dalla stessa affermazione: in regime stazionario, per ogni confine che tracciate, ciò che entra uguaglia ciò che esce.»

## Le grandezze {#grandezze}

Si fissano i simboli. Sia $F$ l'alimentazione fresca, in moli al minuto, di reagente utile; $R$ la portata di riciclo; $G = F + R$ la portata che entra nel reattore; $X$ la frazione di $G$ che reagisce a ogni passaggio, cioè la conversione per passaggio; $P$ il prodotto che esce dal separatore. Si suppone per ora che la separazione sia perfetta, che la reazione trasformi una mole di reagente in una mole di prodotto e che non ci siano reazioni secondarie.

## Il primo confine: tutto l'impianto {#tutto}

Il primo confine racchiude reattore, condensatore e linea di riciclo. Le correnti che lo attraversano sono soltanto due, $F$ in ingresso e $P$ in uscita, perché il riciclo resta interamente dentro. Il bilancio del reagente, contando quello consumato dalla reazione, dà

$$F = P .$$

Tutto ciò che entra esce come prodotto. Ingrid fa notare la conseguenza che sorprende sempre: la resa complessiva di un impianto con riciclo e separazione perfetta è del cento per cento, qualunque sia la conversione per passaggio. Il riciclo non migliora la reazione; cambia il destino del reagente che non ha reagito.

## Il secondo confine: il solo reattore {#reattore}

Il secondo confine racchiude il reattore. Vi entra $G$, e la quantità che reagisce è $XG$. Perché il prodotto formato uguagli l'alimentazione fresca serve

$$XG = F \qquad \Longrightarrow \qquad G = \frac{F}{X} .$$

La portata di riciclo segue per differenza:

$$R = G - F = \frac{F}{X} - F = F\,\frac{1 - X}{X} .$$

Con $X = 0{,}25$ si ha $G = 4F$ e $R = 3F$; con $X = 0{,}15$, $G \approx 6{,}7F$ e $R \approx 5{,}7F$; con $X = 0{,}05$, $R = 19F$. Il rapporto $R/F$ cresce senza limite quando la conversione tende a zero, e questo è il vero costo di una conversione bassa: un impianto grande e una corrente enorme da muovere, scaldare e raffreddare a ogni giro.

## Il terzo confine: gli inerti {#inerti}

Ora si aggiunge la sostanza che non reagisce. Sia $z$ la frazione molare d'inerte nell'alimentazione fresca, così che entrino $zF/(1-z)$ moli d'inerte per ogni $F$ moli di reagente utile; per semplicità si chiami $I$ questa portata d'inerte entrante. L'inerte resta intatto nel reattore e non segue il prodotto al condensatore, per cui la sua unica via d'uscita è lo spurgo, e il bilancio impone che di lì esca tutto l'inerte entrato.

Sia $S$ la portata spurgata e $y$ la frazione molare d'inerte in quella corrente. Allora

$$yS = I \qquad \Longrightarrow \qquad S = \frac{I}{y} .$$

Con l'inerte al due per cento dell'alimentazione e $y = 0{,}20$, lo spurgo vale dieci volte la portata d'inerte entrante; con $y = 0{,}05$ ne vale venti. La frazione di reagente utile persa nello spurgo è $S(1-y)$, cioè $I(1-y)/y$: tanto minore quanto più alta è la concentrazione d'inerti che si accetta nel circuito. Da qui il compromesso: $y$ grande significa poco prodotto buttato via e un reattore diluito; $y$ piccolo significa un reattore pulito e molto reagente sprecato.

Ingrid mostra la valvoletta. «Chi l'ha installata ha risolto questa disuguaglianza una volta per tutte, e poi ha saldato il diametro del foro. Nel forno nuovo la valvola è regolabile, e si regola ogni settimana.»

## Perché le rese si moltiplicano {#moltiplicano}

Resta la quarta formula, quella delle catene. Sia $n_0$ la quantità iniziale e $\eta_1, \eta_2, \dots, \eta_k$ le rese dei passaggi. Dopo il primo passaggio resta $n_1 = \eta_1 n_0$. Il secondo passaggio lavora su $n_1$, perché è tutto ciò che ha, e consegna $n_2 = \eta_2 n_1 = \eta_2 \eta_1 n_0$. Per induzione, supponendo $n_{k-1} = n_0 \prod_{i<k} \eta_i$, il passaggio $k$ dà

$$n_k = \eta_k n_{k-1} = n_0 \prod_{i=1}^{k} \eta_i .$$

La resa complessiva è quindi il prodotto delle rese, e il prodotto è sempre minore del fattore più piccolo. Ne segue la regola usata nei moduli: il passaggio peggiore domina, e togliere un passaggio vale più che migliorarne uno.

## Che cosa ha richiesto la dimostrazione {#richiesto}

Ingrid chiude elencando le ipotesi, perché una formula vale quanto le sue ipotesi. Si è supposto il regime stazionario, senza il quale resterebbe il termine d'accumulo; la separazione perfetta, che nella realtà lascia sempre un poco di prodotto nel riciclo e un poco di reagente nel prodotto; l'assenza di reazioni secondarie, che renderebbe la resa complessiva minore del cento per cento anche con riciclo; e la stechiometria uno a uno, che per altri rapporti aggiunge soltanto un coefficiente. Nessuna di queste ipotesi è esotica, e tutte vanno verificate prima di applicare le formule a un impianto vero.

## Un caso particolare: due reagenti {#due}

Elif chiede che cosa succeda quando i reagenti sono due e uno solo viene riciclato, come nel forno dove l'idrogeno torna indietro mentre l'ilmenite attraversa il letto una volta sola. Ingrid rifà il bilancio con due confini.

Per l'idrogeno valgono le formule appena ricavate, con $X$ la conversione per passaggio dell'idrogeno: la portata nel reattore è $F_{\mathrm{H}}/X$ e il riciclo la differenza. Per l'ilmenite, che non torna, la resa coincide con la frazione convertita in un solo passaggio, e tutto ciò che non reagisce esce con il residuo solido. I due reagenti hanno quindi destini diversi, e il bilancio complessivo dell'impianto chiude al cento per cento sull'idrogeno e al 40 per cento sull'ilmenite.

Ne segue la ragione per cui la colonia scava trentuno tonnellate di minerale per ogni tonnellata d'ossigeno mentre consuma pochissimo idrogeno: l'idrogeno è un reagente che gira, l'ilmenite è un reagente che passa. Nei processi industriali si cerca sempre di far girare ciò che costa e di far passare ciò che abbonda, e la geografia del pianeta decide quale dei due sia quale.

## Domande {#esercizi}

::: esercizio Il riciclo imperfetto [avanzato]
Se il separatore lascia nel riciclo il 5 per cento del prodotto formato, e quel prodotto esce poi con lo spurgo, quanto vale la resa complessiva dell'impianto con una conversione per passaggio del 20 per cento?
>>> soluzione
Il prodotto che torna indietro continua a girare e si perde solo con lo spurgo. Se tutto il prodotto trattenuto viene infine recuperato nei giri successivi, la resa resta prossima al cento per cento; se invece lo spurgo lo elimina, la perdita è la frazione di riciclo spurgata moltiplicata per il 5 per cento, e va calcolata caso per caso dal bilancio del prodotto.
:::

::: esercizio La portata del reattore [avanzato]
Un reattore deve produrre 50 moli al minuto di prodotto con una conversione per passaggio dell'8 per cento. Quanto valgono $G$ e $R$?
>>> soluzione
$G = 50/0{,}08 = 625$ moli al minuto; $R = 625 - 50 = 575$ moli al minuto, cioè 11,5 volte l'alimentazione fresca.
:::
