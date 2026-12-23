---
id: m04
titolo: Uno spettroscopio con un disco
sottotitolo: Costruire un reticolo e misurare righe
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: righe spettrali; spettroscopia rotazionale; transizioni molecolari
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7ª edizione, Cengage, 2018, capitoli 16 e 19; C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, capitoli 1 e 4; Libro della galassia, capitolo «Elementi e molecole della vita nello spazio», sezione «Un'esperienza: uno spettroscopio con un CD»
---

## Il principio {#principio}

Un disco ottico ha tracce incise a distanza regolare, e funziona da reticolo di diffrazione.

La luce che vi incide viene riflessa in direzioni diverse secondo la lunghezza d'onda, secondo la relazione del reticolo

$$d\sin\theta = m\lambda ,$$

con $d$ il passo delle tracce, $\theta$ l'angolo di diffrazione, $m$ l'ordine e $\lambda$ la lunghezza d'onda.

Per un disco audio il passo vale 1,6 micrometri, per un disco video 0,74.

## Il materiale {#materiale}

Un disco ottico, una scatola di cartone, un foglio di carta nera, una lametta o due lamine per formare una fenditura sottile, nastro adesivo, un goniometro stampato.

Come sorgenti: la lampada al sodio delle serre, un tubo a scarica di idrogeno della stazione, una lampada a filamento, e la luce della stella attraverso un filtro neutro.

## La costruzione {#costruzione}

**Primo passo.** Praticare nella scatola una fenditura di mezzo millimetro, formata da due lamine parallele, su una faccia.

**Secondo passo.** Fissare il disco sul fondo della scatola, perpendicolare al raggio che entra dalla fenditura, perché la relazione del reticolo nella forma scritta sopra vale per luce che arriva ad angolo retto.

**Terzo passo.** Praticare un foro di osservazione accanto alla fenditura, con il goniometro incollato attorno in modo da leggere l'angolo.

**Quarto passo.** Foderare l'interno di carta nera, per eliminare i riflessi.

## Le misure {#misure}

La classe misura gli angoli delle righe di tre sorgenti.

| Sorgente | Riga | Angolo misurato | λ calcolata (nm) | λ di tavola (nm) |
|---|---|---|---|---|
| sodio | gialla | 21,5° | 586 | 589,0 e 589,6 |
| idrogeno | rossa | 24,2° | 656 | 656,3 |
| idrogeno | azzurra | 17,6° | 484 | 486,1 |
| idrogeno | violetta | 15,7° | 433 | 434,0 |
| filamento | continua | da 13° a 27° | 360-730 | spettro continuo |

La lunghezza d'onda si ricava da $\lambda = d\sin\theta$ al primo ordine, con $d = 1{,}6$ micrometri.

Lo scarto rispetto ai valori di tavola resta entro lo 0,6 per cento, che per uno strumento di cartone è un risultato notevole.

Il doppietto del sodio, due righe separate da 0,6 nanometri, resta irrisolto: la risoluzione dello strumento, limitata dalla larghezza della fenditura e dal numero di tracce illuminate, vale circa 2 nanometri.

## Che cosa l'esperimento mostra {#mostra}

Tre conclusioni.

La prima è che ogni elemento emette righe a lunghezze d'onda proprie, e le righe dell'idrogeno formano una successione regolare, che riflette la struttura dell'atomo.

La seconda è che una sorgente calda e densa, come il filamento, emette uno spettro continuo, mentre un gas rarefatto emette righe. La differenza dipende dalle interazioni fra gli atomi, che in un solido allargano i livelli fino a fonderli.

La terza riguarda la risoluzione. Separare due righe vicine richiede più tracce illuminate, secondo la relazione $R = \lambda/\Delta\lambda = mN$, con $N$ il numero di tracce. Per risolvere il doppietto del sodio al primo ordine servono mille tracce, cioè 1,6 millimetri di disco illuminato.

## Il collegamento con le nubi {#nubi}

Lo strumento lavora nel visibile e il principio è lo stesso dei radiotelescopi.

La differenza sta nelle lunghezze d'onda. Le righe rotazionali delle molecole cadono nei millimetri, cioè a lunghezze migliaia di volte maggiori, quindi servono antenne invece di reticoli.

La somiglianza sta nel ragionamento. Si misura una posizione in frequenza, la si confronta con un catalogo di valori misurati in laboratorio, e si identifica la specie.

Il catalogo è la parte essenziale, e il modulo sui dati ne descrive la costruzione.

## Un controllo che le classi dimenticano {#controllo}

Dag Sørensen fa ripetere ogni misura con il disco video, che ha passo 0,74 micrometri invece di 1,6.

Gli angoli cambiano moltissimo, perché $\sin\theta = \lambda/d$, e le lunghezze d'onda calcolate restano uguali.

L'invarianza è il controllo che conta: un risultato che dipende dallo strumento è un artefatto, e uno che resta uguale cambiando strumento è una proprietà della sorgente.

La regola vale per tutta l'astronomia, dove nessuno può toccare l'oggetto misurato.

## La seconda parte: lo spettro della stella {#stella}

La classe punta lo strumento sulla stella, attraverso un filtro neutro che riduce l'intensità di mille volte.

La stella di {{pianeta}} è una nana rossa con temperatura efficace di {{teff|0}} kelvin, quindi il suo spettro ha il massimo nell'infrarosso vicino e la parte visibile è debole e rossa.

| Osservazione | Risultato |
|---|---|
| continuo | presente, con massimo verso il rosso |
| righe di assorbimento larghe | numerose, fra 600 e 700 nm |
| riga dell'idrogeno a 656 nm | debolissima |
| bande scure a passi regolari | presenti fra 670 e 710 nm |

Le bande a passi regolari sono la caratteristica che distingue le nane rosse: sono dovute all'ossido di titanio, una molecola che esiste soltanto nelle atmosfere stellari abbastanza fredde.

La loro presenza è il criterio di classificazione delle stelle di tipo M, e il loro numero e intensità ne misurano la temperatura.

Dag Sørensen fa notare che le classi osservano, con uno strumento di cartone, lo stesso criterio che gli astronomi usano per classificare le stelle.

## Perché la riga dell'idrogeno è debole {#debole}

La domanda che le classi pongono sempre riguarda l'idrogeno: la stella è fatta per il settanta per cento di idrogeno, e la sua riga è appena visibile.

La risposta riguarda l'eccitazione. La riga a 656 nanometri nasce da una transizione che parte dal secondo livello dell'atomo, e quel livello è popolato soltanto a temperature elevate.

La frazione di atomi di idrogeno nel secondo livello, a {{teff|0}} kelvin, vale

$$\frac{N_2}{N_1} = 4\,e^{-10{,}2/(8{,}617\times10^{-5} \times {{teff|0}})} = 4\,e^{-36{,}9} = 3{,}8\times10^{-16} ,$$

quindi quasi nessun atomo è nello stato giusto per assorbire.

In una stella calda, a 10 000 kelvin, la stessa frazione vale $2{,}9\times10^{-5}$, cioè undici ordini di grandezza in più, e la riga dell'idrogeno domina lo spettro.

L'intensità di una riga, quindi, misura quanti atomi siano nello stato di partenza invece di quanti atomi ci siano, e questo è un errore di lettura che il modulo sui limiti riprende.

## Domande {#esercizi}

::: esercizio La relazione del reticolo [base]
Calcola la lunghezza d'onda di una riga diffratta a 24,2° al primo ordine da un reticolo con passo 1,6 μm.
>>> soluzione
$\lambda = d\sin\theta = 1{,}6\times10^{-6} \times \sin 24{,}2° = 1{,}6\times10^{-6} \times 0{,}410 = 6{,}56\times10^{-7}$ metri, cioè 656 nanometri.
:::

::: esercizio Righe o continuo [medio]
Perché un filamento dà uno spettro continuo e un gas rarefatto righe?
>>> soluzione
Perché in un solido gli atomi interagiscono fortemente e i livelli energetici si allargano fino a sovrapporsi, dando un continuo. In un gas rarefatto gli atomi sono isolati e i livelli restano netti.
:::

::: esercizio La risoluzione [avanzato]
Quante tracce servono per risolvere il doppietto del sodio, separato da 0,6 nm a 589 nm, al primo ordine?
>>> soluzione
$R = \lambda/\Delta\lambda = 589/0{,}6 = 982$, e poiché $R = mN$ con $m=1$, servono circa mille tracce illuminate, cioè 1,6 millimetri di disco.
:::

::: esercizio Il controllo dello strumento [medio]
Perché ripetere le misure con un disco di passo diverso?
>>> soluzione
Perché gli angoli cambiano mentre le lunghezze d'onda calcolate restano uguali. Un risultato che dipende dallo strumento sarebbe un artefatto; l'invarianza dimostra che si sta misurando una proprietà della sorgente.
:::
