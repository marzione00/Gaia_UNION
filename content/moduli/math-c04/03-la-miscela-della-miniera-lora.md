---
id: m03
titolo: La miscela della Miniera Lora
sottotitolo: Capitolo di campo in una miniera di zolfo, dove due minerali di tenore diverso vanno miscelati per ottenere il carico richiesto dalla fonderia, per imparare i sistemi lineari, i metodi di sostituzione, confronto, riduzione e Cramer, la discussione con un parametro e i sistemi non lineari
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:miniera
concetti: proporzioni; sistemi lineari e posizione delle rette; sostituzione, confronto e riduzione; metodo di Cramer; sistemi non lineari; equazioni con parametro
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Proporzioni e sistemi» e «Confronto tra riduzione, sostituzione e Cramer»
c-p10: 10*gRel
---
## Due minerali, un carico {#carico}

Nella Miniera Lora quattro persone estraggono minerale ricco di zolfo, e un rover lo porta a {{colonia}}, a 1,0 chilometri. Con una gravità di {{gRel|2}} volte quella terrestre, dieci tonnellate di minerale pesano quanto {{p10|1}} tonnellate sulla Terra, e il rover non può caricarne più di venti per viaggio. La miniera ha due fronti di scavo. Il minerale del fronte nord contiene il 40% di zolfo in massa; quello del fronte sud, più povero, il 15%. La fonderia della colonia chiede un carico di 20 tonnellate con un tenore del 30%: abbastanza ricco da rendere la fusione conveniente, abbastanza povero da non saturare i forni.

Clelia Tornabuoni, l'ingegnera della miniera, mostra a Livia Righini come impostare il problema. Le incognite sono due: $x$, le tonnellate del fronte nord, e $y$, quelle del fronte sud. Le condizioni sono due, e devono valere insieme. La massa totale è 20 tonnellate; lo zolfo contenuto è il 30% di 20, cioè 6 tonnellate:
$$\begin{cases}x+y=20\\0{,}40\,x+0{,}15\,y=6.\end{cases}$$
Una coppia di numeri che soddisfa la prima equazione e non la seconda dà un carico del peso giusto e del tenore sbagliato. Il sistema chiede le coppie che soddisfano entrambe.

## Tre metodi elementari {#metodi}

**Sostituzione.** Dalla prima equazione si ricava $y=20-x$ e lo si inserisce nella seconda: $0{,}40x+0{,}15(20-x)=6$, cioè $0{,}25x+3=6$, da cui $x=12$. Tornando alla prima, $y=8$. Il metodo conviene quando una delle incognite si isola facilmente.

**Confronto.** Si ricava la stessa incognita da entrambe le equazioni e si uguagliano le due espressioni. Dalla prima $y=20-x$, dalla seconda $y=(6-0{,}40x)/0{,}15=40-\tfrac83x$. Uguagliando, $20-x=40-\tfrac83x$, cioè $\tfrac53x=20$ e di nuovo $x=12$. Il confronto è una sostituzione simmetrica, e diventa comodo quando entrambe le equazioni sono già scritte nella forma «$y$ uguale a».

**Riduzione.** Si moltiplicano le equazioni per numeri scelti in modo che, sommandole o sottraendole, un'incognita sparisca. Moltiplicando la prima per 0,15 si ha $0{,}15x+0{,}15y=3$; sottraendola dalla seconda resta $0{,}25x=3$, e ancora $x=12$. La riduzione è il metodo più rapido quando i coefficienti si prestano, come nel sistema $x+y=5$, $2x-y=1$, dove la semplice somma elimina $y$ e dà $3x=6$.

Qualunque sia il metodo, il controllo riguarda la coppia completa in entrambe le equazioni: $12+8=20$ e $0{,}40\cdot12+0{,}15\cdot8=4{,}8+1{,}2=6$. Clelia manda al fronte nord l'ordine per 12 tonnellate e al fronte sud quello per 8.

Livia chiede quale metodo sia il migliore. Clelia risponde che la domanda va posta caso per caso: la sostituzione è naturale quando un'equazione ha un coefficiente uguale a 1, il confronto quando entrambe esprimono la stessa grandezza, la riduzione quando due coefficienti sono uguali o opposti. Un errore di calcolo in un metodo si scopre spesso rifacendo il conto con un altro, e due metodi che danno la stessa coppia sono una verifica in più.

## Le unità nella miscela {#unita}

Clelia insiste su un controllo che i minatori fanno sempre. Nella prima equazione del sistema compaiono tonnellate di minerale; nella seconda tonnellate di zolfo, ottenute moltiplicando tonnellate di minerale per una frazione pura. Le due equazioni hanno unità coerenti, e si possono combinare con la riduzione perché moltiplicare un'equazione per un numero puro, come 0,15, ne lascia invariate le unità. Se qualcuno avesse scritto il tenore in percentuale, 40 e 15 invece di 0,40 e 0,15, la seconda equazione avrebbe dovuto avere 600 a destra: un fattore cento dimenticato è uno degli errori più comuni nei problemi di miscela, e il controllo delle unità lo scopre prima di risolvere.

## Che cosa vede la geometria {#rette}

Ogni equazione lineare in due incognite descrive una retta del piano cartesiano: la prima equazione è la retta dei carichi da 20 tonnellate, la seconda quella dei carichi con 6 tonnellate di zolfo. Risolvere il sistema significa trovare i punti comuni. Due rette del piano possono stare in tre posizioni. Se si incontrano, hanno un solo punto comune, e il sistema ha una sola soluzione, come nel caso della miscela. Se sono parallele e distinte, i punti comuni mancano del tutto, e il sistema è impossibile. Se coincidono, ogni punto dell'una appartiene all'altra, e il sistema ha infinite soluzioni.

Clelia mostra un caso impossibile. Se i due fronti avessero lo stesso tenore, il 25%, il sistema sarebbe $x+y=20$ e $0{,}25x+0{,}25y=6$. La seconda equazione, divisa per 0,25, diventa $x+y=24$: una retta parallela alla prima. Nessun carico da 20 tonnellate contiene 6 tonnellate di zolfo, se ogni tonnellata ne contiene un quarto. Un caso indeterminato si avrebbe con una richiesta di 5 tonnellate di zolfo: la seconda equazione diventerebbe $x+y=20$, identica alla prima, e ogni ripartizione andrebbe bene. Le due equazioni restano scritte in modo diverso, ma portano la stessa informazione.

## Il metodo di Cramer {#cramer}

Per un sistema generale
$$\begin{cases}a_1x+b_1y=c_1\\a_2x+b_2y=c_2\end{cases}$$
la riduzione si può eseguire una volta per tutte con le lettere. Il risultato si esprime con tre numeri, i determinanti:
$$D=a_1b_2-a_2b_1,\qquad D_x=c_1b_2-c_2b_1,\qquad D_y=a_1c_2-a_2c_1.$$
Se $D\neq0$ il sistema ha l'unica soluzione $x=D_x/D$ e $y=D_y/D$. Se $D=0$ le rette sono parallele o coincidenti: coincidono quando anche $D_x$ e $D_y$ sono nulli, e altrimenti il sistema è impossibile.

Per la miscela, $D=1\cdot0{,}15-0{,}40\cdot1=-0{,}25$, $D_x=20\cdot0{,}15-6\cdot1=-3$ e $D_y=1\cdot6-0{,}40\cdot20=-2$. I rapporti danno $x=12$ e $y=8$. Il metodo è meccanico, adatto a un programma, ma per un sistema semplice richiede più calcoli della riduzione. La dispensa del corso lo confronta con gli altri metodi su un esempio, e conclude che scegliere il metodo fa parte del problema anche quando tutti sono corretti. Il determinante $D$ ha però un vantaggio proprio, perché un solo numero dice in anticipo se la soluzione esiste ed è unica.

## Un parametro che decide {#parametro}

La fonderia cambia spesso la sua richiesta, e Clelia vuole una formula valida per ogni tenore richiesto. Indicando con $p$ la frazione di zolfo desiderata, il sistema diventa
$$\begin{cases}x+y=20\\0{,}40\,x+0{,}15\,y=20p.\end{cases}$$
Il determinante non dipende da $p$ e vale sempre $-0{,}25$, quindi per ogni $p$ esiste una sola soluzione: $x=80p-12$ e $y=32-80p$. L'algebra si ferma qui, la miniera no. Le tonnellate non possono essere negative, e le condizioni $x\ge0$ e $y\ge0$ danno $p\ge0{,}15$ e $p\le0{,}40$. Il tenore richiesto deve stare fra quelli dei due minerali: una miscela non può essere più ricca del minerale più ricco né più povera di quello più povero. Per $p=0{,}40$ il carico è tutto del fronte nord, per $p=0{,}15$ tutto del fronte sud.

Il risultato ha una lettura con le proporzioni. La quantità del fronte nord sta a quella del fronte sud come la distanza del tenore richiesto da quello povero sta alla sua distanza da quello ricco: per $p=0{,}30$, $x:y=(0{,}30-0{,}15):(0{,}40-0{,}30)=15:10=3:2$, e infatti $12:8=3:2$. Una proporzione $a/b=c/d$, con $b$ e $d$ diversi da zero, equivale all'uguaglianza dei prodotti incrociati $ad=bc$, che è soltanto la moltiplicazione dei due membri per $bd$. I minatori chiamano questa regola «regola della croce» e la usano senza scrivere sistemi.

## Quando le incognite sono tre {#tre}

Un mese dopo la miniera apre un terzo fronte, a est, con minerale al 25%. Le incognite diventano tre, $x$, $y$ e $z$, e due condizioni sono ormai insufficienti a fissarle, perché la massa totale e lo zolfo contenuto lasciano infinite ripartizioni possibili. Serve una terza condizione. Il fronte est è vicino al montacarichi del fronte sud, e i minatori chiedono di prelevare dai due la stessa quantità, $z=y$. Il sistema è
$$\begin{cases}x+y+z=20\\0{,}40\,x+0{,}15\,y+0{,}25\,z=6\\z=y.\end{cases}$$
La terza equazione permette di sostituire subito: $x+2y=20$ e $0{,}40x+0{,}40y=6$, cioè $x+y=15$. Sottraendo, $y=5$, quindi $z=5$ e $x=10$. La verifica nelle tre equazioni dà $20$, $4+0{,}75+1{,}25=6$ e $5=5$.

La strategia generale è la stessa dei sistemi con due incognite: eliminare un'incognita alla volta, finché resta un'equazione con una sola. Nello spazio, ogni equazione lineare in tre incognite descrive un piano, e tre piani possono incontrarsi in un punto, lungo una retta o in nessun punto comune. Il numero di equazioni indipendenti deve uguagliare quello delle incognite perché la soluzione sia unica.

## Un sistema non lineare {#nonlineare}

Nella zona della miniera un camino di gas solforosi obbliga i rover a stare fuori da un cerchio di 5 metri di raggio. Su una mappa con l'origine nel camino, la pista di servizio segue la retta $y=x+1$, in metri. Clelia vuole sapere dove la pista entra nella zona vietata. I punti cercati devono stare sia sulla circonferenza $x^2+y^2=25$ sia sulla retta, e si ottiene un sistema in cui una delle due equazioni è di secondo grado. Sostituendo $y=x+1$,
$$x^2+(x+1)^2=25,\qquad\text{cioè}\qquad x^2+x-12=0,$$
con soluzioni $x=3$ e $x=-4$. Ciascun valore di $x$ va accompagnato dal suo valore di $y$, calcolato con la stessa sostituzione: i punti sono $(3,4)$ e $(-4,-3)$. Abbinare $x=3$ a $y=-3$ sarebbe un errore, perché le coordinate di un punto non si scelgono separatamente. La pista attraversa la zona vietata per circa dieci metri, e Clelia decide di spostarla.

Il numero delle soluzioni di un sistema fra una retta e una circonferenza dipende dal discriminante dell'equazione ottenuta: due punti, uno solo se la retta è tangente, nessuno se passa lontano. La geometria del problema e l'algebra dell'equazione raccontano la stessa storia.

## Che cosa resta {#bilancio}

Un sistema impone più condizioni insieme, e la sua soluzione è una coppia che le soddisfa tutte. I metodi di sostituzione, confronto e riduzione sono modi diversi di eliminare un'incognita; il metodo di Cramer è la riduzione eseguita con le lettere, e il determinante dice se la soluzione è unica. Geometricamente, due rette si incontrano in un punto, in nessuno o in infiniti. Con un parametro, l'algebra dà una formula e il problema aggiunge i vincoli che la rendono sensata. Nei sistemi non lineari la sostituzione porta a un'equazione di grado più alto, e ogni valore trovato va abbinato al proprio compagno.

## Domande di controllo {#controllo}

::: esercizio Una seconda miscela [avanzato]
La fonderia chiede 16 tonnellate al 25%. Quante tonnellate servono da ciascun fronte? Risolvi con il metodo che preferisci e verifica la coppia.
>>> soluzione
Il sistema è $x+y=16$ e $0{,}40x+0{,}15y=4$. Sostituendo $y=16-x$: $0{,}25x+2{,}4=4$, quindi $x=6{,}4$ e $y=9{,}6$. Verifica: $6{,}4+9{,}6=16$ e $2{,}56+1{,}44=4$. Con la regola della croce, $x:y=10:15=2:3$, coerente con $6{,}4:9{,}6$.
:::

::: esercizio Il determinante nullo [avanzato]
Per quale valore di $k$ il sistema $2x+ky=3$, $4x+6y=5$ non ha una sola soluzione? In quel caso è impossibile o indeterminato?
>>> soluzione
Il determinante è $D=2\cdot6-4k=12-4k$, nullo per $k=3$. Con $k=3$ la prima equazione, moltiplicata per 2, diventa $4x+6y=6$, parallela alla seconda e distinta: il sistema è impossibile. Lo conferma $D_x=3\cdot6-5\cdot3=3\neq0$.
:::

::: esercizio Retta e circonferenza [avanzato]
Trova i punti comuni alla circonferenza $x^2+y^2=10$ e alla retta $y=3x$.
>>> soluzione
Sostituendo si ha $x^2+9x^2=10$, cioè $x^2=1$, quindi $x=1$ oppure $x=-1$. I valori di $y$ si ottengono dalla retta: i punti sono $(1,3)$ e $(-1,-3)$. Le coppie $(1,-3)$ e $(-1,3)$ stanno sulla circonferenza e fuori dalla retta.
:::
