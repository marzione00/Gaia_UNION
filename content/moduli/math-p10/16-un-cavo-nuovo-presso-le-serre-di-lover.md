---
id: m16
titolo: Un cavo nuovo presso le serre di Lover
sottotitolo: Le scelte di una comunità che deve decidere come rinforzare la propria rete elettrica, lette con la resistenza efficace; due proposte a confronto, la potenza perduta nei cavi, la sicurezza della rete quando un tratto si interrompe, il costo e l'impatto sulla brughiera, e il posto della matematica in una decisione collettiva
tipo: societa
livello: base
minuti: 35
luogo: sito:serre-abbandonate
concetti: potenziali fissati al bordo e resistenza efficace; energia di Dirichlet e potenza dissipata; grafo pesato e matrice laplaciana; legge di Ohm e legge dei nodi di Kirchhoff
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Potenziali fissati al bordo» e «Il potenziale come minimo di una somma di quadrati»; le proposte e i costi sono di fantasia
---
## Un'assemblea fra i telai {#assemblea}

Le serre di Lover sono abbandonate da vent'anni. Un fungo parassita distrusse tre raccolti consecutivi, e la luce debole della stella obbligava a usare lampade che consumavano più energia di quanta ne valesse il raccolto; oggi i telai sono rotti, e qualche pianta inselvatichita cresce fra i vetri. L'assemblea della colonia {{colonia}} si riunisce qui perché il luogo è al centro della discussione. Dopo la frana che aveva interrotto l'anello nord, la colonia vuole rinforzare la rete dei cavi che porta l'energia dei pannelli alla sala centrale, e le proposte sono due. Valdemaro Ugolini ha preparato i numeri; Rosalinda Sanfelice ha portato la classe, perché vuole che gli studenti vedano come una decisione collettiva usi un calcolo senza esserne decisa.

La rete attuale è quella della prova descritta nel primo modulo di questo pianeta: il quadro dei pannelli $P$, la sala centrale $H$, due cassette sugli anelli $N$ e $S$, e cinque tratti di cavo con conduttanze di 1 e 2 siemens. La sua resistenza efficace fra $P$ e $H$ è $5/7$ di ohm, circa 0,71.

## La prima proposta: un collegamento diretto {#diretto}

La prima proposta è un cavo nuovo fra il quadro dei pannelli e la sala centrale, lungo un tracciato diretto che attraversa la brughiera e passa accanto alle serre di Lover. Il cavo avrebbe una conduttanza di 1 siemens. Poiché collega direttamente i due capi, è in parallelo con tutta la rete esistente: le conduttanze si sommano, $7/5+1=12/5$ siemens, e la nuova resistenza efficace è $5/12$ di ohm, circa 0,42. Alcuni abitanti propongono di sfruttare lo scavo per riportare la corrente alle serre di Lover e riaprirle con lampade più efficienti di quelle di vent'anni fa.

## La seconda proposta: un cavo più grosso {#grosso}

La seconda proposta sostituisce il tratto fra $P$ e $N$, il più debole dell'anello nord, con un cavo tre volte più conduttivo, portandone la conduttanza da 1 a 3 siemens. Il tracciato resta quello della strada esistente. Il calcolo richiede di risolvere di nuovo la rete. Con la nuova conduttanza le equazioni dei nodi sono $6V_N-V_S=3$ e $-V_N+4V_S=2$, in volt con un volt applicato, e danno $V_N=14/23$ V e $V_S=15/23$ V. La corrente uscente da $P$ è $3\cdot\frac9{23}+2\cdot\frac8{23}=\frac{43}{23}$ ampere, e la resistenza efficace scende a $23/43$ di ohm, circa 0,53.

Corradino Scarpellini osserva che entrambe le proposte abbassano la resistenza, e ricorda la dimostrazione accanto al masso di Corton: aggiungere un cavo o renderne uno più conduttivo non può mai peggiorare la rete. La matematica garantisce quindi che nessuna delle due proposte sia dannosa per la resistenza; resta da decidere quale sia migliore, e per quale criterio.

## Quanta energia si perde {#perdite}

La resistenza efficace interessa la colonia perché determina la potenza perduta nei cavi. Se dai pannelli alla sala centrale passa una corrente $I$, la potenza trasformata in calore nella rete è $I^2R^{\mathrm{eff}}$, la stessa somma dei quadrati delle correnti nei tratti che si era calcolata nella prova. Nelle ore centrali del giorno la corrente vale circa 40 ampere. Con la rete attuale si perdono $40^2\cdot\frac57\approx1140$ watt; con il cavo diretto circa 670 watt; con il cavo più grosso circa 860. La prima proposta risparmia quasi 500 watt nelle ore di punta, la seconda poco meno di 300.

## Quando un tratto si interrompe {#sicurezza}

Il secondo criterio è la sicurezza. La frana che aveva interrotto l'anello nord potrebbe ripetersi. Valdemaro calcola che cosa accadrebbe se i tratti da $P$ a $N$ e da $N$ a $S$ venissero di nuovo tagliati. Nella rete attuale resterebbe un solo percorso utile, da $P$ a $S$ e da $S$ a $H$, con resistenza $0{,}5+1=1{,}5$ ohm: le perdite crescerebbero di oltre il doppio rispetto alla rete integra, perché la cassetta $N$ resterebbe collegata soltanto alla sala centrale e non porterebbe più corrente. Con la seconda proposta il cavo più grosso starebbe proprio nel tratto interrotto, e la situazione sarebbe identica. Con la prima proposta il collegamento diretto resterebbe in funzione, in parallelo con il percorso superstite: $1/(1/1{,}5+1)=0{,}6$ ohm. Il cavo diretto rende la rete più robusta perché aggiunge un percorso indipendente dal tratto fragile.

## Il costo e la brughiera {#costo}

Il terzo e il quarto criterio non vengono dal calcolo. Il cavo diretto è più lungo e richiede uno scavo nuovo nella brughiera, dove i ricercatori dell'avamposto Arli studiano una specie endemica; il tracciato passerebbe inoltre vicino al sentiero che porta al {{villaggio}}, e l'assemblea decide che il suo parere andrà chiesto prima di qualunque lavoro. Il cavo più grosso segue la strada esistente, costa meno rame e non tocca terreni nuovi. Guendalina Carandini fa notare che la riapertura delle serre di Lover sarebbe un beneficio in più, ma porterebbe nuovi consumi, e che il fungo che le aveva distrutte va studiato prima di ripiantare.

## Il posto della matematica {#decisione}

Alla fine dell'assemblea Rosalinda chiede alla classe di riassumere che cosa abbia portato il calcolo. I numeri hanno stabilito con certezza tre cose: che nessuna proposta peggiora la rete, che il cavo diretto riduce di più le perdite, e che soltanto il cavo diretto protegge dal ripetersi della frana. Non hanno stabilito quanto valga un tratto di brughiera intatta, quanto rame sia ragionevole spendere, né quanto pesi la possibilità di riaprire le serre. Su questi punti decidono le persone, e persone diverse pesano i criteri in modo diverso. L'assemblea vota per il cavo diretto, con un tracciato spostato di qualche decina di metri per allontanarlo dalle aree di studio dell'avamposto, a condizione che il parere del {{villaggio}} sia favorevole. Corradino nota che lo spostamento allunga il cavo e ne riduce un poco la conduttanza, e che il calcolo andrà ripetuto: la matematica accompagna la decisione anche dopo il voto.

## Per discutere la scelta {#esercizi}

::: esercizio Le perdite con meno corrente [base]
Nelle prime ore del mattino la corrente dai pannelli vale 15 ampere. Calcola la potenza perduta nella rete attuale e con il cavo diretto.
>>> soluzione
Con la rete attuale $15^2\cdot\frac57\approx161$ watt; con il cavo diretto $15^2\cdot\frac5{12}\approx94$ watt. Il risparmio, circa 67 watt, è molto minore che nelle ore di punta, perché le perdite crescono con il quadrato della corrente.
:::

::: esercizio Il cavo diretto in parallelo [base]
Spiega perché, per calcolare l'effetto del cavo diretto, basta sommare la sua conduttanza a quella della rete esistente, senza risolvere di nuovo le equazioni dei nodi.
>>> soluzione
Il cavo collega i due capi, che hanno potenziali fissati: la sua corrente dipende soltanto dalla loro differenza, e i potenziali di $N$ e $S$ restano gli stessi. Rete e cavo sono in parallelo, e le conduttanze si sommano.
:::

::: esercizio Un tracciato più lungo [medio]
Spostando il tracciato, la conduttanza del cavo diretto scende da 1 a 0,8 siemens. Calcola la nuova resistenza efficace della rete integra e quella della rete con l'anello nord interrotto.
>>> soluzione
Integra: $7/5+0{,}8=2{,}2$ siemens, circa 0,45 ohm. Con l'anello interrotto: $0{,}667+0{,}8\approx1{,}47$ siemens, circa 0,68 ohm. Entrambi i valori battono la seconda proposta, 0,53 e 1,5 ohm.
:::
