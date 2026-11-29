---
id: m07
titolo: Il teorema degli assi paralleli
sottotitolo: La dimostrazione, in poche righe, del teorema che sposta un asse di rotazione, con le sue applicazioni all'asta, al disco e al pendolo fisico, verificata con un bastone appeso a uno sperone del monolite
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: teorema degli assi paralleli; momento d'inerzia; momenti d'inerzia notevoli; corpo rigido; momento di una forza e accelerazione angolare
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafo «Momenti d'inerzia notevoli»; D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), capitolo 7; misure di Ravi Menon al monolite, dati di fantasia costruiti per l'esercizio
c-t1: 2*pi*sqrt(2*1.0/(3*g))
c-t4: 2*pi*sqrt((1/12+0.25^2)/(g*0.25))
c-t2: 2*pi*sqrt((1/12+0.1^2)/(g*0.1))
c-q2: 2*pi*sqrt((1/12+0.2^2)/(g*0.2))
c-q3: 2*pi*sqrt((1/12+0.3^2)/(g*0.3))
c-q4: 2*pi*sqrt((1/12+0.4^2)/(g*0.4))
c-tm: 2*pi*sqrt(2/sqrt(12)/g)
---
## Un bastone appeso al monolite {#monolite}

A due ore di cammino da {{colonia}}, un monolite di granito si alza solitario dalla pianura, levigato dal vento fino a una forma arrotondata. Sul lato sottovento, una scaglia di roccia sporge come uno sperone. Ravi Menon vi appende un bastone di legno lungo un metro, forato in più punti lungo la sua lunghezza, e lo fa oscillare come un pendolo, infilandolo nello sperone una volta per ciascun foro. Il periodo cambia da un foro all'altro, e Ravi vuole prevederlo. Gli serve il momento d'inerzia del bastone rispetto a un asse che passa per il foro e non per il suo centro. Il teorema degli assi paralleli glielo dà.

## L'enunciato {#enunciato}

Sia $I_\text{cm}$ il momento d'inerzia di un corpo di massa $M$ rispetto a un asse che passa per il suo centro di massa. Il momento d'inerzia rispetto a un qualsiasi asse parallelo al primo, a distanza $d$ da esso, vale

$$ I = I_\text{cm} + M d^2 . $$

## La dimostrazione {#dimostrazione}

**Ipotesi.** Il corpo è rigido; i due assi sono paralleli; il primo passa per il centro di massa.

**Impostazione.** Si sceglie l'asse $z$ parallelo ai due assi. Il momento d'inerzia rispetto a un asse dipende soltanto dalle distanze dei pezzi del corpo da quell'asse, cioè dalle coordinate $x$ e $y$: la coordinata $z$ non entra nel conto. Si mette l'origine sul nuovo asse. La posizione, nel piano $xy$, del pezzo $i$-esimo di massa $m_i$ si scrive come somma della posizione $\vec D$ del centro di massa e della posizione $\vec r_i'$ del pezzo rispetto al centro di massa, $\vec r_i = \vec D + \vec r_i'$, dove $|\vec D| = d$.

**Passaggi.** Il momento d'inerzia rispetto al nuovo asse è

$$ I = \sum_i m_i\, |\vec D + \vec r_i'|^2 = \sum_i m_i \left( d^2 + 2\, \vec D \cdot \vec r_i' + r_i'^2 \right) . $$

La somma si divide in tre termini. Il primo vale $d^2 \sum_i m_i = M d^2$. Il terzo, $\sum_i m_i r_i'^2$, è per definizione il momento d'inerzia rispetto all'asse per il centro di massa, $I_\text{cm}$. Il secondo vale $2\,\vec D \cdot \sum_i m_i \vec r_i'$.

**Il termine che si annulla.** La somma $\sum_i m_i \vec r_i'$ è la massa totale per la posizione del centro di massa misurata dal centro di massa stesso, e vale quindi zero. Il termine misto scompare, e resta $I = I_\text{cm} + M d^2$.

**Significato.** Il momento d'inerzia rispetto a un asse qualsiasi è la somma di due contributi: quello della rotazione del corpo attorno al proprio centro di massa e quello di un punto materiale di massa $M$ posto nel centro di massa, che gira attorno al nuovo asse. Fra tutti gli assi paralleli a una direzione data, quello per il centro di massa ha il momento d'inerzia minimo.

## Due applicazioni {#applicazioni}

Per un'asta sottile di lunghezza $L$, il momento d'inerzia rispetto a un asse perpendicolare per il centro vale $\tfrac1{12} M L^2$. Rispetto a un estremo, a distanza $L/2$ dal centro, il teorema dà $\tfrac1{12} M L^2 + \tfrac14 M L^2 = \tfrac13 M L^2$, il valore che la tabella del libro riporta e che il calcolo diretto conferma.

Per un disco di raggio $R$ che ruota attorno a un asse perpendicolare passante per un punto del bordo, il teorema dà $\tfrac12 M R^2 + M R^2 = \tfrac32 M R^2$. È il caso di una ruota che rotola: nell'istante considerato ruota attorno al punto di contatto, e la sua energia cinetica si può scrivere come $\tfrac12 \cdot \tfrac32 M R^2\, \omega^2$, cioè $\tfrac34 M v^2$, lo stesso risultato che si ottiene sommando l'energia di traslazione del centro e quella di rotazione attorno al centro.

## Il pendolo fisico {#pendolo}

Un corpo rigido appeso a un perno, a distanza $d$ dal suo centro di massa, oscilla attorno alla posizione di equilibrio. Per piccole oscillazioni, il momento del peso vale circa $-M g d\, \theta$, e la seconda legge della rotazione, con il momento d'inerzia rispetto al perno, dà un moto armonico di periodo

$$ T = 2\pi \sqrt{\frac{I}{M g d}} = 2\pi \sqrt{\frac{I_\text{cm} + M d^2}{M g d}} . $$

Per il bastone di Ravi, appeso per un estremo, con $d = L/2$, il periodo vale $2\pi\sqrt{2L/(3g)}$, circa {{t1|2}} s sotto la gravità del pianeta. Appeso a un foro a 25 cm dal centro, il periodo scende a circa {{t4|2}} s; a 10 cm dal centro risale a circa {{t2|2}} s.

La formula ha un minimo. Il periodo cresce quando il foro si avvicina al centro, perché il momento del peso diventa piccolo, e cresce quando il foro si allontana, perché il momento d'inerzia diventa grande. Il minimo cade dove $d^2 = I_\text{cm}/M$, cioè, per l'asta, a $d = L/\sqrt{12}$, circa 29 cm dal centro, con un periodo di circa {{tm|2}} s. Le misure di Ravi, cinque per ogni foro con un cronometro su dieci oscillazioni, lo confermano: i periodi più brevi si trovano fra il foro a 25 cm e quello a 30 cm, dove la curva è quasi piatta.

## Le misure di Ravi {#misure}

Ravi confronta le sue misure con la formula. Per ogni foro cronometra dieci oscillazioni cinque volte e divide per dieci la media; l'incertezza del cronometro, ripartita su dieci oscillazioni, è di circa un centesimo di secondo.

| distanza dal centro (cm) | periodo previsto (s) | periodo misurato (s) |
|---:|---:|---:|
| 10 | {{t2|2}} | 1,97 |
| 20 | {{q2|2}} | 1,60 |
| 25 | {{t4|2}} | 1,56 |
| 30 | {{q3|2}} | 1,55 |
| 40 | {{q4|2}} | 1,59 |
| 50 | {{t1|2}} | 1,66 |

Tutte le misure coincidono con le previsioni entro uno o due centesimi di secondo, e il minimo cade dove la formula lo colloca. Il foro a 10 cm dà lo scarto maggiore: con il perno così vicino al centro, il momento del peso è piccolo, e l'attrito del perno sullo sperone, che la formula ignora, pesa di più. Ravi nota anche una conseguenza curiosa: due fori a distanze diverse possono dare quasi lo stesso periodo, come quelli a 20 e a 40 cm. Per l'asta, il prodotto di due distanze che danno esattamente lo stesso periodo vale sempre $L^2/12$, perché la formula è simmetrica rispetto allo scambio di $d$ con $I_\text{cm}/(Md)$.

## Limiti di validità {#limiti}

Il teorema lega soltanto assi paralleli, e uno dei due deve passare per il centro di massa. Per passare da un asse qualsiasi a un altro asse parallelo, nessuno dei due per il centro di massa, bisogna passare attraverso il centro di massa: $I_2 = I_1 - M d_1^2 + M d_2^2$, dove $d_1$ e $d_2$ sono le distanze dei due assi dal centro di massa. Una scorciatoia che sommi soltanto il quadrato della distanza fra i due assi dà un risultato sbagliato. Per assi non paralleli serve il tensore d'inerzia, che il modulo sui limiti del modello introduce.

## Domande di controllo {#controllo}

::: esercizio La sfera sul bordo [base]
Calcola il momento d'inerzia di una sfera piena rispetto a un asse tangente alla sua superficie.
>>> soluzione
$\tfrac25 MR^2 + MR^2 = \tfrac75 MR^2$.
:::

::: esercizio Il periodo minimo [medio]
Per un disco di raggio $R$ usato come pendolo fisico, appeso a un foro a distanza $d$ dal centro, dove cade il periodo minimo?
>>> soluzione
A $d^2 = I_\text{cm}/M = R^2/2$, cioè $d = R/\sqrt2$, circa a sette decimi del raggio.
:::

::: esercizio La scorciatoia sbagliata [avanzato]
Un'asta di 1 m e 2 kg ruota attorno a un asse a 20 cm da un estremo. Calcola il momento d'inerzia rispetto all'altro estremo passando per il centro di massa, e confrontalo con il valore che darebbe la scorciatoia sbagliata.
>>> soluzione
Rispetto al centro: $\tfrac1{12} \times 2 = 0{,}167$ kg·m². Primo asse, a 0,30 m dal centro: $0{,}167 + 2 \times 0{,}09 = 0{,}347$ kg·m². Estremo opposto, a 0,50 m dal centro: $0{,}167 + 0{,}5 = 0{,}667$ kg·m². La scorciatoia, $0{,}347 + 2 \times 0{,}8^2 = 1{,}63$ kg·m², è sbagliata.
:::
