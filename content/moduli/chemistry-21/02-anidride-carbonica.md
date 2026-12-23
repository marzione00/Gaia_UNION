---
id: m02
titolo: L'aria che acidifica l'acqua
sottotitolo: Anidride carbonica, legge di Henry e acido carbonico nell'acqua che condensa alla stazione meteorologica
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:stazione
concetti: legge di Henry; acidi deboli e costante di acidità; acidi poliprotici e acido carbonico; autoionizzazione e prodotto ionico dell'acqua; pH e pOH; neutralità
fonti: L. N. Plummer, E. Busenberg, The solubilities of calcite, aragonite and vaterite in CO2-H2O solutions between 0 and 90 °C, Geochimica et Cosmochimica Acta 46 (1982) 1011-1040; R. Sander, Compilation of Henry's law constants for water as solvent, Atmospheric Chemistry and Physics 15 (2015) 4399-4981; Libro della galassia, capitoli «Soluzioni e concentrazione» e «Acidi, basi e pH»
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-pn: pkw/2
c-co2p: 100*co2
c-pco2: co2*pBar/1.01325
c-pce: 0.00042
c-rp: pco2/pce
c-lkh: 108.3865+0.01985076*T-6919.53/T-40.45154*log10(T)+669365/T^2
c-kh: 10^lkh
c-lk1: -356.3094-0.06091964*T+21834.37/T+126.8339*log10(T)-1684915/T^2
c-pka1: -lk1
c-k1: 10^lk1
c-lk2: -107.8871-0.03252849*T+5151.79/T+38.92561*log10(T)-563713.9/T^2
c-pka2: -lk2
c-kh25: 10^(108.3865+0.01985076*298.15-6919.53/298.15-40.45154*log10(298.15)+669365/298.15^2)
c-k125: 10^(-356.3094-0.06091964*298.15+21834.37/298.15+126.8339*log10(298.15)-1684915/298.15^2)
c-pk125: -log10(k125)
c-caq: kh*pco2
c-mg: caq*44.01*1000
c-hh: sqrt(k1*caq+10^(-pkw))
c-phc: -log10(hh)
c-ion: 100*hh/caq
c-ce: kh25*pce
c-mge: ce*44.01*1000
c-phe: -log10(sqrt(k125*ce+1e-14))
c-c25: kh25*pco2
c-ph25: -log10(sqrt(k125*c25+1e-14))
c-cs: kh25*3
c-phs: -log10(sqrt(k125*cs))
c-rkh: kh25/kh
c-dn: pn-phc
c-ohc: 10^(-pkw)/hh
c-hn0: 10^(-pn)
c-rn: 10^dn
---
## L'acqua del condensatore {#condensatore}

La stazione meteorologica a qualche chilometro da {{colonia}} non misura soltanto vento e temperatura. Sul tetto un condensatore raffredda l'aria umida del pianeta e ne raccoglie l'acqua: una riserva d'emergenza, nel caso in cui l'impianto principale si guasti. Davide Orsini, il tecnico che cura la stazione, ha un problema con le tubazioni di rame che portano l'acqua al serbatoio. Dopo pochi mesi mostrano chiazze verdastre e piccole perdite. L'acqua del condensatore, appena raccolta, ha un pH di circa 4,5, e anche dopo qualche ora nel serbatoio, alla temperatura esterna, resta intorno a 4,7.

Davide pensa a una contaminazione dell'impianto. Hana Rautio, chiamata a dare un parere, gli fa notare che l'acqua è stata condensata dall'aria di {{pianeta}}, e che l'aria di {{pianeta}} contiene il {{co2p|1}}% di anidride carbonica. La spiegazione dell'acidità sta tutta in quel numero, in una legge dei gas disciolti e in un equilibrio acido-base.

## Quanto gas si scioglie: la legge di Henry {#henry}

Un gas a contatto con un liquido vi si scioglie in parte, finché le molecole che entrano nel liquido e quelle che ne escono si bilanciano. La legge di Henry, presentata nel capitolo [Soluzioni e concentrazione](unit:chemistry-12#henry) del libro, dice che all'equilibrio la concentrazione del gas disciolto è proporzionale alla sua pressione parziale:

$$[\mathrm{CO_2(aq)}] = K_\mathrm{H}\, p_\mathrm{CO_2} .$$

La costante $K_\mathrm{H}$ dipende dal gas, dal solvente e dalla temperatura. Per l'anidride carbonica in acqua a 25 gradi vale circa {{kh25|4}} moli per litro e per atmosfera. La pressione parziale è il prodotto della frazione del gas per la pressione totale. Sulla Terra la frazione di anidride carbonica è di circa lo 0,042%, e la pressione parziale è di circa {{pce|5}} atmosfere. Su {{pianeta}} la frazione è il {{co2p|1}}% e la pressione totale è di {{pBar|2}} bar, quindi la pressione parziale vale circa {{pco2|4}} atmosfere: circa {{rp|0}} volte quella terrestre.

La costante di Henry diminuisce quando la temperatura aumenta, come sa chiunque abbia aperto una bevanda gassata tiepida. Il gas si scioglie liberando calore, e il principio di Le Chatelier prevede che il riscaldamento sposti l'equilibrio verso il gas libero. Le misure di laboratorio, raccolte in formule che descrivono la costante fra 0 e 90 gradi, danno a {{Tc|0}} gradi un valore di circa {{kh|4}} moli per litro e per atmosfera, circa {{rkh|1}} volte più piccolo di quello a 25 gradi.

Il risultato per l'acqua lasciata all'aperto su {{pianeta}} è una concentrazione di anidride carbonica disciolta di circa

$$[\mathrm{CO_2(aq)}] = {{kh|4}} \times {{pco2|4}} \approx {{caq}} \ \mathrm{mol/L},$$

cioè circa {{mg|0}} milligrammi per litro. Un'acqua terrestre in equilibrio con l'aria a 25 gradi ne contiene circa {{ce}} moli per litro, meno di un milligrammo per litro.

## L'acido che nasce dal gas {#carbonico}

L'anidride carbonica disciolta reagisce in piccola parte con l'acqua e forma acido carbonico, $\mathrm{H_2CO_3}$. Le due specie sono in equilibrio rapido e, poiché è difficile distinguerle in soluzione, i chimici le trattano insieme come un'unica specie, scritta $\mathrm{CO_2(aq)}$ oppure $\mathrm{H_2CO_3^*}$. Questa specie è un acido debole di Brønsted, e anche biprotico, cioè capace di cedere due protoni uno dopo l'altro:

$$\mathrm{CO_2(aq)} + 2\,\mathrm{H_2O} \rightleftharpoons \mathrm{H_3O^+} + \mathrm{HCO_3^-} \qquad K_1 ,$$

$$\mathrm{HCO_3^-} + \mathrm{H_2O} \rightleftharpoons \mathrm{H_3O^+} + \mathrm{CO_3^{2-}} \qquad K_2 .$$

Come per gli altri acidi poliprotici discussi nel paragrafo [Acidi poliprotici](unit:chemistry-21#poliprotici), la seconda costante è molto più piccola della prima. A {{Tc|0}} gradi $\mathrm{p}K_1$ vale circa {{pka1|2}} e $\mathrm{p}K_2$ circa {{pka2|2}}. A 25 gradi i valori corrispondenti sono 6,35 e 10,33: la temperatura cambia poco la prima costante, molto meno di quanto cambi la solubilità del gas.

Lo ione idrogenocarbonato, $\mathrm{HCO_3^-}$, è la base coniugata dell'acido carbonico e insieme l'acido coniugato dello ione carbonato. È quindi anfotero come l'acqua. Questa doppia natura avrà un ruolo centrale nelle terrazze di travertino, discusse in un altro modulo.

## Il pH dell'acqua in equilibrio con l'aria {#calcolo}

Il calcolo segue lo schema del paragrafo [Acidi deboli e costante di acidità](unit:chemistry-21#deboli) del libro, con una differenza importante. In una soluzione di acido acetico preparata in laboratorio la quantità totale di acido è fissa, e una parte si dissocia. Nell'acqua a contatto con l'aria è invece fissa la concentrazione dell'anidride carbonica disciolta, perché l'atmosfera ne fornisce sempre di nuova al posto di quella che si dissocia. Il calcolo, per questo, è più semplice.

Si trascurano per ora la seconda dissociazione e l'autoionizzazione dell'acqua. Ogni molecola che si dissocia produce uno ione ossonio e uno ione idrogenocarbonato, quindi le due concentrazioni sono uguali. L'espressione della costante diventa

$$K_1 = \frac{[\mathrm{H_3O^+}][\mathrm{HCO_3^-}]}{[\mathrm{CO_2(aq)}]} = \frac{[\mathrm{H_3O^+}]^2}{[\mathrm{CO_2(aq)}]} \qquad \Rightarrow \qquad [\mathrm{H_3O^+}] = \sqrt{K_1\,[\mathrm{CO_2(aq)}]} .$$

Con i valori di {{pianeta}} a {{Tc|0}} gradi si ottiene una concentrazione di ione ossonio di circa {{hh}} moli per litro, cioè un pH di circa {{phc|2}}. È il valore che Davide trova nel serbatoio dopo qualche ora all'aperto.

Le due approssimazioni vanno controllate. La seconda dissociazione produce ione carbonato in quantità pari a circa $K_2$, cioè dell'ordine di $10^{-10}$ moli per litro: oltre centomila volte meno dell'idrogenocarbonato, una quantità trascurabile. L'autoionizzazione dell'acqua produrrebbe da sola ioni ossonio a una concentrazione di circa {{hn0}} moli per litro, ma in una soluzione già acida viene respinta dagli ioni ossonio dell'acido, e la concentrazione dello ione idrossido scende a circa {{ohc}} moli per litro. Il suo contributo agli ioni ossonio è altrettanto piccolo. Infine si può controllare quanta parte dell'anidride carbonica disciolta si trova in forma ionizzata: circa il {{ion|1}}%, una frazione piccola, come si addice a un acido debole.

## Un acido più forte di quanto sembri {#idratazione}

Il valore di $\mathrm{p}K_1$ usato nel calcolo, circa 6,4, farebbe dell'acido carbonico un acido più debole dell'acido acetico, che ha $\mathrm{p}K_\mathrm{a}$ 4,76. Il confronto inganna. La costante $K_1$ si riferisce a tutta l'anidride carbonica disciolta, ma soltanto una piccola parte di essa, circa due molecole su mille a 25 gradi, si trova davvero in forma di acido carbonico, $\mathrm{H_2CO_3}$; il resto è anidride carbonica circondata da molecole d'acqua, che come tale non cede protoni. La reazione di idratazione,

$$\mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{H_2CO_3} ,$$

è inoltre lenta: impiega decine di secondi per raggiungere l'equilibrio, un tempo lunghissimo rispetto ai trasferimenti di protone, che avvengono in frazioni di microsecondo.

Se si considera soltanto la piccola frazione idratata, l'acido carbonico vero ha un $\mathrm{p}K_\mathrm{a}$ vicino a 3,5, ed è quindi più forte dell'acido acetico. La costante apparente $K_1$ è il prodotto della costante di idratazione e della costante di dissociazione dell'acido vero. Per i calcoli sulle acque naturali conviene usare la costante apparente, perché le analisi misurano l'anidride carbonica disciolta totale e non le singole forme. La distinzione diventa importante in biologia: nei globuli rossi un enzima, l'anidrasi carbonica, accelera l'idratazione di milioni di volte, e senza di esso il sangue non riuscirebbe a scaricare nei polmoni l'anidride carbonica raccolta nei tessuti nel poco tempo in cui attraversa i capillari.

## Il controllo della carica {#carica}

Un modo indipendente per verificare il calcolo è il bilancio delle cariche. Una soluzione è sempre elettricamente neutra: la somma delle cariche positive deve uguagliare quella delle cariche negative. Nell'acqua del serbatoio le sole specie cariche sono lo ione ossonio, lo ione idrogenocarbonato, lo ione carbonato e lo ione idrossido, quindi

$$[\mathrm{H_3O^+}] = [\mathrm{HCO_3^-}] + 2\,[\mathrm{CO_3^{2-}}] + [\mathrm{OH^-}] .$$

Il coefficiente 2 compare perché ogni ione carbonato porta due cariche negative. Con i valori trovati il secondo e il terzo termine del membro destro sono almeno mille volte più piccoli del primo, e l'uguaglianza si riduce a $[\mathrm{H_3O^+}] = [\mathrm{HCO_3^-}]$, l'ipotesi da cui si era partiti. Il bilancio delle cariche è uno strumento generale: nelle acque delle sorgenti, ricche di ioni calcio, sodio e cloruro, conterrà molti più termini, e sarà la chiave per capire perché alcune sorgenti sono acide e altre basiche.

## Tre acque a confronto {#confronto}

Lo stesso calcolo, ripetuto in condizioni diverse, mostra quale dei fattori pesa di più.

| Acqua | Temperatura | $p_\mathrm{CO_2}$ (atm) | $[\mathrm{CO_2(aq)}]$ (mol/L) | pH |
|---|---|---|---|---|
| Pioggia pulita sulla Terra | 25 °C | {{pce|5}} | {{ce}} | {{phe|2}} |
| Condensatore di {{pianeta}}, appena raccolta | 25 °C | {{pco2|4}} | {{c25}} | {{ph25|2}} |
| Serbatoio all'aperto su {{pianeta}} | {{Tc|0}} °C | {{pco2|4}} | {{caq}} | {{phc|2}} |

Il primo valore, circa 5,6, è quello che i chimici dell'atmosfera usano come riferimento per la pioggia pulita; si parla di pioggia acida soltanto per valori più bassi, dovuti all'anidride solforosa e agli ossidi di azoto. Il secondo valore spiega l'acqua appena uscita dal condensatore, che si raffredda a circa 25 gradi e in quelle condizioni scioglie più gas. Il terzo è l'acqua che, scaldandosi nel serbatoio, perde una parte dell'anidride carbonica e risale di qualche decimo di unità.

Conviene confrontare il pH del serbatoio con la neutralità alla stessa temperatura. A {{Tc|0}} gradi l'acqua neutra ha pH {{pn|2}}; l'acqua del serbatoio ha pH {{phc|2}}, cioè {{dn|1}} unità più basso. La concentrazione di ione ossonio è circa {{rn|0}} volte quella dell'acqua neutra calda, una differenza reale e sufficiente a corrodere il rame. Un'acqua di seltz, saturata di anidride carbonica a circa tre atmosfere, ha un pH vicino a {{phs|1}}: la corrosività dell'acqua di {{pianeta}} è a metà strada fra la pioggia terrestre e una bevanda gassata.

## Che cosa fare con le tubazioni {#rimedi}

La conclusione di Hana è che l'installatore ha scelto le tubazioni pensando a un'acqua terrestre. Il rame si corrode lentamente in un'acqua leggermente acida e povera di sali, perché lo ione ossonio attacca lo strato di ossido che lo proteggerebbe. Le soluzioni possibili sono tre, e ciascuna ha un costo.

La prima è cambiare materiale e usare tubi di plastica o di acciaio inossidabile, insensibili a un'acqua con pH intorno a 4,7. La seconda è togliere il gas: un'acqua scaldata e agitata all'aria perde anidride carbonica, ma su {{pianeta}} l'aria stessa ne è ricca, e l'acqua non può scendere sotto la concentrazione fissata dalla legge di Henry. La terza è aggiungere una base: far passare l'acqua su granuli di calcare la neutralizza in parte e la arricchisce di ioni calcio e idrogenocarbonato, che la rendono anche più adatta da bere. È la stessa soluzione che usano molti impianti di dissalazione sulla Terra, dove l'acqua prodotta è troppo povera di sali e va remineralizzata. Davide sceglie la terza, e il modulo sul caso della miniera mostra come si calcola quanta base serve.

::: sintesi Che cosa portarsi via
- La legge di Henry lega la concentrazione di un gas disciolto alla sua pressione parziale; la costante diminuisce con la temperatura.
- L'anidride carbonica disciolta è un acido debole biprotico: $\mathrm{p}K_1 \approx {{pka1|2}}$ e $\mathrm{p}K_2 \approx {{pka2|2}}$ a {{Tc|0}} °C.
- In equilibrio con l'aria la concentrazione di $\mathrm{CO_2(aq)}$ è fissa, e $[\mathrm{H_3O^+}] = \sqrt{K_1[\mathrm{CO_2(aq)}]}$.
- L'acqua all'aperto su {{pianeta}} ha pH di circa {{phc|2}}, più acida della pioggia terrestre e della neutralità a quella temperatura.
:::

## Domande di controllo {#controllo}

::: esercizio La pressione parziale [base]
Calcola la pressione parziale dell'anidride carbonica su {{pianeta}} e il rapporto con quella terrestre, sapendo che la frazione è il {{co2p|1}}%, la pressione totale {{pBar|2}} bar e che sulla Terra la frazione è lo 0,042% di circa un'atmosfera.
>>> soluzione
$p_\mathrm{CO_2} = {{co2|4}} \times {{pBar|2}}\ \mathrm{bar} \approx {{pco2|4}}$ atm, tenendo conto che un'atmosfera vale 1,013 bar. Il rapporto con il valore terrestre, {{pce|5}} atm, è circa {{rp|0}}.
:::

::: esercizio Raffreddare il serbatoio [medio]
Se l'acqua del serbatoio venisse raffreddata a 25 °C e lasciata di nuovo in equilibrio con l'aria del pianeta, il pH salirebbe o scenderebbe? Spiega il ruolo della costante di Henry e di $K_1$.
>>> soluzione
Scenderebbe, fino a circa {{ph25|2}}. A 25 °C la costante di Henry è circa {{rkh|1}} volte più grande, quindi si scioglie più gas; $K_1$ cambia poco ({{pk125|2}} contro {{pka1|2}} in scala logaritmica). Poiché $[\mathrm{H_3O^+}]$ è proporzionale alla radice di $K_1[\mathrm{CO_2(aq)}]$, prevale l'aumento del gas disciolto.
:::

::: esercizio Un'approssimazione da verificare [medio]
Nel calcolo del pH del serbatoio si è trascurata la seconda dissociazione. Stima la concentrazione dello ione carbonato e confrontala con quella dello ione idrogenocarbonato.
>>> soluzione
Con $[\mathrm{HCO_3^-}] = [\mathrm{H_3O^+}]$ l'espressione di $K_2$ dà $[\mathrm{CO_3^{2-}}] = K_2 \approx 10^{-{{pka2|1}}}$ mol/L, circa $10^{-10}$. Lo ione idrogenocarbonato è circa {{hh}} mol/L: il carbonato è oltre centomila volte meno abbondante e il suo contributo agli ioni ossonio è trascurabile.
:::

::: esercizio Acido carbonico e acido acetico [avanzato]
Spiega perché l'acido carbonico, con una costante apparente $\mathrm{p}K_1 \approx 6{,}4$, è in realtà un acido più forte dell'acido acetico. Che cosa misura la costante apparente?
>>> soluzione
Soltanto circa due molecole su mille di anidride carbonica disciolta sono idratate in $\mathrm{H_2CO_3}$, e soltanto queste cedono protoni. La costante apparente si riferisce a tutta l'anidride carbonica disciolta ed è il prodotto della costante di idratazione, circa $2 \times 10^{-3}$, per quella dell'acido vero, che ha $\mathrm{p}K_\mathrm{a}$ vicino a 3,5, minore di 4,76.
:::
