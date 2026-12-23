---
id: m05
titolo: Il magnete che cade
sottotitolo: Esperimento sul bancone delle serre, dove un piccolo magnete lasciato cadere attraverso una bobina disegna sullo schermo di un registratore due impulsi di tensione di segno opposto, e dove lo stesso magnete, lasciato cadere dentro un tubo di rame, scende con una lentezza sorprendente, per verificare la legge di Faraday, la legge di Lenz e l'effetto delle correnti parassite
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre
concetti: flusso magnetico e legge di Faraday; legge di Lenz e correnti parassite; forze magnetiche sulle correnti; materiali magnetici e magnetizzazione
fonti: Libro della galassia, capitolo «Induzione elettromagnetica», paragrafo «Casi di studio e attività sperimentali», attività «Induzione in una bobina»; i valori misurati sono di fantasia
c-tf: sqrt(2/g)
---
## Il bancone delle serre {#bancone}

Nelle serre di Rine, sotto le cupole di fibra viva dove crescono le alghe da laboratorio, c'è un bancone che i coloni usano per le riparazioni. Tommaso Rizzi vi ha montato un tubo di plastica verticale lungo un metro, con una bobina di 200 spire avvolta intorno a metà altezza e collegata a un registratore di tensione che campiona mille volte al secondo. Accanto ci sono un piccolo magnete cilindrico al neodimio, un tubo di rame e uno d'alluminio delle stesse dimensioni di quello di plastica.

## Due impulsi {#impulsi}

Tommaso lascia cadere il magnete dentro il tubo di plastica, con il polo nord verso il basso. Sullo schermo compaiono due impulsi a breve distanza: il primo positivo, il secondo negativo, quasi simmetrici. Il primo nasce mentre il magnete si avvicina alla bobina e il flusso che la attraversa cresce; il secondo mentre il magnete si allontana e il flusso cala. Per la legge di Faraday la tensione è proporzionale alla rapidità di variazione del flusso, e cambia segno quando la variazione cambia segno. Fra i due impulsi, quando il magnete è al centro della bobina e il flusso è massimo, la tensione passa per zero: il flusso in quell'istante non cambia.

Il secondo impulso è un poco più alto e più stretto del primo, perché il magnete, cadendo, accelera: attraversa la seconda metà della bobina più rapidamente della prima.

## La velocità e l'area {#area}

Tommaso ripete la prova lasciando cadere il magnete da altezze diverse sopra la bobina, e annota l'ampiezza del primo impulso e la sua area, calcolata dal registratore sommando i campioni:

| Altezza di caduta (cm) | Picco del primo impulso (V) | Area del primo impulso (mV·s) |
|---|---|---|
| 10 | 0,32 | 4,1 |
| 20 | 0,45 | 4,0 |
| 40 | 0,64 | 4,0 |

Il picco cresce con l'altezza: quadruplicando l'altezza raddoppia, come la velocità con cui il magnete arriva alla bobina, che cresce con la radice dell'altezza. L'area, invece, resta la stessa. Il motivo è nella legge di Faraday: l'area dell'impulso è l'integrale della tensione nel tempo, e

$$\int \mathcal{E}\,\mathrm{d}t = -\int \frac{\mathrm{d}(N\Phi)}{\mathrm{d}t}\,\mathrm{d}t = -\Delta(N\Phi).$$

L'area misura la variazione del flusso concatenato fra prima e dopo l'arrivo del magnete, che non dipende dalla velocità. Un magnete veloce produce un impulso alto e stretto, uno lento un impulso basso e largo, con la stessa area. Dividendo l'area, 4,0 mV·s, per le 200 spire, il flusso del magnete al centro della bobina risulta di circa $2 \times 10^{-5}$ Wb.

Con una bobina di 400 spire, avvolta sopra la prima, il picco e l'area raddoppiano: la tensione è proporzionale al numero di spire, come vuole la legge.

## Il tubo di rame {#rame}

Poi Tommaso lascia cadere il magnete dentro il tubo di rame. Il magnete sparisce nel tubo e per qualche secondo tutto tace; poi, dopo più di quattro secondi, esce dal fondo, lentamente, come se scendesse in un liquido denso. Nel tubo di plastica, dalla stessa altezza di un metro, la caduta dura {{tf|2}} secondi.

| Tubo | Tempo di caduta (s) |
|---|---|
| plastica | 0,45 |
| alluminio | 2,6 |
| rame | 4,2 |

Il rame è privo di proprietà magnetiche apprezzabili, e un magnete appoggiato al tubo vi scivola sopra senza aderire. La frenata viene dalle correnti parassite. Il tubo è un conduttore, e si può pensare come una pila di anelli. Mentre il magnete cade, il flusso attraverso gli anelli sotto di lui cresce e quello attraverso gli anelli sopra di lui cala, e in ogni anello si induce una corrente. Per la legge di Lenz quelle correnti si oppongono alla variazione: gli anelli sotto respingono il magnete, quelli sopra lo attirano, e in entrambi i casi la forza è diretta verso l'alto. Più veloce cade il magnete, più grandi sono le correnti e la forza frenante. Presto la forza uguaglia il peso, e il magnete scende a velocità costante, la sua velocità limite.

## Rame e alluminio {#confronto}

Con l'alluminio il magnete cade più in fretta che con il rame. A parità di velocità, le correnti indotte sono proporzionali alla conducibilità del metallo, e la conducibilità dell'alluminio è circa sei decimi di quella del rame: la forza frenante è minore, e la velocità limite maggiore. Il rapporto fra i tempi di caduta, $4{,}2/2{,}6 \approx 1{,}6$, è proprio il rapporto fra le conducibilità dei due metalli. La velocità limite nel rame si stima dividendo la lunghezza del tubo per il tempo, trascurando il breve tratto d'accelerazione iniziale: circa 24 centimetri al secondo.

Un'ultima verifica chiude l'esperimento. Tommaso taglia un tubo di rame per tutta la lunghezza con una fessura sottile, interrompendo gli anelli. Il magnete cade molto più rapidamente: le correnti non possono più girare intorno al tubo, e la frenata quasi sparisce. È lo stesso principio dei lamierini nei nuclei dei trasformatori.

## Il freno delle gru {#gru}

Tommaso riconosce nel tubo di rame il principio dei freni che Thandiwe gli ha mostrato sulle gru del porto di {{colonia}}. Nell'argano di ogni gancio un disco d'alluminio gira fra i poli di un elettromagnete quando il carico scende. Le correnti parassite indotte nel disco lo frenano con una forza proporzionale alla velocità, come nel tubo: il carico scende a velocità costante, senza scosse e senza consumare pastiglie, e l'energia della discesa diventa calore nel disco, che un ventilatore raffredda. A gancio fermo il freno è inerte, perché senza moto il flusso resta costante; per tenere sospeso un carico serve un freno meccanico tradizionale, che entra in funzione quando il disco si ferma.

::: esercizio La potenza del freno [medio]
Una cassa di 200 kg scende a 0,50 m/s frenata dal disco. Quale potenza si dissipa nel disco, con $g$ uguale a {{g|2}} m/s²?
>>> soluzione
A velocità costante la forza frenante uguaglia il peso, e la potenza è $mgv \approx 200 \cdot 9{,}8 \cdot 0{,}50 \approx 980$ W.
:::

## Riassunto {#riassunto}

Un magnete che attraversa una bobina vi induce due impulsi di tensione di segno opposto, mentre il flusso cresce e mentre cala. L'altezza degli impulsi cresce con la velocità del magnete, mentre la loro area resta costante, perché è uguale alla variazione del flusso concatenato; la tensione è proporzionale al numero di spire. In un tubo di metallo non magnetico il magnete cade lentamente, frenato dalle correnti parassite indotte negli anelli del tubo, che per la legge di Lenz si oppongono al suo moto; la frenata è proporzionale alla conducibilità del metallo e sparisce se il tubo viene tagliato.

## Domande di controllo {#controllo}

::: esercizio Il flusso del magnete [base]
Con una bobina di 500 spire l'area del primo impulso è di 10 mV·s. Quanto vale il flusso del magnete al centro della bobina?
>>> soluzione
$\Phi = 10 \times 10^{-3}/500 = 2{,}0 \times 10^{-5}$ Wb.
:::

::: esercizio Il polo rovesciato [base]
Che cosa cambia negli impulsi se il magnete cade con il polo sud verso il basso?
>>> soluzione
I due impulsi cambiano segno: il primo diventa negativo e il secondo positivo, perché il flusso cambia segno.
:::

::: esercizio La forza frenante [medio]
Il magnete ha una massa di 20 g. Quale forza frenante media esercitano le correnti parassite quando il magnete scende a velocità costante nel tubo di rame?
>>> soluzione
A velocità costante la forza frenante uguaglia il peso: $0{,}020 \cdot g \approx 0{,}20$ N.
:::
