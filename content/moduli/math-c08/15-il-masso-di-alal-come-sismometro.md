---
id: m15
titolo: Il masso di Alal come sismometro
sottotitolo: Un masso in bilico regge finché la verticale del baricentro cade dentro l'appoggio; il ponte verso la geologia passa dalla soglia di accelerazione che lo farebbe cadere, una funzione della sua forma, letta al contrario per stimare i terremoti del passato e composta con l'erosione per prevederne il futuro
tipo: ponte
livello: applica
minuti: 35
luogo: raro:masso
concetti: funzioni elementari; crescita e decrescenza; funzione inversa; composizione di funzioni; funzione, dominio e codominio
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Grafici delle funzioni elementari», «Iniettività, suriettività e possibilità di invertire» e «Comporre funzioni e controllare gli ingressi»; per l'uso delle rocce in bilico come indicatori dei terremoti passati, la letteratura geologica sulle precariously balanced rocks; le misure del masso sono ipotesi di lavoro
c-W: 384000*g/1000
c-ac: 0.25*g
---
## Il masso in bilico {#masso}

Il Masso di Alal pesa circa 384 tonnellate e sta in equilibrio su un piedistallo di roccia, che il vento carico di sabbia ha consumato più in basso, dove i granelli rimbalzano più spesso. Con la gravità del pianeta il suo peso è di circa {{W|0}} kilonewton. Il masso resta in equilibrio finché la verticale che passa per il suo baricentro cade dentro la superficie d'appoggio, e questa condizione è la stessa con qualunque gravità: la gravità decide quanto pesa il masso, e lascia invariato il punto in cui cadrebbe.

Ruggero Tassinari racconta a Benedetta Marangoni e alla classe che sulla Terra i geologi usano le rocce in bilico come sismometri naturali. Un terremoto abbastanza forte le avrebbe fatte cadere; se sono ancora in piedi da migliaia di anni, nessun terremoto di quella forza le ha raggiunte. Per trasformare l'idea in un numero serve una funzione.

## La condizione di equilibrio {#equilibrio}

Durante un terremoto il terreno accelera in orizzontale. Per il masso è come se, insieme al peso $mg$ diretto verso il basso, agisse una spinta orizzontale $ma$, applicata nel baricentro. Il masso ruoterebbe intorno allo spigolo dell'appoggio dalla parte verso cui viene spinto.

Chiamiamo $h$ l'altezza del baricentro sopra l'appoggio e $b$ la distanza orizzontale fra la verticale del baricentro e lo spigolo. Il peso tende a riportare il masso in posizione, con un momento $mg\,b$; la spinta tende a ribaltarlo, con un momento $ma\,h$. Il masso resta fermo finché il primo prevale:
$$ma\,h<mg\,b\quad\Longleftrightarrow\quad\frac ag<\frac bh.$$
La massa si semplifica, e la condizione dipende soltanto dalla forma. La soglia, espressa come frazione di $g$, è
$$\alpha=\frac bh.$$

## Una funzione della forma {#forma}

Ruggero ha misurato il masso: il baricentro sta circa 2,4 metri sopra l'appoggio, e lo spigolo più vicino dista circa 0,6 metri dalla sua verticale. La soglia è $\alpha=0{,}6/2{,}4=0{,}25$: un'accelerazione orizzontale pari a un quarto di $g$, cioè circa {{ac|2}} m/s² con la gravità del pianeta, farebbe cadere il masso.

Tobia Ranuzzi osserva che la soglia è una funzione di due grandezze. Fissata l'altezza, $\alpha(b)=b/h$ è una funzione lineare di $b$, crescente: un appoggio più largo rende il masso più stabile. Fissato $b$, $\alpha(h)=b/h$ è un ramo del reciproco, decrescente: un baricentro più alto rende il masso più fragile. Benedetta aggiunge che il dominio fisico è fatto di valori positivi, e che per $b=0$ la soglia si annulla: il baricentro sta sopra lo spigolo, e basta un soffio.

## Il masso come sismometro {#sismometro}

La soglia si legge anche al contrario. Se il masso è rimasto in piedi per un certo tempo, nessun terremoto in quel tempo ha superato la soglia. La domanda del geologo è inversa: dalla forma del masso, qual è l'accelerazione massima che il luogo ha conosciuto? Per un masso dato la risposta è $a_{max}<\alpha\,g$, e un insieme di massi con soglie diverse, alcuni caduti e altri in piedi, permette di racchiudere l'accelerazione massima in un intervallo.

Ruggero mostra la mappa dei massi della regione. Tre massi in piedi hanno soglie di 0,25, 0,31 e 0,40; due massi caduti di recente, riconoscibili dai frammenti freschi, avevano soglie stimate di 0,12 e 0,18. Se i crolli e i massi superstiti si riferiscono allo stesso terremoto, la sua accelerazione massima è stata compresa fra 0,18 e 0,25 volte $g$. La stima richiede di conoscere l'età dei massi e dei crolli, che i geologi ricavano con altri metodi, ed è per questo una stima per intervalli.

## Il piedistallo che si consuma {#erosione}

Il vento consuma il piedistallo, e la distanza $b$ diminuisce con il tempo. Supponiamo che $b$ si riduca di 2 millimetri ogni secolo: con $t$ in secoli da oggi, $b(t)=0{,}6-0{,}002\,t$. La soglia nel tempo è la composizione $\alpha(b(t))=(0{,}6-0{,}002\,t)/2{,}4$, una funzione affine decrescente.

L'inversa risponde alla domanda sul futuro: fra quanto tempo la soglia scenderà a 0,1, valore che anche un terremoto modesto potrebbe superare? Da $(0{,}6-0{,}002\,t)/2{,}4=0{,}1$ si ottiene $0{,}6-0{,}002\,t=0{,}24$, cioè $t=180$ secoli. Il dominio della composizione finisce per $b=0$, cioè a 300 secoli: a quel punto il masso cadrebbe da solo. Benedetta ricorda che la velocità di erosione è un'ipotesi, e che il risultato vale quanto l'ipotesi.

## La direzione della spinta {#direzioni}

Tobia fa notare che l'appoggio del masso è irregolare, e che lo spigolo non dista dalla verticale del baricentro allo stesso modo in tutte le direzioni. Ruggero ha misurato quattro distanze: 0,6 metri verso est, 0,9 verso ovest, 1,1 verso nord e 0,75 verso sud. Le soglie corrispondenti, con $h=2{,}4$ metri, sono 0,25, 0,375, circa 0,46 e circa 0,31. Un terremoto può spingere da qualunque direzione, e il masso cade se la spinta supera la soglia della direzione in cui avviene. La soglia efficace, per un terremoto di direzione ignota, è quindi la più piccola delle quattro, 0,25: il valore usato finora.

La soglia efficace è una funzione delle quattro distanze, il loro minimo diviso per $h$. Benedetta osserva che il minimo di più funzioni crescenti è ancora crescente in ciascuna di esse: allargare l'appoggio in una direzione qualsiasi non diminuisce mai la soglia, e la aumenta soltanto se quella direzione era la più debole. La domanda inversa ha una risposta semplice: per una soglia di almeno 0,3 in tutte le direzioni, ogni distanza deve superare $0{,}3\cdot2{,}4=0{,}72$ metri.

## Che cosa resta {#bilancio}

La condizione di equilibrio di un masso in bilico è un confronto fra due momenti, e la soglia di accelerazione che lo farebbe cadere è il rapporto $b/h$, indipendente dalla massa e dalla gravità come frazione di $g$. La soglia cresce con la larghezza dell'appoggio e decresce con l'altezza del baricentro, come una funzione lineare e un ramo del reciproco. Con un appoggio irregolare la soglia efficace è la più piccola fra quelle delle varie direzioni. Letta al contrario, la soglia di un masso ancora in piedi limita i terremoti passati; composta con l'erosione, prevede quando il masso diventerà fragile. Ruggero aggiunge il Masso di Alal alla mappa dei sismometri naturali della regione.

## Domande di controllo {#controllo}

::: esercizio Un masso più alto [medio]
Un masso ha il baricentro a 3 metri sopra l'appoggio e lo spigolo a 0,45 metri dalla verticale. Calcola la soglia e confrontala con quella del Masso di Alal.
>>> soluzione
$\alpha=0{,}45/3=0{,}15$, più bassa di 0,25: il masso è più fragile, e cadrebbe con un'accelerazione pari al 15% di $g$.
:::

::: esercizio La soglia in m/s² [medio]
Quale accelerazione, in m/s², corrisponde alla soglia di 0,15 sul pianeta? E sulla Terra, con $g\approx9{,}81$ m/s²?
>>> soluzione
Sul pianeta $0{,}15\cdot{{g|2}}\approx1{,}78$ m/s²; sulla Terra $0{,}15\cdot9{,}81\approx1{,}47$ m/s². La forma decide la frazione di $g$, la gravità il valore assoluto.
:::

::: esercizio Il crollo spontaneo [medio]
Con l'erosione ipotizzata, dopo quanti secoli la soglia del Masso di Alal scende a 0,2?
>>> soluzione
$(0{,}6-0{,}002\,t)/2{,}4=0{,}2$ dà $0{,}6-0{,}002\,t=0{,}48$, quindi $t=60$ secoli.
:::

::: esercizio Un terremoto da nord [medio]
Con le quattro distanze misurate da Ruggero, quale soglia vale per una spinta diretta verso nord? Un terremoto di 0,35 volte $g$ diretto verso nord farebbe cadere il masso?
>>> soluzione
La soglia verso nord è $1{,}1/2{,}4\approx0{,}46$. Un'accelerazione di 0,35 volte $g$ resta sotto: in quella direzione il masso regge, mentre verso est, con soglia 0,25, cadrebbe.
:::
