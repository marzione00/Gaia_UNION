---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dal flusso attraverso una superficie chiusa alla memoria dei granuli più piccoli, ambientati fra la stazione, le miniere, l'osservatorio e l'altopiano magnetizzato del pianeta
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: legge di Gauss per il magnetismo; monopoli magnetici; corrente di spostamento; equazioni di Maxwell; velocità della luce dalle costanti; momento magnetico dell'elettrone; diamagnetismo; paramagnetismo e legge di Curie; ferromagnetismo e domini; isteresi e temperatura di Curie; paleomagnetismo; magnetismo fossile dei pianeti
fonti: Libro della galassia, capitolo «Equazioni di Maxwell e magnetismo della materia», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-lbi: 4*pi*1e-7*9780*g/1.7e-4
c-zh: (677-Tc)/20
c-lsp: (60*1.381e-23*T/2e4)^(1/3)*1e9
---
## I dati {#dati}

I problemi usano $\mu_0=4\pi\times10^{-7}$ T·m/A, $\varepsilon_0=8{,}85\times10^{-12}$ F/m, $\mu_B=9{,}27\times10^{-24}$ J/T e $k=1{,}38\times10^{-23}$ J/K. Il pianeta di {{colonia}} ha un raggio di {{R|0}} km e una gravità di {{g|2}} m/s²; la temperatura media al suolo è di {{Tc|0}} °C, cioè circa {{T|0}} K. Il pianeta è privo di un campo magnetico globale, e al suolo si misura soltanto il campo delle rocce magnetizzate, da qualche decina di nanotesla a qualche microtesla.

## Come verificare un risultato {#verifica}

In questi problemi il segno dice già molto. Una suscettività negativa indica un materiale respinto dalle zone di campo intenso, una positiva un materiale attirato; se un diamagnete esce attratto, un segno si è perso per strada. Anche gli ordini di grandezza aiutano: a temperatura ordinaria la frazione di momenti allineati in un paramagnete è di pochi millesimi, mentre un ferromagnete, dentro i suoi domini, è allineato quasi del tutto. Una tangente iperbolica, infine, è sempre compresa fra $-1$ e $1$, e una frazione allineata superiore a uno segnala un errore.

Le unità offrono un ultimo controllo. Il prodotto fra campo e gradiente si misura in T²/m, la magnetizzazione in A/m, il flusso in weber. Il rapporto $\mu_BB/kT$ deve uscire un numero puro; se esce in tesla o in kelvin, manca una grandezza.

## Livello base {#base}

::: esercizio Il cilindro attorno al filo [base]
Un cilindro chiuso circonda un tratto di filo percorso da 5,0 A. Quanto vale il flusso magnetico totale attraverso la sua superficie?
>>> soluzione
Zero, come per ogni superficie chiusa: le linee circolari attorno al filo entrano ed escono dal cilindro in ugual numero.
:::

::: esercizio Il condensatore che si carica [base]
Nei fili di un condensatore che si carica scorre una corrente di 0,25 A. Che valore ha, fra le armature, la corrente di spostamento?
>>> soluzione
Anche 0,25 A: per un condensatore piano la corrente di spostamento fra le armature è uguale alla corrente di conduzione nei fili.
:::

::: esercizio Il segnale del satellite [base]
Un satellite della colonia orbita a 1000 km dal suolo, sulla verticale della stazione di Rapa. Quanto tempo impiega un segnale radio per arrivare alla stazione?
>>> soluzione
$t=1{,}0\times10^6/3{,}0\times10^8\approx3{,}3\times10^{-3}$ s, circa 3,3 ms.
:::

::: esercizio Un campo quattro volte più forte [base]
Un sale paramagnetico, lontano dalla saturazione, passa a temperatura costante da un campo di 0,50 T a uno di 2,0 T. Come cambia la sua magnetizzazione?
>>> soluzione
Secondo la legge di Curie è proporzionale a $B$: diventa quattro volte più grande.
:::

::: esercizio L'ematite al freddo [base]
L'ematite ha una temperatura di Curie di 950 K. Quanti gradi Celsius sono? Un'ematite che si trova in superficie, a {{Tc|0}} °C, è sopra o sotto la soglia?
>>> soluzione
$950-273=677$ °C. A {{Tc|0}} °C è ben sotto la soglia, ed è magneticamente ordinata.
:::

## Livello medio {#medio}

::: esercizio Dentro e fuori le armature [medio]
Un condensatore con armature circolari di 4,0 cm di raggio si carica con 2,0 A. Quanto vale il campo magnetico a 2,0 cm dall'asse, sul bordo delle armature e a 6,0 cm dall'asse?
>>> soluzione
Dentro: $2\times10^{-7}\times2{,}0\times0{,}020/0{,}0016=5{,}0\times10^{-6}$ T. Sul bordo: $2\times10^{-7}\times2{,}0/0{,}040=1{,}0\times10^{-5}$ T. Fuori: $2\times10^{-7}\times2{,}0/0{,}060\approx6{,}7\times10^{-6}$ T.
:::

::: esercizio Il sale a quattro kelvin [medio]
Si calcoli con il modello a due livelli la frazione di momenti allineati in un campo di 2,0 T a 4,0 K.
>>> soluzione
$x=9{,}27\times10^{-24}\times2{,}0/(1{,}38\times10^{-23}\times4{,}0)\approx0{,}34$ e $\tanh0{,}34\approx0{,}32$: circa il 32%.
:::

::: esercizio Il bismuto sospeso [medio]
Il bismuto ha suscettività $-1{,}7\times10^{-4}$ e densità 9780 kg/m³. Quale prodotto $B\,dB/dz$ serve per farlo levitare sul pianeta?
>>> soluzione
$\mu_0\rho g/|\chi|=4\pi\times10^{-7}\times9780\times{{g|2}}/1{,}7\times10^{-4}\approx{{lbi|0}}$ T²/m.
:::

::: esercizio Il blocco sotto il drone [medio]
Un blocco di crosta magnetizzata si comporta come un dipolo di momento $5{,}0\times10^{12}$ A·m². Quanto vale il suo campo lungo l'asse a 10 km dal centro?
>>> soluzione
$B=\mu_0m/(2\pi r^3)=2\times10^{-7}\times5{,}0\times10^{12}/(1{,}0\times10^4)^3=1{,}0\times10^{-6}$ T, cioè 1,0 μT.
:::

::: esercizio La memoria dell'ematite [medio]
Nella crosta la temperatura cresce di 20 °C per chilometro a partire dalla superficie, a {{Tc|0}} °C. Fino a quale profondità l'ematite, con temperatura di Curie di 677 °C, può conservare magnetizzazione?
>>> soluzione
$(677-({{Tc|0}}))/20\approx{{zh|0}}$ km.
:::

## Livello avanzato {#avanzato}

::: esercizio Il campo di Weiss del nichel [avanzato]
Il nichel ha una temperatura di Curie di 627 K. Si stimi il campo molecolare equivalente $kT_C/\mu_B$ e lo si confronti con il campo di 0,3 T che un atomo produce sul vicino.
>>> soluzione
$1{,}38\times10^{-23}\times627/9{,}27\times10^{-24}\approx930$ T, circa tremila volte più del campo magnetico reale: l'allineamento viene dall'interazione di scambio.
:::

::: esercizio Il frigorifero dell'osservatorio [avanzato]
Un sale paramagnetico ideale è a 1,0 K in un campo di 2,0 T. Fino a quale campo bisogna scendere, dopo averlo isolato, per portarlo a 20 mK?
>>> soluzione
Con $B/T$ costante, $B_f=2{,}0\times0{,}020/1{,}0=0{,}040$ T.
:::

::: esercizio Il campo di una lava antica [avanzato]
Scaldato fino a 820 K, un campione perde una magnetizzazione di $3{,}6\times10^{-3}$ A/m; raffreddato da quella temperatura in un campo di laboratorio di 25 μT, ne riacquista $2{,}0\times10^{-3}$ A/m. Quale campo antico si ricava, e come si confronta con il campo terrestre attuale?
>>> soluzione
$25\times3{,}6/2{,}0=45$ μT, dentro l'intervallo del campo terrestre attuale al suolo, fra 25 e 65 μT.
:::

::: esercizio Il granulo più piccolo che ricorda [avanzato]
Un granulo cubico ha $K=2\times10^4$ J/m³. Perché la sua magnetizzazione resti stabile per miliardi di anni, la barriera $KV$ deve valere almeno 60 volte $kT$. Quanto deve essere lungo il suo lato, alla temperatura media del pianeta?
>>> soluzione
$V=60kT/K=60\times1{,}38\times10^{-23}\times{{T|0}}/2\times10^4$, e il lato vale $V^{1/3}\approx{{lsp|0}}$ nm.
:::

::: esercizio La corrente di spostamento di un'onda [avanzato]
Un'onda radio di 100 MHz ha un campo elettrico di ampiezza 0,10 V/m. Quanto vale l'ampiezza della densità di corrente di spostamento $\varepsilon_0\,dE/dt$?
>>> soluzione
Con $E=E_0\sin\omega t$, l'ampiezza vale $\varepsilon_0\omega E_0=8{,}85\times10^{-12}\times2\pi\times10^8\times0{,}10\approx5{,}6\times10^{-4}$ A/m².
:::
