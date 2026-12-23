---
id: m20
titolo: Problemi su Titano
sottotitolo: Atmosfera, bilanci, cinetica e volo
tipo: problemi
livello: applica
minuti: 65
luogo: sito:relitto
concetti: altezza di scala; densità dell'atmosfera; legge di Arrhenius; legge di van 't Hoff; volo rotorico; effetto serra
fonti: registro delle pozze di {{colonia}}, raccolta di problemi; Libro della galassia, capitolo «Titano, la chimica senza acqua», sezione Esercizi
c-gr: g/9.81
c-albp: 100*albedo
---

Il relitto del primo rimorchiatore da carico, lasciato sul bordo della piana come deposito, ospita le sessioni di esercizio del programma.

## I dati {#dati}

| Grandezza | Simbolo | Valore |
|---|---|---|
| raggio di Titano | $R$ | 2 574,7 chilometri |
| massa | $M$ | $1{,}345\times10^{23}$ chilogrammi |
| gravità | $g$ | 1,352 metri al secondo quadrato |
| temperatura al suolo | $T$ | 93,65 kelvin |
| pressione al suolo | $p$ | 1 467 ettopascal |
| massa molare dell'azoto | $M_m$ | 0,028 chilogrammi per mole |
| costante dei gas | $R_g$ | 8,314 joule per mole e per kelvin |
| costante di gravitazione | $G$ | $6{,}674\times10^{-11}$ unità del sistema internazionale |
| luce solare ricevuta | | circa 15 watt per metro quadrato |

L'ultima riga serve nei problemi sul bilancio radiativo, e le prime sei in quelli sull'atmosfera.

| Grandezza di {{pianeta}} | Valore |
|---|---|
| gravità | {{g|2}} metri al secondo quadrato |
| pressione al suolo | {{pBar|3}} bar |
| temperatura al suolo | {{T|1}} kelvin |
| densità dell'aria | 0,73 chilogrammi al metro cubo |

Le quattro righe servono nei problemi di confronto fra il satellite e il pianeta della colonia.

## Avvertenze {#avvertenze}

Le soluzioni riportano due o tre cifre significative. Nei problemi di cinetica si usa la legge di Arrhenius con fattore preesponenziale proporzionale alla radice della temperatura, come nella teoria delle collisioni. Nei problemi sul volo si usa la potenza ideale di sostentamento, che va corretta con un fattore di merito attorno a 0,6 per ottenere il consumo reale.

## Problemi {#esercizi}

::: esercizio Altezza di scala [base]
Calcola l'altezza di scala dell'atmosfera di Titano.
>>> soluzione
$H=R_gT/(M_mg)=8{,}314\cdot 93{,}65/(0{,}028\cdot 1{,}352)=20\,600$ metri, cioè 20,6 chilometri.
:::

::: esercizio Massa d'aria [base]
Calcola la massa di atmosfera sopra ogni metro quadrato di superficie.
>>> soluzione
$p/g=146\,700/1{,}352=108\,500$ chilogrammi, più di dieci volte il valore terrestre, che vale 10 300.
:::

::: esercizio Densità dell'aria [base]
Calcola la densità dell'atmosfera al suolo.
>>> soluzione
$\rho=pM_m/(R_gT)=146\,700\cdot 0{,}028/(8{,}314\cdot 93{,}65)=5{,}3$ chilogrammi al metro cubo.
:::

::: esercizio Velocità di fuga [base]
Calcola la velocità di fuga di Titano.
>>> soluzione
$v_f=\sqrt{2GM/R}=\sqrt{2\cdot 6{,}674\times10^{-11}\cdot 1{,}345\times10^{23}/2{,}5747\times10^{6}}=2\,640$ metri al secondo.
:::

::: esercizio Quota di dimezzamento [medio]
A quale quota la pressione scende a metà del valore al suolo?
>>> soluzione
$z=H\ln 2=20{,}6\cdot 0{,}693=14{,}3$ chilometri. Su {{pianeta}}, con $H$ pari a 4,56 chilometri, la stessa quota vale 3,16.
:::

::: esercizio Densità media [medio]
Calcola la densità media di Titano e indica che cosa suggerisce.
>>> soluzione
$\rho=M/(\frac43\pi R^3)=1{,}345\times10^{23}/7{,}15\times10^{19}=1\,880$ chilogrammi al metro cubo, valore intermedio fra quello del ghiaccio e quello della roccia: circa metà ghiaccio e metà roccia.
:::

::: esercizio Massa totale dell'atmosfera [medio]
Stima la massa complessiva dell'atmosfera di Titano.
>>> soluzione
La superficie vale $4\pi R^2=8{,}33\times10^{13}$ metri quadrati, e moltiplicando per 108 500 chilogrammi al metro quadrato si ottengono $9{,}0\times10^{18}$ chilogrammi, quasi il doppio dei $5{,}1\times10^{18}$ terrestri.
:::

::: esercizio Velocità delle molecole [medio]
Calcola la velocità quadratica media dell'azoto a 93,65 kelvin e confrontala con la velocità di fuga.
>>> soluzione
$v=\sqrt{3R_gT/M_m}=\sqrt{3\cdot 8{,}314\cdot 93{,}65/0{,}028}=289$ metri al secondo, cioè un nono della velocità di fuga: la fuga termica è trascurabile.
:::

::: esercizio Temperatura di equilibrio [medio]
Verifica la temperatura di equilibrio di un corpo che riceve 15 watt per metro quadrato con albedo 0,25.
>>> soluzione
$T=\left[\frac{15(1-0{,}25)}{4\sigma}\right]^{1/4}$ con $\sigma=5{,}67\times10^{-8}$ dà 83,9 kelvin, circa dieci gradi sotto la temperatura misurata.
:::

::: esercizio Arrhenius al freddo [avanzato]
Calcola il rapporto fra la costante di velocità a 93,65 kelvin e quella a 298 kelvin per una barriera di 100 kilojoule per mole.
>>> soluzione
Il termine esponenziale vale $\exp[-(100\,000/8{,}314)(1/93{,}65-1/298)]=\exp(-88{,}0)$, cioè $6\times10^{-39}$, e il fattore con la radice della temperatura lo riduce a circa $3\times10^{-39}$: la reazione è congelata.
:::

::: esercizio Van 't Hoff [avanzato]
Per una reazione con entalpia di meno 106 kilojoule per mole, di quanto varia il logaritmo della costante di equilibrio passando da 298 a 98 kelvin?
>>> soluzione
$\ln(K_2/K_1)=-(\Delta_rH/R_g)(1/T_2-1/T_1)$ con $\Delta_rH=-106$ kilojoule per mole, $T_2=98$ e $T_1=298$ kelvin dà $(106\,000/8{,}314)(1/98-1/298)=+87{,}3$, cioè un aumento di circa 38 ordini di grandezza: al freddo l'equilibrio favorisce i prodotti.
:::

::: esercizio Potenza di volo [avanzato]
Calcola il rapporto fra la potenza di sostentamento su Titano e quella sulla Terra per lo stesso velivolo.
>>> soluzione
$P\propto (mg)^{3/2}/\sqrt{\rho}$, quindi il rapporto vale $0{,}138^{3/2}/\sqrt{4{,}26}=0{,}0513/2{,}064=0{,}025$: su Titano serve un quarantesimo della potenza terrestre, e settantaquattro volte meno che su {{pianeta}}.
:::

::: esercizio Il tempo del metano [avanzato]
Se la fotochimica consuma il metano atmosferico in trenta milioni di anni, quale frazione dell'età del sistema solare rappresenta, e che cosa ne segue?
>>> soluzione
$3\times10^{7}/4{,}57\times10^{9}=0{,}0066$, cioè circa lo 0,7 per cento. Ne segue che il metano osservato richiede un rifornimento dall'interno oppure un'abbondanza transitoria, perché in caso contrario l'atmosfera ne sarebbe priva da miliardi di anni.
:::

## Fonti {#fonti}

Registro delle pozze di {{colonia}}, raccolta di problemi della quarta stagione. Libro della galassia, capitolo «Titano, la chimica senza acqua», sezione Esercizi.
