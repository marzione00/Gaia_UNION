---
id: m15
titolo: Perché l'arco di Dasil resta piccolo
sottotitolo: Sotto un arco di roccia largo 44 metri, la legge del quadrato e del cubo passa dalla geometria alla fisica: il peso cresce con il volume, la resistenza con la sezione, e lo sforzo con la dimensione e con la gravità; da qui le ossa dei giganti di Galileo, la colonna di granito più alta possibile e un arco che, su questo pianeta, deve restare più piccolo che sulla Terra
tipo: ponte
livello: applica
minuti: 35
luogo: raro:arco
concetti: leggi di scala per aree e volumi; similitudine e rapporto di scala; prismi e cilindri; dati sufficienti e costruzioni ausiliarie
fonti: Matematica di base, dispensa del corso, capitolo «Geometria elementare», paragrafi «Congruenza e similitudine» e «Solidi: superfici e volumi», con l'esempio «Distinguere scala lineare, area e volume»; Galileo Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze, Leida 1638, giornata seconda; per la resistenza a compressione del granito, da 100 a 250 MPa, le tabelle di geotecnica
c-hmax: 200000000/(2700*g)
c-pc: 2700*g*25/1000000
c-lr: 1/gRel
---
## L'arco {#arco}

L'Arco di Dasil è largo 44 m e alto 25 m. Le escursioni di temperatura fra il giorno e la notte, che su un pianeta senz'aria sono violente, hanno spaccato la roccia di uno strato tenero sotto uno più resistente, fino ad aprire il varco. Il peso dell'arco comprime la roccia lungo la curva, come accade ai conci di un arco murato, e la struttura regge finché la sua forma accompagna la linea delle spinte. Ersilia Mancuso porta la classe di {{colonia}} sotto l'arco con una domanda che sembra di fisica e che invece comincia dalla geometria: perché non esistono archi di roccia larghi un chilometro?

## Il quadrato e il cubo {#legge}

Damiano Casadei ricorda le leggi di scala: se tutte le lunghezze di un solido si moltiplicano per $k$, le aree si moltiplicano per $k^2$ e i volumi per $k^3$. Ersilia chiede di applicarle a un arco immaginario, simile a quello di Dasil ma due volte più grande in ogni direzione.

Il suo volume, e quindi la sua massa e il suo peso, è otto volte più grande. Il peso grava sulle sezioni della roccia, in particolare su quelle dei due piedritti: le loro aree sono soltanto quattro volte più grandi. Lo sforzo, cioè la forza per unità di area, raddoppia. In generale, per strutture simili fatte dello stesso materiale lo sforzo dovuto al peso è proporzionale alla dimensione lineare:
$$\text{sforzo}\propto\frac{\text{peso}}{\text{sezione}}\propto\frac{\rho g L^3}{L^2}=\rho g L.$$
Ogni roccia ha uno sforzo massimo oltre il quale si rompe. Per ogni forma esiste dunque una dimensione massima oltre la quale la struttura crolla sotto il proprio peso, e questa dimensione è inversamente proporzionale alla densità della roccia e alla gravità.

## Un pianeta più pesante {#gravita}

Qui la gravità vale {{gRel|2}} volte quella terrestre. A parità di roccia e di forma, lo sforzo in un arco di 44 m è 1,24 volte quello di un arco uguale sulla Terra, e la dimensione massima di un arco di questa roccia è circa {{lr|2}} volte quella che avrebbe sulla Terra. Sulla Terra i più grandi archi naturali superano i cento metri di luce; un arco della stessa roccia e della stessa forma, qui, si fermerebbe intorno all'ottanta per cento di quella misura.

Ersilia avverte che la regola confronta strutture simili fatte dello stesso materiale. Un arco più tozzo, con piedritti più spessi in proporzione, sopporta dimensioni maggiori, e una roccia più resistente sposta il limite. La geometria dice come cambia lo sforzo con la scala; il materiale dice dove sta il limite.

## Le ossa dei giganti {#galileo}

La stessa idea si trova nei Discorsi di Galileo Galilei, pubblicati nel 1638. Galileo osservò che né la natura né l'arte potrebbero ingrandire a dismisura un animale, una nave o un palazzo mantenendone le proporzioni, perché il peso cresce più in fretta della resistenza delle ossa o delle travi. Un osso di un animale tre volte più grande, per reggere un peso ventisette volte maggiore con lo stesso sforzo, deve avere una sezione ventisette volte maggiore, e quindi un diametro $\sqrt{27}\approx5{,}2$ volte maggiore, ben oltre il fattore tre delle altre dimensioni. Galileo disegnò due ossa, una normale e una ingrandita, e quella grande appare sproporzionatamente grossa: è la forma che gli animali grandi, come gli elefanti, mostrano davvero.

Damiano propone un esempio della colonia. Un cavalletto per pannelli regge un carico, e Ottorino Pagliarini vuole costruirne uno con tutte le dimensioni raddoppiate, per un carico otto volte maggiore. Le sezioni delle gambe crescono soltanto di quattro volte, e lo sforzo raddoppia: se il cavalletto piccolo lavora alla metà del limite del suo acciaio, quello grande lavorerà al limite. Ottorino dovrà ispessire le gambe più del doppio.

## La colonna più alta {#colonna}

Il caso più semplice è una colonna verticale, un prisma, che sostiene soltanto sé stessa. Alla base, lo sforzo è il peso della colonna diviso la sezione: $\rho\,g\,h\,A/A=\rho g h$, indipendente dalla sezione. Per una colonna di granito alta quanto l'arco, 25 m, lo sforzo alla base è circa {{pc|2}} MPa. Il granito resiste a compressioni fra 100 e 250 MPa; con 200 MPa, la colonna più alta che si regge da sola sarebbe alta $h=\sigma/(\rho g)\approx{{hmax|0}}$ m, contro circa 7500 m sulla Terra. Le montagne reali sono limitate da altri fattori, come le rocce più deboli e la deformazione lenta della crosta, ma l'ordine di grandezza spiega perché sui pianeti più pesanti i rilievi sono in media più bassi.

## Il quadrato e il cubo nella colonia {#colonia}

La legge del quadrato e del cubo si ritrova anche in problemi lontani dalla resistenza. Un modulo abitato produce calore in proporzione alle persone e alle macchine che ospita, cioè circa al suo volume, e lo disperde attraverso l'involucro, in proporzione alla superficie. Raddoppiando le dimensioni, la produzione cresce di otto volte e la dispersione di quattro: i moduli grandi faticano a liberarsi del calore, quelli piccoli a conservarlo. Per un meteoroide, la massa e quindi l'energia d'impatto crescono come il cubo del diametro, mentre la sezione che colpisce lo schermo cresce come il quadrato: un frammento due volte più largo porta otto volte l'energia su quattro volte l'area, e lo schermo deve reggere il doppio dell'energia per metro quadrato.

## Che cosa resta {#bilancio}

Per solidi simili il peso cresce come il cubo della dimensione e le sezioni come il quadrato, e lo sforzo dovuto al peso cresce come la dimensione, la densità e la gravità. Ogni forma fatta di un dato materiale ha quindi una dimensione massima, inversamente proporzionale alla gravità, e su questo pianeta gli archi e le colonne restano più piccoli che sulla Terra. Galileo ne trasse la regola delle ossa dei giganti, che devono ingrossarsi più delle altre dimensioni. La stessa legge governa il calore dei moduli e l'energia dei meteoroidi. La geometria fissa come le grandezze cambiano con la scala, la fisica dei materiali fissa i limiti.

## Domande di controllo {#controllo}

::: esercizio Un arco triplo [medio]
Un arco simile a quello di Dasil è tre volte più grande in ogni direzione. Per quale fattore crescono il peso, la sezione dei piedritti e lo sforzo?
>>> soluzione
Peso per $27$, sezione per $9$, sforzo per $3$.
:::

::: esercizio Il diametro dell'osso [medio]
Un animale ha tutte le dimensioni moltiplicate per 2, e le sue ossa devono lavorare con lo stesso sforzo. Per quale fattore deve crescere il diametro delle ossa?
>>> soluzione
Il peso cresce di 8 volte, la sezione deve crescere di 8 volte, il diametro di $\sqrt8\approx2{,}83$ volte, più del fattore 2 delle altre dimensioni.
:::

::: esercizio La colonna sulla Terra [medio]
Verifica che una colonna di granito di densità 2700 kg/m³ e resistenza 200 MPa raggiunge sulla Terra circa 7500 m, con $g=9{,}81$ m/s².
>>> soluzione
$h=2\cdot10^8/(2700\cdot9{,}81)\approx7550$ m.
:::
