---
id: m03
titolo: Le terrazze che crescono di un millimetro al giorno
sottotitolo: Il sistema dei carbonati, il degassamento e la precipitazione del travertino
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:travertino
concetti: acidi poliprotici e acido carbonico; equilibri dei carbonati e precipitazione del calcare; legge di Henry; coppie coniugate; sali che cambiano il pH; neutralità
fonti: Intergovernmental Panel on Climate Change, Sixth Assessment Report, Working Group I (2021), capitolo 5, sull'acidificazione degli oceani; K. E. Bargar, Geology and thermal history of Mammoth Hot Springs, Yellowstone National Park, Wyoming, U.S. Geological Survey Bulletin 1444 (1978); B. W. Fouke e altri, Depositional facies and aqueous-solid geochemistry of travertine-depositing hot springs (Angel Terrace, Mammoth Hot Springs, Yellowstone National Park, USA), Journal of Sedimentary Research 70 (2000) 565-585; U.S. Geological Survey, Yellowstone Volcano Observatory, Travertine: Yellowstone's hydrothermal timekeeper; L. N. Plummer, E. Busenberg, Geochimica et Cosmochimica Acta 46 (1982) 1011-1040
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-pn: pkw/2
c-lk1: -356.3094-0.06091964*T+21834.37/T+126.8339*log10(T)-1684915/T^2
c-lk2: -107.8871-0.03252849*T+5151.79/T+38.92561*log10(T)-563713.9/T^2
c-pka1: -lk1
c-pka2: -lk2
c-k1: 10^lk1
c-k2: 10^lk2
c-lkc: -171.9065-0.077993*T+2839.319/T+71.595*log10(T)
c-ksp: 10^lkc
c-pksp: -lkc
c-ksp25: 10^(-171.9065-0.077993*298.15+2839.319/298.15+71.595*log10(298.15))
c-rks: ksp25/ksp
c-ca: 0.0015
c-hc: 0.005
c-co36: hc*k2/1e-6
c-om6: ca*co36/ksp
c-co38: hc*k2/1e-8
c-om8: ca*co38/ksp
c-rom: om8/om6
c-f05: 1e-10/(1e-10+k1*1e-5+k1*k2)
c-f15: k1*1e-5/(1e-10+k1*1e-5+k1*k2)
c-f07: 1e-14/(1e-14+k1*1e-7+k1*k2)
c-f17: k1*1e-7/(1e-14+k1*1e-7+k1*k2)
c-f27: k1*k2/(1e-14+k1*1e-7+k1*k2)
c-f09: 1e-18/(1e-18+k1*1e-9+k1*k2)
c-f19: k1*1e-9/(1e-18+k1*1e-9+k1*k2)
c-f29: k1*k2/(1e-18+k1*1e-9+k1*k2)
c-f011: 1e-22/(1e-22+k1*1e-11+k1*k2)
c-f111: k1*1e-11/(1e-22+k1*1e-11+k1*k2)
c-f211: k1*k2/(1e-22+k1*1e-11+k1*k2)
c-pm: (pka1+pka2)/2
c-mca: ca*40.08*1000
c-psat: 6-log10(om6)
---
## Un archivio di pietra {#archivio}

A est di {{colonia}} il terreno scende verso una valle in una serie di gradini bianchi e color crema, ciascuno orlato da un bordo sottile da cui l'acqua trabocca in piccole cascate. Le Terrazze di Qualer sono fatte di travertino, una roccia di carbonato di calcio che si deposita dalle acque calde. Selin Arıkan, la geologa che le studia, le chiama un archivio: ogni strato è stato deposto da un'acqua precisa, in un tempo preciso, e la sua composizione registra la temperatura e la chimica di quel momento.

Sulla Terra le terrazze più famose sono quelle di Mammoth Hot Springs, nel parco di Yellowstone. L'acqua vi esce a circa 73 gradi, dopo aver attraversato in profondità rocce calcaree, e deposita il travertino con una rapidità sorprendente: secondo il Servizio geologico degli Stati Uniti, circa tre millimetri al giorno, più di quanto cresca un corallo. A Qualer l'acqua sgorga a una temperatura vicina a quella della superficie, {{Tc|0}} gradi, e il meccanismo è lo stesso. Per capirlo serve il sistema dei carbonati, cioè l'insieme degli equilibri acido-base dell'anidride carbonica disciolta, incontrato nel modulo sull'acqua della stazione meteorologica.

## Tre forme dello stesso carbonio {#forme}

Il carbonio inorganico disciolto in acqua si presenta in tre forme, legate da due equilibri di trasferimento di protone: l'anidride carbonica disciolta, $\mathrm{CO_2(aq)}$, che comprende il poco acido carbonico; lo ione idrogenocarbonato, $\mathrm{HCO_3^-}$; lo ione carbonato, $\mathrm{CO_3^{2-}}$. Le costanti dei due equilibri a {{Tc|0}} gradi hanno $\mathrm{p}K_1 \approx {{pka1|2}}$ e $\mathrm{p}K_2 \approx {{pka2|2}}$.

Le proporzioni fra le tre forme dipendono soltanto dal pH. Dalle espressioni delle costanti si ricavano i rapporti

$$\frac{[\mathrm{HCO_3^-}]}{[\mathrm{CO_2(aq)}]} = \frac{K_1}{[\mathrm{H_3O^+}]}, \qquad \frac{[\mathrm{CO_3^{2-}}]}{[\mathrm{HCO_3^-}]} = \frac{K_2}{[\mathrm{H_3O^+}]} .$$

Quando il pH è uguale a $\mathrm{p}K_1$, cioè quando $[\mathrm{H_3O^+}] = K_1$, l'anidride carbonica e l'idrogenocarbonato sono presenti in quantità uguali; quando il pH è uguale a $\mathrm{p}K_2$, lo sono l'idrogenocarbonato e il carbonato. Ogni unità di pH in più moltiplica per dieci il rapporto fra la forma meno protonata e quella più protonata. La tabella riporta le frazioni del carbonio totale nelle tre forme, calcolate con le costanti a {{Tc|0}} gradi.

| pH | $\mathrm{CO_2(aq)}$ | $\mathrm{HCO_3^-}$ | $\mathrm{CO_3^{2-}}$ |
|---|---|---|---|
| 5 | {{f05|3}} | {{f15|3}} | trascurabile |
| 7 | {{f07|3}} | {{f17|3}} | {{f27|4}} |
| 9 | {{f09|3}} | {{f19|3}} | {{f29|3}} |
| 11 | trascurabile | {{f111|3}} | {{f211|3}} |

La tabella mostra un fatto che conviene ricordare: fra pH 7 e pH 9, cioè nell'intervallo delle acque naturali più comuni, quasi tutto il carbonio disciolto è idrogenocarbonato. Lo ione idrogenocarbonato prevale in un intervallo ampio perché è anfotero: può cedere un protone e diventare carbonato, o accettarne uno e tornare anidride carbonica, e il pH a cui la sua frazione è massima cade a metà fra i due $\mathrm{p}K$, circa {{pm|1}}. È anche il pH di una soluzione di bicarbonato di sodio, come mostra il paragrafo [Sali che cambiano il pH](unit:chemistry-21#sali) del libro.

## Che cosa accade quando l'acqua esce {#degassamento}

L'acqua che alimenta le terrazze ha percorso chilometri nel sottosuolo, a pressione elevata, a contatto con rocce calcaree e con gas vulcanici ricchi di anidride carbonica. In quelle condizioni ha sciolto molto gas, è diventata acida e ha attaccato il calcare:

$$\mathrm{CaCO_3(s)} + \mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{Ca^{2+}} + 2\,\mathrm{HCO_3^-} .$$

La reazione, verso destra, è la dissoluzione del calcare da parte delle acque acide, la stessa che sulla Terra scava le grotte carsiche. Quando l'acqua sgorga in superficie, la pressione scende al valore atmosferico e l'acqua contiene molta più anidride carbonica di quanta la legge di Henry ne permetta in equilibrio con l'aria. Il gas sfugge in bollicine, come da una bottiglia appena aperta. La concentrazione di $\mathrm{CO_2(aq)}$ cala, e la reazione si sposta verso sinistra: il calcio e l'idrogenocarbonato tornano a formare carbonato di calcio, che precipita.

Lo stesso processo si può leggere come un equilibrio acido-base. Togliere anidride carbonica significa togliere l'acido della coppia $\mathrm{CO_2/HCO_3^-}$. Il pH aumenta, il rapporto fra carbonato e idrogenocarbonato cresce di dieci volte per ogni unità di pH, e la concentrazione dello ione carbonato, piccolissima nell'acqua acida della profondità, sale fino a superare il limite di solubilità del carbonato di calcio. Le misure fatte a Mammoth Hot Springs mostrano che il degassamento vigoroso alza il pH dell'acqua di circa due unità lungo il percorso dalla sorgente alle pozze più basse.

## Quando un'acqua deposita calcare {#saturazione}

Il carbonato di calcio è un sale poco solubile. Il suo equilibrio di solubilità è descritto dal prodotto di solubilità:

$$\mathrm{CaCO_3(s)} \rightleftharpoons \mathrm{Ca^{2+}} + \mathrm{CO_3^{2-}}, \qquad K_\mathrm{s} = [\mathrm{Ca^{2+}}][\mathrm{CO_3^{2-}}] .$$

Per la calcite, la forma più comune, $K_\mathrm{s}$ vale circa {{ksp25}} a 25 gradi e circa {{ksp}} a {{Tc|0}} gradi. La solubilità del carbonato di calcio diminuisce quando la temperatura aumenta, un comportamento detto retrogrado e opposto a quello della maggior parte dei sali. A {{Tc|0}} gradi la costante è circa {{rks|1}} volte più piccola che a 25 gradi.

Per decidere se un'acqua deposita calcare si confronta il prodotto delle concentrazioni effettivamente presenti con il prodotto di solubilità. Il rapporto fra i due si chiama grado di saturazione, $\Omega$. Se $\Omega$ è minore di 1 l'acqua è sottosatura e scioglie il calcare; se è maggiore di 1 è sovrasatura e può depositarlo.

Si consideri un'acqua di sorgente con calcio $1{,}5 \times 10^{-3}$ moli per litro, cioè circa {{mca|0}} milligrammi per litro, e idrogenocarbonato $5{,}0 \times 10^{-3}$ moli per litro. All'uscita, ancora carica di gas, ha pH 6,0. La concentrazione del carbonato si ricava dalla seconda costante:

$$[\mathrm{CO_3^{2-}}] = \frac{K_2\,[\mathrm{HCO_3^-}]}{[\mathrm{H_3O^+}]} \approx {{co36}} \ \mathrm{mol/L}, \qquad \Omega = \frac{[\mathrm{Ca^{2+}}][\mathrm{CO_3^{2-}}]}{K_\mathrm{s}} \approx {{om6|2}} .$$

L'acqua alla sorgente è sottosatura. Poche decine di metri più a valle, dopo aver perso gran parte del gas, ha pH 8,0. L'idrogenocarbonato è cambiato poco, perché a quel pH resta la forma prevalente, ma il carbonato è cresciuto di cento volte, e $\Omega$ vale circa {{om8|0}}. L'acqua è fortemente sovrasatura e il calcare precipita. Il calcolo è semplificato: trascura il calcio e il carbonato già precipitati e il fatto che, in soluzioni con molti ioni, le concentrazioni efficaci sono un po' minori di quelle analitiche. Il risultato qualitativo resta valido: due unità di pH in più bastano a trasformare un'acqua che scioglie il calcare in un'acqua che lo deposita.

## Due cristalli per la stessa formula {#aragonite}

Al microscopio il travertino delle sorgenti più calde mostra una sorpresa. Il carbonato di calcio vi compare in due forme cristalline diverse. Vicino alle bocche delle sorgenti di Mammoth, dove l'acqua è fra 71 e 73 gradi, si depositano soprattutto aghi di aragonite, un'altra forma cristallina dello stesso composto, in cui gli ioni calcio e carbonato sono impacchettati in modo diverso. Più a valle, nelle pozze a meno di 30 gradi, prevale la calcite. Lo stesso accade nelle terrazze di Qualer, dove Selin trova ciuffi di aghi bianchi nei primi metri del percorso e cristalli più tozzi nelle pozze lontane.

L'aragonite è un po' più solubile della calcite alle condizioni della superficie, e quindi meno stabile: in tempi geologici tende a trasformarsi in calcite. Se si forma lo stesso, è perché la velocità di crescita conta quanto la stabilità. In acque calde e molto sovrasature, ricche di magnesio o di altri ioni che disturbano la crescita della calcite, i cristalli di aragonite nascono e crescono più in fretta. È un esempio di una distinzione importante in chimica: l'equilibrio dice quale prodotto è il più stabile, ma la cinetica decide quale si forma per primo.

## Perché le terrazze hanno i bordi {#bordi}

Resta da spiegare la forma. Il travertino si deposita di più dove l'acqua perde gas più velocemente, e il gas sfugge più velocemente dove l'acqua è sottile e agitata. Sul bordo di una pozza l'acqua accelera, si assottiglia e si rompe in increspature: lì il degassamento è più intenso, il pH sale di più e il calcare precipita più in fretta. Il bordo cresce, la pozza si approfondisce e l'acqua, per uscirne, deve scavalcare un bordo sempre più alto, dove il processo si ripete. Una piccola irregolarità del terreno diventa così un gradino, e una serie di gradini diventa una scalinata.

Altri fattori contribuiscono. L'acqua si raffredda scendendo, e su {{pianeta}} cede calore all'aria più lentamente che sulla Terra perché l'aria è già calda; a Mammoth il raffreddamento è più marcato e, per la solubilità retrograda, rallenta un poco la deposizione nelle pozze più basse. Sui bordi crescono tappeti di microrganismi che offrono superfici su cui i cristalli si formano più facilmente. Gli studi fatti a Mammoth hanno però concluso che la composizione dell'acqua e del travertino è decisa soprattutto da processi fisici e chimici, cioè dal degassamento e dalla temperatura.

## La stessa chimica, al contrario, negli oceani {#oceani}

Le terrazze mostrano che togliere anidride carbonica all'acqua alza il pH e favorisce la precipitazione del carbonato di calcio. Il processo inverso è in corso negli oceani della Terra. Dall'inizio dell'era industriale gli oceani hanno assorbito una parte importante dell'anidride carbonica emessa dalle attività umane. Il gas disciolto in più si comporta come un acido: abbassa il pH dell'acqua di mare, sposta l'equilibrio fra idrogenocarbonato e carbonato verso la forma protonata e riduce la concentrazione dello ione carbonato. Il pH medio della superficie oceanica è sceso di circa un decimo di unità rispetto al periodo preindustriale, e il grado di saturazione dei carbonati è diminuito.

Per molti organismi marini la diminuzione dello ione carbonato è più importante del pH in sé. Coralli, molluschi e alcune alghe planctoniche costruiscono gusci e scheletri di calcite o di aragonite, e in un'acqua meno sovrasatura spendono più energia per deporre la stessa quantità di carbonato. Le acque fredde e profonde, che sciolgono più gas, sono le prime ad avvicinarsi alla sottosaturazione per l'aragonite. Il sistema dei carbonati che costruisce le terrazze di Qualer è lo stesso che, spostato nell'altra direzione, rende più difficile la vita a chi costruisce un guscio.

## Leggere l'archivio {#leggere}

Selin preleva carote di travertino con un piccolo trapano e le taglia in sezioni sottili. Gli strati più chiari e porosi si sono formati quando l'acqua era abbondante e il degassamento rapido; quelli più densi corrispondono a periodi di flusso lento, in cui il calcare si è depositato anche dentro i pori degli strati precedenti. Nei cristalli di carbonato restano intrappolate piccole quantità di uranio, che l'acqua trasportava in soluzione. L'uranio decade in torio con un tempo noto, e il rapporto fra i due elementi permette di datare gli strati, come i laboratori terrestri fanno con i travertini e con le stalattiti.

Il sistema dei carbonati collega quindi tre scale di tempo. In una frazione di secondo i protoni passano da una specie all'altra; in qualche minuto il gas sfugge dall'acqua che scorre sulla terrazza; in millenni si accumula un archivio di pietra che registra la storia delle sorgenti. A tutte e tre le scale la chiave è lo stesso spostamento di equilibrio: togliere anidride carbonica alza il pH e fa precipitare il calcare.

::: sintesi Che cosa portarsi via
- Il carbonio inorganico disciolto esiste come $\mathrm{CO_2(aq)}$, $\mathrm{HCO_3^-}$ e $\mathrm{CO_3^{2-}}$; le proporzioni dipendono soltanto dal pH.
- A pH uguale a $\mathrm{p}K_1$ o a $\mathrm{p}K_2$ le due forme coinvolte hanno concentrazioni uguali; fra pH 7 e 9 prevale l'idrogenocarbonato.
- Il degassamento toglie l'acido della coppia $\mathrm{CO_2/HCO_3^-}$: il pH sale e lo ione carbonato aumenta di dieci volte per unità di pH.
- Il grado di saturazione $\Omega = [\mathrm{Ca^{2+}}][\mathrm{CO_3^{2-}}]/K_\mathrm{s}$ decide se un'acqua scioglie o deposita calcare.
- La solubilità della calcite diminuisce con la temperatura.
:::

## Domande di controllo {#controllo}

::: esercizio Il pH di metà strada [base]
A quale pH, a {{Tc|0}} °C, l'idrogenocarbonato e il carbonato hanno la stessa concentrazione? E l'anidride carbonica e l'idrogenocarbonato?
>>> soluzione
Al pH uguale a $\mathrm{p}K_2$, circa {{pka2|2}}, per la seconda coppia; al pH uguale a $\mathrm{p}K_1$, circa {{pka1|2}}, per la prima. In entrambi i casi l'espressione della costante dà un rapporto 1 quando $[\mathrm{H_3O^+}]$ è uguale alla costante.
:::

::: esercizio Il calcare nel bollitore [medio]
Nel bollitore di una casa terrestre si forma una crosta di calcare. Spiega il fenomeno con i due fattori discussi nel modulo.
>>> soluzione
Scaldando l'acqua l'anidride carbonica disciolta sfugge, perché la sua solubilità diminuisce con la temperatura: il pH sale e aumenta lo ione carbonato. Inoltre la solubilità del carbonato di calcio è retrograda e diminuisce anch'essa con il riscaldamento. Entrambi gli effetti aumentano il grado di saturazione e il calcare precipita sulle pareti.
:::

::: esercizio Una sorgente sottosatura [avanzato]
Con i dati del modulo, calcola il pH al quale l'acqua della sorgente diventa esattamente satura, supponendo invariati il calcio e l'idrogenocarbonato.
>>> soluzione
Si richiede $[\mathrm{Ca^{2+}}]\,K_2[\mathrm{HCO_3^-}]/[\mathrm{H_3O^+}] = K_\mathrm{s}$, cioè $[\mathrm{H_3O^+}] = [\mathrm{Ca^{2+}}]K_2[\mathrm{HCO_3^-}]/K_\mathrm{s}$. A pH 6,0 il grado di saturazione è {{om6|2}}, e ogni unità di pH lo moltiplica per dieci, quindi la saturazione si raggiunge a $\mathrm{pH} = 6{,}0 - \log_{10}{{om6|2}} \approx {{psat|1}}$.
:::

::: esercizio Il guscio nell'acqua fredda [medio]
Perché le acque oceaniche fredde e profonde sono le prime a diventare sottosature per l'aragonite quando l'oceano assorbe anidride carbonica?
>>> soluzione
L'acqua fredda scioglie più anidride carbonica, perché la costante di Henry è maggiore a bassa temperatura, e le acque profonde ne accumulano altra dalla decomposizione della materia organica. Più anidride carbonica significa pH più basso e meno ione carbonato, quindi un grado di saturazione minore. Inoltre a bassa temperatura e ad alta pressione la solubilità dei carbonati è maggiore.
:::
