---
id: m07
titolo: Perché proprio sei kiloelettronvolt
sottotitolo: Dimostrazione svolta nell'ufficio delle serre, su un tavolo ingombro di registri delle stagioni, per ricavare con il calcolo la posizione e la larghezza del picco di Gamow, spiegare perché la catena protone-protone cresce come la quarta potenza della temperatura e il ciclo del carbonio come la diciassettesima, e da dove venga la regola sulla durata delle stelle
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:serre
concetti: picco di Gamow; ciclo CNO; massa, luminosità e durata delle stelle
fonti: Libro della galassia, capitolo «Energia dal nucleo: fusione nelle stelle», paragrafi «La fusione termonucleare», «Il ciclo CNO», «Massa, luminosità e durata delle stelle» e «Un'esperienza: il picco di Gamow in un foglio di calcolo»
c-yd: year
---
## Un tavolo fra le serre {#serre}

Nelle serre di Lodu nove coltivatori producono il cibo di {{colonia}}. Un anno del pianeta dura {{yd|0}} giorni terrestri, e le serre seguono stagioni proprie, annotate in grandi registri. Rosmunda Casalegno, che le dirige, ha prestato il suo tavolo a Eleonora Bassignana e ad Albertina Quaglieri. Albertina ha trovato con il foglio di calcolo il picco di Gamow a 6 keV e ha visto la somma dei contributi crescere del 65% per un aumento del 10% della temperatura; ora vuole sapere da dove vengano quei numeri, senza foglio di calcolo. Eleonora propone di ricavarli con il calcolo, in quattro passi.

## La posizione del picco {#posizione}

Il contributo di ogni energia al ritmo delle reazioni è proporzionale al prodotto dei due fattori, quello termico e quello del tunnel:
$$f(E)=e^{-E/kT}\,e^{-\sqrt{E_G/E}}=e^{-g(E)},\qquad g(E)=\frac{E}{kT}+\sqrt{\frac{E_G}{E}}.$$
Il massimo di $f$ corrisponde al minimo di $g$. Derivando,
$$g'(E)=\frac1{kT}-\frac12\sqrt{E_G}\,E^{-3/2}=0\quad\Rightarrow\quad E_0^{3/2}=\frac{kT}{2}\sqrt{E_G},$$
e, elevando alla potenza due terzi,
$$E_0=\left(\frac{E_G\,(kT)^2}{4}\right)^{1/3}.$$
Il picco cresce come la potenza due terzi della temperatura e come la radice cubica dell'energia di Gamow, che a sua volta cresce con il quadrato del prodotto delle cariche. Con $E_G=493$ keV e $kT=1{,}353$ keV si ottengono 6,1 keV: Albertina riconosce il numero del foglio di calcolo.

## La larghezza del picco {#larghezza}

Vicino al minimo, $g$ si approssima con una parabola: $g(E)\approx g(E_0)+\tfrac12g''(E_0)(E-E_0)^2$. La derivata seconda vale $g''(E)=\tfrac34\sqrt{E_G}\,E^{-5/2}$, e usando la relazione trovata per $E_0$ si semplifica in $g''(E_0)=3/(2E_0\,kT)$. Il picco è quindi una curva a campana, e la distanza fra i due punti in cui il valore scende a $1/e$ del massimo vale
$$\Delta=4\sqrt{\frac{E_0\,kT}{3}}.$$
Nel Sole $\Delta\approx4\sqrt{6{,}1\times1{,}353/3}\approx6{,}6$ keV: le reazioni avvengono quasi tutte fra 3 e 9 keV. Albertina osserva che la finestra è larga quanto la sua posizione, ed Eleonora conferma: è stretta rispetto alle energie possibili, ma non è una riga sottile.

## La sensibilità alla temperatura {#sensibilita}

Il terzo passo spiega le potenze. Nel minimo, usando ancora la relazione per $E_0$, si trova $g(E_0)=3E_0/kT$. Il ritmo delle reazioni è dominato dal fattore $e^{-3E_0/kT}$, moltiplicato per la larghezza del picco e per altri fattori che variano lentamente. Chiamiamo $\tau=3E_0/kT$. Poiché $E_0$ cresce come $T^{2/3}$, $\tau$ decresce come $T^{-1/3}$. Derivando il logaritmo del ritmo rispetto al logaritmo della temperatura, e tenendo conto della larghezza e dei fattori lenti, si ottiene l'esponente efficace
$$\nu=\frac{d\ln r}{d\ln T}\approx\frac{\tau-2}{3}.$$
Il ritmo cresce quindi come $T^\nu$. Per due protoni nel Sole $\tau=3\times6{,}1/1{,}353\approx13{,}5$, e $\nu\approx3{,}8$: la quarta potenza della temperatura. Per un protone e un nucleo di carbonio-12, con il picco a circa 25 keV, $\tau\approx55$ e $\nu\approx17{,}6$: la diciassettesima potenza. Le due regole, che il libro riporta come risultati, nascono dalla stessa formula, con cariche diverse.

Albertina controlla con il foglio di calcolo: un aumento del 10% della temperatura dava il 65% in più per i protoni e un fattore sei per il carbonio. Con le potenze, $1{,}1^{3{,}8}\approx1{,}44$ e $1{,}1^{17{,}6}\approx5{,}4$. Eleonora spiega la differenza: il foglio usa soltanto l'esponenziale dell'energia, mentre la distribuzione termica completa contiene anche un fattore lento, che diminuisce come la potenza tre mezzi della temperatura. Per un aumento del 10% quel fattore vale 0,87, e 1,65 per 0,87 dà circa 1,43: le due strade concordano.

## La regola della durata {#durata}

L'ultimo passo riguarda la vita delle stelle. Una stella sulla sequenza principale ha un combustibile proporzionale alla sua massa $M$ e lo consuma con un ritmo proporzionale alla sua luminosità $L$. La durata è quindi proporzionale a $M/L$. Se la luminosità cresce come $M^\alpha$, la durata scala come
$$t\propto\frac{M}{M^\alpha}=M^{1-\alpha},$$
e con $\alpha\approx3{,}5$ come $M^{-2{,}5}$. Eleonora aggiunge perché la luminosità cresce così in fretta. In una stella più massiccia la gravità comprime di più il gas, e per sostenerlo servono una pressione e una temperatura centrale maggiori; le reazioni, che crescono come la quarta o la diciassettesima potenza della temperatura, accelerano molto più di quanto cresca il combustibile. Il valore esatto di $\alpha$ dipende dal modo in cui l'energia attraversa la stella, e va da circa 3 a circa 4,5 nelle diverse fasce di massa.

Rosmunda, che ha ascoltato l'ultima parte, chiede che cosa c'entri tutto questo con le serre. Eleonora risponde con un esempio: le lampade delle serre sono tarate sulla luce della stella, e la stella resterà quasi la stessa per qualche miliardo di anni. Per i registri delle stagioni è una notizia rassicurante.

## Il Sole che si scalda invecchiando {#invecchiamento}

Rosmunda chiede se la stella resterà davvero uguale per miliardi di anni. Eleonora risponde con un risultato che discende proprio dalla sensibilità alla temperatura. Mentre il nucleo trasforma l'idrogeno in elio, il numero di particelle del gas diminuisce: quattro protoni e quattro elettroni diventano un nucleo d'elio e due elettroni. Con meno particelle, il gas sostiene il peso della stella soltanto se il nucleo si contrae un poco e si scalda; e un nucleo più caldo brucia più in fretta. Per questo una stella sulla sequenza principale diventa lentamente più luminosa. I modelli dicono che il Sole, appena nato, brillava circa il 70% di quanto brilla oggi, e che fra un miliardo di anni sarà circa il 10% più luminoso. Per la Terra questo significa un clima che, a parità di atmosfera, si scalderebbe lentamente.

Per la stella del sistema vale lo stesso. Rosmunda annota che, per le serre, il cambiamento è impercettibile: la luminosità cresce di circa un centesimo ogni cento milioni di anni, e in un secolo di qualche parte su cento milioni.

## Da dove viene l'energia di Gamow {#eg}

Albertina chiede da dove venga il numero 493 keV. Eleonora lo ricava dalla meccanica quantistica del tunnel. Per due nuclei di cariche $Z_1e$ e $Z_2e$, con massa ridotta $\mu$, l'energia di Gamow vale
$$E_G=2\mu c^2\,(\pi\alpha Z_1Z_2)^2,$$
dove $\alpha\approx1/137$ è la costante di struttura fine. Per due protoni la massa ridotta è metà della massa del protone, e $\mu c^2\approx469$ MeV; con $Z_1=Z_2=1$ si ottiene $E_G\approx938\times(3{,}14/137)^2\approx0{,}49$ MeV. La formula spiega subito perché i nuclei più carichi sono così difficili da fondere: l'energia di Gamow cresce con il quadrato del prodotto delle cariche e con la massa.

Per due nuclei di elio-3, il terzo passo della catena, le cariche sono entrambe 2 e la massa ridotta vale 1,5 unità di massa atomica. L'energia di Gamow sale a circa 23,5 MeV e il picco, nel nucleo del Sole, a circa 22 keV. Eleonora ricorda che è proprio a energie di questo ordine che l'esperimento LUNA, sotto il Gran Sasso, ha misurato quella reazione: il calcolo dice dove cercare, e la misura sotterranea conferma.

## Domande di controllo {#controllo}

::: esercizio Il picco più caldo [base]
Di quale fattore si sposta il picco di Gamow se la temperatura raddoppia?
>>> soluzione
$E_0$ cresce come $T^{2/3}$: il picco si sposta di un fattore $2^{2/3}\approx1{,}59$.
:::

::: esercizio La larghezza [medio]
Calcolate la larghezza $\Delta$ del picco di Gamow per un protone e un nucleo di carbonio-12 nel nucleo del Sole, con $E_0=24{,}7$ keV e $kT=1{,}353$ keV.
>>> soluzione
$\Delta=4\sqrt{24{,}7\times1{,}353/3}\approx4\sqrt{11{,}1}\approx13{,}3$ keV.
:::

::: esercizio L'esponente [avanzato]
Con $E_0=24{,}7$ keV e $kT=1{,}353$ keV, calcolate $\tau$ e l'esponente $\nu=(\tau-2)/3$ per la reazione fra un protone e un carbonio-12.
>>> soluzione
$\tau=3\times24{,}7/1{,}353\approx54{,}8$ e $\nu\approx(54{,}8-2)/3\approx17{,}6$.
:::

::: esercizio L'energia di Gamow del carbonio [avanzato]
Calcolate l'energia di Gamow per un protone e un nucleo di carbonio-12, con massa ridotta $\mu=12/13$ u e $1\ \text{u}=931{,}5$ MeV$/c^2$.
>>> soluzione
$\mu c^2\approx860$ MeV, e $E_G=2\times860\times(3{,}14\times6/137)^2\approx1720\times0{,}0189\approx32{,}6$ MeV.
:::
