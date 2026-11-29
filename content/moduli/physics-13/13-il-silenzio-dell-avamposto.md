---
id: m13
titolo: Il silenzio dell'avamposto
sottotitolo: Studio di un caso nell'avamposto abbandonato vicino al polo, chiuso dopo un incidente avvenuto durante una lunga interruzione delle comunicazioni, e confronto fra le quattro soluzioni che la controllora di volo valuta per riaprirlo
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: orbita sincrona; orbite basse; orbite ellittiche, paraboliche e iperboliche; terza legge di Keplero; periodo orbitale; perturbazioni e problema dei tre corpi
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafo «Satelliti artificiali e missioni spaziali»; A. C. Clarke, «Extra-Terrestrial Relays», Wireless World, ottobre 1945; il caso è di fantasia
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-th: acos(R/rs)*180/pi
c-el: atan((cos(75*pi/180)-R/rs)/sin(75*pi/180))*180/pi
c-dl: 2*(rs-R)/299792
c-tm: dayH/2
c-am: rs*0.5^(2/3)
c-rp: R+500
c-ra: 2*am-rp
c-ha: ra-R
c-ee: (ra-rp)/(ra+rp)
c-fn: 100*(1-(acos(ee)-ee*sqrt(1-ee^2))/pi)
c-ds: 2*sqrt(2*R*1000*50)/1000
c-nt: 8000/ds
c-t8: 2*pi*sqrt(((R+800)*1000)^3/(g*(R*1000)^2))/60
---
## Il caso {#caso}

L'avamposto Valo sorge molto a nord, attorno al settantacinquesimo parallelo, in una conca di roccia scura dove gli strati di ghiaccio sotto la superficie promettevano acqua per la base. Fu costruito negli anni della fondazione: tre moduli abitativi, un deposito, una trivella e un'antenna. Oggi è abbandonato. I moduli sono sigillati, la trivella è ferma, e l'antenna punta ancora verso sud, verso un punto del cielo appena sopra la cresta della conca.

L'avamposto fu chiuso dopo un incidente. Durante uno sciame di meteoriti, un frammento forò il deposito e ferì lievemente uno dei quattro tecnici. La ferita fu curata sul posto, e nessuno corse pericoli gravi; ma per sette ore l'avamposto restò senza contatto con {{colonia}}, e nessuno alla base seppe che cosa fosse accaduto. Il rapporto della commissione d'inchiesta concluse che l'avamposto era stato costruito in un luogo dove le comunicazioni erano interrotte per una parte importante di ogni giornata, e raccomandò di chiuderlo finché il problema non fosse risolto.

Ora la base ha di nuovo bisogno dell'acqua di Valo, e Sigrid Holm, controllora di volo, ha ricevuto l'incarico di trovare una soluzione.

## Perché l'avamposto restava in silenzio {#silenzio}

Negli anni della fondazione la base comunicava con le regioni lontane attraverso un solo satellite in orbita sincrona, a circa {{rs|0}} km dal centro del pianeta, fermo nel cielo sopra un punto dell'equatore. Un satellite così alto vede una calotta molto ampia del pianeta: l'angolo fra il punto sotto il satellite e l'orizzonte del satellite, misurato dal centro, vale

$$\theta = \arccos\frac{R}{r_s} \approx {{th|1}}°.$$

Ai margini di questa calotta, però, il satellite si vede rasente all'orizzonte. Dall'avamposto, a 75 gradi di latitudine e alla stessa longitudine del satellite, l'altezza sull'orizzonte si ricava con un poco di trigonometria:

$$\tan e = \frac{\cos\varphi - R/r_s}{\sin\varphi},$$

che per $\varphi = 75°$ dà $e \approx {{el|1}}°$. La cresta della conca, vista dall'antenna, si alza di quasi dieci gradi. Il satellite sincrono, da Valo, stava dietro la roccia.

Le comunicazioni passavano quindi per un piccolo satellite a 100 km di quota su un'orbita polare, che entrava nel cielo dell'avamposto poche volte al giorno e vi restava per pochi minuti. Il resto del tempo l'avamposto era muto. Il giorno dell'incidente, il frammento colpì poco dopo un passaggio del satellite, e il successivo arrivò sette ore dopo.

## Quattro soluzioni {#soluzioni}

Sigrid mette sul tavolo quattro proposte, e per ciascuna fa i conti.

**Un secondo satellite sincrono.** È la soluzione più semplice da costruire, e la meno utile. Tutti i satelliti sincroni fermi nel cielo stanno sopra l'equatore, e da Valo si vedono tutti bassi sull'orizzonte. Nell'ottobre del 1945 lo scrittore Arthur C. Clarke propose, in un articolo per una rivista di radiotecnica, tre stazioni sincrone distanziate di 120 gradi per collegare tutta la Terra; da stazioni di quel tipo, però, le regioni polari si vedono sempre basse sull'orizzonte, o restano nascoste.

**Una catena di ripetitori a terra.** Le onde radio usate per le comunicazioni viaggiano in linea retta, e la curvatura della superficie nasconde un'antenna all'altra. Due torri alte 50 metri si vedono fino a una distanza di circa {{ds|0}} km. Valo dista da {{colonia}}, che sorge vicino all'equatore, circa 8000 km, e servirebbero circa {{nt|0}} torri, ciascuna con il suo impianto di energia, sparse su un terreno colpito dai meteoriti. La soluzione è sicura finché tutte le torri funzionano, e si interrompe al primo guasto.

**Una costellazione di satelliti bassi.** Satelliti su orbite polari a 800 km di quota, con un periodo di circa {{t8|0}} minuti, passano sopra il polo a ogni giro. Ciascuno resta in vista per una decina di minuti, e per un collegamento continuo ne servono diversi, distribuiti su più piani orbitali. La soluzione ha un vantaggio: la distanza ridotta rende il segnale forte e il ritardo piccolo. Ha anche un costo: ogni satellite va lanciato, e la bassa quota lo espone ai frammenti dei meteoriti che si accumulano attorno al pianeta.

**Due satelliti su orbite molto ellittiche.** È la soluzione che la Terra adottò nel 1965 con i satelliti sovietici Molniya, per servire le regioni settentrionali dell'Unione Sovietica, poco servite dai satelliti sincroni. Un satellite su un'orbita molto allungata si muove in fretta vicino al pericentro e lentamente vicino all'apocentro, secondo la seconda legge di Keplero. Se l'apocentro sta sopra l'emisfero nord, il satellite passa quasi tutto il suo tempo lassù, alto nel cielo delle regioni polari.

## I conti dell'orbita ellittica {#conti}

Sigrid sceglie un periodo pari a metà del giorno del pianeta, {{tm|2}} ore, in modo che la traccia del satellite si ripeta ogni giorno uguale a sé stessa. Per la terza legge di Keplero, il semiasse maggiore vale il raggio sincrono moltiplicato per $(1/2)^{2/3}$:

$$a = r_s \left(\tfrac{1}{2}\right)^{2/3} \approx {{am|0}}\ \text{km}.$$

Con il pericentro a 500 km di quota, cioè a {{rp|0}} km dal centro, l'apocentro sta a {{ra|0}} km dal centro, a circa {{ha|0}} km di quota. L'eccentricità vale circa {{ee|2}}. Con l'apocentro sopra il nord, il satellite resta nell'emisfero settentrionale finché si trova nella metà dell'orbita lontana dal pericentro, e l'equazione di Keplero dà la frazione del periodo che vi trascorre: circa il {{fn|0}} per cento. Due satelliti su orbite di questo tipo, sfasati di mezzo periodo, garantiscono che uno dei due sia sempre alto nel cielo di Valo.

Resta un dettaglio, che i progettisti dei Molniya conoscevano bene. Il pianeta è un poco schiacciato ai poli, e lo schiacciamento fa ruotare lentamente l'ellisse nel suo piano: in pochi anni l'apocentro scivolerebbe verso l'equatore. La rotazione si annulla per un'inclinazione particolare, circa 63,4 gradi, detta inclinazione critica, che vale per qualunque grado di schiacciamento. Sigrid la adotta. Le due lune, che perturbano tutte le orbite alte, richiederanno qualche correzione all'anno con i motori.

## La decisione {#decisione}

Nel rapporto finale Sigrid raccomanda la quarta soluzione, con una riserva: un'antenna di emergenza per il vecchio satellite polare, per i rari momenti in cui uno dei due satelliti sarà in manutenzione. Il ritardo del segnale cresce un poco, perché il satellite all'apocentro è più lontano di quello sincrono, ma resta inferiore al mezzo secondo; per il satellite sincrono, il percorso dalla base al satellite e di nuovo a terra richiede circa {{dl|2}} secondi. Per il resto, l'avamposto avrà ciò che gli era mancato: una voce sempre disponibile.

## Domande di controllo {#controllo}

::: esercizio La calotta visibile [base]
Perché un satellite in orbita bassa vede una porzione del pianeta molto più piccola di un satellite sincrono?
>>> soluzione
Perché l'angolo $\theta$ fra il punto sotto il satellite e il suo orizzonte, con $\cos\theta = R/r$, cresce con il raggio dell'orbita: a pochi chilometri dalla superficie $R/r$ è vicino a 1 e $\theta$ è piccolo.
:::

::: esercizio La traccia che si ripete [medio]
Perché Sigrid sceglie un periodo pari esattamente a metà del giorno del pianeta?
>>> soluzione
Perché in un giorno il satellite compie due giri esatti mentre il pianeta ne compie uno, e la sua traccia al suolo torna a passare sugli stessi punti: i due apocentri si trovano ogni giorno sopra le stesse longitudini.
:::

::: esercizio Il ritardo del segnale [medio]
Un segnale va dalla base al satellite all'apocentro, a circa {{ha|0}} km di quota, e da lì all'avamposto. Stima il ritardo, trascurando l'inclinazione dei percorsi.
>>> soluzione
Il percorso è circa due volte la quota, $2 \times {{ha|0}}$ km, e alla velocità della luce, circa 300 000 km/s, richiede circa un terzo di secondo.
:::
