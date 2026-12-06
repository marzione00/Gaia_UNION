---
id: m15
titolo: Le strategie degli animali all'avamposto Verar
sottotitolo: Ponte fra i giochi a somma zero e l'evoluzione, a partire da una domanda dei ricercatori di un avamposto sulle forme diverse di una stessa specie; il falco e la colomba con la loro frequenza di equilibrio, le lucertole che giocano a sasso, carta e forbici, i batteri che si eliminano a vicenda, la dinamica delle frequenze e una quantità che si conserva lungo i cicli
tipo: ponte
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: strategia mista e garanzia; indifferenza sul supporto e dominanza; teorema minimax e valore del gioco; quantità conservate e nucleo sinistro
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Dalla scelta fissa alla strategia mista» e «Simmetria e limiti dell'interpretazione»; J. Maynard Smith, G. R. Price, The Logic of Animal Conflict, Nature 246 (1973) 15-18; B. Sinervo, C. M. Lively, The Rock-Paper-Scissors Game and the Evolution of Alternative Male Strategies, Nature 380 (1996) 240-243; B. Kerr e altri, Local Dispersal Promotes Biodiversity in a Real-Life Game of Rock-Paper-Scissors, Nature 418 (2002) 171-174
---
## Una domanda dall'avamposto {#domanda}

All'avamposto Verar, a 1,7 chilometri dalla colonia {{colonia}}, dodici ricercatori studiano l'età degli strati delle mesa e una specie che vive soltanto su questo pianeta, *Hexacarissa tabularis*. Una ricercatrice ha notato che la specie si presenta in forme diverse, che da anni convivono senza che una prevalga sulle altre, e ha chiesto alla scuola se la matematica dei giochi possa aiutare a capire perché. Rosalinda Sanfelice ha accolto la domanda come occasione per un ponte fra due campi: i giochi a somma zero studiati nel percorso e i giochi dell'evoluzione, nati sulla Terra negli anni Settanta del secolo scorso. Le due teorie usano matrici e miscele, ma con significati molto diversi.

## Dalla scelta alla frequenza {#frequenze}

Nei rigori del monolite Algi la strategia mista era una scelta individuale: il tiratore estraeva a sorte il lato. In biologia gli animali non estraggono a sorte i loro comportamenti, e spesso un individuo ha una strategia fissa, ereditata o legata al suo sviluppo. La miscela diventa allora una frequenza nella popolazione: la frazione di individui che adotta ciascuna strategia. Il guadagno diventa un contributo alla riproduzione, chiamato idoneità, e chi ottiene di più lascia più discendenti. Nessuno sceglie niente: le frequenze cambiano perché le strategie più premiate si diffondono.

Nel 1973 John Maynard Smith e George Price pubblicarono un articolo sui conflitti fra animali della stessa specie, in cui introdussero l'idea di strategia evolutivamente stabile: una strategia, o una miscela di strategie nella popolazione, che non può essere invasa da un piccolo gruppo di individui con una strategia diversa. Il loro lavoro è considerato l'inizio della teoria evolutiva dei giochi.

## Il falco e la colomba {#falco}

Un modello semplificato, ricavato in seguito da quel lavoro, descrive due animali che si contendono una risorsa di valore $V$. Un falco combatte sempre, una colomba fa una minaccia e si ritira se l'altro attacca. Due falchi combattono, e ciascuno vince metà delle volte, ma il perdente subisce una ferita che costa $C$; il guadagno medio è $(V-C)/2$. Un falco contro una colomba prende tutta la risorsa, $V$, e la colomba ottiene zero. Due colombe si dividono la risorsa, $V/2$ ciascuna. La matrice dei guadagni di chi gioca la riga, contro chi gioca la colonna, è
$$\begin{pmatrix}\dfrac{V-C}2&V\\[2mm]0&\dfrac V2\end{pmatrix}.$$
Il gioco ha somma variabile, perché due falchi possono perdere entrambi e due colombe guadagnare entrambe. Corradino Scarpellini se ne accorge subito, e chiede che cosa resti della teoria dei rigori. Rosalinda gli risponde che resta la condizione di indifferenza. Se la frazione di falchi è $p$, l'idoneità media di un falco è $p\frac{V-C}2+(1-p)V$, quella di una colomba $(1-p)\frac V2$. Quando una delle due è maggiore, quella strategia si diffonde; la popolazione si stabilizza quando sono uguali. Uguagliandole si ottiene
$$p=\frac VC,$$
valida quando la ferita costa più della risorsa, $C>V$. Con $V=4$ e $C=10$, in equilibrio quattro animali su dieci sono falchi. Se la frazione di falchi supera $V/C$, i combattimenti fra falchi diventano troppo frequenti e le colombe stanno meglio; se scende sotto, i falchi trovano molte colombe da spogliare. La frequenza di equilibrio si mantiene da sola.

## Le lucertole e il sasso {#lucertole}

Nel 1996 Barry Sinervo e Curtis Lively descrissero, in una popolazione californiana di lucertole della specie *Uta stansburiana*, tre tipi di maschi riconoscibili dal colore della gola. I maschi arancioni sono aggressivi e difendono territori grandi con molte femmine; quelli blu difendono territori piccoli e sorvegliano da vicino le proprie compagne; quelli gialli non hanno territorio e si accoppiano di nascosto nei territori degli altri. Gli arancioni prevalgono sui blu, sottraendo loro territorio; i blu prevalgono sui gialli, che non riescono a ingannare una sorveglianza stretta; i gialli prevalgono sugli arancioni, i cui territori troppo grandi non si possono sorvegliare. È la struttura del sasso, della carta e delle forbici, e gli autori la chiamarono così. Negli anni successivi Sinervo osservò che il tipo più frequente nella popolazione cambiava ogni quattro o cinque anni, seguendo il ciclo.

Nel 2002 Benjamin Kerr e i suoi colleghi trovarono una struttura simile in tre ceppi del batterio *Escherichia coli*: uno produce una tossina che uccide il secondo, il secondo cresce più in fretta del terzo, resistente alla tossina, e il terzo cresce più in fretta del primo, che paga il costo della produzione. Su piastre in cui i batteri interagivano soltanto con i vicini, i tre ceppi convivevano; quando le interazioni avvenivano su scala più ampia, la diversità si perdeva. La geometria delle interazioni, oltre alla matrice dei guadagni, decide se il ciclo si mantenga.

## Una quantità che si conserva {#conservata}

Per descrivere come cambiano le frequenze si usa spesso la dinamica del replicatore: la frequenza $x_i$ della strategia $i$ cresce in proporzione a quanto la sua idoneità $(Ax)_i$ supera la media $x^TAx$,
$$\dot x_i=x_i\bigl((Ax)_i-x^TAx\bigr).$$
Per il gioco classico di sasso, carta e forbici la matrice $A$ è antisimmetrica, quindi $x^TAx=0$, e ogni sua colonna ha somma zero. Rosalinda chiede alla classe di calcolare la derivata del logaritmo del prodotto delle tre frequenze:
$$\frac{d}{dt}\ln(x_1x_2x_3)=\sum_i\frac{\dot x_i}{x_i}=\sum_i(Ax)_i=\mathbf 1^TAx=0.$$
Il prodotto $x_1x_2x_3$ resta costante. Invece di convergere verso la miscela uniforme, le frequenze girano intorno a essa lungo curve chiuse, su cui il prodotto ha un valore fisso. Corradino riconosce la struttura delle quantità conservate delle reazioni chimiche, un numero che nessuna evoluzione del sistema può cambiare, e osserva che qui il vettore $\mathbf 1$ ha lo stesso ruolo del nucleo sinistro. I cicli delle lucertole sono più irregolari di queste curve, perché la popolazione reale risente del caso, delle annate e della geografia; il modello spiega perché un ciclo sia possibile.

## Che cosa attraversa il ponte {#ponte}

Rosalinda riassume ciò che passa da un campo all'altro. Passano la matrice dei guadagni, la condizione di indifferenza sulle strategie presenti e l'idea che una miscela possa essere stabile perché nessuna alternativa ottiene di più. Cambiano il significato della miscela, che da estrazione individuale diventa frequenza, l'assenza di qualunque scelta razionale, e la struttura dei guadagni, che di rado è a somma zero. Il teorema minimax non si applica al falco e alla colomba; la condizione di indifferenza sì. Alla ricercatrice di Verar la classe suggerisce di misurare, per ciascuna forma della specie, il successo riproduttivo al variare della sua frequenza: se ogni forma sta meglio quando è rara, la convivenza ha una spiegazione dello stesso tipo.

## Per attraversare il ponte {#esercizi}

::: esercizio Falchi e colombe [base]
Con $V=4$ e $C=10$, verifica che con il 40 per cento di falchi le due strategie abbiano la stessa idoneità media.
>>> soluzione
Un falco ottiene $0{,}4\cdot\frac{4-10}2+0{,}6\cdot4=-1{,}2+2{,}4=1{,}2$. Una colomba ottiene $0{,}6\cdot\frac42=1{,}2$. Le idoneità coincidono.
:::

::: esercizio Una risorsa più preziosa [medio]
Che cosa accade alla frequenza di equilibrio dei falchi se il valore della risorsa sale da 4 a 8, con lo stesso costo $C=10$? E se $V$ supera $C$?
>>> soluzione
La frequenza diventa $8/10=0{,}8$: i falchi aumentano. Se $V>C$, la formula darebbe una frequenza maggiore di uno: in quel caso il falco ottiene più della colomba qualunque sia la composizione della popolazione, perché anche fra falchi il guadagno medio $(V-C)/2$ è positivo, e la popolazione diventa interamente di falchi.
:::

::: esercizio Il sasso premiato [medio]
Per la matrice con righe $(0,-1,2)$, $(1,0,-1)$, $(-2,1,0)$, verifica che la miscela $(1/4,1/2,1/4)$ sia un punto di riposo della dinamica del replicatore.
>>> soluzione
Si ha $Ax=(0-\frac12+\frac24,\ \frac14+0-\frac14,\ -\frac24+\frac12+0)=(0,0,0)$, e quindi anche $x^TAx=0$. Ogni derivata $\dot x_i=x_i(0-0)$ è nulla: le frequenze restano ferme.
:::
