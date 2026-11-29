---
id: m14
titolo: Il meteorite e le altre esponenziali
sottotitolo: Datazione, velocità delle reazioni, farmaci e pH: la stessa matematica in quattro scienze
tipo: ponte
livello: approfondisci
minuti: 35
luogo: minore:meteorite
concetti: decadimento radioattivo e datazione; numero e e crescita continua; logaritmo naturale; scale logaritmiche (decibel, magnitudini, pH); tempo di dimezzamento; equazioni esponenziali
fonti: Matematica di base, dispensa del corso; Libro della galassia, capitoli «Acidi, basi e pH» e «Velocità delle reazioni»; A. Bouvier, M. Wadhwa, The age of the Solar System redefined by the oldest Pb-Pb age of a meteoritic inclusion, Nature Geoscience 3 (2010); S. Arrhenius, Über die Reaktionsgeschwindigkeit bei der Inversion von Rohrzucker durch Säuren (1889)
c-tK: 1.248
c-ageS: 4.568
c-nK: ageS/tK
c-fK: 100*0.5^nK
c-Ea: 50000
c-TE: 288
c-ark: exp(Ea/8.314*(1/TE-1/T))
c-t2f: 6
c-dose: 100*0.5^(24/t2f)
c-ph3: 10^(-3)
---
## Un sasso più vecchio del pianeta {#sasso}

Il meteorite della zona è un blocco di ferro e nichel mezzo sepolto in un anello di terra smossa. Il geologo della colonia lo ha campionato e ha portato il frammento nel laboratorio, dove lavorano insieme un chimico, una biologa e un medico. Ognuno, guardando i risultati delle analisi, ha riconosciuto nel proprio lavoro la stessa matematica: esponenziali e logaritmi. Questo modulo segue il frammento da un laboratorio all'altro.

## Geologia: l'età del sasso {#eta}

I meteoriti sono i materiali più antichi che si possano toccare. Sulla Terra, le inclusioni più antiche trovate in alcuni meteoriti hanno un'età di circa {{ageS|3}} miliardi di anni, misurata con il decadimento dell'uranio in piombo: è l'età che si attribuisce alla formazione del Sistema solare. Un meteorite caduto su {{pianeta}} potrebbe avere un'età simile rispetto al sistema della sua stella.

La datazione si basa sul decadimento esponenziale. Se un isotopo ha tempo di dimezzamento $t_{1/2}$, la frazione di nuclei originari rimasta dopo un tempo $t$ è $(1/2)^{t/t_{1/2}}$, e il tempo si ricava dalla frazione con un logaritmo:

$$t = t_{1/2}\,\frac{\ln(N_0/N)}{\ln 2} .$$

Per il potassio 40, con un tempo di dimezzamento di {{tK|3}} miliardi di anni, in un minerale formato {{ageS|3}} miliardi di anni fa sono trascorsi circa {{nK|2}} tempi di dimezzamento, e del potassio 40 iniziale ne rimangono circa {{fK|0}} nuclei su cento. La matematica è quella dei dadi radioattivi, con un tempo di dimezzamento di miliardi di anni invece che di quattro lanci.

## Chimica: le reazioni nel caldo del pianeta {#reazioni}

Il chimico della colonia si occupa di una questione più quotidiana: la conservazione dei cibi. Sulla superficie di {{pianeta}} la temperatura media è di circa {{Tc|0}} °C, e nei magazzini mal isolati i cibi si deteriorano in fretta. La velocità di molte reazioni chimiche cresce con la temperatura secondo la legge di Arrhenius, proposta dal chimico svedese Svante Arrhenius nel 1889:

$$k = A\,e^{-E_a/(RT)},$$

dove $E_a$ è l'energia di attivazione della reazione, $R$ la costante dei gas e $T$ la temperatura assoluta. La legge contiene un'esponenziale con la temperatura al denominatore dell'esponente. Per confrontare due temperature conviene fare il rapporto, in cui la costante $A$ si semplifica:

$$\frac{k_2}{k_1} = e^{\frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)} .$$

Per una reazione di deterioramento con energia di attivazione di 50 kJ/mol, il passaggio dalla temperatura media terrestre, circa 288 K, a quella del pianeta, circa {{T|0}} K, moltiplica la velocità per un fattore di circa {{ark|1}}. Una differenza di temperatura di una ventina di gradi produce un effetto molto più grande di quanto suggerirebbe un ragionamento lineare: è la ragione per cui i magazzini della colonia sono interrati e refrigerati.

## Medicina: quanto dura un farmaco {#farmaco}

Il medico della colonia lavora con un'altra esponenziale. Molti farmaci vengono eliminati dall'organismo con una velocità proporzionale alla loro concentrazione nel sangue: il fegato e i reni ne rimuovono ogni ora una frazione fissa. La concentrazione diminuisce quindi in modo esponenziale, e ogni farmaco ha un suo tempo di dimezzamento, che va da pochi minuti a molti giorni. Per un farmaco con tempo di dimezzamento di {{t2f}} ore, dopo un giorno resta circa il {{dose|1}}% della dose iniziale: quattro dimezzamenti.

Il tempo di dimezzamento decide il ritmo delle somministrazioni. Se si dà una dose a intervalli molto più brevi del tempo di dimezzamento, il farmaco si accumula; se a intervalli molto più lunghi, la concentrazione scende troppo fra una dose e l'altra. Per molti farmaci si sceglie un intervallo vicino al tempo di dimezzamento: la concentrazione oscilla fra un minimo e un massimo che, dopo alcune dosi, si stabilizzano. Il calcolo di questo regime è una somma di esponenziali, una per ogni dose, e la sua somma si trova con la formula della serie geometrica. Il medico della colonia controlla con cura i tempi di dimezzamento dei farmaci portati dalla Terra: alcuni dipendono dalla temperatura corporea e dall'attività degli enzimi, che in un ambiente diverso possono cambiare.

## Biologia: le colonie batteriche del frammento {#batteri}

La biologa ha cercato nel frammento tracce di contaminazione da parte dei batteri portati dalla colonia, per assicurarsi che le analisi riguardino il meteorite e non i microrganismi dei coloni. Ha messo un campione in coltura. I batteri, in condizioni favorevoli, si dividono a intervalli regolari: il loro numero cresce come $N_0 \cdot 2^{t/t_d}$, con $t_d$ il tempo di duplicazione, che per molte specie in laboratorio è di venti o trenta minuti. Dopo dieci ore di coltura una sola cellula con un tempo di duplicazione di trenta minuti sarebbe diventata circa un milione di cellule, $2^{20}$. Questo rende sensibile il test: anche una contaminazione minima diventa visibile in una notte.

## Chimica di nuovo: il pH dell'acqua di fusione {#ph}

Il frammento di meteorite contiene minerali di ferro che, a contatto con l'acqua, possono cambiarne l'acidità. Il chimico misura il pH dell'acqua di fusione del ghiaccio in cui il frammento è stato lavato. Il pH è definito come il logaritmo decimale, cambiato di segno, della concentrazione degli ioni idrogeno espressa in moli per litro:

$$\mathrm{pH} = -\log_{10}[\mathrm{H^+}] .$$

Un pH di 3 corrisponde a una concentrazione di {{ph3}} mol/L; ogni unità in meno moltiplica la concentrazione per dieci. È una scala logaritmica, come la magnitudine delle stelle e i decibel, scelta perché le concentrazioni degli ioni idrogeno nelle soluzioni comuni variano su più di dieci ordini di grandezza. Il libro della galassia tratta il pH nel capitolo sugli acidi e le basi, e il pianeta che ospita quell'unità ne fa il centro dei suoi moduli.

## Il filo comune {#filo}

Il frammento di meteorite ha attraversato quattro laboratori, e in ciascuno è comparsa la stessa struttura. Il decadimento dei nuclei, l'eliminazione dei farmaci e la moltiplicazione dei batteri seguono una legge in cui la variazione è proporzionale alla quantità presente; la velocità delle reazioni dipende in modo esponenziale dall'inverso della temperatura; il pH usa il logaritmo per comprimere una grandezza che varia su molti ordini di grandezza. In ogni caso il logaritmo serve a rispondere alla domanda inversa: quanto tempo è passato, quale temperatura serve, quale concentrazione corrisponde a una misura. Riconoscere la struttura comune permette di portare i metodi da una scienza all'altra.

## Domande di controllo {#controllo}

::: esercizio Il magazzino refrigerato [medio]
Di quale fattore rallenta il deterioramento di un cibo, con energia di attivazione di 50 kJ/mol, se il magazzino passa da 306 K a 278 K, cioè da circa 33 °C a 5 °C?
>>> soluzione
Il rapporto delle velocità è $e^{(E_a/R)(1/306 - 1/278)}$. L'esponente vale circa $6014 \cdot (0{,}003268 - 0{,}003597) \approx -1{,}98$, e il fattore circa $e^{-1{,}98} \approx 0{,}14$. Il deterioramento rallenta di circa sette volte.
:::

::: esercizio La datazione inversa [medio]
In un minerale resta il 60% del potassio 40 iniziale. Quanti anni ha?
>>> soluzione
$t = t_{1/2}\ln(1/0{,}6)/\ln 2 = {{tK|3}} \cdot 0{,}511/0{,}693 \approx 0{,}92$ miliardi di anni.
:::
