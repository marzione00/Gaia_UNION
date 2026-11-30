---
id: m18
titolo: Problemi di magnetismo, induzione e luce su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla forza su un cavo alla corrente di spostamento fra due dischi, passando per il campo di un filo, il flusso, il trasformatore, l'elettrone che gira, il solenoide, il generatore, la sbarra sulle rotaie, la rifrazione, la luce della stella, il magnete nel tubo, il reticolo e l'angolo di Brewster
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: campo magnetico e forza di Lorentz; moto di cariche nel campo magnetico; forze magnetiche sulle correnti; sorgenti del campo e legge di Ampère; flusso magnetico e legge di Faraday; legge di Lenz e correnti parassite; autoinduzione e trasformatori; generatori e corrente alternata; corrente di spostamento; onde elettromagnetiche; energia e vettore di Poynting; riflessione, rifrazione e principio di Fermat; interferenza e diffrazione; polarizzazione
fonti: Libro della galassia, capitolo «Induzione elettromagnetica», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-qi: flux*1361
c-qe: sqrt(2*flux*1361/(3e8*8.854e-12))
c-qm: 0.015*g*0.20*1000
---
## I dati {#dati}

I problemi usano $\mu_0 = 4\pi \times 10^{-7}$ T·m/A, $\varepsilon_0 = 8{,}854 \times 10^{-12}$ F/m, $c = 3{,}00 \times 10^8$ m/s, $e = 1{,}602 \times 10^{-19}$ C e $m_e = 9{,}11 \times 10^{-31}$ kg. Su {{pianeta}} la gravità vale {{g|2}} m/s², e la luce della stella arriva fuori dall'atmosfera con un'intensità di circa {{qi|0}} W/m².

## Come verificare un risultato {#verifica}

Tre abitudini evitano la maggior parte degli errori in questi problemi. Disegnare i vettori: la forza magnetica è perpendicolare sia alla velocità sia al campo, e la regola della mano destra decide il verso prima di ogni conto. Distinguere il flusso dalla sua variazione: la forza elettromotrice dipende dalla rapidità con cui il flusso cambia, e un flusso grande e costante non induce nulla. Controllare gli ordini di grandezza: i campi dei fili e del pianeta sono di microtesla, quelli dei magneti di decimi di tesla, e le onde visibili hanno lunghezze di qualche centinaio di nanometri.

## Livello base {#base}

::: esercizio La forza sul cavo [base]
Un cavo lungo 3,0 m porta 40 A perpendicolarmente a un campo di 0,050 T. Quanto vale la forza?
>>> soluzione
$F = ILB = 40 \cdot 3{,}0 \cdot 0{,}050 = 6{,}0$ N.
:::

::: esercizio Il campo del filo [base]
Quale campo produce un filo con 15 A a 3,0 cm di distanza?
>>> soluzione
$B = 2 \times 10^{-7} \cdot 15/0{,}030 = 1{,}0 \times 10^{-4}$ T, cioè 100 µT.
:::

::: esercizio Il flusso [base]
Quanto vale il flusso di un campo di 0,20 T attraverso una spira di 0,30 m² perpendicolare al campo?
>>> soluzione
$\Phi = BA = 0{,}060$ Wb.
:::

::: esercizio Il trasformatore della lampada [base]
Un trasformatore con 1000 spire al primario e 50 al secondario è collegato a 230 V. Quale tensione dà il secondario?
>>> soluzione
$V_2 = 230 \cdot 50/1000 = 11{,}5$ V.
:::

::: esercizio La lunghezza d'onda [base]
Quale lunghezza d'onda ha un'onda radio a 2,4 GHz?
>>> soluzione
$\lambda = 3{,}0 \times 10^8/2{,}4 \times 10^9 = 0{,}125$ m.
:::

## Livello medio {#medio}

::: esercizio L'elettrone che gira [medio]
Un elettrone a $2{,}0 \times 10^6$ m/s entra perpendicolarmente in un campo di 1,0 mT. Quale raggio ha la sua traiettoria?
>>> soluzione
$r = mv/eB = 9{,}11 \times 10^{-31} \cdot 2{,}0 \times 10^6/(1{,}602 \times 10^{-19} \cdot 10^{-3}) \approx 1{,}1$ cm.
:::

::: esercizio Il solenoide [medio]
Un solenoide lungo 25 cm ha 500 spire ed è percorso da 3,0 A. Quale campo c'è al suo interno?
>>> soluzione
$n = 2000$ spire/m, e $B = \mu_0 nI \approx 4\pi \times 10^{-7} \cdot 2000 \cdot 3{,}0 \approx 7{,}5$ mT.
:::

::: esercizio Il generatore [medio]
Una bobina di 50 spire e 0,020 m² ruota a 60 giri al secondo in un campo di 0,40 T. Quanto valgono l'ampiezza e il valore efficace della tensione?
>>> soluzione
$\mathcal{E}_0 = NBA\omega = 50 \cdot 0{,}40 \cdot 0{,}020 \cdot 2\pi \cdot 60 \approx 151$ V; il valore efficace è circa 107 V.
:::

::: esercizio La sbarra sulle rotaie [medio]
Una sbarra di 0,40 m scorre a 5,0 m/s su rotaie chiuse da un resistore da 2,0 Ω, in un campo di 0,50 T perpendicolare al piano. Trovare la forza elettromotrice, la corrente, la forza frenante e la potenza dissipata.
>>> soluzione
$\mathcal{E} = BLv = 1{,}0$ V; $I = 0{,}50$ A; $F = ILB = 0{,}10$ N; $P = Fv = \mathcal{E}I = 0{,}50$ W.
:::

::: esercizio Il raggio nel vetro [medio]
Un raggio di luce arriva su un vetro con indice 1,5 a 40° dalla perpendicolare. Con quale angolo prosegue nel vetro?
>>> soluzione
$\sin\theta_2 = \sin 40°/1{,}5 \approx 0{,}43$, e $\theta_2 \approx 25°$.
:::

## Livello avanzato {#avanzato}

::: esercizio Il campo della luce della stella [avanzato]
Quale ampiezza ha il campo elettrico della luce della stella fuori dall'atmosfera del pianeta, e quale quella del campo magnetico?
>>> soluzione
$E_0 = \sqrt{2I/c\varepsilon_0} \approx$ {{qe|0}} V/m, e $B_0 = E_0/c$, qualche microtesla.
:::

::: esercizio Il magnete nel tubo [avanzato]
Un magnete di 15 g scende a velocità costante di 0,20 m/s in un tubo di rame sul pianeta. Quanta potenza dissipano le correnti parassite nel tubo?
>>> soluzione
A velocità costante la forza frenante è uguale al peso, e la potenza dissipata è il prodotto del peso per la velocità: $mgv \approx$ {{qm|0}} mW.
:::

::: esercizio Il reticolo nel secondo ordine [avanzato]
Un reticolo da 500 righe per millimetro è illuminato con luce di 633 nm. A quale angolo compare la riga del secondo ordine?
>>> soluzione
$d = 2{,}0$ µm e $\sin\theta = 2 \cdot 0{,}633/2{,}0 \approx 0{,}633$: $\theta \approx 39{,}3°$.
:::

::: esercizio Brewster sul vetro [avanzato]
Quanto vale l'angolo di Brewster per un vetro con indice 1,52, e quale angolo forma con la normale il raggio rifratto in quella condizione?
>>> soluzione
$\theta_B = \arctan 1{,}52 \approx 56{,}7°$. All'angolo di Brewster il raggio riflesso e quello rifratto sono perpendicolari, e il rifratto forma con la normale $90° - 56{,}7° \approx 33{,}3°$.
:::

::: esercizio La corrente fra i dischi [avanzato]
Fra due dischi circolari di 5,0 cm di raggio il campo elettrico cresce con la rapidità di $1{,}0 \times 10^{12}$ V/(m·s). Quanto vale la corrente di spostamento, e quale campo magnetico produce sul bordo dei dischi?
>>> soluzione
$I_s = \varepsilon_0 A\,\mathrm{d}E/\mathrm{d}t = 8{,}854 \times 10^{-12} \cdot \pi \cdot 0{,}05^2 \cdot 10^{12} \approx 70$ mA. Sul bordo, con la legge di Ampère e Maxwell, $B = \mu_0 I_s/2\pi r \approx 2{,}8 \times 10^{-7}$ T.
:::
