---
id: m02
titolo: Il muro e il tunnel
sottotitolo: Capitolo scritto fra le rovine dell'osservatorio della prima spedizione, mentre le nubi si aprono sulla stella, per capire perché nessuna fonte chimica o gravitazionale può farla brillare per miliardi di anni, quanto è alta la barriera elettrica che separa due protoni, come l'effetto tunnel la attraversa e come la catena protone-protone trasforma l'idrogeno in elio
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:osservatorio
concetti: barriera coulombiana ed effetto tunnel; picco di Gamow; catena protone-protone
fonti: Libro della galassia, capitolo «Energia dal nucleo: fusione nelle stelle», paragrafi «Prima di cominciare», «La fusione termonucleare» e «La catena protone-protone»
c-yr: year
c-dk: 4*1.007825-4.002603
c-q: dk*931.5
c-fr: 100*dk/(4*1.007825)
---
## Fra le rovine di Vapa {#vapa}

L'osservatorio di Vapa fu il primo strumento puntato sulla stella dalla prima spedizione. Da qui si misurarono l'anno del pianeta, {{yr|0}} giorni terrestri, e la distanza dalla stella, mezza unità astronomica; poi {{colonia}} costruì il proprio osservatorio, la cupola crollò e il telescopio fu portato in città. Eleonora Bassignana, l'astrofisica della colonia, vi sale con Albertina Quaglieri in un pomeriggio in cui il vento ha aperto un varco nelle nubi. Attraverso un filtro scuro la stella appare come un disco bianco, con qualche macchia. Albertina ripete la domanda per cui ha chiesto queste lezioni: come fa a brillare così da miliardi di anni senza spegnersi? Eleonora propone di rispondere in tre passi: escludere le fonti ordinarie, trovare quella giusta e capire perché, a prima vista, sembra impossibile.

## Le fonti ordinarie {#ordinarie}

Il primo passo è un conto. Se il Sole fosse fatto di carbone e ossigeno e bruciasse alla potenza con cui brilla, si consumerebbe in poche migliaia di anni. Nell'Ottocento William Thomson e Hermann von Helmholtz proposero una fonte più duratura: una stella che si contrae lentamente libera energia gravitazionale e si scalda. Il calcolo dava al Sole una trentina di milioni di anni. I geologi, che vedevano montagne erose e strati spessi chilometri, chiedevano centinaia di milioni di anni: Charles Darwin, nella prima edizione dell'Origine delle specie, aveva stimato in circa trecento milioni di anni il tempo necessario all'erosione di una sola regione dell'Inghilterra meridionale, il Weald. Le datazioni radiometriche avrebbero poi dato alla Terra 4,54 miliardi di anni. Serviva una fonte cento volte più duratura della gravità e milioni di volte più ricca della chimica, per chilogrammo di combustibile.

## Quattro protoni e un nucleo d'elio {#bilancio}

La fonte è la fusione dell'idrogeno in elio. Eleonora scrive le masse: un atomo d'idrogeno vale 1,007825 unità di massa atomica, un atomo d'elio-4 vale 4,002603. Quattro atomi d'idrogeno pesano 4,031300 unità, e l'elio che ne nasce ne pesa {{dk|6}} di meno, circa lo {{fr|2}}% della massa iniziale. Moltiplicata per $c^2$, quella massa vale
$$Q=(4m_{\rm H}-m_{\rm He})c^2\approx{{q|1}}\ \text{MeV}$$
per ogni nucleo d'elio formato. Per chilogrammo d'idrogeno sono circa $6\cdot10^{14}$ joule, venti milioni di volte più dell'energia del carbone. Con questa fonte il Sole può brillare per una decina di miliardi di anni.

## Il muro elettrico {#barriera}

Il secondo passo sembra però chiudere la strada. Due protoni hanno la stessa carica e si respingono. Perché la forza nucleare li unisca devono arrivare a un paio di femtometri l'uno dall'altro, e a quella distanza l'energia potenziale elettrica vale
$$U=\frac{e^2}{4\pi\varepsilon_0\,r}\approx\frac{1{,}44\ \text{MeV fm}}{2\ \text{fm}}\approx0{,}7\ \text{MeV}.$$
È una barriera di alcune centinaia di kiloelettronvolt. Nel nucleo del Sole la temperatura vale circa 15,7 milioni di kelvin, enorme rispetto a qualunque fiamma, eppure l'energia termica tipica $kT$ è di appena 1,35 keV, cinquecento volte meno della barriera. Nella distribuzione delle velocità di un gas, la frazione di particelle con un'energia pari a cinquecento volte $kT$ vale circa $e^{-500}$, un numero con più di duecento zeri dopo la virgola. Il Sole contiene circa $10^{57}$ protoni: secondo la fisica classica, nessuno di essi avrebbe mai l'energia per scavalcare il muro, e il Sole sarebbe buio.

## Il tunnel {#tunnel}

La soluzione arrivò con la meccanica quantistica. Nel 1928 George Gamow aveva spiegato il decadimento alfa con l'effetto tunnel: una particella descritta da un'onda può attraversare una barriera più alta della sua energia, con una probabilità piccola ma diversa da zero. L'anno seguente Robert Atkinson e Fritz Houtermans applicarono la stessa idea alle stelle. Per due protoni con energia relativa $E$, molto minore della barriera, la probabilità di attraversarla vale circa
$$P_{\rm tunnel}\approx e^{-\sqrt{E_G/E}},$$
dove $E_G$, l'**energia di Gamow**, vale circa 493 keV per due protoni. A 6 keV la probabilità è di circa uno su diecimila: piccola, ma infinitamente più grande di $e^{-500}$. Il tunnel trasforma un evento impossibile in un evento raro, e una stella, per durare, ha bisogno proprio di reazioni rare.

Il ritmo delle reazioni dipende quindi da due fattori che vanno in direzioni opposte. Il numero di coppie di protoni con energia $E$ diminuisce come $e^{-E/kT}$; la probabilità di tunnel cresce rapidamente con $E$. Il loro prodotto ha un massimo stretto, il **picco di Gamow**, all'energia
$$E_0=\left(\frac{E_G\,(kT)^2}{4}\right)^{1/3},$$
che nel nucleo del Sole vale circa 6 keV, poco più di quattro volte l'energia termica. Quasi tutte le reazioni avvengono in una finestra di pochi kiloelettronvolt attorno a questo valore: sono le coppie abbastanza veloci da avere qualche possibilità di tunnel e abbastanza numerose da contare.

## La catena protone-protone {#pp}

Il terzo passo è la sequenza delle reazioni, ricostruita da Hans Bethe e Charles Critchfield nel 1938. Il primo passo è l'unione di due protoni in un deuterone, con l'emissione di un positrone e di un neutrino. Mentre i due protoni sono vicini, uno di essi deve trasformarsi in neutrone per decadimento beta, un processo dell'interazione debole, rarissimo. Un protone nel nucleo del Sole aspetta in media una decina di miliardi di anni prima di reagire così. Eleonora osserva che proprio questa lentezza è una fortuna: se il primo passo fosse rapido, il Sole avrebbe consumato il suo idrogeno da tempo. Il secondo passo è rapido: il deuterone cattura un altro protone in pochi secondi e diventa elio-3, emettendo un fotone gamma. Il terzo unisce due nuclei di elio-3 in un elio-4, restituendo due protoni.

Il bilancio netto trasforma quattro protoni in un elio-4, due positroni e due neutrini. I positroni si annichilano subito con gli elettroni del plasma, e l'energia totale vale i {{q|1}} MeV calcolati con le masse; i neutrini ne portano via circa il due per cento e lasciano la stella in pochi secondi, mentre il resto scalda il gas. Quel calore impiega decine di migliaia di anni per farsi strada fino alla superficie, assorbito e riemesso innumerevoli volte.

## Le reazioni misurate sottoterra {#luna}

Albertina chiede se qualcuno abbia mai visto queste reazioni alle energie delle stelle. Eleonora risponde che è una delle misure più difficili della fisica nucleare. Alle energie del picco di Gamow le reazioni sono così rare che in laboratorio, con fasci intensi e bersagli densi, se ne producono pochi eventi al mese, e i raggi cosmici che attraversano gli strumenti producono un fondo molto più alto. Per questo l'esperimento LUNA è stato costruito nei laboratori del Gran Sasso, sotto 1400 metri di roccia che fermano quasi tutti i raggi cosmici. Nel 1999 LUNA misurò l'unione di due nuclei di elio-3, il terzo passo della catena, a energie che cadono dentro il picco di Gamow del Sole, e confermò le estrapolazioni fatte da misure a energie più alte.

Il primo passo della catena, invece, nessuno l'ha mai misurato. Con un'attesa media di dieci miliardi di anni per protone, anche il fascio più intenso, su un bersaglio d'idrogeno, ne produrrebbe meno di una in mille anni. Il suo ritmo si calcola con la teoria dell'interazione debole, verificata su altri decadimenti beta, ed è uno dei numeri meglio conosciuti dell'astrofisica senza essere mai stato misurato direttamente. La conferma arriva dal Sole stesso, attraverso i neutrini che quella reazione produce.

## Il termostato {#termostato}

Albertina chiede perché la stella brilli con tanta regolarità, se le reazioni dipendono così violentemente dalla temperatura. Eleonora risponde che è proprio questa sensibilità a stabilizzarla. Se il nucleo si scaldasse un poco, le reazioni accelererebbero, la pressione crescerebbe e il nucleo si espanderebbe, raffreddandosi; se si raffreddasse, la pressione calerebbe, la gravità lo comprimerebbe e il nucleo si riscalderebbe. La stella è un termostato che regola da sé la propria potenza. La stella del pianeta, un poco più massiccia del Sole, ha un nucleo più caldo, e lì una parte importante dell'energia viene da un'altra sequenza di reazioni, che usa il carbonio come catalizzatore e che un altro modulo racconta.

Quando le nubi si richiudono, Albertina riassume: la stella brilla perché unisce protoni, i protoni si uniscono perché attraversano un muro invece di scavalcarlo, e la stella dura miliardi di anni perché il primo passo è lentissimo.

## Il nucleo della stella del sistema {#nucleo}

Prima di scendere, Albertina chiede se la stella del pianeta funzioni allo stesso modo. Eleonora risponde che la fisica è la stessa, e che cambiano i numeri. Una stella di 1,18 masse solari ha un nucleo un po' più caldo di quello del Sole; poiché il ritmo delle reazioni cresce come una potenza alta della temperatura, bastano pochi milioni di gradi in più per raddoppiare la produzione di energia. È così che una stella appena più massiccia del Sole brilla quasi il doppio. Il ciclo del carbonio, più sensibile alla temperatura della catena dei protoni, vi conta molto più che nel Sole, e un altro modulo lo racconta.

## Domande di controllo {#controllo}

::: esercizio La massa mancante [base]
Con le masse dell'idrogeno, 1,007825 u, e dell'elio-4, 4,002603 u, calcolate la frazione di massa che si trasforma in energia nella fusione di quattro atomi d'idrogeno in uno d'elio.
>>> soluzione
La differenza vale $4\times1{,}007825-4{,}002603={{dk|6}}$ u, cioè circa lo {{fr|2}}% di 4,031300 u. L'energia vale ${{dk|6}}\times931{,}5\approx{{q|1}}$ MeV.
:::

::: esercizio Il picco di Gamow [medio]
Calcolate l'energia del picco di Gamow nel nucleo del Sole, con $E_G=493$ keV e $kT=1{,}35$ keV, e la probabilità di tunnel a quell'energia.
>>> soluzione
$E_0=(493\times1{,}35^2/4)^{1/3}=(224{,}6)^{1/3}\approx6{,}1$ keV. La probabilità vale $e^{-\sqrt{493/6{,}1}}=e^{-9{,}0}\approx1{,}2\times10^{-4}$.
:::

::: esercizio Il Sole di carbone [medio]
Il Sole irradia $3{,}83\times10^{26}$ W e ha una massa di $2{,}0\times10^{30}$ kg. Se fosse un combustibile chimico che libera $3\times10^7$ J/kg, quanto durerebbe?
>>> soluzione
L'energia totale vale $2{,}0\times10^{30}\times3\times10^7=6\times10^{37}$ J, e la durata $6\times10^{37}/3{,}83\times10^{26}\approx1{,}6\times10^{11}$ s, circa cinquemila anni.
:::

::: esercizio La barriera [base]
Quanto vale l'energia potenziale elettrica di due protoni a 2 fm di distanza? Quante volte è più grande dell'energia termica nel nucleo del Sole?
>>> soluzione
$1{,}44/2=0{,}72$ MeV, cioè 720 keV, circa 530 volte $kT=1{,}35$ keV.
:::
