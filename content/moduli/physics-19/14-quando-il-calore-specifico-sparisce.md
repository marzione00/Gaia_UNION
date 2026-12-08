---
id: m14
titolo: Quando il calore specifico sparisce
sottotitolo: Limiti dei modelli, discussi davanti al criostato a elio liquido di un telescopio abbandonato, sul calore specifico dei solidi che crolla al freddo secondo la legge di Debye, sui fononi, sul contributo degli elettroni nei metalli, sui sensori che sfruttano capacità termiche minuscole e sui casi in cui la legge di Fourier e quella di Newton smettono di valere
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: modello di Debye e fononi; modello di Einstein; legge di Dulong-Petit; conduzione termica; raffreddamento di Newton; calore specifico e capacità termica
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafi «Modello di Debye, fononi e limite a bassa temperatura» e «Dilatazione e conduzione richiedono qualcosa in più»; P. Debye, «Zur Theorie der spezifischen Wärmen», Annalen der Physik 39 (1912)
c-cdc: 12*pi^4/5*8.314*(4/343)^3*1000
c-ce: 0.695*4
c-rr: round(3*8.314/(12*pi^4/5*8.314*(4/343)^3)/100)*100
c-thd: 1.055e-34*2600*(6*pi^2*8.5e28)^(1/3)/1.381e-23
c-cg: 12*pi^4/5*8.314*(4/374)^3*0.010/72.6/1e-7
c-dtg: 1e-9/(12*pi^4/5*8.314*(4/374)^3*0.010/72.6)*1000
c-dtr: 1e-9/(3*8.314*0.010/72.6)*1e6
---
## Il criostato {#criostato}

L'Observatorium Isel è una cupola sventrata su una cresta, dove la prima spedizione montò un piccolo telescopio per osservare le lune e le stelle vicine. Il telescopio era dotato di una camera per l'infrarosso, e i suoi sensori erano chiusi in un criostato, un thermos metallico raffreddato con elio liquido a circa 4 K, poco sopra lo zero assoluto. Lukas Steiner lo trova fra i detriti con Wanjiru Kamau, che vuole recuperarne la pompa a vuoto.

Lukas si chiede perché tanta fatica per raffreddare un sensore. Wanjiru gli risponde che a quelle temperature i solidi diventano strani, e che proprio quella stranezza rende i sensori sensibili. Per capirla bisogna vedere dove si fermano i modelli usati fin qui.

## Il crollo del calore specifico {#crollo}

La legge di Dulong e Petit, con il suo valore costante di $3R$ per mole di atomi, funziona bene a temperatura ambiente per molti solidi. Il modello di Einstein spiega perché il calore specifico cala al freddo: i quanti di vibrazione diventano troppo grandi rispetto all'energia termica, e i modi si spengono. Ma le misure fatte all'inizio del Novecento, in particolare quelle del laboratorio di Walther Nernst a Berlino, mostrarono che al freddo estremo il calore specifico cala più lentamente di quanto preveda Einstein: segue una potenza della temperatura, più dolce dell'esponenziale.

Il difetto del modello di Einstein è l'ipotesi che tutti gli atomi vibrino con la stessa frequenza. In un cristallo vero gli atomi sono accoppiati, e vibrano insieme in modi collettivi: onde che attraversano il reticolo, con lunghezze d'onda che vanno da quella del cristallo intero fino alla distanza fra due atomi. Le onde lunghe hanno frequenze basse, e i loro quanti sono piccolissimi: anche al freddo estremo qualcuna riesce a ricevere energia.

## Il modello di Debye {#debye}

Nel 1912 Peter Debye trattò il cristallo come un mezzo continuo, in cui le vibrazioni sono onde sonore, con una frequenza massima fissata dal numero di atomi. I quanti di queste onde si chiamano fononi, i quanti del suono, come i fotoni sono i quanti della luce. Il modello introduce una temperatura caratteristica, la temperatura di Debye $\theta_D$, legata alla velocità del suono nel cristallo e alla densità degli atomi:

$$k_B\,\theta_D = \hbar\,v\,(6\pi^2 n)^{1/3}.$$

Per il rame, con una velocità media del suono di circa 2600 m/s e $8{,}5 \times 10^{28}$ atomi per metro cubo, la formula dà circa {{thd|0}} K, molto vicino al valore misurato di 343 K.

A temperature molto più basse di $\theta_D$, il modello prevede una capacità molare

$$C_m \approx \frac{12\pi^4}{5}\,R\,\left(\frac{T}{\theta_D}\right)^3,$$

la legge del cubo di Debye. Per il rame a 4 K, il contributo dei fononi vale circa {{cdc|1}} mJ/(mol·K), circa {{rr|0}} volte meno del valore di Dulong e Petit.

## Gli elettroni dei metalli {#elettroni}

Nei metalli, a temperature bassissime, si aggiunge un altro contributo. Gli elettroni di conduzione sono liberi di muoversi, e secondo la fisica classica dovrebbero contribuire anch'essi con $\tfrac{3}{2}R$ per mole: le misure mostrano invece che a temperatura ambiente il loro contributo è minuscolo. La spiegazione, data negli anni Venti con la statistica di Fermi e Dirac, è che soltanto gli elettroni con energie vicine al livello più alto occupato possono ricevere energia termica. Il loro contributo cresce in proporzione alla temperatura, $C_e = \gamma T$, con $\gamma \approx 0{,}695$ mJ/(mol·K²) per il rame.

A 4 K il contributo elettronico del rame vale circa {{ce|1}} mJ/(mol·K), quasi lo stesso dei fononi. Al di sotto di qualche kelvin, nei metalli, gli elettroni dominano; a temperatura ambiente sono un dettaglio.

## Il sensore sensibile {#sensore}

La capacità termica che crolla al freddo è la chiave dei sensori del criostato. Un bolometro misura la radiazione dal riscaldamento che produce: se la capacità termica è piccola, una piccola energia produce un riscaldamento grande, facile da misurare.

Wanjiru fa il conto per un chip di germanio di 10 milligrammi, con una temperatura di Debye di 374 K. A 4 K la sua capacità termica è di circa {{cg|1}} × 10⁻⁷ J/K, e un'energia di un nanojoule lo scalda di circa {{dtg|1}} millesimi di kelvin. Lo stesso chip a temperatura ambiente, con la capacità di Dulong e Petit, si scalderebbe di appena {{dtr|2}} milionesimi di kelvin. Il freddo rende il sensore diecimila volte più sensibile, ed è per questo che i rivelatori dell'astronomia infrarossa e delle particelle lavorano vicino allo zero assoluto.

## I limiti delle leggi del trasporto {#trasporto}

Anche le leggi del trasporto di calore hanno i loro confini. La legge di Fourier tratta il calore come un fluido che scorre in proporzione alla differenza di temperatura. Nei solidi isolanti il calore è portato dai fononi, che si urtano fra loro e con i difetti del cristallo; la legge di Fourier vale quando il cammino libero medio dei fononi è molto minore delle dimensioni del corpo. Nei dispositivi elettronici più piccoli, con strutture di poche decine di nanometri, i fononi possono attraversarle senza urti, e la conducibilità efficace dipende dalle dimensioni: la legge di Fourier, così com'è, fallisce.

La legge del raffreddamento di Newton, con un coefficiente di scambio costante, è a sua volta un'approssimazione. Già nel 1817 Dulong e Petit, prima di trovare la loro legge sui calori specifici, misurarono il raffreddamento di termometri in recipienti a pareti fredde, e trovarono che per grandi differenze di temperatura la velocità di raffreddamento cresce più che in proporzione. L'irraggiamento cresce con la quarta potenza della temperatura, e nella convezione naturale il coefficiente di scambio cresce con la differenza di temperatura: la legge di Newton vale bene soltanto per differenze piccole.

## Riassunto {#riassunto}

Il calore specifico dei solidi crolla al freddo estremo, e lo fa come il cubo della temperatura: il modello di Debye, che tratta le vibrazioni del cristallo come onde sonore quantizzate, i fononi, lo spiega con una temperatura caratteristica legata alla velocità del suono. Nei metalli, sotto qualche kelvin, si aggiunge un contributo degli elettroni proporzionale alla temperatura. Le capacità termiche minuscole del freddo rendono i bolometri criogenici sensibilissimi. La legge di Fourier fallisce quando i fononi attraversano un corpo senza urti, e la legge di Newton quando le differenze di temperatura sono grandi o l'irraggiamento conta.

## Domande di controllo {#controllo}

::: esercizio Il raddoppio al freddo [base]
Nel regime del cubo di Debye, di quanto cresce il calore specifico di un isolante se la temperatura passa da 2 a 4 K?
>>> soluzione
Di $2^3 = 8$ volte.
:::

::: esercizio Il diamante e il piombo [medio]
Il diamante ha una temperatura di Debye di circa 2200 K, il piombo di circa 105 K. Quale dei due segue Dulong e Petit a temperatura ambiente? Perché?
>>> soluzione
Il piombo, perché a 300 K la temperatura è quasi tre volte la sua temperatura di Debye, e tutti i modi sono eccitati. Il diamante, con una temperatura di Debye sette volte più alta di quella ambiente, è ancora lontano dal limite classico.
:::

::: esercizio Il sensore a 0,1 K [avanzato]
Di quanto cambia la capacità termica fononica del chip di germanio se lo si raffredda da 4 K a 0,1 K?
>>> soluzione
Cala di $(4/0{,}1)^3 = 64\,000$ volte. Lo stesso nanojoule lo scalderebbe di molto: la formula andrebbe però corretta, perché un riscaldamento così grande porta il chip fuori dal regime in cui la sua capacità è costante.
:::
