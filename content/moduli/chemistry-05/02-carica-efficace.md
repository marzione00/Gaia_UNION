---
id: m02
titolo: Schermo, penetrazione e carica efficace
sottotitolo: Perché negli atomi con molti elettroni l'energia di un orbitale dipende dalla sua forma, letto nello spettro del sodio e riassunto in una sola grandezza
tipo: capitolo
livello: applica
minuti: 65
luogo: sito:stazione
concetti: approssimazione orbitale; schermo e penetrazione; carica nucleare efficace e regole di Slater; energia di ionizzazione
fonti: J. C. Slater, Atomic shielding constants, Physical Review 36 (1930) 57-64; E. Clementi, D. L. Raimondi, Atomic screening constants from SCF functions, Journal of Chemical Physics 38 (1963) 2686-2689; A. Kramida, Yu. Ralchenko, J. Reader e NIST ASD Team, NIST Atomic Spectra Database, versione 5; Libro della galassia, capitolo «Periodicità e carica efficace», sezioni «Atomi con molti elettroni», «Schermo e penetrazione», «La carica nucleare efficace»
---
## Il problema dell'elio {#elio}

Nella sala didattica della stazione di {{pianeta}} una lampada a vapori di sodio illumina con il suo giallo un banco di lavoro. Ayşe Yıldız, che dirige il laboratorio di analisi della miniera, la usa per una lezione che comincia con una domanda in apparenza semplice: perché il sodio, con undici elettroni, si comporta come se ne avesse uno solo?

Per l'atomo di idrogeno l'equazione di Schrödinger si risolve esattamente, e l'energia di un orbitale dipende soltanto dal numero quantico principale $n$: gli orbitali $3s$, $3p$ e $3d$ hanno la stessa energia. Già per l'elio, con due elettroni, le cose cambiano. Ogni elettrone è attratto dal nucleo e respinto dall'altro elettrone, e la repulsione dipende dalla posizione di entrambi in ogni istante. L'equazione non si può più risolvere in forma esatta, e la chimica quantistica ricorre ad approssimazioni.

La più utile per ragionare è l'approssimazione orbitale. Si suppone che ogni elettrone si muova in un campo medio, prodotto dal nucleo e dalla distribuzione media degli altri elettroni, e occupi un orbitale simile a quelli dell'idrogeno. Gli orbitali conservano i nomi e le forme, $1s$, $2p$, $3d$; cambiano le dimensioni e soprattutto le energie. L'approssimazione trascura il fatto che gli elettroni si evitano istante per istante, e ne paga il prezzo con errori di qualche per cento sulle energie totali; per capire la tavola periodica è più che sufficiente.

## Un elettrone fuori dal nocciolo {#schermo}

Nel sodio dieci elettroni occupano gli orbitali $1s$, $2s$ e $2p$, concentrati vicino al nucleo: formano il nocciolo. L'undicesimo elettrone, nell'orbitale $3s$, trascorre quasi tutto il suo tempo più lontano. Se si trovasse sempre all'esterno del nocciolo, vedrebbe dieci cariche negative distribuite attorno al nucleo come se fossero concentrate nel centro, e il nucleo di carica $+11$ gli apparirebbe come una carica netta $+1$. È lo stesso ragionamento che permette di trattare la Terra come un punto quando si calcola l'orbita di un satellite. Questo effetto si chiama schermo: gli elettroni interni nascondono all'elettrone esterno una parte della carica del nucleo.

Se lo schermo fosse perfetto, l'elettrone $3s$ del sodio avrebbe la stessa energia del livello $n = 3$ dell'idrogeno, circa 1,51 elettronvolt. L'energia di ionizzazione del sodio vale invece 5,14 elettronvolt, più di tre volte tanto. Lo schermo, dunque, è imperfetto, e per un motivo preciso.

## La penetrazione {#penetrazione}

La distribuzione di probabilità dell'elettrone esterno si estende anche all'interno del nocciolo. Quando l'elettrone si trova vicino al nucleo, vede una carica molto maggiore di $+1$, e la sua energia media si abbassa. Il fenomeno si chiama penetrazione, e la sua entità dipende dalla forma dell'orbitale. La distribuzione radiale di un orbitale $3s$ ha tre massimi, il più interno dei quali è vicinissimo al nucleo; quella di un $3p$ ne ha due, con il più interno un po' più lontano; quella di un $3d$ ne ha uno solo, lontano.

Le differenze sono piccole in termini di probabilità e grandi in termini di energia. Per l'idrogeno la probabilità di trovare l'elettrone entro un raggio di Bohr dal nucleo vale circa l'uno per cento per l'orbitale $3s$, lo 0,13 per cento per il $3p$ e appena lo 0,0006 per cento per il $3d$. In quella regione, però, l'attrazione del nucleo non schermato è decine di volte più forte che fuori dal nocciolo, e anche una presenza rara pesa sull'energia media.

## Lo spettro del sodio misura la penetrazione {#sodio}

La lampada del laboratorio permette di misurare l'effetto. La riga gialla del sodio, a circa 589 nanometri, corrisponde al salto da $3p$ a $3s$; altre righe dello spettro fissano le energie dei livelli $3d$ e $4s$. Sottraendo queste energie da quella di ionizzazione si ottiene l'energia con cui l'elettrone è legato in ciascun orbitale. Il confronto con l'idrogeno, per lo stesso $n$, è eloquente.

| Orbitale del sodio | Energia di legame | Idrogeno, $n = 3$ | Carica efficace |
|---|---|---|---|
| $3s$ | 5,139 eV | 1,511 eV | 1,84 |
| $3p$ | 3,035 eV | 1,511 eV | 1,42 |
| $3d$ | 1,522 eV | 1,511 eV | 1,00 |

L'ultima colonna riporta la carica che, inserita nella formula dell'idrogeno $E = 13{,}6\un{eV}\,Z_\mathrm{eff}^2/n^2$, riproduce l'energia osservata. L'elettrone $3d$ non penetra quasi per nulla, e si comporta come se dieci delle undici cariche del nucleo fossero perfettamente schermate: la sua energia coincide con quella dell'idrogeno entro l'uno per cento. L'elettrone $3p$ penetra un poco, il $3s$ molto. Ne segue la regola fondamentale degli atomi con molti elettroni: a parità di $n$, l'energia di un orbitale cresce con $l$, nell'ordine $s < p < d < f$.

## La carica nucleare efficace {#zeff}

Le osservazioni si riassumono in una grandezza. La carica nucleare efficace di un elettrone è la carica positiva netta che esso sperimenta in media, cioè la carica del nucleo diminuita della schermatura $S$ prodotta dagli altri elettroni:

$$Z_\mathrm{eff} = Z - S.$$

La schermatura dipende dall'elettrone che si considera. Gli elettroni dei gusci interni schermano molto bene quelli esterni. Gli elettroni dello stesso guscio si schermano poco a vicenda, perché passano gran parte del tempo alla stessa distanza dal nucleo, e ciascuno si trova spesso più vicino al nucleo dell'altro. Gli elettroni esterni non schermano quasi per nulla quelli interni.

## Le regole di Slater {#slater}

Nel 1930 John Slater propose regole empiriche per stimare la schermatura, ancora utili per ragionare. Si scrive la configurazione raggruppando gli orbitali in $(1s)$, $(2s, 2p)$, $(3s, 3p)$, $(3d)$, $(4s, 4p)$ e così via. Per un elettrone di un gruppo $(ns, np)$, ogni altro elettrone dello stesso gruppo contribuisce 0,35 alla schermatura, salvo nel gruppo $(1s)$, dove contribuisce 0,30; ogni elettrone del guscio $n - 1$ contribuisce 0,85; ogni elettrone dei gusci più interni contribuisce 1,00. Per un elettrone $d$ o $f$, ogni altro elettrone dello stesso gruppo contribuisce 0,35 e ogni elettrone dei gruppi precedenti 1,00. Gli elettroni dei gruppi successivi non contribuiscono.

Per l'elettrone $3s$ del sodio i due elettroni $1s$ danno 2,00 e gli otto del guscio $n = 2$ danno $8 \times 0{,}85 = 6{,}80$: la schermatura vale 8,80 e la carica efficace 2,20. Per un elettrone $3p$ del cloro, $[\mathrm{Ne}]\,3s^2\,3p^5$, gli altri sei elettroni del terzo guscio danno 2,10, gli otto del secondo 6,80 e i due del primo 2,00: la carica efficace vale $17 - 10{,}90 = 6{,}10$. L'elettrone esterno del cloro sente una carica quasi tre volte maggiore di quella del sodio, pur trovandosi nello stesso guscio: è la ragione per cui il cloro trattiene i suoi elettroni e cerca di acquistarne, mentre il sodio li cede.

## Lungo un periodo e lungo un gruppo {#andamenti}

Calcoli più accurati, basati sulle funzioni d'onda, furono pubblicati da Enrico Clementi e Daniel Raimondi nel 1963. Lungo il secondo periodo la carica efficace dell'elettrone più esterno cresce di circa due terzi di unità per elemento, da 1,28 per il litio a 5,76 per il neon. Passando al sodio crolla a 2,51, perché il nuovo elettrone entra in un guscio esterno, schermato da tutti i precedenti. Ogni elemento aggiunge un protone al nucleo e un elettrone allo stesso guscio, e l'elettrone aggiunto scherma soltanto un terzo circa della carica in più.

Scendendo lungo un gruppo la carica efficace cresce poco. Ricavandola dalle energie di ionizzazione si ottengono 1,26 per il litio, 1,84 per il sodio, 2,26 per il potassio e 2,77 per il rubidio. Nella formula dell'energia, $13{,}6\un{eV}\,Z_\mathrm{eff}^2/n^2$, la crescita del numeratore è più che compensata da quella del denominatore, perché $n$ sale di uno a ogni periodo: l'elettrone esterno è sempre meno legato, e il metallo sempre più reattivo.

## Tre cariche efficaci {#definizioni}

Le cariche efficaci di Slater, quelle di Clementi e Raimondi e quelle ricavate dalle energie di ionizzazione differiscono fra loro: per il sodio valgono 2,20, 2,51 e 1,84. Rispondono a domande diverse. Le prime due descrivono la forma dell'orbitale, cioè quanto rapidamente la funzione d'onda si spegne allontanandosi dal nucleo; la terza descrive l'energia di legame. Conviene quindi usare la carica efficace per confrontare elementi con la stessa definizione, evitando di trattarla come un numero assoluto.

## Che cosa spiega {#spiega}

La carica efficace è la chiave di lettura di quasi tutti gli andamenti della tavola. Lungo un periodo cresce, e gli atomi diventano più piccoli, più difficili da ionizzare, più avidi di elettroni. Lungo un gruppo cresce poco mentre il guscio esterno si allontana, e gli atomi diventano più grandi e più facili da ionizzare. Insieme alla regola sull'ordine degli orbitali, che deriva dalla penetrazione, spiega anche l'ordine in cui gli orbitali si riempiono, l'argomento del capitolo seguente.

## Esercizi {#esercizi}

::: esercizio Slater per il potassio [base]
Calcola con le regole di Slater la carica efficace dell'elettrone $4s$ del potassio, $[\mathrm{Ar}]\,4s^1$.
>>> soluzione
Gli otto elettroni del terzo guscio danno $8 \times 0{,}85 = 6{,}80$, i dieci dei gusci interni 10,00: $S = 16{,}80$ e $Z_\mathrm{eff} = 19 - 16{,}80 = 2{,}20$.
:::

::: esercizio La carica dal litio [medio]
L'energia di ionizzazione del litio vale 5,39 elettronvolt. Ricava la carica efficace dell'elettrone $2s$ con la formula dell'idrogeno e confrontala con quella di Slater.
>>> soluzione
$Z_\mathrm{eff} = 2\sqrt{5{,}39/13{,}6} \approx 1{,}26$. Con Slater: $S = 2 \times 0{,}85 = 1{,}70$ e $Z_\mathrm{eff} = 1{,}30$, un valore vicino.
:::

::: esercizio Due passi nel secondo periodo [medio]
Calcola con le regole di Slater la carica efficace di un elettrone $2p$ del fluoro e di uno del neon. Di quanto aumenta passando da un elemento al successivo, e perché proprio di quella quantità?
>>> soluzione
Fluoro: $S = 6 \times 0{,}35 + 2 \times 0{,}85 = 3{,}80$, $Z_\mathrm{eff} = 5{,}20$. Neon: $S = 7 \times 0{,}35 + 1{,}70 = 4{,}15$, $Z_\mathrm{eff} = 5{,}85$. L'aumento vale 0,65: il nucleo guadagna una carica, e il nuovo elettrone dello stesso guscio ne scherma soltanto 0,35.
:::
