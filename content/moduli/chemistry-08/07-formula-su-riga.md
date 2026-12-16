---
id: m07
titolo: La formula scritta su una riga
sottotitolo: Un apprendista dei processori atmosferici di {{colonia}} progetta un lavaggio ad acqua per l'aria del faro meridionale, convinto che anidride carbonica e diossido di zolfo abbiano la stessa forma, e scopre perché una coppia solitaria cambia tutto
tipo: errore
livello: base
minuti: 30
luogo: sito:faro
concetti: gruppi di elettroni e notazione AXE; legami multipli ed elettroni spaiati; forma e polarità; somma vettoriale dei dipoli; ordini di grandezza
fonti: R. Sander, Compilation of Henry's law constants (version 5.0.0) for water as solvent, Atmospheric Chemistry and Physics 23 (2023) 10901-12440; R. J. Gillespie, Teaching molecular geometry with the VSEPR model, Journal of Chemical Education 81 (2004) 298-304; Libro della galassia, capitolo «Geometria molecolare e VSEPR», sezione «Errori frequenti»
c-co2p: 100*co2
---
## Il progetto {#progetto}

Il faro meridionale di {{pianeta}} ha una piccola sala sigillata, dove due tecnici passano i turni di guardia. L'aria della sala viene dall'esterno attraverso un filtro, e nelle giornate in cui il pennacchio delle fumarole arriva fin lì il filtro lascia passare un po' di diossido di zolfo. Un apprendista dei processori atmosferici riceve l'incarico di progettare un sistema di lavaggio: una colonna in cui l'aria sale attraverso una pioggia fine d'acqua, che ne trattiene i gas solubili. Nella stessa relazione l'apprendista propone di usare la colonna anche per abbassare l'anidride carbonica dell'aria esterna, il {{co2p|1}} per cento, troppo alta per essere respirata a lungo.

## Il ragionamento {#ragionamento}

L'apprendista scrive le due formule una accanto all'altra, $\mathrm{O{=}C{=}O}$ e $\mathrm{O{=}S{=}O}$, e osserva che sono identiche nella forma: un atomo centrale, due ossigeni, due legami doppi, tutto su una riga. Ne deduce che le due molecole hanno la stessa forma lineare e la stessa polarità, e che la colonna d'acqua tratterrà l'anidride carbonica con la stessa efficienza del diossido di zolfo. Calcola le dimensioni della colonna per il diossido di zolfo e le applica a entrambi i gas.

## Dove sta l'errore {#errore}

Íñigo Arriaga, il tecnico responsabile dei processori, legge la relazione e la rimanda indietro con una domanda: quanti elettroni di valenza ha ciascuna molecola? L'anidride carbonica ne ha sedici. Il carbonio ne porta quattro e li impegna tutti nei due legami doppi: attorno a esso ci sono due gruppi, e la molecola è lineare. Il diossido di zolfo ne ha diciotto, due in più, perché lo zolfo ne porta sei. Dopo aver formato i legami con i due ossigeni, lo zolfo conserva una coppia solitaria. Attorno allo zolfo ci sono quindi tre gruppi, con disposizione triangolare, e la molecola, vista attraverso i soli atomi, è piegata, con un angolo di circa 119 gradi.

Scritta su una riga, la formula del diossido di zolfo nasconde la coppia solitaria e con essa la forma. La struttura di Lewis completa, con tutti gli elettroni, la mostra; il modello VSEPR ne ricava la conseguenza.

## La conseguenza per la colonna {#conseguenza}

Nell'anidride carbonica i due dipoli dei legami, uguali e opposti, si annullano: la molecola è apolare. Nel diossido di zolfo i due dipoli formano un angolo e si sommano: la molecola ha un momento di 1,63 debye. La differenza si vede nella solubilità in acqua: a 25 gradi un bar di diossido di zolfo ne scioglie circa 1,2 moli per litro, un bar di anidride carbonica circa 0,034, circa trentacinque volte meno. Una colonna dimensionata per trattenere il diossido di zolfo lascerebbe passare quasi tutta l'anidride carbonica.

Il calcolo di Íñigo è semplice. L'aria esterna contiene il {{co2p|1}} per cento di anidride carbonica, cioè una pressione parziale di circa nove centesimi di bar. Per sciogliere l'anidride carbonica di un metro cubo d'aria servirebbero più di mille litri d'acqua, mentre per il diossido di zolfo, presente in tracce e molto più solubile, bastano pochi litri. Per l'anidride carbonica la colonna d'acqua è la scelta sbagliata; serve un assorbente che reagisca chimicamente con essa, come una soluzione basica o un solido che la leghi, e infatti i processori della colonia usano questa soluzione.

## Il secondo errore nascosto {#secondo}

Nella stessa relazione l'apprendista aveva scritto che l'acqua usata nella colonna, essendo formata da molecole $\mathrm{H{-}O{-}H}$, è lineare come l'anidride carbonica, ma polare perché i legami fra ossigeno e idrogeno sono polari. Íñigo segna anche questa frase. L'acqua è polare proprio perché è piegata. L'ossigeno ha due coppie solitarie, quattro gruppi in tutto, e la molecola è piegata a 104,5 gradi. Una molecola lineare con due legami uguali sarebbe apolare, qualunque fosse la polarità dei suoi legami.

## Un controllo che l'apprendista poteva fare {#controllo}

Íñigo mostra all'apprendista anche un modo per accorgersi dell'errore senza disegnare nulla: confrontare i dati. Il diossido di zolfo bolle a $-10$ gradi, l'anidride carbonica sublima a $-78$. Due molecole con masse simili, 64 e 44 grammi per mole, che differiscono di quasi settanta gradi nella temperatura di passaggio allo stato gassoso, devono attrarsi fra loro in modi molto diversi; il diossido di zolfo, polare, attrae le molecole vicine con i suoi dipoli, l'anidride carbonica no. Una tabella delle proprietà fisiche, consultata prima di progettare, avrebbe segnalato che le due molecole non potevano avere la stessa forma.

## La regola {#regola}

La relazione corretta torna sul tavolo di Íñigo una settimana dopo, con una regola scritta in rosso sulla prima pagina: prima di parlare della forma di una molecola, si scrive la struttura di Lewis completa e si contano tutti i gruppi di elettroni attorno all'atomo centrale, coppie solitarie comprese. Una formula disegnata su una riga è un elenco di atomi e di legami; la forma va ricavata.

## Domande {#esercizi}

::: esercizio Due molecole simili [base]
Il solfuro di carbonio, $\mathrm{CS_2}$, e l'ozono, $\mathrm{O_3}$, hanno tre atomi ciascuno. Prevedi la loro forma e dì quale dei due è polare.
>>> soluzione
$\mathrm{CS_2}$ ha sedici elettroni di valenza, come l'anidride carbonica: due gruppi, lineare, apolare. $\mathrm{O_3}$ ne ha diciotto, come il diossido di zolfo: tre gruppi sull'ossigeno centrale, piegato, polare.
:::

::: esercizio Quanta acqua [medio]
Con una costante di Henry di 0,034 moli per litro e per bar, quante moli di anidride carbonica si sciolgono in un litro d'acqua a contatto con aria che ne contiene una pressione parziale di 0,09 bar? Quante ce ne sono in un metro cubo di quell'aria a 25 gradi?
>>> soluzione
$0{,}034 \times 0{,}09 \approx 0{,}0031$ moli per litro. In un metro cubo d'aria ci sono $pV/RT = 9000 \times 1/(8{,}314 \times 298) \approx 3{,}6$ moli: servirebbero più di mille litri d'acqua per scioglierle.
:::
