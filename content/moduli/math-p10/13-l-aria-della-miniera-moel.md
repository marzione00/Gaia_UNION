---
id: m13
titolo: L'aria della miniera Moel
sottotitolo: Caso di studio su una traversa aperta fra due gallerie poco prima della chiusura della miniera, che aumentò la portata d'aria totale e la tolse al fronte di scavo; le leggi di Kirchhoff con la legge quadratica delle gallerie, le pressioni dei nodi, il cortocircuito dell'aria e le soluzioni discusse dai minatori
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: legge di Ohm e legge dei nodi di Kirchhoff; potenziali fissati al bordo e resistenza efficace; funzioni armoniche e principio del massimo; energia di Dirichlet e potenza dissipata; matrice di incidenza e fattorizzazione del laplaciano
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Potenziali fissati al bordo» e «Il potenziale come minimo di una somma di quadrati»; J. J. Atkinson, On the Theory of the Ventilation of Mines, North of England Institute of Mining Engineers, 1854; H. Cross, Analysis of Flow in Networks of Conduits or Conductors, University of Illinois Engineering Experiment Station, Bulletin 286, 1936; i valori della miniera sono di fantasia
---
## La miniera e la sua aria {#miniera}

La miniera Moel è chiusa da cinque anni: il filone di rame e di ferro si era esaurito, e portare il minerale in orbita, superando la velocità di fuga del pianeta, costava ormai più di quanto il carico valesse. All'ingresso sono rimasti serbatoi, container e macchine ferme. Nell'ultimo anno di attività, però, la miniera visse un episodio che Erminio Tirelli, allora caposquadra, racconta ancora alle classi della colonia {{colonia}}. È un caso di rete in cui valgono le leggi di Kirchhoff, cade la legge di Ohm e l'intuizione sbaglia.

In una miniera l'aria va spinta lungo le gallerie da un ventilatore, per allontanare la polvere, il calore delle macchine e i gas prodotti dallo scavo. Sul pianeta i minatori respirano comunque con una maschera, ma senza ventilazione la polvere e il calore rendono il fronte di scavo inagibile in poche ore. La miniera Moel aveva un pozzo d'ingresso dell'aria, $I$, e un pozzo di uscita, $O$, con un ventilatore che manteneva fra i due una differenza di pressione di 600 pascal. Dal fondo del pozzo d'ingresso partivano due gallerie: la galleria principale, che portava al nodo $X$ e da lì, attraverso il fronte di scavo, al pozzo di uscita; e una vecchia galleria, che portava al nodo $Y$ e da lì al pozzo di uscita per un tratto largo e breve.

## Due leggi di Kirchhoff e una legge quadratica {#leggi}

Le leggi della rete si dividono in due gruppi. Il primo vale per qualunque condotto: in ogni nodo la portata d'aria che entra eguaglia quella che esce, perché l'aria si conserva, e lungo ogni percorso chiuso le cadute di pressione hanno somma zero. Sono le due leggi di Kirchhoff, con l'aria al posto della carica e la pressione al posto del potenziale. Il secondo gruppo riguarda il singolo condotto, e qui l'aria si comporta in modo diverso dalla corrente. In una galleria il moto dell'aria è turbolento, e la caduta di pressione cresce con il quadrato della portata:
$$\Delta p=R\,Q|Q|.$$
È la legge proposta nel 1854 dall'ingegnere minerario John Atkinson, e la costante $R$ di ogni galleria si chiama ancora resistenza di Atkinson. Nella miniera Moel, con le pressioni in pascal e le portate in metri cubi al secondo, le resistenze valevano 0,5 per la galleria principale fino a $X$, 1,5 per il tratto del fronte da $X$ a $O$, 1,0 per la vecchia galleria fino a $Y$ e 0,3 per il tratto da $Y$ a $O$.

## Prima della traversa {#prima}

Finché le due gallerie erano separate, la rete era formata da due percorsi in parallelo, e ciascuno si calcolava da solo. Nel percorso principale le resistenze in serie si sommano, perché la stessa portata attraversa i due tratti: $R=2{,}0$, e $600=2{,}0\,Q^2$ dà $Q\approx17{,}3$ metri cubi al secondo. Nella vecchia galleria $R=1{,}3$ e $Q\approx21{,}5$. In tutto il ventilatore muoveva circa 38,8 metri cubi al secondo. La pressione nel nodo $X$, misurata rispetto all'uscita, era $600-0{,}5\cdot17{,}3^2\approx450$ pascal; quella nel nodo $Y$ circa 138 pascal.

## Dopo la traversa {#dopo}

Per accorciare il tragitto dei rover, i minatori scavarono una traversa breve e larga fra i nodi $X$ e $Y$, con resistenza 0,2. Nessuno si aspettava problemi: una galleria in più, si pensava, avrebbe soltanto aiutato l'aria a circolare. Dopo l'apertura, la portata totale del ventilatore salì a circa 43,4 metri cubi al secondo. Ma al fronte di scavo i rilevatori di polvere cominciarono a segnalare valori alti, e la squadra misurò una portata di appena 13,8 metri cubi al secondo, un quinto in meno di prima.

Per calcolare i nuovi valori bisogna risolvere un sistema non lineare. Le incognite sono le pressioni nei nodi $X$ e $Y$; in ciascun nodo la somma delle portate, ciascuna espressa come radice quadrata della caduta di pressione divisa per la resistenza, deve essere zero. Il sistema non si risolve con una formula chiusa, e si procede per approssimazioni successive. Nel 1936 l'ingegnere statunitense Hardy Cross propose un metodo che correggeva le portate un anello alla volta, con una formula ricavata dal metodo di Newton, e per decenni fu lo strumento standard per le reti di tubazioni e di gallerie. Con pochi passi si trova $p_X\approx287$ pascal e $p_Y\approx262$ pascal. La traversa porta circa 11,2 metri cubi al secondo da $X$ a $Y$, e il tratto da $Y$ all'uscita ne porta ormai 29,6.

## Perché il fronte perse aria {#perche}

Erminio spiega l'accaduto con le pressioni dei nodi. Prima della traversa, il nodo $X$ stava a 450 pascal e il nodo $Y$ a 138: una grande differenza, che nessun condotto sfruttava. Aprendo la traversa si collegarono due punti a pressioni molto diverse, e l'aria cominciò a passare dal primo al secondo. La pressione in $X$ scese verso quella di $Y$, perché ogni nodo interno si assesta su un valore intermedio fra quelli dei vicini; nella rete lineare era una media pesata, qui è una condizione analoga, con le portate che crescono come radici delle differenze di pressione. Il fronte di scavo, che collega $X$ all'uscita, riceve una portata che dipende dalla pressione in $X$, e con la pressione scese anche la sua aria. La traversa aveva creato una scorciatoia: un cortocircuito dell'aria, come dicono i minatori.

Corradino Scarpellini nota che la portata totale era aumentata, come accadeva aggiungendo un cavo alla rete della colonia, e chiede se valga anche qui un principio di minimo. Rosalinda Sanfelice risponde che sì, con una forma diversa. Fra tutte le distribuzioni che portano la stessa portata totale rispettando la conservazione nei nodi, quella reale rende minima una somma di termini proporzionali a $R|Q|^3$, invece che a $RQ^2$: le condizioni di stazionarietà di quella somma sono proprio le leggi dei percorsi chiusi con la legge quadratica. Ne segue che una galleria in più riduce la pressione necessaria per una data portata totale, e quindi, a parità di ventilatore, aumenta la portata complessiva. Il principio lascia invece aperta la distribuzione fra i rami, e il ramo che interessa può perdere aria anche quando il totale cresce.

## Le soluzioni discusse {#soluzioni}

I minatori discussero tre soluzioni. La prima era aumentare la pressione del ventilatore: con la legge quadratica, per riportare il fronte a 17,3 metri cubi al secondo la pressione sarebbe dovuta crescere di circa il 57 per cento, perché tutte le portate crescono con la radice quadrata della pressione, e la potenza assorbita dal ventilatore, proporzionale al prodotto di pressione e portata totale, sarebbe quasi raddoppiata. La seconda era mettere nella traversa un regolatore, una porta con un'apertura che ne aumentasse la resistenza: con una resistenza aggiuntiva di 5 la portata al fronte risaliva a circa 15,7, e con 20 a circa 16,4, restando sempre sotto il valore originale finché la traversa era aperta, perché fra $X$ e $Y$ restava una differenza di pressione. La terza, adottata, fu una coppia di porte di ventilazione con una camera intermedia, che i rover attraversavano aprendo una porta alla volta: la traversa restava chiusa all'aria e aperta ai mezzi, e il fronte tornò a 17,3 metri cubi al secondo.

## Che cosa insegna il caso {#lezione}

Rosalinda riassume tre lezioni. Le leggi di conservazione, nei nodi e lungo i percorsi chiusi, valgono per l'aria come per la corrente, perché esprimono la conservazione della massa e il fatto che la pressione è una funzione dei punti. La legge del singolo ramo, invece, cambia con il fenomeno: lineare nei cavi, quadratica nelle gallerie, con la potenza tre mezzi sugli sfioratori delle vasche di travertino. Con una legge non lineare non vale più la sovrapposizione delle soluzioni, e i calcoli richiedono metodi iterativi. Infine, il comportamento della rete intera può contraddire l'intuizione costruita sui rami singoli. Una galleria in più aiuta la rete, e può danneggiare il ramo più importante.

## Domande sul caso {#esercizi}

::: esercizio La portata nella galleria principale [base]
Prima della traversa, quale portata attraversava il percorso principale con una pressione di 600 pascal? E con 800 pascal?
>>> soluzione
Con resistenza in serie 2,0 si ha $Q=\sqrt{300}\approx17{,}3$ metri cubi al secondo a 600 pascal e $Q=\sqrt{400}=20$ a 800: un terzo di pressione in più dà circa il 15 per cento di portata in più.
:::

::: esercizio La legge dei percorsi chiusi [medio]
Con le portate dopo la traversa, 13,8 al fronte, 11,2 nella traversa e 29,6 nel tratto da $Y$ all'uscita, verifica che le cadute di pressione lungo il percorso da $X$ all'uscita attraverso il fronte e lungo quello attraverso $Y$ siano uguali.
>>> soluzione
Attraverso il fronte la caduta è $1{,}5\cdot13{,}8^2\approx286$ pascal. Attraverso $Y$ è $0{,}2\cdot11{,}2^2+0{,}3\cdot29{,}6^2\approx25+263=288$ pascal. I due valori coincidono entro gli arrotondamenti delle portate, come richiede la legge dei percorsi chiusi.
:::

::: esercizio Più pressione al ventilatore [medio]
Con la traversa aperta, di quanto bisognerebbe aumentare la pressione del ventilatore per riportare il fronte a 17,3 metri cubi al secondo? Usa il fatto che, con la legge quadratica, tutte le portate di una rete sono proporzionali alla radice quadrata della pressione del ventilatore.
>>> soluzione
Serve un rapporto $(17{,}3/13{,}8)^2\approx1{,}57$, cioè circa 940 pascal. La portata totale salirebbe a circa 54,3 metri cubi al secondo, e la potenza di circa $1{,}57\cdot1{,}25\approx1{,}97$ volte.
:::
