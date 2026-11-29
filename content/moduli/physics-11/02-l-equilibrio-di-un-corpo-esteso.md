---
id: m02
titolo: L'equilibrio di un corpo esteso
sottotitolo: Le due condizioni perché un corpo rigido resti fermo, la scelta del polo che fa sparire le incognite e il calcolo delle reazioni di appoggi, cerniere e incastri, sulla trave del paranco sopra il pozzo della miniera
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:miniera
concetti: condizioni di equilibrio del corpo rigido; scelta del polo; reazioni vincolari; travi e mensole; momento di una forza; coppia di forze; baricentro
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafo «Le condizioni di equilibrio del corpo rigido»; J. L. Meriam, L. G. Kraige, Engineering Mechanics: Statics (Wiley), capitoli sull'equilibrio dei corpi rigidi
c-wb: 400*g
c-wl: 800*g
c-b1: (400*g*2.5+800*g*1)/5
c-a1: 1200*g-(400*g*2.5+800*g*1)/5
c-b2: (400*g*2.5+800*g*2.5)/5
c-b4: (400*g*2.5+800*g*4.5)/5
c-a4: 1200*g-(400*g*2.5+800*g*4.5)/5
c-tm: g*(30*0.75+50*1.5)/(1.5*sin(40*pi/180))
c-hm: g*(30*0.75+50*1.5)/(1.5*sin(40*pi/180))*cos(40*pi/180)
c-vm: 80*g-g*(30*0.75+50*1.5)/1.5
c-mi: (20*g*0.6+15*g*1.2)
c-e1: (120*g*3+70*g*2)/6
c-e2: 190*g-(120*g*3+70*g*2)/6
c-h6: g*(30*0.75+50*1.5)/(1.5*sin(60*pi/180))*cos(60*pi/180)
---
## La trave sopra il pozzo {#trave}

All'ingresso del pozzo principale della miniera, a monte di {{colonia}}, una trave d'acciaio lunga cinque metri scavalca l'apertura, appoggiata a due plinti di cemento alle estremità. Sotto la trave scorre un carrello con un paranco elettrico, che solleva dal pozzo i cesti di minerale e li sposta verso i nastri. La trave pesa 400 chilogrammi; un cesto pieno, con il paranco, 800. Diego Salvatierra deve sostituire uno dei due plinti, incrinato, e vuole sapere quanto carico gli arriva nel caso peggiore. Marta Kovač gli propone di fare il conto insieme, e porta Kofi Asante a guardare.

## Due condizioni {#condizioni}

Un corpo rigido è in equilibrio quando il suo centro di massa resta fermo, o si muove di moto rettilineo uniforme, e il corpo non cambia il proprio stato di rotazione. Per la prima cosa serve che la risultante delle forze esterne sia nulla; per la seconda, che sia nullo il momento risultante delle forze esterne:

$$ \sum \vec F_\text{est} = \vec 0 , \qquad \sum \vec\tau_\text{est} = \vec 0 . $$

Le due condizioni sono indipendenti. Una coppia, due forze uguali e opposte su rette parallele, ha risultante nulla e momento diverso da zero: un corpo soggetto soltanto a una coppia resta con il centro di massa fermo, ma comincia a girare. Una sola forza che passa per il baricentro, viceversa, ha momento nullo rispetto al baricentro e risultante diversa da zero: il corpo trasla senza ruotare. Per l'equilibrio servono entrambe.

In un problema piano, con tutte le forze in un piano verticale, le condizioni diventano tre equazioni: la somma delle componenti orizzontali, la somma delle componenti verticali e la somma dei momenti rispetto a un polo devono essere nulle. Con tre equazioni si possono trovare al massimo tre incognite.

## Il polo si sceglie {#polo}

Il momento risultante dipende in generale dal polo scelto. Quando la risultante delle forze è nulla, però, il momento totale diventa lo stesso per tutti i poli. Spostando il polo di un vettore $\vec d$, ogni braccio cambia di $\vec d$, e il momento totale cambia di $\vec d \times \sum \vec F$, che è zero. In equilibrio, quindi, si può scrivere l'equazione dei momenti rispetto a qualsiasi punto, anche fuori dal corpo, e il risultato è lo stesso.

La libertà di scelta è il principale strumento di calcolo della statica. Conviene mettere il polo nel punto in cui agisce una forza incognita: il suo braccio è nullo, e l'incognita sparisce dall'equazione. Marta lo ripete a ogni cantiere: prima si sceglie il polo, poi si scrivono i conti.

## Il metodo {#metodo}

Marta scrive sulla lavagna del cantiere i passi che segue sempre. Si isola il corpo, immaginando di tagliarlo via da tutto ciò che lo tocca, e si disegnano tutte le forze esterne nel loro punto di applicazione: i pesi nei baricentri, le reazioni nei punti di appoggio. Si scrivono le equazioni delle componenti della risultante. Si sceglie il polo dove agiscono più incognite e si scrive l'equazione dei momenti, con i segni. Si risolve, e si controlla il risultato con l'equazione dei momenti rispetto a un secondo polo.

## Le reazioni della trave {#reazioni}

Per la trave del pozzo, le forze esterne sono quattro: il peso della trave, circa {{wb|0}} N, applicato a metà, a 2,5 m dal plinto A; il peso del cesto con il paranco, circa {{wl|0}} N, applicato nel punto in cui si trova il carrello; le reazioni verticali dei due plinti, $R_A$ e $R_B$, verso l'alto. Con il polo in A, l'incognita $R_A$ sparisce:

$$ R_B \cdot 5 - P_\text{trave} \cdot 2{,}5 - P_\text{cesto} \cdot x = 0 . $$

Con il carrello a 1 m da A, $R_B$ vale circa {{b1|0}} N, e l'equilibrio verticale dà $R_A$, circa {{a1|0}} N. Il controllo con il polo in B dà lo stesso valore di $R_A$. Con il carrello al centro, i due plinti si dividono il carico a metà, circa {{b2|0}} N ciascuno. Con il carrello a 4,5 m da A, vicino a B, il plinto B sostiene circa {{b4|0}} N e il plinto A soltanto {{a4|0}} N.

La reazione di ciascun plinto cresce in modo lineare man mano che il carrello si avvicina a esso. Il caso peggiore per il plinto da sostituire è dunque il carrello fermo sopra di lui, dove riceve quasi tutto il peso del cesto più metà del peso della trave. Diego dimensiona il nuovo plinto per quel caso, con un margine.

## Carichi distribuiti {#distribuiti}

Non tutti i carichi agiscono in un punto. Dopo una frana nel pozzo, uno strato di detriti di 600 kg si è depositato sulla trave, distribuito in modo uniforme fra 1 m e 3 m dal plinto A. Ogni tratto della trave porta la sua parte di peso, e per scrivere l'equazione dei momenti bisognerebbe sommare i contributi di tutti i tratti. La somma, però, ha un risultato semplice: un carico distribuito equivale, per le reazioni, a un'unica forza pari al suo peso totale, applicata nel baricentro del carico. Per uno strato uniforme fra 1 e 3 m, il baricentro sta a 2 m da A, e i detriti pesano sulla trave come un cesto di 600 kg appeso in quel punto. Il peso della trave stessa, distribuito su tutta la lunghezza, è il caso più comune di carico distribuito, e per questo lo si applica a metà della trave.

## Quante incognite {#incognite}

Le tre equazioni di un problema piano bastano per tre incognite. La trave del pozzo, con due appoggi semplici, ne ha due, e i conti si chiudono; la mensola, con una cerniera e un tirante, ne ha tre. Se Diego, per prudenza, aggiungesse un terzo plinto sotto il centro della trave, le incognite diventerebbero tre reazioni verticali con due sole equazioni utili, perché le forze orizzontali sono assenti. Le equazioni dell'equilibrio smetterebbero di bastare per dividere il carico fra le tre reazioni; la risposta dipenderebbe da quanto la trave si flette e da quanto ciascun plinto cede sotto il peso. Le strutture di questo tipo si chiamano iperstatiche, e il modulo sui limiti del modello spiega come si trattano.

## La mensola con il tirante {#mensola}

Nel magazzino della miniera, una mensola orizzontale lunga un metro e mezzo, di 30 kg, è incernierata al muro e regge all'estremità libera un rotolo di cavo di 50 kg. Un tirante d'acciaio va dall'estremità della mensola a un punto del muro più in alto, formando un angolo di 40 gradi con la mensola. Le incognite sono tre: la tensione del tirante e le due componenti, orizzontale e verticale, della forza della cerniera.

Con il polo nella cerniera spariscono le due componenti incognite della sua forza. Il momento del tirante, che vale $T \sin 40° \cdot 1{,}5$, deve equilibrare quelli dei pesi della mensola, applicato a 0,75 m, e del cavo, applicato a 1,5 m. Ne segue una tensione di circa {{tm|0}} N. L'equilibrio orizzontale dice che la cerniera spinge la mensola lontano dal muro con la componente orizzontale della tensione, circa {{hm|0}} N; quello verticale, che la cerniera sostiene il resto del peso, circa {{vm|0}} N verso l'alto. Il tirante porta quasi tutto il carico, e la cerniera lavora soprattutto a compressione orizzontale.

## L'incastro {#incastro}

Una trave può anche essere fissata a un solo estremo, murata in una parete o saldata a un pilastro, senza altro appoggio: è una trave a sbalzo. All'estremo fisso il vincolo, chiamato incastro, deve fornire una forza e anche un momento, perché i pesi della trave e dei carichi tendono a farla ruotare verso il basso. Il momento d'incastro è la somma dei momenti dei carichi rispetto all'estremo fisso. Una pensilina lunga 1,2 m, di 20 kg, con un'insegna di 15 kg appesa all'estremità, richiede all'incastro un momento di circa {{mi|0}} N·m. Il momento d'incastro è il motivo per cui le travi a sbalzo sono più alte vicino al muro: è lì che lavorano di più.

## Il controllo con il secondo polo {#controllo2}

Marta insiste con Kofi sull'ultimo passo del metodo. Per la trave del pozzo con il carrello a 1 m da A, Kofi riscrive l'equazione dei momenti con il polo in B. Ora sparisce $R_B$, e restano il peso della trave, a 2,5 m da B, il peso del cesto, a 4 m da B, e la reazione $R_A$, a 5 m da B, con il verso opposto. L'equazione dà direttamente $R_A$, senza passare per l'equilibrio verticale, e il valore coincide con quello trovato prima. Se non coincidesse, ci sarebbe un errore di segno o di braccio in una delle due equazioni. Il controllo costa due righe e scopre la maggior parte degli sbagli, ed è per questo che Marta lo pretende su ogni foglio di calcolo del cantiere.

## Il pianeta leggero {#leggero}

Marta fa notare a Kofi che sul pianeta tutte le reazioni calcolate sono circa un quinto più piccole di quelle che la stessa trave darebbe sulla Terra, perché la gravità è più bassa nella stessa proporzione. I progettisti della colonia ne approfittano per costruire travi più snelle e plinti più piccoli. Il vantaggio, però, vale soltanto per i carichi dovuti al peso. Le spinte del vento nell'aria densa, gli urti dei cesti che oscillano e le vibrazioni del paranco restano quelli che sono, e per una trave esposta alle tempeste sono spesso proprio loro a decidere le dimensioni.

## Che cosa portare con sé {#portare}

Un corpo rigido è in equilibrio quando la risultante delle forze esterne e il momento risultante sono entrambi nulli. Se la risultante è nulla, il momento totale è lo stesso rispetto a ogni polo, e conviene scegliere il polo dove agiscono le incognite. Appoggi, cerniere e incastri forniscono reazioni che si ricavano dalle equazioni di equilibrio: un appoggio una forza, una cerniera una forza in qualsiasi direzione del piano, un incastro una forza e un momento. Il paragrafo del libro [«Le condizioni di equilibrio del corpo rigido»](unit:physics-11#g-equilibrio) contiene un esempio svolto su una trave appoggiata.

## Domande di controllo {#controllo}

::: esercizio La passerella [base]
Una passerella omogenea di 120 kg, lunga 6 m, appoggiata alle estremità, porta una persona di 70 kg a 2 m da un appoggio. Calcola le due reazioni, usando la gravità del pianeta.
>>> soluzione
Con il polo nell'appoggio vicino alla persona: $R_\text{lontano} \cdot 6 = 120\,g \cdot 3 + 70\,g \cdot 2$, quindi $R_\text{lontano} = 83{,}3\,g$, circa {{e1|0}} N. L'altro appoggio sostiene $190\,g - 83{,}3\,g = 106{,}7\,g$, circa {{e2|0}} N.
:::

::: esercizio Il polo sbagliato [base]
Uno studente scrive l'equazione dei momenti della trave del pozzo rispetto al centro della trave. Ottiene lo stesso risultato? Perché la scelta è meno comoda?
>>> soluzione
Sì, perché in equilibrio il momento totale non dipende dal polo. È meno comoda perché entrambe le reazioni incognite compaiono nell'equazione, e bisogna risolvere un sistema.
:::

::: esercizio Il tirante più inclinato [medio]
Se il tirante della mensola formasse un angolo di 60 gradi con la mensola, come cambierebbero la tensione e la spinta orizzontale della cerniera?
>>> soluzione
La tensione si riduce del rapporto $\sin 40°/\sin 60° \approx 0{,}74$; la spinta orizzontale, $T\cos 60°$, si riduce molto di più, a circa {{h6|0}} N. Un tirante più inclinato lavora meglio.
:::
