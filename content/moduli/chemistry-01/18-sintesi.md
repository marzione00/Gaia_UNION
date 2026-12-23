---
id: m18
titolo: Sintesi della materia e della densità
sottotitolo: Le formule, le grandezze, i valori di riferimento e la mappa dei concetti dei moduli di {{pianeta}}, con i collegamenti fra un modulo e l'altro
tipo: sintesi
livello: base
minuti: 25
luogo: sito:spedizione, sito:sonda
concetti: definizione di densità; unità di misura e conversioni; densità dei gas; principio di Archimede; galleggiamento e densità relativa; densità dei miscugli; propagazione dell'incertezza in un rapporto; tecniche di separazione; conservazione della massa
fonti: BIPM, The International System of Units (SI Brochure), 9ª edizione, 2019; W. M. Haynes (a cura di), CRC Handbook of Chemistry and Physics, 97ª edizione, CRC Press, 2016; Libro della galassia, capitolo «Materia, proprietà e densità», sintesi
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
c-rcm: rair/1000
---
## A che cosa serve questa sintesi {#scopo}

I moduli di {{pianeta}} hanno affrontato la materia e la densità da molti lati: con un capitolo di campo, un esperimento, una tabella, una storia, un errore, un caso della colonia. Questa sintesi raccoglie in poche pagine quello che conviene ricordare e mostra come le idee si collegano. Non sostituisce i moduli, perché le formule senza i ragionamenti che le giustificano si dimenticano in fretta; serve a ritrovare un risultato e a capire in quale modulo è spiegato.

## Le grandezze e le unità {#grandezze}

| Grandezza | Simbolo | Unità SI | Unità di laboratorio |
|---|---|---|---|
| Massa | $m$ | kg | g |
| Volume | $V$ | m³ | L, mL, cm³ |
| Densità | $\rho$ | kg/m³ | g/cm³, g/mL, kg/L |
| Peso | $P$ | N | |
| Pressione | $p$ | Pa | bar, kPa |
| Temperatura assoluta | $T$ | K | |
| Massa molare | $M$ | kg/mol | g/mol |

Fra le unità della densità vale $1\un{g/cm^3} = 1\un{g/mL} = 1\un{kg/L} = 1000\un{kg/m^3}$. Un litro equivale a un decimetro cubo; un millilitro a un centimetro cubo.

## Le relazioni fondamentali {#formule}

La definizione di densità e le sue due inversioni:

$$\rho = \frac{m}{V}, \qquad m = \rho V, \qquad V = \frac{m}{\rho} .$$

Il peso, che dipende dal pianeta, e la massa, indipendente dal luogo: $P = mg$, con $g = {{g|2}}\un{m/s^2}$ su {{pianeta}}.

La densità di un gas ideale, ricavata dall'equazione di stato:

$$\rho = \frac{pM}{RT} .$$

Per l'aria della colonia, con una massa molare media di circa {{mair|1}} grammi per mole, vale circa {{rair|2}} chilogrammi per metro cubo.

La spinta di Archimede e la condizione di galleggiamento:

$$S = \rho_f\, g\, V_{\mathrm{imm}}, \qquad \frac{V_{\mathrm{imm}}}{V} = \frac{\rho_c}{\rho_f} .$$

La densità dalla pesata idrostatica, in cui la gravità si semplifica:

$$\rho = \frac{m}{m - m_{\mathrm{imm}}}\,\rho_f .$$

La densità di una miscela, con l'ipotesi dei volumi additivi:

$$\frac{1}{\rho} = \sum_i \frac{w_i}{\rho_i}, \qquad \rho = \sum_i \varphi_i \rho_i .$$

La propagazione dell'incertezza in un quoziente di grandezze indipendenti:

$$\left(\frac{u_\rho}{\rho}\right)^2 = \left(\frac{u_m}{m}\right)^2 + \left(\frac{u_V}{V}\right)^2 .$$

## Valori da tenere a mente {#valori}

| Materiale | Densità (g/cm³) | Nota |
|---|---:|---|
| Aria di {{pianeta}} | circa {{rcm|5}} | {{Tc|0}} gradi, {{pBar|2}} bar |
| Etanolo | 0,789 | a 20 gradi |
| Ghiaccio | 0,917 | a 0 gradi |
| Acqua | 0,9972 | a 25 gradi; massimo 0,99997 a 3,98 gradi |
| Quarzo | 2,65 | |
| Alluminio | 2,70 | |
| Calcite | 2,71 | |
| Magnetite | 5,18 | |
| Ferro | 7,87 | |
| Argento | 10,49 | |
| Oro | 19,32 | |
| Osmio | 22,59 | l'elemento più denso |

## La mappa dei concetti {#mappa}

Al centro della mappa c'è la definizione di densità come rapporto fra due grandezze estensive, massa e volume, che dà una grandezza intensiva. Da qui partono quattro rami.

Il primo ramo riguarda le condizioni. La densità dipende dalla temperatura, poco nei solidi e nei liquidi e molto nei gas, per i quali dipende anche dalla pressione e dalla massa molare. L'acqua fa eccezione fra zero e quattro gradi. Questo ramo è sviluppato nel capitolo sull'aria leggera e nel dialogo sul ghiaccio nella vasca.

Il secondo ramo riguarda la misura. La densità si misura con il calibro e la bilancia, con il cilindro graduato, con la pesata idrostatica, con l'areometro e con il picnometro; ogni metodo ha la sua incertezza, che si propaga nel rapporto. Ne parlano il laboratorio dei tre metodi, la biografia dell'areometro, la storia della corona di Gerone e la relazione sul travertino.

Il terzo ramo riguarda il galleggiamento, cioè il principio di Archimede e il confronto fra la densità media di un corpo e quella del fluido. Lo sviluppano il capitolo sulle pesate sott'acqua, il dialogo sul ghiaccio e la cronaca dei fusti trascinati dalla piena.

Il quarto ramo riguarda le miscele. La densità di una miscela si calcola con la regola dei volumi additivi quando le interazioni fra i componenti sono deboli, e si misura quando sono forti; dalla densità si risale alla composizione. Le differenze di densità, insieme alle differenze di dimensione e di altre proprietà, permettono di separare i componenti di un miscuglio eterogeneo. Ne parlano il registro delle soluzioni di riferimento, la dimostrazione sulla densità delle miscele e il caso della sabbia del pozzo.

Attraversano tutti i rami due idee generali. La prima è la distinzione fra massa e peso, che su un pianeta diverso dalla Terra smette di essere una sottigliezza. La seconda è la conservazione della massa: nelle trasformazioni fisiche, come la fusione del ghiaccio, la massa resta la stessa mentre il volume, e quindi la densità, può cambiare.

## Gli errori da evitare {#errori}

Gli esercizi e le discussioni della colonia hanno messo in luce alcuni errori ricorrenti, che conviene avere presenti tutti insieme.

- Confondere la massa con la densità, e giudicare un materiale denso perché un oggetto pesa molto. Un oggetto pesante può essere semplicemente grande.
- Fare la media aritmetica delle densità dei componenti pesandola con le frazioni in massa. Con le frazioni in massa si fa la media dei volumi specifici; la media delle densità vale con le frazioni in volume.
- Dimenticare la temperatura. Una densità senza temperatura è un dato incompleto, per i liquidi alla terza o quarta cifra, per i gas già alla prima.
- Credere che il volume di una soluzione sia la somma dei volumi dei componenti. Per l'etanolo e l'acqua la contrazione supera il tre per cento.
- Scrivere un risultato con tutte le cifre della calcolatrice. Il numero di cifre segue l'incertezza.
- Ragionare sui volumi invece che sulle masse nei problemi di fusione e galleggiamento. La massa si conserva, il volume cambia con lo stato.
- Considerare la densità una prova d'identità. La densità esclude molte ipotesi e ne conferma poche; due materiali diversi possono avere la stessa densità, come l'oro e il tungsteno.

## Domande di controllo {#controllo}

::: esercizio Dove si semplifica la gravità [base]
Elenca due misure di densità descritte nei moduli in cui la gravità del pianeta si semplifica e una in cui invece serve conoscerla.
>>> soluzione
Si semplifica nella pesata idrostatica, dove si fa il rapporto fra due pesi, e nel galleggiamento, dove la frazione immersa è un rapporto fra densità. Serve invece quando si vuole ricavare una massa da una forza letta su un dinamometro, per esempio per convertire in chilogrammi la lettura di una bilancia elettronica.
:::
