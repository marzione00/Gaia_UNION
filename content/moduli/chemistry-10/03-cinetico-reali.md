---
id: m03
titolo: Molecole in moto e gas reali
sottotitolo: Come il modello cinetico spiega la pressione e la temperatura, quanto corrono le molecole e quanto spazio hanno a sedici bar, perché l'elio sfugge dalle guarnizioni e quando un gas smette di essere ideale, all'avamposto dei compressori di {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:avamposto
concetti: modello cinetico e temperatura; velocità molecolari; effusione e legge di Graham; diffusione e cammino libero medio; gas reali e fattore di compressibilità; equazione di van der Waals; temperatura critica e liquefazione
fonti: J. C. Maxwell, Illustrations of the dynamical theory of gases, Philosophical Magazine 19 (1860) 19-32; T. Graham, On the motion of gases, Philosophical Transactions of the Royal Society 136 (1846) 573-631; J. D. van der Waals, Over de continuïteit van den gas- en vloeistoftoestand, tesi di dottorato, Leida, 1873; J. H. Dymond, R. C. Wilhoit, The Virial Coefficients of Pure Gases and Mixtures, Springer, 2002; Libro della galassia, capitolo «Gas e stato aeriforme», sezioni da «Il modello cinetico» a «I gas reali»
c-vn2: sqrt(3*8.314*T/0.028)
c-vhe: sqrt(3*8.314*T/0.004)
c-vco2: sqrt(3*8.314*T/0.044)
c-lam: 1.380649e-23*T/(sqrt(2)*pi*(3.7e-10)^2*pPa)*1e9
c-ek: 1.5*8.314*T/1000
---
## L'avamposto dei compressori {#avamposto}

All'avamposto settentrionale di {{colonia}}, Hamid Rostami gestisce i compressori che riempiono le bombole delle squadre e i serbatoi dei palloni. È un luogo dove i gas si comportano in modi che sfuggono alle leggi del primo capitolo: l'elio si perde dalle guarnizioni più in fretta dell'aria, le bombole d'aria a duecento bar contengono un po' meno gas di quanto prevede l'equazione di stato, e l'anidride carbonica, compressa, a un certo punto diventa liquida. Per capire questi comportamenti bisogna guardare dentro il gas, alle sue molecole.

## Il modello cinetico {#modello}

La teoria cinetica dei gas, sviluppata nell'Ottocento da Rudolf Clausius, James Clerk Maxwell e Ludwig Boltzmann, descrive un gas con quattro ipotesi: le molecole sono moltissime e in moto disordinato; il loro volume è trascurabile rispetto a quello del recipiente; fra un urto e l'altro si muovono in linea retta senza attrarsi né respingersi; gli urti sono elastici. La pressione è l'effetto medio degli urti contro le pareti, e un conto della quantità di moto trasferita dà

$$PV = \tfrac13\, N m\, \overline{v^2} ,$$

dove $N$ è il numero di molecole, $m$ la massa di ciascuna e $\overline{v^2}$ la media dei quadrati delle velocità. Confrontando con $PV = nRT$, l'energia cinetica media di traslazione di una mole di molecole risulta

$$E_c = \tfrac32 RT .$$

La temperatura assoluta misura l'energia cinetica media delle molecole, ed è la stessa per tutti i gas alla stessa temperatura: alla temperatura media di {{pianeta}} vale circa {{ek|2}} kilojoule per mole, per l'elio come per l'anidride carbonica.

## Quanto corrono {#velocita}

A parità di energia, le molecole leggere sono più veloci. La velocità quadratica media vale

$$v_{\mathrm{qm}} = \sqrt{\frac{3RT}{M}} ,$$

con la massa molare in chilogrammi per mole. Alla temperatura media di {{pianeta}} le molecole di azoto corrono in media a circa {{vn2|0}} metri al secondo, quelle di anidride carbonica a {{vco2|0}}, gli atomi di elio a {{vhe|0}}. La pressione lascia invariate queste velocità: a sedici bar le molecole sono più numerose, e corrono come sulla Terra alla stessa temperatura.

## Non tutte alla stessa velocità {#distribuzione}

La velocità quadratica media è una media: nel gas alcune molecole sono quasi ferme, altre corrono tre o quattro volte più in fretta. Nel 1860 Maxwell ricavò la distribuzione delle velocità, una curva a campana asimmetrica con una lunga coda verso le velocità alte; la sua forma è discussa nel volume di fisica. La coda ha conseguenze importanti per un pianeta. Negli strati più alti dell'atmosfera, dove le molecole non urtano quasi più nulla, quelle della coda che superano la velocità di fuga, circa {{vesc|1}} chilometri al secondo per {{pianeta}}, possono sfuggire nello spazio. Gli atomi leggeri, come l'idrogeno e l'elio, hanno code molto più lunghe, e nel corso di miliardi di anni un pianeta perde soprattutto quelli. È una delle ragioni per cui l'aria di {{pianeta}}, come quella della Terra, è fatta di molecole pesanti.

## Quanto spazio hanno {#spazio}

Un gas è soprattutto spazio vuoto, anche sotto l'aria densa di {{pianeta}}. A sedici bar e alla temperatura media, ogni molecola dispone in media di un cubetto di circa 1,4 nanometri di lato; una molecola di azoto ha un diametro di circa 0,37 nanometri. Le molecole occupano dunque un paio di centesimi del volume del gas, contro un millesimo circa nell'aria terrestre. Fra un urto e il successivo, una molecola di azoto percorre in media un tratto detto cammino libero medio,

$$\lambda = \frac{k_B T}{\sqrt2\, \pi d^2 P} ,$$

che sulla Terra vale circa 68 nanometri e su {{pianeta}}, sedici volte meno, circa {{lam|1}} nanometri. Ogni molecola subisce più di cento miliardi di urti al secondo.

## Effusione e diffusione {#effusione}

L'effusione è il passaggio di un gas attraverso un forellino verso una regione a pressione minore. Il numero di molecole che passano è proporzionale alla loro velocità media, e quindi inversamente proporzionale alla radice della massa molare. Thomas Graham lo scoprì sperimentalmente nel 1846:

$$\frac{v_\mathrm{A}}{v_\mathrm{B}} = \sqrt{\frac{M_\mathrm{B}}{M_\mathrm{A}}} .$$

L'elio effonde circa 2,65 volte più in fretta dell'azoto. Per questo le guarnizioni dei serbatoi d'elio dell'avamposto vanno controllate ogni settimana, mentre quelle delle bombole d'aria una volta al mese; e per questo Hamid cerca le fughe proprio con l'elio, che esce per primo da ogni difetto. La diffusione, il mescolamento spontaneo di un gas con un altro, segue una legge simile, ma è molto più lenta, perché ogni molecola procede a zigzag fra miliardi di urti; nell'aria densa di {{pianeta}}, con un cammino libero medio sedici volte più corto, è anche sedici volte più lenta che sulla Terra.

## La compressione scalda {#scalda}

Il modello cinetico spiega anche un fenomeno che Hamid conosce bene. Quando un pistone comprime un gas, le molecole che lo urtano rimbalzano più veloci, come una palla colpita da una racchetta che le va incontro: il gas si scalda. Se la compressione è rapida e il calore non ha il tempo di uscire, la temperatura sale molto. Comprimendo l'aria esterna da sedici a duecento bar in un solo colpo, la temperatura salirebbe in teoria oltre i trecento gradi. I compressori dell'avamposto lavorano quindi in più stadi, con un radiatore fra uno stadio e l'altro che riporta il gas vicino alla temperatura ambiente, e le bombole si riempiono lentamente, lasciandole raffreddare prima di leggerne la pressione definitiva.

## I gas reali {#reali}

L'equazione dei gas ideali vale quando le molecole sono lontane fra loro. Per misurare quanto un gas reale se ne discosta si usa il fattore di compressibilità, $Z = PV/(nRT)$, che vale 1 per un gas ideale. Valori minori di 1 indicano che prevalgono le attrazioni fra molecole, che le tengono più vicine; valori maggiori di 1 che prevale il volume proprio delle molecole.

Nel 1873 Johannes van der Waals propose di correggere l'equazione con due parametri: il volume escluso $b$ di una mole di molecole e un termine di attrazione proporzionale al quadrato della concentrazione:

$$\left(P + \frac{an^2}{V^2}\right)(V - nb) = nRT .$$

Per l'azoto, a sedici bar e venti gradi, lo scarto dall'idealità è di qualche millesimo, e l'aria di {{pianeta}} si può trattare come un gas ideale con un errore trascurabile per quasi tutti gli scopi. Per l'anidride carbonica pura, alla stessa pressione, le attrazioni fra molecole, più polarizzabili, abbassano $Z$ di circa l'otto per cento. Per l'elio $Z$ supera di poco 1: le attrazioni fra i suoi atomi sono debolissime, e prevale il volume proprio. A duecento bar, nelle bombole delle squadre, anche l'aria si discosta di qualche punto percentuale, e il registro corregge i calcoli con i valori di $Z$ misurati.

## Che cosa misura il parametro delle attrazioni {#parametro}

Il parametro $a$ dell'equazione di van der Waals misura l'intensità delle attrazioni fra le molecole, e quindi le stesse forze studiate nel capitolo precedente del libro. Vale circa 0,035 litri quadrati per bar per mole quadrata per l'elio, 1,37 per l'azoto, 3,64 per l'anidride carbonica, 5,54 per l'acqua: lo stesso ordine delle temperature di ebollizione, da $-269$ gradi per l'elio a 100 per l'acqua. Un gas con un parametro $a$ grande si discosta di più dalla legge ideale e si liquefa più facilmente. Il parametro $b$, il volume escluso, va da circa 0,024 litri per mole per l'elio a circa 0,04 per l'anidride carbonica: un'altra misura, indiretta, delle dimensioni delle molecole.

## La temperatura critica {#critica}

Comprimendo un gas a temperatura costante, le molecole si avvicinano, e se l'energia termica non basta a vincere le attrazioni il gas condensa. Al di sopra di una temperatura caratteristica, la temperatura critica, nessuna compressione produce un liquido distinto dal gas. Per l'anidride carbonica la temperatura critica è 31,0 gradi: alla temperatura media di {{pianeta}}, una ventina di gradi, comprimendo anidride carbonica pura si ottiene un liquido già intorno a 57 bar. L'avamposto conserva così in bombole liquide l'anidride carbonica separata dall'aria per le serre. Per l'azoto la temperatura critica è $-147$ gradi, e per liquefarlo bisogna prima raffreddarlo molto.

## Il modello all'opera {#opera}

Alla fine di ogni turno Hamid annota nel registro le tre regole pratiche che il modello gli ha insegnato. La prima: un gas leggero sfugge più in fretta, e il primo segno di una guarnizione difettosa è sempre la pressione dei serbatoi d'elio. La seconda: in un'aria densa la diffusione è lenta, e una perdita di anidride carbonica in una sala chiusa resta concentrata vicino al pavimento per ore se nessun ventilatore la rimescola; per questo i sensori dell'avamposto stanno in basso. La terza: a pressioni fino a qualche decina di bar l'aria si tratta come un gas ideale, ma l'anidride carbonica no, e i serbatoi di anidride carbonica si riempiono pesandoli, mai leggendo soltanto il manometro.

## Domande {#esercizi}

::: esercizio Elio e anidride carbonica [avanzato]
Quante volte più in fretta dell'anidride carbonica effonde l'elio, alla stessa temperatura e pressione?
>>> soluzione
$\sqrt{44{,}0/4{,}00} = \sqrt{11} \approx 3{,}3$ volte.
:::

::: esercizio La bombola reale [avanzato]
Una bombola d'aria contiene, secondo l'equazione dei gas ideali, 100 moli. Se il fattore di compressibilità alle sue condizioni vale 1,04, quante moli contiene davvero?
>>> soluzione
$n = PV/(ZRT)$: le moli vere sono $100/1{,}04 \approx 96$, il 4 per cento in meno di quanto prevede l'equazione ideale.
:::
