---
id: m03
titolo: Le tre vie del calore
sottotitolo: Capitolo di campo nella galleria più profonda della miniera, dove la roccia supera i cento gradi e i minatori lavorano in tute refrigerate, sulla conduzione e la legge di Fourier, sulle resistenze termiche in serie, sulla convezione in un'aria densa, sull'irraggiamento e la legge di Stefan e Boltzmann e sul raffreddamento di Newton
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:miniera
concetti: conduzione termica; convezione; irraggiamento termico; raffreddamento di Newton; inerzia termica
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafo «Trasferimento di energia: conduzione, convezione e irraggiamento»
c-tr: Tc+0.035*400
c-qg: 2*0.035*1000
c-qs: flux*1361*(1-albedo)/4
c-qw: 0.05*(Tc-30)/0.2
c-Qh: 2000*0.05*(Tc-30)/0.2/1000
c-Qs: 60*2*(Tc-35)/1000
c-ra: 5.67e-8*(Tc+0.035*400+273.15)^4
c-rb: 5.67e-8*308^4
c-rn: 5.67e-8*(Tc+0.035*400+273.15)^4-5.67e-8*308^4
c-trk: Tc+0.035*400+273.15
c-rbb: round(2*(5.67e-8*(Tc+0.035*400+273.15)^4-5.67e-8*308^4)/10)*10
c-U: 1/(1/60+0.02/0.03)
c-Qi: 1/(1/60+0.02/0.03)*2*(Tc-35)
c-rl: 0.05*(5.67e-8*(Tc+0.035*400+273.15)^4-5.67e-8*308^4)*2
c-tau: 0.3*4180/(10*0.03)/60
c-t30: Tc+0.035*400-(Tc+0.035*400-10)*exp(-30/(0.3*4180/(10*0.03)/60))
---
## La galleria calda {#galleria}

La Miniera Lito scava un filone di rame nel basalto, sotto l'altopiano di {{colonia}}. Wanjiru Kamau vi scende con Lukas Steiner per controllare l'impianto di raffreddamento della galleria più profonda, a quattrocento metri. Lassù l'aria del pianeta è a {{Tc|0}} gradi; quaggiù la roccia è ancora più calda, perché la temperatura cresce di circa 35 gradi per ogni chilometro di profondità, e le pareti della galleria sono intorno ai {{tr|0}} gradi.

I minatori lavorano in tute refrigerate, con un circuito d'acqua fresca che corre in una rete di tubicini cuciti nella sottotuta. Wanjiru deve stabilire quanta potenza frigorifera serve a ogni tuta, e per farlo deve sommare il calore che arriva al corpo del minatore per tre vie diverse: la conduzione, la convezione e l'irraggiamento.

## La conduzione {#conduzione}

La conduzione è il passaggio di calore attraverso un materiale fermo, dalle parti calde a quelle fredde, per effetto degli urti fra le molecole o delle vibrazioni degli atomi. Il fisico francese Joseph Fourier ne scrisse la legge all'inizio dell'Ottocento: attraverso una lastra di spessore $L$ e area $A$, con una differenza di temperatura $\Delta T$ fra le due facce, la potenza termica che passa vale

$$\dot{Q} = \frac{k\,A\,\Delta T}{L},$$

dove $k$ è la conducibilità termica del materiale, in watt per metro e per kelvin. I metalli conducono benissimo: il rame ha una conducibilità di circa 400 W/(m·K). Il basalto ne ha circa 2, il legno circa 0,12, i pannelli di micelio dei moduli intorno a 0,05. I gas conducono poco: l'azoto dell'aria esterna circa 0,03, mentre l'elio, con i suoi atomi leggeri e rapidi, arriva a circa 0,15.

La conduzione spiega anche il calore che sale dalla roccia. Con un aumento di 35 gradi per chilometro e una conducibilità di circa 2 W/(m·K), il flusso geotermico vale circa {{qg|0}} milliwatt per metro quadrato, un valore vicino a quello medio della Terra. È pochissimo rispetto ai circa {{qs|0}} watt per metro quadrato che la superficie riceve in media dalla stella, e per questo la temperatura del suolo è decisa dalla stella. La roccia profonda è calda perché il suo calore esce lentamente, attraverso centinaia di metri di basalto isolante.

## Le resistenze in serie {#resistenze}

Una parete fatta di più strati si tratta come una serie di resistenze. Ogni strato ha una resistenza termica $R = L/(kA)$, e le resistenze di strati attraversati uno dopo l'altro si sommano, come quelle elettriche in serie. La potenza che passa è la differenza di temperatura divisa per la resistenza totale.

Le pareti dei moduli di {{colonia}} sono fatte con venti centimetri di pannelli di micelio. Con una differenza di {{Tc|0}} − 30 gradi fra fuori e dentro, ogni metro quadrato lascia entrare circa

$$q = \frac{k\,\Delta T}{L} \approx \frac{0{,}05 \times ({{Tc|0}} - 30)}{0{,}2} \approx {{qw|0}}\ \text{W/m}^2.$$

Per i duemila metri quadrati di pareti e tetti della colonia, sono circa {{Qh|0}} kW che Wanjiru deve pompare fuori ogni secondo di ogni giorno, oltre al calore prodotto dentro.

## La convezione {#convezione}

La convezione è il trasporto di calore da parte di un fluido in movimento. Un fluido a contatto con una superficie calda si scalda, si muove e porta via il calore; un fluido caldo che lambisce una superficie fredda la scalda. Il moto può essere spontaneo, perché il fluido caldo è meno denso e sale, o forzato da un ventilatore o dal vento. La potenza scambiata si scrive con la legge del raffreddamento di Newton,

$$\dot{Q} = h\,A\,(T_s - T_\infty),$$

dove $h$ è un coefficiente di scambio che dipende dal fluido, dalla sua velocità e dalla forma della superficie.

Nell'aria terrestre, con un vento leggero, $h$ vale qualche decina di W/(m²·K). Nell'aria del pianeta è molto più grande, perché a parità di velocità ogni metro cubo d'aria porta con sé una massa quindici volte maggiore e una capacità termica altrettanto grande. Wanjiru usa per le gallerie, dove i ventilatori muovono l'aria, un valore di 60 W/(m²·K). Una tuta di due metri quadrati, con la superficie a 35 gradi, riceverebbe per convezione circa {{Qs|1}} kW: una potenza enorme, quella di una stufa elettrica accesa al massimo.

## L'irraggiamento {#irraggiamento}

Ogni corpo emette radiazione elettromagnetica, in quantità che cresce con la quarta potenza della temperatura assoluta. Per un corpo che assorbe ed emette tutto, un corpo nero, la potenza emessa per metro quadrato vale $\sigma T^4$, con $\sigma = 5{,}67 \times 10^{-8}$ W/(m²·K⁴), la costante di Stefan e Boltzmann. I corpi reali emettono una frazione $\varepsilon$ di quel valore, l'emissività, compresa fra zero e uno.

Fra un corpo e un ambiente che lo circonda, alla temperatura $T_a$, la potenza netta scambiata vale

$$P = \varepsilon\,\sigma\,A\,(T^4 - T_a^4).$$

Le pareti della galleria, a circa {{trk|0}} K, irraggiano circa {{ra|0}} W/m²; un corpo a 35 °C, cioè 308 K, ne emette circa {{rb|0}}. Un corpo nero a 35 °C riceverebbe quindi circa {{rn|0}} W netti per metro quadrato dalla sola radiazione delle pareti. L'irraggiamento fa a meno di un mezzo e attraversa anche il vuoto: è il modo in cui la stella scalda il pianeta.

## La tuta dei minatori {#tuta}

L'aria che i ventilatori portano dalla superficie è a {{Tc|0}} gradi, le pareti a circa {{tr|0}}. Sommando le tre vie, una tuta senza protezione riceverebbe parecchi kilowatt. La tuta dei minatori ne lascia passare poche centinaia di watt, grazie a due accorgimenti.

Il primo è uno strato isolante di due centimetri, con una conducibilità di circa 0,03 W/(m·K), fra la superficie esterna e il corpo. Lo strato aggiunge una resistenza termica in serie a quella della convezione, e il coefficiente complessivo scende da 60 a circa {{U|1}} W/(m²·K). La potenza che arriva al corpo per questa via scende a circa {{Qi|0}} watt: quaranta volte meno.

Il secondo è la superficie esterna, argentata, con un'emissività di circa 0,05. Riflette quasi tutta la radiazione delle pareti, e il calore che assorbe per irraggiamento scende a circa {{rl|0}} watt per i due metri quadrati della tuta, invece dei circa {{rbb|0}} di un corpo nero. A questo si aggiunge il calore prodotto dal minatore stesso, che lavorando ne genera qualche centinaio di watt: il circuito d'acqua della sottotuta deve portare via in tutto circa cinquecento watt.

## Dentro i moduli {#elio}

La conduzione spiega anche una sensazione che tutti i nuovi arrivati notano entrando nei moduli. L'aria interna è una miscela d'elio e d'ossigeno a quasi venti bar, tenuta a trenta gradi, eppure al primo ingresso sembra fresca come una cantina. La pelle perde calore verso il gas che la tocca per conduzione e convezione, e l'elio conduce il calore circa cinque volte meglio dell'azoto; per di più, a quella pressione, ogni metro cubo di gas ha una capacità termica parecchie volte maggiore dell'aria terrestre. A parità di temperatura, il corpo cede calore molto più in fretta che in un'aria ordinaria.

I sommozzatori che lavorano in saturazione sulla Terra conoscono bene l'effetto: nelle loro camere, riempite d'elio, la temperatura va tenuta intorno ai trenta gradi perché non sentano freddo. Wanjiru Kamau sfrutta la stessa proprietà nel circuito di raffreddamento della colonia, dove l'elio porta il calore dalle stanze agli scambiatori molto meglio di quanto farebbe l'aria terrestre.

## Il raffreddamento di Newton {#newton}

La legge di Newton ha una conseguenza utile. Un corpo che scambia calore con l'ambiente soltanto per convezione, e che ha una capacità termica $C$, si avvicina alla temperatura dell'ambiente con un andamento esponenziale: la differenza di temperatura si riduce dello stesso fattore in tempi uguali, con un tempo caratteristico $\tau = C/(hA)$.

Una borraccia d'acqua fresca da 300 grammi, lasciata nella galleria con una superficie di 0,03 m² e un coefficiente di scambio di 10 W/(m²·K), ha un tempo caratteristico di circa {{tau|0}} minuti. Dopo quel tempo la differenza fra la sua temperatura e quella dell'aria si è ridotta a circa un terzo. I minatori lo sanno, e tengono le borracce nel contenitore refrigerato del carrello.

## Riassunto {#riassunto}

Il calore passa per tre vie. La conduzione attraversa i materiali fermi secondo la legge di Fourier, $\dot{Q} = kA\Delta T/L$; gli strati di una parete si comportano come resistenze termiche in serie. La convezione è il trasporto da parte di un fluido in moto, con $\dot{Q} = hA(T_s - T_\infty)$, e nell'aria densa del pianeta il coefficiente $h$ è molto grande. L'irraggiamento segue la legge di Stefan e Boltzmann, $P = \varepsilon\sigma A(T^4 - T_a^4)$, e attraversa anche il vuoto. Una tuta efficace aggiunge uno strato isolante e una superficie riflettente. Un corpo che scambia calore per convezione si avvicina alla temperatura ambiente in modo esponenziale, con un tempo caratteristico $C/(hA)$.

## Domande di controllo {#controllo}

::: esercizio La parete più spessa [base]
Se le pareti dei moduli fossero spesse 40 centimetri invece di 20, come cambierebbe il calore che entra?
>>> soluzione
La resistenza termica raddoppia, e la potenza che entra si dimezza.
:::

::: esercizio Il raddoppio della temperatura [medio]
Di quanto cresce la potenza emessa da un corpo nero se la sua temperatura assoluta raddoppia?
>>> soluzione
Cresce di $2^4 = 16$ volte.
:::

::: esercizio Due strati [medio]
Una parete è fatta di 10 cm di legno, con $k = 0{,}12$ W/(m·K), e di 10 cm di micelio, con $k = 0{,}05$ W/(m·K). Quale potenza attraversa un metro quadrato con una differenza di 50 gradi?
>>> soluzione
Le resistenze per metro quadrato sono $0{,}10/0{,}12 \approx 0{,}83$ e $0{,}10/0{,}05 = 2$ m²·K/W, in tutto 2,83. La potenza vale $50/2{,}83 \approx 18$ W.
:::

::: esercizio La borraccia [avanzato]
Una borraccia a 10 °C viene lasciata vicino alle pareti della galleria, dove l'aria si è scaldata fino a circa {{tr|0}} °C, con un tempo caratteristico di {{tau|0}} minuti. Quale temperatura raggiunge dopo mezz'ora?
>>> soluzione
La differenza iniziale, circa {{tr|0}} − 10 gradi, si riduce del fattore $e^{-30/\tau}$. Con $\tau \approx {{tau|0}}$ minuti il fattore vale circa 0,65: dopo mezz'ora la borraccia ha percorso circa un terzo della strada e si trova intorno ai {{t30|0}} °C.
:::
