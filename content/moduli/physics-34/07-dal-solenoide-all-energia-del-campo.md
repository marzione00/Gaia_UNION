---
id: m07
titolo: Dal solenoide all'energia del campo
sottotitolo: Dimostrazione scritta all'ombra del monolite di Gicor, durante un'attesa della navetta, per ricavare l'induttanza di un solenoide, la legge con cui la corrente cresce in un circuito RL, l'energia immagazzinata in una bobina e la sua densità nel campo, e per mostrare che in un circuito LC l'energia totale resta costante mentre passa da un campo all'altro
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: induttanza e circuiti RL; energia del campo magnetico; oscillazioni LC; risonanza e fattore di qualità; mutua induttanza e trasformatori
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Induttanza e circuiti RL», «L'energia del campo magnetico», «Oscillazioni LC» e «Smorzamento e risonanza»
---
Il monolite di Gicor è una torre di roccia chiara alta quanto un palazzo, isolata sulla piana a ovest di {{colonia}}, dove la navetta dell'osservatorio fa scalo. Tiziana Moretto e Matilde Rovelli vi aspettano il passaggio della navetta sedute nel rover, con il quaderno aperto. Matilde ha usato per settimane le formule dell'induttanza, del circuito RL e dell'energia della bobina, e Tiziana le propone di ricavarle una dopo l'altra.

## L'induttanza di un solenoide {#induttanza}

Un solenoide lungo $\ell$, con $N$ spire di sezione $A$, cioè $n = N/\ell$ spire per metro, percorso dalla corrente $I$, ha al suo interno un campo uniforme $B = \mu_0 nI$. Il flusso attraverso una spira vale $BA = \mu_0 nIA$, e il flusso concatenato con tutte le $N$ spire vale

$$N\Phi_B = n\ell\cdot\mu_0 nIA = \mu_0 n^2A\ell\,I.$$

Il flusso concatenato è proporzionale alla corrente, e il coefficiente di proporzionalità è l'**induttanza**,

$$L = \frac{N\Phi_B}{I} = \mu_0 n^2A\ell.$$

Matilde nota che l'induttanza dipende soltanto dalla geometria della bobina: cresce con il quadrato delle spire per metro, perché più spire producono più campo e lo stesso campo attraversa più spire. Un solenoide lungo 10 centimetri, con 1000 spire e 2 centimetri di diametro, ha un'induttanza di circa 4 millihenry.

## La crescita della corrente {#rl}

Si colleghi il solenoide, con una resistenza $R$, a una batteria di forza elettromotrice $\mathcal E$. Percorrendo il circuito, la somma delle forze elettromotrici è uguale alla caduta di tensione sulla resistenza; la bobina contribuisce con la forza elettromotrice autoindotta $-L\,dI/dt$. Si ottiene

$$\mathcal E - L\frac{dI}{dt} = RI.$$

Tiziana propone di risolverla con una sostituzione. Posto $u = \mathcal E/R - I$, la differenza fra la corrente finale e quella attuale, l'equazione diventa $du/dt = -(R/L)\,u$: la rapidità con cui $u$ cala è proporzionale a $u$ stessa. È l'equazione del decadimento esponenziale, e la soluzione con $u = \mathcal E/R$ all'istante iniziale è $u = (\mathcal E/R)\,e^{-t/\tau}$, con $\tau = L/R$. Tornando alla corrente,

$$I(t) = \frac{\mathcal E}{R}\left(1 - e^{-t/\tau}\right).$$

Dopo un tempo $\tau$ la differenza dal valore finale si è ridotta a $1/e$ di quella iniziale, circa il 37 per cento, e la corrente ha raggiunto il 63 per cento del valore finale. Se poi si stacca la batteria e si chiude il circuito sulla resistenza, l'equazione diventa $L\,dI/dt = -RI$, e la corrente decresce come $e^{-t/\tau}$, con la stessa costante di tempo.

## L'energia della bobina {#energia}

Per far crescere la corrente, la batteria deve lavorare contro la forza elettromotrice autoindotta. In un intervallo $dt$ la potenza spesa contro di essa vale $LI\,dI/dt$, e il lavoro $LI\,dI$. Sommando da zero alla corrente finale $I$,

$$U = \int_0^I LI'\,dI' = \tfrac12LI^2.$$

Matilde riconosce la stessa forma dell'energia cinetica, $\tfrac12mv^2$, e dell'energia di un condensatore, $\tfrac12q^2/C$. Quell'energia resta disponibile, e quando la corrente si spegne la bobina la restituisce al circuito, e la resistenza la trasforma in calore.

## La densità di energia {#densita}

Dove si trova l'energia? Tiziana propone di scriverla per il solenoide in funzione del campo. Con $L = \mu_0 n^2A\ell$ e $I = B/(\mu_0 n)$,

$$U = \tfrac12\mu_0 n^2A\ell\cdot\frac{B^2}{\mu_0^2n^2} = \frac{B^2}{2\mu_0}\,A\ell.$$

Il prodotto $A\ell$ è il volume interno del solenoide, dove c'è il campo. L'energia si distribuisce quindi nel volume con una densità

$$u_B = \frac{B^2}{2\mu_0},$$

che dipende soltanto dal campo. Il risultato, ricavato per un solenoide, vale in generale: ogni regione di spazio con un campo magnetico contiene energia, come ogni regione con un campo elettrico ne contiene $\varepsilon_0E^2/2$. In un campo di un tesla la densità è di circa 400 mila joule per metro cubo; nel campo del vento della stella, qualche decina di nanotesla, di qualche decimo di miliardesimo di joule per metro cubo.

## Il condensatore, per confronto {#condensatore}

Matilde vuole verificare che il condensatore segua la stessa logica. Per caricarlo, la batteria porta una carica $dq$ attraverso la differenza di potenziale $q/C$ che il condensatore ha già raggiunto, e compie il lavoro $(q/C)\,dq$. Sommando da zero alla carica finale $Q_0$ si ottiene $Q_0^2/(2C)$, cioè $\tfrac12CV^2$. Per un condensatore piano con armature di area $A$ a distanza $d$, con $C = \varepsilon_0A/d$ e $V = Ed$, l'energia diventa $\tfrac12\varepsilon_0E^2\,Ad$: il volume fra le armature moltiplicato per la densità $\varepsilon_0E^2/2$. Le due densità di energia, $\varepsilon_0E^2/2$ e $B^2/(2\mu_0)$, hanno la stessa forma, e Tiziana anticipa che in un'onda elettromagnetica nel vuoto sono uguali in ogni istante.

## L'oscillazione che conserva l'energia {#lc}

Infine il circuito LC. Con il condensatore di capacità $C$ al posto della batteria, la tensione sul condensatore $q/C$ uguaglia la forza elettromotrice della bobina, e con $I = dq/dt$ si ottiene

$$L\frac{d^2q}{dt^2} + \frac{q}{C} = 0.$$

La soluzione è $q = q_0\cos\omega_0 t$, con $\omega_0 = 1/\sqrt{LC}$, e la corrente vale $I = -\omega_0q_0\sin\omega_0 t$. Matilde calcola le due energie. Nel condensatore $q^2/(2C) = (q_0^2/2C)\cos^2\omega_0 t$; nella bobina $\tfrac12LI^2 = \tfrac12L\omega_0^2q_0^2\sin^2\omega_0 t$, e poiché $L\omega_0^2 = 1/C$, vale $(q_0^2/2C)\sin^2\omega_0 t$. La somma è

$$\frac{q_0^2}{2C}\left(\cos^2\omega_0 t + \sin^2\omega_0 t\right) = \frac{q_0^2}{2C},$$

costante. L'energia passa dal condensatore alla bobina e ritorna due volte per periodo, e il totale non cambia.

## La resistenza che smorza {#smorzamento}

Con una resistenza in serie l'equazione acquista un termine $R\,dq/dt$, e l'energia diminuisce, perché la resistenza dissipa la potenza $RI^2$. Se la resistenza è piccola, la soluzione è un'oscillazione la cui ampiezza cala come $e^{-Rt/(2L)}$, e l'energia, proporzionale al quadrato dell'ampiezza, come $e^{-Rt/L}$. In un periodo $T = 2\pi/\omega_0$ si perde la frazione $RT/L$ dell'energia, e il rapporto fra l'energia immagazzinata e quella persa in un ciclo, moltiplicato per $2\pi$, vale

$$Q = 2\pi\,\frac{L}{RT} = \frac{\omega_0L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}.$$

È il fattore di qualità che Matilde ha misurato nella curva di risonanza.

## Due bobine sullo stesso tubo {#mutua}

Mentre la navetta non arriva, Matilde chiede di ricavare anche la mutua induttanza. Tiziana sceglie il caso più semplice: una seconda bobina di $N_2$ spire avvolta sopra il solenoide, sulla stessa sezione $A$. La corrente $I_1$ del solenoide produce il campo $\mu_0 n_1I_1$, che attraversa tutte le spire della seconda bobina, e il flusso concatenato con essa vale $N_2\mu_0 n_1I_1A$. La mutua induttanza è il rapporto fra questo flusso e la corrente,

$$M = \mu_0 n_1N_2A.$$

Se invece si fa passare una corrente nella seconda bobina, il conto è più difficile, perché una bobina corta ha un campo meno uniforme; il risultato, però, è lo stesso coefficiente, e la mutua induttanza è sempre simmetrica, come mostra un ragionamento sull'energia di due bobine accoppiate. Con lo stesso flusso per spira, le forze elettromotrici nelle due bobine stanno nel rapporto dei numeri di spire, $\mathcal E_2/\mathcal E_1 = N_2/N_1$: è la legge del trasformatore ideale, che Matilde ritrova senza averla cercata. Tiziana aggiunge che in un trasformatore reale una parte delle linee di campo sfugge alla seconda bobina, e un nucleo di ferro chiuso ad anello serve proprio a guidarle tutte attraverso entrambe.

## Che cosa resta {#bilancio}

L'induttanza di un solenoide vale $\mu_0 n^2A\ell$ e dipende soltanto dalla geometria. In un circuito RL l'equazione $\mathcal E - L\,dI/dt = RI$ dà una corrente che si avvicina esponenzialmente al valore finale con costante di tempo $L/R$. Il lavoro contro la forza elettromotrice autoindotta si accumula come energia $\tfrac12LI^2$, distribuita nel campo con densità $B^2/(2\mu_0)$. In un circuito LC la somma delle energie del condensatore e della bobina resta costante, e con una resistenza l'energia si perde a un ritmo che definisce il fattore di qualità $\omega_0L/R$.

## Domande di controllo {#controllo}

::: esercizio Il solenoide [base]
Calcola l'induttanza di un solenoide lungo 10 cm, con 1000 spire e 2,0 cm di diametro.
>>> soluzione
$n = 10^{4}$ spire/m, $A = \pi\times(0{,}010)^2 \approx 3{,}14\times10^{-4}$ m², e $L = \mu_0n^2A\ell = 4\pi\times10^{-7}\times10^{8}\times3{,}14\times10^{-4}\times0{,}10 \approx 3{,}9\times10^{-3}$ H.
:::

::: esercizio L'energia nel campo [medio]
Con 2,0 A nel solenoide dell'esercizio precedente, quanto vale il campo interno? Verifica che $\tfrac12LI^2$ coincide con la densità di energia per il volume.
>>> soluzione
$B = \mu_0nI \approx 2{,}5\times10^{-2}$ T. Da un lato $\tfrac12LI^2 \approx 0{,}5\times3{,}9\times10^{-3}\times4 \approx 7{,}9\times10^{-3}$ J; dall'altro $B^2/(2\mu_0)\times A\ell \approx 250\times3{,}14\times10^{-5} \approx 7{,}9\times10^{-3}$ J.
:::

::: esercizio La corrente a metà [avanzato]
In un circuito RL con costante di tempo $\tau$, dopo quanto tempo la corrente raggiunge la metà del valore finale? E l'energia della bobina la metà di quella finale?
>>> soluzione
Da $1 - e^{-t/\tau} = 0{,}5$ si ha $t = \tau\ln2 \approx 0{,}69\,\tau$. L'energia, proporzionale a $I^2$, è la metà quando $I = I_f/\sqrt2$: $e^{-t/\tau} = 1 - 0{,}707 = 0{,}293$, e $t \approx 1{,}23\,\tau$.
:::
