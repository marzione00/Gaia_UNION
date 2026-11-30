---
id: m02
titolo: I colori delle stelle
sottotitolo: Capitolo di campo fra le rovine dell'osservatorio di Oradu, dove un'astrofisica e uno studente confrontano attraverso due filtri la luce di una stella arancione e quella della stella del pianeta, per capire com'è fatto lo spettro di un corpo nero, perché il suo massimo si sposta con la temperatura, come un rapporto fra due colori diventa un termometro per stelle lontanissime e che cosa significano le lettere delle classi spettrali
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:osservatorio
concetti: corpo nero; legge di Planck e quanti; legge di Wien; indice di colore e classi spettrali
fonti: Libro della galassia, capitolo «Radiazione termica e luce delle stelle», paragrafi «Il corpo nero», «La catastrofe ultravioletta e i quanti di Planck», «La legge di Wien» e «Colori e classi spettrali»
c-pk: 2.898e-3/7760*1e9
c-pp: 2.898e-3/T*1e6
---
## Due stelle e due filtri {#filtri}

L'osservatorio di Oradu fu costruito dalla prima spedizione su un'altura a nord del borgo di {{colonia}}, e la sua cupola è crollata in parte sotto il peso del ghiaccio. Il piccolo telescopio, protetto da un telo, funziona ancora, e Maddalena Ruspoli vi porta Samuele Vianello in una notte limpida. Puntano una stella arancione, brillante, e la osservano con un fotometro attraverso due filtri, uno blu e uno giallo-verde. La stella è più luminosa nel giallo-verde. Poi puntano la stella del pianeta riflessa su uno schermo, con un filtro molto scuro: è più luminosa nel blu. Maddalena dice a Samuele che quel rapporto fra due colori è un termometro, e che con esso si misura la temperatura di stelle che nessuno potrà mai toccare.

## Lo spettro di un corpo nero {#spettro}

Il ferro scaldato in una fucina diventa rosso scuro, poi arancione, poi giallo, e quasi bianco quando è caldissimo. Tutti i corpi caldi fanno lo stesso, perché la radiazione che emettono si distribuisce sulle lunghezze d'onda secondo una curva che dipende dalla temperatura. Per un corpo nero quella curva è sempre la stessa: è continua, senza righe; sale bruscamente dalle lunghezze d'onda corte fino a un massimo; poi scende lentamente verso le lunghezze d'onda lunghe. Il materiale non conta, e la curva dice soltanto la temperatura.

La forma della curva fu trovata nel 1900 da Max Planck, che per giustificarla dovette supporre che la materia scambi energia con la radiazione in pacchetti, i quanti, di energia $E = hf$, proporzionale alla frequenza $f$ secondo una costante $h$, oggi chiamata costante di Planck. La radianza spettrale di un corpo nero, la potenza emessa per unità di superficie, di angolo solido e di intervallo di lunghezza d'onda, vale

$$B_\lambda(T) = \frac{2hc^2}{\lambda^5}\,\frac{1}{e^{hc/(\lambda kT)} - 1},$$

dove $k$ è la costante di Boltzmann. Alle lunghezze d'onda lunghe la formula si riduce a quella della fisica classica; alle corte l'esponenziale diventa enorme e spegne la radiazione, perché un quanto $hf$ molto più grande dell'energia termica tipica $kT$ si eccita di rado.

## Il massimo che si sposta {#wien}

Quando la temperatura cresce, la curva cresce a tutte le lunghezze d'onda e il suo massimo si sposta verso il blu. Nel 1893 il fisico tedesco Wilhelm Wien trovò, con argomenti di termodinamica, una legge semplicissima per la posizione del massimo:

$$\lambda_{\max} T = 2{,}898 \times 10^{-3}\ \text{m}\cdot\text{K}.$$

La legge trasforma un colore in una temperatura. Il Sole, con una superficie a 5772 kelvin, ha il massimo a 502 nanometri, nel verde azzurro. La stella del pianeta, di tipo A, con circa 7760 kelvin, ha il massimo a circa {{pk|0}} nanometri, nell'ultravioletto vicino, appena oltre il violetto: per questo appare bianco-azzurra. Proxima Centauri, una nana rossa a circa 2980 kelvin, ha il massimo a 972 nanometri, nel vicino infrarosso. Il ghiaccio del pianeta, a circa 226 kelvin, emette con il massimo intorno a {{pp|1}} micrometri, e il corpo di Samuele, a 310 kelvin, intorno a 9,3 micrometri: per questo le termocamere lavorano fra 8 e 14 micrometri.

Maddalena avverte Samuele di una sottigliezza. La posizione del massimo dipende dal modo in cui si rappresenta lo spettro: se invece della radianza per intervallo di lunghezza d'onda si usa quella per intervallo di frequenza, il massimo del Sole cade a circa 880 nanometri, nel vicino infrarosso. Il Sole appare bianco perché emette in modo abbastanza uniforme su tutto il visibile, e l'occhio somma i colori. Per misurare la temperatura conta la forma dell'intera curva, più che la posizione esatta del massimo.

## Il termometro a due colori {#indice}

Per una stella lontana basta confrontare la luce che passa attraverso due filtri, senza misurare l'intero spettro. Gli astronomi usano spesso un filtro blu, centrato vicino a 440 nanometri, e uno visuale, centrato vicino a 550. La differenza fra le magnitudini della stella nei due filtri, chiamata indice di colore $B - V$, è per convenzione vicina a zero per la stella Vega, di classe A0, positiva per le stelle più fredde di Vega e negativa per le più calde. Per il Sole vale circa 0,65, per la stella del pianeta circa 0,2. Il rapporto fra le due luminosità dipende dalla temperatura e resta indipendente dalla distanza, perché una stella lontana è più debole in entrambi i filtri nella stessa proporzione.

Samuele calcola con la legge di Planck il rapporto fra la radianza a 440 e a 550 nanometri per tre temperature. Per una stella a 4000 kelvin, come quella arancione di stasera, il rapporto vale circa 0,6: la stella è più luminosa nel visuale. Per il Sole vale circa 1. Per la stella del pianeta, a 7760 kelvin, circa 1,3: è più luminosa nel blu. Le misure del fotometro, una volta corrette per la sensibilità dei filtri, seguono lo stesso andamento.

## Il termometro che si satura {#satura}

Il termometro a due colori ha un limite. Per le stelle molto calde il massimo dello spettro cade lontano nell'ultravioletto, e nel visibile si vede soltanto la coda della curva verso le lunghezze d'onda lunghe, che ha quasi la stessa forma qualunque sia la temperatura. Il rapporto fra blu e visuale smette allora di cambiare: una stella a ventimila kelvin e una a quarantamila hanno indici di colore simili, vicini a $-0{,}3$. Per misurare la temperatura delle stelle più calde servono osservazioni nell'ultravioletto lontano, che dalla Terra si fanno soltanto dallo spazio, oppure le righe dello spettro. Sul pianeta l'atmosfera sottile di anidride carbonica, priva dello strato di ozono terrestre, lascia arrivare al suolo molto più ultravioletto, e il fotometro di Oradu ha anche un filtro a 250 nanometri, una lunghezza d'onda che sulla Terra non arriva al suolo.

## Le lettere delle stelle {#classi}

Le stelle non sono corpi neri perfetti. I loro strati esterni, più freddi, assorbono alcune lunghezze d'onda, e lo spettro è attraversato da righe scure, diverse da stella a stella. All'inizio del Novecento le astronome dell'osservatorio di Harvard ordinarono gli spettri di centinaia di migliaia di stelle in classi, indicate da lettere nella sequenza O B A F G K M, ciascuna divisa in sottoclassi da 0 a 9. Le stelle O, le più calde, superano i trentamila kelvin e mostrano righe di elio ionizzato. Le A, come la stella del pianeta, hanno le righe dell'idrogeno più intense di tutte, e la sottoclasse A0 corrisponde a circa 9700 kelvin. Le G, come il Sole, che è una G2, mostrano molte righe di metalli; le M, le più fredde, con circa 3850 kelvin per la sottoclasse M0 e meno per le altre, mostrano le bande di molecole come l'ossido di titanio, che sopravvivono soltanto nelle atmosfere più fredde.

Le lettere sembrano messe in un ordine strano. All'origine erano ordinate secondo l'intensità delle righe dell'idrogeno, dalla A alla P, e soltanto più tardi si capì che la sequenza giusta è quella della temperatura; alcune lettere furono eliminate, altre riordinate. Negli anni Venti l'astronoma Cecilia Payne mostrò che le differenze fra le classi dipendono soprattutto dalla temperatura, che cambia lo stato di ionizzazione degli atomi, mentre la composizione delle stelle è quasi la stessa ovunque e dominata dall'idrogeno.

## Rigel e Betelgeuse {#orione}

Samuele ricorda il cielo d'inverno della Terra, con la costellazione di Orione. Betelgeuse, in alto a sinistra, è arancione; Rigel, in basso a destra, è bianco-azzurra. Maddalena gli traduce i colori: la superficie di Betelgeuse è a circa 3600 kelvin, quella di Rigel a più di diecimila. Le due stelle sono entrambe molto più luminose del Sole, ma per ragioni diverse: Rigel perché è caldissima, Betelgeuse perché è enorme. Il colore dice la temperatura, e soltanto la temperatura; per la luminosità serve anche il raggio, che è l'argomento del prossimo passo.

## Riassunto {#riassunto}

Un corpo nero emette uno spettro continuo che dipende soltanto dalla temperatura, descritto dalla legge di Planck del 1900, che introdusse i quanti di energia $hf$. Il massimo della radianza per lunghezza d'onda segue la legge di Wien, $\lambda_{\max}T = 2{,}898 \times 10^{-3}$ m·K: 502 nm per il Sole, circa 373 nm per la stella del pianeta, circa 13 µm per il ghiaccio e 9,3 µm per il corpo umano; il massimo cambia se lo spettro si rappresenta per frequenza. L'indice di colore $B - V$, la differenza fra le magnitudini in due filtri, misura la temperatura indipendentemente dalla distanza. Le classi spettrali O B A F G K M sono una sequenza di temperatura, come mostrò Cecilia Payne; il colore dice la temperatura di una stella, la luminosità dipende anche dal raggio.

## Domande di controllo {#controllo}

::: esercizio Il massimo di una nana rossa [base]
Dove cade il massimo di Wien per una stella a 3500 K?
>>> soluzione
$\lambda_{\max} = 2{,}898 \times 10^{-3}/3500 \approx 8{,}3 \times 10^{-7}$ m, 830 nm, nel vicino infrarosso.
:::

::: esercizio La temperatura dal massimo [medio]
Lo spettro di una stella ha il massimo a 290 nm. Quale temperatura indica la legge di Wien, e in quale classe spettrale cade all'incirca la stella?
>>> soluzione
$T = 2{,}898 \times 10^{-3}/2{,}90 \times 10^{-7} \approx 10\,000$ K, una stella A calda, vicina alla classe A0.
:::

::: esercizio Il rapporto dei colori [avanzato]
Nell'approssimazione di Wien, valida quando $hc/(\lambda kT) \gg 1$, la radianza vale circa $(2hc^2/\lambda^5)\,e^{-hc/(\lambda kT)}$. Ricava il rapporto fra la radianza a 440 nm e a 550 nm per un corpo a 5772 K, con $hc/k = 1{,}439 \times 10^{-2}$ m·K.
>>> soluzione
Il fattore $\lambda^{-5}$ dà $(550/440)^5 \approx 3{,}05$. L'esponente vale $-(hc/k)(1/\lambda_1 - 1/\lambda_2)/T = -1{,}439 \times 10^{-2} \times (2{,}273 - 1{,}818) \times 10^{6}/5772 \approx -1{,}13$, e $e^{-1{,}13} \approx 0{,}32$. Il rapporto vale circa $3{,}05 \times 0{,}32 \approx 0{,}98$, quasi uno.
:::
