---
id: m07
titolo: Bernoulli dal lavoro
sottotitolo: Dimostrazione, scritta su un quaderno ai piedi dei pinnacoli di roccia dove il vento accelera fra le colonne, dell'equazione di Bernoulli a partire dal teorema dell'energia cinetica, con le sue ipotesi messe in fila e tre casi particolari che ne discendono
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:camini
concetti: equazione di Bernoulli; portata ed equazione di continuità; legge di Stevino; velocità di efflusso; effetto Venturi; limiti del fluido ideale
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafi «Fluidi: pressione, galleggiamento e moto ideale» e «Fluidi in moto: applicazioni dell'equazione di Bernoulli»; L. Euler, «Principes généraux du mouvement des fluides», Mémoires de l'Académie des sciences de Berlin 11 (1757)
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-dw: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*(12^2-8^2)
---
## Il vento fra le colonne {#vento}

I pinnacoli di roccia tenera a nord di {{colonia}}, ciascuno con il suo cappello di pietra più dura, sorgono così vicini che fra alcuni di essi passa a stento una persona. Quando il vento soffia dal mare, nei passaggi più stretti accelera e fischia, e la sabbia che solleva disegna sul terreno strisce più chiare. Lieke Vermeulen vi porta Jonah Petrakis con un anemometro: all'aperto il vento soffia a 8 metri al secondo, nel passaggio fra due colonne a 12.

L'accelerazione è la continuità all'opera: l'aria che arriva da una sezione larga deve passare per una sezione stretta, e corre più veloce. Ma che cosa spinge l'aria ad accelerare? Lieke apre il quaderno e propone a Jonah di dimostrare, con il teorema dell'energia cinetica, la relazione che lega velocità e pressione.

## Le ipotesi {#ipotesi}

La dimostrazione richiede quattro ipotesi, che Lieke scrive in cima alla pagina.

Il fluido è incomprimibile: la sua densità $\rho$ è la stessa ovunque. Per l'acqua è un'ottima approssimazione; per l'aria del vento fra i pinnacoli, che va molto più piano del suono, anche.

Il fluido è privo di viscosità: gli strati scorrono l'uno sull'altro senza attrito, e il lavoro delle forze interne di attrito è nullo.

Il moto è stazionario: in ogni punto la velocità e la pressione restano costanti nel tempo, anche se ogni particella di fluido cambia velocità spostandosi da un punto all'altro.

Il ragionamento segue un tubo di flusso, un fascio sottile di traiettorie che non si incrociano, e che le particelle non attraversano lateralmente.

## Il tratto di tubo {#tratto}

Si considera la porzione di fluido compresa, a un certo istante, fra due sezioni del tubo di flusso: la sezione 1, di area $A_1$, alla quota $z_1$, dove la pressione è $p_1$ e la velocità $v_1$; e la sezione 2, di area $A_2$, alla quota $z_2$, con pressione $p_2$ e velocità $v_2$. In un piccolo intervallo di tempo $\Delta t$, la porzione avanza: la sua faccia posteriore si sposta di $v_1 \Delta t$, quella anteriore di $v_2 \Delta t$.

Per la continuità, i volumi spazzati dalle due facce sono uguali:

$$A_1 v_1 \Delta t = A_2 v_2 \Delta t = \Delta V.$$

Ecco il passaggio decisivo. Poiché il moto è stazionario, il fluido compreso fra le due sezioni, nella parte comune alle due posizioni, ha sempre la stessa distribuzione di velocità e di quote. L'unico cambiamento, dopo $\Delta t$, è che un volumetto $\Delta V$ di massa $\rho \Delta V$ è sparito dalla zona della sezione 1 ed è comparso nella zona della sezione 2. Tutto va come se quel volumetto fosse stato trasportato da 1 a 2.

## Il lavoro e l'energia {#lavoro}

Sulla porzione agiscono tre tipi di forze. Il fluido che sta dietro la spinge in avanti con una forza $p_1 A_1$, che compie un lavoro $p_1 A_1 v_1 \Delta t = p_1 \Delta V$. Il fluido che sta davanti la frena con una forza $p_2 A_2$, che compie un lavoro negativo $-p_2 \Delta V$. Le pressioni sulle pareti laterali del tubo di flusso sono perpendicolari al moto e non compiono lavoro. La gravità compie il lavoro $-\rho \Delta V g (z_2 - z_1)$, negativo se il volumetto sale.

Per il teorema dell'energia cinetica, il lavoro totale è uguale alla variazione dell'energia cinetica, che riguarda soltanto il volumetto trasportato:

$$p_1 \Delta V - p_2 \Delta V - \rho \Delta V g (z_2 - z_1) = \tfrac12 \rho \Delta V (v_2^2 - v_1^2).$$

Dividendo per $\Delta V$ e raccogliendo i termini con lo stesso indice:

$$p_1 + \tfrac12 \rho v_1^2 + \rho g z_1 = p_2 + \tfrac12 \rho v_2^2 + \rho g z_2.$$

Le due sezioni sono arbitrarie, e quindi la somma è la stessa in ogni sezione del tubo di flusso. È l'equazione di Bernoulli. Leonhard Euler, nel 1757, la ricavò in una forma più generale dalle equazioni del moto dei fluidi che porta il suo nome; la dimostrazione con l'energia, più semplice, è vicina allo spirito della Hydrodynamica di Daniel Bernoulli.

## Tre casi particolari {#casi}

Il primo caso è il fluido fermo. Con $v_1 = v_2 = 0$ resta $p_1 + \rho g z_1 = p_2 + \rho g z_2$, la legge di Stevino: la statica è un caso particolare della dinamica.

Il secondo caso è il condotto orizzontale. Con $z_1 = z_2$ resta $p_1 - p_2 = \tfrac12 \rho (v_2^2 - v_1^2)$: dove il fluido accelera, la pressione cala. Fra i pinnacoli, con l'aria a {{ra|2}} kg/m³ che passa da 8 a 12 metri al secondo, la pressione nel passaggio è più bassa di circa {{dw|0}} pascal di quella all'aperto. È questa differenza a spingere l'aria in avanti nel tratto in cui accelera, all'ingresso del passaggio, e a frenarla all'uscita.

Il terzo caso è il serbatoio con un foro. Fra la superficie, ferma e alla pressione dell'aria, e il getto, che esce alla stessa pressione a una profondità $h$, resta $\rho g h = \tfrac12 \rho v^2$, cioè la legge di Torricelli, $v = \sqrt{2gh}$.

## Che cosa la dimostrazione esclude {#esclude}

Jonah rilegge le ipotesi e prova a immaginare che cosa accade quando cadono. Se il fluido è viscoso, le forze di attrito fra gli strati compiono un lavoro negativo, e la somma di Bernoulli diminuisce lungo il moto: è la perdita di carico delle condotte. Se una pompa o una turbina si trovano fra le due sezioni, fanno un lavoro che va aggiunto o tolto. Se il moto cambia nel tempo, come all'apertura improvvisa di un rubinetto, il fluido fra le due sezioni accumula o perde energia cinetica, e il bilancio non si chiude con le sole sezioni estreme. Se il fluido è comprimibile, parte del lavoro delle pressioni ne cambia il volume e la temperatura.

Infine, la somma è costante lungo un tubo di flusso, e in generale cambia da un tubo all'altro. Fra i pinnacoli, l'aria che ha strisciato sul terreno ha perso energia per attrito, e la sua somma di Bernoulli è più piccola di quella dell'aria che passa più in alto. Confrontare con l'equazione due punti su tubi diversi è l'errore più frequente nel suo uso.

## Domande di controllo {#controllo}

::: esercizio Le pareti che non lavorano [base]
Perché, nella dimostrazione, le forze di pressione sulle pareti laterali del tubo di flusso non compiono lavoro?
>>> soluzione
Perché sono perpendicolari alla parete, e il fluido scorre parallelo alla parete: forza e spostamento sono perpendicolari.
:::

::: esercizio Bernoulli in salita [medio]
L'acqua scorre in un tubo di sezione costante che sale di 5 metri. Come cambiano la velocità e la pressione fra il basso e l'alto, sul pianeta?
>>> soluzione
La velocità resta la stessa, per la continuità. La pressione diminuisce di $\rho g \Delta z = 1000 \times {{g|2}} \times 5 \approx 44$ kPa, come in un fluido fermo.
:::

::: esercizio L'energia per unità di volume [avanzato]
Mostra che ciascun termine dell'equazione di Bernoulli si misura in joule per metro cubo, e spiega perché la pressione può essere interpretata come un'energia per unità di volume.
>>> soluzione
Un pascal è un newton al metro quadrato, cioè un newton per metro diviso un metro cubo: un joule al metro cubo. Lo stesso vale per $\rho v^2$ e per $\rho g z$. La pressione è il lavoro che il fluido sovrastante compie per spingere avanti un volume unitario di fluido, come mostra il termine $p\,\Delta V$ della dimostrazione.
:::
