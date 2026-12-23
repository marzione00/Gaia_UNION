---
id: m10
titolo: Il cercametalli a impulsi
sottotitolo: Strumento portato nella miniera di Eldu, dove prima di ogni nuova perforazione i minatori passano sulla parete un cercametalli che spegne di colpo la corrente di una bobina e ascolta l'eco magnetica dei metalli nascosti, per capire come le correnti indotte in un oggetto conduttore si spengono con un tempo che rivela le sue dimensioni, perché la portata dello strumento cresce così poco con la potenza e come lo stesso principio, in grande, cerca l'acqua sotto il suolo
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: legge di Faraday; legge di Lenz; induttanza e circuiti RL; sondaggi a induzione
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Legge di Faraday e legge di Lenz», «Campi elettrici indotti» e «Induttanza e circuiti RL»
---
## Prima di perforare {#perforare}

La miniera di Eldu scava un filone di minerale di nichel in una collina a nord di {{colonia}}. Le sue gallerie più vecchie furono aperte dalla prima spedizione, che lasciò mappe incomplete, e nella roccia restano cavi sepolti, tubi, punte di perforatrice spezzate. Colpirle con una perforatrice significa rompere la punta e, se il cavo è sotto tensione, rischiare un incidente. Prima di ogni nuova perforazione, i minatori passano sulla parete un cercametalli: un disco di plastica largo trenta centimetri, con dentro una bobina, collegato a una scatola di elettronica con un altoparlante. Yuki Hasegawa scende in galleria con Matilde Rovelli per mostrarle lo strumento, che usa lo stesso principio dei suoi sondaggi del sottosuolo, in piccolo.

## L'impulso e il silenzio {#impulso}

Il cercametalli di Eldu lavora a impulsi. Centinaia di volte al secondo, la bobina viene percorsa da una corrente di qualche ampere, che produce un campo magnetico nella roccia davanti al disco. Poi la corrente viene interrotta di colpo, in pochi microsecondi. Il campo che crolla induce, per la legge di Faraday, correnti in ogni conduttore che si trovi nel suo raggio. Se davanti alla bobina c'è soltanto roccia, che conduce poco, quelle correnti sono deboli e si spengono quasi subito. Se c'è un pezzo di metallo, vi si accendono correnti parassite che, per la legge di Lenz, circolano in modo da mantenere il campo che sta sparendo. Queste correnti si smorzano gradualmente, con un tempo caratteristico, come la corrente in un circuito RL, e mentre si smorzano producono a loro volta un campo che cambia. La bobina del cercametalli, ormai spenta, fa da antenna ricevente: in essa compare una piccola tensione indotta dal campo del metallo, che l'elettronica misura qualche decina di microsecondi dopo lo spegnimento. È l'eco magnetica del metallo.

## Il tempo di spegnimento {#tempo}

Matilde chiede da che cosa dipenda la durata dell'eco. Yuki le propone di pensare all'oggetto come a una spira chiusa, con una sua induttanza e una sua resistenza: le correnti si spengono con una costante di tempo $\tau = L/R$. Un oggetto grande ha un'induttanza grande; un buon conduttore ha una resistenza piccola. Per un anello di metallo di raggio $a$, con sezione $s$ e conducibilità $\sigma$, l'induttanza cresce all'incirca come il raggio e la resistenza come il raggio diviso per $\sigma s$, e la costante di tempo cresce con $\sigma s$: più metallo e migliore conduttore, eco più lunga. Una moneta dà un'eco di qualche decina di microsecondi; una punta di perforatrice di acciaio, qualche centinaio; un tubo lungo o una lastra, millisecondi. Misurando l'eco in più istanti dopo lo spegnimento, lo strumento distingue un oggetto piccolo da uno grande, e la roccia dal metallo.

## La portata {#portata}

Il cercametalli di Eldu trova una moneta a una trentina di centimetri e un tubo a due o tre metri. Matilde chiede perché non basti aumentare la corrente per vedere più lontano. Yuki fa il conto delle distanze. Il campo che la bobina produce cala, lontano dal disco, come l'inverso del cubo della distanza, perché la bobina è un dipolo. Le correnti indotte nell'oggetto sono proporzionali a quel campo, e l'oggetto diventa a sua volta un piccolo dipolo, il cui campo torna alla bobina calando ancora come l'inverso del cubo. Il segnale ricevuto cala quindi come la sesta potenza della distanza:

$$V \propto \frac{1}{d^6}.$$

Per raddoppiare la portata bisognerebbe rendere lo strumento sessantaquattro volte più sensibile, o la corrente sessantaquattro volte più forte. Una bobina più grande aiuta di più, perché il suo campo cala più lentamente vicino al disco, ma perde la capacità di individuare oggetti piccoli. Per questo i minatori di Eldu usano due dischi, uno piccolo per le pareti e uno grande, largo un metro, per i pavimenti.

## La roccia che risponde {#roccia}

Nelle gallerie di Eldu c'è un'altra complicazione. Il minerale contiene magnetite, che si magnetizza nel campo della bobina e si smagnetizza lentamente dopo lo spegnimento, producendo anch'esso un'eco. Il cercametalli la riconosce perché ha una forma diversa: l'eco dei metalli cala in modo esponenziale, con una costante di tempo, mentre quella della magnetite cala più lentamente, come l'inverso del tempo. Confrontando il segnale in due istanti diversi, l'elettronica sottrae la risposta della roccia. Yuki osserva che sui suoli secchi e poco conduttori di {{pianeta}} il cercametalli funziona meglio che sulle spiagge della Terra, dove l'acqua salata conduce e produce una sua eco.

## Le meteoriti di ferro {#meteoriti}

Matilde racconta a Yuki che, dopo l'ultimo sciame, alcuni ragazzi della colonia sono andati a cercare frammenti di meteorite sulla piana, con il disco grande di Eldu. Yuki approva: sul suolo secco e poco magnetico di {{pianeta}} una meteorite di ferro e nichel grande come un pugno dà un'eco lunga e netta fino a un metro di profondità. Il tempo di spegnimento distingue il metallo della meteorite dai sassi di basalto, e la forma dell'eco lo distingue anche dalle schegge di metallo lasciate dalla prima spedizione, più sottili e con un'eco più breve.

## Lo stesso principio in grande {#grande}

Yuki porta Matilde all'uscita della galleria e le mostra un rotolo di cavo largo come un braccio. È la bobina del suo strumento per il sottosuolo: un quadrato di cavo di cento metri di lato, steso sulla piana, in cui fa passare decine di ampere e poi interrompe la corrente. La fisica è quella del cercametalli: il campo che crolla induce correnti negli strati conduttori del sottosuolo, e la loro eco, misurata da millisecondi a decine di millisecondi dopo lo spegnimento, racconta a quale profondità si trovano. Gli strati più profondi rispondono più tardi, perché le correnti indotte scendono nel terreno come un anello di fumo che si allarga. Con questo metodo, detto elettromagnetico nel dominio del tempo, sulla Terra si cercano le falde d'acqua dolce e salata e i giacimenti metallici. Su {{pianeta}}, Yuki lo usa per cercare nelle prime centinaia di metri vene d'acqua salata risalite dallo strato profondo che i suoi magnetometri hanno trovato sotto Nemo.

## Riassunto {#riassunto}

Un cercametalli a impulsi fa passare corrente in una bobina e la interrompe di colpo; il campo che crolla induce correnti parassite nei conduttori vicini, che per la legge di Lenz tendono a mantenerlo e si spengono con una costante di tempo $L/R$, maggiore per gli oggetti grandi e buoni conduttori. Il loro campo induce nella bobina spenta una tensione, l'eco magnetica, misurata qualche decina di microsecondi dopo. Il segnale cala come la sesta potenza della distanza, e la portata cresce poco con la potenza. La magnetite del terreno dà un'eco di forma diversa, che si può sottrarre. In grande, lo stesso principio sonda il sottosuolo fino a centinaia di metri.

## Domande di controllo {#controllo}

::: esercizio La legge della sesta potenza [base]
Un oggetto a 20 cm dà un segnale di 64 mV. Quale segnale darebbe a 40 cm?
>>> soluzione
Il segnale va come $d^{-6}$: raddoppiando la distanza si divide per $2^6 = 64$, e diventa 1 mV.
:::

::: esercizio L'eco della moneta [medio]
L'eco di una moneta cala con costante di tempo di 20 µs. Di quanto si è ridotta 60 µs dopo lo spegnimento? E l'eco di un tubo, con costante di tempo di 2,0 ms?
>>> soluzione
La moneta a $e^{-60/20} = e^{-3} \approx 0{,}05$, cioè al 5 per cento. Il tubo a $e^{-0{,}06/2{,}0} \approx 0{,}97$: quasi intatta. Misurando a 60 µs il tubo domina sulla moneta.
:::

::: esercizio Il raddoppio della portata [avanzato]
Per raddoppiare la portata di un cercametalli si aumenta la corrente della bobina. Di quanto deve crescere la corrente? Di quanto cresce allora la potenza dissipata nella bobina?
>>> soluzione
Il segnale è proporzionale alla corrente e va come $d^{-6}$: per raddoppiare la distanza la corrente deve crescere di 64 volte. La potenza dissipata, $RI^2$, cresce di $64^2 \approx 4100$ volte.
:::
