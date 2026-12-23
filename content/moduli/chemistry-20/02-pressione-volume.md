---
id: m02
titolo: Comprimere ed espandere
sottotitolo: L'effetto del volume, della pressione totale e dei gas inerti
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: variazione di volume; variazione di pressione totale; gas inerte a volume costante; gas inerte a pressione costante; principio di Le Chatelier; quoziente di reazione; costante in pressione
fonti: H. Le Chatelier, Sur un énoncé général des lois des équilibres chimiques, Comptes rendus de l'Académie des sciences 99 (1884) 786-789; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 15-6; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6B; M. Appl, Ammonia, Wiley-VCH, 1999, capitolo 3; Libro della galassia, capitolo «Perturbazioni dell’equilibrio», sezione «Comprimere ed espandere»
c-patm: pBar
---

## Perché il volume conta {#conta}

Su {{pianeta}} comprimere è l'operazione più economica che un impianto possa fare, perché si parte da {{patm|1}} bar invece che da uno. Il modulo serve a sapere quando la compressione paga.

Si consideri la reazione

$$2\,\mathrm{SO_2} + \mathrm{O_2} \rightleftharpoons 2\,\mathrm{SO_3} ,$$

che l'impianto di contatto della stazione esegue ogni giorno. Tre moli di gas diventano due.

Riducendo il volume a metà, tutte le concentrazioni raddoppiano. Il quoziente, che vale $[\mathrm{SO_3}]^2/([\mathrm{SO_2}]^2[\mathrm{O_2}])$, cambia di un fattore $2^2/(2^2 \times 2) = 1/2$: diventa la metà, quindi minore della costante, e il sistema si sposta verso i prodotti.

Il risultato è quello che il principio di Le Chatelier prevede. Comprimendo, il sistema si sposta nel verso che riduce il numero di molecole di gas, cioè nel verso che attenua l'aumento di pressione.

## La regola generale {#regola}

Il conto si generalizza. Riducendo il volume di un fattore $f$, tutte le concentrazioni si moltiplicano per $f$, e il quoziente si moltiplica per $f^{\Delta n}$, dove $\Delta n$ è la differenza fra le moli di gas dei prodotti e quelle dei reagenti.

Tre casi seguono.

Se $\Delta n$ è negativo, cioè i prodotti occupano meno moli, il quoziente diminuisce comprimendo e il sistema si sposta verso i prodotti. È il caso della sintesi dell'ammoniaca, con $\Delta n = -2$, e dell'ossidazione dell'anidride solforosa, con $\Delta n = -1$.

Se $\Delta n$ è positivo, il quoziente cresce comprimendo e il sistema si sposta verso i reagenti. È il caso della decomposizione del pentacloruro di fosforo, con $\Delta n = +1$.

Se $\Delta n$ è nullo, il quoziente resta invariato e la compressione non sposta nulla. È il caso della formazione dell'acido iodidrico da idrogeno e iodio, con due moli che diventano due.

Il terzo caso merita attenzione perché gli studenti faticano ad accettarlo. Comprimendo, tutte le concentrazioni crescono, e il rapporto che compare nella costante resta identico perché i fattori si semplificano. Le velocità delle due reazioni aumentano entrambe, l'equilibrio si raggiunge più in fretta, e la composizione relativa resta quella.

## Quanto si guadagna {#quanto}

La regola dà il verso, e l'entità si calcola. Per la sintesi dell'ammoniaca a 450 gradi, con la costante di $6{,}4\times10^{-5}$ bar alla meno due, la tabella delle quantità dà la frazione di ammoniaca all'equilibrio in funzione della pressione totale.

| Pressione (bar) | Frazione di ammoniaca |
|---|---|
| 1 | 0,26 % |
| 10 | 2,5 % |
| 50 | 10,4 % |
| 100 | 17,6 % |
| 200 | 27,4 % |
| 400 | 38,9 % |

La tabella mostra due cose. La prima è che l'effetto è grande: due ordini di grandezza nella pressione ne guadagnano quasi due nella frazione di prodotto. La seconda è che il guadagno rallenta: da 1 a 10 bar la frazione si moltiplica per dieci, da 100 a 200 per uno e mezzo.

Il rallentamento ha una ragione. Quando la frazione di prodotto si avvicina all'unità resta poco da guadagnare, perché il sistema tende alla conversione completa in modo asintotico. Nella regione iniziale, invece, la frazione di prodotto è proporzionale alla pressione elevata a una potenza che dipende dalla stechiometria.

Mateo Arrieta usa la tabella per giustificare la pressione del suo impianto, che lavora a centoventi bar. Sopra quel valore il guadagno in resa non compensa il costo dei recipienti, e il calcolo lo rifà ogni volta che il prezzo dell'acciaio cambia.

## Il gas inerte: due casi opposti {#inerte}

L'aggiunta di un gas che non partecipa alla reazione è il caso in cui il principio di Le Chatelier, applicato senza precisare le condizioni, dà la risposta sbagliata. Vale la pena di svolgerlo per esteso, perché è l'errore più frequente del capitolo.

**A volume costante.** Si aggiunge argon a un reattore chiuso, di volume fisso. Le concentrazioni dei partecipanti non cambiano, perché né il loro numero di moli né il volume sono cambiati. Il quoziente resta quello che era, e il sistema non si sposta.

La pressione totale, intanto, è aumentata. Chi applica il principio guardando la pressione totale conclude che il sistema si sposti verso il minor numero di moli, e sbaglia.

**A pressione costante.** Si aggiunge argon a un reattore con pistone mobile, mantenendo la pressione totale. Il volume aumenta per fare posto all'argon, quindi le concentrazioni dei partecipanti diminuiscono. Il quoziente cambia di un fattore $f^{\Delta n}$ con $f$ minore di uno, e il sistema si sposta verso il maggior numero di moli, cioè come se fosse stato espanso.

I due casi danno effetti opposti, e la lezione è che la perturbazione va definita dicendo che cosa si tiene costante. Il quaderno delle perturbazioni riporta la regola in due righe: a volume costante un inerte non fa nulla, a pressione costante equivale a un'espansione.

## Un caso con i solidi {#solidi}

Negli equilibri eterogenei il conto si fa sulle sole specie gassose, perché i solidi hanno attività unitaria.

La decomposizione del carbonato di calcio, $\mathrm{CaCO_3(s)} \rightleftharpoons \mathrm{CaO(s)} + \mathrm{CO_2(g)}$, ha $\Delta n = +1$ contando solo i gas. Comprimendo, il sistema si sposta verso il solido, cioè l'ossido si ricarbonata.

L'effetto è la ragione per cui su {{pianeta}}, con {{patm|1}} bar di pressione ambiente, tenere un forno da calce aperto all'atmosfera costerebbe troppo: la pressione di equilibrio dell'anidride carbonica dovrebbe superare quella esterna, e la temperatura necessaria supererebbe i millecento gradi. I forni della stazione lavorano in camere depressurizzate, e il costo della pompa a vuoto è la voce principale del bilancio della calce.

## Un conto svolto per esteso {#svolto}

Il caso serve da modello per tutti i calcoli di compressione, e conviene seguirlo nei passaggi.

Un recipiente da dieci litri contiene, all'equilibrio a 20 gradi, 0,200 moli di tetrossido di diazoto e 0,0800 moli di biossido di azoto. Si comprime a cinque litri, mantenendo la temperatura. Quale composizione si raggiunge?

**La costante.** Dalle condizioni iniziali, $[\mathrm{N_2O_4}] = 0{,}0200$ e $[\mathrm{NO_2}] = 0{,}00800$ molari, quindi

$$K_c = \frac{[\mathrm{NO_2}]^2}{[\mathrm{N_2O_4}]} = \frac{0{,}00800^2}{0{,}0200} = 3{,}20\times10^{-3} \ \text{mol/L} .$$

**Il verso.** Dimezzando il volume le concentrazioni raddoppiano, quindi il quoziente si moltiplica per $2^{2-1} = 2$: diventa $6{,}40\times10^{-3}$, maggiore della costante. Il sistema si sposta verso il tetrossido, cioè verso il minor numero di moli, come il principio prevede.

**La tabella in moli.** Sia $y$ il numero di moli di biossido che dimerizzano. All'equilibrio: tetrossido $0{,}200 + y/2$, biossido $0{,}0800 - y$, in cinque litri.

**L'equazione.**

$$3{,}20\times10^{-3} = \frac{[(0{,}0800-y)/5]^2}{(0{,}200+y/2)/5} = \frac{(0{,}0800-y)^2}{5\,(0{,}200+y/2)} ,$$

che dà $y = 0{,}0219$ moli.

**Il risultato.** All'equilibrio il recipiente contiene 0,211 moli di tetrossido e 0,0581 di biossido, in cinque litri: concentrazioni di 0,0422 e 0,0116 molari.

**I controlli.** Il quoziente ricalcolato vale $0{,}0116^2/0{,}0422 = 3{,}20\times10^{-3}$, cioè la costante. Il numero totale di moli è passato da 0,280 a 0,269, cioè è calato, come la compressione richiede.

**La lettura.** La concentrazione di biossido è passata da 0,00800 a 0,0116 molari: è aumentata, perché il volume si è dimezzato, e meno del doppio, perché una parte ha dimerizzato. Il principio dice che la perturbazione viene attenuata senza essere annullata, e il conto dice di quanto: il cinquantacinque per cento dell'aumento è stato riassorbito.

## Quando la pressione costa {#costa}

Su {{pianeta}} la compressione parte da {{patm|1}} bar, e questo cambia l'aritmetica delle decisioni.

Il lavoro di compressione isoterma di una mole vale $RT\ln(p_2/p_1)$, quindi dipende dal rapporto fra le pressioni invece che dalla loro differenza. Portare un gas da 44,1 a 120 bar richiede meno lavoro che portarlo da 1 a 3 bar, benché la differenza di pressione sia quasi quaranta volte maggiore.

| Da (bar) | A (bar) | Rapporto | Lavoro relativo |
|---|---|---|---|
| 1 | 3 | 3,0 | 1,10 |
| 1 | 120 | 120 | 4,79 |
| {{patm|1}} | 120 | 2,72 | 1,00 |
| {{patm|1}} | 400 | 9,07 | 2,20 |

La colonna del lavoro relativo è normalizzata sul caso dell'impianto. Un impianto terrestre che voglia centoventi bar spende quasi cinque volte quello che spende la stazione, e questo è il vantaggio che ha portato qui gli impianti in pressione.

Il vantaggio ha un limite. Il lavoro di compressione è una frazione del costo di un impianto in pressione, e il resto sta nei recipienti, la cui parete dipende dalla pressione assoluta invece che dal rapporto. Un reattore da centoventi bar costa lo stesso acciaio qui e sulla Terra.

## Domande {#esercizi}

::: esercizio Il verso della compressione [base]
In quale verso si sposta $\mathrm{PCl_5} \rightleftharpoons \mathrm{PCl_3} + \mathrm{Cl_2}$ se si dimezza il volume?
>>> soluzione
Verso i reagenti, cioè verso il pentacloruro, perché $\Delta n = +1$ e il sistema si sposta nel verso che riduce il numero di moli gassose.
:::

::: esercizio Il caso neutro [medio]
Perché la compressione non sposta l'equilibrio di $\mathrm{H_2} + \mathrm{I_2} \rightleftharpoons 2\,\mathrm{HI}$?
>>> soluzione
Perché $\Delta n = 0$: il quoziente si moltiplica per $f^0 = 1$, quindi resta uguale alla costante. Le velocità dei due versi aumentano entrambe e la composizione relativa resta quella.
:::

::: esercizio I due inerti [avanzato]
Spiega perché l'aggiunta di argon a volume costante e a pressione costante producono effetti opposti.
>>> soluzione
A volume costante le concentrazioni dei partecipanti restano invariate, quindi il quoziente non cambia e il sistema resta fermo. A pressione costante il volume aumenta, le concentrazioni diminuiscono e il sistema si sposta verso il maggior numero di moli, come in un'espansione.
:::

::: esercizio Il guadagno che rallenta [avanzato]
Dalla tabella, calcola il guadagno relativo di frazione di ammoniaca passando da 10 a 20 bar e da 200 a 400 bar, e spiega la differenza.
>>> soluzione
Da 10 a 20 bar la frazione passa da 2,5 a 4,7 per cento, quasi raddoppiando; da 200 a 400 passa da 27,4 a 38,9, cioè cresce del quarantadue per cento. Avvicinandosi alla conversione completa resta meno margine, quindi il rendimento della compressione diminuisce.
:::
