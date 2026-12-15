---
id: m18
titolo: Banca di problemi su acqua e abitabilità
sottotitolo: Tredici problemi su tre livelli, con i numeri di {{pianeta}} e di Marte
tipo: problemi
livello: applica
minuti: 70
luogo: base
concetti: pressione di vapore ed ebollizione; punto triplo; sublimazione; attività dell'acqua; ambiente abitabile e ambiente abitato; datazione con il conteggio dei crateri; ghiaccio nelle trappole fredde; perdita dell'atmosfera; zona abitabile; rocce sedimentarie e minerali dell'acqua
fonti: Libro della galassia, capitoli «Marte: acqua e abitabilità passata» e «Cercare la vita su Marte»; problemi originali scritti per questo pianeta
c-seff: (round(Lstar*100)/100)/(round(a*100)/100)^2
c-xh: (4.18*30+334)/(2450+4.18*30+334)
c-t2: 1/(1/373.15-8.314/42000*ln(70/101.3))-273.15
c-vn: sqrt(2*1.380649e-23*1000/(44*1.6605e-27))
c-lc: (vesc*1000/vn)^2
c-p130: exp(9.550426-5723.265/130+3.53068*ln(130)-0.00728332*130)
c-s130: sqrt(18.015e-3/6.022e23/(2*3.14159265*1.380649e-23*130))
c-j130: p130*s130
c-m130: j130*3.156e13
c-h130: m130/917
---
## Come usare la banca {#uso}

I problemi sono divisi in tre livelli. Quelli di base richiedono una definizione o un confronto; quelli intermedi un calcolo con una relazione dell'unità; quelli avanzati un ragionamento con più passaggi o la critica di un'affermazione. Le soluzioni sono brevi: conviene scrivere la propria prima di leggerle.

## Livello base {#base}

::: esercizio Il punto triplo [base]
A una pressione di 400 Pa, quali fasi dell'acqua possono esistere? E a 2000 Pa e 10 °C?
>>> soluzione
A 400 Pa, sotto il punto triplo, soltanto ghiaccio e vapore. A 2000 Pa e 10 °C la pressione supera quella del punto triplo e anche la pressione di vapore dell'acqua a 10 °C, circa 1230 Pa: l'acqua liquida è stabile.
:::

::: esercizio Abitabile o abitato [base]
Classifica: a) un lago antico con argille, nitrati e minerali di ferro ossidato e ridotto; b) una roccia con stromatoliti e microfossili confermati; c) una salamoia con attività dell'acqua 0,4.
>>> soluzione
a) Ambiente abitabile, senza prove di vita. b) Ambiente abitato. c) Ambiente non abitabile per gli organismi conosciuti, perché l'attività dell'acqua è sotto i limiti osservati.
:::

::: esercizio Il testimone giusto [base]
Quale testimone dell'acqua indica un lago che si è asciugato quasi del tutto? Quale una corrente di un fiume?
>>> soluzione
Una sequenza di sali che arriva al salgemma indica un'evaporazione quasi completa. Ciottoli arrotondati in un conglomerato e lamine oblique a festoni indicano una corrente.
:::

::: esercizio Il flusso [base]
Calcola il flusso ricevuto da {{pianeta}} rispetto a quello terrestre, con una stella di luminosità {{Lstar|2}} volte quella del Sole e un'orbita di {{a|2}} UA.
>>> soluzione
$S/S_\oplus = {{Lstar|2}}/{{a|2}}^2 \approx {{seff|2}}$.
:::

## Livello intermedio {#intermedio}

::: esercizio Il bicchiere a 30 gradi [medio]
Un bicchiere d'acqua a 30 °C viene portato nel vuoto. Stima la frazione che evapora prima che il resto congeli.
>>> soluzione
$x = (4{,}18 \times 30 + 334)/(2450 + 4{,}18 \times 30 + 334) \approx {{xh|2}}$: circa il 16%.
:::

::: esercizio L'habitat a 70 kPa [medio]
Con l'equazione di Clausius e Clapeyron e $L = 42$ kJ/mol, a quale temperatura bolle l'acqua in un habitat a 70 kPa?
>>> soluzione
$1/T_2 = 1/373{,}15 - (8{,}314/42\,000)\ln(70/101{,}3)$, che dà circa {{t2|0}} °C.
:::

::: esercizio La salamoia [medio]
Sopra una salamoia a 20 °C la pressione di vapore dell'acqua è 1,6 kPa; quella dell'acqua pura è 2,34 kPa. Calcola l'attività dell'acqua e confrontala con la soglia delle regioni speciali.
>>> soluzione
$a_\mathrm{w} = 1{,}6/2{,}34 \approx 0{,}68$, sopra la soglia di 0,5 delle regioni speciali e sotto il limite di 0,9 della maggior parte dei batteri.
:::

::: esercizio Due conteggi [medio]
Un terreno di 1000 km² ha 16 crateri di almeno 1 km; un altro di 4000 km² ne ha 36. Calcola le densità con le incertezze e decidi se le età sono distinguibili.
>>> soluzione
Primo: $16\,000 \pm 4000$ per milione di km². Secondo: $9000 \pm 1500$. La differenza, 7000, è più grande della somma delle incertezze, 5500: il primo terreno è probabilmente più antico.
:::

::: esercizio La fuga dell'anidride carbonica [medio]
Calcola il parametro di Jeans per l'anidride carbonica a 1000 K su {{pianeta}}, con velocità di fuga {{vesc|1}} km/s.
>>> soluzione
La velocità tipica è $\sqrt{2kT/m} \approx {{vn|0}}$ m/s; il parametro vale $(v_\mathrm{fuga}/v)^2 \approx {{lc|0}}$, molto sopra qualche decina: la fuga termica dell'anidride carbonica è trascurabile.
:::

## Livello avanzato {#avanzato}

::: esercizio La diluizione del ghiaccio [avanzato]
Lo spettrometro a neutroni vede un'area di 30 km di lato e misura un segnale equivalente al 2% di ghiaccio distribuito uniformemente. Il cratere in ombra ha un diametro di 10 km. Stima la concentrazione nel cratere e indica il limite della stima.
>>> soluzione
L'area del cratere è circa $\pi \times 5^2 \approx 79$ km² su 900 km², circa un undicesimo. Se tutto il segnale viene dal cratere, la concentrazione è circa $11 \times 2\% = 22\%$. La stima suppone che il resto dell'area sia del tutto asciutto e che lo strumento pesi allo stesso modo tutti i punti dell'area vista.
:::

::: esercizio Il parere sul meteorite [avanzato]
Un collega afferma che un meteorite di {{pianeta}} con molecole organiche semplici prova che il pianeta era abitato. Scrivi in quattro righe una risposta che usi la distinzione fra biofirme candidate e confermate.
>>> soluzione
Le molecole organiche semplici si formano anche senza vita, per esempio nei meteoriti primitivi, e possono essere contaminazioni. Sono al più una biofirma candidata debole. Servirebbero biofirme indipendenti, come strutture, firme isotopiche o regolarità molecolari tipiche della biologia, e l'esclusione delle spiegazioni senza vita.
:::

::: esercizio Il ghiaccio a 130 K [avanzato]
A 130 K la pressione di vapore del ghiaccio è circa {{p130}} Pa. Stima, con la formula di Hertz e Knudsen, lo spessore perso in un milione di anni e decidi se un deposito spesso un metro sopravvive per un miliardo di anni.
>>> soluzione
$J = p\sqrt{m/(2\pi kT)} \approx {{j130}}$ kg/(m²·s). In un milione di anni, circa $3{,}2 \times 10^{13}$ s, si perdono circa {{m130|0}} kg/m², cioè circa {{h130|1}} m di ghiaccio. Un deposito di un metro sparirebbe in pochi milioni di anni: a 130 K il ghiaccio non è stabile su tempi geologici.
:::

::: esercizio La foresta e la zona abitabile [avanzato]
Spiega perché la foresta di {{pianeta}} è compatibile con la fisica del clima anche se il pianeta oggi si trova all'interno del confine ottimistico della zona abitabile.
>>> soluzione
La foresta ha circa 3,5 miliardi di anni, quando la stella era circa il 25% meno luminosa e il flusso era circa 1,56 volte quello terrestre. Per un pianeta asciutto, con poca acqua confinata in bacini, il confine interno della zona abitabile corrisponde a circa 1,69 volte il flusso terrestre: il pianeta poteva quindi mantenere acqua liquida allora e non più oggi.
:::
