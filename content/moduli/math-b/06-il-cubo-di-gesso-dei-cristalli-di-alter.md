---
id: m06
titolo: Il cubo di gesso dei cristalli di Alter
sottotitolo: Per ritagliare da un cristallo un cubo di gesso di cinquanta chilogrammi serve una radice cubica; un intervallo iniziale stimato con le potenze di dieci, pochi passi di bisezione fatti a mente, la propagazione dell'errore della densità, che la radice cubica riduce a un terzo, e il conto del tempo necessario per arrivare al millimetro
tipo: stima
livello: applica
minuti: 35
luogo: raro:cristalli
concetti: approssimazioni di radici irrazionali; metodo di bisezione; intervallo che contiene la radice; numero di passi necessari; errore massimo del punto medio; esistenza di una radice
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafo «Bisezione: un intervallo che certifica la risposta», ed esercizio svolto B.05, «Errore garantito»; per la densità del gesso, fra 2,31 e 2,33 g/cm³, le tabelle di mineralogia
---
## Un campione da ritagliare {#campione}

Ai Cristalli di Alter l'erosione ha scoperchiato una cavità, e alla luce sono comparsi prismi di gesso che arrivano a dieci metri. Si sono formati in un tempo lunghissimo, immersi in acqua ricca di solfato di calcio. Baldassarre Spadoni vuole studiare come il gesso si altera esposto all'aria rada e al freddo del pianeta, e gli serve un campione: un cubo di 50 kg, da ritagliare dalla punta spezzata di un cristallo e da portare alla colonia {{colonia}}. Quanto deve essere lungo lo spigolo?

Nerina Orlandini chiede alla classe di stimarlo senza calcolatrice, con un errore inferiore al centimetro, e di dire quanto ci si può fidare della risposta.

## Dalla massa al volume {#volume}

La densità del gesso è circa 2,31 g/cm³, cioè 2310 kg/m³. Il volume del cubo è quindi $V=50/2310$ m³. Iacopo Testoni lo calcola in centimetri cubi, più comodi: 50 kg sono 50 000 g, e $50\,000/2{,}31\approx21\,650$ cm³. Lo spigolo $s$, in centimetri, è la radice cubica di questo numero, cioè la soluzione positiva di
$$s^3-21\,650=0.$$
La funzione $s^3-21\,650$ è continua e strettamente crescente per $s>0$: la soluzione esiste, ed è unica.

## L'intervallo iniziale {#iniziale}

Prima di dimezzare serve un intervallo che contenga la radice, e conviene sceglierlo stretto. Iacopo ragiona con le potenze di dieci: $10^3=1000$ e $100^3=1\,000\,000$, quindi lo spigolo sta fra 10 e 100 cm. Poi con i cubi di numeri tondi: $20^3=8000$, $30^3=27\,000$. La radice sta fra 20 e 30. Un passo ancora: $28^3=21\,952$, appena sopra, e $27^3=19\,683$, sotto. L'intervallo iniziale è $[27;28]$, lungo un centimetro.

Nerina sottolinea il guadagno: quattro calcoli mentali hanno fatto il lavoro di sei o sette passi di bisezione partendo da $[10;100]$. La bisezione è lenta all'inizio, quando l'intervallo è grande, e una stima ragionata dell'intervallo iniziale le risparmia molti passi.

## Pochi passi a mente {#passi}

Nerina chiede il millimetro. Dall'intervallo lungo 1 cm, un errore del punto medio non superiore a 0,05 cm richiede $\tfrac1{2^{n+1}}\le0{,}05$, cioè $2^{n+1}\ge20$: quattro passi. Iacopo li fa con carta e matita, calcolando i cubi dei punti medi: $27{,}5^3\approx20\,797$, sotto il valore cercato, e la radice sta in $[27{,}5;28]$; $27{,}75^3\approx21\,369$, ancora sotto, intervallo $[27{,}75;28]$; $27{,}875^3\approx21\,660$, appena sopra, intervallo $[27{,}75;27{,}875]$; $27{,}8125^3\approx21\,514$, sotto, intervallo $[27{,}8125;27{,}875]$. Il punto medio dell'ultimo intervallo, 27,84 cm, dista dallo spigolo al più 0,031 cm. Lo spigolo vero, calcolato più avanti con altri passi, è circa 27,87 cm, vicino all'estremo destro: la garanzia vale per qualunque posizione della radice nell'intervallo, e qui l'errore effettivo è 0,027 cm.

Iacopo nota che al terzo passo il cubo calcolato, 21 660, superava il valore cercato di appena 10 su più di ventimila. Un errore di arrotondamento nel calcolo a mano avrebbe potuto cambiare quel segno, e da lì in poi l'intervallo avrebbe escluso la radice. Per prudenza ha rifatto il calcolo due volte.

## Quanto pesa l'incertezza della densità {#densita}

La densità del gesso è nota con meno cifre di quelle usate qui. Le tabelle di mineralogia danno valori fra 2,31 e 2,33 g/cm³, a seconda delle impurità e dell'acqua intrappolata. Con 2,31 il volume è circa 21 650 cm³ e lo spigolo circa 27,87 cm; con 2,33 il volume è circa 21 460 cm³ e lo spigolo circa 27,79 cm. Un'incertezza sulla densità di quasi l'uno per cento produce sullo spigolo un'incertezza di 0,08 cm, circa tre millesimi della sua lunghezza.

Iacopo cerca la ragione. Se un volume cambia dell'1%, lo spigolo, che è la sua radice cubica, cambia di circa un terzo dell'1%: estrarre la radice cubica divide l'errore relativo per tre. È il contrario di quanto succede passando dallo spigolo al volume, dove un errore relativo si triplica. Il risultato finale di Iacopo è quindi «fra 27,8 e 27,9 cm, con un'incertezza dovuta soprattutto alla densità». Calcolare lo spigolo al centesimo di millimetro sarebbe stato tempo perso: l'errore della bisezione era già più piccolo di quello dei dati.

## Il tempo del calcolo {#tempo}

Nerina chiede quanto tempo sarebbe servito senza la stima iniziale. Ogni passo a mano, con il cubo di un numero di quattro cifre, richiede a Iacopo circa due minuti. Partendo da $[10;100]$, per arrivare a un errore di 0,05 cm servono $\tfrac{90}{2^{n+1}}\le0{,}05$, cioè $2^{n+1}\ge1800$: dieci passi, una ventina di minuti. Con l'intervallo iniziale $[27;28]$, i passi sono stati quattro, otto minuti, più i pochi secondi dei cubi di numeri tondi. Tabulare i cubi a passi di un millimetro fra 27 e 28 cm avrebbe richiesto fino a dieci calcoli, e la bisezione, anche qui, fa meglio della tabella quando l'intervallo da esplorare è lungo.

## Una lastra invece di un cubo {#lastra}

Baldassarre valuta anche un'altra forma: una lastra quadrata spessa 5 cm, più facile da tagliare lungo i piani di sfaldatura del gesso. Con lo stesso volume di 21 650 cm³, la faccia deve avere un'area di 4330 cm², e il lato è la radice quadrata di 4330. Iacopo trova l'intervallo iniziale con i quadrati dei numeri interi: $65^2=4225$ e $66^2=4356$, quindi il lato sta fra 65 e 66 cm. Dopo qualche passo arriva a 65,80 cm, e infatti $65{,}8^2=4329{,}64$.

Anche qui conta l'incertezza della densità. Con 2,33 g/cm³ il lato scende a circa 65,51 cm. La radice quadrata divide l'errore relativo per due, la radice cubica per tre: sul lato della lastra l'errore relativo è metà di quello della densità, sullo spigolo del cubo un terzo. Iacopo ne ricava una regola generale, utile per le stime: estrarre una radice $n$-esima divide per $n$ l'errore relativo, ed elevare alla potenza $n$-esima lo moltiplica per $n$.

## Che cosa resta {#bilancio}

Una radice cubica è la soluzione di un'equazione che ha una sola radice positiva, e si approssima con la bisezione. Una stima dell'intervallo iniziale, con le potenze di dieci e i cubi dei numeri tondi, risparmia molti passi. Dopo $n$ passi da un intervallo lungo $L$, l'errore è al più $L/2^{n+1}$, e i segni vicini alla radice vanno calcolati con attenzione. L'errore relativo di un volume si riduce a circa un terzo nello spigolo, e l'incertezza dei dati, come la densità, decide quale precisione abbia senso. Baldassarre taglia un cubo di 27,9 cm di spigolo, e la bilancia della colonia segna 50,2 kg.

## Domande di controllo {#controllo}

::: esercizio Un cubo di ferro [medio]
Un cubo di ferro, con densità 7,87 g/cm³, deve avere una massa di 10 kg. Trova un intervallo lungo un centimetro che contenga lo spigolo.
>>> soluzione
Volume $10\,000/7{,}87\approx1271$ cm³. $10^3=1000$ e $11^3=1331$: lo spigolo sta fra 10 e 11 cm.
:::

::: esercizio La sfera di gesso [medio]
Quale raggio deve avere una sfera di gesso di 50 kg? Imposta l'equazione e trova fra quali centimetri interi sta il raggio.
>>> soluzione
$\tfrac43\pi r^3=21\,650$ cm³, cioè $r^3\approx5169$. $17^3=4913$ e $18^3=5832$: il raggio sta fra 17 e 18 cm.
:::

::: esercizio L'errore relativo che si divide [medio]
Se il volume di un cubo è noto con un errore relativo del 3%, quale errore relativo ci si aspetta sullo spigolo? E se si conosce lo spigolo con un errore dell'1%, quale errore ha il volume?
>>> soluzione
Circa l'1% sullo spigolo, un terzo del 3%. Con lo spigolo all'1%, il volume ha un errore di circa il 3%.
:::
