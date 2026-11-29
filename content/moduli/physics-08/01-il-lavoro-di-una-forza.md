---
id: m01
titolo: Il lavoro di una forza
sottotitolo: Che cosa significa che una forza compie lavoro, come lo si calcola con il prodotto scalare e come lo si legge come area sotto un grafico, seguito nell'hangar dei blocchi di ghiaccio
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: lavoro di una forza costante; lavoro come prodotto scalare; lavoro di una forza variabile; energia potenziale elastica; scelta del sistema nei bilanci energetici
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafi «Perché introdurre l'energia» e «Il lavoro di una forza»; G.-G. Coriolis, Du calcul de l'effet des machines (Parigi, 1829); R. P. Feynman, R. B. Leighton, M. Sands, The Feynman Lectures on Physics, volume I, capitoli 4 e 13
c-wt: 150*40*cos(pi/6)
c-nn: 120*g-150*sin(pi/6)
c-wf: 0.1*(120*g-150*sin(pi/6))*40
c-wn: 150*40*cos(pi/6)-0.1*(120*g-150*sin(pi/6))*40
c-wl: 50*g*6
c-wle: 50*9.80665*6
c-ws: 0.5*800*0.25^2
c-kwh: 3.6e6/(1000*g)
---
## I blocchi di ghiaccio {#ghiaccio}

L'acqua di {{colonia}} viene dal ghiacciaio. Ogni mattina una squadra taglia blocchi di ghiaccio sul fronte della lingua glaciale, li carica su slitte e li trascina fino all'hangar della colonia, dove un argano li solleva sulla piattaforma dei fusori. Oksana Hrytsenko, che gestisce la centrale, deve sapere quanta energia costano queste operazioni, perché ogni chilowattora prodotto su un pianeta così freddo e così povero di luce è prezioso. La domanda la porta a una grandezza che la dinamica delle forze, da sola, lascia in ombra: il lavoro.

Ananya Rao, che quella mattina segue la squadra per la scuola, chiede perché non basti calcolare le forze. La risposta di Oksana è il punto di partenza del modulo. Le forze dicono come cambia il moto in ogni istante; il lavoro dice quanto una forza ha contribuito, lungo un intero spostamento, a cambiare lo stato di un corpo, e permette di tenere un conto, come un bilancio, senza seguire il moto istante per istante.

## Il lavoro di una forza costante {#costante}

Si consideri una forza costante $\vec F$ che agisce su un corpo mentre il corpo compie uno spostamento rettilineo $\vec s$. Il lavoro della forza è il prodotto dell'intensità dello spostamento per la componente della forza lungo lo spostamento:

$$ W = F\, s\cos\theta , $$

dove $\theta$ è l'angolo fra la forza e lo spostamento. Il lavoro si misura in joule: un joule è il lavoro di una forza di un newton che sposta il suo punto di applicazione di un metro nella propria direzione.

La definizione ha tre conseguenze. Una forza parallela allo spostamento, nello stesso verso, compie un lavoro positivo, uguale al prodotto $F s$. Una forza opposta allo spostamento compie un lavoro negativo: frena. Una forza perpendicolare allo spostamento compie un lavoro nullo, qualunque sia la sua intensità. La forza normale di un pavimento orizzontale su una slitta che scivola compie un lavoro nullo; lo stesso vale per il peso della slitta, che è verticale mentre la slitta si sposta in orizzontale.

Sulla Terra e su {{pianeta}}, una persona che tiene un pacco fermo fra le braccia si stanca, eppure il lavoro della sua forza sul pacco è nullo, perché il pacco non si sposta. La parola lavoro, in fisica, ha un significato più stretto di quello della lingua comune, e la fatica dei muscoli, che dipende dai processi chimici delle fibre, è un'altra cosa.

## Il prodotto scalare {#scalare}

La formula del lavoro ha una forma compatta. Il prodotto scalare di due vettori è il prodotto delle loro intensità per il coseno dell'angolo compreso, e si può calcolare anche con le componenti:

$$ W = \vec F \cdot \vec s = F_x\,s_x + F_y\,s_y + F_z\,s_z . $$

La seconda forma è spesso la più comoda. Se una forza ha componenti di 120 N verso est e 50 N verso nord, e il corpo si sposta di 10 m verso est e 4 m verso sud, il lavoro vale $120 \times 10 + 50 \times (-4) = 1000$ J, senza bisogno di calcolare angoli. Il prodotto scalare è un numero, privo di direzione: il lavoro è una grandezza scalare, e i lavori di forze diverse si sommano come numeri.

## La slitta dei blocchi {#slitta}

La squadra trascina una slitta carica, 120 chilogrammi in tutto, lungo 40 metri di pianura ghiacciata, tirandola con una fune inclinata di 30 gradi sopra l'orizzontale con una tensione di 150 N. Sulla slitta agiscono quattro forze, e ciascuna compie il suo lavoro.

La tensione della fune forma un angolo di 30 gradi con lo spostamento, e compie un lavoro di $150 \times 40 \times \cos 30^\circ$, circa {{wt|0}} J. Il peso e la forza normale sono verticali, perpendicolari allo spostamento, e compiono un lavoro nullo. L'attrito della brina sui pattini, con un coefficiente dinamico di circa 0,1, è opposto allo spostamento. La forza normale, ridotta dalla componente verticale della tensione, vale circa {{nn|0}} N, e l'attrito circa un decimo di quel valore: il suo lavoro vale circa −{{wf|0}} J.

Il lavoro totale delle forze sulla slitta è la somma dei quattro lavori, circa {{wn|0}} J. È positivo, e un modulo successivo mostrerà che cosa significa: la slitta, alla fine dei 40 metri, si muove più veloce di quanto si muovesse all'inizio. Se la squadra avesse tirato in modo da mantenere la velocità costante, il lavoro totale sarebbe stato nullo, e quello della fune avrebbe compensato esattamente quello dell'attrito.

## Sollevare un blocco {#sollevare}

Nell'hangar l'argano solleva un blocco di 50 chilogrammi di sei metri, fino alla piattaforma dei fusori, a velocità costante. La forza dell'argano, verso l'alto, è uguale al peso del blocco, $m g$, ed è parallela allo spostamento: il suo lavoro vale $m g h$, circa {{wl|0}} J. Il peso, nello stesso tempo, compie un lavoro uguale e negativo, $-m g h$. Il lavoro totale è nullo, coerentemente con il fatto che la velocità del blocco non cambia.

Sulla Terra lo stesso sollevamento richiederebbe circa {{wle|0}} J. Su {{pianeta}} sollevare un chilogrammo di un metro costa circa {{g|2}} joule, e con un chilowattora, l'unità con cui la centrale conta l'energia, pari a 3,6 milioni di joule, si potrebbero sollevare idealmente circa {{kwh|0}} tonnellate di ghiaccio di un metro. Il numero aiuta Oksana a rendere concreta un'unità astratta: un chilowattora è il lavoro necessario a sollevare un camion carico fino al tetto di una casa di dieci piani, all'incirca.

## Quale lavoro e di chi {#sistema}

Una domanda sul lavoro ha senso soltanto quando si dice quale forza compie lavoro e su quale corpo. Nel sollevamento del blocco, il lavoro dell'argano sul blocco è positivo, quello del peso sul blocco è negativo, e il lavoro totale sul blocco è nullo. Se il sistema considerato è il blocco insieme al pianeta, il peso diventa una forza interna, e il conto cambia forma: compare un'energia potenziale, che un modulo successivo introduce. La scelta del sistema precede la formula, ed è la prima decisione di ogni bilancio energetico.

## Il lavoro di una forza variabile {#variabile}

Molte forze cambiano durante lo spostamento. La forza di una molla, per esempio, cresce con l'allungamento. Per calcolarne il lavoro si divide lo spostamento in tratti così piccoli che, in ciascuno, la forza si possa considerare costante; si calcola il lavoro di ogni tratto e si sommano i risultati. Su un grafico della forza in funzione della posizione, il lavoro di ogni tratto è l'area di un rettangolo sottile, e la somma, quando i tratti diventano infinitamente piccoli, è l'area sotto la curva.

Per una molla ideale la forza vale $k x$, il grafico è una retta che parte dall'origine, e l'area sotto la retta fino all'allungamento $x$ è un triangolo:

$$ W = \tfrac12\, k\, x^2 . $$

È il lavoro necessario ad allungare la molla, e la molla, quando torna alla lunghezza iniziale, lo restituisce. Per allungare di 25 cm la molla dell'argano di sicurezza, che ha una costante di 800 N/m, servono circa {{ws|0}} J.

## Una corda elastica misurata {#corda}

Ananya misura in laboratorio la forza di una corda elastica dell'hangar, allungandola a passi di venti centimetri.

| allungamento (m) | 0 | 0,2 | 0,4 | 0,6 | 0,8 | 1,0 |
|---|---:|---:|---:|---:|---:|---:|
| forza (N) | 0 | 90 | 160 | 220 | 270 | 310 |

La corda segue la legge di Hooke soltanto all'inizio, poi si irrigidisce sempre meno: la forza cresce più lentamente dell'allungamento. Per il lavoro, Ananya approssima l'area sotto la curva con trapezi, uno per ogni tratto: l'area di un trapezio è la larghezza del tratto per la media delle forze ai suoi estremi. Sommando i cinque trapezi si ottiene circa 179 J. Una molla ideale che arrivasse alla stessa forza finale, 310 N con un metro di allungamento, richiederebbe un lavoro di 155 J, l'area del triangolo: la corda, più rigida all'inizio, immagazzina di più.

Il metodo dei trapezi è lo stesso calcolo per passi che si usa per il moto: dove manca una formula, si somma a piccoli tratti. Con tratti più stretti, la stima migliora.

## Il lavoro dipende dal riferimento {#riferimento}

Un'ultima osservazione chiude il capitolo, e prepara i successivi. Lo spostamento di un corpo dipende dal riferimento da cui lo si osserva, e con esso il lavoro. Una cassa appoggiata sul cassone di un rover che parte viene trascinata in avanti dall'attrito statico del cassone. Per chi sta fermo sulla pista, la cassa si sposta in avanti insieme al rover, e l'attrito, diretto in avanti, compie un lavoro positivo. Per chi viaggia sul rover, la cassa resta ferma, e lo stesso attrito compie un lavoro nullo. Entrambi i risultati sono corretti, ciascuno nel proprio riferimento.

La conseguenza pratica è una regola di prudenza: in ogni bilancio energetico si sceglie un riferimento e lo si tiene per tutto il calcolo, insieme al sistema. Nei moduli del pianeta il riferimento è quasi sempre il suolo, che per i lavori della colonia è un ottimo riferimento inerziale. Quando la scelta cambia, come per chi lavora su un rover in movimento, i lavori delle singole forze cambiano, e i bilanci restano coerenti soltanto se tutti i lavori e tutte le energie sono calcolati nello stesso riferimento.

Ananya trova l'idea strana: una grandezza che dipende da chi guarda sembra poco fisica. Oksana le ricorda che anche la velocità dipende da chi guarda, e nessuno per questo smette di misurarla. Ciò che resta uguale per tutti gli osservatori inerziali è la legge, il teorema che lega il lavoro alla variazione dell'energia cinetica, valido in ciascun riferimento con i valori di quel riferimento.

## Che cosa portare con sé {#portare}

Il lavoro di una forza costante su uno spostamento rettilineo è il prodotto scalare $\vec F \cdot \vec s$, positivo, negativo o nullo secondo l'angolo fra forza e spostamento. Si misura in joule, ed è una grandezza scalare. Il lavoro totale su un corpo è la somma dei lavori di tutte le forze. Il lavoro di una forza variabile è l'area sotto il grafico della forza in funzione della posizione; per una molla ideale vale $\tfrac12 k x^2$. Prima di ogni calcolo bisogna dire quale forza agisce su quale corpo, e quale sistema si sta studiando.

Il calcolo del lavoro con i grafici e con le somme è sviluppato nel paragrafo [«Il lavoro di una forza»](unit:physics-08#s-3-2), con esempi che usano anche gli integrali.

## Domande di controllo {#controllo}

::: esercizio Tre lavori [base]
Un carrello si sposta di 5 m verso est. Calcola il lavoro di una forza di 20 N diretta verso est, di una di 20 N diretta verso ovest e di una di 20 N diretta verso nord.
>>> soluzione
100 J, −100 J e 0 J. Soltanto la componente della forza lungo lo spostamento compie lavoro.
:::

::: esercizio La slitta a velocità costante [medio]
Con quale tensione, sempre inclinata di 30 gradi, la squadra trascinerebbe la slitta di 120 kg a velocità costante, con un coefficiente d'attrito di 0,1? Quanto lavoro compirebbe la fune in 40 m?
>>> soluzione
A velocità costante $T\cos 30^\circ = 0{,}1\,(m g - T\sin 30^\circ)$, da cui $T = 0{,}1\, m g/(\cos 30^\circ + 0{,}1\sin 30^\circ) \approx 108$ N. Il lavoro della fune vale circa $108 \times 40 \times \cos 30^\circ \approx 3750$ J, uguale e opposto a quello dell'attrito.
:::

::: esercizio Il lavoro con le componenti [base]
Una forza di componenti (30 N, −10 N) agisce su un corpo che si sposta di (2 m, 6 m). Quanto vale il lavoro?
>>> soluzione
$W = 30 \times 2 + (-10) \times 6 = 0$ J: la forza è perpendicolare allo spostamento.
:::
