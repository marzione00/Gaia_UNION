---
id: m13
titolo: L'acqua acida della miniera Dumar
sottotitolo: Caso di studio sull'acqua ottenuta fondendo il ghiaccio di una miniera ormai chiusa, che arrivava alla colonia abbastanza acida da corrodere i raccordi di rame; la pressione necessaria a fondere il ghiaccio, l'anidride carbonica sciolta secondo la legge di Henry, l'equilibrio dell'acido carbonico, il pH in un sistema aperto e la soluzione con una colonna di degasaggio e un filtro di calcare
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: pH ed equilibrio di un acido debole; soluzioni tampone e relazione di Henderson e Hasselbalch; costante di equilibrio e composizione; energia libera di Gibbs e quoziente di reazione
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «Composizione, attività e minimo di Gibbs», «Un equilibrio conduce a un'equazione quadratica» e «Una coppia coniugata e la resistenza alle perturbazioni»; London South Bank University, Water Structure and Science, pagina sull'anidride carbonica; le misure della miniera sono di fantasia
---
## Una miniera di ghiaccio {#miniera}

La miniera Dumar estraeva ghiaccio d'acqua, la principale riserva idrica della colonia {{colonia}}. È chiusa da undici anni, da quando il filone si è esaurito; all'ingresso restano serbatoi, container e macchine ferme. Ambrogina Tomasello, che allora si occupava della qualità dell'acqua, racconta alla classe di Tecla Pedrazzini un episodio dei primi mesi di attività. L'acqua consegnata alla colonia era limpida e senza odore, ma dopo qualche settimana nei bagni comparvero macchie verdi azzurre sotto i rubinetti, e alcuni raccordi di rame dell'impianto cominciarono a perdere. L'acqua aveva un sapore leggermente aspro, e il pH misurato era circa 4,0. Il caso è istruttivo perché la causa stava nell'aria del pianeta, e i calcoli per trovarla sono quelli dell'equilibrio di un acido debole.

## Perché i serbatoi erano pressurizzati {#pressione}

Con una pressione esterna di {{pBar|2}} bar l'acqua liquida esiste soltanto in un intervallo stretto di temperature: bolle già a circa 33 gradi, e fondere il ghiaccio in un recipiente aperto avrebbe disperso molta acqua sotto forma di vapore. Per fondere il ghiaccio e pompare l'acqua, i minatori lo scioglievano in serbatoi chiusi e riscaldati a circa 20 gradi, mantenuti alla pressione di un bar. Per pressurizzarli usavano il gas più a portata di mano: l'aria del pianeta, compressa venti volte. Quell'aria è per circa tre quarti anidride carbonica, e nei serbatoi la pressione parziale dell'anidride carbonica era quindi di circa 0,73 bar, oltre mille volte quella dell'aria terrestre.

## Quanta anidride carbonica si scioglie {#henry}

Un gas si scioglie in un liquido in quantità proporzionale alla sua pressione parziale sopra il liquido: è la legge di Henry, valida per soluzioni diluite. Per l'anidride carbonica in acqua a 20 gradi la costante vale circa 0,039 moli per litro e per atmosfera. Con una pressione parziale di 0,72 atmosfere, la concentrazione dell'anidride carbonica disciolta nei serbatoi era
$$C=0{,}039\cdot0{,}72\approx0{,}028\ \text{moli per litro}.$$
Arcangelo Iacobelli fa notare che è un valore enorme rispetto all'acqua terrestre esposta all'aria, che ne contiene meno di un millesimo di questa quantità: l'acqua dei serbatoi era, in pratica, acqua gassata.

## L'acido carbonico e il pH {#ph}

Una piccola parte dell'anidride carbonica disciolta reagisce con l'acqua formando acido carbonico, che cede ioni idrogeno. Per i calcoli si usa un equilibrio complessivo,
$$\mathrm{CO_2}+\mathrm{H_2O}\rightleftharpoons\mathrm H^++\mathrm{HCO_3^-},\qquad K_{a1}=\frac{a_{\mathrm H^+}a_{\mathrm{HCO_3^-}}}{a_{\mathrm{CO_2}}},$$
con $pK_{a1}\approx6{,}38$ a 20 gradi. Nell'approssimazione di soluzione ideale diluita, con le concentrazioni divise per una mole al litro e trascurando gli ioni prodotti dall'acqua stessa, l'elettroneutralità impone che le concentrazioni di ioni idrogeno e di ioni bicarbonato siano uguali, $x$.

Qui compare una differenza importante rispetto all'acido debole di un esercizio di laboratorio. In un recipiente chiuso con una quantità fissata di acido, la parte che si dissocia viene sottratta all'acido indissociato, e l'equilibrio porta all'equazione quadratica $x^2/(C-x)=K_a$. Nei serbatoi, invece, l'anidride carbonica che reagisce viene subito rimpiazzata da altra che si scioglie dal gas sovrastante, e la sua concentrazione resta fissata dalla legge di Henry. Il sistema è aperto verso il gas, e l'equilibrio diventa semplicemente
$$\frac{x^2}C=K_{a1},\qquad x=\sqrt{K_{a1}C}\approx\sqrt{4{,}17\cdot10^{-7}\cdot0{,}028}\approx1{,}08\cdot10^{-4}.$$
Il pH è $-\log_{10}x\approx3{,}97$, in accordo con il valore misurato. Lo stesso calcolo per l'acqua esposta all'aria aperta del pianeta, con una pressione parziale di 0,036 atmosfere, dà un pH di circa 4,6; per l'acqua esposta all'aria terrestre, con circa 0,00042 atmosfere di anidride carbonica, dà circa 5,6, il valore noto della pioggia non inquinata. Ambrogina osserva che il risultato dipende dalla radice quadrata della pressione: moltiplicare la pressione parziale per cento abbassa il pH di una sola unità.

## Perché il rame si scioglieva {#rame}

Un'acqua così acida e ricca di anidride carbonica libera scioglie lentamente il rame dei tubi e dei raccordi: il metallo si ossida e passa in soluzione come ione rame, che con il bicarbonato forma depositi verdi azzurri dove l'acqua ristagna o evapora. Le perdite comparivano nei punti di saldatura e nelle curve, dove la parete è più sottile o l'acqua più turbolenta. Il rame disciolto, oltre a danneggiare l'impianto, dava all'acqua un sapore metallico e non era desiderabile da bere a lungo.

## Le soluzioni discusse {#soluzioni}

La squadra di Ambrogina discusse tre interventi. Il primo era pressurizzare i serbatoi con un altro gas, per esempio l'azoto separato dall'aria del pianeta. L'idea risolveva il problema alla radice, ma la separazione dei gas richiedeva un impianto che la miniera non aveva. Il secondo era togliere l'anidride carbonica dall'acqua prima della distribuzione, facendola scorrere in una colonna dove incontrava un flusso di aria della colonia, povera di anidride carbonica: il gas disciolto passava nell'aria, come fa una bibita gassata lasciata aperta. Con la colonna la concentrazione scendeva a circa $2\cdot10^{-4}$ moli per litro, e il pH risaliva intorno a 5. Era un miglioramento, ma l'acqua restava aggressiva.

Il terzo intervento, adottato insieme al secondo, fu un filtro di calcare: l'acqua attraversava una colonna di carbonato di calcio, che reagisce con l'anidride carbonica rimasta secondo $\mathrm{CaCO_3}+\mathrm{CO_2}+\mathrm{H_2O}\to\mathrm{Ca^{2+}}+2\,\mathrm{HCO_3^-}$. Ogni millimole di calcare sciolta consuma una millimole di anidride carbonica e produce due millimoli di bicarbonato. Ambrogina regolò il filtro in modo che all'uscita il bicarbonato valesse circa 1,6 millimoli per litro, sciogliendo circa 80 milligrammi di calcare per litro, mentre l'anidride carbonica residua restava intorno a 0,2 millimoli per litro. L'acqua conteneva allora un acido debole e la sua base coniugata in quantità confrontabili: era una soluzione tampone, e la relazione di Henderson e Hasselbalch dava
$$\mathrm{pH}=pK_{a1}+\log_{10}\frac{[\mathrm{HCO_3^-}]}{[\mathrm{CO_2}]}=6{,}38+\log_{10}8\approx7{,}3.$$
Il calcio disciolto contribuiva inoltre a formare sulle pareti dei tubi un sottile strato protettivo. Dopo qualche mese le macchie smisero di comparire.

## Che cosa insegna il caso {#lezione}

Tecla riassume tre lezioni. La prima riguarda il modello: lo stesso equilibrio dell'acido carbonico porta a un'equazione quadratica in un recipiente chiuso e a una radice quadrata in un sistema aperto verso il gas, e scegliere il modello giusto significa chiedersi che cosa resta fissato. La seconda riguarda l'ambiente del pianeta: un'atmosfera di anidride carbonica rende acida qualunque acqua che vi resti esposta, e le scelte tecniche che sembrano neutre, come il gas usato per pressurizzare un serbatoio, possono avere conseguenze chimiche. La terza riguarda il tampone: con un acido debole e la sua base coniugata entrambi presenti, piccole variazioni dell'anidride carbonica spostano poco il pH, perché entrano attraverso il logaritmo del loro rapporto.

## Domande sul caso {#esercizi}

::: esercizio La pressione dimezzata [base]
Se i serbatoi fossero stati pressurizzati a mezzo bar, con la stessa aria, di quanto sarebbe cambiato il pH dell'acqua?
>>> soluzione
La concentrazione di anidride carbonica si dimezza, e $x=\sqrt{K_{a1}C}$ si riduce di un fattore $\sqrt2$. Il pH aumenta di $\log_{10}\sqrt2\approx0{,}15$, da circa 3,97 a circa 4,12.
:::

::: esercizio Un tampone più ricco [medio]
Con un filtro più lungo il bicarbonato arriva a 2,4 millimoli per litro e l'anidride carbonica residua scende a 0,15 millimoli per litro. Qual è il pH? Quanto calcare in più si scioglie per litro rispetto al filtro del modulo?
>>> soluzione
$\mathrm{pH}=6{,}38+\log_{10}(2{,}4/0{,}15)=6{,}38+\log_{10}16\approx7{,}58$. Il bicarbonato è aumentato di 0,8 millimoli per litro, che corrispondono a 0,4 millimoli di calcare, circa 40 milligrammi in più per litro.
:::

::: esercizio Chiuso o aperto [avanzato]
Un campione d'acqua con 0,028 moli per litro di anidride carbonica viene chiuso in una bottiglia piena, senza gas sopra. Scrivi l'equazione per $x$ e confronta la soluzione con quella del sistema aperto.
>>> soluzione
Ora l'anidride carbonica che reagisce resta sottratta al totale, e $x^2/(0{,}028-x)=4{,}17\cdot10^{-7}$, cioè $x^2+4{,}17\cdot10^{-7}x-1{,}17\cdot10^{-8}=0$. La radice positiva è circa $1{,}08\cdot10^{-4}$, praticamente uguale al sistema aperto, perché la frazione dissociata è soltanto lo 0,4 per cento. La differenza fra i due modelli diventa importante quando la frazione dissociata è grande.
:::
