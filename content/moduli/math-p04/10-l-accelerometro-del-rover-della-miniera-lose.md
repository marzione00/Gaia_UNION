---
id: m10
titolo: L'accelerometro del rover della Miniera Lose
sottotitolo: Uno strumento che integra due volte; l'accelerometro di un rover che ricostruisce velocità e posizione sommando campioni, i rettangoli e i trapezi, l'errore che cresce con il quadrato del tempo quando la misura ha uno scarto costante, la gravità che si confonde con l'accelerazione e le correzioni che tengono la posizione sotto controllo
tipo: strumento
livello: applica
minuti: 40
luogo: sito:miniera
concetti: somme di Riemann e integrale; teorema fondamentale del calcolo; formula di Taylor e ordine dell'errore; regole di derivazione e regola della catena
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «Rettangoli, sezioni e integrale di Riemann», «Il teorema fondamentale e le primitive» e «Dalla pendenza locale a un controllo su un intervallo»; principio della navigazione inerziale; il rover e i suoi sensori sono di fantasia
---
## Un rover che deve sapere dove si trova {#rover}

Nella Miniera Lose dodici persone estraggono minerale ricco di zolfo, e un rover porta il carico alla colonia {{colonia}}, a poco meno di due chilometri. Con una gravità di {{gRel|2}} volte quella terrestre, dieci tonnellate di minerale pesano come meno di otto tonnellate sulla Terra, mentre la massa resta la stessa. Il rover segue una pista fra le colate e i campi di geyser, e il pianeta non ha satelliti artificiali che gli indichino la posizione. Venanzio Ruggerini, il responsabile della miniera, mostra alla classe di Gilberta Mazzocchi lo strumento con cui il rover ricostruisce il proprio percorso: un accelerometro, che misura dieci volte al secondo l'accelerazione lungo la direzione di marcia.

Ninfa Bellagamba chiede come si passi dall'accelerazione alla posizione. Gilberta risponde con il teorema fondamentale del calcolo. La velocità è la funzione la cui derivata è l'accelerazione, e quindi $v(t)=v(0)+\int_0^t a(s)\,ds$; la posizione è la funzione la cui derivata è la velocità, e quindi $x(t)=x(0)+\int_0^t v(s)\,ds$. L'accelerometro misura, il calcolatore integra due volte.

## Un viaggio tipico {#viaggio}

Venanzio descrive il viaggio. Il rover parte da fermo, accelera di 0,5 m/s² per 10 secondi fino a 5 m/s, percorre la pista a velocità costante e frena di 0,5 m/s² negli ultimi 10 secondi. Nella fase di accelerazione la velocità cresce in modo lineare e lo spazio percorso è l'area di un triangolo, 25 m; lo stesso nella frenata. Per arrivare a 1900 m restano 1850 m a 5 m/s, cioè 370 secondi. Il viaggio dura 390 secondi.

Il calcolatore del rover ignora questa descrizione e riceve soltanto una lista di numeri, uno ogni decimo di secondo, e deve sommarli. Con i rettangoli moltiplica ogni accelerazione per un decimo di secondo e aggiunge il prodotto alla velocità, poi fa lo stesso con la velocità per ottenere la posizione. Gilberta propone di usare i trapezi: invece del valore all'inizio di ogni intervallo, si usa la media dei valori ai due estremi. Per un'accelerazione costante i due metodi danno lo stesso risultato per la velocità, ma nella posizione, che integra una velocità che cresce, i rettangoli sbagliano in ogni intervallo e i trapezi no. In generale l'errore dei rettangoli diminuisce in proporzione al passo, quello dei trapezi in proporzione al quadrato del passo, perché i trapezi seguono anche la pendenza della funzione all'interno dell'intervallo.

## Uno scarto che cresce {#scarto}

Ora Venanzio racconta il vero problema dello strumento. Ogni accelerometro ha un piccolo scarto costante: anche fermo segna un valore leggermente diverso da zero. Supponiamo che lo scarto sia $b=0{,}01$ m/s², un centesimo di metro al secondo quadrato. Integrando una volta, l'errore sulla velocità cresce come $b\,t$; integrando la seconda, l'errore sulla posizione cresce come
$$\int_0^t b\,s\,ds=\frac{b\,t^2}{2}.$$
Dopo i 390 secondi del viaggio la posizione calcolata è sbagliata di circa 760 m, quasi metà del percorso. Con uno scarto dieci volte più piccolo, un millesimo di metro al secondo quadrato, l'errore resta di circa 76 m.

Ninfa osserva che l'errore cresce con il quadrato del tempo: raddoppiando la durata del viaggio, l'errore si quadruplica. Gilberta collega l'osservazione all'ordine dell'errore: integrare due volte una costante produce un termine quadratico, come il resto della formula di Taylor con una derivata seconda costante. La doppia integrazione accumula gli errori, e li accumula in fretta.

## La gravità nell'accelerometro {#gravita}

Venanzio aggiunge un problema più insidioso. Un accelerometro non distingue l'accelerazione dovuta al moto da quella dovuta alla gravità. Se la pista sale anche di poco, l'accelerometro, inclinato con il rover, misura una parte della gravità lungo la direzione di marcia, pari a $g\sin\alpha$, dove $\alpha$ è l'inclinazione. Sul pianeta la gravità vale circa 7,7 m/s², e un'inclinazione di un solo grado introduce uno scarto di circa 0,135 m/s², tredici volte quello dell'esempio precedente. Se il calcolatore non lo correggesse, dopo 390 secondi la posizione sarebbe sbagliata di circa dieci chilometri.

Per questo il rover porta anche un inclinometro, che misura l'angolo $\alpha$, e il calcolatore sottrae $g\sin\alpha$ da ogni misura. Gilberta fa notare che anche l'inclinometro ha un errore: con un decimo di grado di errore sull'angolo resta uno scarto di circa 0,0135 m/s², e un errore di posizione di circa un chilometro. Ninfa usa la derivata per capire quanto pesi l'errore sull'angolo: la derivata di $g\sin\alpha$ rispetto all'angolo, in radianti, è $g\cos\alpha$, quasi uguale a $g$ per angoli piccoli; un decimo di grado vale circa 0,00175 radianti, e il prodotto dà proprio 0,0135 m/s².

## Correggere con riferimenti esterni {#correzioni}

Nessun accelerometro, da solo, può tenere sotto controllo un errore che cresce con il quadrato del tempo. Il rover combina quindi più strumenti. Il contagiri delle ruote misura la distanza percorsa con un errore che cresce soltanto in proporzione al tempo, perché richiede un'integrazione in meno. Lungo la pista sono installati cartelli con un codice leggibile dalla telecamera, in posizioni note: ogni volta che il rover ne passa uno, il calcolatore azzera l'errore accumulato. Venanzio racconta che i cartelli sono a intervalli di circa 400 m, e che fra un cartello e l'altro l'errore resta di pochi metri.

Gilberta riassume il principio: un'integrazione trasforma un errore costante in un errore che cresce, e servono misure dirette della grandezza integrata per riportarlo a zero. Ninfa nota che la stessa idea vale per il conto dell'acqua nei serbatoi della colonia, che si calcola sommando le portate misurate e si corregge leggendo ogni tanto il livello.

## Che cosa resta {#bilancio}

Un accelerometro ricostruisce velocità e posizione integrando due volte, e il calcolatore approssima gli integrali con somme di rettangoli o di trapezi, il cui errore diminuisce rispettivamente con il passo e con il suo quadrato. Uno scarto costante della misura produce un errore di velocità che cresce con il tempo e un errore di posizione che cresce con il suo quadrato. L'accelerometro misura anche la gravità, e una piccola inclinazione non corretta produce errori enormi. Per tenere sotto controllo la posizione servono misure dirette, come il contagiri o punti di riferimento noti.

## Domande di controllo {#controllo}

::: esercizio Lo spazio di frenata [base]
Un rover che viaggia a 5 m/s frena con decelerazione costante di 0,5 m/s². In quanto tempo si ferma e quanto spazio percorre?
>>> soluzione
Si ferma in $5/0{,}5=10$ s. Lo spazio è $\int_0^{10}(5-0{,}5t)\,dt=50-25=25$ m.
:::

::: esercizio Un viaggio più lungo [base]
Con uno scarto di 0,001 m/s², quale errore di posizione si accumula in un viaggio di 780 secondi?
>>> soluzione
$\tfrac12\cdot0{,}001\cdot780^2\approx304$ m, quattro volte i 76 m del viaggio di 390 secondi, perché il tempo è raddoppiato.
:::

::: esercizio Rettangoli e trapezi [medio]
La velocità del rover cresce da 0 a 5 m/s in 10 s con accelerazione costante. Calcola lo spazio percorso con due rettangoli di 5 s presi all'inizio di ogni intervallo, con due trapezi, e confrontali con il valore esatto.
>>> soluzione
Le velocità a 0, 5 e 10 s sono 0, 2,5 e 5. Con i rettangoli: $5\cdot0+5\cdot2{,}5=12{,}5$ m. Con i trapezi: $5\cdot\frac{0+2{,}5}2+5\cdot\frac{2{,}5+5}2=6{,}25+18{,}75=25$ m, uguale al valore esatto, perché la velocità è lineare.
:::
