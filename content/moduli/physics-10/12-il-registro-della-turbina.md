---
id: m12
titolo: Il registro della turbina
sottotitolo: Le annotazioni orarie della turbina che alimenta le serre, con vento, giri del rotore e potenza, lette per ricavare la velocità della punta delle pale, il rapporto con il vento e il momento d'attrito che rallenta il rotore quando il vento cade
tipo: dati
livello: applica
minuti: 40
luogo: sito:serre
concetti: posizione e velocità angolare; relazione fra grandezze angolari e lineari; accelerazione angolare; momento di una forza e accelerazione angolare; momento d'inerzia; energia cinetica di rotazione
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafo «Cinematica angolare e corpi rigidi»; J. F. Manwell, J. G. McGowan, A. L. Rogers, Wind Energy Explained (Wiley, 2009), capitoli 2 e 3; il registro della turbina è di fantasia, costruito per l'esercizio
c-rh: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-rt: 1.225/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))
c-re: 10*sqrt(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)/1.225)
c-pv: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*pi*100*10^3/1000
---
## La turbina delle serre {#turbina}

Le serre a nord-est di {{colonia}} hanno una turbina tutta loro, che le alimenta quando la rete della centrale è in manutenzione. Il rotore ha tre pale lunghe dieci metri, montate su un mozzo in cima a un traliccio; un generatore, attraverso un moltiplicatore di giri, trasforma la rotazione in corrente. Ogni ora il sistema di controllo annota nel registro la velocità del vento all'altezza del mozzo, i giri del rotore e la potenza elettrica prodotta. Henrik Aalto ha estratto dal registro di un mese le righe tipiche, una per ogni intervallo di vento, e le ha date a Ravi Menon da analizzare.

## Le righe del registro {#righe}

| vento (m/s) | giri del rotore al minuto | potenza elettrica (kW) |
|---:|---:|---:|
| 5 | 33 | 1,9 |
| 6 | 41 | 3,6 |
| 8 | 53 | 8,0 |
| 10 | 66 | 16,3 |
| 12 | 80 | 27,5 |
| 14 | 80 | 27,8 |
| 16 | 80 | 27,6 |

## La velocità della punta {#punta}

La prima colonna da calcolare è la velocità della punta delle pale. Il rotore a 80 giri al minuto ha una velocità angolare di $80 \times 2\pi/60 \approx 8{,}4$ rad/s, e la punta, a dieci metri dall'asse, viaggia a circa 84 m/s, più di trecento chilometri all'ora. A 33 giri al minuto la punta viaggia a circa 35 m/s.

Il rapporto fra la velocità della punta e la velocità del vento, che i progettisti chiamano rapporto di velocità periferica, vale circa 7 in tutte le righe fino a 12 m/s: 35 diviso 5, 43 diviso 6, 55 diviso 8, 69 diviso 10, 84 diviso 12. Il sistema di controllo fa girare il rotore più in fretta quando il vento cresce, proprio per tenere costante questo rapporto. Un rotore a tre pale estrae la massima frazione dell'energia del vento quando le pale si muovono circa sette volte più in fretta del vento: più lente, lasciano passare troppa aria senza rallentarla; più veloci, si comportano per il vento quasi come un disco pieno, e l'aria le aggira.

## Che cosa succede oltre i 12 m/s {#oltre}

Dai 12 m/s in su i giri restano fermi a 80 e la potenza a circa 28 kW, la potenza nominale del generatore. Il rapporto di velocità periferica scende a 6 a 14 m/s e a poco più di 5 a 16 m/s. Il sistema di controllo ruota le pale attorno al loro asse, cambiando l'angolo con cui incontrano il vento, e ne riduce la presa: il rotore prende dal vento soltanto la potenza che il generatore può trasformare, e i giri restano entro il limite fissato per la resistenza delle pale.

## Il vento sottile {#sottile}

Ravi confronta la potenza prodotta con quella trasportata dal vento attraverso il cerchio spazzato dalle pale, che vale $\tfrac12 \rho A v^3$. L'aria del pianeta, sottile e ricca di anidride carbonica, ha una densità di circa {{rh|3}} kg/m³, circa {{rt|1}} volte meno dell'aria terrestre al livello del mare. Con un cerchio di dieci metri di raggio e un vento di 10 m/s, il vento trasporta circa {{pv|0}} kW; la turbina ne produce 16,3, circa il 43 per cento. La frazione è vicina a quella delle buone turbine terrestri, ma la potenza, a parità di vento e di rotore, è circa {{rt|0}} volte più piccola. Per questo le turbine della colonia hanno rotori grandi e sono montate dove il vento è più forte.

## Il vento che cade {#cade}

Il registro contiene anche una prova diversa. Una sera di calma improvvisa, con il rotore a 60 giri al minuto, il generatore è stato scollegato, e il sistema di controllo ha annotato i giri ogni minuto mentre il rotore rallentava da solo.

| tempo (min) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| giri al minuto | 60 | 52 | 45 | 38,5 | 32,5 | 27 | 21,5 | 16,5 | 12 |

Nel primo minuto il rotore perde otto giri al minuto; nell'ultimo minuto ne perde quattro e mezzo. Il rallentamento è più rapido ad alta velocità. Ravi ne cerca la causa. A bassa velocità il rotore è frenato soprattutto dall'attrito dei cuscinetti e del moltiplicatore, che cambia poco con i giri e dà una decelerazione quasi costante. Ad alta velocità si aggiunge la resistenza dell'aria sulle pale, che cresce con il quadrato della velocità.

## Il momento d'attrito {#attrito}

Henrik fornisce il momento d'inerzia del rotore, stimato dal costruttore in circa 30 000 kg·m². Nel tratto finale la decelerazione angolare vale circa $4{,}5 \times 2\pi/60$ rad/s per minuto, cioè circa 0,0079 rad/s², e il momento d'attrito dei cuscinetti e del moltiplicatore vale $I\alpha$, circa 240 N·m. Nel primo minuto la decelerazione è quasi doppia, e il momento frenante totale sale a circa 420 N·m, di cui quasi metà dovuto all'aria.

A 80 giri al minuto l'attrito dei cuscinetti, da solo, assorbe una potenza di circa $240 \times 8{,}4 \approx 2$ kW, circa il sette per cento della potenza nominale. Henrik annota il valore: se, nelle prove dei mesi successivi, il momento d'attrito crescesse, sarebbe il segnale di un cuscinetto che si consuma.

## Il rotore come piccolo volano {#volano}

Ravi nota un'ultima cosa nel registro: nelle raffiche brevi la potenza elettrica varia meno del vento. Il rotore, con il suo grande momento d'inerzia, fa da piccolo volano. A 80 giri al minuto contiene circa un megajoule di energia di rotazione, e per passare da 66 a 80 giri al minuto in dieci secondi una raffica deve fornirgli un momento di circa 4400 N·m oltre a quello assorbito dal generatore. Una raffica di un paio di secondi accelera il rotore di poco, e l'energia in più viene restituita al generatore nei secondi successivi.

Per le raffiche lunghe, invece, il rotore segue il vento, e la potenza elettrica con lui. È il problema che il caso dell'avamposto affronta con un volano vero e proprio, capace di contenere qualche megajoule e di cederli per minuti.

## Domande di controllo {#controllo}

::: esercizio La punta a 66 giri [base]
Calcola la velocità della punta a 66 giri al minuto e il rapporto di velocità periferica con un vento di 10 m/s.
>>> soluzione
$\omega = 66 \times 2\pi/60 \approx 6{,}9$ rad/s; la punta viaggia a circa 69 m/s; il rapporto vale circa 6,9.
:::

::: esercizio L'energia del rotore [medio]
Quanta energia cinetica di rotazione possiede il rotore a 60 giri al minuto? Quanta ne ha perduta dopo otto minuti di rallentamento?
>>> soluzione
A 60 giri al minuto, $\omega \approx 6{,}28$ rad/s e $K = \tfrac12 \times 30\,000 \times 6{,}28^2 \approx 592$ kJ. A 12 giri al minuto, $\omega \approx 1{,}26$ rad/s e $K \approx 24$ kJ. Il rotore ha perduto circa 570 kJ.
:::

::: esercizio Un rotore per la Terra [avanzato]
Sulla Terra, con aria di densità 1,225 kg/m³, quale raggio basterebbe a un rotore per produrre, con lo stesso vento e la stessa efficienza, la stessa potenza della turbina delle serre?
>>> soluzione
La potenza è proporzionale alla densità e al quadrato del raggio. Il raggio si riduce del fattore $\sqrt{\rho/1{,}225}$, cioè a circa {{re|1}} m.
:::
