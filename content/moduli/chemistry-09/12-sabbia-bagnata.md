---
id: m12
titolo: Perché la sabbia bagnata sta in piedi
sottotitolo: Una stima, fatta fra le dune a mezzaluna vicino alla laguna di {{pianeta}}, della forza con cui un ponte d'acqua tiene uniti due granelli, confrontata con il loro peso e con il vento dell'aria densa che sposta la sabbia asciutta
tipo: stima
livello: applica
minuti: 40
luogo: raro:barcane
concetti: tensione superficiale e capillarità; legame a idrogeno; forze intramolecolari e intermolecolari; ordini di grandezza
fonti: J. N. Israelachvili, Intermolecular and Surface Forces, 3ª edizione, Academic Press, 2011, capitolo 17; M. Pakpour, M. Habibi, P. Møller, D. Bonn, How to construct the perfect sandcastle, Scientific Reports 2 (2012) 549; R. A. Bagnold, The Physics of Blown Sand and Desert Dunes, Methuen, 1941, capitolo 5; Libro della galassia, capitolo «Forze intermolecolari», sezione «Tensione superficiale e viscosità»
c-ra: pBar*1e5*0.0296/(8.314*T)
c-wg: 4/3*pi*(2e-4)^3*2650*g
c-fr: 2*pi*0.072*2e-4/(4/3*pi*(2e-4)^3*2650*g)
c-ut: 0.1*sqrt((2650-pBar*1e5*0.0296/(8.314*T))/(pBar*1e5*0.0296/(8.314*T))*g*4e-4)
---
## Le dune {#dune}

A sud della laguna di {{pianeta}}, dove la riva diventa una distesa di sabbia, il vento costruisce dune a forma di mezzaluna, con le punte rivolte sottovento: le barcane. Tavita Leota vi porta la classe al tramonto. La sabbia delle dune, asciutta, scorre fra le dita e scivola giù dal fianco ripido della duna appena l'inclinazione supera una trentina di gradi. Vicino all'acqua, invece, la stessa sabbia, bagnata, si lascia modellare in pareti verticali e torri. Che cosa la tiene insieme? La risposta, dice Tavita, è la stessa che fa salire l'acqua nei tubi capillari, e si può stimare in pochi passaggi.

## Il ponte d'acqua {#ponte}

Fra due granelli di sabbia bagnata l'acqua forma un piccolo ponte, un collo di liquido che li unisce nel punto in cui si toccano. La superficie del ponte è incurvata verso l'interno, come la vita di una clessidra, e l'acqua dentro il ponte è a una pressione più bassa di quella dell'aria. La tensione superficiale lungo il bordo e la depressione all'interno tirano i due granelli l'uno verso l'altro. Per due sfere di raggio $R$ bagnate completamente, con un ponte piccolo, la forza vale circa

$$F \simeq 2\pi\gamma R ,$$

dove $\gamma$ è la tensione superficiale dell'acqua. Curiosamente, la forza non dipende dalla quantità d'acqua, purché il ponte sia piccolo rispetto ai granelli.

## Il conto {#conto}

Per un granello di quarzo di raggio 0,2 millimetri, cioè sabbia media, con $\gamma = 0{,}072$ newton per metro, la forza del ponte vale $2\pi \times 0{,}072 \times 2\cdot10^{-4} \approx 9\cdot10^{-5}$ newton. Il peso del granello, con una densità di 2650 chilogrammi per metro cubo e la gravità di {{pianeta}}, circa {{g|2}} metri al secondo quadrato, vale circa {{wg}} newton. Il rapporto fra le due forze è circa {{fr|0}}: ogni ponte d'acqua tiene il granello con una forza quasi cento volte maggiore del suo peso. È per questo che una parete di sabbia bagnata può stare in piedi, verticale, per decine di centimetri.

## La dipendenza dalle dimensioni {#dimensioni}

Il conto mostra anche perché la ghiaia bagnata non si modella. La forza del ponte cresce come il raggio del granello, il peso come il cubo del raggio. Il loro rapporto diminuisce quindi come il quadrato del raggio. Per granelli dieci volte più grandi, di due millimetri di raggio, il rapporto scende cento volte, a circa uno: il ponte riesce appena a sostenere il peso, e la ghiaia bagnata crolla. Per una polvere finissima, al contrario, il rapporto cresce enormemente, e la polvere bagnata diventa una pasta, come l'argilla.

## Troppa acqua {#troppa}

La sabbia completamente immersa nell'acqua non sta in piedi, come sa chiunque abbia costruito un castello troppo vicino alle onde. Quando gli spazi fra i granelli sono pieni d'acqua, i ponti scompaiono: non c'è più una superficie incurvata fra acqua e aria, e la tensione superficiale non tira più nulla. Le misure fatte sulla Terra nel 2012 indicano che la sabbia è più resistente con poca acqua, intorno all'uno per cento del volume, abbastanza per formare i ponti fra quasi tutti i granelli vicini, troppo poca per riempire gli spazi.

## Una prova sulla riva {#prova}

Tavita fa provare la stima con tre bicchieri. Nel primo pressa sabbia asciutta, nel secondo sabbia con un cucchiaio d'acqua per bicchiere, nel terzo sabbia completamente inzuppata; poi capovolge i bicchieri sulla riva e li solleva. La sabbia asciutta si allarga in un mucchio basso, con i fianchi inclinati di una trentina di gradi; quella inzuppata si affloscia in una pozza; quella appena umida resta in piedi, con la forma del bicchiere e i bordi netti. Gli studenti provano poi a scavare un tunnel nella sabbia umida, e il tetto regge. La prova conferma le due conclusioni della stima: i ponti d'acqua tengono la sabbia molto più del peso dei granelli, e funzionano soltanto se l'acqua è poca.

## Il vento dell'aria densa {#vento}

Per la sabbia asciutta delle barcane conta invece il vento. Un granello si stacca dalla superficie quando la spinta dell'aria vince il suo peso, e la spinta cresce con la densità dell'aria. L'aria di {{pianeta}}, con una pressione di circa {{pBar|1}} bar, è molto densa: circa {{ra|0}} chilogrammi per metro cubo, più di dieci volte l'aria terrestre. Una formula empirica per la velocità di soglia del vento al suolo, proporzionale alla radice del rapporto fra la densità del granello e quella dell'aria, dà per la sabbia media di {{pianeta}} circa {{ut|2}} metri al secondo, contro circa 0,3 sulla Terra. Un vento leggero, qui, basta a muovere la sabbia: le dune si spostano più in fretta di quelle terrestri, mentre la sabbia bagnata della riva resta ferma, tenuta dai suoi ponti d'acqua.

## La superficie delle dune {#superficie}

Prima di rientrare, Tavita fa notare un dettaglio sulla duna più vicina alla riva. Dopo la pioggia della notte, una crosta sottile di sabbia umida copre il fianco sopravvento, e il vento del mattino non riesce a sollevarne i granelli; soltanto dove la crosta si è asciugata la sabbia riprende a scorrere. Per qualche ora dopo ogni pioggia le dune di {{pianeta}} restano ferme, tenute dalla stessa forza che fa stare in piedi i castelli di sabbia: una pellicola d'acqua e i suoi ponti fra i granelli.

## Che cosa si impara {#lezione}

La stima tiene in una pagina due mondi. Sulla riva, le forze fra le molecole d'acqua, attraverso la tensione superficiale, battono il peso dei granelli di un fattore cento. Sulle dune, dove l'acqua manca, il peso torna a decidere, e la sabbia obbedisce soltanto al vento.

## Domande {#esercizi}

::: esercizio La sabbia fine [medio]
Ripeti il confronto fra la forza del ponte e il peso per un granello di 0,05 millimetri di raggio, usando la dipendenza dal quadrato del raggio.
>>> soluzione
Il raggio è quattro volte più piccolo, e il rapporto cresce di $4^2 = 16$ volte: circa $94 \times 16 \approx 1500$.
:::

::: esercizio Il raggio critico [medio]
Per quale raggio del granello la forza del ponte uguaglia il peso, su {{pianeta}}?
>>> soluzione
Il rapporto vale circa 94 per un raggio di 0,2 millimetri e diminuisce come il quadrato del raggio: si annulla a uno per $R \approx 0{,}2 \times \sqrt{94} \approx 1{,}9$ millimetri.
:::
