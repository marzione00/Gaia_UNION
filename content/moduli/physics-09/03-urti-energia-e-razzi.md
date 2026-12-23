---
id: m03
titolo: Urti, energia e razzi
sottotitolo: Gli urti elastici, anelastici e completamente anelastici, il coefficiente di restituzione, gli urti nel piano e l'equazione del razzo, studiati alla stazione meteorologica che lancia razzi sonda nell'aria pesante del pianeta
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: urti elastici; urti anelastici; urti completamente anelastici; coefficiente di restituzione; energia cinetica negli urti; urti in due dimensioni; equazione del razzo; sistemi a massa variabile; conservazione della quantità di moto
fonti: Libro della galassia, capitolo «Quantità di moto e urti», paragrafo «Quantità di moto e impulso»; K. E. Ciolkovskij, Esplorazione dello spazio cosmico con dispositivi a reazione (1903); International Tennis Federation, ITF Approved Tennis Balls, regole sul rimbalzo; D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), capitolo 4
c-vc: 200*1.5/300
c-k0: 0.5*200*1.5^2
c-k1: 0.5*300*1^2
c-dv: 2000*ln(3)
c-gl: g*10
c-th: 2000*4
c-pw: 60*g
c-tw: 2000*4/(60*g)
c-fb: 3*2
---
## I razzi della stazione {#razzi}

La stazione meteorologica sulla punta nord dell'isola lancia ogni settimana un razzo sonda, un cilindro di due metri con un motore a combustibile solido, che porta un pacco di strumenti fino a qualche decina di chilometri di quota e lo lascia scendere appeso a un paracadute. Pavel Novák, che ne è responsabile, deve risolvere due problemi di natura opposta. Il primo riguarda gli urti: i carrelli che portano i razzi alla rampa si agganciano fra loro con un colpo, e il pacco degli strumenti, all'atterraggio, deve sopravvivere al contatto con il suolo. Il secondo riguarda la propulsione: un razzo è un sistema che perde massa mentre accelera, e la sua velocità finale dipende da quanta massa espelle e a quale velocità.

Entrambi i problemi si risolvono con la conservazione della quantità di moto, completata da un'attenzione all'energia.

## Che cosa si conserva in un urto {#conserva}

In un urto fra due corpi, isolati dal resto per la breve durata del contatto, la quantità di moto totale si conserva sempre. L'energia cinetica totale, invece, può conservarsi o diminuire. Gli urti si classificano proprio così. Un urto è elastico se l'energia cinetica totale dopo l'urto è uguale a quella prima: è il caso, approssimato, di due biglie d'acciaio o di due palle da biliardo. Un urto è anelastico se una parte dell'energia cinetica si trasforma in altre forme, deformazione permanente, calore, suono. Un urto è completamente anelastico quando i due corpi restano uniti e proseguono insieme: è il caso che dissipa la massima energia cinetica compatibile con la conservazione della quantità di moto.

La distinzione ha conseguenze pratiche. In un urto completamente anelastico, una parte dell'energia cinetica scompare dal conto meccanico, ed è energia che deforma, rompe e scalda i corpi. Un paraurti che si deforma permanentemente protegge ciò che sta dietro proprio perché assorbe energia; un paraurti perfettamente elastico la restituirebbe, e il corpo rimbalzerebbe indietro.

## L'aggancio dei carrelli {#aggancio}

Un carrello di 200 chilogrammi, spinto a un metro e mezzo al secondo lungo il binario della rampa, urta un carrello fermo di 100 chilogrammi, e i due si agganciano. La quantità di moto prima dell'urto vale trecento chilogrammi per metro al secondo, e dopo l'urto la stessa quantità di moto è condivisa da trecento chilogrammi: i due carrelli proseguono a circa {{vc|2}} m/s.

L'energia cinetica prima dell'urto vale circa {{k0|0}} J, dopo l'urto circa {{k1|0}} J. Un terzo dell'energia cinetica iniziale è andato nella deformazione del gancio e degli ammortizzatori, in calore e nel rumore secco del colpo. Il conto ha una regola generale: in un urto completamente anelastico con il secondo corpo fermo, la frazione di energia cinetica persa è uguale al rapporto fra la massa del corpo fermo e la massa totale. Un carrello leggero che urta un carrello molto pesante perde quasi tutta la sua energia cinetica; un carrello pesante che urta uno leggero ne perde poca.

## Il coefficiente di restituzione {#restituzione}

Fra l'urto elastico e quello completamente anelastico ci sono tutti i casi intermedi, e un numero li descrive: il coefficiente di restituzione. In un urto lungo una retta, è il rapporto fra la velocità con cui i due corpi si allontanano dopo l'urto e la velocità con cui si avvicinavano prima:

$$ e = \frac{|v_2' - v_1'|}{|v_1 - v_2|} . $$

Il coefficiente vale 1 in un urto elastico, zero in un urto completamente anelastico, in cui i corpi restano uniti. Per una palla che rimbalza su un pavimento fermo e molto pesante, il coefficiente è il rapporto fra la velocità di rimbalzo e la velocità di arrivo, e poiché l'altezza raggiunta è proporzionale al quadrato della velocità, il rapporto fra l'altezza del rimbalzo e quella di partenza vale $e^2$.

Le federazioni sportive fissano i coefficienti di restituzione delle loro palle. La Federazione internazionale di tennis, per esempio, richiede che una palla lasciata cadere da 254 centimetri su una superficie rigida rimbalzi fra 135 e 147 centimetri: un coefficiente compreso fra circa 0,73 e 0,76. Il pacco degli strumenti di Pavel, all'atterraggio, ha un coefficiente molto più basso, perché è avvolto in un guscio di schiuma progettato per assorbire l'energia invece di restituirla.

## L'urto elastico lungo una retta {#elastico}

Per un urto elastico fra due corpi lungo una retta, con il secondo fermo, la conservazione della quantità di moto e quella dell'energia cinetica insieme determinano le velocità dopo l'urto:

$$ v_1' = \frac{m_1 - m_2}{m_1 + m_2}\, v_1 , \qquad v_2' = \frac{2 m_1}{m_1 + m_2}\, v_1 . $$

Un modulo del pianeta ricava le due formule passo per passo; qui conviene leggerne i casi limite. Se le masse sono uguali, il primo corpo si ferma e il secondo parte con la velocità del primo: è il principio del pendolo di Newton, la fila di sfere d'acciaio appese in cui una sfera lanciata contro le altre fa partire soltanto l'ultima. Se il primo corpo è molto più leggero, rimbalza indietro quasi con la stessa velocità, come una palla contro un muro. Se il primo corpo è molto più pesante, prosegue quasi indisturbato, e il secondo parte con quasi il doppio della sua velocità.

## Gli urti nel piano {#piano}

Negli urti reali i corpi raramente si muovono lungo una sola retta. Una palla da biliardo colpita di striscio parte in una direzione, la palla che l'ha colpita devia in un'altra. La conservazione della quantità di moto vale anche in questo caso, componente per componente: la somma delle componenti lungo la direzione iniziale si conserva, e così la somma delle componenti perpendicolari, che prima dell'urto era nulla.

Un risultato elegante riguarda due corpi di massa uguale, con il secondo fermo, in un urto elastico. Le due condizioni di conservazione, scritte con i vettori, implicano che dopo l'urto i due corpi si muovano lungo direzioni perpendicolari fra loro. I giocatori di biliardo lo sanno senza conoscerne la ragione: dopo un colpo di striscio pulito, la palla battente e quella colpita si allontanano ad angolo retto.

## Il razzo {#razzo}

Il razzo è il caso più importante di un sistema che cambia massa. Un razzo nel vuoto, lontano da ogni forza esterna, espelle gas all'indietro con una velocità $u$ rispetto a sé. In un intervallo breve, il razzo di massa $m$ espelle una piccola massa $\Delta m$ di gas. Per la conservazione della quantità di moto, nel riferimento in cui il razzo era fermo all'inizio dell'intervallo, il gas acquista all'indietro una quantità di moto $u\,\Delta m$, e il razzo acquista in avanti la stessa quantità di moto: la sua velocità cresce di $\Delta v = u\,\Delta m/m$.

La formula dice che ogni chilogrammo di gas espulso fa accelerare il razzo tanto di più quanto più il razzo è leggero. Sommando gli intervalli dall'accensione allo spegnimento, mentre la massa scende dal valore iniziale $m_0$ al valore finale $m_f$, si ottiene l'equazione del razzo, pubblicata da Konstantin Ciolkovskij nel 1903:

$$ \Delta v = u \ln\frac{m_0}{m_f} . $$

Il logaritmo ha una conseguenza severa. Raddoppiare il combustibile lascia la variazione di velocità molto lontana dal doppio: per raddoppiarla bisogna elevare al quadrato il rapporto fra la massa iniziale e quella finale. Per questo i razzi che vanno in orbita sono quasi tutto combustibile, e si dividono in stadi che si staccano quando sono vuoti.

## Il razzo sonda di Pavel {#sonda}

Il razzo sonda della stazione ha una massa iniziale di sessanta chilogrammi, di cui quaranta di combustibile, e i gas escono a circa duemila metri al secondo rispetto al razzo. Il rapporto fra la massa iniziale e quella finale vale tre, e l'equazione del razzo dà una variazione di velocità di circa {{dv|0}} m/s, nel vuoto e senza gravità.

Su {{pianeta}} il razzo deve fare i conti con la gravità e con l'aria. Il combustibile brucia in dieci secondi, al ritmo di quattro chilogrammi al secondo, e la spinta, il prodotto della velocità dei gas per la massa espulsa ogni secondo, vale circa {{th|0}} N. Il peso iniziale del razzo è di circa {{pw|0}} N, e la spinta lo supera di circa {{tw|1}} volte. Durante i dieci secondi della combustione, però, la gravità sottrae alla velocità circa {{gl|0}} m/s, e l'aria, più densa di quella terrestre, ne sottrae un'altra parte. Il pianeta, con la sua gravità maggiore, è un luogo difficile da cui lanciare razzi: anche per andare in orbita, un razzo deve raggiungere velocità più alte che sulla Terra.

## Sistemi che guadagnano massa {#guadagnano}

L'equazione del razzo descrive un sistema che perde massa. Esistono anche sistemi che ne guadagnano. Un nastro trasportatore che riceve sabbia da una tramoggia, alla velocità costante di due metri al secondo, deve accelerare ogni chilogrammo di sabbia che vi cade sopra da zero a due metri al secondo. Se la tramoggia scarica tre chilogrammi al secondo, il nastro deve fornire ogni secondo una quantità di moto di sei chilogrammi per metro al secondo, cioè una forza costante di circa {{fb|0}} N, anche se la sua velocità non cambia mai. È il teorema dell'impulso applicato a un sistema la cui massa cresce: la forza è uguale alla quantità di moto aggiunta ogni secondo.

## Il pacco che atterra {#atterraggio}

Il secondo problema di Pavel, il pacco degli strumenti che scende con il paracadute, è un urto contro il pianeta. Il pacco, di quattro chilogrammi, tocca il suolo a quattro metri al secondo. Il guscio di schiuma che lo avvolge si schiaccia di cinque centimetri prima di fermarlo, e la decelerazione media vale il quadrato della velocità diviso il doppio dello spazio, circa centosessanta metri al secondo quadrato, quasi quattordici volte la gravità del pianeta. Gli strumenti sono progettati per reggerne trenta. Senza il guscio, il pacco si fermerebbe in pochi millimetri contro il suolo duro, con decelerazioni dieci volte maggiori, e i sensori si romperebbero. Il guscio dissipa l'energia cinetica del pacco invece di restituirla: il suo coefficiente di restituzione, misurato alla stazione, è di circa due decimi, e il pacco rimbalza appena. È lo stesso principio dei paraurti del molo, applicato a un oggetto di quattro chilogrammi invece che a una chiatta di trenta tonnellate.

## Che cosa portare con sé {#portare}

In ogni urto la quantità di moto totale si conserva; l'energia cinetica si conserva soltanto negli urti elastici. Negli urti completamente anelastici i corpi restano uniti e si perde la massima energia cinetica compatibile con la conservazione della quantità di moto. Il coefficiente di restituzione misura quanto un urto è elastico, e il rapporto fra le altezze di un rimbalzo è il suo quadrato. Nel piano la quantità di moto si conserva componente per componente. Un razzo guadagna velocità espellendo massa, secondo l'equazione di Ciolkovskij, e un sistema che guadagna massa richiede una forza pari alla quantità di moto aggiunta ogni secondo.

## Domande di controllo {#controllo}

::: esercizio Il carrello pesante [base]
Un carrello di 300 kg a 1 m/s urta un carrello fermo di 100 kg e si aggancia. A quale velocità proseguono? Quale frazione dell'energia cinetica si perde?
>>> soluzione
$v = 300/400 = 0{,}75$ m/s. La frazione persa vale $100/400$, un quarto.
:::

::: esercizio La palla del pacco strumenti [medio]
Il pacco degli strumenti tocca il suolo a 4 m/s e rimbalza a 0,8 m/s. Quanto vale il coefficiente di restituzione? Fino a quale altezza risale?
>>> soluzione
$e = 0{,}8/4 = 0{,}2$. Risale a $0{,}8^2/(2 \times {{g|2}}) \approx 0{,}027$ m, meno di tre centimetri.
:::

::: esercizio Due stadi [avanzato]
Un razzo con gas a 2000 m/s ha un rapporto di massa di 3 in ciascuno di due stadi. Qual è la variazione di velocità totale nel vuoto? Quale rapporto di massa servirebbe a un razzo a uno stadio solo per ottenere lo stesso risultato?
>>> soluzione
Ogni stadio dà $2000 \ln 3 \approx 2197$ m/s, in tutto circa 4394 m/s. Un razzo a uno stadio richiederebbe un rapporto di massa di $3 \times 3 = 9$.
:::
