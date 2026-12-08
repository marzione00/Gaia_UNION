---
id: m02
titolo: Gli specchi e il motore
sottotitolo: Capitolo di campo alla centrale solare, dove grandi specchi a parabola concentrano la luce della stella sulla testa calda di motori Stirling, sui cicli termodinamici, sul rendimento dei motori termici, sul limite di Carnot fissato dalle sole temperature, sui radiatori che devono smaltire il calore di scarto in un'aria sottilissima e sui frigoriferi e le pompe di calore, motori che girano al contrario
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:avamposto
concetti: cicli termodinamici; motori termici e rendimento; ciclo di Carnot; frigoriferi e pompe di calore; trasformazioni isoterme; trasformazioni isobare e isocore
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafo «Cicli, motori, frigoriferi e pompe di calore»
c-sun: flux*1361
c-ec: (1-340/993)*100
c-qh: 25/0.38
c-qc: 25/0.38-25
c-ar: (25/0.38-25)*1000/(0.9*5.67e-8*(340^4-250^4))
c-qr: 0.9*5.67e-8*(340^4-250^4)
c-fc: 38/((1-340/993)*100)*100
c-cf: 295/(350-295)
c-cp: 330/(330-295)
c-ec2: (1-320/993)*100
---
## La centrale di Else {#centrale}

L'Excubitorium Else è la centrale elettrica di {{colonia}}: una spianata di sabbia compatta, a due chilometri dai moduli, dove venti specchi a parabola seguono la stella da un orizzonte all'altro. Ogni specchio, largo dieci metri, concentra la luce su un piccolo ricevitore sospeso nel suo fuoco, e il ricevitore scalda la testa di un motore Stirling fino a circa 720 °C. Il motore fa girare un alternatore. Con un'aria così sottile e una stella che in cima all'atmosfera porta circa {{sun|0}} watt per metro quadrato, quasi tutta la luce arriva al suolo, e gli specchi lavorano molto bene.

Tendai Moyo, l'ingegnere della centrale, accompagna Fatou Ndiaye in un giro fra le parabole. Fatou ha costruito un piccolo motore Stirling da tavolo, con una lattina scaldata da una candela, e vuole sapere perché i motori di Tendai, pur così caldi, trasformano in elettricità meno della metà del calore che ricevono.

## I cicli {#cicli}

Un motore termico è una macchina che lavora in un ciclo: un fluido di lavoro, un gas o un vapore, passa per una serie di trasformazioni e torna allo stato iniziale. Alla fine di ogni ciclo l'energia interna del fluido è la stessa dell'inizio, e per il primo principio il lavoro netto compiuto nel ciclo è uguale al calore netto ricevuto. Sul piano della pressione e del volume il ciclo è una curva chiusa, e il lavoro netto è l'area racchiusa.

Nel motore Stirling il fluido è idrogeno o elio, chiuso nel motore e mai sostituito. In ogni ciclo il gas viene scaldato e si espande mentre è a contatto con la testa calda, poi passa attraverso un rigeneratore, una spugna metallica che gli toglie calore e lo conserva per il ciclo successivo; viene compresso mentre è a contatto con la parte fredda, dove cede calore, e infine ripassa nel rigeneratore, che gli restituisce il calore conservato. Nel caso ideale il ciclo è fatto di due isoterme e di due isocore.

## Il rendimento {#rendimento}

In ogni ciclo il motore riceve un calore $Q_h$ dalla sorgente calda, compie un lavoro $W$ e cede un calore $Q_c$ alla sorgente fredda. Per il primo principio $W = Q_h - Q_c$. Il [rendimento](unit:physics-20#s-6-8) è la frazione del calore ricevuto che diventa lavoro:

$$\eta = \frac{W}{Q_h} = 1 - \frac{Q_c}{Q_h}.$$

Fatou chiede perché non si possa avere $Q_c = 0$, e trasformare tutto il calore in lavoro. Tendai risponde che è proprio questo che la natura proibisce, ed è il contenuto del secondo principio della termodinamica, nella forma che William Thomson, Lord Kelvin, gli diede a metà dell'Ottocento: è impossibile costruire una macchina che, lavorando in un ciclo, trasformi in lavoro tutto il calore ricevuto da una sola sorgente. Una parte del calore deve sempre essere ceduta a una sorgente più fredda.

## Il limite di Carnot {#carnot}

Nel 1824 il giovane ingegnere francese Sadi Carnot si chiese quale fosse il rendimento massimo di un motore che lavora fra due temperature. La risposta, completata dai fisici che vennero dopo di lui, è sorprendentemente semplice: il motore più efficiente possibile lavora con trasformazioni reversibili, e il suo rendimento dipende soltanto dalle temperature assolute delle due sorgenti,

$$\eta_C = 1 - \frac{T_c}{T_h}.$$

Nessun motore reale che lavori fra le stesse temperature può fare di meglio.

Per i motori di Tendai, la testa calda è a circa 720 °C, cioè 993 K, e la parte fredda è mantenuta intorno a 340 K. Il rendimento di Carnot vale circa {{ec|0}} per cento. I motori reali raggiungono circa il 38 per cento, quasi i {{fc|0}} centesimi del limite: un risultato eccellente. La differenza si perde negli attriti, nei passaggi di calore attraverso differenze di temperatura finite e nelle imperfezioni del rigeneratore.

Sulla Terra, nel 2008, un sistema sperimentale a parabola con motore Stirling, nel deserto del Nuovo Messico, stabilì un record trasformando in elettricità circa il 31 per cento della luce solare che colpiva lo specchio. Il rendimento dalla luce all'elettricità include anche le perdite degli specchi e del ricevitore, ed è quindi più basso di quello del solo motore.

## Il ciclo di Carnot sul piano {#piano}

Tendai disegna per Fatou il ciclo ideale di Carnot sul piano della pressione e del volume. È fatto di quattro tratti. Nel primo il gas si espande lentamente a contatto con la sorgente calda, alla temperatura $T_h$, e riceve il calore $Q_h$: è un'isoterma. Nel secondo il gas, isolato, continua a espandersi e si raffredda fino a $T_c$: è un'adiabatica. Nel terzo il gas viene compresso lentamente a contatto con la sorgente fredda e le cede il calore $Q_c$: un'altra isoterma. Nel quarto, di nuovo isolato, viene compresso fino a tornare a $T_h$ e allo stato iniziale.

Il ciclo scambia calore soltanto alle due temperature estreme, e sempre fra corpi alla stessa temperatura, senza salti: è questo che lo rende reversibile e gli dà il rendimento massimo. Il prezzo è la lentezza. Un motore di Carnot vero, per scambiare calore senza differenze di temperatura, dovrebbe lavorare con una lentezza infinita, e produrrebbe una potenza nulla. I motori reali rinunciano a una parte del rendimento per ottenere potenza.

## Il calore di scarto {#scarto}

Ogni motore deve cedere il suo calore di scarto alla sorgente fredda, e sulla Terra lo fa di solito con l'aria o con l'acqua. Qui l'aria è così rarefatta che la convezione porta via pochissimo calore, e l'acqua liquida, all'aperto, bollirebbe. Tendai usa radiatori: grandi pannelli neri, sul retro delle parabole, che smaltiscono il calore per irraggiamento verso il cielo.

Per un gruppo di motori che produce 25 kW elettrici con un rendimento del 38 per cento, il calore ricevuto è di circa {{qh|0}} kW, e quello da smaltire di circa {{qc|0}} kW. Un radiatore a 340 K, con un'emissività di 0,9, che guarda un cielo con una temperatura efficace di circa 250 K, smaltisce circa {{qr|0}} W per metro quadrato. Servono circa {{ar|0}} metri quadrati di radiatori. Se Tendai volesse alzare il rendimento abbassando la temperatura dei radiatori, li dovrebbe fare molto più grandi, perché l'irraggiamento cala con la quarta potenza della temperatura: il compromesso fra rendimento e superficie è una delle scelte principali del progetto.

## I motori al contrario {#frigoriferi}

Un ciclo percorso nel verso opposto diventa una macchina frigorifera: riceve lavoro e lo usa per prendere calore da una sorgente fredda e cederlo a una più calda. È ciò che fanno i frigoriferi della cucina e le pompe di calore che Hamid Rahimi usa per tenere i moduli a 22 °C, mentre fuori la sabbia supera i settanta gradi.

Per un frigorifero, la grandezza che conta è il coefficiente di prestazione, il rapporto fra il calore tolto alla sorgente fredda e il lavoro speso: $\text{COP}_f = Q_c/W$. Per una pompa di calore che serve a scaldare, si usa il rapporto fra il calore ceduto alla sorgente calda e il lavoro: $\text{COP}_p = Q_h/W$. Anche questi numeri hanno un limite di Carnot:

$$\text{COP}_f \le \frac{T_c}{T_h - T_c}, \qquad \text{COP}_p \le \frac{T_h}{T_h - T_c}.$$

Le pompe di calore di Hamid tolgono calore ai moduli, a 295 K, e lo cedono ai radiatori, che di giorno lavorano intorno ai 350 K. Il limite è di circa {{cf|1}}: ogni joule di lavoro può spostare al massimo poco più di cinque joule di calore. Le macchine reali ne spostano circa la metà. Una pompa di calore che scaldasse l'acqua della cucina a 330 K, prendendo calore dall'aria dei moduli, potrebbe arrivare in teoria a un coefficiente di circa {{cp|1}}: più è piccola la differenza di temperatura, meno lavoro serve per spostare il calore.

## Riassunto {#riassunto}

Un motore termico lavora in un ciclo, riceve un calore $Q_h$ da una sorgente calda, compie un lavoro $W$ e cede un calore $Q_c$ a una sorgente fredda; il rendimento è $\eta = W/Q_h$. Il secondo principio, nella forma di Kelvin, vieta di trasformare in lavoro tutto il calore ricevuto da una sola sorgente. Carnot trovò che il rendimento massimo dipende soltanto dalle temperature assolute, $\eta_C = 1 - T_c/T_h$. I motori Stirling della centrale raggiungono una frazione elevata di quel limite, e smaltiscono il calore di scarto con radiatori, perché l'aria sottile porta via poco calore. I frigoriferi e le pompe di calore sono motori percorsi al contrario, e il loro coefficiente di prestazione ha anch'esso un limite di Carnot, tanto più alto quanto più è piccola la differenza di temperatura.

## Domande di controllo {#controllo}

::: esercizio Il motore di Fatou [base]
Il motore da tavolo di Fatou lavora fra la fiamma della candela, circa 600 K, e l'aria della sala, 295 K. Quanto vale il suo rendimento di Carnot?
>>> soluzione
$\eta_C = 1 - 295/600 \approx 0{,}51$, il 51 per cento. Il motore reale ne raggiunge una frazione minuscola.
:::

::: esercizio Il calore di scarto [base]
Un motore con un rendimento del 30 per cento riceve 10 kW di calore. Quanto lavoro produce, e quanto calore cede?
>>> soluzione
$W = 0{,}30 \times 10 = 3$ kW; $Q_c = 10 - 3 = 7$ kW.
:::

::: esercizio Radiatori più freddi [medio]
Se i radiatori della centrale lavorassero a 320 K invece che a 340 K, quale sarebbe il nuovo rendimento di Carnot?
>>> soluzione
$\eta_C = 1 - 320/993 \approx {{ec2|0}}$ per cento, circa due punti in più. Ma i radiatori irraggerebbero meno per metro quadrato, e dovrebbero essere più grandi.
:::

::: esercizio La pompa di calore e la differenza [medio]
Perché un frigorifero consuma più energia quando la stanza in cui si trova è più calda?
>>> soluzione
Il limite di Carnot del coefficiente di prestazione, $T_c/(T_h - T_c)$, cala quando la differenza fra la sorgente calda e quella fredda cresce: per spostare lo stesso calore serve più lavoro.
:::
