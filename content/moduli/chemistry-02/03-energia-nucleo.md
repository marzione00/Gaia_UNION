---
id: m03
titolo: La massa che manca e gli orologi delle rocce
sottotitolo: Difetto di massa ed energia di legame dei nuclei, decadimenti radioattivi, tempo di dimezzamento e datazione delle colate di {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: difetto di massa ed energia di legame; radioattività e decadimenti; tempo di dimezzamento; isotopi come traccianti; unità di massa atomica; notazione dei nuclidi
fonti: M. Wang e altri, The AME 2020 atomic mass evaluation, Chinese Physics C 45 (2021) 030003; R. H. Steiger, E. Jäger, Subcommission on geochronology. Convention on the use of decay constants in geo- and cosmochronology, Earth and Planetary Science Letters 36 (1977) 359-362; G. B. Dalrymple, The Age of the Earth, Stanford University Press, 1991; Libro della galassia, capitolo «Atomi, isotopi e massa media», paragrafi «Radioattività» e «Difetto di massa»
c-dhe: 2*1.007825+2*1.008665-4.002603
c-ehe: dhe*931.494
c-ehn: ehe/4
c-dfe: 26*1.007825+30*1.008665-55.934936
c-efe: dfe*931.494
c-efn: efe/56
c-th: 1.248e9
c-lam: ln(2)/th
c-r: 0.025
c-age: 1/lam*ln(1+r/0.1072)/1e6
c-fk: exp(-lam*age*1e6)*100
c-hf: 4*1.007825-4.002603
c-pf: hf/(4*1.007825)*100
---
## Un conto che non torna {#conto}

Nel diario del laboratorio di {{colonia}} c'è una pagina che Matteo Brizzi ha riempito di calcoli il secondo giorno di lavoro. Ha sommato le masse di due protoni, due neutroni e due elettroni, i costituenti di un atomo di elio 4, e ha confrontato il risultato con la massa dell'atomo di elio misurata dallo spettrometro. I due numeri differiscono di circa tre centesimi di unità: l'atomo di elio pesa meno dei suoi pezzi. Matteo ha cercato a lungo l'errore nei suoi conti. Non c'era.

Questo capitolo spiega la massa che manca, la collega all'energia che tiene insieme i nuclei e alla loro instabilità, e mostra come i nuclei instabili diventino orologi con cui Kofi Mensah, il geologo della colonia, data le colate di lava del pianeta.

## Il difetto di massa {#difetto}

Usando le masse degli atomi di idrogeno, che comprendono già un elettrone, la massa dei costituenti di un atomo di elio 4 è $2 \times 1{,}007825 + 2 \times 1{,}008665 = 4{,}032980$ unità. La massa misurata dell'atomo di elio 4 è 4,002603. La differenza

$$\Delta m = {{dhe|6}}\, u$$

si chiama difetto di massa. La spiegazione viene dalla relatività: una massa $\Delta m$ equivale a un'energia $E = \Delta m\, c^2$. Quando due protoni e due neutroni si uniscono in un nucleo di elio, liberano un'energia pari al difetto di massa moltiplicato per $c^2$; per separarli di nuovo bisogna restituire la stessa energia. Questa energia si chiama energia di legame del nucleo.

Per i nuclei conviene usare l'elettronvolt, l'energia acquistata da un elettrone attraverso una differenza di potenziale di un volt, e i suoi multipli. Un'unità di massa atomica equivale a circa 931,494 megaelettronvolt. L'energia di legame dell'elio 4 è quindi di circa {{ehe|1}} megaelettronvolt, cioè {{ehn|2}} per ogni nucleone.

## La curva dell'energia di legame {#curva}

Lo stesso calcolo per il ferro 56, con 26 protoni e 30 neutroni, dà un difetto di massa di {{dfe|4}} unità e un'energia di legame di circa {{efe|0}} megaelettronvolt, cioè {{efn|2}} per nucleone. L'energia di legame per nucleone, calcolata per tutti i nuclidi, disegna una curva caratteristica. Sale rapidamente dai nuclei leggeri, raggiunge un massimo di circa 8,8 megaelettronvolt nella regione del ferro e del nichel, e poi scende lentamente fino all'uranio, con circa 7,6.

La forma della curva spiega da dove viene l'energia nucleare. Unire nuclei leggeri in nuclei più pesanti, la fusione, porta verso la cima della curva e libera energia: è ciò che accade al centro delle stelle, dove quattro nuclei di idrogeno diventano un nucleo di elio e circa lo {{pf|2}}% della loro massa si trasforma in energia. Spezzare nuclei pesanti in nuclei più leggeri, la fissione, porta anch'essa verso la cima e libera energia: è ciò che accade nei reattori a uranio. I nuclei vicini al ferro sono i più legati, e nessuna delle due trasformazioni libera energia a partire da essi.

Le energie in gioco sono milioni di volte maggiori di quelle delle reazioni chimiche. La combustione di una molecola di metano libera circa nove elettronvolt; la formazione di un nucleo di elio ne libera circa ventotto milioni. Per questo le reazioni chimiche lasciano invariata la massa entro qualunque misura di laboratorio, e la legge di conservazione della massa di Lavoisier vale in chimica con un'ottima approssimazione, mentre nelle reazioni nucleari la variazione di massa si misura facilmente.

## I nuclei che si trasformano {#decadimenti}

Un nucleo con troppi o troppo pochi neutroni rispetto ai protoni è instabile e si trasforma spontaneamente in un nucleo più stabile, emettendo radiazioni. I decadimenti più comuni sono tre. Nel decadimento alfa il nucleo emette una particella alfa, cioè un nucleo di elio 4: il numero atomico diminuisce di due e il numero di massa di quattro. Nel decadimento beta meno un neutrone si trasforma in un protone emettendo un elettrone e un antineutrino: il numero atomico aumenta di uno e il numero di massa resta lo stesso. Nel decadimento beta più, o nella cattura elettronica, un protone diventa un neutrone: il numero atomico diminuisce di uno. Dopo un decadimento il nucleo figlio resta spesso in uno stato eccitato e si diseccita emettendo un fotone gamma.

Il potassio 40, presente in tutte le rocce con potassio, decade nei due modi beta. Nell'89% circa dei casi diventa calcio 40 per decadimento beta meno; nell'11% circa diventa argon 40 per cattura elettronica. L'argon è un gas nobile, che non partecipa ai legami del minerale: quando una lava fonde, l'argon accumulato sfugge; quando la lava si solidifica, il cristallo comincia a trattenere l'argon prodotto da quel momento in poi.

## La legge del decadimento {#legge}

Il decadimento di un singolo nucleo è un evento casuale: non si può prevedere quando avverrà. Per un grande numero di nuclei, però, la frazione che decade in un intervallo di tempo è costante. Ne segue che il numero di nuclei ancora presenti diminuisce in modo esponenziale:

$$N(t) = N_0\, e^{-\lambda t} ,$$

dove $\lambda$ è la costante di decadimento. Il tempo di dimezzamento $t_{1/2}$ è il tempo dopo il quale resta metà dei nuclei, e vale $t_{1/2} = \ln 2/\lambda$. Per il potassio 40 il tempo di dimezzamento è di circa 1,25 miliardi di anni. Dopo un tempo di dimezzamento resta metà del potassio 40 iniziale, dopo due un quarto, dopo tre un ottavo, indipendentemente da quanto ce n'era all'inizio e dalle condizioni chimiche o fisiche della roccia. È questa indipendenza a fare dei nuclei radioattivi degli orologi affidabili.

## Quanto è radioattivo un sasso {#attivita}

Il numero di decadimenti al secondo si chiama attività e si misura in becquerel, un decadimento al secondo. Dalla legge del decadimento segue che l'attività è proporzionale al numero di nuclei presenti, $A = \lambda N$. Un chilogrammo di basalto con l'1% di potassio contiene dieci grammi di potassio, di cui circa lo 0,0117% è potassio 40: poco più di un milligrammo, cioè circa $1{,}8\cdot10^{19}$ nuclei. Con una costante di decadimento di circa $1{,}76\cdot10^{-17}$ al secondo, l'attività risulta di circa 310 becquerel. Il basalto della colata è quindi debolmente radioattivo, come quasi tutte le rocce, e l'effetto si misura con un rivelatore sensibile ma resta molto lontano da qualunque livello pericoloso.

Il confronto fra il numero di nuclei e l'attività mostra perché i tempi di dimezzamento lunghi danno attività basse. Diciotto miliardi di miliardi di nuclei producono trecento decadimenti al secondo, perché ogni nucleo ha una probabilità minuscola di decadere in un secondo. Un isotopo con un tempo di dimezzamento di un giorno, a parità di nuclei, avrebbe un'attività centinaia di miliardi di volte maggiore.

## L'età di una colata {#datazione}

Kofi ha raccolto un campione di basalto da una colata che attraversa la piana a nord di {{colonia}}. Lo spettrometro misura nel campione il potassio 40 e l'argon 40 prodotto dal decadimento, e dà un rapporto fra il secondo e il primo di {{r|3}}. Ogni atomo di argon 40 rappresenta un decadimento avvenuto dopo la solidificazione, ma soltanto una frazione dei decadimenti, circa 0,107, produce argon. Tenendone conto, l'età della roccia si ricava dalla legge del decadimento:

$$t = \frac{1}{\lambda}\,\ln\!\left(1 + \frac{1}{0{,}107}\,\frac{^{40}\mathrm{Ar}}{^{40}\mathrm{K}}\right) \approx {{age|0}}\ \text{milioni di anni} .$$

In quel tempo il potassio 40 si è ridotto al {{fk|1}}% della quantità iniziale. Il metodo poggia su tre ipotesi, che Kofi verifica una per una: che al momento della solidificazione la roccia non contenesse argon, che dopo non ne abbia perso né guadagnato, e che il potassio non sia stato aggiunto o rimosso da acque circolanti. Su un pianeta senz'aria c'è un vantaggio, perché manca l'argon atmosferico che sulla Terra contamina i campioni. C'è anche una complicazione: i raggi cosmici, che raggiungono il suolo senza schermo, producono nelle rocce di superficie piccole quantità di argon e di altri isotopi. Per questo i campioni migliori si prelevano a qualche metro di profondità, dove i raggi cosmici non arrivano.

## Altri orologi {#orologi}

Il potassio 40 è adatto alle rocce vulcaniche di età compresa fra qualche centinaio di migliaia e qualche miliardo di anni. Per altri intervalli servono altri isotopi. L'uranio 238 e l'uranio 235, che decadono attraverso lunghe catene fino a due isotopi diversi del piombo, con tempi di dimezzamento di circa 4,5 e 0,7 miliardi di anni, datano i minerali più antichi con un controllo interno: i due orologi devono dare la stessa età. Il carbonio 14, con un tempo di dimezzamento di circa 5730 anni, data i resti organici fino a circa cinquantamila anni, ed è inutile su un pianeta senza biosfera come {{pianeta}}.

Sul regolito della colonia Kofi usa anche orologi di tipo diverso, che misurano da quanto tempo una roccia si trova in superficie invece della sua età di formazione. I raggi cosmici producono nei minerali esposti isotopi rari, come il neon 21, a un ritmo noto: misurando quanto neon 21 si è accumulato, si ricava per quanto tempo il sasso è rimasto esposto. È così che si stima l'età di un cratere, datando i blocchi che l'impatto ha portato in superficie.

## Domande di controllo {#controllo}

::: esercizio Il legame del deuterio [medio]
Il deuterio ha una massa atomica di 2,014102 unità. Calcola la sua energia di legame per nucleone e confrontala con quella dell'elio 4.
>>> soluzione
Il difetto di massa è $1{,}007825 + 1{,}008665 - 2{,}014102 = 0{,}002388$ unità, cioè circa 2,22 megaelettronvolt, 1,11 per nucleone: sei volte meno dell'elio. Il deuterio è un nucleo poco legato, e per questo la fusione dell'idrogeno in elio libera tanta energia.
:::

::: esercizio Tre tempi di dimezzamento [base]
Una roccia contiene oggi un ottavo del potassio 40 che aveva quando si è solidificata. Quanti anni ha?
>>> soluzione
Un ottavo corrisponde a tre dimezzamenti, cioè circa $3 \times 1{,}25 = 3{,}75$ miliardi di anni.
:::
