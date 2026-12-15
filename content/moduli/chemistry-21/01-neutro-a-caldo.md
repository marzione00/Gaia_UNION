---
id: m01
titolo: Neutro a {{Tc|0}} gradi
sottotitolo: Il prodotto ionico dell'acqua, la neutralità e il pH quando l'acqua è calda
tipo: capitolo
livello: base
minuti: 40
luogo: colonia
concetti: acidi e basi secondo Arrhenius; acidi e basi secondo Brønsted e Lowry; autoionizzazione e prodotto ionico dell'acqua; dipendenza del prodotto ionico dalla temperatura; neutralità; pH e pOH; acidi e basi forti; misura del pH con l'elettrodo a vetro
fonti: A. V. Bandura, S. N. Lvov, The ionization constant of water over wide ranges of temperature and density, Journal of Physical and Chemical Reference Data 35 (2006) 15-30; Libro della galassia, capitolo «Acidi, basi e pH»; IUPAC, Measurement of pH. Definition, standards, and procedures, Pure and Applied Chemistry 74 (2002) 2169-2200
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-kw: 10^(-pkw)
c-pn: pkw/2
c-hn: 10^(-pn)
c-rk: kw/1e-14
c-pb: pkw-3
c-sl: 0.1984*T
c-sl25: 0.1984*298.15
c-dph: 7-pn
c-poh7: pkw-7
c-oh7: 10^(-poh7)
c-r7: oh7/1e-7
c-pk2: pkw-3.699
c-ri: sqrt(rk)
---
## Un'acqua troppo pura per essere vera {#domanda}

Il primo giorno di lavoro nel laboratorio di {{colonia}}, Hana Rautio controlla l'acqua distillata dell'impianto della colonia. La misura viene fatta come prevedono le procedure, direttamente nel serbatoio, alla temperatura a cui l'acqua esce dal distillatore e a cui si mantiene, isolata dal calore esterno, cioè circa {{Tc|0}} gradi. Il pH-metro indica {{pn|2}}. Il tecnico che l'accompagna scuote la testa: secondo lui l'acqua è acida, forse contaminata dall'anidride carbonica dell'aria, e va scartata.

Hana chiede di ripetere la misura in una cella chiusa, dopo aver fatto gorgogliare nell'acqua un gas privo di anidride carbonica. Il risultato non cambia. L'acqua è purissima, e il suo pH di {{pn|2}} è proprio quello che una chimica si aspetta a quella temperatura. Per capire perché, occorre tornare a che cosa significano le parole acido, base e neutro, e ricordare che il numero 7, associato alla neutralità da generazioni di studenti, vale soltanto a 25 gradi.

## Che cosa rende acida una soluzione {#definizioni}

La prima definizione moderna fu proposta da Svante Arrhenius alla fine dell'Ottocento: un acido è una sostanza che, sciolta in acqua, libera ioni idrogeno; una base è una sostanza che libera ioni idrossido. La definizione funziona bene per l'acido cloridrico e per l'idrossido di sodio, ma ha due limiti. Lo ione idrogeno libero, cioè un protone nudo, in acqua si lega subito a una molecola del solvente e forma lo ione ossonio, $\mathrm{H_3O^+}$. Inoltre sostanze come l'ammoniaca rendono basica l'acqua senza contenere ioni idrossido.

Nel 1923 Johannes Brønsted e Thomas Lowry proposero, indipendentemente, una definizione più generale, discussa nel paragrafo [Acidi e basi secondo Brønsted e Lowry](unit:chemistry-21#bronsted) del libro: un acido è una specie che cede un protone, una base è una specie che lo accetta. Un acido e una base agiscono sempre in coppia, perché un protone ceduto deve essere accettato da qualcuno. In questa prospettiva l'acqua è una sostanza speciale: può comportarsi da acido, cedendo un protone e diventando $\mathrm{OH^-}$, e da base, accettandone uno e diventando $\mathrm{H_3O^+}$. Le sostanze con questo doppio comportamento si dicono anfotere.

## L'acqua che reagisce con se stessa {#autoionizzazione}

Poiché l'acqua è anfotera, due sue molecole possono scambiarsi un protone:

$$\mathrm{H_2O(l)} + \mathrm{H_2O(l)} \rightleftharpoons \mathrm{H_3O^+(aq)} + \mathrm{OH^-(aq)} .$$

L'equilibrio è molto spostato a sinistra: in un litro d'acqua pura a 25 gradi, che contiene circa 55 moli di molecole, si trovano soltanto un decimilionesimo di mole di ioni ossonio e altrettanti ioni idrossido. La costante dell'equilibrio, scritta senza la concentrazione dell'acqua, che come solvente resta praticamente costante, si chiama prodotto ionico dell'acqua:

$$K_\mathrm{w} = [\mathrm{H_3O^+}][\mathrm{OH^-}] .$$

A 25 gradi vale $1{,}0 \times 10^{-14}$. Questo è il numero che fissa la neutralità a pH 7: nell'acqua pura le due concentrazioni sono uguali, e ciascuna vale la radice quadrata del prodotto, $10^{-7}$ moli per litro.

Il prodotto ionico è però una costante di equilibrio, e come tutte le costanti di equilibrio dipende dalla temperatura. La reazione di autoionizzazione assorbe calore: rompere un legame fra un protone e una molecola d'acqua per portarlo su un'altra richiede energia. Il principio di Le Chatelier, discusso nel capitolo [Perturbazioni dell'equilibrio](unit:chemistry-20#temperatura), prevede che un aumento della temperatura sposti l'equilibrio nella direzione che assorbe calore, cioè verso gli ioni. L'equazione di van 't Hoff rende quantitativa la previsione, e le misure la confermano.

| Temperatura | $K_\mathrm{w}$ | $\mathrm{p}K_\mathrm{w}$ | pH neutro |
|---|---|---|---|
| 0 °C | $1{,}1 \times 10^{-15}$ | 14,94 | 7,47 |
| 25 °C | $1{,}0 \times 10^{-14}$ | 14,00 | 7,00 |
| 37 °C | $2{,}4 \times 10^{-14}$ | 13,62 | 6,81 |
| {{Tc|0}} °C, {{pianeta}} | ${{kw}}$ | {{pkw|2}} | {{pn|2}} |
| 100 °C | $5{,}6 \times 10^{-13}$ | 12,25 | 6,13 |

A {{Tc|0}} gradi il prodotto ionico è circa {{rk|0}} volte più grande che a 25 gradi. Nell'acqua del serbatoio di {{colonia}} ci sono quindi molti più ioni ossonio che in un'acqua pura terrestre a temperatura ambiente, e altrettanti ioni idrossido in più.

## La neutralità non è un numero {#neutralita}

Il punto decisivo è la definizione di soluzione neutra. Una soluzione è neutra quando le concentrazioni dello ione ossonio e dello ione idrossido sono uguali; è acida quando prevale il primo, basica quando prevale il secondo. La definizione non menziona nessun valore di pH. Nell'acqua pura le due concentrazioni sono uguali per costruzione, perché ogni molecola che diventa $\mathrm{H_3O^+}$ ne fa diventare un'altra $\mathrm{OH^-}$: l'acqua pura è neutra a qualunque temperatura.

Il pH dell'acqua neutra si ricava dalla radice del prodotto ionico:

$$[\mathrm{H_3O^+}] = \sqrt{K_\mathrm{w}} \qquad \Rightarrow \qquad \mathrm{pH}_\text{neutro} = \tfrac{1}{2}\,\mathrm{p}K_\mathrm{w} .$$

A {{Tc|0}} gradi la concentrazione dello ione ossonio nell'acqua pura è di circa ${{hn}}$ moli per litro, e il pH vale {{pn|2}}. Il tecnico aveva confrontato il valore con 7 e aveva concluso che l'acqua fosse acida. Il confronto giusto era con {{pn|2}}, e l'acqua risultava perfettamente neutra. Un'acqua con pH 7 a quella temperatura sarebbe invece leggermente basica: la sua concentrazione di ione ossonio sarebbe {{dph|2}} unità logaritmiche sotto quella neutra, e lo ione idrossido prevarrebbe.

## pH e pOH sul pianeta {#poh}

Dal prodotto ionico si ricava una relazione che il libro scrive per 25 gradi. Prendendo il logaritmo negativo dei due membri di $K_\mathrm{w} = [\mathrm{H_3O^+}][\mathrm{OH^-}]$ si ottiene

$$\mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_\mathrm{w} ,$$

che a 25 gradi dà il familiare 14, e a {{Tc|0}} gradi dà circa {{pkw|2}}. La differenza conta nei calcoli. Una soluzione di idrossido di sodio con concentrazione $1{,}0 \times 10^{-3}$ moli per litro, che è una base forte e si dissocia completamente, ha pOH pari a 3 a qualunque temperatura, perché la concentrazione dello ione idrossido dipende soltanto da quanta base si è sciolta. Il suo pH, però, vale 11 a 25 gradi e circa {{pb|2}} nei serbatoi della colonia. Per un acido forte accade il contrario: una soluzione di acido cloridrico $1{,}0 \times 10^{-3}$ moli per litro ha pH 3 a qualunque temperatura, e il suo pOH cambia.

La regola pratica è semplice. Per gli acidi forti si calcola direttamente il pH dalla concentrazione dell'acido; per le basi forti si calcola il pOH e si passa al pH sottraendolo da $\mathrm{p}K_\mathrm{w}$, con il valore di $\mathrm{p}K_\mathrm{w}$ alla temperatura della soluzione. Chi usa 14 per abitudine, sul pianeta, sbaglia di più di un'unità e mezza.

## Contare gli ioni con la corrente {#conducibilita}

Come si misura una concentrazione di ioni così piccola? Il metodo storico, che Hana usa ancora per controllare il distillatore, è la conducibilità elettrica. Una corrente attraversa una soluzione perché gli ioni si muovono verso gli elettrodi; un'acqua senza ioni sarebbe un isolante perfetto. Alla fine dell'Ottocento Friedrich Kohlrausch e i suoi collaboratori distillarono ripetutamente l'acqua, in recipienti chiusi, fino a ottenere un liquido che conduceva sempre meno. A un certo punto la conducibilità smise di diminuire: restava la corrente portata dagli ioni che l'acqua produce da sola. Da quel valore minimo, conoscendo quanto si muovono in fretta lo ione ossonio e lo ione idrossido, si ricava la loro concentrazione, e quindi il prodotto ionico.

Oggi l'acqua ultrapura dei laboratori viene certificata proprio così: a 25 gradi la sua resistività è di circa 18,2 megaohm·centimetro (MΩ·cm), il valore limite dovuto alla sola autoionizzazione. Ogni impurezza ionica abbassa la resistività. Nel laboratorio di {{colonia}} lo strumento del distillatore indica una resistività molto più bassa, e un collaboratore inesperto potrebbe pensare a una contaminazione. La ragione è ancora la temperatura: a {{Tc|0}} gradi gli ioni prodotti dall'acqua sono circa {{ri|1}} volte più numerosi, perché la loro concentrazione cresce come la radice del prodotto ionico, e si muovono più velocemente in un liquido meno viscoso. Entrambi gli effetti aumentano la conducibilità. Per confrontare un'acqua calda con le specifiche terrestri, lo strumento deve riportare la misura alla temperatura di riferimento, con una correzione che per l'acqua quasi pura è particolarmente grande.

## Che cosa misura davvero il pH-metro {#strumento}

Il pH-metro della colonia misura una differenza di potenziale fra un elettrodo a vetro, sensibile allo ione ossonio, e un elettrodo di riferimento. La teoria, sviluppata nel capitolo [Ossidazione, riduzione ed elettrochimica](unit:chemistry-23#nernst), dice che il potenziale cambia di una quantità fissa per ogni unità di pH, e che questa quantità è proporzionale alla temperatura assoluta: circa {{sl25|1}} millivolt per unità a 25 gradi, circa {{sl|1}} millivolt a {{Tc|0}} gradi. Uno strumento tarato a 25 gradi e usato su un campione caldo sbaglierebbe la conversione da millivolt a pH.

Per questo i pH-metri moderni hanno una sonda di temperatura e una compensazione automatica. È importante capire che cosa compensa: la compensazione corregge la risposta dell'elettrodo, cioè il numero di millivolt per unità di pH. Non corregge il campione. Se una soluzione viene misurata calda e poi fredda, il suo pH reale cambia, perché cambiano il prodotto ionico e gli equilibri degli acidi e delle basi disciolti; uno strumento con compensazione automatica mostrerà correttamente due valori diversi. Le procedure della colonia, che seguono le raccomandazioni internazionali sulla misura del pH, prevedono di riportare ogni valore insieme alla temperatura di misura, nella forma «pH {{pn|2}} a {{Tc|0}} °C».

## Perché la vita non se ne accorge {#biologia}

Ci si può chiedere se un'acqua neutra con pH {{pn|2}} sia meno adatta alla vita di un'acqua neutra con pH 7. Le cellule rispondono alle concentrazioni degli ioni e al loro rapporto, e il numero del pH è soltanto il modo in cui le scriviamo. Gli enzimi di un organismo che vive a {{Tc|0}} gradi sono adattati a quella temperatura e a quel prodotto ionico, come gli enzimi umani sono adattati ai 37 gradi del corpo, dove la neutralità corrisponde a pH 6,81 e il sangue, con il suo pH di 7,4, è quindi leggermente basico. Le croste biologiche che ricoprono le rocce calde intorno a {{colonia}} prosperano in acque che, lette con le abitudini terrestri, sembrerebbero acide.

::: sintesi Che cosa portarsi via
- Un acido di Brønsted cede un protone, una base lo accetta; l'acqua può fare entrambe le cose.
- Il prodotto ionico $K_\mathrm{w} = [\mathrm{H_3O^+}][\mathrm{OH^-}]$ cresce con la temperatura, perché l'autoionizzazione assorbe calore.
- Una soluzione è neutra quando $[\mathrm{H_3O^+}] = [\mathrm{OH^-}]$; il pH neutro vale $\frac{1}{2}\mathrm{p}K_\mathrm{w}$, cioè 7 a 25 gradi e circa {{pn|2}} a {{Tc|0}} gradi.
- $\mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_\mathrm{w}$ alla temperatura della soluzione.
- Un valore di pH senza temperatura è un'informazione incompleta.
:::

## Domande di controllo {#controllo}

::: esercizio Il pH 7 caldo [base]
Una soluzione ha pH 7,00 a {{Tc|0}} °C. È acida, neutra o basica? Calcola il rapporto fra la concentrazione dello ione idrossido e quella dello ione ossonio.
>>> soluzione
È basica, perché il pH neutro a quella temperatura è circa {{pn|2}}. Il pOH vale ${{pkw|2}} - 7{,}00 \approx {{poh7|2}}$, quindi $[\mathrm{OH^-}] \approx {{oh7}}$ M contro $[\mathrm{H_3O^+}] = 1{,}0 \times 10^{-7}$ M: lo ione idrossido è circa {{r7|0}} volte più abbondante.
:::

::: esercizio La base forte nel serbatoio [base]
Calcola il pH di una soluzione di idrossido di potassio $2{,}0 \times 10^{-4}$ M a 25 °C e a {{Tc|0}} °C.
>>> soluzione
L'idrossido di potassio è una base forte, quindi $[\mathrm{OH^-}] = 2{,}0 \times 10^{-4}$ M e il pOH vale 3,70 a entrambe le temperature. Il pH vale $14{,}00 - 3{,}70 = 10{,}30$ a 25 °C e circa ${{pkw|2}} - 3{,}70 \approx {{pk2|2}}$ a {{Tc|0}} °C.
:::

::: esercizio Il ragionamento del tecnico [medio]
Il tecnico sostiene che l'acqua del serbatoio, con pH {{pn|2}}, è acida «perché il pH è minore di 7». Scrivi in tre righe la correzione, usando la definizione di neutralità.
>>> soluzione
Una soluzione è neutra quando le concentrazioni di ione ossonio e ione idrossido sono uguali. Nell'acqua pura lo sono a ogni temperatura, e a {{Tc|0}} °C questo accade a pH {{pn|2}}, metà di $\mathrm{p}K_\mathrm{w} \approx {{pkw|2}}$. Il valore 7 come soglia vale soltanto a 25 °C.
:::

::: esercizio La conducibilità del distillatore [medio]
Perché un'acqua pura a {{Tc|0}} °C conduce la corrente più di un'acqua pura a 25 °C? Indica i due effetti e stima il primo con il rapporto fra i prodotti ionici.
>>> soluzione
Il primo effetto è il numero di ioni: la concentrazione di ciascuno vale $\sqrt{K_\mathrm{w}}$, e il rapporto fra i prodotti ionici, circa {{rk|0}}, dà un fattore $\sqrt{{{rk|0}}} \approx {{ri|1}}$ nelle concentrazioni. Il secondo è la mobilità: nell'acqua calda, meno viscosa, gli ioni si muovono più velocemente verso gli elettrodi.
:::
