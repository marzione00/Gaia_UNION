---
id: m19
titolo: Sintesi della termochimica
sottotitolo: Il sistema e i due modi di scambiare energia, il primo principio, l'entalpia e la sua misura nei due calorimetri, la legge di Hess con le entalpie di formazione e di legame, i poteri calorifici e i cambiamenti di stato, con i collegamenti fra i moduli di {{pianeta}} e gli errori che ritornano più spesso
tipo: sintesi
livello: base
minuti: 25
luogo: minore:affioramento, minore:cippo
concetti: sistema e ambiente; calore e lavoro; capacità termica e calore specifico; lavoro di espansione; primo principio della termodinamica; entalpia e variazione di entalpia; reazioni esotermiche ed endotermiche; calorimetro a pressione costante; bomba calorimetrica; legge di Hess; entalpie standard di formazione; entalpie di legame; potere calorifico dei combustibili; entalpia dei cambiamenti di stato
fonti: R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, capitolo 7; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 2; Libro della galassia, capitolo «Termochimica e calorimetria», sintesi
c-rt: 8.314*T/1000
---
## Che cosa riunisce {#riunisce}

I moduli di {{pianeta}} hanno seguito una sola domanda attraverso la colonia: quanta energia scambia una trasformazione, e in quale forma. La domanda vale per la caldaia che scalda le gallerie, per la stufa del faro, per il calorimetro della stazione, per la sorgente calda nella conca e per i tappeti di microrganismi sulla riva del lago. Su un affioramento accanto a un cippo di confine, lungo il sentiero che porta alla sorgente, qualcuno ha inciso la frase che in sala controllo si ripete come una regola: l'energia non si crea, e cambia soltanto forma.

## Il sistema e gli scambi {#scambi}

Si sceglie un confine e si chiama sistema ciò che vi sta dentro. L'energia lo attraversa in due modi: come calore, per differenza di temperatura, e come lavoro, per effetto di una forza. I segni si riferiscono al sistema: positivo ciò che entra. Il calore si misura dalla variazione di temperatura di una massa nota, con $q = m\,c\,\Delta T$; il lavoro di espansione vale $-p\,\Delta V$, cioè $-\Delta n_{\text{gas}}RT$ per una reazione a pressione costante, dove su {{pianeta}} il termine $RT$ vale {{rt|2}} kilojoule per mole.

## Il primo principio e l'entalpia {#principio}

Il primo principio somma i due scambi nella variazione dell'energia interna, $\Delta U = q + w$, che è una funzione di stato. L'entalpia, $H = U + pV$, è la funzione di stato comoda per i chimici, perché a pressione costante la sua variazione coincide con il calore scambiato. Le due grandezze sono legate da $\Delta H = \Delta U + \Delta n_{\text{gas}}RT$, e la differenza conta soltanto quando il numero di moli di gas cambia.

Una reazione con $\Delta H$ negativo è esotermica e scalda l'ambiente; una con $\Delta H$ positivo è endotermica e lo raffredda.

## La misura {#misura}

Il calorimetro a tazza lavora a pressione costante e dà direttamente $\Delta H$; la bomba lavora a volume costante e dà $\Delta U$. In entrambi i casi il calore si ricava da

$$q = -(m\,c + C_{\text{cal}})\,\Delta T ,$$

e la costante dello strumento va misurata: con acqua calda e fredda nella tazza, con l'acido benzoico nella bomba. La temperatura finale si ottiene estrapolando indietro la curva di raffreddamento. Il calorimetro differenziale a scansione, infine, misura le transizioni di stato confrontando il campione con una capsula vuota durante una rampa di temperatura.

## Il calcolo {#calcolo}

La legge di Hess permette di combinare reazioni: invertirne una cambia il segno, moltiplicarla moltiplica l'entalpia, sommarle somma le entalpie. La tabulazione che rende il calcolo immediato è quella delle entalpie standard di formazione, da cui

$$\Delta H^\circ = \sum \Delta H^\circ_{\mathrm{f}}(\text{prodotti}) - \sum \Delta H^\circ_{\mathrm{f}}(\text{reagenti}) ,$$

ciascuna moltiplicata per il proprio coefficiente. Quando le tabelle mancano, le energie di legame danno una stima: la reazione è esotermica se i legami formati sono più forti di quelli rotti.

## I combustibili e gli stati {#combustibili}

Il potere calorifico è l'energia liberata per unità di massa. Il valore superiore conta l'acqua prodotta come liquida, l'inferiore come vapore, e per il metano differiscono del dieci per cento: va scelto in base a dove finisce il vapore. Un combustibile già parzialmente ossidato rende meno per grammo, come il monossido di carbonio e l'etanolo rispetto al metano, e l'idrogeno rende il massimo per massa e il minimo per volume.

## Gli errori che ritornano {#errori}

Sei, nei moduli di {{pianeta}}. Confondere calore e temperatura. Dimenticare la costante del calorimetro. Usare il potere calorifico superiore per un impianto che manda il vapore al camino. Dimenticare di invertire il segno di una reazione percorsa al contrario nella legge di Hess. Dimenticare i coefficienti nella formula delle entalpie di formazione. Concludere che una reazione esotermica avverrà di certo.

## Collegamenti {#collegamenti}

Il primo modulo ha stabilito sistema, calore, lavoro, primo principio ed entalpia; il secondo la misura con i due calorimetri; il terzo la legge di Hess, le entalpie tabulate e i combustibili. L'esperimento delle serre ha verificato la legge di Hess con tre misure, la relazione della miniera l'ha usata per ottenere un'entalpia di formazione; i dati della caldaia e la cronaca della notte senza riscaldamento hanno portato le stesse grandezze alla scala di una colonia; la stima della sorgente e il ponte delle stromatoliti le hanno estese alla geologia e alla biologia; il modulo sui limiti ha detto che cosa l'entalpia non sa dire. I collegamenti con altre unità sono due: la stechiometria fornisce le moli su cui ogni entalpia si riferisce, e la termodinamica, con l'entropia e l'energia libera, risponde alla domanda sul verso delle reazioni.

## Un esempio guidato {#esempio}

Una caldaia brucia 2,0 chilogrammi di metano all'ora e condensa il vapore dei fumi, con un rendimento complessivo del 92 per cento. Quanta acqua scalda di venticinque gradi in un'ora? Il metano, con il potere calorifico superiore, libera $2{,}0 \times 55{,}5 = 111$ megajoule, di cui il 92 per cento, cioè 102 megajoule, arriva all'acqua. La massa d'acqua è $102 \times 10^6/(4186 \times 25) \approx 975$ chilogrammi all'ora. Se il vapore non venisse condensato, l'energia utile scenderebbe a 92 megajoule e l'acqua a 879 chilogrammi.

## Come controllare un risultato {#controllo}

Prima di accettare un numero conviene sottoporlo a tre controlli. Il primo è il segno: una reazione che si sa essere esotermica deve dare un'entalpia negativa, e un segno sbagliato si riconosce senza conti. Il secondo è l'ordine di grandezza: le entalpie di reazione stanno quasi sempre fra qualche decina e qualche migliaio di kilojoule per mole, e un risultato di un centesimo o di un milione segnala un errore di unità. Il terzo è il confronto con una misura nota: il calore di una combustione per grammo sta fra dieci e centoquaranta megajoule per chilogrammo, e nulla può superare l'idrogeno.

## I numeri da ricordare {#numeri}

Il calore specifico dell'acqua, 4,186 joule per grammo e per kelvin; l'entalpia di fusione del ghiaccio, 334 kilojoule per chilogrammo, e quella di vaporizzazione dell'acqua, 2257; l'entalpia di combustione del metano, 890 kilojoule per mole, cioè 55,5 megajoule per chilogrammo; i poteri calorifici dell'idrogeno, 141,8 e 120,0 megajoule per chilogrammo; il kilowattora, 3,6 megajoule; la caloria, 4,184 joule.

## Domande {#esercizi}

::: esercizio Il percorso del calcolo [base]
Calcola l'entalpia della reazione $\mathrm{CaO + H_2O \rightarrow Ca(OH)_2}$ con le entalpie di formazione $-635{,}1$, $-285{,}8$ e $-985{,}2$ kilojoule per mole.
>>> soluzione
$-985{,}2 - (-635{,}1 - 285{,}8) = -64{,}3$ kilojoule per mole: la calce che si spegne scalda, come sa chi l'ha fatto.
:::

::: esercizio L'acqua della caldaia [base]
Quanta acqua scalda di trenta gradi una caldaia che brucia 1,5 chilogrammi di metano all'ora con rendimento del 90 per cento, condensando il vapore?
>>> soluzione
$1{,}5 \times 55{,}5 \times 0{,}90 = 74{,}9$ megajoule, che divisi per $4186 \times 30$ danno circa 597 chilogrammi all'ora.
:::
