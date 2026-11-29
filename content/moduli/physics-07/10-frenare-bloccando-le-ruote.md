---
id: m10
titolo: Frenare bloccando le ruote
sottotitolo: L'errore di un autista convinto che una ruota bloccata freni più di una ruota che gira, ricostruito accanto al relitto di un rover finito sugli scogli
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: attrito statico e soglia di scorrimento; attrito dinamico; attrito volvente; resistenza quadratica; condizione di equilibrio
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi [«Attrito statico e dinamico»](unit:physics-07#s-2-6-5) e [«Attrito reale: modello, soglia e limiti»](unit:physics-07#s-2-10); rapporto del porto di {{colonia}} sull'incidente della strada costiera; H. B. Pacejka, Tyre and Vehicle Dynamics (Butterworth-Heinemann, terza edizione 2012), capitolo 1
c-v0: 30/3.6
c-dl: (30/3.6)^2/(2*0.45*g)
c-da: (30/3.6)^2/(2*0.6*g)
c-dd: (30/3.6)^2/(2*0.45*g)-(30/3.6)^2/(2*0.6*g)
c-fd: 0.5*pPa*0.029/(8.314*T)*1.6*(30/3.6)^2
c-ff: 0.45*1500*g
c-ar: 0.5*pPa*0.029/(8.314*T)*1.6*(30/3.6)^2/1500
---
## Il relitto sugli scogli {#relitto}

Sulla strada costiera, dove una curva stretta gira intorno a uno sperone di lava, un rover da trasporto giace rovesciato sugli scogli, dieci metri sotto il ciglio. Nessuno si fece male, perché l'autista e il passeggero erano trattenuti dalle cinture e la cabina resse, ma il rover è ancora lì, troppo danneggiato per valere un recupero. Il rapporto dell'incidente, conservato al porto, contiene la spiegazione dell'autista, ed è la spiegazione di un errore molto diffuso.

## La spiegazione dell'autista {#spiegazione}

L'autista scendeva verso la curva a 30 chilometri all'ora, la velocità massima consentita, su un asfalto di basalto bagnato dalla pioggia. All'uscita di un dosso vide la curva più vicina di quanto si aspettasse, e frenò con tutta la forza, bloccando le ruote. Il rover scivolò dritto, senza curvare, e uscì di strada. Al responsabile del porto l'autista disse di aver fatto la cosa giusta: una ruota bloccata, spiegò, striscia sull'asfalto e frena più di una ruota che gira, perché una ruota che gira, rotolando, lascia andare il rover.

La spiegazione ha una sua plausibilità. Una ruota che rotola libera, senza freno, frena pochissimo, come mostra il modulo sull'attrito volvente; una ruota bloccata che striscia, invece, produce rumore, fumo e segni neri sull'asfalto, tutti indizi di una forza grande. È naturale concludere che più la ruota striscia, più frena.

## Dove sta l'errore {#errore}

Farida Nazari, che ha scritto il commento tecnico al rapporto, comincia distinguendo tre casi. Una ruota che rotola libera subisce soltanto l'attrito volvente, piccolissimo. Una ruota frenata che continua a girare, senza strisciare, ha il punto di contatto fermo rispetto all'asfalto in ogni istante: il battistrada si appoggia, resta fermo per un attimo e si solleva. Fra pneumatico e asfalto agisce quindi l'attrito statico, e il freno può spingerlo fino alla soglia, $\mu_s N$. Una ruota bloccata, infine, striscia, e fra pneumatico e asfalto agisce l'attrito dinamico, $\mu_d N$.

Il punto decisivo è che, per la gomma sull'asfalto, l'attrito dinamico è minore della soglia dell'attrito statico. Sull'asfalto di basalto bagnato, Farida stima un coefficiente statico di circa 0,6 e uno dinamico di circa 0,45. La ruota frenata al limite, poco prima di bloccarsi, frena di più della ruota bloccata. L'autista, bloccando le ruote, ha scelto la frenata meno efficace.

I numeri lo mostrano. Con le ruote bloccate, la decelerazione vale $\mu_d g$, e lo spazio di arresto da {{v0|1}} m/s è $v^2/(2\mu_d g)$, circa {{dl|1}} m. Con una frenata al limite dell'attrito statico, la decelerazione vale $\mu_s g$, e lo spazio scende a circa {{da|1}} m: due metri di differenza, circa {{dd|1}} m, che alla curva dello sperone avrebbero potuto bastare.

## Il secondo errore, più grave {#sterzo}

C'è però un secondo effetto, più importante del primo. Una ruota che rotola, anche frenata, può esercitare una forza laterale, perpendicolare alla direzione di marcia: è la forza che permette di curvare, e nasce anch'essa dall'attrito statico fra battistrada e asfalto. Una ruota bloccata che striscia perde questa capacità: l'attrito dinamico si oppone al moto di strisciamento, nella direzione in cui il rover sta scivolando, e lo sterzo smette di avere effetto. Il rover con le ruote bloccate prosegue dritto, qualunque sia la posizione del volante. È esattamente ciò che è successo alla curva dello sperone.

Per questo i veicoli moderni, sulla Terra e sul pianeta, hanno sistemi antibloccaggio. Un sensore misura la rotazione di ogni ruota, e quando una ruota sta per bloccarsi, una valvola riduce per un istante la pressione del freno, lasciandola girare di nuovo. Il ciclo si ripete molte volte al secondo, e la ruota resta vicina alla soglia dell'attrito statico, senza superarla. Il rover frena quasi al massimo e, soprattutto, continua a curvare.

## Un aiuto inatteso dall'aria {#aria}

Il commento di Farida aggiunge una nota che vale soltanto per il pianeta. A {{v0|1}} m/s, la resistenza dell'aria densa sul muso del rover, con una sezione efficace di circa 1,6 metri quadrati, vale circa {{fd|0}} N, circa due quinti dell'attrito delle ruote bloccate, circa {{ff|0}} N. All'inizio della frenata l'aria contribuisce con una decelerazione di circa {{ar|2}} m/s², che diminuisce rapidamente con la velocità. Gli spazi di arresto reali sono quindi un po' più brevi di quelli calcolati con il solo attrito. L'aria aiuta tutti e due i modi di frenare, e lascia intatta la conclusione.

## Quando l'intuizione ha ragione {#eccezione}

L'intuizione dell'autista ha un fondo di verità in una situazione particolare. Su un terreno sciolto, ghiaia, sabbia o neve, la ruota bloccata spinge davanti a sé un cuneo di materiale che la frena, e lo spazio di arresto può risultare più breve che con una frenata al limite. I sistemi antibloccaggio dei rover da campo hanno per questo una modalità per i terreni sciolti. Sull'asfalto, bagnato o asciutto, la regola resta quella del commento: la ruota che gira frena meglio e sterza.

## Esercizi {#esercizi}

::: esercizio Sull'asfalto asciutto [base]
Sull'asfalto di basalto asciutto i coefficienti valgono circa 0,8 statico e 0,65 dinamico. Calcola gli spazi di arresto da 30 km/h con le ruote bloccate e con una frenata al limite, trascurando l'aria.
>>> soluzione
Ruote bloccate: $8{,}33^2/(2 \times 0{,}65 \times {{g|2}}) \approx 5{,}9$ m. Frenata al limite: $8{,}33^2/(2 \times 0{,}8 \times {{g|2}}) \approx 4{,}8$ m.
:::

::: esercizio Il segno sull'asfalto [medio]
La polizia stradale stima la velocità di un veicolo dalla lunghezza dei segni di frenata. Se i segni di un rover sul basalto bagnato sono lunghi 6 m, quale velocità aveva il rover all'inizio della frenata, trascurando l'aria?
>>> soluzione
Da $v^2 = 2\mu_d g d$ si ottiene $v = \sqrt{2 \times 0{,}45 \times {{g|2}} \times 6} \approx 7{,}0$ m/s, circa 25 km/h. Tenendo conto dell'aria, la stima sarebbe un po' più alta.
:::
