---
id: m04
titolo: L'aria come un mare sottile
sottotitolo: Un'analogia guidata fra l'atmosfera del pianeta e l'acqua di un fiume, messa alla prova dai ruderi del faro, con i punti in cui regge e quelli in cui cede
tipo: analogia
livello: base
minuti: 25
luogo: sito:faro
concetti: resistenza quadratica; resistenza viscosa; velocità limite; forze di contatto e forze di campo
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafo [«Resistenza del mezzo e velocità limite»](unit:physics-07#s-2-6-6); quaderno della stazione meteorologica di {{colonia}}; F. M. White, Fluid Mechanics (McGraw-Hill, ottava edizione 2016), capitoli 1 e 7
c-rho: pPa*0.029/(8.314*T)
c-q5: 0.5*pPa*0.029/(8.314*T)*25
c-ve: sqrt(2*0.5*pPa*0.029/(8.314*T)*25/1.2)
c-vek: sqrt(2*0.5*pPa*0.029/(8.314*T)*25/1.2)*3.6
c-vw: sqrt(2*0.5*pPa*0.029/(8.314*T)*25/1000)
c-sh: 8.314*T/(0.029*g)/1000
c-hh: 8.314*T/(0.029*g)/1000*0.693
c-bu: pPa*0.029/(8.314*T)/1000*100
c-nu: 2.05e-5/(pPa*0.029/(8.314*T))
---
## Il faro sulla scogliera {#faro}

Il faro costruito dai primi coloni sulla punta della scogliera è crollato a metà durante una tempesta, e della torre resta un moncone di pietra alto una decina di metri. Tomás Ortega ci porta i nuovi arrivati per un motivo preciso: lassù il vento del mare, anche quando è debole, spinge con una forza che sorprende, e la sorpresa è il modo migliore per cominciare a capire l'aria del pianeta.

La frase che Tomás ripete ai visitatori è semplice: su {{pianeta}} l'aria si comporta come un mare sottile. È un'analogia, e come ogni analogia va messa alla prova. Il modulo cerca i punti in cui regge e quelli in cui smette di funzionare.

## Dove l'analogia regge {#regge}

L'analogia regge, prima di tutto, nella resistenza. Un corpo che si muove velocemente in un fluido, aria o acqua, subisce una resistenza quadratica, proporzionale alla densità del fluido e al quadrato della velocità. L'atmosfera del pianeta ha una densità di circa {{rho|0}} chilogrammi al metro cubo: decine di volte quella dell'aria terrestre, circa un ventesimo di quella dell'acqua. Muoversi nell'aria del pianeta è, per la resistenza, come muoversi in un liquido molto leggero.

Il vento ne dà la misura. Una brezza di 5 m/s, sulla scogliera, esercita su ogni metro quadrato di superficie esposta una pressione dinamica di circa {{q5|0}} pascal. Sulla Terra, per ottenere la stessa pressione, servirebbe un vento di circa {{ve|0}} m/s, circa {{vek|0}} chilometri all'ora, una burrasca fortissima. In un fiume, basterebbe una corrente di circa {{vw|2}} m/s. Stare in piedi sulla scogliera con una brezza leggera è come stare in piedi in un torrente con l'acqua che arriva alle ginocchia: la spinta si sente, e si impara a camminare piegati in avanti.

L'analogia regge anche per la caduta. Un sasso lasciato cadere in acqua raggiunge in fretta una velocità limite modesta e scende quasi a velocità costante. Un sasso lasciato cadere dal faro, sul pianeta, fa la stessa cosa, con una velocità limite più alta di quella dell'acqua e molto più bassa di quella che avrebbe sulla Terra. I volatori del pianeta, gli animali che popolano le scogliere, sfruttano questa densità come i pesci sfruttano l'acqua: con ali piccole e battiti lenti ottengono spinte che sulla Terra richiederebbero ali enormi.

## Dove l'analogia cede {#cede}

Il primo punto debole riguarda il galleggiamento. Un corpo immerso in un fluido riceve una spinta verso l'alto pari al peso del fluido spostato. In acqua la spinta è grande, e il corpo umano quasi galleggia. Nell'aria del pianeta la spinta su un corpo della densità dell'acqua è di circa il {{bu|1}} per cento del suo peso: un nuotatore che si tuffasse dalla scogliera affonderebbe nell'aria, e la sua caduta, rallentata dalla resistenza, resterebbe una caduta.

Il secondo punto debole riguarda la viscosità. La viscosità dell'atmosfera, come quella di ogni gas, è piccolissima, circa $2 \times 10^{-5}$ Pa·s, cinquanta volte meno di quella dell'acqua. Il rapporto fra viscosità e densità, che governa quando il fluido scorre ordinato e quando diventa turbolento, vale per l'aria del pianeta circa {{nu}} metri quadrati al secondo, meno di quello dell'acqua. Il risultato è controintuitivo: a parità di dimensioni e di velocità, l'aria del pianeta diventa turbolenta più facilmente dell'acqua. Per un granello di polline o una gocciolina di nube, che cadono in regime viscoso, l'aria del pianeta è sottile quanto l'aria terrestre, e del mare non ha nulla.

Il terzo punto debole riguarda la compressibilità. L'acqua è quasi incomprimibile, e la sua densità cambia pochissimo con la profondità. L'aria è un gas, e la sua densità diminuisce con la quota, perché gli strati alti premono meno su quelli bassi. Nell'atmosfera del pianeta, con la sua temperatura e la sua gravità, la densità si dimezza ogni {{hh|1}} chilometri circa di salita. Un mare sottile, quindi, che si assottiglia verso l'alto, senza una superficie come quella del mare vero.

## Una prova sulla scogliera {#prova}

Tomás chiude la visita con una prova che mette l'analogia alla verifica dei sensi. Consegna a ogni visitatore un pannello di plastica leggera, grande come un vassoio, e chiede di tenerlo a braccio teso, prima di taglio rispetto al vento, poi di piatto. Di taglio il pannello si regge senza sforzo; di piatto la brezza lo spinge con la forza di una mano che preme, e chi lo tiene deve irrigidire il braccio. Poi chiede di muovere il pannello avanti e indietro, di piatto, come un remo. La resistenza cresce in fretta con la velocità del gesto, e un movimento rapido costa una fatica sproporzionata: è la resistenza quadratica che si sente nei muscoli. Chi ha remato su una barca riconosce la sensazione, e per qualche istante l'analogia del mare sottile diventa letterale.

## Che cosa resta dell'analogia {#resta}

L'analogia del mare sottile funziona per i corpi grandi e veloci, dove la resistenza quadratica domina: persone, rover, sassi, ali, pale delle turbine. Funziona male per i corpi piccoli e lenti, dove conta la viscosità, e per le grandi altezze, dove conta la compressibilità. Ignora del tutto il galleggiamento, che nel mare vero è il fenomeno principale. Tomás la usa come una lente che ingrandisce un aspetto del pianeta e ne lascia fuori fuoco altri: un buon modo di cominciare, a patto di sapere dove finisce.

## Domande di controllo {#controllo}

::: esercizio Una brezza più forte [base]
Se il vento sulla scogliera passa da 5 a 10 m/s, di quanto cresce la spinta su una parete? A quale vento terrestre corrisponderebbe?
>>> soluzione
La pressione dinamica cresce con il quadrato della velocità: raddoppiando il vento, quadruplica, e diventa circa $4 \times {{q5|0}}$ Pa. Il vento terrestre equivalente raddoppia anch'esso, e diventa circa $2 \times {{ve|0}}$ m/s, ben oltre la forza di un uragano.
:::

::: esercizio Dove si rompe [base]
Per ciascuna delle tre situazioni, di' se l'analogia del mare sottile è adatta: una persona che cammina controvento; una gocciolina di nube che cade; un pallone sonda che sale fino a venti chilometri di quota.
>>> soluzione
Adatta per la persona, perché conta la resistenza quadratica. Inadatta per la gocciolina, perché cade in regime viscoso, dove la densità dell'aria conta poco. Inadatta per il pallone sonda, perché a venti chilometri la densità dell'aria è molto minore che al suolo, e un mare vero manterrebbe la stessa densità.
:::
