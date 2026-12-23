---
id: m20
titolo: Quattordici problemi su energia e catalisi
sottotitolo: Dalla termodinamica dei viventi alla cinetica enzimatica, su tre livelli
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: energia di Gibbs; quoziente di reazione; accoppiamento energetico; idrolisi dell'ATP; energia di attivazione; legge di Arrhenius; catalizzatore; equazione di Michaelis-Menten; numero di turnover; efficienza catalitica; inibitore competitivo; catalizzatori minerali
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª ed., capp. 3, 17; J. R. Morris et al., Biology: How Life Works, 2ª ed., §6.1-6.5; Libro della galassia, capitolo «Energia, enzimi e catalisi», sezione Esercizi
c-gr: g/9.81
c-co2p: 100*co2
---

Il relitto del modulo di discesa, a sud di {{colonia}}, serve da aula per le verifiche perché la sua stiva è pressurizzata e vicina agli impianti.

I quattordici problemi coprono l'intero percorso e sono ordinati per livello.

## Come affrontarli {#come}

Al livello base basta una formula sola, applicata ai dati come stanno.

Al livello medio servono due passaggi, oppure un calcolo e poi una lettura del risultato.

Quelli avanzati richiedono di scegliere il modello, e in due casi di riconoscere che il modello scelto è insufficiente.

## I dati di riferimento {#dati}

| Grandezza | Valore |
|---|---|
| costante dei gas | 8,314 J/(mol·K) |
| numero di Avogadro | 6,022×10²³ mol⁻¹ |
| idrolisi dell'ATP, standard biochimico | −30,5 kJ/mol |
| idrolisi dell'ATP in cellula | −50 kJ/mol |
| fattore dieci sulla velocità a 25 °C | 5,7 kJ/mol |
| temperatura media del pianeta | {{Tc|1}} °C |
| gravità | {{g|2}} m/s² |
| anidride carbonica nell'atmosfera | {{co2p|1}} % |
| barriera dei camini locali | 60,6 kJ/mol |
| resa in formiato dell'awaruite | 410 µmol/g in 16 h |

## Problemi {#esercizi}

::: esercizio La costante di equilibrio [base]
Una reazione ha ΔG° di meno 15 kJ/mol a 25 gradi. Quale costante di equilibrio?
>>> soluzione
$K = e^{15\,000/(8{,}314 \times 298)} = 4{,}2\times10^{2}$.
:::

::: esercizio Il fattore di accelerazione [base]
Un catalizzatore abbassa la barriera di 28,5 kJ/mol a 25 gradi. Di quanto accelera la reazione?
>>> soluzione
Sono cinque volte 5,7 kJ/mol, quindi il fattore è $10^5$, cioè centomila.
:::

::: esercizio La velocità a metà saturazione [base]
Un enzima ha Vmax di 24 µmol/min e Km di 4 mmol/L. Quale velocità a 4 mmol/L?
>>> soluzione
Metà del massimo, cioè 12 micromoli al minuto.
:::

::: esercizio Il numero di turnover [base]
Un enzima a 5 nmol/L dà Vmax di 30 µmol/(L·s). Quale numero di turnover?
>>> soluzione
$30\times10^{-6}/5\times10^{-9} = 6{,}0\times10^{3}$ al secondo.
:::

::: esercizio L'efficienza catalitica [base]
Con kcat di 2 000 s⁻¹ e Km di 0,4 mmol/L, quale efficienza catalitica?
>>> soluzione
$2\,000/4{,}0\times10^{-4} = 5{,}0\times10^{6}$ litri per mole al secondo.
:::

::: esercizio Il quoziente che sposta [medio]
Una reazione ha ΔG° di più 8 kJ/mol a 37 gradi. Quale quoziente di reazione la rende spontanea?
>>> soluzione
Serve $RT \ln Q < -8\,000$, cioè $\ln Q < -3{,}10$ e $Q < 4{,}5\times10^{-2}$. Basta quindi che i prodotti siano circa venti volte meno concentrati dei reagenti.
:::

::: esercizio Due ATP bastano [medio]
Una reazione endoergonica richiede 62 kJ/mol. Quante molecole di ATP servono in condizioni cellulari?
>>> soluzione
Con 50 kJ/mol per molecola ne servono due, che forniscono 100 kJ/mol e lasciano un margine di 38 kJ/mol.
:::

::: esercizio La temperatura delle serre [medio]
Con una barriera di 50 kJ/mol, quale frazione della velocità si perde scendendo da 25 a 18 gradi?
>>> soluzione
$e^{-(50\,000/8{,}314)(1/291 - 1/298)} = 0{,}62$, quindi si perde poco meno del quaranta per cento.
:::

::: esercizio La disattivazione del catalizzatore [medio]
Le rese su tre cicli valgono 142, 61 e 24 µmol/g. La disattivazione è esponenziale?
>>> soluzione
I rapporti fra cicli successivi valgono 0,43 e 0,39, vicini fra loro, quindi la disattivazione è compatibile con un decadimento esponenziale di fattore circa 0,41 per ciclo.
:::

::: esercizio L'inibitore da riconoscere [medio]
Una misura dà velocità massima dimezzata e costante di Michaelis invariata. Di quale inibitore si tratta, e che cosa succede ad alte concentrazioni di substrato?
>>> soluzione
Non competitivo. Ad alte concentrazioni di substrato l'inibizione resta, perché l'inibitore si lega altrove e il substrato è incapace di spiazzarlo. La velocità tende al massimo ridotto invece che a quello originale.
:::

::: esercizio La barriera dalla resa [avanzato]
Un campione dà 28 µmol/g a 100 gradi e 190 µmol/g a 140 gradi, in 16 ore. Quale barriera, e perché il valore va preso con cautela?
>>> soluzione
$E_a = R \ln(190/28)/(1/373 - 1/413) = 8{,}314 \times 1{,}915/2{,}60\times10^{-4} = 61{,}3$ kilojoule per mole. La cautela è dovuta a tre fattori: la resa in sedici ore non è una velocità iniziale, perché il catalizzatore si disattiva durante la prova e la disattivazione dipende a sua volta dalla temperatura; la solubilità dei gas cambia con la temperatura, quindi le concentrazioni effettive dei reagenti differiscono fra le due prove; la reazione potrebbe cambiare meccanismo nell'intervallo.
:::

::: esercizio Il bilancio energetico di una biosfera [avanzato]
Un ambiente riceve 4×10¹⁰ mol/anno di idrogeno e lo usa in metanogenesi con 133 kJ/mol di anidride carbonica. Quante cellule in mantenimento sostiene, a 10⁻¹⁶ W ciascuna?
>>> soluzione
Con quattro moli di idrogeno per mole di anidride carbonica, le moli di anidride carbonica ridotte valgono $1{,}0\times10^{10}$ all'anno, per un'energia di $1{,}33\times10^{15}$ joule all'anno, cioè $4{,}2\times10^{7}$ watt. A 10⁻¹⁶ watt per cellula bastano per 4,2×10²³ cellule.
:::

::: esercizio Il confronto enzima-minerale [avanzato]
Un enzima e un minerale hanno barriere simili, 60 kJ/mol, e accelerazioni che differiscono di 10⁶. Dove sta la differenza, e come si misurerebbe?
>>> soluzione
La velocità è il prodotto fra fattore preesponenziale e fattore di Boltzmann, e barriere uguali danno fattori di Boltzmann uguali, quindi la differenza sta nel preesponenziale. Questo dipende da quanti siti si trovano con i reagenti legati nell'orientamento giusto e da quanto spesso tentano il passaggio: un enzima tiene il substrato legato per tutto il ciclo, una superficie richiede che due molecole si adsorbano su siti adiacenti.
:::

::: esercizio Progettare il reattore a flusso [avanzato]
La relazione raccomanda un reattore a flusso per le prove sui minerali. Indicare quali grandezze vanno misurate e quale esito confermerebbe l'ipotesi della disattivazione per deposito di zolfo.
>>> soluzione
Vanno misurate la concentrazione dei prodotti all'uscita in funzione del tempo, a portata costante, e la portata necessaria per mantenere la conversione stabile. Serve inoltre l'analisi della superficie prima e dopo, con la quantificazione dello zolfo elementare depositato, e la composizione del fluido in uscita, per verificare se lo zolfo venga asportato.
:::
