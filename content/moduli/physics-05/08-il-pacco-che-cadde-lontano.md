---
id: m08
titolo: Il pacco che cadde lontano
sottotitolo: Un drone che sgancia un pacco proprio sopra il bersaglio, una cassa finita sugli scogli accanto a un relitto e la velocità orizzontale che il pilota aveva dimenticato
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: lancio orizzontale; indipendenza dei moti orizzontale e verticale; moto relativo nei lanci; tempo di volo; gittata; composizione di moti
fonti: Libro della galassia, capitolo «Traiettorie e lanci», paragrafi «Moto parabolico: due moti che avvengono insieme» e «Moto relativo»; la vicenda del drone è di fantasia
c-tv: sqrt(2*40/g)
c-dx: 12*tv
c-tw: sqrt(2*20/g)
c-dw: 12*tw
---
## La cassa sugli scogli {#scogli}

Su una scogliera bassa a nord della colonia, accanto al relitto di una vecchia chiatta incagliata, è rimasta per mesi una cassa di plastica gialla, spaccata, con dentro quel che restava di un carico di batterie. Era destinata a una squadra di geologi accampata sulla spiaggia, una cinquantina di metri più indietro. L'aveva sganciata un drone da carico, con un pilota esperto ai comandi, e l'errore che la mandò sugli scogli è uno dei più istruttivi del registro dei soccorsi.

## Che cosa fece il pilota {#pilota}

Il drone volava in orizzontale a 40 metri di quota, alla velocità di 12 m/s, diretto verso il campo dei geologi. Il pacco era appeso sotto il drone con un gancio a sgancio comandato. Il pilota guardava il campo nella telecamera di bordo, rivolta verso il basso, e azionò lo sgancio nell'istante in cui il bersaglio dipinto sulla sabbia comparve esattamente al centro dell'immagine, cioè sotto il drone. Si aspettava che il pacco cadesse dritto sul bersaglio. Il pacco atterrò una quarantina di metri più avanti, oltre la spiaggia, sugli scogli.

## Perché {#perche}

Al momento dello sgancio il pacco viaggiava già insieme al drone, a 12 m/s in orizzontale. Lasciato il gancio, conservò quella velocità orizzontale, perché nulla, a parte un poco d'aria, la frenava. Il suo moto fu un lancio orizzontale da 40 metri, con la velocità del drone. Il tempo di caduta, che dipende soltanto dall'altezza, vale

$$ t = \sqrt{\frac{2h}{g}} = \sqrt{\frac{2 \times 40}{{{g|2}}}}\ \mathrm{s} \approx {{tv|2}}\ \mathrm{s} , $$

e in quel tempo il pacco avanzò di $12 \times {{tv|2}} \approx {{dx|0}}$ metri. Il bersaglio era rimasto indietro.

Il pilota aveva ragionato come se il pacco, una volta sganciato, perdesse la velocità del drone e cadesse in verticale rispetto al suolo. È l'idea, molto antica e molto naturale, che un oggetto in moto abbia bisogno di qualcosa che lo spinga per continuare a muoversi. Il principio d'inerzia dice il contrario: il pacco continua ad avanzare con la velocità che aveva, e la gravità aggiunge soltanto la caduta.

## Il punto di vista del drone {#drone}

C'è un dettaglio che il pilota avrebbe potuto notare. Nella registrazione della telecamera di bordo, il pacco scende restando sempre esattamente sotto il drone, al centro dell'immagine, fino a quando tocca gli scogli. Nel riferimento del drone, che continua a volare a 12 m/s, il pacco cade in verticale: ha la stessa velocità orizzontale del drone, e nel suo riferimento la velocità orizzontale relativa è nulla. Nel riferimento della spiaggia, il pacco descrive una semiparabola. Le due descrizioni sono entrambe corrette; il bersaglio, però, è fermo sulla spiaggia, ed è nel riferimento della spiaggia che bisogna calcolare.

È la stessa situazione del sasso lasciato cadere dall'albero di una nave in moto, che Galileo usò per rispondere ai critici di Copernico. Il sasso cade ai piedi dell'albero, perché condivide il moto della nave; visto dalla riva, descrive una parabola.

## Il punto giusto di sgancio {#giusto}

Per far cadere il pacco sul bersaglio, bisogna sganciarlo quando il drone si trova ancora {{dx|0}} metri prima del bersaglio, nella direzione di provenienza. In quel momento il bersaglio si trova più avanti, invece che sotto il drone: guardato dal drone, si trova in una direzione inclinata in avanti di un angolo $\alpha$ sotto l'orizzontale, con $\tan\alpha = 40/{{dx|0}}$, cioè di circa 47 gradi. I sistemi di sgancio dei droni della colonia, dopo l'incidente, calcolano automaticamente questo punto dalla quota e dalla velocità del drone, e mostrano al pilota un cerchio sull'immagine della telecamera: lo sgancio va azionato quando il bersaglio entra nel cerchio.

Un pilota che non abbia questo aiuto può ridurre l'errore in due modi. Volando più basso, il tempo di caduta si accorcia, e con esso lo spostamento in avanti: a 20 metri di quota, alla stessa velocità, il pacco avanzerebbe di circa {{dw|0}} metri. Volando più piano, lo spostamento cala in proporzione alla velocità. Il modo più semplice di tutti è fermare il drone in volo stazionario sopra il bersaglio prima di sganciare: con velocità orizzontale nulla, il pacco cade davvero in verticale.

## Il vento {#vento}

C'è un ultimo elemento, che il calcolo semplice trascura. Il pacco cade nell'aria, e se soffia vento l'aria lo trascina, durante i tre secondi della caduta, nella direzione in cui soffia. Per un pacco compatto e pesante l'effetto è di pochi metri; per un pacco leggero e voluminoso può essere molto maggiore. Il registro dei soccorsi annota che il giorno dell'incidente soffiava un vento leggero da terra verso il mare, che spinse il pacco ancora un poco più lontano dal campo.

## Un pacco con il paracadute {#paracadute}

Per i carichi fragili, la colonia usa pacchi con un piccolo paracadute, che si apre subito dopo lo sgancio. Il paracadute cambia completamente il problema. Il pacco, invece di cadere in un arco di parabola, perde rapidamente sia la velocità orizzontale ricevuta dal drone sia la velocità verticale acquistata nei primi istanti, e scende quasi alla sua velocità limite, qualche metro al secondo. Il suo moto orizzontale, dopo i primi secondi, segue quello dell'aria: con aria ferma il pacco scende quasi in verticale, con il vento viene trasportato come una medusa.

Lo sgancio di un pacco con il paracadute richiede quindi un calcolo diverso: lo spostamento in avanti dovuto alla velocità del drone si riduce a pochi metri, perché il paracadute frena il pacco in un tempo breve, mentre diventa importante la deriva dovuta al vento durante la lunga discesa. Da 40 metri, con una velocità di discesa di quattro metri al secondo, il pacco resta in aria una decina di secondi, e un vento di tre metri al secondo lo sposta di circa trenta metri. Il pilota deve sganciare sopravvento, a monte del bersaglio. Il sistema di bordo dei droni usa per questo il vento misurato dalla stazione meteorologica, e lo combina con un modello della discesa del pacco ricavato dalle prove.

## Le regole dello sgancio {#regole}

Dopo l'incidente, il regolamento dei droni da carico della colonia è stato aggiornato con tre regole. Lo sgancio di un carico avviene in volo stazionario sopra il bersaglio, salvo emergenze. In emergenza, lo sgancio in volo usa il punto calcolato dal sistema di bordo. In ogni caso, il pilota tiene conto del vento e della forma del carico, e sgancia da una quota non superiore a venti metri. Il relitto della cassa è stato lasciato sugli scogli per un'intera stagione, come promemoria.

## Domande di controllo {#controllo}

::: esercizio Un drone più lento [base]
Se il drone avesse volato a 6 m/s alla stessa quota di 40 m, dove sarebbe atterrato il pacco sganciato sopra il bersaglio?
>>> soluzione
Il tempo di caduta è lo stesso, circa {{tv|2}} s; lo spostamento in avanti si dimezza, a circa $6 \times {{tv|2}} \approx 18{,}5$ m.
:::

::: esercizio Il pilota sulla Terra [medio]
Lo stesso sgancio, a 40 m di quota e 12 m/s, sulla Terra: di quanto sarebbe avanzato il pacco? Perché la differenza con il pianeta è piccola?
>>> soluzione
$t = \sqrt{80/9{,}81} \approx 2{,}86$ s, e il pacco avanza di circa 34 m, tre metri meno che sul pianeta. Lo spostamento dipende dalla radice della gravità, e una differenza di gravità del quindici per cento cambia il tempo di caduta di circa l'otto per cento.
:::
