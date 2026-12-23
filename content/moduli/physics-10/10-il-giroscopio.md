---
id: m10
titolo: Il giroscopio
sottotitolo: Come è fatto e come funziona un giroscopio di navigazione trovato in una cassa di attrezzatura, dalla trottola sospesa di Foucault alla bussola giroscopica delle navi fino ai minuscoli sensori vibranti dei telefoni
tipo: strumento
livello: applica
minuti: 40
luogo: minore:attrezzatura
concetti: giroscopi e precessione; momento angolare; conservazione del momento angolare; momento di una forza e accelerazione angolare; rotazione del pianeta; momento d'inerzia
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafo «Conservazione del momento angolare»; Encyclopaedia Britannica, voci «Gyrocompass» ed «Elmer Ambrose Sperry»; EBSCO Research Starters, «Anschütz-Kaempfe Invents the First Practical Gyrocompass»
c-ir: 0.8*2*0.05^2*1000
c-om: 20000*2*pi/60
c-ll: 0.8*2*0.05^2*20000*2*pi/60
c-dr: 1e-4/(0.8*2*0.05^2*20000*2*pi/60)*180/pi*3600
c-pl: 360/dayH
c-pr: 360/dayH*sin(40*pi/180)
c-fr: (24/dayH-1)*100
c-ra: (360/dayH*sin(40*pi/180))/(1e-4/(0.8*2*0.05^2*20000*2*pi/60)*180/pi*3600)
c-tw: 0.05*g*0.1
c-ow: 0.05*g*0.1/(0.8*2*0.05^2*20000*2*pi/60)*1000
c-tg: 2*pi/(0.05*g*0.1/(0.8*2*0.05^2*20000*2*pi/60))/60
---
## Lo strumento nella cassa {#cassa}

Fra l'attrezzatura di una vecchia nave smontata, Ravi Menon trova una cassetta di legno con dentro un giroscopio da laboratorio. Al centro c'è un rotore d'ottone, un disco con il bordo ispessito, di due chilogrammi e cinque centimetri di raggio, montato su un asse che gira in due cuscinetti di precisione. L'asse è fissato a un anello, che a sua volta può ruotare dentro un secondo anello, e il secondo anello dentro un telaio. È la sospensione cardanica: i tre assi di rotazione degli anelli sono perpendicolari fra loro, e il rotore può assumere qualsiasi orientazione senza che il telaio lo trascini. Un piccolo motore elettrico porta il rotore a ventimila giri al minuto.

## Come funziona {#funziona}

Con il bordo ispessito, il rotore ha un momento d'inerzia di circa otto decimi di $m r^2$, cioè circa {{ir|1}} millesimi di kg·m². A ventimila giri al minuto, circa {{om|0}} rad/s, il suo momento angolare vale circa {{ll|1}} kg·m²/s, diretto lungo l'asse.

Ravi solleva il telaio e lo gira in tutte le direzioni, e l'asse del rotore resta puntato verso lo stesso punto della stanza. La sospensione cardanica trasmette al rotore soltanto i piccoli momenti dovuti all'attrito dei perni, e per la legge $\vec\tau = \mathrm d\vec L/\mathrm d t$ un momento piccolo cambia di poco un momento angolare grande. Un momento d'attrito di un decimillesimo di newton per metro fa derivare l'asse di circa {{dr|1}} gradi all'ora. Senza rotazione, lo stesso momento farebbe ruotare il rotore liberamente; con la rotazione, l'effetto si riduce a una lenta precessione.

## Vedere girare il pianeta {#pianeta}

L'asse di un giroscopio ben costruito resta fisso rispetto alle stelle, come il piano di un pendolo di Foucault al polo. Chi lo guarda dal pavimento lo vede invece ruotare lentamente, perché il pavimento gira con il pianeta. Foucault lo mostrò nel 1852, un anno dopo il pendolo, e scelse per lo strumento un nome greco che significa «osservare la rotazione». Il pianeta gira di circa {{pl|1}} gradi all'ora; a quaranta gradi di latitudine l'asse orizzontale di un giroscopio libero sembra ruotare attorno alla verticale di circa {{pr|1}} gradi all'ora. Per vederlo, la deriva dovuta all'attrito deve essere molto più piccola: per il giroscopio della cassetta il rapporto fra la rotazione apparente e la deriva vale circa {{ra|0}}, sufficiente per una dimostrazione di qualche ora, purché si tenga conto della deriva.

## Il giroscopio come trottola {#trottola}

Ravi prova anche a disturbare il giroscopio di proposito. Blocca l'anello esterno, in modo che l'asse del rotore resti orizzontale e possa ruotare soltanto attorno alla verticale, e appende un peso di cinquanta grammi a un estremo dell'asse, a dieci centimetri dal centro. Da fermo, il rotore si inclinerebbe subito verso il peso. In rotazione, l'asse comincia invece a girare lentamente in un piano orizzontale, come la trottola dell'osservatorio: il momento del peso, circa {{tw|3}} N·m, cambia la direzione del momento angolare senza abbassarlo. La velocità angolare di precessione vale il momento diviso il momento angolare, circa {{ow|1}} millesimi di radiante al secondo, e l'asse compie un giro in circa {{tg|0}} minuti. Raddoppiando il peso, Ravi misura una precessione due volte più rapida, come prevede la formula.

## La bussola giroscopica {#bussola}

Un giroscopio libero conserva la direzione, ma la direzione iniziale va scelta. Una bussola giroscopica la trova da sola. L'idea è vincolare l'asse del rotore al piano orizzontale, per esempio con un peso appeso sotto il rotore. Quando il pianeta gira, il piano orizzontale ruota con esso, e il vincolo esercita sul rotore un momento che lo fa precedere verso il meridiano. Con un adeguato smorzamento, l'asse si stabilizza puntando verso il polo geografico, a prescindere dal campo magnetico.

La prima bussola giroscopica adatta all'uso in mare fu costruita in Germania nel 1908 dalla ditta di Hermann Anschütz-Kaempfe, con i principi sviluppati da Max Schuler. Negli Stati Uniti Elmer Sperry ne produsse una più semplice da fabbricare, installata nel 1911 sulla corazzata Delaware. Su una nave d'acciaio la bussola magnetica è disturbata dallo scafo e dai circuiti elettrici; quella giroscopica ne è immune, e per questo divenne lo strumento principale di navi e sommergibili.

L'effetto che orienta la bussola è proporzionale alla velocità angolare del pianeta e al coseno della latitudine. È più forte all'equatore e svanisce ai poli, dove la bussola giroscopica perde la capacità di trovare il nord. Su {{pianeta}}, che gira più in fretta della Terra, l'effetto è più forte di circa {{fr|0}} punti percentuali a parità di latitudine.

## Senza rotore {#vibranti}

I giroscopi dei telefoni e dei droni hanno perso il rotore. Sono strutture di silicio di pochi millimetri, fabbricate con le tecniche della microelettronica, in cui una minuscola massa vibra avanti e indietro lungo una direzione. Se il sensore ruota, la forza di Coriolis spinge la massa vibrante in direzione perpendicolare, e lo spostamento, misurato da elettrodi affacciati, è proporzionale alla velocità angolare. Questi sensori misurano la velocità di rotazione e non conservano una direzione; per ricostruire l'orientazione bisogna integrare le loro misure nel tempo, e i piccoli errori si accumulano in una deriva che, per i sensori più economici, raggiunge molti gradi all'ora. Gli strumenti di navigazione più precisi usano invece la luce, facendo girare due fasci in versi opposti in un anello e misurando la differenza dei loro tempi di percorrenza.

## Usare lo strumento {#usare}

Prima di ogni misura, Ravi lascia che il rotore raggiunga la velocità di regime, controllandola con un contagiri ottico, perché il momento angolare, e quindi la sensibilità ai disturbi, dipende dalla velocità. Durante la misura evita di urtare il telaio: un colpo trasmette al rotore un breve momento che lo fa oscillare attorno alla sua direzione, la nutazione, e confonde la lettura per qualche secondo. Alla fine spegne il motore e lascia che il rotore rallenti da solo, perché una frenata brusca sollecita i cuscinetti.

## Domande di controllo {#controllo}

::: esercizio Il momento angolare [base]
Un rotore con momento d'inerzia di 0,002 kg·m² gira a 30 000 giri al minuto. Quanto vale il suo momento angolare?
>>> soluzione
$\omega = 30\,000 \times 2\pi/60 \approx 3140$ rad/s, $L = I\omega \approx 6{,}3$ kg·m²/s.
:::

::: esercizio La deriva [medio]
Per il giroscopio della cassetta, quale momento d'attrito darebbe una deriva uguale alla rotazione apparente del pianeta a quaranta gradi di latitudine?
>>> soluzione
La deriva è proporzionale al momento: basta moltiplicare un decimillesimo di N·m per il rapporto fra la rotazione apparente e la deriva prodotta da quel momento, circa {{ra|1}} decimillesimi di N·m.
:::

::: esercizio Al polo [medio]
Perché una bussola giroscopica smette di funzionare vicino ai poli, mentre un giroscopio libero mostra al polo la rotazione del pianeta nel modo più chiaro?
>>> soluzione
La bussola sfrutta la componente orizzontale della rotazione del pianeta, proporzionale al coseno della latitudine, che ai poli si annulla. Il giroscopio libero mostra la componente verticale, proporzionale al seno, che ai poli è massima.
:::
