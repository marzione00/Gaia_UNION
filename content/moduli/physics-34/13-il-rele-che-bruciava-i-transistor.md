---
id: m13
titolo: Il relè che bruciava i transistor
sottotitolo: Caso nelle serre di Cava, dove la nuova scheda che comanda le elettrovalvole dell'irrigazione perde un transistor ogni poche settimane, sempre sulla stessa valvola, per capire come la bobina di un'elettrovalvola reagisce quando la sua corrente viene interrotta, quanta energia restituisce in quell'istante e perché un diodo di pochi centesimi risolve il problema rallentando un poco la valvola
tipo: caso
livello: applica
minuti: 35
luogo: sito:serre
concetti: induttanza e circuiti RL; energia del campo magnetico; legge di Lenz; legge di Faraday
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Induttanza e circuiti RL», «L'energia del campo magnetico» ed «Errori frequenti»
---
## Le valvole che si fermano {#valvole}

Le serre di Cava sono una fila di gallerie illuminate scavate sotto la piana, accanto a {{colonia}}, dove crescono ortaggi in vasche di soluzione nutritiva. L'acqua arriva alle vasche attraverso elettrovalvole: una bobina di filo di rame, avvolta attorno a un pistone di ferro, che quando è percorsa da corrente attira il pistone e apre il passaggio. Due mesi prima, Lorenza Zanotti, che cura gli impianti delle serre, ha sostituito la vecchia scheda di comando con una nuova, più compatta, che apre e chiude le valvole con transistor invece che con relè meccanici. Da allora, ogni poche settimane, un transistor della scheda si guasta, quasi sempre quello che comanda la valvola grande della vasca principale, e la vasca resta senz'acqua finché qualcuno non se ne accorge. Lorenza chiama Duccio Vannini, che arriva con Matilde Rovelli e un oscilloscopio.

## Gli indizi {#indizi}

Duccio raccoglie gli indizi. I transistor guasti sono quasi sempre quelli delle valvole grandi, che hanno bobine con molte spire e un nucleo di ferro grosso. Nella vecchia scheda ogni bobina aveva, saldato ai suoi capi, un piccolo componente nero con una striscia bianca; nella nuova scheda quel componente manca. Il transistor scelto per la nuova scheda sopporta al massimo 60 volt fra i suoi terminali. La valvola grande si apre e si chiude decine di volte al giorno.

## La misura {#misura}

Duccio collega l'oscilloscopio ai capi del transistor della valvola grande e fa aprire e chiudere la valvola. Quando il transistor si accende, la tensione ai suoi capi scende quasi a zero e la corrente nella bobina sale con calma, in qualche decina di millisecondi, fino a 0,30 ampere. Quando il transistor si spegne, sullo schermo compare un picco: la tensione ai capi del transistor schizza oltre i 60 volt e resta lì per qualche millisecondo, con il transistor che lascia passare corrente pur essendo spento. Matilde riconosce il fenomeno che ha studiato: la bobina si oppone all'interruzione della corrente.

## La causa {#causa}

La bobina della valvola ha un'induttanza di circa 0,8 henry e una resistenza di 80 ohm, alimentata a 24 volt. Quando il transistor si spegne, la corrente deve scendere a zero, e la bobina reagisce con una forza elettromotrice $-L\,dI/dt$ che tende a mantenerla. Se la corrente di 0,30 ampere dovesse spegnersi in un microsecondo, la tensione sarebbe di

$$L\frac{\Delta I}{\Delta t} = 0{,}8\times\frac{0{,}30}{10^{-6}}\ \text{V} \approx 2{,}4\times10^{5}\ \text{V}.$$

Nessun circuito arriva a tanto: la tensione sale finché qualcosa cede e lascia passare la corrente. Nella nuova scheda, a cedere è il transistor, che oltre i 60 volt entra in una conduzione forzata, detta valanga, e assorbe l'energia della bobina. Quell'energia vale

$$U = \tfrac12LI^2 = 0{,}5\times0{,}8\times0{,}30^2\ \text{J} \approx 0{,}036\ \text{J},$$

scaricata in pochi millisecondi in un frammento di silicio grande quanto un granello di sabbia. Un transistor sopravvive a qualche scarica di questo tipo, ma ogni volta si scalda e si degrada; dopo migliaia di chiusure si rompe. Le valvole piccole, con meno spire e meno energia, sopravvivono più a lungo.

## Il componente mancante {#diodo}

Il piccolo componente nero della vecchia scheda era un diodo, collegato ai capi della bobina in modo da non condurre quando la bobina è alimentata. Quando il transistor si spegne, la forza elettromotrice della bobina rovescia la tensione ai suoi capi, il diodo si apre, e la corrente trova una strada per continuare a circolare: dalla bobina al diodo e di nuovo alla bobina. La tensione ai capi del transistor resta di poco superiore ai 24 volt dell'alimentazione, e la corrente si spegne con la costante di tempo della bobina, $L/R = 0{,}8/80$, cioè 10 millisecondi. L'energia della bobina si dissipa nella resistenza del suo stesso filo, sotto forma di un po' di calore. Matilde osserva che il diodo, per la legge di Lenz, lascia alla corrente il tempo di spegnersi da sola, invece di costringerla a fermarsi di colpo.

## Il prezzo del diodo {#prezzo}

Lorenza chiede perché il progettista della nuova scheda abbia tolto il diodo. Duccio ipotizza una ragione: con il diodo la corrente si spegne in qualche decina di millisecondi, e la valvola si chiude con un leggero ritardo, perché il pistone resta attirato finché la corrente non cala abbastanza. Per una valvola d'irrigazione, un ritardo di qualche centesimo di secondo non conta nulla. Se servisse una chiusura più rapida, aggiunge Duccio, si potrebbe mettere in serie al diodo un componente che lascia salire la tensione fino a una soglia scelta, per esempio 30 volt oltre l'alimentazione, 54 volt in tutto ai capi del transistor, sotto il suo limite di 60: la corrente si spegnerebbe più in fretta, perché la tensione che la frena è più alta, e il transistor resterebbe al sicuro.

## Perché le vecchie schede resistevano {#vecchie}

Lorenza chiede come facessero a resistere i relè meccanici della vecchia scheda, che pure comandavano le stesse bobine. Duccio le spiega che anche fra i contatti di un relè, quando si aprono, la sovratensione della bobina fa saltare una piccola scintilla, che consuma un poco il metallo a ogni apertura. I contatti di un relè, però, sono pezzi di metallo spessi, che sopportano milioni di scintille prima di consumarsi; un transistor non ha questa riserva. Il diodo della vecchia scheda proteggeva soprattutto il contatto, e la nuova scheda, che ne aveva ancora più bisogno, lo ha perso.

## La conferma e il rimedio {#rimedio}

Duccio salda un diodo ai capi della bobina della valvola grande e ripete la misura. Il picco sullo schermo è sparito: la tensione ai capi del transistor sale a 25 volt e poi torna a 24 in modo dolce, mentre la corrente nella bobina cala come un'esponenziale con un tempo di circa 10 millisecondi. Lorenza fa montare un diodo su tutte le valvole delle serre e chiede al progettista di correggere lo schema della scheda. Dopo sei mesi, nessun transistor si è più guastato.

## Riassunto {#riassunto}

Una bobina percorsa da corrente immagazzina l'energia $\tfrac12LI^2$ e si oppone alle variazioni della corrente con la forza elettromotrice $-L\,dI/dt$. Se un transistor interrompe la corrente di colpo, la tensione sale finché qualcosa cede, e l'energia della bobina si scarica nel transistor, degradandolo a ogni chiusura. Un diodo ai capi della bobina offre alla corrente una strada per spegnersi con la costante di tempo $L/R$, limitando la tensione a poco più di quella di alimentazione. Il prezzo è un piccolo ritardo nella chiusura della valvola, che una soglia di tensione più alta può ridurre.

## Domande di controllo {#controllo}

::: esercizio L'energia della valvola piccola [base]
Una valvola piccola ha una bobina di 0,20 H percorsa da 0,15 A. Quanta energia immagazzina, rispetto alla valvola grande?
>>> soluzione
$U = 0{,}5\times0{,}20\times0{,}15^2 \approx 2{,}3\times10^{-3}$ J, circa sedici volte meno dei 0,036 J della valvola grande.
:::

::: esercizio Lo spegnimento con il diodo [medio]
Con il diodo, la corrente di 0,30 A nella bobina da 0,8 H e 80 Ω cala con la costante di tempo $L/R$. Dopo quanto tempo scende a 0,03 A?
>>> soluzione
$\tau = 0{,}8/80 = 0{,}010$ s; la corrente scende a un decimo dopo $\tau\ln10 \approx 0{,}023$ s.
:::

::: esercizio La soglia a 30 V [avanzato]
Se la corrente si spegne contro una tensione costante di 30 V oltre quella di alimentazione, cioè con $L\,dI/dt \approx -30$ V trascurando la resistenza, in quanto tempo si annulla partendo da 0,30 A? Confronta con il diodo semplice.
>>> soluzione
$\Delta t = L\,\Delta I/V = 0{,}8\times0{,}30/30 = 8{,}0\times10^{-3}$ s, circa 8 ms, contro una ventina di millisecondi con il solo diodo.
:::
