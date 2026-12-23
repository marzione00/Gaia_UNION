---
id: m08
titolo: Scaldare quanto basta
sottotitolo: Un dialogo al campo di una spedizione su {{pianeta}} fra il responsabile dell'energia e una chimica che deve far reagire un campione sul posto: quanta energia costa portare un reattorino a quarantotto gradi, quanto si guadagna in tempo, e il punto in cui conviene fermarsi
tipo: dialogo
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: equazione di Arrhenius; confronto fra due temperature; energia di attivazione; regola dei dieci gradi; ordini di grandezza
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17D; ASHRAE Handbook, Fundamentals, 2021, capitolo 18; K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitolo 4; Libro della galassia, capitolo «Temperatura e attivazione», sezione «Confrontare due temperature»
c-tc: Tc
---
## La scena {#scena}

Il campo della spedizione è un modulo rigido ancorato alla roccia, a tre giorni di rover da {{colonia}}. La squadra deve analizzare sul posto i campioni di una vena minerale, e l'analisi richiede una reazione che a venti gradi dura due ore. Fuori ci sono {{tc|0}} gradi. Chiara, chimica della squadra, parla con Bakary Traoré, che dalla colonia tiene il conto dell'energia.

## Il dialogo {#dialogo}

**Chiara.** Ho il reattorino da due litri e il suo riscaldatore. La reazione ha un'energia di attivazione di 68 kilojoule per mole. A quale temperatura la faccio?

**Bakary.** Dimmi prima quanto tempo hai.

**Chiara.** Vorrei finire un campione all'ora, e ne ho dodici.

**Bakary.** Allora ti serve un fattore due rispetto alle due ore di riferimento. Quanto devi salire?

**Chiara.** $\ln 2 = (68\,000/8{,}314)(1/293 - 1/T)$, da cui $1/T = 1/293 - 8{,}47 \times 10^{-5}$, cioè $T = 300$ kelvin, sette gradi sopra.

**Bakary.** Sette gradi sopra la temperatura della cabina. Costa quasi nulla: il reattorino e il suo contenuto sono tre chilogrammi equivalenti d'acqua, e scaldarli di sette gradi richiede ottantotto kilojoule, più le perdite.

**Chiara.** E se volessi finire in dieci minuti?

**Bakary.** Fattore dodici. Rifai il conto.

**Chiara.** $\ln 12 = 2{,}48$, quindi $1/T = 1/293 - 3{,}04 \times 10^{-4}$, cioè $T = 322$ kelvin: quarantotto gradi, ventotto sopra la cabina.

**Bakary.** Che in energia sono circa 350 kilojoule per il riscaldamento, più le perdite, che a ventotto gradi di differenza diventano serie. Dodici campioni, forse sei megajoule in tutto. Hai un generatore da ottocento watt: due ore di generatore.

**Chiara.** Quindi posso.

**Bakary.** Puoi, e guarda il bilancio complessivo. Scaldando poco finisci in dodici ore e spendi poco; scaldando molto finisci in due ore e spendi sei megajoule. La domanda è che cosa vale di più, dieci ore di tempo o sei megajoule.

## Il punto di convenienza {#convenienza}

**Chiara.** C'è una temperatura ottimale?

**Bakary.** Dipende da che cosa paghi. L'energia per scaldare cresce in modo lineare con la differenza di temperatura, e le perdite anche; il tempo cala in modo esponenziale. All'inizio, quindi, conviene sempre scaldare: pochi gradi comprano molto tempo. Poi il guadagno di tempo si assottiglia, perché a ogni grado in più il tempo cala di una frazione sempre uguale di un tempo sempre più piccolo.

**Chiara.** Quindi il guadagno assoluto cala, mentre il costo per grado resta.

**Bakary.** Esatto. Il punto di convenienza sta dove il tempo risparmiato da un grado in più vale quanto l'energia di quel grado. Nel tuo caso, con un generatore che hai già e dodici campioni da fare prima di sera, scalda a quarantotto gradi e chiudi la questione.

## Il margine di sicurezza {#sicurezza}

**Chiara.** Un'ultima cosa. Il reattorino arriva a novanta gradi. Perché non andare al massimo?

**Bakary.** Tre ragioni. La prima è la selettività: a temperature alte si accelerano anche le reazioni secondarie, spesso più di quella che ti interessa, perché hanno barriere maggiori. Rischi un'analisi sporca.

**Chiara.** La seconda?

**Bakary.** L'evaporazione del solvente, che a novanta gradi in un reattorino da campo ti cambia le concentrazioni mentre misuri.

**Chiara.** E la terza?

**Bakary.** Il consumo. Le perdite crescono con la differenza di temperatura, e fuori ci sono {{tc|0}} gradi: ogni grado in più si paga in tutti i minuti della reazione, in un modulo isolato come il nostro.

**Chiara.** Allora quarantotto.

**Bakary.** Quarantotto, e scrivi la temperatura effettiva accanto a ogni risultato. Un'analisi senza la temperatura, in cinetica, è mezza analisi.

## Il conto finale {#finale}

| Scelta | Temperatura | Tempo per campione | Energia per dodici |
|---|---|---|---|
| nessun riscaldamento | 20 °C | 2 h | 0 |
| minimo | 27 °C | 1 h | circa 1,5 MJ |
| scelto | 48 °C | 10 min | circa 6 MJ |
| massimo | 90 °C | meno di 1 min | oltre 20 MJ, con rischi |

Chiara annota nel quaderno delle temperature la frase che Bakary ripete a ogni spedizione: scaldare è il modo più caro e più sicuro di accelerare una reazione, e conviene usarlo con la stessa misura con cui si usa il combustibile.

## Il conto dell'intera spedizione {#intera}

**Chiara.** Faccio un ultimo conto per il rapporto. Dodici campioni a dieci minuti sono due ore di lavoro, contro le ventiquattro ore senza riscaldamento. Che cosa significa per la spedizione?

**Bakary.** Significa che puoi analizzare sul posto invece di riportare i campioni. Pesa la differenza.

**Chiara.** Dodici campioni sigillati sono otto chilogrammi, più le custodie. E tornerebbero in colonia dopo nove giorni, con il rischio che qualcosa si alteri nel frattempo.

**Bakary.** E i sei megajoule che spendi?

**Chiara.** Il generatore li fa in due ore, e il combustibile che serve pesa meno di mezzo chilogrammo.

**Bakary.** Quindi l'analisi sul posto costa mezzo chilogrammo e ne risparmia otto, e ti dà i risultati nove giorni prima. È il genere di conto che la cinetica permette di fare, e che senza l'equazione di Arrhenius resterebbe un'opinione.

**Chiara.** Una domanda, però. Se analizzo sul posto e un risultato è strano, come faccio a ripetere l'analisi in colonia?

**Bakary.** Per quello si tiene un'aliquota di ogni campione, piccola, al freddo. Analizzi tutto sul posto e riporti un decimo di ciascuno: meno di un chilogrammo invece di otto, e la possibilità di controllare.

**Chiara.** Lo metto nel piano.

## Domande {#esercizi}

::: esercizio La temperatura per un fattore dieci [medio]
Con $E_a = 68$ kilojoule per mole, a quale temperatura la reazione va dieci volte più in fretta che a 293 kelvin?
>>> soluzione
$\ln 10 = 2{,}30 = (68\,000/8{,}314)(1/293 - 1/T)$, da cui $1/T = 3{,}131 \times 10^{-3}$ e $T = 319$ kelvin, cioè 46 gradi.
:::

::: esercizio Il costo del riscaldamento [medio]
Quanta energia serve per portare tre chilogrammi equivalenti d'acqua da 20 a 48 gradi, trascurando le perdite?
>>> soluzione
$3000 \times 4{,}186 \times 28 \approx 3{,}5 \times 10^5$ joule, cioè 350 kilojoule.
:::

::: esercizio L'analisi sul posto [medio]
Analizzare dodici campioni sul posto costa sei megajoule e mezzo chilogrammo di combustibile; riportarli costa otto chilogrammi di massa. A parità di tutto il resto, quale conviene, e che cosa cambierebbe la risposta?
>>> soluzione
Conviene analizzare sul posto, per massa e per tempo. La risposta cambierebbe se l'analisi richiedesse strumenti troppo pesanti da portare, o se i campioni fossero stabili e il rover avesse spazio in abbondanza.
:::
