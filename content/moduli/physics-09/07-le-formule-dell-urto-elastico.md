---
id: m07
titolo: Le formule dell'urto elastico
sottotitolo: Le velocità dopo un urto elastico lungo una retta ricavate dalle due leggi di conservazione, con la scorciatoia della velocità relativa e la lettura nel riferimento del centro di massa, ragionate accanto alla sorgente calda
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:sorgente
concetti: urti elastici; conservazione della quantità di moto; energia cinetica negli urti; centro di massa; urti completamente anelastici; coefficiente di restituzione
fonti: Libro della galassia, capitolo «Quantità di moto e urti», paragrafo «Quantità di moto e impulso»; C. Huygens, De motu corporum ex percussione (pubblicato nel 1703); D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), capitolo 4
c-v1: (0.2-0.6)/(0.2+0.6)*3
c-v2: 2*0.2/(0.2+0.6)*3
c-kl: 0.5*0.2*0.6/(0.2+0.6)*3^2
---
## Due sassi nella vasca {#vasca}

La sorgente calda sotto le terrazze riempie una vasca di pietra liscia, dove l'acqua, poco profonda, scorre lenta. Yara Costa e Pavel Novák, in una pausa fra due misure, fanno scivolare sul fondo levigato due ciottoli piatti, uno contro l'altro, e osservano gli urti. Il ciottolo leggero che urta quello pesante rimbalza indietro; quello pesante che urta il leggero lo spinge avanti e prosegue più lento. Pavel propone a Yara di ricavare le velocità dopo l'urto con un ragionamento completo, per il caso ideale di un urto elastico.

## L'enunciato {#enunciato}

Due corpi di masse $m_1$ e $m_2$ si muovono lungo una retta con velocità $v_1$ e $v_2$, e si urtano elasticamente. Le velocità dopo l'urto sono

$$ v_1' = \frac{(m_1 - m_2)\,v_1 + 2 m_2 v_2}{m_1 + m_2} , \qquad v_2' = \frac{(m_2 - m_1)\,v_2 + 2 m_1 v_1}{m_1 + m_2} . $$

Le velocità hanno un segno, positivo nel verso scelto come positivo lungo la retta.

## La dimostrazione {#dimostrazione}

*Passo 1.* Durante l'urto il sistema dei due corpi è isolato, e la quantità di moto si conserva:

$$ m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2' . $$

*Passo 2.* L'urto è elastico, e l'energia cinetica totale si conserva:

$$ \tfrac12 m_1 v_1^2 + \tfrac12 m_2 v_2^2 = \tfrac12 m_1 v_1'^2 + \tfrac12 m_2 v_2'^2 . $$

*Passo 3.* Si raccolgono in ciascuna equazione i termini di ciascun corpo. Dalla prima:

$$ m_1 (v_1 - v_1') = m_2 (v_2' - v_2) . $$

Dalla seconda, dopo aver moltiplicato per due:

$$ m_1 (v_1^2 - v_1'^2) = m_2 (v_2'^2 - v_2^2) , $$

che, scomponendo le differenze di quadrati, diventa

$$ m_1 (v_1 - v_1')(v_1 + v_1') = m_2 (v_2' - v_2)(v_2' + v_2) . $$

*Passo 4.* Si divide la seconda relazione per la prima. La divisione è lecita se le velocità cambiano davvero, cioè se l'urto avviene; altrimenti le due quantità sono nulle e i corpi proseguono indisturbati. Restano le somme:

$$ v_1 + v_1' = v_2' + v_2 , \qquad\text{cioè}\qquad v_1 - v_2 = -(v_1' - v_2') . $$

È il risultato centrale: in un urto elastico la velocità relativa dei due corpi cambia di verso e conserva l'intensità. I corpi si allontanano dopo l'urto con la stessa rapidità con cui si avvicinavano prima. In termini del coefficiente di restituzione, un urto elastico ha $e = 1$.

*Passo 5.* La relazione del passo 4 è lineare, e insieme alla conservazione della quantità di moto forma un sistema di due equazioni lineari nelle due incognite $v_1'$ e $v_2'$. Dalla relazione si ricava $v_2' = v_1 - v_2 + v_1'$; sostituendo nella conservazione della quantità di moto e risolvendo per $v_1'$ si ottiene la prima formula dell'enunciato. La seconda segue per simmetria, scambiando gli indici. La dimostrazione è conclusa.

## La scorciatoia {#scorciatoia}

Il passo 4 contiene una scorciatoia preziosa. Invece di risolvere un sistema con un'equazione di secondo grado, conviene sempre usare la coppia formata dalla conservazione della quantità di moto e dall'inversione della velocità relativa: due equazioni lineari, facili da risolvere a mano. La scorciatoia si generalizza agli urti anelastici: con un coefficiente di restituzione $e$, la velocità relativa dopo l'urto vale $e$ volte quella prima, con verso opposto, e lo stesso sistema lineare dà le velocità finali.

## Nel riferimento del centro di massa {#centro}

Il risultato ha un'interpretazione ancora più semplice. Nel riferimento che si muove con il centro di massa dei due corpi, la quantità di moto totale è nulla: i due corpi si avvicinano con quantità di moto uguali e opposte. Dopo l'urto la quantità di moto totale resta nulla, e l'energia cinetica, in un urto elastico, resta la stessa. L'unica possibilità, oltre a nessun urto, è che ciascun corpo inverta la propria velocità, conservandone l'intensità. Nel riferimento del centro di massa, un urto elastico lungo una retta è un semplice rimbalzo di ciascun corpo.

Per tornare al riferimento della vasca basta sommare a ogni velocità la velocità del centro di massa. È il metodo che i fisici delle particelle usano per gli urti negli acceleratori: studiano l'urto nel riferimento del centro di massa, dove è simmetrico, e poi lo traducono nel riferimento del laboratorio.

## L'energia persa in un urto che incolla {#incolla}

Lo stesso riferimento chiarisce gli urti completamente anelastici. Dopo un urto in cui i corpi restano uniti, nel riferimento del centro di massa la loro velocità comune è nulla: tutta l'energia cinetica misurata in quel riferimento è andata perduta. Quella che resta, nel riferimento della vasca, è l'energia del moto del centro di massa, che nessun urto interno può cambiare. Ne segue una formula compatta per l'energia persa:

$$ \Delta K = \tfrac12\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2 , $$

dove la combinazione di masse si chiama massa ridotta. Un urto anelastico dissipa soltanto l'energia legata al moto relativo dei due corpi.

## I ciottoli della vasca {#ciottoli}

Un ciottolo di 200 grammi scivola a tre metri al secondo contro un ciottolo fermo di 600 grammi. Con l'urto elastico ideale, il primo ciottolo rimbalza indietro a circa {{v1|2}} m/s, il segno meno indica il verso opposto, e il secondo parte in avanti a circa {{v2|2}} m/s. Si può controllare che la velocità relativa, tre metri al secondo prima, vale ancora tre metri al secondo dopo, con verso opposto. Se invece i due ciottoli restassero uniti, si perderebbe un'energia di circa {{kl|2}} J, i tre quarti di quella iniziale.

## Il pendolo di Newton {#newton}

Il caso delle masse uguali ha un'applicazione famosa, il pendolo di Newton: cinque sfere d'acciaio uguali appese in fila, a contatto. Sollevata e lasciata andare la prima, dopo l'urto parte soltanto l'ultima, con la stessa velocità, e le altre restano quasi ferme. Con le formule dell'enunciato, l'urto fra due sfere uguali scambia le velocità: la prima si ferma e la seconda parte, poi la seconda si ferma e la terza parte, e così via fino all'ultima, che non ha nessuna sfera davanti e vola via. Sollevando due sfere, ne partono due dall'altra parte: con due sfere in arrivo, la conservazione della quantità di moto e quella dell'energia insieme escludono che ne parta una sola a velocità doppia, perché la quantità di moto tornerebbe, ma l'energia cinetica raddoppierebbe. Lo strumento, che sta sulle scrivanie di molti uffici, è una dimostrazione silenziosa delle due leggi di conservazione.

## Esercizi {#esercizi}

::: esercizio Masse uguali che si vengono incontro [medio]
Due carrelli uguali si muovono uno verso l'altro a 2 m/s e a 1 m/s, e si urtano elasticamente. Quali sono le velocità dopo l'urto?
>>> soluzione
Con masse uguali le formule danno uno scambio delle velocità: il primo carrello torna indietro a 1 m/s, il secondo a 2 m/s, ciascuno con la velocità che aveva l'altro.
:::

::: esercizio La palla e il muro [base]
Con le formule dell'enunciato, mostra che una palla che urta elasticamente un muro molto pesante e fermo rimbalza con la stessa velocità, cambiata di segno.
>>> soluzione
Con $m_2$ molto più grande di $m_1$ e $v_2 = 0$, la prima formula dà $v_1' \approx -v_1$, e la seconda $v_2' \approx 0$.
:::

::: esercizio Con la restituzione [avanzato]
Ripeti il conto dei ciottoli con un coefficiente di restituzione di 0,5, usando la conservazione della quantità di moto e la relazione $v_2' - v_1' = e\,(v_1 - v_2)$.
>>> soluzione
$0{,}2 \times 3 = 0{,}2\,v_1' + 0{,}6\,v_2'$ e $v_2' - v_1' = 1{,}5$. Si ottiene $v_2' = 1{,}125$ m/s e $v_1' = -0{,}375$ m/s: il ciottolo leggero rimbalza indietro più lentamente che nell'urto elastico.
:::
