---
id: m02
titolo: Pesare sott'acqua
sottotitolo: Il principio di Archimede, il galleggiamento e la misura della densità per immersione nella sorgente di {{pianeta}}
tipo: capitolo
livello: applica
minuti: 50
luogo: raro:sorgente, sito:stazione
concetti: principio di Archimede; galleggiamento e densità relativa; misura della densità di solidi e liquidi; densità dei gas; unità di misura e conversioni
fonti: Archimede, Sui corpi galleggianti, libro I, nella traduzione di T. L. Heath, The Works of Archimedes, Cambridge University Press, 1897; OIML R 111-1, Weights of classes E1, E2, F1, F2, M1, M1-2, M2, M2-3 and M3, 2004, per la correzione della spinta dell'aria; Libro della galassia, capitolo «Materia, proprietà e densità», paragrafo «Il metodo di Archimede»
c-vs: 0.4
c-ws: 2.65*vs*g
c-bw: 0.9972*vs*g
c-wa: ws-bw
c-rs: ws/(ws-wa)*0.9972
c-fi: 917/997.2*100
c-fb: 917/1025*100
c-co2p: 100*co2
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
c-corr: rair*(1/997.2-1/8000)*100
c-dm: corr*10
c-bt: 1.6*1.2*0.4
c-hd: 0.12
c-mh: 1000*0.9972*hd*0.08
c-dr: hd*0.08/50*0.9972
---
## Un sasso nella sorgente {#sasso}

Accanto alla sorgente calda più vicina a {{colonia}}, Agnese Corvino ha appeso un dinamometro a un treppiede e vi ha agganciato un sasso legato con un filo sottile. Il dinamometro indica una forza; quando il sasso viene immerso nell'acqua della pozza, l'indicazione diminuisce. Gli studenti notano che il sasso sembra diventato più leggero, e la domanda della lezione è proprio questa: che cosa è cambiato, e che cosa si può imparare sul sasso dalla differenza fra le due letture.

La risposta è nel principio che porta il nome di Archimede, il matematico di Siracusa vissuto nel terzo secolo prima di Cristo. Nel primo libro del trattato *Sui corpi galleggianti* Archimede dimostra che un solido più pesante del fluido, immerso in esso, scende fino al fondo, e che diventa più leggero, nel fluido, di una quantità pari al peso del fluido che occupa il suo stesso volume. Il principio vale per i liquidi e per i gas, su qualunque pianeta.

## Da dove viene la spinta {#spinta}

In un fluido in quiete la pressione cresce con la profondità, perché ogni strato sostiene il peso degli strati sovrastanti. Per un liquido di densità $\rho_f$ l'aumento di pressione fra due quote separate da un dislivello $h$ vale

$$\Delta p = \rho_f\, g\, h .$$

Un corpo immerso riceve quindi sulla faccia inferiore una pressione maggiore che su quella superiore. Per un cubo di lato $\ell$ la differenza di forza fra le due facce è $\rho_f g \ell \cdot \ell^2 = \rho_f g V$, diretta verso l'alto; le forze sulle facce laterali si compensano a due a due. Il ragionamento si estende a corpi di forma qualsiasi con un argomento che Simon Stevin rese celebre alla fine del Cinquecento: se al posto del corpo ci fosse una porzione dello stesso fluido, essa resterebbe in equilibrio, quindi le forze di pressione sulla sua superficie bilancerebbero esattamente il suo peso. Le forze di pressione dipendono soltanto dalla forma della superficie, e restano le stesse quando il fluido viene sostituito dal corpo. La spinta vale perciò

$$S = \rho_f\, g\, V_{\mathrm{imm}} ,$$

dove $V_{\mathrm{imm}}$ è il volume immerso. La spinta dipende dalla densità del fluido e dal volume immerso; la densità e la forma del corpo non vi compaiono.

## Il peso apparente e la densità del sasso {#densita-sasso}

Il dinamometro di Agnese misura in aria il peso del sasso, $P = \rho_s g V$, e in acqua il peso apparente, cioè il peso diminuito della spinta:

$$P_{\mathrm{app}} = (\rho_s - \rho_f)\, g\, V .$$

Per un sasso di {{vs|1}} litri di granito, con densità 2,65 grammi per centimetro cubo, il dinamometro indica in aria {{ws|2}} newton. Immerso nell'acqua della sorgente, che a {{Tc|0}} gradi ha densità 0,9972 grammi per centimetro cubo, il sasso riceve una spinta di {{bw|2}} newton, e il dinamometro scende a {{wa|2}} newton.

Dalle due letture si ricava la densità senza misurare il volume. Il rapporto fra il peso in aria e la perdita di peso in acqua vale

$$\frac{P}{P - P_{\mathrm{app}}} = \frac{\rho_s g V}{\rho_f g V} = \frac{\rho_s}{\rho_f} ,$$

perché volume e gravità si semplificano. Con i numeri del sasso il rapporto dà una densità di {{rs|2}} grammi per centimetro cubo. Il metodo ha due vantaggi. Funziona con sassi di forma irregolare, il cui volume sarebbe difficile da misurare con un righello. Inoltre prescinde dalla gravità del pianeta: un dinamometro tarato sulla Terra, che su {{pianeta}} indica forze sbagliate di qualche per cento, dà comunque il rapporto giusto, perché l'errore di taratura moltiplica entrambe le letture.

## Il galleggiamento {#galleggiamento}

Un corpo meno denso del fluido, lasciato libero sott'acqua, sale, perché la spinta sul corpo interamente immerso supera il suo peso. Arrivato in superficie emerge in parte, e il volume immerso diminuisce finché la spinta eguaglia il peso. All'equilibrio

$$\rho_f\, g\, V_{\mathrm{imm}} = \rho_c\, g\, V \quad\Rightarrow\quad \frac{V_{\mathrm{imm}}}{V} = \frac{\rho_c}{\rho_f} .$$

La frazione immersa è il rapporto fra la densità del corpo e quella del fluido, detto densità relativa. Anche qui la gravità scompare: un pezzo di ghiaccio galleggia con la stessa frazione sommersa sulla Terra e su {{pianeta}}. Il ghiaccio, con densità 0,917 grammi per centimetro cubo, galleggia nell'acqua dolce a {{Tc|0}} gradi con il {{fi|1}}% del volume sotto la superficie; in un'acqua salata con densità 1,025, come quella dei mari terrestri, la frazione scende al {{fb|1}}%.

Per un corpo cavo, come una barca o un fusto chiuso, conta la densità media, cioè la massa totale divisa per il volume esterno. Un fusto d'acciaio vuoto galleggia, anche se l'acciaio è quasi otto volte più denso dell'acqua, perché il suo volume comprende l'aria interna. Una zattera di 1,6 per 1,2 metri, con un pescaggio massimo di 40 centimetri, sposta al più {{bt|3}} metri cubi d'acqua: la massa totale della zattera e del carico non può superare circa {{bt|3}} tonnellate, qualunque sia la gravità del pianeta.

## Un sasso come campione per i liquidi {#liquidi}

Lo stesso dinamometro misura anche la densità di un liquido, rovesciando il ragionamento. Si usa come campione un corpo pesante e inerte, per esempio un cilindro di vetro zavorrato, e lo si pesa tre volte: in aria, immerso in acqua e immerso nel liquido da studiare. Le due perdite di peso sono le spinte dei due liquidi sullo stesso volume, e il loro rapporto è il rapporto fra le densità:

$$\frac{\rho_{\mathrm{liq}}}{\rho_{\mathrm{acqua}}} = \frac{P - P_{\mathrm{liq}}}{P - P_{\mathrm{acqua}}} .$$

Se il cilindro perde 0,98 newton in acqua e 1,15 newton in una soluzione nutritiva, la soluzione ha una densità relativa di $1{,}15/0{,}98 \approx 1{,}17$. Ancora una volta la gravità e il volume del campione si semplificano, e la misura richiede soltanto un dinamometro ben costruito e un liquido di riferimento. Il campione deve essere abbastanza denso da affondare in tutti i liquidi da confrontare, e chimicamente inerte, perché un corpo che si scioglie o si impregna cambia volume durante la misura. Per questo si preferiscono il vetro e i metalli nobili ai sassi porosi.

## L'areometro {#areometro}

Il galleggiamento offre anche un modo rapido per misurare la densità di un liquido. L'areometro è un cilindro di vetro zavorrato in basso e terminato in alto da uno stelo sottile graduato. Immerso nel liquido, affonda finché il volume immerso sposta una massa di liquido uguale alla sua massa. In un liquido più denso affonda meno, e la superficie del liquido incontra lo stelo più in basso; la scala dello stelo, tarata con liquidi di densità nota, si legge direttamente in grammi per millilitro.

La sensibilità dipende dalla sezione dello stelo. Se lo stelo ha una sezione di 0,08 centimetri quadrati, un tratto di {{hd|2}} centimetri, poco più di un millimetro, corrisponde a un volume di circa un centesimo di millilitro e a circa {{mh|1}} milligrammi di liquido spostato. Per un areometro con un volume immerso di 50 millilitri, quel millimetro di stelo separa due densità che differiscono di circa {{dr|5}} grammi per millilitro. Uno stelo più sottile allunga la scala e rende la lettura più precisa, a prezzo di un intervallo di misura più stretto. Wanjiru Kamau, nelle serre della colonia, usa due areometri: uno per le soluzioni nutritive diluite, uno per i concentrati.

## La spinta dell'aria sulle bilance {#aria}

Anche l'aria è un fluido, e spinge verso l'alto ogni oggetto posato su una bilancia. Di solito l'effetto è trascurabile, ma nelle misure di massa più accurate va corretto, e su {{pianeta}} ha un valore diverso da quello terrestre. L'aria della colonia, con il {{co2p|0}}% di anidride carbonica e una pressione di {{pBar|2}} bar, ha una densità di circa {{rair|3}} chilogrammi per metro cubo.

Quando si pesa un litro d'acqua con una bilancia tarata con masse d'acciaio, di densità circa 8000 chilogrammi per metro cubo, l'acqua riceve una spinta dell'aria molto maggiore delle masse campione, perché occupa un volume otto volte più grande. La massa vera dell'acqua supera quella letta di una frazione pari a

$$\rho_{\mathrm{aria}}\left(\frac{1}{\rho_{\mathrm{acqua}}} - \frac{1}{\rho_{\mathrm{acciaio}}}\right) \approx {{corr|3}}\% ,$$

cioè di circa {{dm|1}} decimi di grammo per litro. Una correzione di questo ordine interessa la taratura dei recipienti volumetrici e le misure di densità con quattro o cinque cifre significative; per il lavoro quotidiano del laboratorio resta al di sotto dell'incertezza delle altre misure. Le norme internazionali sulle masse campione, come la raccomandazione R 111 dell'Organizzazione internazionale di metrologia legale, prescrivono come eseguire questa correzione.

## Domande di controllo {#controllo}

::: esercizio Il sasso più leggero [base]
Un dinamometro indica 12,0 newton per un sasso in aria e 7,5 newton con il sasso immerso nell'acqua della sorgente, di densità 0,997 grammi per centimetro cubo. Qual è la densità del sasso? Serve conoscere la gravità di {{pianeta}}?
>>> soluzione
La perdita di peso, 4,5 newton, è la spinta, cioè il peso dell'acqua spostata. Il rapporto $12{,}0/4{,}5 \approx 2{,}67$ è la densità relativa del sasso rispetto all'acqua, quindi la densità è circa $2{,}67 \times 0{,}997 \approx 2{,}66$ grammi per centimetro cubo. La gravità non serve, perché compare in entrambe le letture e si semplifica nel rapporto. Chi divide le letture per $g$ prima di fare il rapporto ottiene lo stesso risultato con un passaggio inutile.
:::

::: esercizio Il ghiaccio nella salamoia [base]
Un cubetto di ghiaccio galleggia in una salamoia delle serre e ha sommerso l'80% del volume. Qual è la densità della salamoia?
>>> soluzione
La frazione immersa è il rapporto fra le densità: $0{,}917/\rho_f = 0{,}80$, da cui $\rho_f \approx 1{,}15$ grammi per centimetro cubo. Una frazione immersa più piccola di quella in acqua dolce indica sempre un liquido più denso.
:::

::: esercizio La corona dorata [medio]
Una corona di 1000 grammi, pesata in acqua, perde il peso di 60 grammi d'acqua. L'oro ha densità 19,3 grammi per centimetro cubo e l'argento 10,5. La corona è d'oro puro?
>>> soluzione
La corona sposta 60 grammi d'acqua, quindi circa 60 centimetri cubi, e ha densità di circa $1000/60 \approx 16{,}7$ grammi per centimetro cubo. Una corona d'oro puro di 1000 grammi occuperebbe soltanto 51,8 centimetri cubi; il volume maggiore indica la presenza di un metallo meno denso, come l'argento. Il metodo dell'immersione rivela la differenza senza fondere la corona.
:::
