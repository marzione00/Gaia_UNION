---
id: m12
titolo: Il contatore di energia
sottotitolo: Dalle lamine di zinco di Edison al disco rotante di Bláthy, fino ai contatori elettronici che moltiplicano tensione e corrente migliaia di volte al secondo, raccontati attorno a un vecchio contatore ritrovato in una cassa
tipo: strumento
livello: applica
minuti: 30
luogo: minore:attrezzatura
concetti: potenza; costo energetico; rendimento; lavoro di una forza variabile
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafo [«Potenza, rendimento e costo energetico»](unit:physics-08#s-3-6); storia dei contatori elettrici della Ganz, della Westinghouse e della Thomson-Houston; G. Ferraris, Rotazioni elettrodinamiche prodotte per mezzo di correnti alternate, Atti della Reale Accademia delle Scienze di Torino (1888); comunicati di Enel e di e-distribuzione sul sistema Telegestore (2001-2017)
c-ee: 10/600
c-pp: 10/600*3600/60
---
## La cassa dell'officina {#cassa}

In una cassa di attrezzatura arrivata con i primi coloni e mai aperta, Oksana Hrytsenko trova un oggetto inatteso: un contatore elettrico a disco, con una finestrella di vetro, un disco di alluminio orizzontale con una tacca rossa sul bordo e una fila di rulli numerati. Qualcuno lo aveva portato dalla Terra come pezzo di ricambio per un impianto che poi non fu mai costruito. Oksana lo collega a una linea di prova, e il disco comincia a girare. Ananya Rao chiede come faccia una ruota a misurare l'energia.

## Che cosa misura un contatore {#misura}

Un contatore elettrico misura l'energia che un impianto preleva dalla rete. La potenza elettrica assorbita da un apparecchio, in ogni istante, è il prodotto della tensione per la corrente, e l'energia è la somma, nel tempo, delle potenze istante per istante: l'area sotto il grafico della potenza in funzione del tempo. Il contatore, quindi, deve fare due operazioni, una moltiplicazione e una somma continua, e i diversi contatori della storia le hanno fatte in modi molto diversi.

## Le lamine di zinco {#edison}

Quando, negli anni Ottanta dell'Ottocento, le prime centrali elettriche cominciarono a vendere elettricità, il problema di misurarla si pose subito. Thomas Edison, per le sue reti a corrente continua, usò un contatore elettrochimico. Una piccola frazione della corrente del cliente attraversava una cella con due lamine di zinco immerse in una soluzione salina, e la corrente trasportava zinco da una lamina all'altra. Ogni mese un tecnico pesava le lamine: la massa di zinco trasportata era proporzionale alla carica elettrica passata, e, con la tensione della rete costante, all'energia consumata. Il contatore funzionava, ma il cliente doveva fidarsi della bilancia della compagnia elettrica.

## Il disco rotante {#disco}

Con la diffusione della corrente alternata servì un principio diverso. Nel 1888 Galileo Ferraris, a Torino, pubblicò il principio del campo magnetico rotante: due bobine percorse da correnti alternate sfasate producono un campo magnetico che ruota, e il campo rotante trascina un disco metallico, inducendovi correnti. Nello stesso anno Oliver Shallenberger, alla Westinghouse, costruì un contatore a induzione che misurava la carica, e nell'autunno del 1889 l'ingegnere ungherese Ottó Bláthy presentò alla fiera di Francoforte, per la fabbrica Ganz, il primo contatore a induzione che misurava direttamente l'energia. Il contatore ritrovato nella cassa è un discendente diretto di quello di Bláthy.

Dentro il contatore, una bobina collegata alla tensione della rete e una bobina percorsa dalla corrente del cliente producono, insieme, un campo che fa girare il disco di alluminio con una coppia proporzionale al prodotto della tensione per la corrente, cioè alla potenza. Un magnete permanente frena il disco, con una forza proporzionale alla sua velocità. Il disco raggiunge una velocità di regime alla quale le due azioni si equilibrano, e questa velocità è proporzionale alla potenza assorbita. Il numero di giri, in un intervallo di tempo, è quindi proporzionale all'energia: il disco somma da solo le potenze nel tempo, e i rulli contano i giri.

Sulla targhetta del contatore c'è una costante: seicento giri per chilowattora. Oksana conta dieci giri della tacca rossa in sessanta secondi, con una stufa collegata alla linea di prova. L'energia consumata in quel minuto vale dieci seicentesimi di chilowattora, circa {{ee|4}} kWh, e la potenza della stufa è l'energia divisa per il tempo, circa {{pp|2}} kW. È lo stesso calcolo che si può fare con il contatore di casa, contando i giri o, nei contatori elettronici, i lampeggi di una spia.

## L'elettronica {#elettronico}

I contatori a disco hanno servito il mondo per un secolo. Dalla fine del Novecento sono stati sostituiti da contatori elettronici, che misurano la tensione e la corrente migliaia di volte al secondo, moltiplicano i due valori per ottenere la potenza istantanea e sommano i prodotti, ciascuno moltiplicato per l'intervallo di campionamento. È il calcolo dell'area sotto il grafico della potenza, fatto con piccoli rettangoli, come il lavoro di una forza variabile si calcola per piccoli tratti.

L'Italia ha avuto un ruolo pionieristico. Dal 2001 Enel sostituì i contatori elettromeccanici dei suoi clienti con contatori elettronici leggibili a distanza, e intorno al 2006 ne aveva installati circa trenta milioni, uno dei primi programmi di questa scala al mondo. Dal 2017 una seconda generazione di contatori ha cominciato a sostituire la prima. Un contatore elettronico registra l'energia per fasce orarie, misura i picchi di potenza e può limitare la potenza prelevata quando supera quella del contratto.

## Il contatore della colonia {#colonia}

La centrale di {{colonia}} usa contatori elettronici su ogni modulo, e il registro dei consumi che Oksana consulta ogni settimana è costruito con le loro letture. Il contatore a disco della cassa finisce in una vetrina della scuola, accanto a un cartello con la costante dei giri. Ananya propone di usarlo per un esperimento: misurare la potenza di apparecchi diversi contando i giri, e confrontarla con quella stampata sulle loro targhette. Il rendimento di uno scaldabagno, per esempio, si può misurare confrontando l'energia letta al contatore con l'energia necessaria a riscaldare l'acqua, calcolata a parte.

## Perché il disco gira piano {#piano}

Un dettaglio del contatore a disco incuriosisce Ananya: il disco gira lentamente, pochi giri al minuto anche con una stufa accesa. La lentezza è voluta. Il freno magnetico, che rende la velocità del disco proporzionale alla potenza, funziona bene soltanto a velocità basse, dove l'attrito dei perni e la resistenza dell'aria sono trascurabili rispetto alla sua azione. A velocità alte l'attrito dei perni, che non cresce in proporzione alla velocità, falserebbe la misura. I costruttori scelsero quindi dischi leggeri, perni su pietre dure come quelle degli orologi e una costante di qualche centinaio di giri per chilowattora: un compromesso fra la precisione e la leggibilità.

I contatori elettronici hanno risolto il problema in un altro modo, senza parti in movimento. La loro precisione, oggi, è di qualche decimo di punto percentuale, e la norma europea sugli strumenti di misura ne fissa le tolleranze. La differenza fra un contatore a disco e uno elettronico è quindi la stessa che separa due modi di calcolare un'area sotto una curva: con una macchina che somma in modo continuo, o con un calcolatore che somma molti rettangoli sottili.

## Esercizi {#esercizi}

::: esercizio Contare i giri [base]
Con lo stesso contatore, una lampada fa compiere al disco 3 giri in 2 minuti. Qual è la sua potenza?
>>> soluzione
Energia: $3/600 = 0{,}005$ kWh in $1/30$ di ora. Potenza: $0{,}005 \times 30 = 0{,}15$ kW, cioè 150 W.
:::

::: esercizio La bilancia di Edison [medio]
Spiega perché il contatore a zinco di Edison misurava l'energia soltanto a patto che la tensione della rete restasse costante.
>>> soluzione
La massa di zinco trasportata è proporzionale alla carica, cioè al prodotto della corrente per il tempo. L'energia è la carica per la tensione: se la tensione varia, la stessa carica corrisponde a energie diverse, e la pesata dello zinco smette di misurare l'energia.
:::
