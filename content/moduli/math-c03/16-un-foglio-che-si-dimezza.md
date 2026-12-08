---
id: m16
titolo: Un foglio che si dimezza
sottotitolo: All'Excubitorium Elver i ricercatori stampano carte dei crateri in formati diversi, e la scelta di un formato comune con la colonia porta alla storia del rapporto radice di due, dei formati A e di come una proprietà matematica diventa una norma condivisa
tipo: societa
livello: base
minuti: 25
luogo: sito:avamposto
concetti: radice quadrata e radice n-esima; potenze con esponente razionale; leggi di scala; approssimazione e cifre significative
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Potenze con esponente razionale» e «Dalla forma esatta a una misura»; lettera di Georg Christoph Lichtenberg a Johann Beckmann, 25 ottobre 1786; Loi sur le timbre, Francia, 13 brumaio anno VII (3 novembre 1798); norma DIN 476, 18 agosto 1922; norma ISO 216, 1975
c-a0: pow(2,-0.25)*1000
c-a0l: pow(2,0.25)*1000
---
## Le carte dei crateri {#carte}

All'Excubitorium Elver, a 0,9 chilometri dalla base di {{colonia}}, lavorano dieci ricercatori che studiano gli impatti, l'età della superficie e la specie endemica Crusticalia craterica. I dati arrivano alla colonia per ponte radio, attraverso l'antenna dell'avamposto, e ogni settimana i ricercatori stampano carte dei crateri da appendere nella sala comune e da allegare ai rapporti.

Settimio Lanfranchi, il ricercatore che cura le carte, ha un problema pratico. Le stampanti dell'avamposto e quelle della colonia usano formati diversi, ereditati da navi e fornitori diversi, e una carta ridotta da un formato all'altro perde i margini o lascia bande bianche. Il consiglio della colonia ha chiesto di proporre un formato comune. Elena Castagnola porta la classe all'avamposto per discutere la proposta.

## Il problema dei formati {#problema}

Settimio mostra due fogli. Il primo, nel formato della vecchia stampante dell'avamposto, ha lati di 20 e 30 centimetri, con rapporto 1,5. Piegato a metà lungo il lato lungo, diventa un foglio di 15 per 20 centimetri, con rapporto 1,33: la forma è cambiata, e una carta stampata sul foglio grande, ridotta per entrare nel foglio piccolo, lascia una banda vuota.

Nora Buscaglia chiede quale rapporto resti uguale quando si dimezza il foglio. Se i lati sono $a$ e $b$, con $b$ il lato lungo, il foglio piegato ha lati $b/2$ e $a$. Perché la forma resti la stessa i rapporti devono coincidere:
$$\frac ba=\frac{a}{b/2}\quad\Longrightarrow\quad b^2=2a^2\quad\Longrightarrow\quad\frac ba=\sqrt2.$$
Il solo rapporto che sopravvive a ogni piegatura è la radice di due, circa 1,414. È un numero irrazionale, e quindi nessun foglio reale lo realizza esattamente; i formati veri lo approssimano al millimetro.

## La storia del rapporto {#storia}

La più antica menzione nota di questa proprietà si trova in una lettera del fisico tedesco Georg Christoph Lichtenberg, scritta il 25 ottobre 1786 al collega Johann Beckmann; entrambi insegnavano a Gottinga. Lichtenberg notava che alcuni fogli in commercio avevano già, quasi, quel rapporto. Pochi anni dopo, nella Francia rivoluzionaria che stava introducendo il sistema metrico, una legge del 1798 sulla tassazione della carta elencò formati con lati nel rapporto radice di due; uno di essi, il «grand registre», misurava circa 42 per 59,5 centimetri, quasi esattamente l'attuale A2.

Nel Novecento il chimico Wilhelm Ostwald propose nel 1911 un formato mondiale basato sullo stesso rapporto, e l'ingegnere Walter Porstmann sviluppò il sistema che l'istituto tedesco di normazione pubblicò il 18 agosto 1922 come norma DIN 476. Nel 1975 la norma divenne internazionale con il nome ISO 216. Fra l'idea di Lichtenberg e la norma internazionale passarono quasi due secoli.

## Il formato A {#formato}

La norma aggiunge al rapporto una seconda condizione: il foglio più grande della serie, l'A0, ha area di un metro quadrato. Con lati $x$ e $x\sqrt2$ si ha $x^2\sqrt2=1$, quindi
$$x=2^{-1/4}\ \text{m}\approx{{a0|0}}\ \text{mm},\qquad x\sqrt2=2^{1/4}\ \text{m}\approx{{a0l|0}}\ \text{mm}.$$
La norma arrotonda questi valori a 841 e 1189 mm. Gli esponenti un quarto e meno un quarto vengono dalle due condizioni insieme: la radice di due per la forma, il metro quadrato per la grandezza.

Ogni formato successivo si ottiene dimezzando il precedente: l'A1 è metà dell'A0, l'A2 metà dell'A1, e così via. L'A4, il foglio da ufficio più diffuso, è quattro dimezzamenti sotto l'A0, ha area di un sedicesimo di metro quadrato e lati di 210 per 297 mm. Da questo segue un vantaggio commerciale: la carta si vende per grammatura, in grammi al metro quadrato, e un foglio A4 da 80 grammi al metro quadrato pesa esattamente 5 grammi.

Il vantaggio più visibile è nelle fotocopiatrici. Passare da un formato A al successivo più grande richiede di moltiplicare le lunghezze per $\sqrt2$, cioè un ingrandimento del 141%; passare al successivo più piccolo richiede un fattore $1/\sqrt2$, cioè il 71%. Sono i due pulsanti che compaiono su quasi tutte le fotocopiatrici del mondo. Una serie B, usata per manifesti e buste, inserisce fra due formati A la loro media geometrica: i lati di B4 sono le medie geometriche dei lati corrispondenti di A3 e A4.

## Le scale delle carte {#scale}

Settimio mostra alla classe come il formato cambia le scale delle sue carte. Il Crater Osbe, largo 82 metri, disegnato sul lato lungo di un foglio A4, cioè su circa 297 mm con i margini ridotti al minimo, entra con una scala di circa 1 a 300. Portando la carta in A3 con la fotocopiatrice al 141%, ogni lunghezza si moltiplica per $\sqrt2$ e la scala diventa circa 1 a 212. Il numero della scala si divide per $\sqrt2$ a ogni passaggio verso il formato più grande, e si moltiplica per $\sqrt2$ a ogni passaggio verso quello più piccolo. Per questo Settimio scrive sulle carte una barra graduata invece del solo rapporto numerico: la barra si ingrandisce insieme al disegno, e resta corretta in qualunque formato.

## Una norma è un accordo {#accordo}

Elena fa notare alla classe che la matematica del formato era nota nel 1786, e che la norma è arrivata nel 1922. Il ritardo dipende da ragioni sociali. Cambiare formato costa: le macchine per stampare e tagliare, gli archivi, le cartelline, i moduli già stampati sono costruiti sulle misure vecchie. Un formato conviene soprattutto se lo usano tutti, e finché nessuno lo usa a nessuno conviene adottarlo per primo. Le norme servono a superare questo stallo, con una decisione comune che rende vantaggioso per ciascuno ciò che conviene all'insieme. Ancora oggi gli Stati Uniti, il Canada e parte dell'America Latina usano formati diversi, come il «letter» da 8,5 per 11 pollici, con rapporto circa 1,29.

Settimio aggiunge che la norma ha anche un costo nascosto: un formato fissato da una regola matematica esclude formati forse più adatti a usi particolari, come le carte geografiche molto allungate. La classe discute se la colonia debba adottare il formato A per tutto o soltanto per i rapporti, e conclude che l'importante è la compatibilità con le altre colonie del sistema, che usano già la serie A.

## Che cosa resta {#bilancio}

La proposta che la classe consegna al consiglio contiene tre punti: adottare la serie A, con il rapporto radice di due; stampare le carte dei crateri in A3 e i rapporti in A4, così che una carta ridotta al 71% entri senza margini in un rapporto; conservare un formato allungato soltanto per le sezioni del terreno. Una proprietà di un numero irrazionale, scoperta in una lettera, è diventata una regola che migliaia di persone seguono ogni giorno senza saperlo.

## Domande di controllo {#controllo}

::: esercizio Piegare un A3 [base]
Un foglio A3 misura 297 per 420 mm. Quali misure ha la metà? Controlla che il rapporto fra i lati resti circa 1,414.
>>> soluzione
Piegando lungo il lato lungo si ottiene un foglio di 210 per 297 mm, cioè un A4. I rapporti sono $420/297\approx1{,}414$ e $297/210\approx1{,}414$: la forma è rimasta la stessa.
:::

::: esercizio Da A4 ad A2 [base]
Quale ingrandimento serve per portare una figura da un foglio A4 a un foglio A2? Perché il risultato è diverso da 282%?
>>> soluzione
Da A4 ad A2 ci sono due passaggi, e ciascuno moltiplica le lunghezze per $\sqrt2$: in totale il fattore è $\sqrt2\cdot\sqrt2=2$, cioè il 200%. Gli ingrandimenti si moltiplicano fra loro; sommare 141% e 141% darebbe un fattore sbagliato.
:::

::: esercizio Il peso di un foglio [base]
Quanto pesa un foglio A3 di carta da 80 grammi al metro quadrato? E un foglio A0?
>>> soluzione
L'A3 ha area di un ottavo di metro quadrato, quindi pesa $80/8=10$ g. L'A0 ha area di un metro quadrato e pesa 80 g.
:::
