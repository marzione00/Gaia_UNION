---
id: m01
titolo: La corrente del borgo
sottotitolo: Capitolo di campo nel nodo di comando, dove gli strumenti mostrano l'energia che arriva dal reattore e dai campi solari, sulla corrente elettrica e sulla densità di corrente, sulla lentissima velocità di deriva degli elettroni, sulla legge di Ohm, sulla resistività e sulla sua dipendenza dalla temperatura, sulla potenza e sull'effetto Joule
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: corrente elettrica e densità di corrente; velocità di deriva; legge di Ohm e resistenza; resistività e sua dipendenza dalla temperatura; potenza ed effetto Joule
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafi «Corrente e conservazione locale della carica», «Resistenza e resistività» e «Potenza ed effetto Joule»
c-rc: 1.68*(1+0.0039*(Tc-20))
c-rp: 100*(1-rc/1.68)
---
## Il nodo di comando {#nodo}

Il nodo di comando di {{colonia}} è una sala circolare sotto la regolite, con le pareti coperte di schermi. Uno di essi mostra lo schema della rete: a sinistra il reattore, fra i camini di roccia a qualche chilometro dal borgo, e i campi solari distesi sulla pianura; a destra i moduli abitativi, le serre, l'impianto della regolite. Lungo le linee che li collegano scorrono numeri che cambiano di continuo. Aigerim Nurlanova, l'operatrice della rete, li legge come un medico legge il polso, e il primo giorno di Pietro Sartori al nodo gli chiede di indovinare che cosa misurino.

Pietro conosce già la tensione, la differenza di potenziale che spinge le cariche. Le colonne accanto alle tensioni sono segnate con la lettera A, ampere, e misurano un'altra grandezza: quanta carica attraversa ogni linea in un secondo.

## La corrente {#corrente}

La corrente elettrica attraverso una superficie, per esempio la sezione di un filo, è la quantità di carica che la attraversa per unità di tempo:

$$I = \frac{\Delta Q}{\Delta t}.$$

Si misura in ampere: un ampere è un coulomb al secondo. La linea principale del borgo, che in quel momento porta 40 ampere, vede passare ogni secondo 40 coulomb, cioè circa $2{,}5 \times 10^{20}$ elettroni. Per convenzione il verso della corrente è quello in cui si muoverebbero le cariche positive. Nei metalli si muovono gli elettroni, negativi, in verso opposto; per quasi tutti i conti il risultato è lo stesso, e la convenzione, nata prima della scoperta dell'elettrone, è rimasta.

Una corrente richiede un circuito chiuso. La carica si conserva, e quella che esce da un morsetto di un generatore deve rientrare dall'altro dopo aver percorso il circuito; dove il circuito si interrompe, la corrente si ferma.

## La densità di corrente {#densita}

La stessa corrente può passare in un filo sottile o in una sbarra grossa. Per descrivere come la corrente è distribuita nel materiale si usa la densità di corrente $\vec J$, un vettore diretto come il moto delle cariche positive e con modulo pari alla corrente per unità di superficie perpendicolare. In un filo uniforme $J = I/A$. Un filo da un millimetro quadrato che porta un ampere ha una densità di corrente di un milione di ampere per metro quadrato.

La densità di corrente si lega al moto delle cariche. Se in un materiale ci sono $n$ portatori di carica $q$ per unità di volume, e si muovono in media con velocità $\vec v_d$, allora

$$\vec J = nq\,\vec v_d.$$

## La lentezza degli elettroni {#deriva}

La velocità $\vec v_d$ si chiama velocità di deriva. Nel rame ogni atomo cede circa un elettrone libero, e gli elettroni di conduzione sono circa $8{,}5 \times 10^{28}$ per metro cubo. Per il filo da un millimetro quadrato con un ampere,

$$v_d = \frac{J}{ne} = \frac{10^6}{8{,}5 \times 10^{28} \cdot 1{,}602 \times 10^{-19}}\ \text{m/s} \approx 7 \times 10^{-5}\ \text{m/s},$$

meno di un decimo di millimetro al secondo. Pietro è incredulo: quando accende una luce, la lampada si illumina subito. La spiegazione è che il filo è già pieno di elettroni da un capo all'altro. Quando il circuito si chiude, il campo elettrico si stabilisce lungo tutto il filo quasi alla velocità della luce, e tutti gli elettroni cominciano a derivare insieme, come l'acqua di un tubo già pieno che esce dal rubinetto appena si apre la valvola. Ogni elettrone, intanto, si agita in tutte le direzioni a velocità enormi, e la deriva è soltanto un piccolo spostamento medio sovrapposto a quel moto disordinato.

## La legge di Ohm {#ohm}

Per molti materiali, a temperatura costante, la corrente è proporzionale alla differenza di potenziale applicata. Il rapporto fra le due è la resistenza:

$$R = \frac{V}{I}, \qquad V = RI.$$

La resistenza si misura in ohm, un volt per ampere. Un conduttore per cui $R$ resta la stessa al variare della tensione si dice ohmico, e la proporzionalità fra tensione e corrente è la legge di Ohm. È una legge dei materiali, valida per i metalli e molti altri conduttori in condizioni ordinarie; una lampadina a incandescenza, un diodo o un tubo a gas la violano, ciascuno a modo suo.

In forma locale la legge di Ohm lega la densità di corrente al campo elettrico nel materiale, $\vec J = \sigma\vec E$, dove $\sigma$ è la conducibilità.

## La resistività {#resistivita}

La resistenza di un filo dipende dal materiale e dalla forma. Un filo lungo il doppio oppone una resistenza doppia, perché è come due fili in fila; un filo con sezione doppia oppone una resistenza dimezzata, perché è come due fili affiancati. Per un filo uniforme di lunghezza $L$ e sezione $A$

$$R = \rho\,\frac{L}{A},$$

dove la [resistività](unit:physics-23#g-resistivita) $\rho = 1/\sigma$ caratterizza il materiale. Il rame, a 20 gradi, ha $\rho \approx 1{,}68 \times 10^{-8}$ Ω·m, l'alluminio circa $2{,}65 \times 10^{-8}$ Ω·m, il vetro e le plastiche valori miliardi di miliardi di volte maggiori. Un filo di rame lungo dieci metri con una sezione di 1,5 mm² ha una resistenza di circa un decimo di ohm.

Nei metalli la resistività cresce con la temperatura, perché il reticolo degli atomi vibra di più e ostacola di più il moto degli elettroni. In un intervallo moderato

$$\rho(T) \approx \rho_0\,[1 + \alpha\,(T - T_0)],$$

con $\alpha \approx 0{,}0039$ per grado per il rame. Alla temperatura media del pianeta, {{Tc|0}} gradi, la resistività del rame scende a circa {{rc|2}} × 10⁻⁸ Ω·m, il {{rp|0}}% in meno che a 20 gradi. Il freddo del pianeta, ostile in quasi tutto, aiuta almeno i cavi esterni.

## Amperometri e voltmetri {#strumenti}

Aigerim mostra a Pietro come si misurano le due grandezze sul banco di prova del nodo. Per misurare la corrente in un ramo bisogna farla passare attraverso lo strumento: l'amperometro si inserisce in serie, aprendo il circuito e richiudendolo attraverso i suoi morsetti. Perché la misura disturbi poco, la sua resistenza interna deve essere piccolissima, e un amperometro collegato per errore direttamente ai capi di un generatore lo cortocircuita, con una corrente che brucia il fusibile dello strumento. Per misurare una tensione, invece, il voltmetro si collega ai due punti di cui si vuole la differenza di potenziale, senza aprire il circuito: sta in parallelo al componente. La sua resistenza interna deve essere molto grande, in modo che sottragga al circuito una corrente trascurabile.

Pietro verifica la legge di Ohm su un resistore del banco: con 6,0 V ai capi l'amperometro segna 0,25 A, con 12,0 V 0,50 A, con 18,0 V 0,75 A. Il rapporto fra tensione e corrente resta 24 Ω in tutte e tre le misure, e il resistore è ohmico. Ripetendo la prova con la lampadina di una vecchia torcia, il rapporto cresce sensibilmente con la tensione: il filamento si scalda, e la sua resistenza aumenta.

::: esercizio Lo strumento sbagliato [base]
Perché un voltmetro inserito per errore in serie in un circuito fa quasi spegnere la lampadina che vi si trova?
>>> soluzione
La sua resistenza interna, molto grande, si somma a quella del circuito e riduce la corrente a valori minuscoli; il voltmetro misura allora quasi tutta la tensione del generatore.
:::

## Potenza ed effetto Joule {#joule}

Una carica $\Delta Q$ che attraversa un componente fra i cui capi c'è la tensione $V$ gli cede l'energia $V\,\Delta Q$. Dividendo per il tempo si ottiene la potenza:

$$P = VI.$$

Nel nodo di comando la linea principale porta 40 A a 400 V: il borgo sta ricevendo 16 kilowatt. In un resistore tutta l'energia ceduta dalle cariche diventa energia interna del materiale, che si scalda. È l'effetto Joule, e con la legge di Ohm la potenza si scrive anche

$$P = RI^2 = \frac{V^2}{R}.$$

Nelle stufe, nei bollitori e nei fili che riscaldano le tute pressurizzate l'effetto Joule è lo scopo; nei cavi è una perdita, che cresce con il quadrato della corrente. Per questo Aigerim tiene d'occhio la colonna delle correnti più di quella delle tensioni: una linea che porta il doppio della corrente scalda quattro volte di più.

## Le tute riscaldate {#tute}

Pietro chiede quanto consumi il riscaldamento di una tuta. Il circuito di una tuta è alimentato a 24 V da una batteria sulla schiena, e i fili riscaldanti cuciti nell'imbottitura hanno in tutto una resistenza di 12 Ω. La corrente vale $24/12 = 2$ A, la potenza $24 \cdot 2 = 48$ W. In un turno di sei ore la tuta consuma circa 1 MJ, poco meno di 0,3 kWh: un'energia che la batteria deve contenere oltre a quella per la ventilazione e la radio. A {{Tc|0}} gradi, con l'aria sottile che toglie poco calore per convezione, quei 48 watt bastano a tenere calde le mani e i piedi, che sono i punti più esposti.

## Riassunto {#riassunto}

La corrente è la carica che attraversa una sezione per unità di tempo e si misura in ampere; la densità di corrente è la corrente per unità di superficie e vale $nqv_d$. Gli elettroni di un filo derivano con velocità minuscole, frazioni di millimetro al secondo, mentre il segnale si propaga quasi alla velocità della luce. Per i conduttori ohmici la tensione è proporzionale alla corrente, $V = RI$, e la resistenza di un filo vale $\rho L/A$; la resistività dei metalli cresce con la temperatura. La potenza ceduta a un componente è $VI$, e in un resistore diventa calore con la potenza $RI^2$.

## Domande di controllo {#controllo}

::: esercizio La carica di un'ora [base]
Quanta carica passa in un'ora in un filo che porta 2,5 A?
>>> soluzione
$Q = It = 2{,}5 \cdot 3600 = 9000$ C.
:::

::: esercizio Il filo più lungo [base]
Un filo ha una resistenza di 4 Ω. Quanto vale la resistenza di un filo dello stesso materiale lungo il triplo e con sezione doppia?
>>> soluzione
$R = 4 \cdot 3/2 = 6$ Ω.
:::

::: esercizio La deriva nel filo grosso [medio]
Con la stessa corrente di un ampere, quale velocità di deriva hanno gli elettroni in un filo di rame da 4 mm²?
>>> soluzione
La densità di corrente è quattro volte minore, e così la velocità di deriva: circa $1{,}8 \times 10^{-5}$ m/s.
:::

::: esercizio La stufa a metà tensione [medio]
Una stufa da 2000 W a 230 V viene alimentata, per errore, a 115 V. Quale potenza sviluppa, supponendo costante la resistenza?
>>> soluzione
$P = V^2/R$: dimezzando la tensione la potenza si riduce a un quarto, 500 W.
:::
