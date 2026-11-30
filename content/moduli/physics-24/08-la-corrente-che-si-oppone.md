---
id: m08
titolo: La corrente che si oppone
sottotitolo: Errore discusso dentro il relitto di un velivolo da carico, accanto all'elettromagnete del suo gancio, sulla lettura sbagliata della legge di Lenz secondo cui la corrente indotta si opporrebbe al flusso magnetico, sull'anello d'alluminio che salta all'accensione e viene attirato allo spegnimento, e sull'idea che un campo intenso basti a indurre una corrente
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: legge di Lenz e correnti parassite; flusso magnetico e legge di Faraday; autoinduzione e trasformatori; forze magnetiche sulle correnti
fonti: Libro della galassia, capitolo «Induzione elettromagnetica», paragrafo «Induzione ed equazioni di Maxwell»
---
## Il gancio del relitto {#gancio}

Il relitto Toten è un velivolo da carico precipitato anni fa nelle paludi a nord della colonia, durante una tempesta. La sua stiva è vuota, ma sotto la fusoliera pende ancora il gancio elettromagnetico con cui sollevava i container: un grosso nucleo di ferro avvolto da migliaia di spire. Thandiwe Mokoena lo ha collegato a una batteria portatile per controllare se la bobina sia ancora integra, e Tommaso Rizzi, che ha studiato la legge di Lenz da poco, ne approfitta per una prova. Infila sul nucleo un anello d'alluminio e prevede che cosa accadrà: quando la corrente passa nella bobina, dice, il campo nel nucleo crea un flusso attraverso l'anello, e la corrente indotta nell'anello si oppone a quel flusso, quindi l'anello viene respinto finché la corrente resta accesa.

## L'esperimento {#esperimento}

Thandiwe chiude l'interruttore. L'anello salta verso l'alto di qualche centimetro e ricade sul nucleo, dove resta fermo, mentre la corrente continua a scorrere nella bobina. Poi Thandiwe apre l'interruttore, e per un istante l'anello viene tirato verso il basso, contro la bobina. La previsione di Tommaso era giusta soltanto a metà: l'anello è respinto all'accensione, poi ricade, e allo spegnimento è addirittura attirato.

## L'errore {#errore}

La legge di Lenz riguarda la variazione del flusso: la corrente indotta si oppone al modo in cui il flusso cambia, qualunque sia il suo valore. La differenza con la lettura di Tommaso è tutta qui, e decide il comportamento dell'anello.

All'accensione la corrente nella bobina cresce in pochi millisecondi da zero al suo valore finale, e con essa cresce il flusso attraverso l'anello. La corrente indotta nell'anello produce un campo opposto a quello della bobina, per contrastare la crescita: l'anello diventa un magnete con il polo rivolto contro il polo uguale del nucleo, e viene respinto. È il salto.

Quando la corrente della bobina ha raggiunto il suo valore costante, il flusso attraverso l'anello smette di cambiare. Non c'è più variazione da contrastare, la forza elettromotrice indotta è nulla, e la corrente nell'anello si spegne in pochi millisecondi per effetto della sua resistenza. Senza corrente l'anello sfugge a ogni forza magnetica, e ricade. Un flusso costante, per quanto grande, lascia l'anello inerte.

Allo spegnimento il flusso cala rapidamente. Questa volta la corrente indotta nell'anello circola nel verso che sostiene il flusso, producendo un campo concorde con quello della bobina che sta svanendo: l'anello e il nucleo hanno ora poli opposti affacciati, e l'anello viene attirato. La corrente indotta si oppone alla variazione anche qui, sostenendo il flusso che sta calando.

## Un secondo equivoco {#secondo}

L'esperimento corregge anche un'altra idea che Tommaso aveva in testa: che un campo magnetico intenso basti a produrre una corrente in un conduttore vicino. Il gancio, acceso, produce nel nucleo un campo di oltre un tesla, decine di migliaia di volte il campo del pianeta, e l'anello appoggiato sopra resta inerte. La legge di Faraday lega la forza elettromotrice alla rapidità di variazione del flusso, e una bobina percorsa da corrente continua non induce nulla in un circuito fermo vicino a lei. Per indurre una corrente il flusso deve cambiare: perché cambia la corrente, perché il circuito si muove, perché il campo si sposta.

## Un anello con un taglio {#taglio}

Per completare la prova Thandiwe dà a Tommaso un secondo anello, identico al primo ma tagliato in un punto da una fessura sottile. All'accensione questo anello resta fermo. La forza elettromotrice si induce comunque lungo l'anello tagliato; il taglio impedisce soltanto alla corrente di circolare, e senza corrente nell'anello la forza magnetica è nulla. Infine Tommaso raffredda il primo anello nell'acqua gelida di un ruscello vicino e ripete l'accensione: l'anello freddo, con una resistenza minore, porta una corrente maggiore e salta più in alto.

## Il motore che resiste {#motore}

Prima di lasciare il relitto, Thandiwe mostra a Tommaso un'ultima conseguenza della legge di Lenz, nel motorino del verricello. Quando il motore gira, le sue bobine ruotano nel campo dei magneti, e in esse si induce una forza elettromotrice, come in un generatore. Per la legge di Lenz quella forza elettromotrice si oppone alla corrente che fa girare il motore, ed è chiamata forza controelettromotrice. All'avvio il motore è fermo, la forza controelettromotrice è nulla, e la corrente è limitata soltanto dalla piccola resistenza degli avvolgimenti: per un istante è molto grande. Man mano che il motore accelera, la forza controelettromotrice cresce e la corrente cala. Un motore bloccato da un carico eccessivo resta senza forza controelettromotrice e assorbe la corrente d'avvio per tutto il tempo, fino a bruciare gli avvolgimenti. Per questo i motori delle gru di {{colonia}} hanno protezioni che li staccano se restano fermi sotto tensione.

::: esercizio L'avvio del motore [medio]
Un motore a 48 V ha avvolgimenti da 0,40 Ω. Quale corrente assorbe all'avvio, e quale a regime, quando la forza controelettromotrice vale 46 V?
>>> soluzione
All'avvio $48/0{,}40 = 120$ A; a regime $(48 - 46)/0{,}40 = 5{,}0$ A.
:::

## Riassunto {#riassunto}

La legge di Lenz dice che la corrente indotta si oppone alla variazione del flusso, qualunque sia il valore del flusso stesso. Un anello d'alluminio infilato sul nucleo di un elettromagnete viene respinto mentre il flusso cresce, all'accensione, resta inerte quando il flusso è costante e viene attirato mentre il flusso cala, allo spegnimento. Un campo magnetico costante, per quanto intenso, lascia senza corrente un circuito fermo. Un anello tagliato non salta, perché la corrente non può circolare; un anello raffreddato salta di più, perché la sua resistenza è minore.

## Domande di controllo {#controllo}

::: esercizio Il magnete che si allontana [base]
Un magnete viene allontanato da una spira con il polo nord rivolto verso di essa. La spira lo attira o lo respinge?
>>> soluzione
Lo attira: il flusso attraverso la spira cala, e la corrente indotta crea un polo sud rivolto verso il nord del magnete, per sostenere il flusso.
:::

::: esercizio La corrente continua [base]
Un trasformatore ha il primario collegato a una batteria. Quale tensione si misura al secondario mentre la corrente nel primario è costante?
>>> soluzione
Nessuna: il flusso nel nucleo è costante, e nel secondario non si induce forza elettromotrice. Si osservano soltanto brevi impulsi quando si chiude o si apre il circuito.
:::

::: esercizio La corrente alternata [medio]
Se la bobina del gancio fosse alimentata con corrente alternata, che cosa farebbe l'anello?
>>> soluzione
Il flusso cambierebbe di continuo e l'anello porterebbe sempre una corrente indotta. In media prevale la repulsione, e l'anello resterebbe sollevato sopra il nucleo, scaldandosi per effetto Joule: è l'anello saltellante di Elihu Thomson.
:::
