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

::: figura libro-passaggi
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":44,"sy":2.0,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]],"yt":[[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]]},{"t":"text","p":[40,30],"s":"resa complessiva (%)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"numero di passaggi","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":44,"sy":2.0,"pts":[[0,100.0],[1,95.0],[2,90.25],[3,85.7375],[4,81.450625],[5,77.3780937],[6,73.5091891],[7,69.8337296],[8,66.3420431],[9,63.024941],[10,59.8736939]],"c":"force3","w":2.4},{"t":"circle","p":[124,60.0,3],"c":"force3"},{"t":"circle","p":[168,69.5,3],"c":"force3"},{"t":"circle","p":[212,78.5,3],"c":"force3"},{"t":"circle","p":[256,87.1,3],"c":"force3"},{"t":"circle","p":[300,95.2,3],"c":"force3"},{"t":"circle","p":[344,103.0,3],"c":"force3"},{"t":"circle","p":[388,110.3,3],"c":"force3"},{"t":"circle","p":[432,117.3,3],"c":"force3"},{"t":"circle","p":[476,124.0,3],"c":"force3"},{"t":"circle","p":[520,130.3,3],"c":"force3"},{"t":"text","p":[528,134.3],"s":"95% per passaggio","c":"force3","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2.0,"pts":[[0,100.0],[1,90.0],[2,81.0],[3,72.9],[4,65.61],[5,59.049],[6,53.1441],[7,47.82969],[8,43.046721],[9,38.7420489],[10,34.867844]],"c":"force2","w":2.4},{"t":"circle","p":[124,70.0,3],"c":"force2"},{"t":"circle","p":[168,88.0,3],"c":"force2"},{"t":"circle","p":[212,104.2,3],"c":"force2"},{"t":"circle","p":[256,118.8,3],"c":"force2"},{"t":"circle","p":[300,131.9,3],"c":"force2"},{"t":"circle","p":[344,143.7,3],"c":"force2"},{"t":"circle","p":[388,154.3,3],"c":"force2"},{"t":"circle","p":[432,163.9,3],"c":"force2"},{"t":"circle","p":[476,172.5,3],"c":"force2"},{"t":"circle","p":[520,180.3,3],"c":"force2"},{"t":"text","p":[528,184.3],"s":"90% per passaggio","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2.0,"pts":[[0,100.0],[1,80.0],[2,64.0],[3,51.2],[4,40.96],[5,32.768],[6,26.2144],[7,20.97152],[8,16.777216],[9,13.4217728],[10,10.7374182]],"c":"force","w":2.4},{"t":"circle","p":[124,90.0,3],"c":"force"},{"t":"circle","p":[168,122.0,3],"c":"force"},{"t":"circle","p":[212,147.6,3],"c":"force"},{"t":"circle","p":[256,168.1,3],"c":"force"},{"t":"circle","p":[300,184.5,3],"c":"force"},{"t":"circle","p":[344,197.6,3],"c":"force"},{"t":"circle","p":[388,208.1,3],"c":"force"},{"t":"circle","p":[432,216.4,3],"c":"force"},{"t":"circle","p":[476,223.2,3],"c":"force"},{"t":"circle","p":[520,228.5,3],"c":"force"},{"t":"text","p":[528,224.5],"s":"80% per passaggio","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2.0,"pts":[[0,100.0],[1,70.0],[2,49.0],[3,34.3],[4,24.01],[5,16.807],[6,11.7649],[7,8.23543],[8,5.764801],[9,4.0353607],[10,2.8247525]],"c":"force4","w":2.4},{"t":"circle","p":[124,110.0,3],"c":"force4"},{"t":"circle","p":[168,152.0,3],"c":"force4"},{"t":"circle","p":[212,181.4,3],"c":"force4"},{"t":"circle","p":[256,202.0,3],"c":"force4"},{"t":"circle","p":[300,216.4,3],"c":"force4"},{"t":"circle","p":[344,226.5,3],"c":"force4"},{"t":"circle","p":[388,233.5,3],"c":"force4"},{"t":"circle","p":[432,238.5,3],"c":"force4"},{"t":"circle","p":[476,241.9,3],"c":"force4"},{"t":"circle","p":[520,244.4,3],"c":"force4"},{"t":"text","p":[252,222.0],"s":"70% per passaggio","c":"force4","size":11,"a":"end"}]}
---
Resa complessiva in funzione del numero di passaggi, per rese costanti dei singoli passaggi. Anche rese elevate, quando si moltiplicano molte volte, portano a una resa complessiva bassa.
:::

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
