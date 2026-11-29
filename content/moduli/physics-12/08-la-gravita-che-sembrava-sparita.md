---
id: m08
titolo: La gravità che sembrava sparita
sottotitolo: Il registro di carico di un relitto racconta come un tecnico fissò le casse di una navetta convinto che in orbita la gravità non ci fosse, e come la confusione fra assenza di peso e assenza di gravità costò un carico intero
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: campo gravitazionale; massa e peso; variazione del campo con la quota; principio di equivalenza; massa inerziale e massa gravitazionale
fonti: Libro della galassia, capitolo «Gravitazione», paragrafi «Corpi sferici e gravità vicino alla superficie» e «I limiti della gravitazione newtoniana»; il registro del relitto è di fantasia
c-g3: g*(R/(R+300))^2
c-fr: (g*(R/(R+300))^2)/g*100
c-fc: 400*3*9.81
c-nb: 70*(g-2)
---
## La navetta sulla spiaggia {#navetta}

Sulla spiaggia meridionale dell'isola maggiore, a sud di {{colonia}}, giace il relitto di una navetta da carico, una delle prime che fecero la spola fra la nave in orbita e la superficie. La navetta atterrò senza danni, ma il suo carico arrivò distrutto: le casse, sfuggite alle cinghie, si erano schiantate contro la paratia anteriore. Lucía Ferreyra porta Mateus Ribeiro a vedere la stiva, ancora segnata dagli urti, e gli mostra il registro di carico, conservato al museo della colonia. Sull'ultima pagina, il tecnico che aveva fissato le casse ha scritto una giustificazione che Lucía usa ogni anno come esempio a scuola.

## Il ragionamento del registro {#ragionamento}

Il tecnico scrive che le casse sono state caricate in orbita, a bordo della nave, dove gli oggetti fluttuano. Lassù, ragiona, la gravità manca, e le casse sono prive di peso; bastano cinghie leggere, sufficienti a impedire che vaghino nella stiva. Le cinghie pesanti, previste dal manuale per un carico di quattrocento chilogrammi, sono state lasciate nel magazzino della nave per risparmiare massa.

## Il primo errore {#primo}

Il primo errore riguarda la gravità in orbita. La nave orbitava a circa 300 km di quota. A quella distanza dal centro del pianeta il campo gravitazionale vale $g\,(R/(R+h))^2$, circa {{g3|2}} m/s², il {{fr|0}} per cento del campo al suolo. La gravità in orbita c'è, ed è quasi la stessa della superficie: è proprio lei che tiene la nave in orbita, curvandone continuamente la traiettoria attorno al pianeta.

Gli oggetti a bordo fluttuano per un'altra ragione. La nave e tutto ciò che contiene cadono insieme verso il pianeta, con la stessa accelerazione, e la loro velocità laterale trasforma la caduta in un'orbita. Poiché cadono insieme, nessun oggetto preme sul pavimento e nessuna cinghia viene tesa: manca il sostegno, mentre la gravità resta. È lo stesso fenomeno che si proverebbe per un istante in una gabbia di miniera a cui si spezzasse il cavo, ed è l'idea da cui Einstein partì per il principio di equivalenza: in caduta libera, localmente, il campo non si sente.

## Il secondo errore {#secondo}

Il secondo errore è quello che ha distrutto il carico. Anche ammettendo che in orbita le casse premano appena sulle cinghie, la navetta lascia l'orbita: deve frenare, attraversare l'atmosfera e atterrare. Durante l'accensione dei motori per lasciare l'orbita, durante la frenata nell'aria e durante l'atterraggio, la navetta accelera, e le casse, per la loro inerzia, tendono a proseguire con la velocità che avevano. Le cinghie devono fornire loro la forza necessaria a seguire la navetta. Se la navetta frena con un'accelerazione pari a tre volte la gravità terrestre, come accadeva nella fase più intensa dell'ingresso in atmosfera, una cassa di 400 kg richiede una forza di circa {{fc|0}} N, il peso di più di una tonnellata sulla Terra.

L'inerzia di un corpo dipende dalla sua massa, che resta la stessa ovunque, in orbita come al suolo. Il tecnico aveva confuso la massa con il peso: in orbita le casse premevano poco o nulla, eppure la loro massa era intera, e con essa l'inerzia che le cinghie leggere non hanno potuto trattenere.

## La correzione {#correzione}

Il manuale della navetta, che Lucía apre accanto al registro, prescriveva cinghie dimensionate per l'accelerazione massima prevista in tutte le fasi del volo, moltiplicata per un margine di sicurezza, e indipendenti dal luogo in cui le casse venivano caricate. La regola corretta è semplice: un fissaggio deve trattenere la massa del carico, cioè la sua inerzia, per tutte le accelerazioni che il veicolo subirà. La gravità del luogo di carico non c'entra.

## Come lo spiegano i manuali {#manuali}

Lucía mostra alla classe la pagina del manuale della navetta dedicata ai carichi, scritta dopo l'incidente. La pagina distingue tre fasi del volo. In orbita, con i motori spenti, il carico e la navetta cadono insieme, e le cinghie servono soltanto a impedire che le casse si spostino per piccoli urti o per le correzioni d'assetto. Durante le accensioni dei motori, la navetta accelera e le cinghie devono trasmettere al carico la stessa accelerazione. Durante l'ingresso in atmosfera e l'atterraggio, la frenata produce le accelerazioni più forti. Per ogni fase il manuale indica l'accelerazione massima, e le cinghie sono dimensionate per la più grande, con un margine. Nella pagina la parola peso manca del tutto; il manuale parla soltanto di massa e di accelerazione, ed è questa la lezione che Lucía vuole che gli studenti ricordino.

## Errori della stessa famiglia {#famiglia}

Lucía elenca per la classe altre frasi che contengono lo stesso equivoco. Gli astronauti fluttuano perché sono fuori dalla gravità della Terra. La gravità finisce dove finisce l'atmosfera. Sulla Luna non c'è gravità, perché non c'è aria. In ciascuna si scambia una conseguenza del moto, o dell'aria, con la presenza del campo. Il campo della Terra si estende ben oltre la Luna, che proprio quel campo tiene in orbita; la Luna ha una gravità propria, circa un sesto di quella terrestre, che tiene gli astronauti sul suolo e li fa saltare in modo strano. L'aria e la gravità sono due cose diverse: una stanza svuotata dall'aria con una pompa resta piena di gravità.

## Domande di controllo {#controllo}

::: esercizio Il campo della stazione [base]
Una stazione orbitante gira a 400 km di quota sopra la Terra, di raggio 6371 km. Che frazione del campo al suolo agisce sulla stazione?
>>> soluzione
$(6371/6771)^2 \approx 0{,}885$: circa l'88 per cento.
:::

::: esercizio La cassa in frenata [base]
Una navetta frena con un'accelerazione di 20 m/s². Quale forza deve esercitare la cinghia su una cassa di 150 kg, se la frenata è orizzontale?
>>> soluzione
$F = m a = 150 \times 20 = 3000$ N, indipendentemente dal luogo in cui si trova la navetta.
:::

::: esercizio La bilancia in orbita [medio]
Un astronauta sale su una bilancia pesapersone a bordo di una stazione in orbita. Che cosa legge la bilancia? Perché?
>>> soluzione
Zero, o quasi: la bilancia e l'astronauta cadono insieme, e la bilancia non deve sostenerlo. La gravità agisce su entrambi; manca soltanto la forza di contatto.
:::

::: esercizio La gabbia in caduta [medio]
In una gabbia di miniera che scende con un'accelerazione di 2 m/s² verso il basso, quanto segna una bilancia per una persona di 70 kg sul pianeta?
>>> soluzione
La bilancia misura la forza di sostegno: $N = m(g - a) = 70 \times ({{g|2}} - 2)$, circa {{nb|0}} N, meno del peso.
:::
