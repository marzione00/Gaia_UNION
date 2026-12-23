---
id: m15
titolo: Il sacco di sale delle serre
sottotitolo: Cronaca di tre settimane di foglie gialle, di un'etichetta incompleta e di una ricetta scritta in grammi invece che in moli
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:serre
concetti: idrati e acqua di cristallizzazione; massa molare; conversioni fra massa, moli e particelle; quantità di sostanza; composizione percentuale
fonti: H. Marschner, Mineral Nutrition of Higher Plants, 3ª edizione, a cura di P. Marschner, Academic Press, 2012, capitolo sul magnesio; D. R. Hoagland, D. I. Arnon, The water-culture method for growing plants without soil, California Agricultural Experiment Station, Circular 347, 1950; Libro della galassia, capitolo «Mole e quantità di sostanza», paragrafo «Idrati e analisi per riscaldamento»
c-ma: 24.305+32.06+4*15.999
c-mh: ma+7*18.015
c-c: 2.0
c-gr: c*ma/1000
c-ceff: gr*1000/mh
c-frac: ma/mh*100
c-gh: c*mh/1000
c-vol: 8000
c-kg: gh*vol/1000
---
## Le foglie gialle {#foglie}

Il bollettino di {{colonia}} registra l'episodio in tre note, a una settimana di distanza l'una dall'altra. Nella prima, Wanjiru Kamau, che coordina le serre dopo il trasferimento da un'altra colonia, segnala che le foglie più vecchie dei pomodori hanno cominciato a ingiallire fra le nervature, che restano verdi. Nella seconda, l'ingiallimento si è esteso ai fagioli e alle bietole, e le piante crescono più lentamente. Nella terza, Bastien Leclerc annuncia di aver trovato la causa: nella soluzione nutritiva mancava metà del magnesio previsto. La causa del difetto, esclusi una malattia e un guasto delle pompe, era una massa molare sbagliata in una ricetta.

## Il sintomo {#sintomo}

Il magnesio è l'atomo centrale della clorofilla, il pigmento verde che assorbe la luce nella fotosintesi. Quando una pianta ne riceve troppo poco, lo sposta dalle foglie vecchie a quelle giovani, e le foglie vecchie perdono la clorofilla fra le nervature, ingiallendo. Il sintomo è caratteristico e un agronomo esperto lo riconosce; Wanjiru lo aveva sospettato fin dalla prima nota, ma le analisi della soluzione nutritiva, fatte ogni mese, davano valori regolari. Il mese successivo il valore del magnesio risultò dimezzato.

## La ricetta {#ricetta}

La soluzione nutritiva delle serre si prepara secondo una ricetta scritta dal laboratorio, che fissa per ogni elemento una concentrazione in millimoli per litro, come nelle formulazioni classiche per le colture in acqua. Per il magnesio la concentrazione richiesta è di {{c|1}} millimoli per litro. La ricetta traduce poi ogni concentrazione in grammi di sale da sciogliere per litro, perché in serra si lavora con la bilancia. Per il magnesio la ricetta prevedeva il solfato di magnesio anidro, $\mathrm{MgSO_4}$, con massa molare {{ma|2}} grammi per mole: {{c|1}} millimoli per litro corrispondono a

$${{c|1}}\cdot10^{-3}\un{mol/L} \times {{ma|2}}\un{g/mol} \approx {{gr|3}}\un{g/L} .$$

Il magazzino, però, aveva consegnato un sacco di solfato di magnesio eptaidrato, $\mathrm{MgSO_4\cdot 7H_2O}$, il sale che si trova più spesso in commercio, con l'etichetta «solfato di magnesio» e nient'altro. L'eptaidrato contiene sette molecole d'acqua per unità di formula, e la sua massa molare è {{mh|2}} grammi per mole. Pesandone {{gr|3}} grammi per litro, come diceva la ricetta, i tecnici scioglievano soltanto

$$\frac{{{gr|3}}\un{g/L}}{{{mh|2}}\un{g/mol}} \approx {{ceff|2}}\un{mmol/L}$$

di magnesio, circa metà del previsto. Nel sale idrato soltanto il {{frac|0}}% della massa è solfato di magnesio; il resto è acqua di cristallizzazione, che non nutre le piante.

## Perché le analisi non se ne accorsero subito {#analisi}

Bastien ricostruì anche perché il controllo mensile non avesse segnalato il problema prima. Le analisi erano state fatte su un campione prelevato poco prima dell'arrivo del sacco nuovo, quando la soluzione era ancora preparata con il sale anidro della scorta precedente. Le foglie avevano reagito in due settimane, l'analisi successiva era arrivata dopo quattro. Il bollettino annota che la frequenza delle analisi era adeguata per un sistema stabile, e troppo bassa per accorgersi di un cambiamento delle materie prime.

## Le correzioni {#correzioni}

La correzione immediata fu semplice: con l'eptaidrato servono {{gh|3}} grammi per litro, e per la vasca principale, di {{vol|0}} litri, circa {{kg|1}} chilogrammi invece della metà. Dopo una settimana le foglie nuove crescevano verdi, e quelle vecchie, già ingiallite, vennero rimosse.

Il consiglio delle serre adottò poi tre regole, registrate nel bollettino. La prima: ogni etichetta di un sale deve riportare la formula completa, compresa l'acqua di cristallizzazione. La seconda: le ricette indicano per ogni sale la massa molare usata nel calcolo, così che chi prepara la soluzione possa accorgersi di una differenza fra il sale della ricetta e quello del sacco. La terza: quando cambia il fornitore o il lotto di un sale, si fa un'analisi della soluzione nella settimana successiva, invece di aspettare il controllo mensile.

## L'etichetta completa {#etichetta}

Dopo l'episodio, il magazzino adottò un modello di etichetta che Bastien propose per tutti i reagenti della colonia. Oltre al nome, l'etichetta riporta la formula completa con l'acqua di cristallizzazione, la massa molare corrispondente, la purezza dichiarata dal fornitore e il numero del lotto. Per il solfato di magnesio delle serre l'etichetta dice quindi $\mathrm{MgSO_4\cdot 7H_2O}$, 246,47 grammi per mole, purezza 99%, e il codice del sacco. La purezza entra anch'essa nel calcolo: un sale puro al 99% richiede, per la stessa quantità di magnesio, l'uno per cento di massa in più. È un dettaglio che per le soluzioni nutritive conta poco, e che per i reagenti di riferimento del laboratorio conta moltissimo.

## Il commento di Bastien {#commento}

Nella nota finale Bastien osserva che la ricetta era corretta e che anche il sale era quello giusto, perché il solfato di magnesio è solfato di magnesio in entrambe le forme. Il problema stava nel passaggio dalle moli ai grammi, che dipende dalla massa molare del sale effettivamente pesato. Una ricetta che dichiara le concentrazioni in moli di elemento è robusta, perché resta la stessa qualunque sia il sale usato; una ricetta che dichiara soltanto grammi di un sale è fragile, perché vale per una sola forma di quel sale. È una lezione che vale per ogni idrato, e la colonia ne usa diversi: il solfato di rame per le prove di laboratorio, il nitrato di calcio tetraidrato nelle stesse soluzioni nutritive, il gesso che la squadra di Bastien ha trovato nei filtri dell'impianto.

## Domande di controllo {#controllo}

::: esercizio Il nitrato di calcio [medio]
La ricetta richiede 4,0 millimoli per litro di calcio. Quanti grammi per litro servono di nitrato di calcio tetraidrato, $\mathrm{Ca(NO_3)_2\cdot 4H_2O}$, con massa molare 236,15 grammi per mole? E di sale anidro, con massa molare 164,09?
>>> soluzione
Tetraidrato: $4{,}0\cdot10^{-3} \times 236{,}15 \approx 0{,}945$ grammi per litro. Anidro: $4{,}0\cdot10^{-3} \times 164{,}09 \approx 0{,}656$ grammi per litro. Scambiare i due sali porterebbe a una carenza di circa il 30% o a un eccesso di circa il 44%, secondo il verso dello scambio.
:::

::: esercizio L'errore opposto [base]
Se la ricetta fosse stata scritta per l'eptaidrato e il magazzino avesse consegnato il sale anidro, che cosa sarebbe successo alle piante?
>>> soluzione
Pesando la stessa massa di sale anidro si sarebbe sciolto circa il doppio del magnesio previsto. Un eccesso di magnesio, insieme al solfato in eccesso, aumenta la salinità della soluzione e può ostacolare l'assorbimento del calcio e del potassio: anche l'errore opposto danneggia le colture.
:::
