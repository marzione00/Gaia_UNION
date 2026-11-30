---
id: m01
titolo: Il cannone della saldatrice
sottotitolo: Capitolo di campo nell'officina degli scafi, dove una saldatrice a fascio elettronico unisce le lamiere dei blocchi abitativi, sul lavoro che il campo compie su una carica, sulla forza conservativa e sull'energia potenziale, sul potenziale e la differenza di potenziale, sul potenziale di una carica puntiforme e sull'elettronvolt
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: lavoro del campo e forza conservativa; energia potenziale elettrica; potenziale e differenza di potenziale; potenziale di cariche puntiformi; elettronvolt
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafi «Lavoro del campo ed energia potenziale» e «L'elettronvolt»
c-mg: g
c-el: 9.109e-31*g/1.602e-19*1e11
---
## L'officina degli scafi {#officina}

Ogni blocco abitativo di {{colonia}} è uno scafo d'acciaio che deve reggere, giorno e notte, una differenza di pressione di dieci bar fra l'aria del pianeta e l'aria respirabile dell'interno. Le lamiere di uno scafo hanno uno spessore di diversi centimetri, e le saldature sono il loro punto debole. Per questo l'officina della colonia possiede una saldatrice a fascio elettronico: una camera a vuoto lunga quanto un rover, dentro la quale un fascio di elettroni fonde il metallo lungo il giunto con una precisione di frazioni di millimetro.

Elisa Lombardi, la prima volta che entra nell'officina, si ferma davanti al pannello della macchina. Una scritta gialla avverte: tensione di accelerazione 60 kV. Nkechi Eze, l'ingegnera dell'energia che alimenta la saldatrice, le spiega che quel numero dice quanta energia riceve ciascun elettrone nel suo viaggio dal catodo al pezzo da saldare. Per capirlo bisogna partire dal lavoro che un campo elettrico compie su una carica.

## Il lavoro del campo {#lavoro}

Nel cannone della saldatrice un filamento caldo, il catodo, libera elettroni, e un elettrodo forato, l'anodo, li attira verso di sé. Fra i due si stabilisce un campo elettrico intenso, che in prima approssimazione si può considerare uniforme. Su una carica $q$ il campo esercita la forza $\vec F = q\vec E$; se la carica si sposta di un tratto $d$ nel verso della forza, il campo compie il lavoro

$$W = qEd.$$

La situazione ricorda da vicino la caduta di un corpo. Sul pianeta un sasso di un chilogrammo che cade da un metro riceve dalla gravità un lavoro di {{mg|1}} joule, pari al suo peso per l'altezza. Il campo elettrico uniforme fa con le cariche quello che il campo gravitazionale fa con le masse: le spinge in una direzione fissa, con una forza che dipende dalla carica come il peso dipende dalla massa.

Nel cannone il peso degli elettroni conta pochissimo. Per tenere sospeso un elettrone contro la gravità del pianeta basterebbe un campo di circa {{el|1}} × 10⁻¹¹ volt al metro, mentre il campo del cannone è di milioni di volt al metro: la forza elettrica supera il peso di circa sedici ordini di grandezza.

## Una forza conservativa {#conservativa}

Il lavoro del peso ha una proprietà notevole: dipende soltanto dalle quote di partenza e di arrivo, qualunque sia la strada seguita. Un sasso che scende da una cengia per un sentiero tortuoso riceve lo stesso lavoro di un sasso che cade in verticale dalla stessa altezza. Lungo un percorso chiuso, che torna al punto di partenza, il lavoro totale è nullo.

La forza elettrostatica gode della stessa proprietà. Per una carica puntiforme si verifica direttamente: il campo è radiale, e soltanto gli spostamenti lungo il raggio producono lavoro, mentre quelli lungo una circonferenza ne producono zero. Qualunque percorso si può scomporre in pezzetti radiali e pezzetti circolari, e la somma dei pezzetti radiali dipende soltanto dalla distanza iniziale e da quella finale. Per sovrapposizione il risultato vale per qualunque distribuzione di cariche ferme. Una forza con questa proprietà si dice conservativa.

A ogni forza conservativa si può associare un'energia potenziale. Si definisce la variazione dell'energia potenziale come l'opposto del lavoro della forza:

$$\Delta U = -W.$$

Quando il campo compie un lavoro positivo, l'energia potenziale diminuisce, e se sulla carica non agiscono altre forze l'energia perduta diventa energia cinetica. L'elettrone che vola dal catodo all'anodo scende lungo una specie di pendio elettrico e accelera, come il sasso che rotola lungo il sentiero.

## Dall'energia al potenziale {#potenziale}

L'energia potenziale di una carica in un campo è proporzionale alla carica stessa: una carica doppia, nello stesso punto, ha un'energia doppia. Conviene allora dividere per la carica e definire una grandezza che dipende soltanto dal campo e dal punto, il [potenziale elettrico](unit:physics-22#g-lavoro):

$$V = \frac{U}{q}, \qquad \Delta V = V_B - V_A = \frac{\Delta U}{q}.$$

Il potenziale si misura in volt: un volt è un joule per coulomb. Fra due punti a potenziale diverso c'è una differenza di potenziale, detta anche tensione, ed è questa la grandezza scritta sul pannello della saldatrice. In un campo uniforme, spostandosi di $d$ lungo le linee di campo, il potenziale diminuisce di

$$\Delta V = -Ed.$$

Ne segue che il campo elettrico si può misurare in volt al metro, un'unità equivalente al newton per coulomb usato finora. Un campo di un milione di volt al metro fa scendere il potenziale di un volt per ogni micrometro percorso nel verso delle linee di campo.

Il campo punta sempre verso i potenziali più bassi. Una carica positiva lasciata libera si muove dunque verso potenziali minori, perdendo energia potenziale; una carica negativa, come l'elettrone, si muove verso potenziali maggiori, e anche lei perde energia potenziale, perché per lei $U = qV$ con $q$ negativo. Per questo, nel cannone, l'anodo che attira gli elettroni sta a un potenziale più alto del catodo di sessantamila volt.

## Quanto corre un elettrone {#elettrone}

Un elettrone che parte quasi fermo dal catodo e attraversa una differenza di potenziale di 60 kV riceve dal campo un lavoro

$$W = e\,\Delta V = 1{,}602 \times 10^{-19}\ \text{C} \cdot 6{,}0 \times 10^{4}\ \text{V} \approx 9{,}6 \times 10^{-15}\ \text{J}.$$

Se tutta questa energia diventa energia cinetica, la meccanica classica dà la velocità

$$v = \sqrt{\frac{2e\,\Delta V}{m_e}} \approx 1{,}45 \times 10^{8}\ \text{m/s},$$

quasi metà della velocità della luce. A velocità simili la formula classica comincia a sbagliare, e la relatività dà un valore un poco minore, circa $1{,}34 \times 10^8$ m/s. Per l'esempio del libro, un elettrone accelerato da un kilovolt, la correzione è invece trascurabile.

## Una nuova unità d'energia {#ev}

I joule sono scomodi per misurare l'energia di un singolo elettrone. Nella fisica atomica si usa un'unità più adatta, l'[elettronvolt](unit:physics-22#g-elettronvolt): l'energia che acquista una carica elementare attraversando una differenza di potenziale di un volt,

$$1\ \text{eV} = 1{,}602\,176\,634 \times 10^{-19}\ \text{J}.$$

Il valore è esatto, perché dal 2019 la carica elementare è fissata per definizione. Con questa unità il conto del cannone diventa immediato: ogni elettrone arriva sul pezzo con 60 keV, sessantamila elettronvolt. Un legame chimico vale qualche elettronvolt, un fotone di luce visibile fra circa 1,7 e 3,3. Gli elettroni che producono le aurore del pianeta, piovendo nell'alta atmosfera lungo le linee del campo magnetico, hanno energie di qualche migliaio di elettronvolt, cioè qualche keV.

## Il potenziale di una carica puntiforme {#puntiforme}

Il campo del cannone è quasi uniforme, ma intorno a una carica isolata il campo diminuisce con il quadrato della distanza. Sommando il lavoro lungo il raggio si trova che una carica puntiforme $Q$ crea intorno a sé il potenziale

$$V(r) = k\,\frac{Q}{r},$$

con il valore zero fissato a distanza infinita. Il potenziale cala come $1/r$, più lentamente del campo. Due cariche $q_1$ e $q_2$ a distanza $r$ hanno l'energia potenziale

$$U = k\,\frac{q_1 q_2}{r},$$

positiva se le cariche hanno lo stesso segno e si respingono, negativa se si attraggono. Un'energia negativa significa che per separare le cariche fino a distanza infinita occorre fornire lavoro dall'esterno.

Nkechi mostra a Elisa il terminale d'alta tensione di un banco di prova, una sfera d'acciaio lucido del raggio di dieci centimetri. Portata a 60 kV, la sfera porta una carica $Q = Vr/k \approx 0{,}67$ µC, e sulla sua superficie il campo vale $V/r = 6 \times 10^5$ V/m. Sulla Terra un campo di quell'ordine sarebbe già un quinto del valore che fa scoccare scintille nell'aria; nell'aria densa del pianeta, come si vedrà, il margine è molto più ampio.

## Lo zero è una scelta {#riferimento}

Le misure di tensione riguardano sempre differenze di potenziale. Il valore del potenziale in un singolo punto dipende da dove si sceglie lo zero, come la quota di una montagna dipende dal livello da cui la si misura. Per una carica isolata è comodo porre lo zero all'infinito; nei circuiti e negli impianti si sceglie invece il suolo, la terra, a cui sono collegate le carcasse metalliche delle macchine. Lo scafo di ogni blocco di {{colonia}} è collegato al basalto dell'altopiano da conduttori di rame, e tutte le tensioni della città si misurano rispetto a quel riferimento.

## Il fascio sulla lamiera {#lamiera}

Nella saldatrice il fascio porta una corrente di circa 50 milliampere. Ogni secondo arrivano sulla lamiera $0{,}050/1{,}602 \times 10^{-19} \approx 3 \times 10^{17}$ elettroni, ciascuno con 60 keV, per una potenza di $60\,000\ \text{V} \cdot 0{,}050\ \text{A} = 3$ kW concentrata in una macchia di qualche decimo di millimetro. L'acciaio fonde e il fascio scava un sottile canale di metallo liquido che si richiude dietro di lui.

Gli elettroni che frenano bruscamente nel metallo emettono anche raggi X, e per questo la camera della saldatrice ha pareti spesse e finestre di vetro al piombo. L'energia dei fotoni X prodotti arriva fino a quella degli elettroni, 60 keV: un collegamento fra il potenziale e i [fotoni](unit:physics-25) che tornerà alla fine del percorso di elettromagnetismo.

## Riassunto {#riassunto}

Il campo elettrico compie lavoro sulle cariche che si spostano; il lavoro della forza elettrostatica dipende soltanto dagli estremi del percorso, e la forza è conservativa. L'energia potenziale elettrica varia dell'opposto di quel lavoro. Il potenziale è l'energia potenziale per unità di carica e si misura in volt; in un campo uniforme cala di $Ed$ lungo le linee di campo. Una carica che attraversa una differenza di potenziale $\Delta V$ riceve un'energia $q\,\Delta V$, che per una carica elementare si esprime comodamente in elettronvolt. Una carica puntiforme crea un potenziale $kQ/r$, e due cariche hanno energia potenziale $kq_1q_2/r$. Il valore zero del potenziale è una scelta: contano soltanto le differenze.

## Domande di controllo {#controllo}

::: esercizio La tensione di un acceleratore [base]
Un protone attraversa da fermo una differenza di potenziale di 2,0 kV. Quale energia cinetica acquista, in elettronvolt e in joule?
>>> soluzione
$K = e\,\Delta V = 2{,}0$ keV $= 2{,}0 \times 10^3 \cdot 1{,}602 \times 10^{-19}$ J $\approx 3{,}2 \times 10^{-16}$ J.
:::

::: esercizio Il campo fra due elettrodi [base]
Fra due elettrodi piani distanti 4,0 cm c'è una tensione di 60 kV. Quanto vale il campo, supposto uniforme?
>>> soluzione
$E = \Delta V/d = 6{,}0 \times 10^4/0{,}040 = 1{,}5 \times 10^6$ V/m.
:::

::: esercizio Il segno dell'energia [medio]
Un elettrone si sposta da un punto a 100 V a un punto a 300 V. La sua energia potenziale aumenta o diminuisce, e di quanto?
>>> soluzione
$\Delta U = q\,\Delta V = (-e)(+200\ \text{V}) = -200$ eV: diminuisce di 200 eV, che diventano energia cinetica se non agiscono altre forze.
:::

::: esercizio Il potenziale a metà distanza [medio]
A 30 cm da una carica puntiforme il potenziale vale 600 V. Quanto vale a 15 cm? E il campo, come cambia?
>>> soluzione
Il potenziale cala come $1/r$: a metà distanza raddoppia, 1200 V. Il campo cala come $1/r^2$: a metà distanza diventa quattro volte più intenso.
:::
