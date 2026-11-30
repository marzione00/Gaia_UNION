---
id: m02
titolo: Il gas della miniera
sottotitolo: Capitolo scritto nelle gallerie di una miniera attiva, dove il contatore misura una roccia più radioattiva della media e un rivelatore registra il radon dell'aria, per ricavare la legge del decadimento, il tempo di dimezzamento e l'attività, seguire la catena dell'uranio fino al piombo e capire perché un gas nobile è il principale rischio radiologico di chi vive sottoterra
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:miniera
concetti: legge del decadimento e tempo di dimezzamento; attività e catene di decadimento; dose di radiazione e protezione
fonti: Libro della galassia, capitolo «Nuclei, decadimenti e datazioni», paragrafi «La legge del decadimento radioattivo», «Il decadimento alfa e l'effetto tunnel», «La dose di radiazione» ed «Errori frequenti»; per i limiti sul radon, il manuale dell'Organizzazione mondiale della sanità sul radon negli ambienti chiusi del 2009
c-rd: 3.8235*24/dayH
c-ug: 1000/238*6.022e23
c-lu: 0.6931/(4.468e9*3.156e7)
c-au: lu*ug/1e6
---
## Una visita alla miniera {#visita}

La miniera di Marmar si apre in un canyon laterale, a meno di un chilometro da {{colonia}}. Quattro persone vi estraggono silicati per il vetro e i semiconduttori da una pegmatite, una roccia a grana grossa ricca di quarzo e di feldspati che contiene qua e là piccoli cristalli di minerali d'uranio e di torio, e le sue gallerie, come quelle della città, sono pressurizzate e ventilate. Clotilde Bonacossa, la medica che segue la dosimetria dei coloni, vi scende una volta al mese per leggere i dosimetri dei minatori e controllare il rivelatore di radon. Questa volta porta con sé Arnaldo Sabatini e il suo contatore. All'ingresso il contatore crepita come in classe; davanti alla vena, venti metri più in basso, i colpi diventano una pioggia, decine al secondo. Arnaldo vuole sapere se quei colpi seguano una regola, o se la roccia emetta a caso.

Clotilde risponde che la risposta giusta è entrambe le cose: ogni singolo colpo arriva a caso, e la loro somma segue una regola precisa. Per vederlo bisogna guardare un nucleo alla volta, e poi una popolazione enorme di nuclei.

## Nuclei che non invecchiano {#caso}

Un nucleo instabile si trasforma in un altro nucleo in un istante che nessuna legge permette di prevedere. Un nucleo di uranio-238 può decadere fra un secondo o fra dieci miliardi di anni, e la probabilità che decada nel prossimo secondo è la stessa che aveva un miliardo di anni fa. I nuclei non invecchiano e non si consumano. Ogni specie instabile ha una sua probabilità di decadimento per unità di tempo, la **costante di decadimento** $\lambda$. In un campione con $N$ nuclei, in un intervallo breve $dt$ ne decadono in media $\lambda N\,dt$, e la diminuzione del numero di nuclei segue l'equazione
$$\frac{dN}{dt}=-\lambda N.$$
La sua soluzione è una funzione esponenziale:
$$N(t)=N_0\,e^{-\lambda t}.$$
Arnaldo osserva che è la stessa equazione che, in un altro corso, descriveva la carica di un condensatore che si scarica attraverso una resistenza. Clotilde conferma: in entrambi i casi la quantità che diminuisce si riduce in proporzione a quanta ce n'è.

Il **tempo di dimezzamento** $T_{1/2}$ è il tempo in cui decade metà dei nuclei presenti. Dopo un tempo di dimezzamento ne resta metà, dopo due un quarto, dopo tre un ottavo, dopo dieci circa un millesimo. La relazione con la costante di decadimento è $T_{1/2}=\ln2/\lambda$. La **vita media** $\tau=1/\lambda$ è il tempo medio di sopravvivenza di un nucleo, un po' più lungo del tempo di dimezzamento: $\tau\approx1{,}44\,T_{1/2}$. I tempi di dimezzamento conosciuti coprono un intervallo vertiginoso, da frazioni infinitesime di secondo a miliardi di volte l'età dell'universo.

## L'attività {#attivita}

Il contatore registra i decadimenti, uno per uno. Il numero di decadimenti al secondo di un campione è la sua **attività**, $R=\lambda N$, e si misura in becquerel: un becquerel è un decadimento al secondo. L'attività diminuisce con lo stesso andamento esponenziale del numero di nuclei, e dimezza nello stesso tempo. La vecchia unità, il curie, era l'attività di un grammo di radio-226, circa $3{,}7\cdot10^{10}$ becquerel.

Clotilde mostra ad Arnaldo come l'attività dipende dal tempo di dimezzamento. Un chilogrammo di uranio-238 contiene circa $2{,}53\cdot10^{24}$ nuclei, e con un tempo di dimezzamento di 4,47 miliardi di anni la costante di decadimento vale circa $4{,}9\cdot10^{-18}$ al secondo. L'attività è di circa {{au|1}} milioni di becquerel. Un grammo di radio-226, con un tempo di dimezzamento di 1600 anni, ha un'attività quasi tre milioni di volte maggiore di un grammo d'uranio. Nuclidi che vivono poco sono molto attivi e spariscono in fretta; nuclidi che vivono a lungo sono poco attivi e restano.

## La catena dell'uranio {#catena}

L'uranio-238 non decade direttamente in un nucleo stabile. Emette una particella alfa e diventa torio-234, che decade a sua volta, e così via, lungo una catena di quattordici decadimenti, otto alfa e sei beta, che termina nel piombo-206, stabile. Fra gli anelli della catena ci sono il radio-226, con un tempo di dimezzamento di 1600 anni, il **radon-222**, con un tempo di dimezzamento di 3,82 giorni, e una serie di nuclidi di vita breve: polonio-218, piombo-214, bismuto-214, polonio-214. Il torio-232 e l'uranio-235 hanno catene simili, che finiscono nel piombo-208 e nel piombo-207.

In una roccia rimasta indisturbata per milioni di anni la catena raggiunge l'**equilibrio secolare**: ogni anello decade con la stessa attività del capostipite. Un figlio che vive poco si accumula finché il numero di nuclei che decadono ogni secondo uguaglia quelli che arrivano dal padre. Nella vena di Marmar, quindi, per ogni decadimento dell'uranio-238 avvengono in media quattordici decadimenti lungo la catena, ed è per questo che una roccia con poco uranio fa crepitare il contatore così tanto. Gran parte dei colpi che Arnaldo sente viene dai raggi gamma dei figli, in particolare del piombo-214 e del bismuto-214, che seguono le particelle alfa e beta senza essere fermati dall'involucro del tubo.

## Il gas nobile {#radon}

Uno degli anelli della catena è diverso dagli altri. Il radon è un gas nobile, chimicamente inerte. Quando nasce dentro un granello di roccia, una parte degli atomi riesce a uscire nei pori e nelle fessure, si mescola all'aria e si sposta con essa. In una galleria chiusa, in una cantina o in una casa scavata nella roccia, il radon si accumula. Il gas in sé è respirato ed espirato; il guaio sono i suoi figli, polonio-218, piombo-214, bismuto-214 e polonio-214, che nascono in pochi minuti, si attaccano alle particelle di polvere e si depositano nei bronchi. Lì due di essi emettono particelle alfa, che depositano tutta la loro energia in pochi centesimi di millimetro di tessuto.

La storia del radon è lunga. Nel Cinquecento Georgius Agricola descrisse la malattia dei polmoni che uccideva giovani i minatori delle miniere d'argento dei monti metalliferi, fra la Sassonia e la Boemia; nel 1879 due medici, Härting e Hesse, la riconobbero come un tumore del polmone. Il collegamento con il radon fu chiarito nel Novecento, e oggi l'Organizzazione mondiale della sanità considera il radon la seconda causa di tumore del polmone dopo il fumo. Il suo manuale del 2009 raccomanda di mantenere la concentrazione media nelle abitazioni sotto i 100 becquerel per metro cubo e, dove non è possibile, comunque sotto i 300.

Il rivelatore di Marmar segna, nella galleria della vena, alcune centinaia di becquerel per metro cubo; nelle gallerie di servizio, più ventilate, poche decine. Clotilde spiega perché la ventilazione funziona così bene. Il radon decade con un tempo di dimezzamento di 3,82 giorni, circa {{rd|1}} giorni del pianeta. Se l'aria di una galleria si rinnova ogni due ore, la gran parte del radon viene portata fuori molto prima di decadere, e la concentrazione resta decine di volte più bassa di quella che si avrebbe in una galleria chiusa. In una città sigillata come {{colonia}}, dove l'aria viene ripulita e fatta ricircolare, il radon va rimosso con filtri o con ricambi d'aria esterna, e la sua concentrazione si sorveglia sala per sala.

## Dosi e precauzioni {#dose}

Clotilde ricorda ad Arnaldo che un'attività alta non significa da sola un rischio alto. Quello che conta per il corpo è l'energia che la radiazione vi deposita. La **dose assorbita** si misura in gray, un joule per chilogrammo di tessuto; la **dose equivalente**, in sievert, moltiplica la dose assorbita per un fattore che misura l'efficacia biologica della radiazione: 1 per i raggi gamma, i raggi X e gli elettroni, 20 per le particelle alfa. Sulla Terra una persona riceve in media dalla natura circa 2,4 millisievert all'anno, e circa metà di questa dose viene proprio dal radon. I dosimetri dei minatori di Marmar segnano un poco di più, e la colonia li tiene sotto i limiti di lavoro con turni, ventilazione e maschere filtranti nelle gallerie più cariche.

Risalendo verso l'uscita, Arnaldo riassume la giornata. Ogni nucleo decade a caso; un campione grande decade con una legge esponenziale; una catena di decadimenti raggiunge l'equilibrio; un gas nobile può portare la radioattività della roccia fin dentro i polmoni. Clotilde aggiunge l'ultimo punto: la stessa legge che rende pericoloso il radon rende preziose le rocce, perché il loro decadimento, lentissimo e regolare, è un orologio.

## Domande di controllo {#controllo}

::: esercizio Un campione di radon [base]
Un campione d'aria contiene radon con un'attività di 800 Bq. Quanto vale l'attività dopo 3,82 giorni, e dopo 15,3 giorni?
>>> soluzione
Dopo un tempo di dimezzamento vale 400 Bq; 15,3 giorni sono quattro tempi di dimezzamento, e l'attività vale $800/16=50$ Bq.
:::

::: esercizio L'attività dell'uranio [medio]
Calcolate l'attività di un chilogrammo di uranio-238, con $T_{1/2}=4{,}47\times10^9$ anni e un anno di $3{,}156\times10^7$ s.
>>> soluzione
$N=1000/238\times6{,}022\times10^{23}\approx2{,}53\times10^{24}$; $\lambda=0{,}693/(4{,}47\times10^9\times3{,}156\times10^7)\approx4{,}9\times10^{-18}$ s⁻¹; $R=\lambda N\approx{{au|1}}\times10^6$ Bq.
:::

::: esercizio La vita media [base]
Quanto vale la vita media del radon-222? Quale frazione dei nuclei sopravvive dopo una vita media?
>>> soluzione
$\tau=T_{1/2}/\ln2=3{,}82/0{,}693\approx5{,}5$ giorni. Dopo una vita media sopravvive la frazione $e^{-1}\approx0{,}37$.
:::

::: esercizio La galleria ventilata [avanzato]
In una galleria il radon entra a ritmo costante ed esce sia decadendo, con $\lambda=0{,}0076$ all'ora, sia con l'aria, che si rinnova con un ritmo $k$. All'equilibrio la concentrazione è proporzionale a $1/(\lambda+k)$. Di quanto si riduce passando da una galleria chiusa a una con $k=0{,}5$ all'ora?
>>> soluzione
Il rapporto vale $(\lambda+k)/\lambda=(0{,}0076+0{,}5)/0{,}0076\approx67$: la concentrazione scende di quasi settanta volte.
:::
