---
id: m01
titolo: Il bollettino del mattino
sottotitolo: Capitolo di campo nella colonia, dove ogni giorno arrivano i dati della stazione meteorologica, per distinguere i numeri che contano, quelli che misurano e quelli che dividono, e per tradurre le soglie degli strumenti in insiemi e intervalli
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: insiemi numerici; frazioni e operazioni; ordine delle operazioni; insiemi e intervalli; unione, intersezione e differenza
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafi «Dalle quantità ai numeri» e «Insiemi e intervalli»; unità «Linguaggio e ragionamento matematico» del percorso guidato
c-te: Teq-273.15
c-gh: Tc-te
---
## La sala radio di {{colonia}} {#sala}

Ogni mattina, poco dopo l'alba, la sala radio di {{colonia}} riceve il bollettino della Stazione meteorologica Solten, una stazione automatica che i tecnici visitano una volta al mese. Il bollettino è una riga di numeri: la temperatura dell'aria, la pressione, la velocità del vento, il numero di geyser freddi entrati in eruzione nella notte, la quota di neve caduta. Ginevra Altobelli, che dirige la sala radio, lo legge ad alta voce alla scuola della colonia, dove l'insegnante Matilde Ferrabosco lo usa come materiale per le lezioni.

Quel mattino la riga dice: temperatura −46 °C, pressione 0,11 bar, vento 7,5 m/s, eruzioni 3, neve 2/5 di centimetro. Matilde chiede alla classe che cosa abbiano in comune questi numeri, e la risposta più onesta è che hanno in comune pochissimo. Il numero delle eruzioni si ottiene contando; la temperatura è negativa; la neve è scritta come una frazione; la velocità del vento è una misura con una virgola. In matematica questa differenza ha un nome preciso, perché ciascun tipo di numero nasce per rispondere a una domanda diversa.

## Quattro insiemi di numeri {#insiemi}

I numeri naturali servono a contare: $0, 1, 2, 3, \dots$ Il loro insieme si indica con $\mathbb{N}$, e in questo percorso, come nella dispensa del corso, lo zero vi appartiene. Le eruzioni della notte, i coloni presenti in mensa, i moduli abitativi della colonia sono numeri naturali. Un naturale ha sempre un successivo, e la sottrazione fra naturali qualche volta esce dall'insieme: $3-5$ è privo di significato se si sta contando.

Gli interi relativi, insieme $\mathbb{Z}$, aggiungono i numeri negativi. Servono quando una quantità ha un verso: una temperatura sotto lo zero della scala Celsius, un dislivello sotto la quota di riferimento, un debito nelle scorte. La temperatura media del suolo, {{Tc|0}} gradi, è un intero se arrotondata al grado.

I numeri razionali, insieme $\mathbb{Q}$, sono i rapporti $p/q$ di due interi con $q\neq0$. Nascono dalla divisione in parti uguali: la neve caduta, $2/5$ di centimetro, indica che un centimetro è stato diviso in cinque parti e se ne contano due. Ogni razionale ha una scrittura decimale finita, come $2/5=0{,}4$, oppure periodica, come $1/3=0{,}333\dots$

I numeri reali, insieme $\mathbb{R}$, comprendono anche numeri che nessun rapporto di interi esprime esattamente. La diagonale di un pannello quadrato di lato un metro misura $\sqrt2$ metri, e nel capitolo sui radicali si dimostra che $\sqrt2$ è irrazionale. Le misure fisiche, come la velocità del vento, si descrivono con numeri reali anche quando lo strumento ne mostra poche cifre.

Valgono le inclusioni
$$\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}.$$
Ogni naturale è anche intero, ogni intero è anche razionale perché $n=n/1$, ogni razionale è anche reale. Una scrittura non decide da sola la categoria di un numero. Il bollettino potrebbe scrivere la neve come $6/3$ di centimetro, e quel numero sarebbe il naturale 2. Al contrario, una misura con molte cifre decimali resta un'approssimazione: il valore 1,414 è razionale, è vicino a $\sqrt2$ e ne differisce.

## Frazioni con la stessa unità {#frazioni}

Il serbatoio d'acqua della scuola è pieno per tre quinti. Severina Locatelli, responsabile delle scorte, ne assegna un quarto della capacità alle serre. Quanta parte della capacità resta nel serbatoio? Per sottrarre $1/4$ da $3/5$ occorre esprimere le due quantità con la stessa unità frazionaria. Il minimo comune multiplo dei denominatori è 20, e
$$\frac35-\frac14=\frac{12}{20}-\frac{5}{20}=\frac{7}{20}.$$
Resta il 35% della capacità. Sottrarre separatamente numeratori e denominatori darebbe $2/1$, un risultato privo di senso, perché mescola quinti e quarti come se fossero la stessa cosa. Il denominatore comune è l'unità di misura della frazione, e si possono sommare o sottrarre soltanto quantità misurate nella stessa unità. La stessa ragione tornerà nel capitolo sulle frazioni algebriche, dove i denominatori diventano polinomi.

La moltiplicazione invece agisce su numeratori e denominatori separatamente, perché prendere una frazione di una frazione significa dividere ancora. I due terzi di tre quinti valgono $\frac23\cdot\frac35=\frac{6}{15}=\frac25$. Dividere per una frazione equivale a moltiplicare per il suo reciproco: quante razioni da $3/20$ della capacità stanno nei $7/20$ rimasti? $\frac{7}{20}:\frac{3}{20}=\frac{7}{3}$, cioè due razioni intere e un terzo di razione.

## L'ordine delle operazioni {#ordine}

La stazione registra anche la temperatura di equilibrio radiativo, cioè quella che avrebbe il suolo senza l'effetto serra dell'atmosfera: circa {{te|0}} °C. La differenza fra la temperatura reale e quella di equilibrio misura il contributo dell'atmosfera:
$${{Tc|0}}-({{te|0}})\approx{{gh|0}}\ \text{°C}.$$
Le parentesi sono indispensabili. Togliere un numero negativo equivale ad aggiungere il suo opposto, e la differenza è positiva: l'atmosfera scalda il suolo di circa {{gh|0}} gradi.

Le convenzioni sull'ordine delle operazioni stabiliscono che si eseguono prima le potenze, poi moltiplicazioni e divisioni, infine addizioni e sottrazioni, e che le parentesi hanno la precedenza su tutto. Due scritture molto simili danno così risultati diversi: $-3^2=-9$, perché si eleva al quadrato il 3 e poi si cambia segno, mentre $(-3)^2=9$, perché si eleva al quadrato il numero negativo. Una regola utile è leggere ogni espressione come un albero: l'ultima operazione eseguita è la radice, e le parentesi indicano quali rami si calcolano prima.

## Soglie, insiemi e intervalli {#intervalli}

I sensori della stazione hanno campi di funzionamento. Il termometro A lavora correttamente fra −80 °C e −20 °C, estremi compresi; il termometro B lavora sopra −50 °C, escluso, fino a 10 °C, compreso. Un insieme raccoglie gli oggetti che soddisfano una proprietà, e la scrittura $x\in A$ si legge «$x$ appartiene ad $A$». Fra i reali, l'insieme dei valori compresi fra due estremi si chiama intervallo, e contiene tutti i numeri intermedi, decimali e irrazionali compresi. Le parentesi quadre includono un estremo, le tonde lo escludono:
$$A=[-80,\,-20],\qquad B=(-50,\,10].$$
La stessa informazione si può scrivere con una disuguaglianza, $-50<x\le10$, oppure con un tratto sulla retta dei numeri, con un pallino pieno sull'estremo incluso e uno vuoto su quello escluso. Quando un intervallo è illimitato si usa il simbolo $\infty$, che indica una direzione e mai un numero, e quindi si accompagna sempre a una parentesi tonda: la condizione «temperatura sopra −30 °C» si scrive $(-30,+\infty)$.

## Unione, intersezione e differenza {#operazioni}

Ginevra vuole sapere in quale campo di temperature i due termometri lavorano entrambi, così da poterli confrontare. È l'intersezione $A\cap B$, l'insieme degli elementi che appartengono sia ad $A$ sia a $B$:
$$A\cap B=(-50,\,-20].$$
Il valore −50 resta escluso perché B lo esclude; il valore −20 resta incluso perché entrambi i termometri lo accettano. L'unione $A\cup B$ contiene gli elementi che appartengono ad almeno uno dei due insiemi, ed è il campo coperto da almeno un termometro:
$$A\cup B=[-80,\,10].$$
La differenza $A\setminus B$ conserva gli elementi di $A$ che non appartengono a $B$, ed è il campo in cui soltanto il termometro A è affidabile:
$$A\setminus B=[-80,\,-50].$$
Qui −50 è incluso, perché appartiene ad A ed è escluso da B. Gli estremi richiedono sempre un controllo separato, e un disegno sulla retta, con due tratti sovrapposti, rende visibile ciascun caso.

Le tre operazioni corrispondono a tre parole della lingua comune: «e», «oppure», «ma escludendo». L'«oppure» della matematica è inclusivo: un elemento che appartiene a entrambi gli insiemi appartiene anche all'unione. Nella lingua parlata «oppure» ha talvolta un senso esclusivo, come in «carne oppure pesce», e quando conta bisogna precisarlo.

## Quale insieme per quale domanda {#scelta}

Scegliere l'insieme giusto fa parte della risposta. Se il bollettino annuncia «fra 2 e 5 eruzioni nella prossima notte», le possibilità sono quattro, cioè 2, 3, 4 e 5, perché le eruzioni si contano. Se annuncia «una temperatura fra −50 e −45 gradi», le possibilità sono infinite, perché fra due misure diverse ne esiste sempre un'altra, per esempio la loro media. Anche fra due razionali diversi si trova sempre un altro razionale, e tuttavia i razionali lasciano buchi sulla retta, proprio nei punti come $\sqrt2$. Lo stesso tratto disegnato sulla retta descrive quindi cose diverse: un insieme di quattro punti isolati nel primo caso, un intervallo pieno nel secondo. Matilde chiede alla classe di scrivere sempre accanto a una condizione l'insieme in cui la si legge, perché la frase «$x$ è compreso fra 2 e 5» ha quattro soluzioni fra i naturali e infinite fra i reali.

## Che cosa resta {#bilancio}

Matilde chiude la lezione con una tabella appesa in aula. I numeri delle eruzioni sono naturali; la temperatura è un intero relativo; la neve è un razionale; la velocità del vento è una misura reale riportata con un'approssimazione. Le soglie degli strumenti sono intervalli; il campo comune è un'intersezione, quello coperto è un'unione, quello riservato a un solo strumento è una differenza. Dario Pescarolo, il più giovane della classe, nota che nel bollettino del giorno le ore di luce erano scritte come frazione del giorno del pianeta, che dura circa {{dayH|1}} ore terrestri, e chiede a quale insieme appartenga quella frazione. La risposta, un razionale finché si usano ore e minuti interi, apre la lezione successiva.

## Domande di controllo {#controllo}

::: esercizio Il campo comune [base]
Un igrometro funziona fra −60 °C e −10 °C, estremi esclusi; il termometro A fra −80 °C e −20 °C, estremi inclusi. Scrivi l'intersezione e l'unione dei due campi, e spiega che cosa accade agli estremi −60 e −20.
>>> soluzione
L'intersezione è $(-60,\,-20]$: −60 è escluso perché l'igrometro lo esclude, −20 è incluso perché appartiene a entrambi gli insiemi (l'igrometro arriva fino a −10). L'unione è $[-80,\,-10)$. Chi scrive $[-60,-20]$ dimentica che basta un'esclusione per escludere un estremo dall'intersezione.
:::

::: esercizio Due razioni [base]
Il serbatoio è pieno per $5/6$; si prelevano $1/4$ della capacità per le serre e $1/3$ per la cucina. Quale frazione della capacità resta?
>>> soluzione
Il denominatore comune è 12: $\frac{10}{12}-\frac{3}{12}-\frac{4}{12}=\frac{3}{12}=\frac14$. Resta un quarto della capacità. Sottrarre $1+1$ da $5$ e $4+3$ da $6$ mescolerebbe unità diverse.
:::

::: esercizio Parentesi e segni [base]
Calcola $-2^4$, $(-2)^4$ e $-(-2)^3$, indicando in ciascun caso l'ultima operazione eseguita.
>>> soluzione
$-2^4=-16$: si calcola la potenza $2^4=16$ e l'ultima operazione è il cambio di segno. $(-2)^4=16$: l'ultima operazione è la potenza di un numero negativo con esponente pari. $-(-2)^3=-(-8)=8$: l'ultima operazione è di nuovo il cambio di segno.
:::
