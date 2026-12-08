---
id: m14
titolo: Dove il vero e il falso non bastano
sottotitolo: Modello e limiti discussi in un avamposto schiacciato dall'avanzata del ghiaccio, per vedere dove la logica a due valori incontra le soglie sfumate, dove gli insiemi ingenui producono paradossi e dove un sistema formale, per quanto ricco, lascia domande senza risposta
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:abbandonato
concetti: proposizioni ed enunciati aperti; insiemi e intervalli; dimostrazione per assurdo; quantificatori
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico»; B. Russell, lettera a G. Frege del 16 giugno 1902, in J. van Heijenoort, From Frege to Gödel, Harvard University Press, 1967; K. Gödel, Monatshefte für Mathematik und Physik 38, 1931; A. M. Turing, Proceedings of the London Mathematical Society 42, 1936; L. A. Zadeh, Fuzzy sets, Information and Control 8, 1965
---
## Un avamposto oltre la soglia {#avamposto}

L'Excubitorium Nelo fu abbandonato ventidue anni fa. Il fronte del ghiacciaio avanzò più del previsto e schiacciò i moduli più esposti; gli strumenti sono ancora al loro posto, coperti dalla polvere del campo di neve. Tobia Venturelli vi porta Matilde Ferrabosco e Dario Pescarolo, e mostra il registro dei progettisti. Una riga dice: «Il fronte resta a più di 400 metri dai moduli». Per anni la frase fu vera; un inverno divenne falsa, e nessuno se ne accorse in tempo perché il fronte non ha un bordo netto. Dove finisce il ghiacciaio e comincia la neve sciolta?

La domanda introduce un tema che attraversa la logica: le proposizioni con due soli valori, vero e falso, funzionano benissimo per i numeri, e incontrano limiti precisi quando le parole sono sfumate, quando gli insiemi parlano di sé stessi, quando un sistema prova a dimostrare tutte le verità che contiene. Matilde propone di esaminarli uno alla volta.

## Primo limite: le soglie sfumate {#soglie}

Un granello di neve non è un nevaio. Aggiungere un granello a qualcosa che non è un nevaio non lo trasforma in un nevaio. Ripetendo il ragionamento un milione di volte si conclude che un milione di granelli non formano un nevaio, il che è falso. È il paradosso del sorite, cioè del mucchio, attribuito a Eubulide di Mileto, nel IV secolo a.C. Ogni passaggio sembra corretto, e la conclusione è assurda.

Il paradosso nasce da una parola sfumata. «Nevaio», «vicino», «freddo», «fronte del ghiacciaio» descrivono proprietà che crescono per gradi, e per esse la domanda «vero o falso?» non ha una risposta naturale vicino alla soglia. La matematica ha due strategie. La prima è fissare una soglia per convenzione, come fa la dispensa con gli intervalli: «il fronte è il punto dove lo spessore del ghiaccio supera un metro», e da quel momento la proposizione ha un valore di verità preciso, anche se la scelta del metro è arbitraria. La seconda è ammettere gradi di verità. Nel 1965 Lotfi Zadeh propose gli insiemi sfumati, in cui un elemento appartiene a un insieme con un grado compreso fra 0 e 1. La logica sfumata che ne deriva si usa nel controllo automatico di molti dispositivi, e conserva la logica a due valori come caso particolare.

All'Excubitorium Nelo mancava la prima strategia. Il registro diceva «il fronte», senza definirlo, e i tecnici misuravano ciascuno a modo proprio.

## Secondo limite: l'insieme di tutti gli insiemi {#russell}

Gli insiemi sembrano l'oggetto più semplice della matematica: si raccolgono gli oggetti che soddisfano una proprietà. Alla fine dell'Ottocento Gottlob Frege costruì su questa idea un sistema che doveva fondare tutta l'aritmetica. Nel 1901 Bertrand Russell scoprì un problema, e il 16 giugno 1902 lo comunicò a Frege con una lettera.

Si consideri la proprietà «essere un insieme che non contiene sé stesso come elemento». L'insieme dei mammiferi non è un mammifero, e quindi non contiene sé stesso. Sia $R$ l'insieme di tutti gli insiemi che non contengono sé stessi. Ci si chiede se $R$ appartiene a $R$. Se $R\in R$, allora $R$ ha la proprietà che definisce $R$, e quindi è escluso da sé stesso, cioè $R\notin R$. Se $R\notin R$, allora $R$ soddisfa la proprietà, e quindi $R\in R$. Entrambe le possibilità portano alla loro negazione.

È lo schema della dimostrazione per assurdo, con una differenza decisiva: la contraddizione segue dalla definizione stessa dell'insieme, senza alcuna ipotesi da scartare. Frege riconobbe che il suo sistema era compromesso. La soluzione adottata dai matematici nei decenni seguenti fu limitare il modo di formare gli insiemi: in un sistema assiomatico moderno una proprietà definisce un insieme soltanto all'interno di un insieme già dato. Per questo la dispensa, e ogni testo di matematica, dichiara sempre il dominio di una condizione.

## Terzo limite: verità senza dimostrazione {#godel}

All'inizio del Novecento David Hilbert sperava che ogni enunciato matematico ben formulato si potesse dimostrare o confutare all'interno di un sistema di assiomi adeguato. Nel 1931 il giovane Kurt Gödel dimostrò che ogni sistema formale coerente, abbastanza ricco da contenere l'aritmetica dei naturali e con assiomi elencabili in modo meccanico, contiene enunciati che il sistema non può né dimostrare né confutare. Gödel costruì un enunciato che, in un senso preciso, afferma la propria indimostrabilità, una versione rigorosa del paradosso del mentitore. Se il sistema lo dimostrasse, dimostrerebbe una falsità; quindi, se il sistema è coerente, l'enunciato è vero e indimostrabile.

Nel 1936 Alan Turing arrivò a un risultato collegato per un'altra strada: non esiste un procedimento meccanico che decida, per ogni programma e ogni dato di ingresso, se il programma prima o poi si fermerà. Anche la sua dimostrazione è per assurdo, e usa un argomento autoreferenziale simile a quello di Russell.

Questi risultati non indeboliscono la matematica quotidiana. Le dimostrazioni dei moduli di questo pianeta restano valide, e i teoremi indecidibili sono costruiti con cura per esserlo. Segnano però un confine: la verità matematica è più ampia di ciò che un singolo sistema di regole può raggiungere.

## Chi rifiuta il terzo escluso {#brouwer}

Il principio del terzo escluso, secondo cui ogni proposizione è vera oppure falsa, sembra il più sicuro della logica. All'inizio del Novecento il matematico olandese Luitzen Egbertus Jan Brouwer lo mise in discussione per gli enunciati che riguardano insiemi infiniti. Per Brouwer affermare che esiste un numero con una certa proprietà significa saperlo costruire, o almeno avere un metodo per trovarlo. Una dimostrazione per assurdo che conclude «esiste» senza indicare il numero, perché la sua inesistenza porterebbe a una contraddizione, gli sembrava insufficiente. La scuola che nacque dalle sue idee si chiama intuizionismo, e la logica che ne deriva, detta intuizionista, rinuncia al terzo escluso come principio generale.

La posizione di Brouwer restò minoritaria fra i matematici, che continuano a usare le dimostrazioni per assurdo come strumento legittimo. Ha però avuto una discendenza inattesa nell'informatica: una dimostrazione costruttiva contiene un procedimento, e alcuni programmi che verificano dimostrazioni al calcolatore lavorano in una logica di questo tipo, perché da una dimostrazione costruttiva si può estrarre un programma che calcola l'oggetto di cui si afferma l'esistenza. Tobia osserva che la distinzione ha un sapore familiare per chi fa misure: sapere che un valore esiste è diverso dall'averlo misurato.

## Che cosa resta {#bilancio}

La logica a due valori regge dove le proposizioni sono precise. Le parole sfumate richiedono una soglia dichiarata, oppure una logica a gradi. Gli insiemi richiedono un dominio, per evitare paradossi come quello di Russell. I sistemi formali hanno limiti dimostrati, scoperti con gli strumenti stessi della logica. Tobia scrive sulla porta dell'avamposto una definizione del fronte, con la soglia di un metro di spessore, per chi un giorno tornerà a misurarlo.

## Domande di controllo {#controllo}

::: esercizio Una soglia dichiarata [medio]
Riscrivi la frase «la notte scorsa è stata molto fredda» come una proposizione con un valore di verità preciso, e indica che cosa si perde e che cosa si guadagna.
>>> soluzione
Per esempio: «la temperatura minima della notte scorsa è stata inferiore a −60 °C». Si guadagna un valore di verità controllabile con il registro della stazione; si perde la sfumatura, perché una notte a −59 °C risulta «non fredda» come una a −40 °C, anche se la differenza con −61 °C è minima.
:::

::: esercizio Il barbiere [avanzato]
In un villaggio un barbiere rade tutti e soltanto gli uomini che non si radono da sé. Mostra che la descrizione è contraddittoria, se il barbiere è un uomo del villaggio.
>>> soluzione
Se il barbiere si rade da sé, rientra fra quelli che si radono da sé, e quindi il barbiere, che rade soltanto gli altri, si astiene dal raderlo; ne nasce una contraddizione. Se non si rade da sé, rientra fra quelli che il barbiere rade, e quindi si rade: contraddizione. La conclusione è che un tale barbiere non può esistere, ed è la versione popolare del paradosso di Russell.
:::
