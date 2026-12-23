---
id: m20
titolo: Quattordici problemi sulle sorgenti idrotermali
sottotitolo: Dalla serpentinizzazione ai gradienti, su tre livelli
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: serpentinizzazione; metanogenesi; energia di Gibbs in condizioni non standard; legge di Henry; soglia energetica minima; gradiente di protoni; forza protonmotrice; abitabilità; donatore di elettroni; accettore di elettroni
fonti: A. M. Shaw, Astrochemistry, §8.7-8.8; B. Schink, Microbiology and Molecular Biology Reviews 61, 262 (1997); Libro della galassia, capitolo «Sorgenti idrotermali e metabolismo primordiale», sezione Esercizi
c-gr: g/9.81
---

Il relitto del sommergibile da carico, arenato nella baia a sud di {{colonia}}, serve da aula per le verifiche perché la sua stiva è asciutta e vicina al molo.

I quattordici problemi attraversano tutto il percorso, dal più semplice al più impegnativo.

## Come affrontarli {#come}

Al livello base basta una formula applicata ai dati come stanno.

Al livello medio servono due passaggi in fila, oppure un conto seguito da un'interpretazione.

Al livello avanzato bisogna scegliere il modello, e in due casi accorgersi che il modello scelto è incompleto.

## I dati di riferimento {#dati}

| Grandezza | Valore |
|---|---|
| gravità del pianeta | {{g|2}} m/s² |
| densità dell'acqua di mare | 1 025 kg/m³ |
| pressione atmosferica | {{pBar|3}} bar |
| ΔG° della metanogenesi a 25 °C | −130,6 kJ/mol |
| ΔH° della metanogenesi | −253,0 kJ/mol |
| ΔS° della metanogenesi | −410,4 J/(mol·K) |
| costante di Henry dell'idrogeno a 25 °C | 0,78 mmol/(L·bar) |
| RT ln 10 a 25 °C | 5,71 kJ/mol |
| soglia energetica minima | 20 kJ/mol |
| costante di Faraday | 96 485 C/mol |

## Problemi {#esercizi}

::: esercizio La pressione al fondo [base]
Quale pressione totale a 1 840 metri di profondità?
>>> soluzione
$1\,025 \times 8{,}69 \times 1\,840 = 1{,}64\times10^{7}$ pascal, cioè 164 bar, più i 3,6 bar dell'atmosfera, quindi 168 bar.
:::

::: esercizio L'idrogeno della serpentinizzazione [base]
Quante moli di idrogeno produce la serpentinizzazione di una mole di fayalite?
>>> soluzione
Dalla reazione, tre moli di fayalite danno due moli di idrogeno, quindi una mole ne dà due terzi.
:::

::: esercizio Il fattore dieci [base]
Di quanto cambia l'energia della metanogenesi se l'idrogeno passa da 10⁻³ a 10⁻⁵ bar?
>>> soluzione
Due fattori dieci, quindi $2 \times 22{,}8 = 45{,}6$ chilojoule per mole in meno di favore.
:::

::: esercizio Dalla concentrazione alla pressione [base]
Un fluido contiene 6,1 mmol/kg di idrogeno a 25 gradi. Quale pressione parziale?
>>> soluzione
$6{,}1/0{,}78 = 7{,}8$ bar.
:::

::: esercizio L'energia del gradiente [base]
Quanta energia per mole di protoni fra pH 9,8 e pH 7,9?
>>> soluzione
$5{,}71 \times 1{,}9 = 10{,}8$ chilojoule per mole.
:::

::: esercizio La soglia a venti [medio]
Quale concentrazione disciolta di idrogeno corrisponde alla soglia di venti chilojoule per mole, con metano e anidride carbonica alla stessa pressione?
>>> soluzione
$\log_{10} p = (-130{,}6+20)/22{,}83 = -4{,}84$, cioè $1{,}4\times10^{-5}$ bar, che per la legge di Henry danno $1{,}1\times10^{-8}$ moli per litro, cioè undici nanomoli per litro.
:::

::: esercizio La temperatura critica [medio]
A quale temperatura la metanogenesi smette di rendere, con gas a un bar?
>>> soluzione
$T = \Delta H^\circ/\Delta S^\circ = 253\,000/410{,}4 = 616$ kelvin, cioè 343 gradi.
:::

::: esercizio Il potenziale dall'energia [medio]
Una reazione trasferisce otto elettroni e libera 131 kJ/mol. Quale differenza di potenziale?
>>> soluzione
$\Delta E = 131\,000/(8 \times 96\,485) = 0{,}170$ volt.
:::

::: esercizio La forza protonmotrice [medio]
Una parete mostra ΔpH di 1,6 e un potenziale misurato di 88 mV. Qual è il rapporto, e che cosa indica lo scarto dai 59 mV attesi?
>>> soluzione
$88/1{,}6 = 55$ millivolt per unità di pH, cioè il sette per cento sotto il valore di equilibrio. Lo scarto misura la permeabilità della parete ai protoni, che impedisce al sistema di raggiungere l'equilibrio elettrochimico.
:::

::: esercizio Il flusso di un campo [medio]
Un campo ha portata 45 L/s e 11 mmol/kg di idrogeno. Quale flusso annuo?
>>> soluzione
$45 \times 11\times10^{-3} = 0{,}495$ moli al secondo, cioè $1{,}56\times10^{7}$ moli all'anno.
:::

::: esercizio Il metanogeno al limite [avanzato]
Un metanogeno vive a 70 gradi con idrogeno a 2×10⁻⁴ bar, metano e anidride carbonica alla stessa pressione. La reazione gli rende abbastanza?
>>> soluzione
A 343 kelvin il termine entalpico ed entropico dà $-253{,}0 + 343 \times 0{,}4104 = -112{,}2$ chilojoule per mole. Il fattore $RT\ln 10$ vale $8{,}314\times10^{-3} \times 343 \times 2{,}303 = 6{,}57$, quindi il termine dell'idrogeno vale $-4 \times 6{,}57 \times \log_{10}(2\times10^{-4}) = +97{,}2$ chilojoule per mole. La somma vale −15 chilojoule per mole: la reazione è favorevole e rende meno della soglia di venti.
:::

::: esercizio Il bilancio dell'idrogeno planetario [avanzato]
Da tre campi con portate 31, 9 e 74 L/s e concentrazioni 9,4, 6,1 e 13,8 mmol/kg, stimare il flusso totale del pianeta assumendo che i campi noti siano il 2 per cento del totale.
>>> soluzione
I flussi dei tre campi valgono $31 \times 9{,}4\times10^{-3} = 0{,}291$, $9 \times 6{,}1\times10^{-3} = 0{,}055$ e $74 \times 13{,}8\times10^{-3} = 1{,}021$ moli al secondo, per un totale di 1,37 moli al secondo, cioè $4{,}3\times10^{7}$ moli all'anno. Se sono il 2 per cento del totale, il pianeta ne produce $2{,}2\times10^{9}$ all'anno.
:::

::: esercizio Energia contro biomassa [avanzato]
Un campo offre 5×10⁴ W e ospita 10¹³ cellule. Quale frazione del limite energetico occupa, e che cosa se ne deduce?
>>> soluzione
Con cellule in mantenimento a $10^{-16}$ watt, il limite vale $5\times10^{20}$ cellule, quindi la popolazione osservata ne occupa $2\times10^{-8}$, cioè due parti su cento milioni. L'energia non limita in alcun modo la biomassa, e il fattore limitante va cercato altrove: nei nutrienti diversi dal carbonio, nel tempo di permanenza del fluido, nella temperatura o nella storia del campo.
:::

::: esercizio Progettare la misura decisiva [avanzato]
Si vuole stabilire se i nutrienti limitino la biomassa in un campo. Progettare l'esperimento.
>>> soluzione
L'esperimento richiede di aggiungere i nutrienti sospetti e misurare la risposta. Si scelgono sei settori di parete nello stesso campo, a profondità e temperatura confrontabili, e si installano diffusori a rilascio lento: uno con ammonio, uno con fosfato, uno con metalli in tracce, uno con tutti e tre, uno con una soluzione inerte come controllo, e uno senza diffusore.
:::
