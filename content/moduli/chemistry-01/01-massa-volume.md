---
id: m01
titolo: Massa, volume e densità a {{colonia}}
sottotitolo: Che cosa misura una bilancia, perché il peso cambia da un pianeta all'altro e come la densità riconosce una sostanza
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: materia, massa e peso; stati di aggregazione; proprietà intensive ed estensive; proprietà fisiche e chimiche; definizione di densità; unità di misura e conversioni
fonti: BIPM, The International System of Units (SI Brochure), 9ª edizione, 2019; P. Atkins, L. Jones, L. Laverman, Chemical Principles. The Quest for Insight, 7ª edizione, W. H. Freeman, 2016, capitolo «Fundamentals»; W. M. Haynes (a cura di), CRC Handbook of Chemistry and Physics, 97ª edizione, CRC Press, 2016, tabelle delle densità; Libro della galassia, capitolo «Materia, proprietà e densità»
c-pw: 70*g
c-pe: 70*9.80665
c-dp: (g/9.80665-1)*100
c-ms: 2.7*120
c-vs: ms/2.7
c-mw: 1000*0.9972
c-vf: 250/0.789
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
---
## Il primo carico del magazzino {#carico}

Il giorno dello sbarco a {{colonia}} il responsabile del magazzino riceve una cassa di lingotti di alluminio, un fusto di etanolo, sacchi di sale e una bombola di azoto. Per registrarli gli servono due informazioni per ogni carico: quanta materia contiene e quanto spazio occupa. La prima si chiama massa, la seconda volume. Il loro rapporto, la densità, gli dirà anche se il contenuto corrisponde all'etichetta, perché due sostanze diverse occupano quasi sempre volumi diversi a parità di massa.

Questo capitolo introduce le tre grandezze, il modo di misurarle e le unità in cui si scrivono. Introduce anche alcune distinzioni su cui si fonda tutta la chimica: fra massa e peso, fra i tre stati di aggregazione, fra proprietà che dipendono dalla quantità di materia e proprietà che la caratterizzano, fra proprietà che si osservano senza trasformare la sostanza e proprietà che si manifestano soltanto in una reazione.

## Materia, massa e peso {#massa}

Si chiama materia tutto ciò che ha massa e occupa spazio: il gas di una bombola, l'acqua di un serbatoio, il metallo di un lingotto. La massa misura la quantità di materia di un corpo e, in fisica, la sua inerzia, cioè la resistenza che il corpo oppone a un cambiamento del suo moto. Nel Sistema internazionale l'unità di massa è il chilogrammo, definito dal 2019 attraverso il valore fissato della costante di Planck. La massa di un corpo resta la stessa ovunque lo si porti: un lingotto di un chilogrammo ha un chilogrammo di massa sulla Terra, su {{pianeta}} e nello spazio.

Il peso è invece una forza, quella con cui un pianeta attira il corpo. Vale il prodotto della massa per l'accelerazione di gravità del luogo,

$$P = m\,g ,$$

e si misura in newton. Su {{pianeta}} la gravità vale {{g|2}} metri al secondo quadrato, contro i 9,81 della Terra. Un colono di 70 chilogrammi pesa quindi {{pw|0}} newton, mentre sulla Terra ne pesava {{pe|0}}: il suo peso è aumentato di circa il {{dp|1}}%, la sua massa è rimasta identica.

La distinzione ha conseguenze pratiche sugli strumenti. Una bilancia a due piatti confronta la massa di un oggetto con quella di campioni noti: poiché la gravità agisce allo stesso modo sui due piatti, l'equilibrio si raggiunge con gli stessi campioni su qualsiasi pianeta. Una bilancia a molla o una bilancia elettronica misurano invece una forza, e la convertono in massa con un fattore tarato per una certa gravità. Portata dalla Terra senza essere tarata di nuovo, una bilancia elettronica a {{colonia}} indicherebbe masse più grandi di circa il {{dp|1}}%. Per questo il primo lavoro del laboratorio della colonia è stato tarare tutte le bilance con masse campione certificate.

## Gli stati di aggregazione {#stati}

La materia si presenta comunemente in tre stati. Un solido ha forma e volume propri: le sue particelle occupano posizioni quasi fisse, intorno alle quali vibrano. Un liquido ha un volume proprio, quasi indipendente dalla pressione, e prende la forma del recipiente: le particelle restano vicine fra loro ma possono scorrere le une sulle altre. Un gas occupa tutto il volume disponibile e si lascia comprimere facilmente: le particelle sono lontane fra loro rispetto alle loro dimensioni e si muovono quasi indipendenti, urtandosi e urtando le pareti.

Le differenze fra gli stati si leggono nei numeri. L'acqua liquida a {{Tc|0}} gradi ha una densità di circa 997 chilogrammi per metro cubo; il vapore acqueo che se ne libera all'ebollizione, alla pressione dell'aria di {{pianeta}}, ne ha meno di mezzo. Fra il liquido e il gas il volume occupato da una stessa massa cresce quindi di migliaia di volte. Fra il solido e il liquido la differenza è piccola, di solito qualche per cento, perché in entrambi gli stati le particelle sono a contatto.

Lo stato di una sostanza dipende dalla temperatura e dalla pressione. L'azoto della bombola è un gas a temperatura ambiente e diventa liquido sotto i 196 gradi sotto zero alla pressione di un bar; il sale resta solido fino a 801 gradi. Su {{pianeta}}, dove la pressione è di {{pBar|2}} bar, l'acqua bolle a una temperatura inferiore a quella terrestre, come accade in alta montagna sulla Terra. Il capitolo [Gli stati di aggregazione](unit:chemistry-01#stati) del libro descrive le transizioni con i loro nomi; qui basta ricordare che uno stesso materiale può passare da uno stato all'altro senza cambiare natura chimica.

::: figura libro-stati
{"w":660,"h":250,"items":[{"t":"poly","pts":[[30,30],[210,30],[210,210],[30,210]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[120,232],"s":"solido","c":"ax","size":13},{"t":"circle","p":[50,50,11],"c":"body"},{"t":"circle","p":[50,78,11],"c":"body"},{"t":"circle","p":[50,106,11],"c":"body"},{"t":"circle","p":[50,134,11],"c":"body"},{"t":"circle","p":[50,162,11],"c":"body"},{"t":"circle","p":[50,190,11],"c":"body"},{"t":"circle","p":[78,50,11],"c":"body"},{"t":"circle","p":[78,78,11],"c":"body"},{"t":"circle","p":[78,106,11],"c":"body"},{"t":"circle","p":[78,134,11],"c":"body"},{"t":"circle","p":[78,162,11],"c":"body"},{"t":"circle","p":[78,190,11],"c":"body"},{"t":"circle","p":[106,50,11],"c":"body"},{"t":"circle","p":[106,78,11],"c":"body"},{"t":"circle","p":[106,106,11],"c":"body"},{"t":"circle","p":[106,134,11],"c":"body"},{"t":"circle","p":[106,162,11],"c":"body"},{"t":"circle","p":[106,190,11],"c":"body"},{"t":"circle","p":[134,50,11],"c":"body"},{"t":"circle","p":[134,78,11],"c":"body"},{"t":"circle","p":[134,106,11],"c":"body"},{"t":"circle","p":[134,134,11],"c":"body"},{"t":"circle","p":[134,162,11],"c":"body"},{"t":"circle","p":[134,190,11],"c":"body"},{"t":"circle","p":[162,50,11],"c":"body"},{"t":"circle","p":[162,78,11],"c":"body"},{"t":"circle","p":[162,106,11],"c":"body"},{"t":"circle","p":[162,134,11],"c":"body"},{"t":"circle","p":[162,162,11],"c":"body"},{"t":"circle","p":[162,190,11],"c":"body"},{"t":"circle","p":[190,50,11],"c":"body"},{"t":"circle","p":[190,78,11],"c":"body"},{"t":"circle","p":[190,106,11],"c":"body"},{"t":"circle","p":[190,134,11],"c":"body"},{"t":"circle","p":[190,162,11],"c":"body"},{"t":"circle","p":[190,190,11],"c":"body"},{"t":"poly","pts":[[240,30],[420,30],[420,210],[240,210]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[330,232],"s":"liquido","c":"ax","size":13},{"t":"circle","p":[291.2,142.2,11],"c":"body"},{"t":"circle","p":[348.6,85.7,11],"c":"body"},{"t":"circle","p":[257.9,176.8,11],"c":"body"},{"t":"circle","p":[294.4,105.7,11],"c":"body"},{"t":"circle","p":[403.4,133.5,11],"c":"body"},{"t":"circle","p":[379.8,134.2,11],"c":"body"},{"t":"circle","p":[350.0,180.4,11],"c":"body"},{"t":"circle","p":[300.6,81.7,11],"c":"body"},{"t":"circle","p":[314.5,172.5,11],"c":"body"},{"t":"circle","p":[386.1,89.5,11],"c":"body"},{"t":"circle","p":[348.7,113.5,11],"c":"body"},{"t":"circle","p":[382.7,194.9,11],"c":"body"},{"t":"circle","p":[330.8,195.8,11],"c":"body"},{"t":"circle","p":[324.1,139.4,11],"c":"body"},{"t":"circle","p":[351.3,148.3,11],"c":"body"},{"t":"circle","p":[259.0,150.7,11],"c":"body"},{"t":"circle","p":[259.3,85.1,11],"c":"body"},{"t":"circle","p":[373.5,110.0,11],"c":"body"},{"t":"circle","p":[389.7,159.9,11],"c":"body"},{"t":"circle","p":[281.4,171.4,11],"c":"body"},{"t":"circle","p":[263.4,110.0,11],"c":"body"},{"t":"circle","p":[324.2,106.9,11],"c":"body"},{"t":"circle","p":[277.3,195.0,11],"c":"body"},{"t":"circle","p":[401.0,107.0,11],"c":"body"},{"t":"circle","p":[307.2,195.5,11],"c":"body"},{"t":"circle","p":[401.6,180.4,11],"c":"body"},{"t":"poly","pts":[[450,30],[630,30],[630,210],[450,210]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[540,232],"s":"gas","c":"ax","size":13},{"t":"circle","p":[480,60,11],"c":"body"},{"t":"circle","p":[570,55,11],"c":"body"},{"t":"circle","p":[520,110,11],"c":"body"},{"t":"circle","p":[600,130,11],"c":"body"},{"t":"circle","p":[490,170,11],"c":"body"},{"t":"circle","p":[560,185,11],"c":"body"},{"t":"arrow","p":[494.4,66.4,519.6,77.6],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[558.8,67.8,539.2,90.2],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[532.8,100.4,555.2,83.6],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[592.0,115.6,578.0,90.4],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[504.4,162.0,529.6,148.0],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[571.2,193.0,590.8,207.0],"c":"force","w":1.4,"head":6}]}
---
Una rappresentazione schematica delle particelle nei tre stati di aggregazione. Nel solido le particelle occupano posizioni ordinate; nel liquido restano a contatto in disordine; nel gas sono molto distanziate e si muovono liberamente.
:::

## Proprietà estensive e intensive {#proprieta}

Le proprietà di un campione si dividono in due famiglie. Le proprietà estensive dipendono dalla quantità di materia: la massa, il volume, il calore necessario a scaldare il campione di un grado. Raddoppiando il campione raddoppiano anche loro. Le proprietà intensive restano le stesse qualunque sia la quantità: la temperatura, la temperatura di fusione, il colore, la densità. Un litro e dieci litri di etanolo puro, alla stessa temperatura, hanno la stessa densità e bollono alla stessa temperatura.

Il rapporto fra due proprietà estensive è una proprietà intensiva, perché nel rapporto la quantità si semplifica. La densità è il caso più importante: massa e volume crescono insieme, e il loro rapporto resta fisso per una data sostanza in date condizioni. Per questo le proprietà intensive servono a riconoscere le sostanze, e le estensive a dire quanta ne abbiamo.

## Proprietà fisiche e chimiche {#fisiche-chimiche}

Una seconda distinzione riguarda il modo in cui una proprietà si osserva. Una proprietà fisica si misura senza trasformare la sostanza in un'altra: la densità, la conducibilità elettrica, la temperatura di ebollizione, la durezza. Una proprietà chimica descrive invece come la sostanza si trasforma reagendo con altre: l'alluminio si ricopre all'aria di uno strato sottile di ossido che lo protegge, l'etanolo brucia in presenza di ossigeno, il sale si scioglie in acqua senza reagire con essa.

Quest'ultimo esempio mostra che la distinzione richiede attenzione. Lo scioglimento del sale è una trasformazione fisica, perché evaporando l'acqua si ritrova il sale di partenza; la combustione dell'etanolo è una trasformazione chimica, perché i prodotti, anidride carbonica e acqua, sono sostanze nuove, e dall'insieme dei prodotti non si ricava l'etanolo con un semplice cambiamento di stato. Dentro la bombola di azoto l'etanolo resterebbe intatto anche accanto a una scintilla, perché manca l'ossigeno: la proprietà chimica dell'etanolo resta la stessa, cambiano le condizioni in cui si manifesta.

## La densità {#densita}

La densità di un materiale è il rapporto fra la massa di un campione e il suo volume:

$$\rho = \frac{m}{V} .$$

Nel Sistema internazionale si misura in chilogrammi per metro cubo. In laboratorio si usano spesso i grammi per centimetro cubo, che coincidono con i grammi per millilitro e con i chilogrammi per litro. Il passaggio fra le due unità richiede un fattore mille:

$$1\un{g/cm^3} = \frac{10^{-3}\un{kg}}{10^{-6}\un{m^3}} = 1000\un{kg/m^3} .$$

La relazione si usa in tre direzioni. Nota la densità, la massa di un volume dato è $m = \rho V$: un litro d'acqua a {{Tc|0}} gradi, con densità 0,9972 grammi per millilitro, ha una massa di {{mw|1}} grammi. Il volume di una massa data è $V = m/\rho$: 250 grammi di etanolo, con densità 0,789 grammi per millilitro, occupano {{vf|0}} millilitri, un quarto in più di quanto occuperebbero 250 grammi d'acqua. Infine dalla massa e dal volume misurati si ricava la densità e, confrontandola con le tabelle, si riconosce il materiale.

È quello che fa il magazziniere con i lingotti. Un lingotto lungo 20 centimetri, largo 6 e alto 1 ha un volume di 120 centimetri cubi; se è di alluminio, con densità 2,70 grammi per centimetro cubo, la sua massa deve essere di {{ms|0}} grammi. Un lingotto delle stesse dimensioni con una massa di 1360 grammi avrebbe una densità di circa 11,3 grammi per centimetro cubo, quella del piombo: due metalli grigi, simili all'aspetto, si distinguono subito con una bilancia e un righello.

## Quanto variano le densità {#valori}

Le densità dei materiali comuni coprono un intervallo enorme. I gas, a pressioni dell'ordine di un bar, hanno densità dell'ordine del chilogrammo per metro cubo; l'aria di {{pianeta}}, rarefatta ma ricca di anidride carbonica, ne ha circa {{rair|2}}. I liquidi stanno per lo più fra 700 e 1600 chilogrammi per metro cubo, con il mercurio come grande eccezione a 13 530. I solidi vanno dai 534 del litio, il metallo più leggero, ai 22 590 dell'osmio, l'elemento più denso.

Due fattori determinano la densità di un solido o di un liquido. Il primo è la massa delle particelle: un atomo d'oro ha una massa circa sette volte quella di un atomo di alluminio. Il secondo è il modo in cui le particelle sono disposte: a parità di massa degli atomi, una struttura compatta è più densa di una struttura aperta. Il diamante e la grafite sono entrambi carbonio puro, ma la grafite ha una densità di circa 2,2 grammi per centimetro cubo e il diamante di 3,5, perché nel diamante gli atomi sono stretti in una rete tridimensionale e nella grafite sono disposti in strati distanti fra loro.

::: figura libro-densita
{"w":640,"h":355,"items":[{"t":"text","p":[142,43],"s":"aria (20 °C)","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,33,8.5,14],"c":"force2","r":1},{"t":"text","p":[163.5,44],"s":"0,0012","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,64],"s":"etanolo","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,54,304.2,14],"c":"force2","r":1},{"t":"text","p":[459.2,65],"s":"0,789","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,85],"s":"ghiaccio","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,75,311.0,14],"c":"force2","r":1},{"t":"text","p":[466.0,86],"s":"0,917","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,106],"s":"acqua","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,96,314.9,14],"c":"force2","r":1},{"t":"text","p":[469.9,107],"s":"0,998","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,127],"s":"acqua di mare","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,117,316.3,14],"c":"force2","r":1},{"t":"text","p":[471.3,128],"s":"1,03","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,148],"s":"alluminio","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,138,360.3,14],"c":"force","r":1},{"t":"text","p":[515.3,149],"s":"2,70","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,169],"s":"pirite","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,159,388.4,14],"c":"force","r":1},{"t":"text","p":[543.4,170],"s":"circa 5","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,190],"s":"ferro","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,180,409.1,14],"c":"force","r":1},{"t":"text","p":[564.1,191],"s":"7,87","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,211],"s":"rame","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,201,415.0,14],"c":"force","r":1},{"t":"text","p":[570.0,212],"s":"8,96","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,232],"s":"piombo","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,222,425.7,14],"c":"force","r":1},{"t":"text","p":[580.7,233],"s":"11,34","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,253],"s":"mercurio","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,243,433.8,14],"c":"force","r":1},{"t":"text","p":[588.8,254],"s":"13,53","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,274],"s":"oro","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,264,450.0,14],"c":"force4","r":1},{"t":"text","p":[605.0,275],"s":"19,32","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,295],"s":"osmio","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,285,457.2,14],"c":"force","r":1},{"t":"text","p":[612.2,296],"s":"22,59","c":"ax","size":10,"a":"start"},{"t":"line","p":[150,309,620.1,309],"c":"ax","w":1.4},{"t":"line","p":[150.0,309,150.0,314],"c":"ax","w":1.2},{"t":"text","p":[150.0,328],"s":"0,001","c":"muted","size":11},{"t":"line","p":[255.0,309,255.0,314],"c":"ax","w":1.2},{"t":"text","p":[255.0,328],"s":"0,01","c":"muted","size":11},{"t":"line","p":[360.0,309,360.0,314],"c":"ax","w":1.2},{"t":"text","p":[360.0,328],"s":"0,1","c":"muted","size":11},{"t":"line","p":[465.0,309,465.0,314],"c":"ax","w":1.2},{"t":"text","p":[465.0,328],"s":"1","c":"muted","size":11},{"t":"line","p":[570.0,309,570.0,314],"c":"ax","w":1.2},{"t":"text","p":[570.0,328],"s":"10","c":"muted","size":11},{"t":"text","p":[618.1,345],"s":"densità (g/cm³), scala logaritmica","c":"ax","size":12,"a":"end"}]}
---
Densità di alcuni materiali a temperatura ambiente, su scala logaritmica. Dall'aria all'osmio, il più denso degli elementi, si coprono più di quattro ordini di grandezza; acqua, ghiaccio ed etanolo hanno densità vicine a $1\un{g/cm^3}$.
:::

## Domande di controllo {#controllo}

::: esercizio La bilancia portata dalla Terra [base]
Una bilancia elettronica tarata sulla Terra indica 1,031 chilogrammi quando sul piatto, a {{colonia}}, si pone una massa campione di un chilogrammo. Che cosa misura in realtà la bilancia, e come va corretta la lettura?
>>> soluzione
La bilancia misura la forza esercitata sul piatto, cioè il peso, e la converte in massa dividendo per la gravità terrestre. Su {{pianeta}} il peso di un chilogrammo è {{g|2}} newton, che divisi per 9,81 danno circa 1,03. Ogni lettura va quindi divisa per il rapporto fra le due gravità, oppure la bilancia va tarata di nuovo con la massa campione. Pensare che la massa del campione sia cambiata è l'errore più comune: la massa di un corpo non dipende dal pianeta.
:::

::: esercizio Che cosa raddoppia [base]
Un fusto contiene 200 litri di etanolo a {{Tc|0}} gradi. Se ne travasano 100 litri in un secondo fusto. Quali fra massa, volume, densità e temperatura di ebollizione sono diversi nei due fusti dopo il travaso, rispetto al fusto pieno?
>>> soluzione
Massa e volume si dimezzano, perché sono proprietà estensive. Densità e temperatura di ebollizione restano le stesse, perché sono intensive. Chi risponde che la densità si dimezza confonde il rapporto fra massa e volume con la massa: entrambe le grandezze si dimezzano, e il loro rapporto resta invariato.
:::

::: esercizio Due lingotti grigi [medio]
Due lingotti hanno lo stesso volume di 80 centimetri cubi. Il primo ha una massa di 216 grammi, il secondo di 571 grammi. Di quali metalli può trattarsi, sapendo che l'alluminio ha densità 2,70, lo zinco 7,14 e il ferro 7,87 grammi per centimetro cubo?
>>> soluzione
Le densità sono $216/80 = 2{,}70$ e $571/80 \approx 7{,}14$ grammi per centimetro cubo: alluminio e zinco. Il ferro avrebbe richiesto una massa di circa 630 grammi. La densità restringe le possibilità; per una conclusione sicura serve almeno un'altra proprietà, come il colore o la temperatura di fusione, perché leghe diverse possono avere densità simili.
:::
