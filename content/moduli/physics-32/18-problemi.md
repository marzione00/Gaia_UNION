---
id: m18
titolo: Problemi di cariche in moto su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla forza su un elettrone obliquo alla quota dell'emissione radio sopra l'ovale aurorale, passando per il selettore, il periodo, la tensione di Hall, la magnetopausa, l'elica del protone, gli isotopi dell'acqua, il ciclotrone piccolo, il taglio alla base, la corrente della laguna, lo specchio lontano, la deriva nel canale, la magnetopausa schiacciata e il protone grande come il pianeta
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: forza di Lorentz; selettore di velocità; effetto Hall; frequenza di ciclotrone; raggio di Larmor; moto elicoidale; rigidità magnetica; spettrometri di massa; acceleratori circolari; vento stellare e magnetosfera; specchi magnetici e fasce di radiazione; aurore e raggi cosmici
fonti: Libro della galassia, capitolo «Particelle cariche nei campi magnetici», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-m5: (2*(2.6e-5)^2/(4*pi*1e-7*2e-8))^(1/6)
c-m5k: m5*R/1000
c-rcb: 2.6e-5*R*1000*3e8/4/1e9*cos(48*pi/180)^4
c-q14: (52/10.72)^(1/3)
c-q14k: (q14-1)*R
c-r15: 3e8*2.6e-5*R*1000/1e9
c-r15q: r15/4
---
## I dati {#dati}

I problemi usano la carica elementare $e = 1{,}602\times10^{-19}$ C, la massa dell'elettrone $m_e = 9{,}109\times10^{-31}$ kg, la massa del protone $m_p = 1{,}673\times10^{-27}$ kg, l'unità di massa atomica $1$ u $= 1{,}661\times10^{-27}$ kg, la velocità della luce $c = 3{,}00\times10^{8}$ m/s e la permeabilità del vuoto $\mu_0 = 4\pi\times10^{-7}$ T·m/A; le energie a riposo del protone e del nucleo di elio valgono 0,938 GeV e 3,727 GeV. Su {{pianeta}} il raggio vale {{R|0}} km. Il campo magnetico vale circa 26 µT sulla superficie all'equatore magnetico e circa 42 µT alla base, a 48° di latitudine magnetica, con un'inclinazione di 66° sull'orizzonte; per il dipolo del pianeta $2B_0^2/\mu_0 \approx 1{,}08\times10^{-3}$ Pa. Il vento della stella soffia di solito a 420 km/s, con 35 protoni per cm³ e un campo di 28 nT.

## Come verificare un risultato {#verifica}

Con le cariche in moto il primo controllo riguarda l'energia: un campo magnetico da solo non cambia il modulo della velocità, e un risultato in cui una particella esce da un campo più veloce o più lenta di come vi è entrata segnala un errore, a meno che sia presente anche un campo elettrico. Il secondo controllo riguarda le scale. Un elettrone di poche migliaia di elettronvolt in un campo di qualche millitesla percorre cerchi di centimetri; un protone del vento in qualche decina di nanotesla, cerchi di centinaia di chilometri; un raggio cosmico di qualche gigavolt nel campo di un pianeta, cerchi di centinaia o migliaia di chilometri. Il terzo controllo riguarda la velocità: se il risultato supera un decimo della velocità della luce, conviene ripetere il calcolo con la quantità di moto relativistica, e se la supera, il calcolo non relativistico è certamente sbagliato. L'ultimo riguarda i segni: cambiando il segno della carica il verso della rotazione si inverte, mentre raggio e periodo restano gli stessi.

## Livello base {#base}

::: esercizio La forza sull'elettrone obliquo [base]
Un elettrone si muove a $5{,}0\times10^{6}$ m/s con un angolo di 60° rispetto al campo di 42 µT. Quanto vale la forza magnetica?
>>> soluzione
$F = evB\sin60° = 1{,}602\times10^{-19}\times5{,}0\times10^{6}\times4{,}2\times10^{-5}\times0{,}866 \approx 2{,}9\times10^{-17}$ N.
:::

::: esercizio Il selettore del laboratorio [base]
Nel selettore del laboratorio di chimica il campo elettrico vale $1{,}5\times10^{4}$ V/m e il campo magnetico 5,0 mT. Quale velocità hanno gli ioni che lo attraversano diritti?
>>> soluzione
$v = E/B = 1{,}5\times10^{4}/5{,}0\times10^{-3} = 3{,}0\times10^{6}$ m/s, la stessa per ogni ione.
:::

::: esercizio Il periodo in mezzo millitesla [base]
Quanto dura un giro di un elettrone in un campo di 0,50 mT? Cambia se l'elettrone va più veloce?
>>> soluzione
$T = 2\pi m_e/(eB) = 2\pi/(1{,}759\times10^{11}\times5{,}0\times10^{-4}) \approx 7{,}1\times10^{-8}$ s. Finché la velocità è piccola rispetto a quella della luce, il periodo resta lo stesso.
:::

::: esercizio La sonda di silicio [base]
Una sonda di silicio con $2{,}0\times10^{21}$ portatori per m³, spessa 20 µm, è percorsa da 2,0 mA in un campo di 0,20 T. Quale tensione di Hall segna?
>>> soluzione
$V_H = IB/(nqt) = 2{,}0\times10^{-3}\times0{,}20/(2{,}0\times10^{21}\times1{,}602\times10^{-19}\times2{,}0\times10^{-5}) \approx 6{,}2\times10^{-2}$ V, circa 62 mV.
:::

::: esercizio La magnetopausa a venti nanopascal [base]
Dove si trova la magnetopausa del pianeta quando la pressione del vento vale 20 nPa?
>>> soluzione
$r/R_p = (1{,}08\times10^{-3}/2{,}0\times10^{-8})^{1/6} \approx 6{,}1$, cioè circa {{m5k|0}} mila chilometri dal centro.
:::

## Livello medio {#medio}

::: esercizio L'elica del protone lento [medio]
Un protone a $2{,}0\times10^{5}$ m/s si muove con un angolo di passo di 60° nel campo del vento, 28 nT. Calcola il raggio, il periodo e il passo dell'elica.
>>> soluzione
$\omega = (e/m_p)B = 9{,}58\times10^{7}\times2{,}8\times10^{-8} \approx 2{,}68$ rad/s. Il raggio vale $v\sin60°/\omega \approx 1{,}73\times10^{5}/2{,}68 \approx 65$ km, il periodo $2\pi/\omega \approx 2{,}3$ s, il passo $v\cos60°\,T \approx 1{,}0\times10^{5}\times2{,}34 \approx 230$ km.
:::

::: esercizio Gli isotopi dell'acqua [medio]
Ioni H₂O⁺ con ossigeno 16, di massa 18 u, e con ossigeno 18, di massa 20 u, sono accelerati da 2000 V e curvati da 0,30 T. Calcola i raggi e la distanza dei punti d'arrivo dopo mezzo giro.
>>> soluzione
$r_{18} = \sqrt{2\times18\times1{,}661\times10^{-27}\times2000/1{,}602\times10^{-19}}/0{,}30 \approx 9{,}11$ cm, e $r_{20} = r_{18}\sqrt{20/18} \approx 9{,}60$ cm. Dopo mezzo giro i punti distano $2(r_{20} - r_{18}) \approx 9{,}8$ mm.
:::

::: esercizio Il ciclotrone piccolo [medio]
Un ciclotrone didattico ha un magnete di 0,30 m di raggio con un campo di 1,2 T. Quale frequenza serve per i protoni, e quale energia massima raggiungono?
>>> soluzione
$f = eB/(2\pi m_p) \approx 18{,}3$ MHz. $K = (eBR)^2/(2m_p) = (1{,}602\times10^{-19}\times1{,}2\times0{,}30)^2/(2\times1{,}673\times10^{-27}) \approx 9{,}9\times10^{-13}$ J, circa 6,2 MeV.
:::

::: esercizio Il taglio alla base [medio]
Alla latitudine della base la rigidità di taglio verticale vale circa {{rcb|2}} GV. Quale energia cinetica minima serve a un protone per arrivare verticalmente? E a un nucleo di elio, con carica $2e$?
>>> soluzione
Per il protone $pc \approx 2{,}22$ GeV, energia totale $\sqrt{2{,}22^2 + 0{,}938^2} \approx 2{,}41$ GeV, energia cinetica circa 1,47 GeV. Per il nucleo di elio $pc = 2\times2{,}22 = 4{,}44$ GeV, energia totale $\sqrt{4{,}44^2 + 3{,}727^2} \approx 5{,}80$ GeV, energia cinetica circa 2,07 GeV, cioè circa 0,52 GeV per ciascuno dei quattro nucleoni.
:::

::: esercizio La corrente della laguna [medio]
Il canale che collega la laguna al mare è largo 400 m, e l'acqua salata vi scorre a 0,50 m/s. La componente verticale del campo del pianeta vale circa 38 µT. Quale tensione si misura fra due elettrodi sulle due rive?
>>> soluzione
È un misuratore di portata naturale: $V = BvD = 3{,}8\times10^{-5}\times0{,}50\times400 \approx 7{,}6\times10^{-3}$ V, circa 7,6 mV.
:::

## Livello avanzato {#avanzato}

::: esercizio Lo specchio lontano [avanzato]
Una particella attraversa l'equatore magnetico a cinque raggi planetari con un angolo di passo di 20°. Lungo la linea di dipolo il campo vale $(B_0/L^3)\sqrt{1 + 3\sin^2\lambda}/\cos^6\lambda$, con $L = 5$. Trova per tentativi la latitudine a cui si riflette.
>>> soluzione
All'equatore il campo vale $B_0/125$, e la riflessione avviene dove il campo è $1/\sin^2 20° \approx 8{,}55$ volte maggiore. Serve $\sqrt{1 + 3\sin^2\lambda}/\cos^6\lambda \approx 8{,}55$: a 40° il rapporto vale circa 7,4, a 42° circa 9,1, e la riflessione avviene a circa 41,4° di latitudine.
:::

::: esercizio La deriva nel canale del propulsore [avanzato]
Nel canale di un propulsore il campo elettrico vale $2{,}0\times10^{4}$ V/m e quello magnetico 20 mT. Un elettrone e uno ione di xeno, di massa 131 u e carica $e$, partono fermi. Calcola per entrambi la massima distanza dal punto di partenza nella direzione del campo elettrico, $2mE/(qB^2)$, e confrontala con la larghezza del canale, un paio di centimetri.
>>> soluzione
Per l'elettrone $2\times9{,}109\times10^{-31}\times2{,}0\times10^{4}/(1{,}602\times10^{-19}\times4{,}0\times10^{-4}) \approx 5{,}7\times10^{-4}$ m, circa mezzo millimetro: resta intrappolato. Per lo ione, con massa $2{,}18\times10^{-25}$ kg, circa 136 m: lo ione attraversa il canale quasi senza girare ed esce accelerato dal campo elettrico.
:::

::: esercizio La magnetopausa schiacciata [avanzato]
Quale pressione del vento porterebbe la magnetopausa a quattro raggi planetari? Con 100 protoni per cm³, a quale velocità dovrebbe soffiare il vento?
>>> soluzione
$P = 1{,}08\times10^{-3}/4^6 \approx 2{,}6\times10^{-7}$ Pa, circa 260 nPa. La velocità vale $\sqrt{P/(nm_p)} = \sqrt{2{,}6\times10^{-7}/(10^{8}\times1{,}673\times10^{-27})} \approx 1{,}25\times10^{6}$ m/s, circa 1250 km/s.
:::

::: esercizio L'emissione sopra l'ovale [avanzato]
Il satellite riceve un'emissione radio a 300 kHz, prodotta da elettroni alla loro frequenza di ciclotrone sopra il polo magnetico, dove il campo vale $52\ \mu\text{T}\times(R_p/r)^3$. Quanto vale il campo dove nasce l'emissione, e a quale quota?
>>> soluzione
$B = 2\pi f m_e/e = 2\pi\times3{,}0\times10^{5}/1{,}759\times10^{11} \approx 10{,}7$ µT. Da $(R_p/r)^3 = 10{,}7/52$ si ha $r/R_p \approx 1{,}69$, e la quota vale circa {{q14k|0}} km sopra la superficie.
:::

::: esercizio Il protone grande come il pianeta [avanzato]
Quale rigidità deve avere un protone perché il suo raggio di Larmor, nel campo equatoriale di 26 µT, sia uguale al raggio del pianeta? Confronta il risultato con la rigidità di taglio all'equatore.
>>> soluzione
$R = cBr = 3{,}00\times10^{8}\times2{,}6\times10^{-5}\times R_p$, circa {{r15|1}} GV. La rigidità di taglio all'equatore, $cB_0R_p/4$, ne è esattamente un quarto, circa {{r15q|1}} GV: per raggiungere il suolo all'equatore basta un raggio di Larmor pari a un quarto del raggio del pianeta, perché le linee di campo lontane sono più deboli e la traiettoria si piega meno.
:::
