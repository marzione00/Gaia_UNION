---
id: m18
titolo: Banca di problemi sulle oscillazioni
sottotitolo: Diciassette problemi su tre livelli, con i numeri di {{pianeta}} e le soluzioni complete
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: legge di Hooke e costante elastica; equazione del moto armonico; periodo e frequenza; energia cinetica e potenziale elastica; pendolo semplice; misura di g con un pendolo; limiti del modello ideale (grandi ampiezze, attrito); frequenza propria e risonanza
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezione «Esercizi»; problemi originali scritti per questo pianeta
c-m1: 0.5
c-k1: 200
c-w1: sqrt(k1/m1)
c-T1: 2*pi/w1
c-f1: 1/T1
c-A1: 0.03
c-v1: w1*A1
c-a1: w1^2*A1
c-E1: 0.5*k1*A1^2
c-L2: 1.5
c-T2: 2*pi*sqrt(L2/g)
c-T2E: 2*pi*sqrt(L2/g0)
c-T3: 1.8
c-L3: g*T3^2/(4*pi^2)
c-m4: 2
c-x4: 0.06
c-k4: m4*g/x4
c-T4: 2*pi*sqrt(m4/k4)
c-T4b: 2*pi*sqrt(x4/g)
c-x5: A1/2
c-v5: w1*sqrt(A1^2-x5^2)
c-mb: 60
c-Sb: 0.25
c-kb: 1000*g*Sb
c-ms: 0.5
c-vs: 4
c-u6: ms*vs/(mb+ms)
c-ds: ms*g/kb
c-A6: sqrt(ds^2+(mb+ms)*u6^2/kb)
c-Lr: 2.2
c-tr: 20*2*pi*sqrt(Lr/g)+0.1
c-Tr: tr/20
c-gr: 4*pi^2*Lr/Tr^2
c-rel: 0.005/Lr+2*0.2/tr
c-dgr: rel*gr
c-mw: 2000
c-fw: 0.9
c-kw: 4*pi^2*mw*fw^2
c-th: 40*pi/180
c-T9: T2*(1+th^2/16)
c-ell: 0.9
c-Tbar: 2*pi*sqrt(2*ell/(3*g))
c-Leq: 2*ell/3
c-lag: 86400*(1-sqrt(g/g0))/60
c-wrot: 2*pi/(dayH*3600)
c-ac: wrot^2*R*1000
c-dT: ac/(2*g)
c-dTp: 100*dT
c-cut: 100*(1-gRel)
c-d10: 10*(T9-T2)
---
## Come usare la banca {#uso}

I problemi sono divisi per livello. Quelli di base richiedono una formula e un passaggio; quelli intermedi combinano due idee o richiedono di scegliere il modello; quelli avanzati chiedono un ragionamento più lungo o una stima critica. Ogni soluzione mostra i passaggi e il controllo delle unità; conviene aprirla soltanto dopo aver scritto la propria. I dati di {{pianeta}} sono quelli della scheda: $g = {{g|2}}\un{m/s^2}$, $g_0 = 9{,}81\un{m/s^2}$ sulla Terra.

## Livello base {#base}

::: esercizio Molla e periodo [base]
Una massa di {{m1|1}} kg è appesa a una molla con costante {{k1}} N/m. Calcola pulsazione, periodo e frequenza delle oscillazioni.
>>> soluzione
$\omega = \sqrt{k/m} = {{w1|1}}\un{rad/s}$; $T = 2\pi/\omega = {{T1|3}}\un{s}$; $f = 1/T = {{f1|2}}\un{Hz}$. Il risultato è lo stesso su {{pianeta}} e sulla Terra, perché la gravità non entra nel periodo di una massa su una molla.
:::

::: esercizio Velocità e accelerazione massime [base]
La stessa massa oscilla con ampiezza {{A1|2}} m. Trova la velocità massima, l'accelerazione massima e l'energia del moto.
>>> soluzione
$v_{\max} = \omega A = {{v1|2}}\un{m/s}$; $a_{\max} = \omega^2 A = {{a1|1}}\un{m/s^2}$; $E = \frac12 k A^2 = {{E1|3}}\un{J}$. Controllo: $\frac12 m v_{\max}^2$ deve dare lo stesso valore.
:::

::: esercizio Un pendolo da un metro e mezzo [base]
Calcola il periodo di un pendolo semplice lungo {{L2|1}} m su {{pianeta}} e sulla Terra.
>>> soluzione
$T = 2\pi\sqrt{L/g} = {{T2|3}}\un{s}$ su {{pianeta}} e {{T2E|3}} s sulla Terra. Il rapporto fra i due è $\sqrt{g_0/g}$, lo stesso per qualunque lunghezza.
:::

::: esercizio La lunghezza giusta [base]
Quanto deve essere lungo un pendolo che su {{pianeta}} oscilla con periodo {{T3|1}} s?
>>> soluzione
Da $T = 2\pi\sqrt{L/g}$ si ricava $L = gT^2/(4\pi^2) = {{L3|3}}\un{m}$.
:::

::: esercizio Periodo e frequenza [base]
Un diapason vibra a 440 Hz. Quanto dura una vibrazione? Cambierebbe su {{pianeta}}?
>>> soluzione
$T = 1/f = 1/440 \approx 2{,}27\cdot 10^{-3}\un{s}$, poco più di due millesimi di secondo. Il diapason è un oscillatore elastico e la sua frequenza è indipendente dalla gravità: sul pianeta suona la stessa nota.
:::

::: esercizio Dove è più veloce [base]
In quale punto della sua oscillazione un pendolo ha velocità massima? Dove ha accelerazione tangenziale massima?
>>> soluzione
La velocità è massima nel punto più basso, dove passa per l'equilibrio. L'accelerazione tangenziale è massima agli estremi, dove la forza di richiamo è più grande e la velocità è nulla.
:::

## Livello intermedio {#intermedio}

::: esercizio La molla verticale [medio]
Una massa di {{m4}} kg appesa a una molla la allunga di {{x4|2}} m all'equilibrio, su {{pianeta}}. Trova la costante elastica e il periodo delle oscillazioni. Mostra che il periodo si può scrivere come $2\pi\sqrt{x_{eq}/g}$.
>>> soluzione
All'equilibrio $kx_{eq} = mg$, quindi $k = mg/x_{eq} = {{k4|0}}\un{N/m}$. Il periodo è $2\pi\sqrt{m/k} = {{T4|3}}\un{s}$. Sostituendo $m/k = x_{eq}/g$ si ottiene $2\pi\sqrt{x_{eq}/g} = {{T4b|3}}\un{s}$, lo stesso valore. L'allungamento statico misurato sul pianeta contiene già l'informazione sulla gravità, e per questo la formula sembra dipendere da $g$: la stessa molla, sulla Terra, si allungherebbe di più e avrebbe lo stesso periodo.
:::

::: esercizio Metà strada [medio]
Con i dati dei primi due problemi, trova la velocità della massa quando si trova a metà strada fra l'equilibrio e un estremo.
>>> soluzione
$v = \omega\sqrt{A^2 - x^2}$ con $x = A/2$: $v = \omega A\sqrt{3}/2 = {{v5|3}}\un{m/s}$, circa l'87% della velocità massima. In quella posizione l'energia cinetica è tre quarti del totale.
:::

::: esercizio Il sasso sulla boa, versione completa [medio]
Un sasso di {{ms|1}} kg cade con velocità {{vs}} m/s su una boa di {{mb}} kg ferma all'equilibrio, con costante $k = \rho g S = {{kb}}\un{N/m}$, e vi resta sopra. Trova l'ampiezza delle oscillazioni tenendo conto che il sasso abbassa la posizione di equilibrio.
>>> soluzione
Dopo l'urto, per la conservazione della quantità di moto, $u = m_s v_s/(M + m_s) = {{u6|4}}\un{m/s}$. Il nuovo equilibrio è più basso di $\delta = m_s g/k = {{ds|5}}\un{m}$, quindi il moto parte dallo spostamento $\delta$ rispetto al nuovo equilibrio con velocità $u$. Dalla conservazione dell'energia, $\frac12 kA^2 = \frac12 k\delta^2 + \frac12 (M + m_s)u^2$, da cui $A = \sqrt{\delta^2 + (M + m_s)u^2/k} = {{A6|5}}\un{m}$.
:::

::: esercizio Una misura di g [medio]
Un pendolo lungo $({{Lr|1}} \pm 0{,}005)$ m compie 20 oscillazioni in $({{tr|1}} \pm 0{,}2)$ s. Calcola $g$ con la sua incertezza e confrontalo con il valore della scheda.
>>> soluzione
$T = {{Tr|3}}\un{s}$; $g = 4\pi^2 L/T^2 = {{gr|2}}\un{m/s^2}$. Incertezza relativa: $0{,}005/{{Lr|1}} + 2\cdot 0{,}2/{{tr|1}} = {{rel|4}}$, quindi $\Delta g = {{dgr|2}}\un{m/s^2}$. Il valore della scheda, {{g|2}} m/s², va confrontato con l'intervallo $g \pm \Delta g$: se vi cade dentro, misura e scheda concordano.
:::

::: esercizio La rigidezza della passerella [medio]
Una campata di passerella di {{mw}} kg oscilla lateralmente con frequenza {{fw|1}} Hz. Quale rigidezza laterale le attribuisci? Di quanto deve crescere perché la frequenza raddoppi?
>>> soluzione
$k = 4\pi^2 m f^2 = {{kw|0}}\un{N/m}$. Poiché $f \propto \sqrt k$, per raddoppiare la frequenza la rigidezza deve quadruplicare.
:::

::: esercizio La sbarra appesa [medio]
Una sbarra sottile lunga {{ell|1}} m oscilla appesa per un'estremità. Trova il periodo per piccole oscillazioni su {{pianeta}} e la lunghezza del pendolo semplice equivalente.
>>> soluzione
Per la sbarra $I = \frac13 m\ell^2$ e $d = \ell/2$, quindi $T = 2\pi\sqrt{2\ell/(3g)} = {{Tbar|3}}\un{s}$. Il pendolo semplice equivalente è lungo $2\ell/3 = {{Leq|2}}\un{m}$.
:::

## Livello avanzato {#avanzato}

::: esercizio L'orologio della spedizione [avanzato]
Un orologio a pendolo esatto sulla Terra viene portato su {{pianeta}}. Quanti minuti perde in un giorno terrestre? Di quanto va accorciato il pendolo, in percentuale, per correggerlo?
>>> soluzione
L'orologio conta le oscillazioni, che sul pianeta durano un fattore $\sqrt{g_0/g}$ in più. In 86 400 s ne segna $86\,400\sqrt{g/g_0}$ secondi, e perde $86\,400(1 - \sqrt{g/g_0})$ s, cioè circa {{lag|0}} minuti. Per correggerlo la lunghezza deve scalare come $g$: il pendolo va accorciato del {{cut|0}}%, fino a {{gRel|2}} volte la lunghezza originale.
:::

::: esercizio Oscillazioni ampie [avanzato]
Il pendolo del problema «Un pendolo da un metro e mezzo» oscilla con un'ampiezza di 40°. Stima il periodo con la correzione $\theta_0^2/16$ e spiega se, misurando 10 oscillazioni con un cronometro a mano, ci si accorgerebbe della differenza.
>>> soluzione
Con $\theta_0 = 0{,}698\un{rad}$, la correzione vale $\theta_0^2/16 \approx 0{,}030$: $T \approx {{T9|3}}\un{s}$ invece di {{T2|3}} s. In dieci oscillazioni la differenza è di circa {{d10|2}} s, molto più dei due decimi di incertezza del cronometro: ci si accorgerebbe. La correzione esatta a 40° è di poco più grande, circa il 3,1%.
:::

::: esercizio La rotazione del pianeta [avanzato]
Il pianeta ruota in circa {{dayH|1}} ore e ha raggio di circa {{R|0}} km. Calcola l'accelerazione centripeta all'equatore e la differenza relativa fra il periodo di uno stesso pendolo all'equatore e al polo, trascurando la forma schiacciata del pianeta.
>>> soluzione
$\omega_{\text{rot}} = 2\pi/(\text{giorno})$ e $a_c = \omega_{\text{rot}}^2 R = {{ac|4}}\un{m/s^2}$. All'equatore la gravità apparente è $g - a_c$; il periodo, proporzionale a $g^{-1/2}$, cresce di una frazione circa $a_c/(2g) = {{dT|4}}$, cioè dello {{dTp|2}}%.
:::

::: esercizio Il modello della risonanza [avanzato]
Spiega perché, per un oscillatore poco smorzato, una spinta periodica debole con la frequenza propria può produrre un'ampiezza grande, e da che cosa è fissata l'ampiezza a regime.
>>> soluzione
Se la spinta ha la frequenza propria e la fase giusta, a ogni ciclo compie lavoro positivo e aggiunge energia; l'energia, e quindi l'ampiezza, cresce. L'attrito dissipa in un ciclo una frazione dell'energia proporzionale ad $A^2$ e inversamente proporzionale al fattore di qualità. L'ampiezza a regime è quella per cui l'energia dissipata in un ciclo uguaglia quella fornita dalla spinta: con un fattore di qualità alto questo avviene a un'ampiezza grande.
:::

::: esercizio Un pianeta da indovinare [avanzato]
Un esploratore atterra su un pianeta sconosciuto con un pendolo lungo un metro e un cronometro. Misura un periodo di 2,51 s. Qual è la gravità del pianeta, in unità terrestri? Che cosa aggiungeresti alla misura per sapere se il valore vale per tutto il pianeta?
>>> soluzione
$g = 4\pi^2 L/T^2 = 39{,}48/6{,}30 \approx 6{,}27\un{m/s^2}$, cioè circa 0,64 volte quella terrestre. Il valore vale nel luogo della misura: per estenderlo a tutto il pianeta servirebbero misure a latitudini diverse, per separare l'effetto della rotazione, e la conoscenza della quota, perché la gravità diminuisce salendo.
:::
