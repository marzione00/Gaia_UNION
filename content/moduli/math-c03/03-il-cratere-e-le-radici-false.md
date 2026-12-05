---
id: m03
titolo: Il cratere e le radici false
sottotitolo: Capitolo di campo sull'orlo di un cratere recente, scavato da un corpo arrivato a più di dieci chilometri al secondo, per imparare a razionalizzare un denominatore, a riconoscere un radicale doppio e a risolvere le equazioni irrazionali senza farsi ingannare dalle soluzioni che l'elevamento al quadrato aggiunge
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:cratere
concetti: razionalizzazione; radicali doppi; equazioni irrazionali e soluzioni estranee; verifica di forme equivalenti; dominio di un radicale
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Razionalizzare: usare una forma equivalente», «Radicali doppi: ricostruire un quadrato» e «Controllo delle forme equivalenti», e capitolo «Equazioni e sistemi», paragrafo «Valori assoluti e radicali»
c-ve2: vesc^2
c-vi: sqrt(15^2+vesc^2)
c-vinf: sqrt(20^2-vesc^2)
---
## Un cratere giovane {#cratere}

Il Cratere Osbe è largo 82 metri e profondo 8, con il bordo ancora netto, segno che è recente. Un corpo che arriva da lontano colpisce il pianeta almeno alla velocità di fuga, circa {{vesc|1}} chilometri al secondo, e l'aria di {{colonia}}, con una pressione di poco più di un centesimo di quella terrestre, lo frena pochissimo. L'impatto scava una cavità circa venti volte più larga del corpo, che doveva misurare quindi intorno a quattro metri. Frammenti di ferro e nichel sono ancora sparsi sul bordo. Sono la prova che il corpo era un frammento metallico, simile ai meteoriti ferrosi che cadono sulla Terra. Corrado Bentivoglio, il geologo, vi porta Nora Buscaglia e l'insegnante Elena Castagnola, perché vuole stimare la velocità con cui il corpo è arrivato.

La fisica gli dà una relazione semplice. Se un corpo si avvicina al pianeta con una velocità $v_\infty$ quando è ancora lontano, la gravità del pianeta lo accelera, e al momento dell'impatto la sua velocità $v$ soddisfa
$$v^2=v_\infty^2+v_{\text{f}}^2,$$
dove $v_{\text{f}}$ è la velocità di fuga. Per un corpo che arriva lentissimo, $v_\infty\approx0$, l'impatto avviene proprio alla velocità di fuga; per un corpo che arriva a 15 km/s, la velocità d'impatto è
$$v=\sqrt{15^2+{{ve2|1}}}\approx{{vi|1}}\ \text{km/s}.$$
La radice compare perché la velocità entra al quadrato nell'energia. Corrado ha anche il problema inverso: dai frammenti e dalla forma del cratere stima una velocità d'impatto di circa 20 km/s, e vuole conoscere $v_\infty$. Deve risolvere un'equazione in cui l'incognita sta sotto una radice. Prima di farlo, Elena propone di imparare due tecniche per trasformare i radicali.

## Razionalizzare {#razionalizzare}

Un'espressione con un radicale al denominatore, come $\frac{1}{\sqrt2}$, è corretta, ma scomoda: per approssimarla bisogna dividere per un numero irrazionale, e per sommarla ad altre bisogna cercare denominatori comuni con radicali. Razionalizzare significa riscriverla con un denominatore privo di radicali, moltiplicando numeratore e denominatore per lo stesso fattore diverso da zero:
$$\frac{1}{\sqrt2}=\frac{1}{\sqrt2}\cdot\frac{\sqrt2}{\sqrt2}=\frac{\sqrt2}{2}.$$
Il numero rappresentato resta lo stesso, perché si è moltiplicato per $\frac{\sqrt2}{\sqrt2}=1$. Con una radice cubica il fattore deve completare un cubo: $\frac{1}{\sqrt[3]{2}}=\frac{\sqrt[3]{4}}{\sqrt[3]{2}\cdot\sqrt[3]{4}}=\frac{\sqrt[3]4}{2}$, perché $\sqrt[3]2\cdot\sqrt[3]4=\sqrt[3]8=2$.

Quando il denominatore è un binomio con radicali, si usa la somma per differenza. Il coniugato di $\sqrt a+\sqrt b$ è $\sqrt a-\sqrt b$, e il loro prodotto vale $a-b$, privo di radicali. Quindi, per $a\ge0$, $b\ge0$ e $a\neq b$,
$$\frac{1}{\sqrt a+\sqrt b}=\frac{\sqrt a-\sqrt b}{(\sqrt a+\sqrt b)(\sqrt a-\sqrt b)}=\frac{\sqrt a-\sqrt b}{a-b}.$$
Per esempio $\frac{1}{\sqrt3-\sqrt2}=\frac{\sqrt3+\sqrt2}{3-2}=\sqrt3+\sqrt2$. La condizione $a\neq b$ è essenziale: se $a=b$, il coniugato $\sqrt a-\sqrt b$ vale zero, e moltiplicare numeratore e denominatore per zero non è una trasformazione lecita.

## Perché razionalizzare oggi {#perche}

Nora obietta che, con una calcolatrice, dividere per $\sqrt2$ non costa nulla. Elena ammette che la ragione storica della razionalizzazione, evitare lunghe divisioni a mano per numeri con molte cifre, è in gran parte scomparsa. Ne restano altre. La prima è riconoscere numeri uguali scritti in modo diverso: $\frac{1}{\sqrt3-\sqrt2}$ e $\sqrt3+\sqrt2$ sembrano diversi, e dopo la razionalizzazione si vede che coincidono. La seconda è semplificare somme: $\frac{1}{\sqrt2}+\sqrt2$ diventa $\frac{\sqrt2}{2}+\sqrt2=\frac32\sqrt2$, un solo termine. La terza riguarda i calcoli al computer: la differenza $\sqrt{x+1}-\sqrt x$, per $x$ molto grande, sottrae due numeri quasi uguali e perde cifre significative, mentre la forma razionalizzata $\frac{1}{\sqrt{x+1}+\sqrt x}$ somma due numeri positivi e conserva la precisione. Il modulo sui limiti del calcolo riprende questo esempio.

## Il radicale doppio {#doppio}

Corrado incontra nei suoi appunti l'espressione $\sqrt{3+2\sqrt2}$, un radicale che contiene un altro radicale. Elena gli suggerisce di cercare un quadrato. Il quadrato di un binomio $(p+q)^2=p^2+2pq+q^2$ contiene un doppio prodotto, e $2\sqrt2$ potrebbe essere proprio un doppio prodotto con $p=1$ e $q=\sqrt2$. Infatti
$$(1+\sqrt2)^2=1+2\sqrt2+2=3+2\sqrt2,$$
e quindi $\sqrt{3+2\sqrt2}=1+\sqrt2$, perché $1+\sqrt2$ è positivo. Il radicale doppio si è sciolto in una somma di radicali semplici.

Non tutti i radicali doppi si sciolgono. Per $\sqrt{a+\sqrt b}$, con $a>0$ e $b>0$, la trasformazione riesce in radicali semplici quando $a^2-b$ è un quadrato perfetto $c^2$, e allora
$$\sqrt{a\pm\sqrt b}=\sqrt{\frac{a+c}{2}}\pm\sqrt{\frac{a-c}{2}}.$$
Con $a=3$ e $b=8$ si ha $a^2-b=1=1^2$, e la formula dà $\sqrt2+1$, come prima. Con $\sqrt{2+\sqrt3}$ si ha $a^2-b=1$, e la formula dà $\sqrt{3/2}+\sqrt{1/2}=\frac{\sqrt6+\sqrt2}{2}$. Con $\sqrt{1+\sqrt2}$ invece $a^2-b=-1$, che non è un quadrato, e il radicale doppio resta tale. Qualunque sia la strada, il controllo consiste nell'elevare al quadrato il risultato e ritrovare il radicando di partenza.

## Equazioni con l'incognita sotto radice {#equazioni}

Un'equazione irrazionale contiene l'incognita sotto il segno di radice. Il metodo naturale è isolare il radicale ed elevare al quadrato. L'elevamento al quadrato, però, può allargare l'insieme delle soluzioni: se $A=B$, allora $A^2=B^2$, ma da $A^2=B^2$ segue soltanto $A=B$ oppure $A=-B$. L'equazione ottenuta può quindi avere soluzioni in più, che non risolvono quella di partenza, chiamate soluzioni estranee.

Un esempio mostra il fenomeno. Si risolva
$$\sqrt{x+2}=x.$$
Elevando al quadrato, $x+2=x^2$, cioè $x^2-x-2=0$, con soluzioni $x=2$ e $x=-1$. Si sostituisce nell'equazione di partenza. Per $x=2$: $\sqrt4=2$, vero. Per $x=-1$: $\sqrt1=1$, mentre il secondo membro vale $-1$. Il valore $-1$ risolve l'equazione $\sqrt{x+2}=-x$, che dopo il quadrato diventa la stessa, ma non quella data. È una soluzione estranea.

Un disegno rende visibile l'origine della soluzione estranea. Le soluzioni di $\sqrt{x+2}=x$ sono le ascisse dei punti in cui il grafico di $y=\sqrt{x+2}$, una mezza parabola coricata che parte da $(-2,0)$ e sale verso destra, incontra la retta $y=x$. I due grafici si incontrano una volta sola, nel punto $(2,2)$. L'equazione $x+2=x^2$, ottenuta dopo il quadrato, corrisponde invece alla parabola coricata intera, cioè anche al ramo inferiore $y=-\sqrt{x+2}$, che incontra la retta nel punto $(-1,-1)$. Elevando al quadrato si è aggiunto il ramo che il simbolo di radice aveva escluso, e con esso un'intersezione in più.

Per evitare la verifica a posteriori, si possono scrivere le condizioni prima di elevare al quadrato. Un'uguaglianza $\sqrt{A}=B$ con radice quadrata richiede due cose: che il radicale esista, cioè $A\ge0$, e che il secondo membro sia non negativo, cioè $B\ge0$, perché una radice quadrata non è mai negativa. Con queste condizioni l'elevamento al quadrato diventa equivalente:
$$\sqrt A=B\iff A=B^2\ \text{e}\ B\ge0.$$
La condizione $A\ge0$ è automatica, perché $A=B^2$ è un quadrato. Nell'esempio, la condizione $x\ge0$ scarta subito $-1$.

Con le radici cubiche il problema scompare: elevare al cubo è una trasformazione equivalente, perché la funzione cubo conserva il segno e due numeri diversi hanno cubi diversi. L'equazione $\sqrt[3]{x-1}=-2$ diventa $x-1=-8$, cioè $x=-7$, senza condizioni.

## Due radicali nella stessa equazione {#due}

Quando i radicali sono due, si isola uno dei due ed eleva al quadrato, e spesso bisogna ripetere. Si risolva $\sqrt{x+5}-\sqrt x=1$. Le condizioni di esistenza sono $x\ge0$. Isolando, $\sqrt{x+5}=1+\sqrt x$; il secondo membro è positivo, e il quadrato dà $x+5=1+2\sqrt x+x$. I termini in $x$ si cancellano, e resta $4=2\sqrt x$, cioè $\sqrt x=2$ e $x=4$. La verifica nell'equazione di partenza: $\sqrt9-\sqrt4=3-2=1$, vero. Se si elevasse al quadrato senza isolare un radicale, cioè $(\sqrt{x+5}-\sqrt x)^2=1$, comparirebbe il doppio prodotto $-2\sqrt{x(x+5)}$, ancora con un radicale, e il calcolo si complicherebbe. La strategia è sempre la stessa: un radicale per parte, condizioni scritte, quadrato, verifica.

## La velocità d'arrivo {#arrivo}

Ora Corrado può risolvere il suo problema. L'equazione è
$$\sqrt{v_\infty^2+{{ve2|1}}}=20.$$
Prima di tutto Corrado controlla che il problema abbia senso: la velocità d'impatto deve essere almeno quella di fuga, e 20 km/s supera i {{vesc|1}} km/s del pianeta, quindi una soluzione esiste. Il secondo membro è positivo, quindi l'elevamento al quadrato è equivalente: $v_\infty^2+{{ve2|1}}=400$, cioè $v_\infty^2\approx400-{{ve2|1}}$. Ora l'equazione ha due soluzioni, $v_\infty=\pm\sqrt{400-{{ve2|1}}}$, e qui il segno ha un significato fisico: $v_\infty$ è il modulo di una velocità, e si prende il valore positivo, circa {{vinf|1}} km/s. Il corpo arrivava dunque, quando era ancora lontano, a una velocità comune per i corpi minori che incrociano le orbite dei pianeti. Il cratere, osserva Corrado, è recente in senso geologico, mentre il corpo che lo ha scavato aveva probabilmente viaggiato nel sistema per milioni di anni.

## Controllare le forme equivalenti {#controllo-forme}

Ogni trasformazione di questo capitolo produce una forma diversa dello stesso numero, e ogni forma si può controllare. Una razionalizzazione si verifica approssimando le due forme: $\frac{1}{\sqrt3-\sqrt2}\approx\frac{1}{0{,}318}\approx3{,}15$ e $\sqrt3+\sqrt2\approx1{,}732+1{,}414=3{,}146$. Un radicale doppio sciolto si verifica elevando al quadrato. Una soluzione di un'equazione irrazionale si verifica sostituendola nell'equazione di partenza, perché quelle ottenute dopo il quadrato possono avere soluzioni in più. Nora scrive la regola in cima alla pagina: il controllo si fa sempre sull'espressione da cui si è partiti.

## Che cosa resta {#bilancio}

Razionalizzare significa moltiplicare per un fattore uguale a 1 che elimina il radicale dal denominatore, e con i binomi si usa il coniugato. Un radicale doppio si scioglie quando il radicando è il quadrato di un binomio. Nelle equazioni irrazionali l'elevamento al quadrato può aggiungere soluzioni estranee: si eliminano con la verifica, oppure si impongono in anticipo il dominio e la non negatività del secondo membro. Corrado annota la velocità d'arrivo stimata, circa {{vinf|0}} km/s, nel catalogo dei crateri dell'avamposto, con l'incertezza di qualche chilometro al secondo dovuta alla stima della velocità d'impatto. Accanto al numero scrive anche l'equazione da cui l'ha ricavato, perché chi migliorerà la stima potrà rifare il calcolo in una riga.

## Domande di controllo {#controllo}

::: esercizio Razionalizzare [avanzato]
Razionalizza $\dfrac{6}{\sqrt5+\sqrt2}$ e verifica il risultato con un'approssimazione.
>>> soluzione
Moltiplicando per il coniugato: $\frac{6(\sqrt5-\sqrt2)}{5-2}=2(\sqrt5-\sqrt2)$. Approssimando, la forma iniziale vale $6/(2{,}236+1{,}414)\approx6/3{,}650\approx1{,}644$, quella finale $2\cdot(2{,}236-1{,}414)=1{,}644$. Chi moltiplica soltanto il denominatore per il coniugato cambia il valore della frazione.
:::

::: esercizio Una soluzione estranea [avanzato]
Risolvi $\sqrt{2x+3}=x$, scrivendo le condizioni prima di elevare al quadrato.
>>> soluzione
Serve $x\ge0$. Elevando al quadrato: $2x+3=x^2$, cioè $x^2-2x-3=0$, con soluzioni 3 e $-1$. La condizione $x\ge0$ scarta $-1$, che è estranea: infatti $\sqrt{1}=1\neq-1$. L'unica soluzione è $x=3$, e la verifica dà $\sqrt9=3$.
:::

::: esercizio Sciogliere un radicale doppio [avanzato]
Scrivi $\sqrt{7-2\sqrt{10}}$ come differenza di radicali semplici.
>>> soluzione
Si cercano $p$ e $q$ positivi con $p+q=7$ e $pq=10$, perché $(\sqrt p-\sqrt q)^2=p+q-2\sqrt{pq}$: sono 5 e 2. Quindi $\sqrt{7-2\sqrt{10}}=\sqrt5-\sqrt2$, con l'ordine scelto in modo che la differenza sia positiva, come deve essere una radice quadrata. Scrivere $\sqrt2-\sqrt5$ darebbe un numero negativo.
:::
