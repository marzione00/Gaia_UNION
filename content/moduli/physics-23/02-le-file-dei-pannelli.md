---
id: m02
titolo: Le file dei pannelli
sottotitolo: Capitolo di campo all'avamposto dei campi solari, dove centinaia di pannelli collegati in file alimentano il borgo e caricano le batterie, sui collegamenti in serie e in parallelo, sul partitore di tensione, sulla forza elettromotrice e sulla resistenza interna dei generatori e sulle leggi di Kirchhoff che risolvono qualunque rete
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:avamposto
concetti: resistori in serie e in parallelo; partitore di tensione; leggi di Kirchhoff; forza elettromotrice e resistenza interna; potenza ed effetto Joule; legge di Ohm e resistenza
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafi «Resistori in serie e in parallelo» e «Le leggi di Kirchhoff»
---
## I campi di Tendu {#campi}

L'avamposto Tendu sorge al centro dei campi solari della colonia, file e file di pannelli scuri inclinati verso la stella, che dalla pianura sembrano un lago immobile. Ignacio Valdivia, l'ingegnere che li ha progettati, accompagna Pietro Sartori lungo una delle file. Ogni pannello, alla luce piena, dà fra i suoi morsetti una quarantina di volt e può erogare circa otto ampere. La rete di {{colonia}}, però, lavora a tensioni più alte, e le batterie dell'avamposto chiedono correnti di centinaia di ampere. Il problema di Ignacio è combinare tanti generatori piccoli in uno grande, e la risposta sta nei due modi elementari di collegare i componenti di un circuito.

## In serie {#serie}

Due componenti sono in serie quando sono attraversati dalla stessa corrente, uno dopo l'altro, senza diramazioni fra di essi. Per la conservazione della carica la corrente che esce dal primo entra tutta nel secondo. Le tensioni, invece, si sommano: una carica che attraversa entrambi riceve, o cede, l'energia di entrambi.

Per due resistori in serie la tensione totale è $V = R_1I + R_2I$, e il sistema si comporta come un unico resistore di resistenza

$$R_s = R_1 + R_2 + \dots$$

Una fila di venti pannelli collegati in serie dà circa 800 volt ai capi, con la corrente di un pannello solo. Il collegamento in serie ha un punto debole che Ignacio conosce bene. Se un pannello della fila resta in ombra, per esempio sotto un velo di polvere o durante il passaggio dell'ombra di una luna, la sua corrente cala, e poiché la corrente di una fila è la stessa per tutti, cala quella dell'intera fila. Per questo ogni pannello ha dei diodi di scavalcamento, che offrono alla corrente un percorso alternativo intorno alle celle oscurate.

## In parallelo {#parallelo}

Due componenti sono in parallelo quando sono collegati agli stessi due nodi e quindi hanno la stessa tensione ai capi. La corrente che arriva al nodo si divide fra i rami, e le correnti si sommano. Per due resistori, $I = V/R_1 + V/R_2$, e la resistenza equivalente soddisfa

$$\frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$$

Con 100 Ω e 300 Ω si ottengono 400 Ω in serie e 75 Ω in parallelo. La resistenza di un parallelo è sempre minore della più piccola resistenza presente, perché ogni ramo in più offre alla corrente una strada aggiuntiva.

Dodici file da venti pannelli, collegate in parallelo, danno 800 volt con dodici volte la corrente di una fila, quasi cento ampere: circa 75 kilowatt alla luce piena. Le file si sommano senza disturbarsi, e se una fila si guasta le altre continuano a lavorare.

## Il partitore di tensione {#partitore}

Per sorvegliare le file, il sistema di controllo dell'avamposto misura in continuazione la loro tensione. I sensori digitali, però, accettano al massimo pochi volt. Ignacio usa allora un partitore di tensione: due resistori in serie, $R_1$ e $R_2$, collegati ai capi della fila. La corrente è la stessa nei due, e la tensione si divide in proporzione alle resistenze:

$$V_2 = V\,\frac{R_2}{R_1 + R_2}.$$

Con $R_1 = 1{,}59$ MΩ e $R_2 = 10$ kΩ, la tensione ai capi di $R_2$ è un centosessantesimo di quella della fila, cinque volt per ottocento. Le resistenze sono grandi apposta: il partitore assorbe dalla fila mezzo milliampere, una frazione trascurabile. Lo stesso principio fa funzionare i potenziometri, le manopole del volume e molti sensori.

## La resistenza interna {#interna}

Le batterie dell'avamposto conservano l'energia raccolta di giorno per la notte e per le eclissi. Una batteria trasforma energia chimica in energia elettrica, e la grandezza che misura quanta energia fornisce a ogni coulomb che la attraversa si chiama forza elettromotrice, $\mathcal{E}$. Il nome è antico e fuorviante: si tratta di una tensione, misurata in volt.

Una batteria reale ha anche una resistenza interna $r$, dovuta agli elettrodi e all'elettrolita. Quando eroga la corrente $I$, una parte della forza elettromotrice si perde dentro la batteria stessa, e ai morsetti resta

$$V = \mathcal{E} - rI.$$

Il gruppo di batterie di Tendu ha una forza elettromotrice di 48 V e una resistenza interna di 0,05 Ω. A vuoto i morsetti segnano 48 V; quando il compressore dell'impianto della regolite assorbe 100 A, scendono a 43 V, e dentro le batterie si dissipano $rI^2 = 500$ W, che le scaldano. Ignacio sottolinea che in un ambiente a {{Tc|0}} gradi quel calore è benvenuto, ma la resistenza interna di molte batterie cresce al freddo, e con essa la caduta di tensione.

## Il carico che prende di più {#massima}

Pietro chiede quale carico convenga collegare a un generatore per ottenere la massima potenza. Il conto è istruttivo. Un generatore con forza elettromotrice $\mathcal{E}$ e resistenza interna $r$, chiuso su un carico $R$, eroga la corrente $I = \mathcal{E}/(R + r)$, e il carico riceve la potenza

$$P = RI^2 = \frac{\mathcal{E}^2 R}{(R + r)^2}.$$

Con un carico piccolissimo la corrente è grande, ma quasi tutta la potenza si dissipa nella resistenza interna; con un carico enorme la tensione ai morsetti è quasi $\mathcal{E}$, ma la corrente è minima. Fra i due estremi la potenza ha un massimo, che si trova derivando rispetto a $R$: il massimo cade per $R = r$, e vale $\mathcal{E}^2/4r$. In quella condizione metà dell'energia si perde nel generatore, e il rendimento è del cinquanta per cento.

Per una batteria che deve durare, il massimo trasferimento di potenza è una cattiva idea, e i carichi del borgo hanno resistenze molto maggiori di quella interna delle batterie. Per i pannelli il discorso è diverso. Un pannello solare si comporta come un generatore con una resistenza interna che cambia con la luce e con la temperatura, e la sua potenza massima si ottiene a una tensione precisa, che si sposta quando una nube di polvere o l'ombra di una luna oscura la stella. I convertitori dell'avamposto cercano continuamente quel punto, regolando il carico che i pannelli vedono. Al freddo del pianeta le celle danno, per di più, una tensione un poco più alta che alle temperature terrestri, e il punto di massima potenza si sposta di conseguenza.

::: esercizio La potenza massima [medio]
Una batteria con $\mathcal{E} = 12$ V e $r = 0{,}5$ Ω alimenta un carico. Quale carico riceve la potenza massima, e quanto vale quella potenza?
>>> soluzione
$R = r = 0{,}5$ Ω; $I = 12/1{,}0 = 12$ A e $P = 0{,}5 \cdot 144 = 72$ W, pari a $\mathcal{E}^2/4r$.
:::

## Le leggi di Kirchhoff {#kirchhoff}

Molti circuiti si possono ridurre con le regole della serie e del parallelo, ma una rete con più generatori in rami diversi richiede un metodo generale. Gustav Kirchhoff lo formulò nel 1845 con due leggi, che sono la traduzione di due principi di conservazione.

La legge dei nodi dice che in ogni nodo la somma delle correnti entranti è uguale alla somma delle correnti uscenti: la carica si conserva e non si accumula nei fili. La legge delle maglie dice che lungo qualunque percorso chiuso la somma algebrica delle differenze di potenziale è nulla: il potenziale di un punto è uno solo, e chi fa il giro di una maglia torna al potenziale di partenza.

::: figura libro-due-maglie
{"w":560,"h":300,"items":[
{"t":"line","p":[60,60,110,60],"c":"ax","w":2},{"t":"rect","p":[110,48,70,24],"c":"body","s":"R₁"},{"t":"line","p":[180,60,340,60],"c":"ax","w":2},
{"t":"rect","p":[340,48,70,24],"c":"body","s":"R₂"},{"t":"line","p":[410,60,460,60],"c":"ax","w":2},
{"t":"line","p":[60,60,60,163],"c":"ax","w":2},{"t":"line","p":[38,163,82,163],"c":"force","w":3},{"t":"line","p":[48,177,72,177],"c":"force","w":3},{"t":"line","p":[60,177,60,240],"c":"ax","w":2},
{"t":"text","p":[30,174],"s":"E","sub":"1","c":"force","size":15,"a":"end","i":true},{"t":"text","p":[92,160],"s":"+","c":"force","size":14},
{"t":"line","p":[460,60,460,163],"c":"ax","w":2},{"t":"line","p":[438,163,482,163],"c":"force","w":3},{"t":"line","p":[448,177,472,177],"c":"force","w":3},{"t":"line","p":[460,177,460,240],"c":"ax","w":2},
{"t":"text","p":[492,174],"s":"E","sub":"2","c":"force","size":15,"a":"start","i":true},{"t":"text","p":[428,160],"s":"+","c":"force","size":14},
{"t":"line","p":[260,60,260,115],"c":"ax","w":2},{"t":"rect","p":[248,115,24,70],"c":"body"},{"t":"text","p":[284,156],"s":"R₃","c":"ax","size":14,"a":"start","i":true},{"t":"line","p":[260,185,260,240],"c":"ax","w":2},
{"t":"line","p":[60,240,460,240],"c":"ax","w":2},
{"t":"circle","p":[260,60,5],"c":"ax"},{"t":"circle","p":[260,240,5],"c":"ax"},
{"t":"text","p":[260,40],"s":"A","c":"ax","size":15,"i":true},{"t":"text","p":[260,268],"s":"B","c":"ax","size":15,"i":true},
{"t":"arrow","p":[195,80,240,80],"c":"force3","w":2,"s":"I","sub":"1","off":[-22,22]},
{"t":"arrow","p":[325,80,280,80],"c":"force3","w":2,"s":"I","sub":"2","off":[22,22]},
{"t":"arrow","p":[290,195,290,235],"c":"force3","w":2,"s":"I","sub":"3","off":[18,-10]}
]}
---
Circuito a due maglie: $\mathcal E_1=12\un{V}$, $\mathcal E_2=6{,}0\un{V}$, $R_1=4{,}0\un{\Omega}$, $R_2=2{,}0\un{\Omega}$, $R_3=6{,}0\un{\Omega}$. Le frecce indicano i versi scelti per le correnti; il segno delle soluzioni dice se il verso reale coincide.
:::

## Due batterie in parallelo {#esempio}

Ignacio propone a Pietro un caso reale. Due gruppi di batterie, uno appena caricato con $\mathcal{E}_1 = 50$ V e uno meno carico con $\mathcal{E}_2 = 48$ V, entrambi con resistenza interna di 0,5 Ω, sono collegati in parallelo a un carico di 10 Ω. Si prende come zero il polo negativo comune e si chiama $V$ il potenziale del polo positivo. Le correnti uscenti dalle batterie e quella nel carico valgono

$$I_1 = \frac{50 - V}{0{,}5}, \qquad I_2 = \frac{48 - V}{0{,}5}, \qquad I_3 = \frac{V}{10}.$$

La legge dei nodi, $I_1 + I_2 = I_3$, dà $196 - 4V = 0{,}1V$, cioè $V \approx 47{,}8$ V. Ne seguono $I_1 \approx 4{,}39$ A, $I_2 \approx 0{,}39$ A e $I_3 \approx 4{,}78$ A, e la somma torna. Quasi tutta la corrente viene dalla batteria più carica. Se il carico si stacca, le due batterie restano collegate fra loro, e la legge delle maglie dà una corrente di $(50 - 48)/(0{,}5 + 0{,}5) = 2$ A che scorre dalla batteria più carica a quella meno carica, finché le loro tensioni si uguagliano. Per questo l'avamposto non collega mai in parallelo batterie in stati di carica molto diversi.

## Riassunto {#riassunto}

In serie i componenti hanno la stessa corrente e le tensioni si sommano; le resistenze in serie si sommano. In parallelo hanno la stessa tensione e le correnti si sommano; si sommano gli inversi delle resistenze. Due resistori in serie dividono una tensione in proporzione alle loro resistenze. Un generatore reale ha una forza elettromotrice e una resistenza interna, e la tensione ai morsetti cala quando eroga corrente. Le leggi di Kirchhoff, dei nodi e delle maglie, esprimono la conservazione della carica e il carattere conservativo del campo elettrostatico, e permettono di risolvere qualunque rete.

## Domande di controllo {#controllo}

::: esercizio Tre resistori [base]
Tre resistori da 60, 30 e 20 Ω sono collegati in parallelo a 12 V. Quanto vale la resistenza equivalente e quale corrente eroga il generatore?
>>> soluzione
$1/R = 1/60 + 1/30 + 1/20 = 6/60$, $R = 10$ Ω, $I = 1{,}2$ A.
:::

::: esercizio Il partitore [base]
Con quali due resistori, di cui uno da 10 kΩ, si ottiene un partitore che riduce 400 V a 4 V?
>>> soluzione
Serve un rapporto $R_2/(R_1 + R_2) = 1/100$: con $R_2 = 10$ kΩ, $R_1 = 990$ kΩ.
:::

::: esercizio La resistenza interna [medio]
Una batteria dà 9,0 V a vuoto e 8,4 V quando eroga 1,5 A. Quanto valgono la resistenza interna e la resistenza del carico?
>>> soluzione
$r = 0{,}6/1{,}5 = 0{,}40$ Ω; $R = 8{,}4/1{,}5 = 5{,}6$ Ω.
:::

::: esercizio La fila in ombra [medio]
In una fila di venti pannelli in serie un pannello in ombra può erogare al più 2 A, mentre gli altri ne darebbero 8. Senza diodi di scavalcamento, quale corrente porta la fila?
>>> soluzione
La corrente di una serie è la stessa ovunque, e la fila porta al più 2 A: un solo pannello in ombra riduce a un quarto la corrente di tutti.
:::
