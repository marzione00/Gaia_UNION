---
id: m15
titolo: La settimana della vasca lattiginosa
sottotitolo: Cronaca della colonia dopo un'eruzione, letta con l'alcalinità e con la curva di titolazione
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:faro
concetti: neutralizzazione e stechiometria; acidi e basi forti; equilibri dei carbonati e precipitazione del calcare; pH e pOH; sali che cambiano il pH
fonti: Libro della galassia, capitoli «Acidi, basi e pH» e «Soluzioni tampone»; D. K. Nordstrom, R. B. McCleskey, J. W. Ball, Applied Geochemistry 24 (2009) 191-207, sulla formazione delle acque acido-solfatiche; il bollettino è di fantasia
c-vp: 800000
c-alk: 0.002
c-nalk: vp*alk
c-inp: 1200
c-tex: nalk/inp
c-exc: 2*inp-nalk
c-hx: exc/vp
c-phx: -log10(hx)
c-vm3: vp/1000
---
## Bollettino di {{colonia}}, primo giorno {#giorno1}

Alle 6.40 del mattino, ora della colonia, il geyser minore a valle del faro ha avuto l'eruzione più lunga mai registrata: undici minuti, con una colonna di vapore visibile dall'approdo. Nessun danno alle strutture. La squadra del faro segnala che, dopo l'eruzione, una nuova bocca di vapore si è aperta sul fianco della collina, a una cinquantina di metri dalla Vasca bassa, la pozza naturale che la colonia usa per lavare le attrezzature delle miniere. Il vapore ha odore di uova marce.

## Secondo giorno {#giorno2}

La Vasca bassa ha cambiato aspetto. L'acqua, che di solito è limpida e azzurrina, è diventata lattiginosa. La chimica Hana Rautio ha misurato il pH: 7,9, appena più basso del solito, che è di 8,4. Le misure di ieri sera davano 8,2. La vasca resta utilizzabile, ma la squadra delle miniere è invitata a usare guanti.

*Nota per lo studente.* L'odore della nuova bocca è quello dell'acido solfidrico. A contatto con l'ossigeno disciolto l'acido solfidrico si ossida in parte a zolfo elementare, che forma particelle finissime sospese nell'acqua e la rende lattiginosa, e in parte, attraverso passaggi successivi in cui intervengono anche microrganismi, ad acido solforico. È lo stesso processo che, su scala più lunga, produce le acque acido-solfatiche descritte nel registro delle sorgenti.

## Terzo giorno {#giorno3}

Questa mattina il pH della Vasca bassa era 3,2. Il Consiglio della colonia ha chiuso la vasca. Molti coloni chiedono come sia possibile che il pH sia sceso di mezza unità in un giorno e di quasi cinque unità nella notte successiva. Hana Rautio ha promesso una spiegazione per il prossimo bollettino.

## Quarto giorno: la spiegazione {#giorno4}

Hana Rautio scrive per il bollettino.

«La Vasca bassa contiene circa {{vm3|0}} metri cubi d'acqua. Come tutte le acque della famiglia dei geyser, è debolmente basica perché contiene ioni idrogenocarbonato: circa due millimoli per litro. Questo idrogenocarbonato è una base, e l'insieme delle basi presenti in un'acqua, capaci di neutralizzare un acido forte, si chiama alcalinità. In tutta la vasca l'alcalinità corrisponde a circa {{nalk|0}} moli di base.

Le misure della nuova bocca indicano che nella vasca entra acido solforico in quantità equivalente a circa {{inp|0}} moli di ione ossonio al giorno. Finché c'è idrogenocarbonato, ogni protone che entra viene catturato:

$$\mathrm{HCO_3^-} + \mathrm{H_3O^+} \rightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O} .$$

Il pH scende lentamente, perché il rapporto fra idrogenocarbonato e anidride carbonica cambia di poco: è ciò che accade in una soluzione tampone, come spiega il capitolo [Soluzioni tampone](unit:chemistry-22#tampone) del libro. Dopo circa {{tex|1}} giorni di afflusso, però, l'alcalinità si è esaurita. Da quel momento ogni protone in più resta libero, e poiché nell'acqua ne restavano pochissimi, bastano poche centinaia di moli per far scendere il pH di diverse unità. È lo stesso salto che si osserva nel punto di equivalenza di una titolazione, discusso nel paragrafo [Le titolazioni acido-base](unit:chemistry-22#titolazioni).

Alla fine del secondo giorno di afflusso l'acido in eccesso è di circa {{exc|0}} moli, distribuite in {{vm3|0}} metri cubi: una concentrazione di circa {{hx}} moli per litro, cioè un pH di circa {{phx|1}}. È vicino al valore misurato, 3,2; la piccola differenza rientra nell'incertezza della stima dell'afflusso.»

## Quinto giorno {#giorno5}

Il Consiglio ha discusso tre proposte. La prima, svuotare la vasca, è stata respinta: la vasca si riempirebbe di nuovo con la stessa acqua acida. La seconda, aggiungere calce, è stata giudicata utile soltanto come misura temporanea, perché l'afflusso di acido continua e la calce andrebbe aggiunta ogni giorno. La terza, deviare il ruscello che scende dalla nuova bocca di vapore verso il canale di ghiaia calcarea costruito per l'acqua della miniera abbandonata, è stata approvata. Il tecnico Davide Orsini avverte che il canale dovrà essere controllato più spesso, perché l'acido in più consumerà il calcare più rapidamente.

## Ottavo giorno {#giorno8}

Il ruscello è stato deviato ieri sera. Il pH della Vasca bassa è risalito a 4,1 grazie alla calce aggiunta nella notte e all'acqua pulita del geyser maggiore. La vasca resterà chiusa finché il pH non tornerà sopra 7 per tre giorni consecutivi. Il Consiglio ringrazia la squadra del faro, che ha segnalato la nuova bocca in tempo.

## Come si misura l'alcalinità {#misura}

Il bollettino della settimana successiva ha pubblicato, su richiesta di molti coloni, il metodo con cui Hana misura l'alcalinità delle vasche. Si preleva un volume noto di campione, per esempio cento millilitri, e vi si aggiunge goccia a goccia una soluzione di acido cloridrico di concentrazione nota, mescolando e seguendo il pH con un elettrodo a vetro. All'inizio il pH scende lentamente, perché l'acido trasforma l'idrogenocarbonato in anidride carbonica. Quando quasi tutto l'idrogenocarbonato è stato consumato il pH precipita, e la titolazione si ferma convenzionalmente a pH 4,5, dove le basi del campione sono state neutralizzate. Il volume di acido usato, moltiplicato per la sua concentrazione e diviso per il volume del campione, dà l'alcalinità in moli per litro.

Senza pH-metro si usa un indicatore che vira intorno a quel valore, per esempio il verde di bromocresolo, e si ferma l'aggiunta al cambiamento di colore. La misura richiede pochi minuti e un'attrezzatura minima, e permette di sapere in anticipo quanto acido una vasca può ancora ricevere.

## Che cosa insegna la cronaca {#lezione}

La settimana della vasca lattiginosa contiene in piccolo due idee della chimica delle acque. La prima è l'alcalinità: un'acqua resiste a un acido finché ha basi da consumare, e la quantità di quelle basi conta più del suo pH iniziale. Un'acqua con pH 8,4 e poca alcalinità crolla prima di un'acqua con pH 7,5 e molta alcalinità. La seconda è la forma della curva: il pH di un'acqua che riceve acido scende poco per lungo tempo e poi precipita. Chi osserva soltanto il pH, trascurando l'alcalinità, ha l'impressione che il disastro arrivi all'improvviso; chi misura l'alcalinità può prevederlo.

## Domande di controllo {#controllo}

::: esercizio Il giorno del crollo [base]
Con un afflusso di {{inp|0}} moli di ione ossonio al giorno e un'alcalinità di {{nalk|0}} moli, dopo quanto tempo la vasca perde la sua capacità di neutralizzare l'acido? Quanto tempo avrebbe resistito con un'alcalinità di 5 millimoli per litro?
>>> soluzione
Dopo ${{nalk|0}}/{{inp|0}} \approx {{tex|1}}$ giorni. Con 5 millimoli per litro l'alcalinità sarebbe di 4000 moli e la vasca avrebbe resistito circa 3,3 giorni.
:::

::: esercizio pH e alcalinità [medio]
Due vasche hanno lo stesso volume. La prima ha pH 8,4 e alcalinità 0,5 millimoli per litro, la seconda pH 7,6 e alcalinità 3 millimoli per litro. Quale resiste più a lungo allo stesso afflusso di acido forte? Perché il pH iniziale non basta a deciderlo?
>>> soluzione
La seconda, che contiene sei volte più base. Il pH iniziale dice in quale rapporto si trovano le forme della coppia idrogenocarbonato e anidride carbonica, mentre la resistenza all'acido dipende dalla quantità totale di base presente, cioè dall'alcalinità.
:::
