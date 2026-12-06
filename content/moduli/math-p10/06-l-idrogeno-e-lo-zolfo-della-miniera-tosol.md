---
id: m06
titolo: L'idrogeno e lo zolfo della miniera Tosol
sottotitolo: Stima delle quantità che passano per la lavorazione dei minerali estratti in miniera, con il solo bilancio degli atomi; l'idrogeno necessario per ridurre una tonnellata di ferro, l'acqua che se ne ricava e l'energia minima per produrlo, lo zolfo della calcopirite che diventa anidride solforosa e il reagente che limita la produzione giornaliera
tipo: stima
livello: applica
minuti: 40
luogo: sito:miniera
concetti: vettore stechiometrico e nucleo; avanzamento di reazione e reagente limitante; matrice di composizione e bilanciamento; quantità conservate e nucleo sinistro
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Le colonne sono specie, le righe sono elementi» e «Le colonne diventano reazioni»; E. Spatolisano e altri, Green Hydrogen Production for Decarbonizing the Steel Industry, Energies 19 (2026) 717; le quantità prodotte dalla miniera sono di fantasia
---
## Il minerale e i suoi atomi {#minerale}

Nella miniera Tosol dodici persone estraggono minerale di rame e di ferro, che un rover porta alla colonia {{colonia}}, distante poco più di un chilometro. Con una gravità di {{gRel|2}} volte quella terrestre, dieci tonnellate di minerale pesano quanto 7,9 tonnellate sulla Terra; la massa resta la stessa, e sono le masse che contano nei bilanci chimici. Erminio Tirelli, il responsabile della miniera, deve presentare alla colonia una stima delle quantità coinvolte in due progetti. Il primo è ricavare ferro dall'ematite usando idrogeno prodotto con l'energia dei pannelli; il secondo è estrarre rame dalla calcopirite, un minerale che contiene rame, ferro e zolfo. Chiede aiuto a Guendalina Carandini, che gli propone di partire dal conteggio degli atomi, l'unico dato che non dipende dai dettagli degli impianti.

Le masse molari che servono sono, arrotondate: 55,85 grammi per mole per il ferro, 16,00 per l'ossigeno, 1,008 per l'idrogeno, 32,06 per lo zolfo e 63,55 per il rame. Una stima non richiede più cifre di queste, e i risultati vanno arrotondati alla fine a due o tre cifre significative.

## L'idrogeno per una tonnellata di ferro {#idrogeno}

L'ematite è un ossido di ferro, $\mathrm{Fe_2O_3}$. L'idrogeno le sottrae l'ossigeno, formando acqua e lasciando ferro metallico. Con le specie $\mathrm{Fe_2O_3}$, $\mathrm{H_2}$, $\mathrm{Fe}$, $\mathrm{H_2O}$ e le righe del ferro, dell'ossigeno e dell'idrogeno, la matrice di composizione è
$$E=\begin{pmatrix}2&0&1&0\\3&0&0&1\\0&2&0&2\end{pmatrix}.$$
Con $\nu=(-a,-b,c,d)^T$, il ferro dà $c=2a$, l'ossigeno $d=3a$ e l'idrogeno $b=d=3a$. Il nucleo ha dimensione uno, e la reazione bilanciata è
$$\mathrm{Fe_2O_3}+3\,\mathrm{H_2}\longrightarrow2\,\mathrm{Fe}+3\,\mathrm{H_2O}.$$
Per ogni due atomi di ferro servono tre molecole di idrogeno, cioè una molecola e mezza per atomo. Una tonnellata di ferro contiene $10^6/55{,}85\approx17\,900$ moli di atomi, e richiede quindi circa $26\,900$ moli di idrogeno, che pesano
$$26\,900\cdot2{,}016\ \mathrm g\approx54\ \mathrm{kg}.$$
Erminio confronta il numero con quelli degli impianti terrestri che riducono il minerale con l'idrogeno: gli studi tecnici riportano un consumo di 50-60 chilogrammi di idrogeno per tonnellata di acciaio. La stima basata sui soli atomi cade dentro quell'intervallo. Le differenze dipendono dai dettagli degli impianti, e per una stima la coincidenza dell'ordine di grandezza è il controllo che conta.

Lo stesso conteggio dà i sottoprodotti. Si formano tante moli d'acqua quante di idrogeno, circa $26\,900\cdot18\ \mathrm g\approx480$ kg per tonnellata di ferro: l'acqua può tornare all'elettrolizzatore che produce l'idrogeno. L'ematite consumata è metà delle moli di ferro, circa $8950$ moli, che pesano 1,43 tonnellate. Se il minerale della miniera contiene il 60 per cento di ematite, per una tonnellata di ferro ne servono circa 2,4 tonnellate.

La somma delle masse controlla il conto. A sinistra della reazione ci sono $159{,}7+3\cdot2{,}016=165{,}7$ grammi per mole di reazione, a destra $2\cdot55{,}85+3\cdot18{,}02=165{,}7$. La massa si conserva perché si conservano gli atomi, e ogni stima che violasse questo controllo conterrebbe un errore.

## L'energia minima {#energia}

Per produrre idrogeno dall'acqua bisogna spezzare le molecole, e l'energia minima è quella che si libera quando l'idrogeno brucia formando acqua liquida, circa 286 kilojoule per mole. Per $26\,900$ moli servono dunque almeno
$$26\,900\cdot286\ \mathrm{kJ}\approx7{,}7\ \mathrm{GJ}\approx2{,}1\ \mathrm{MWh},$$
cioè circa 39 kilowattora per chilogrammo di idrogeno. Un elettrolizzatore reale ne consuma di più, perché nessun processo ha un rendimento perfetto. Il dato della stima è dunque un limite inferiore: qualunque progetto dichiarasse di produrre una tonnellata di ferro con meno di due megawattora per l'idrogeno andrebbe ricontrollato.

## Lo zolfo della calcopirite {#zolfo}

La calcopirite ha formula $\mathrm{CuFeS_2}$ e massa molare $63{,}55+55{,}85+2\cdot32{,}06\approx183{,}5$ grammi per mole. Il rame se ne ricava attraverso una serie di passaggi ad alta temperatura, e in quasi tutti lo zolfo si combina con l'ossigeno formando anidride solforosa, $\mathrm{SO_2}$, un gas irritante che va catturato. Scrivere tutte le reazioni intermedie sarebbe lungo e incerto, e Guendalina mostra che per la stima non serve. Basta una quantità conservata: il numero di atomi di zolfo. Qualunque sia la sequenza delle reazioni, se tutto lo zolfo finisce nell'anidride solforosa, ogni atomo di zolfo della calcopirite diventa una molecola di $\mathrm{SO_2}$.

Una tonnellata di calcopirite contiene circa $5450$ moli di minerale e quindi $10\,900$ moli di atomi di zolfo, cioè il 35 per cento della massa. Le molecole di anidride solforosa sono altrettante, con massa molare di 64,06 grammi per mole:
$$10\,900\cdot64{,}06\ \mathrm g\approx0{,}70\ \mathrm t.$$
Il rapporto più utile si ottiene riferendo tutto al rame: nella calcopirite ci sono due atomi di zolfo per ogni atomo di rame, quindi per ogni tonnellata di rame si formano $2\cdot64{,}06/63{,}55\approx2{,}0$ tonnellate di anidride solforosa. Corradino Scarpellini, che assiste al calcolo, chiede se non serva conoscere le reazioni per esserne sicuri. Erminio risponde che le reazioni servirebbero per sapere quanta energia occorre e in che ordine avvengono le trasformazioni; per contare lo zolfo basta sapere da dove parte e dove arriva.

Il ragionamento è un'applicazione del nucleo sinistro. Qualunque insieme di reazioni bilanciate abbia la matrice stechiometrica $S$, la riga dello zolfo nella matrice di composizione soddisfa $S^T\ell=0$, e la quantità totale di zolfo resta costante. L'ipotesi aggiuntiva, che tutto lo zolfo esca come anidride solforosa, è di natura chimica e va verificata sull'impianto: una parte può restare nelle scorie.

## Chi limita la produzione {#limitante}

Erminio prepara infine un piano giornaliero. La miniera può fornire una tonnellata di minerale al giorno, con il 60 per cento di ematite, e l'elettrolizzatore previsto produce 20 chilogrammi di idrogeno al giorno. Chi limita la produzione di ferro?

Le 600 kg di ematite corrispondono a $600\,000/159{,}7\approx3760$ moli, che richiederebbero $3\cdot3760=11\,300$ moli di idrogeno, circa 22,7 kg. I 20 kg disponibili sono circa $9920$ moli. Con un avanzamento $\xi$ la reazione consuma $\xi$ moli di ematite e $3\xi$ di idrogeno, quindi $\xi\le3760$ per l'ematite e $\xi\le3307$ per l'idrogeno. Il reagente limitante è l'idrogeno: il ferro prodotto è al massimo $2\cdot3307\approx6610$ moli, circa 370 kg al giorno, mentre l'ematite permetterebbe 420 kg. Per sfruttare tutto il minerale servirebbe un elettrolizzatore più grande del 14 per cento circa. Come sempre, il calcolo dà un massimo; la resa effettiva dipende da quanto a fondo la reazione procede nel forno.

## Per verificare la stima {#verifica}

::: esercizio L'acqua del forno [base]
Quanta acqua si forma producendo 370 kg di ferro con l'idrogeno?
>>> soluzione
Le moli di ferro sono $370\,000/55{,}85\approx6620$; l'acqua è una mole e mezza per mole di ferro, circa 9940 moli, cioè $9940\cdot18\ \mathrm g\approx179$ kg.
:::

::: esercizio Con il monossido di carbonio [medio]
Negli altiforni terrestri l'ematite è ridotta soprattutto dal monossido di carbonio: $\mathrm{Fe_2O_3}+3\,\mathrm{CO}\to2\,\mathrm{Fe}+3\,\mathrm{CO_2}$. Verifica il bilanciamento e stima l'anidride carbonica prodotta per tonnellata di ferro.
>>> soluzione
Ferro: 2 e 2. Carbonio: 3 e 3. Ossigeno: $3+3=6$ a sinistra e $3\cdot2=6$ a destra. Per tonnellata di ferro, cioè circa 17 900 moli, si formano $1{,}5\cdot17\,900\approx26\,900$ moli di anidride carbonica, con massa $26\,900\cdot44{,}01\ \mathrm g\approx1{,}18$ t. È un limite inferiore, perché il carbonio serve anche a scaldare il forno.
:::

::: esercizio Un minerale povero [medio]
Dieci tonnellate di minerale contengono il 2 per cento di calcopirite. Stima il rame che se ne può ricavare e l'anidride solforosa che si forma se tutto lo zolfo esce in questa forma.
>>> soluzione
La calcopirite è 200 kg, cioè circa 1090 moli. Il rame è una mole per mole di minerale, circa $1090\cdot63{,}55\ \mathrm g\approx69$ kg; l'anidride solforosa è due moli per mole, circa $2180\cdot64{,}06\ \mathrm g\approx140$ kg. Il rapporto fra le due masse è circa 2, come previsto.
:::
