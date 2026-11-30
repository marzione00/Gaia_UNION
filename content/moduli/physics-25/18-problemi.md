---
id: m18
titolo: Problemi di fotoni e quanti su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dal fotone della lampada ambrata alla stima dell'atomo d'idrogeno con il principio di indeterminazione, passando per i fotoni dello scanner, la riga di Balmer, la soglia del sodio, il suolo che brilla nell'infrarosso, la tensione d'arresto, l'elettrone del microscopio, il pacchetto, la scatola, i fotoni della stella, l'urto all'indietro, il tunnel, la molecola che vibra e la vela spinta dalla luce
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: radiazione di corpo nero e ipotesi di Planck; effetto fotoelettrico; energia e quantità di moto del fotone; effetto Compton; spettri atomici e livelli d'energia; modello di Bohr; onde di materia di de Broglie; principio di indeterminazione; buca di potenziale e quantizzazione; effetto tunnel; oscillatore armonico quantistico; atomo di idrogeno e numeri quantici
fonti: Libro della galassia, capitolo «Fotoni ed energia quantizzata», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-lw: 2.898e-3/T*1e6
c-nf: flux*1361/(6.626e-34*3e8/500e-9)/1e21
c-sf: 2*flux*1361*100/3e8*1e4
c-xh: 0.358/(8.617e-5*T)
c-fp: 100*flux
---
## I dati {#dati}

I problemi usano $h = 6{,}626 \times 10^{-34}$ J·s, $\hbar = 1{,}055 \times 10^{-34}$ J·s, $c = 3{,}00 \times 10^8$ m/s, $e = 1{,}602 \times 10^{-19}$ C, $m_e = 9{,}11 \times 10^{-31}$ kg, $k_B = 8{,}617 \times 10^{-5}$ eV/K e $hc \approx 1240$ eV·nm. Su {{pianeta}} la temperatura media del suolo è di circa {{T|0}} K, e la luce della stella arriva fuori dall'atmosfera con un'intensità pari a circa il {{fp|0}}% di quella che la Terra riceve dal Sole, che vale 1361 W/m².

## Come verificare un risultato {#verifica}

Tre controlli smascherano quasi tutti gli errori in questi problemi. Passare agli elettronvolt appena possibile: con la regola dei 1240 eV·nm le energie dei fotoni visibili cadono fra 1,7 e 3,1 eV, e un risultato di migliaia di elettronvolt per una luce colorata segnala un esponente sbagliato. Confrontare ogni energia con la soglia che conta, il lavoro di estrazione, la banda proibita o la differenza fra due livelli, prima di decidere se un processo avviene. Controllare le scale: gli atomi misurano decimi di nanometro, gli elettroni negli atomi hanno energie di elettronvolt e velocità molto minori di quella della luce, e un elettrone che risulta più veloce della luce richiede la formula relativistica o un conto rifatto.

## Livello base {#base}

::: esercizio Il fotone della lampada ambrata [base]
Quanta energia porta, in elettronvolt e in joule, un fotone da 590 nm?
>>> soluzione
$E = 1240/590 \approx 2{,}10$ eV $\approx 3{,}37 \times 10^{-19}$ J.
:::

::: esercizio I fotoni dello scanner [base]
Quanti fotoni al secondo emette un laser da 1,0 mW a 1550 nm?
>>> soluzione
$E = 1240/1550 = 0{,}80$ eV $= 1{,}28 \times 10^{-19}$ J, e $N = 10^{-3}/1{,}28 \times 10^{-19} \approx 7{,}8 \times 10^{15}$ al secondo.
:::

::: esercizio La riga azzurra di Balmer [base]
Calcola la lunghezza d'onda del fotone emesso dall'idrogeno nel salto da $n = 4$ a $n = 2$.
>>> soluzione
$\Delta E = 13{,}6 \times (1/4 - 1/16) = 2{,}55$ eV, e $\lambda = 1240/2{,}55 \approx 486$ nm.
:::

::: esercizio La soglia del sodio [base]
Il sodio ha un lavoro di estrazione di 2,28 eV. Qual è la lunghezza d'onda di soglia?
>>> soluzione
$\lambda_0 = 1240/2{,}28 \approx 544$ nm, nel verde.
:::

::: esercizio Il suolo che brilla [base]
A quale lunghezza d'onda emette al massimo il suolo del pianeta?
>>> soluzione
$\lambda_{\max} = 2{,}898 \times 10^{-3}/T \approx$ {{lw|1}} µm, nell'infrarosso termico.
:::

## Livello medio {#medio}

::: esercizio La tensione d'arresto [medio]
La luce da 254 nm colpisce il sodio. Quale tensione d'arresto si misura?
>>> soluzione
$h\nu = 1240/254 \approx 4{,}88$ eV, $K_{\max} = 4{,}88 - 2{,}28 = 2{,}60$ eV, quindi $V_s = 2{,}60$ V.
:::

::: esercizio L'elettrone del microscopio [medio]
Qual è la lunghezza d'onda di un elettrone accelerato da 10 kV, trascurando gli effetti relativistici?
>>> soluzione
$p = \sqrt{2meV} = \sqrt{2 \times 9{,}11 \times 10^{-31} \times 1{,}602 \times 10^{-15}} \approx 5{,}40 \times 10^{-23}$ kg·m/s, e $\lambda = h/p \approx 1{,}23 \times 10^{-11}$ m, cioè 12,3 pm. La correzione relativistica la riduce di circa lo 0,5%.
:::

::: esercizio Il pacchetto [medio]
Un elettrone è localizzato entro 1,0 nm. Qual è l'incertezza minima sulla sua velocità?
>>> soluzione
$\Delta v = \hbar/(2m\Delta x) = 1{,}055 \times 10^{-34}/(2 \times 9{,}11 \times 10^{-31} \times 10^{-9}) \approx 5{,}8 \times 10^{4}$ m/s.
:::

::: esercizio La scatola di due nanometri [medio]
Un elettrone è chiuso in una buca infinita larga 2,0 nm. Calcola l'energia dello stato fondamentale e la lunghezza d'onda del fotone emesso nel salto dal secondo al primo livello.
>>> soluzione
$E_1 = h^2/(8mL^2) = (6{,}626 \times 10^{-34})^2/(8 \times 9{,}11 \times 10^{-31} \times 4{,}0 \times 10^{-18}) \approx 1{,}51 \times 10^{-20}$ J $\approx 0{,}094$ eV. Il salto vale $3E_1 \approx 0{,}28$ eV, e $\lambda \approx 1240/0{,}28 \approx 4{,}4$ µm.
:::

::: esercizio I fotoni della stella [medio]
Supponendo che tutta la luce della stella arrivi a 500 nm, quanti fotoni al secondo riceve un metro quadrato fuori dall'atmosfera del pianeta?
>>> soluzione
Un fotone da 500 nm porta $3{,}98 \times 10^{-19}$ J; dividendo l'intensità per questa energia si ottengono circa {{nf|1}} × $10^{21}$ fotoni al secondo.
:::

## Livello avanzato {#avanzato}

::: esercizio L'urto all'indietro [avanzato]
Un fotone di raggi X da 50,0 pm viene diffuso a 180 gradi da un elettrone libero. Calcola la nuova lunghezza d'onda e l'energia ceduta all'elettrone.
>>> soluzione
$\Delta\lambda = 2h/mc = 4{,}86$ pm, quindi $\lambda' = 54{,}9$ pm. Le energie sono $1240/0{,}0500 = 24{,}8$ keV e $1240/0{,}0549 \approx 22{,}6$ keV: l'elettrone riceve circa 2,2 keV.
:::

::: esercizio La punta del microscopio a tunnel [avanzato]
Un elettrone attraversa per effetto tunnel una barriera alta 4,0 eV sopra la sua energia. Di che fattore cambia la probabilità di attraversamento, $T \approx e^{-2\kappa a}$, se lo spessore cresce di 0,10 nm?
>>> soluzione
$\kappa = \sqrt{2m \times 4{,}0\ \text{eV}}/\hbar = \sqrt{2 \times 9{,}11 \times 10^{-31} \times 6{,}41 \times 10^{-19}}/1{,}055 \times 10^{-34} \approx 1{,}02 \times 10^{10}$ m⁻¹. Il fattore è $e^{-2 \times 1{,}02 \times 10^{10} \times 10^{-10}} = e^{-2{,}05} \approx 1/7{,}7$: la corrente diminuisce di quasi otto volte per ogni decimo di nanometro.
:::

::: esercizio La molecola che vibra [avanzato]
La vibrazione della molecola di acido cloridrico ha un quanto di 0,358 eV. Quale frazione di molecole si trova nel primo stato eccitato alla temperatura media del pianeta?
>>> soluzione
$\Delta E/kT \approx$ {{xh|1}}, e $e^{-18{,}5} \approx 10^{-8}$: in pratica tutte le molecole stanno nello stato fondamentale, e vibrano soltanto con l'energia di punto zero.
:::

::: esercizio La vela spinta dalla luce [avanzato]
Una vela perfettamente riflettente di 100 m² è rivolta verso la stella, nell'orbita del pianeta. Quale forza esercita su di essa la luce?
>>> soluzione
Per la riflessione la quantità di moto della luce si inverte, e la pressione vale $2I/c$. La forza è $F = 2IA/c \approx$ {{sf|1}} × $10^{-4}$ N, paragonabile al peso di un paio di chicchi di riso sulla Terra.
:::

::: esercizio L'atomo stimato [avanzato]
Un elettrone confinato entro una distanza $r$ dal protone ha una quantità di moto dell'ordine di $\hbar/r$. Scrivi l'energia totale in funzione di $r$, trova il raggio che la rende minima e il valore minimo.
>>> soluzione
$E(r) = \hbar^2/(2mr^2) - ke^2/r$. Annullando la derivata, $r = \hbar^2/(mke^2) = a_0 \approx 0{,}053$ nm, ed $E_{\min} = -ke^2/(2a_0) \approx -13{,}6$ eV: la stima ritrova esattamente lo stato fondamentale dell'idrogeno.
:::
