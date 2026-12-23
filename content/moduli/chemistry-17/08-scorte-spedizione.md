---
id: m08
titolo: Quanto dura un reagente
sottotitolo: Un dialogo al campo di una spedizione su {{pianeta}} fra la responsabile delle scorte e un giovane tecnico che deve decidere quanto reagente caricare: il decadimento del primo ordine, il tempo di dimezzamento che cambia con la temperatura di conservazione, e la differenza fra portarne di più e tenerlo al freddo
tipo: dialogo
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: reazioni del primo ordine; tempo di dimezzamento; costante di velocità; fattori che cambiano la velocità; ordini di grandezza
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17B; ICH, Stability Testing of New Drug Substances and Products Q1A(R2), 2003, sezioni 2.1 e 2.2; J. E. House, Principles of Chemical Kinetics, 2ª edizione, Academic Press, 2007, capitolo 2; Libro della galassia, capitolo «Velocità di reazione», sezione «Reazioni del primo ordine»
c-tc: Tc
---
## La scena {#scena}

Il campo della spedizione è un modulo rigido ancorato alla roccia, a quattro giorni di rover da {{colonia}}. La squadra resterà fuori trenta giorni terrestri per cartografare una faglia, e porta con sé un reagente che serve a fissare i campioni appena prelevati. Il reagente si decompone da solo, lentamente, e Teodor, tecnico al primo incarico, deve decidere quanto caricarne. Saoirse Bannon lo segue in collegamento dalla colonia.

## Il dialogo {#dialogo}

**Teodor.** Mi servono duecento millilitri di reagente attivo all'ultimo giorno. La scheda dice che si decompone secondo il primo ordine, con un tempo di dimezzamento di quaranta giorni a meno venti gradi.

**Saoirse.** Bene. Quanto resta dopo trenta giorni?

**Teodor.** La costante è $0{,}693/40 = 0{,}0173$ al giorno. In trenta giorni il fattore è $e^{-0{,}52}$, cioè 0,59: resta il cinquantanove per cento.

**Saoirse.** Quindi quanto ne carichi?

**Teodor.** $200/0{,}59 \approx 340$ millilitri. Ne porto 350.

**Saoirse.** Attento a una cosa: il reagente attivo ti serve all'ultimo giorno, e quindi il conto è giusto. Ma in quale cassa lo tieni?

**Teodor.** Nella cassa coibentata, con gli altri liquidi, a meno venti.

**Saoirse.** E se lo tenessi fuori, alla temperatura della superficie, {{tc|0}} gradi?

**Teodor.** Si decomporrebbe più lentamente, perché fa più freddo. Di quanto?

**Saoirse.** La scheda dà anche il tempo di dimezzamento a meno cinquanta: duecentottanta giorni, sette volte più lungo.

**Teodor.** Allora in trenta giorni resterebbe $e^{-0{,}693 \times 30/280}$, cioè il novantatré per cento. Basterebbero 215 millilitri invece di 350.

**Saoirse.** Centotrentacinque millilitri risparmiati, e un contenitore più piccolo. Il freddo, qui, è una risorsa.

## Il rovescio della medaglia {#rovescio}

**Teodor.** C'è un problema però. Se lo tengo fuori, quando lo uso è a meno cinquanta: congela?

**Saoirse.** Congela a meno trentotto. Devi scaldarlo prima di usarlo, e ogni volta che lo scaldi lo fai decadere più in fretta per il tempo in cui resta caldo.

**Teodor.** Quanto costa un riscaldamento?

**Saoirse.** A venti gradi il dimezzamento scende a due giorni. Se lo tieni caldo due ore per ogni uso, il fattore è $e^{-0{,}693 \times (2/24)/2}$, cioè 0,971: perdi il tre per cento a ogni ciclo.

**Teodor.** Dieci usi, un quarto del totale. È tanto.

**Saoirse.** È il conto che devi fare: scaldare poco alla volta. Scalda soltanto l'aliquota che ti serve, e lascia il resto fuori.

**Teodor.** Allora divido i 215 millilitri in dieci fiale da poco più di venti e ne scaldo una per volta.

**Saoirse.** Esatto. Così ogni fiala subisce un solo riscaldamento, e il tre per cento lo perdi una volta sola.

## Il conto finale {#finale}

| Strategia | Conservazione | Carico necessario |
|---|---|---|
| cassa coibentata | −20 °C per 30 giorni | 350 mL |
| esposto, fiala unica | −50 °C, dieci riscaldamenti | 290 mL |
| esposto, dieci fiale | −50 °C, un riscaldamento per fiala | 222 mL |

Teodor carica dieci fiale da 23 millilitri, con un margine del cinque per cento, e annota nel quaderno la frase che Saoirse gli ripete: una scorta si dimensiona sul tempo in cui resta calda, invece che su quello in cui esiste.

## Perché il primo ordine semplifica tutto {#primo}

**Teodor.** Una domanda da studente. Perché il conto è così pulito?

**Saoirse.** Perché il primo ordine ha il dimezzamento costante. Ogni periodo di conservazione moltiplica quello che resta per un fattore che dipende soltanto dal tempo e dalla temperatura, e i fattori si moltiplicano fra loro. Trenta giorni al freddo e due ore al caldo danno $0{,}93 \times 0{,}97$: nessun bisogno di sapere quanto ce n'era all'inizio.

**Teodor.** E se fosse di ordine zero?

**Saoirse.** Allora perderesti una quantità fissa al giorno, indipendente da quanta ne hai, e portarne di più ti darebbe una durata proporzionalmente maggiore. Sono due mondi diversi, e la scheda del reagente dice sempre quale dei due.

## Il margine e la misura {#margine}

**Teodor.** Mi resta un dubbio. Il tempo di dimezzamento della scheda è misurato in laboratorio, su un campione in una fiala di vetro al buio. Il mio sta in una fiala di plastica dentro una cassa che si apre dieci volte.

**Saoirse.** Dubbio giusto, ed è il motivo per cui il margine esiste. Che cosa può cambiare rispetto al laboratorio?

**Teodor.** La luce, se la cassa resta aperta. Il contatto con la plastica, se il materiale assorbe o catalizza qualcosa. L'umidità, se entra aria delle serre quando la cassa si apre al caldo.

**Saoirse.** Tutte e tre, e la terza è la peggiore. L'acqua accelera la decomposizione di questo reagente, e una fiala aperta in una stanza umida prende abbastanza umidità da dimezzare la durata.

**Teodor.** Allora apro le fiale fuori, al freddo.

**Saoirse.** Dove l'aria è assente del tutto. Esatto: è una delle poche cose che su questo pianeta sono più facili che altrove.

**Teodor.** Quindi il margine del cinque per cento basta?

**Saoirse.** Se apri le fiale fuori, sì. Quando torni, misura quanto reagente attivo ti è rimasto e scrivilo nel registro dei tempi: è così che la scheda del prossimo si fa più precisa.

**Teodor.** Dovrei misurare anche a metà spedizione, così ho un punto in mezzo.

**Saoirse.** Ottima idea. Due punti e una legge del primo ordine danno una costante, e una costante misurata sul campo vale più di dieci stimate in laboratorio.

## Domande {#esercizi}

::: esercizio La spedizione lunga [medio]
Con un dimezzamento di 280 giorni, quanto reagente serve per averne 200 millilitri attivi dopo novanta giorni?
>>> soluzione
Il fattore è $e^{-0{,}693 \times 90/280} = e^{-0{,}223} = 0{,}80$: servono $200/0{,}80 = 250$ millilitri.
:::

::: esercizio Il costo di un riscaldamento [medio]
Quanto si perde tenendo il reagente a venti gradi per otto ore, con un dimezzamento di due giorni?
>>> soluzione
$e^{-0{,}693 \times (8/24)/2} = e^{-0{,}116} = 0{,}89$: si perde l'undici per cento.
:::
