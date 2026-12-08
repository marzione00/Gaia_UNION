---
id: m10
titolo: Il sensore della sonda
sottotitolo: Strumento studiato sul braccio meteorologico di una sonda precipitata, dal termoscopio di Galileo ai termometri sigillati dell'Accademia del Cimento, dalle scale di Fahrenheit e di Celsius al termometro a resistenza di platino, fino alla domanda pratica di come misurare la temperatura di un'aria sottilissima sotto la luce di una stella
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: scale termometriche; temperatura e principio zero; dilatazione termica; cammino libero medio; teoria cinetica della pressione
fonti: Libro della galassia, capitolo «Gas ideali», paragrafo «Temperatura e principio zero»; J. C. Maxwell, «On the viscosity or internal friction of air and other gases», Philosophical Transactions of the Royal Society 156 (1866)
c-sf: flux*1361
c-hb: 2*0.011/0.001
c-db: 0.5*flux*1361/(4*2*0.011/0.001)
c-hw: 0.5*0.011/25e-6
c-dw: 0.5*flux*1361/(pi*0.5*0.011/25e-6)
---
## Il braccio della sonda {#sonda}

La Bolis Toto è un lander automatico arrivato sul pianeta prima dei coloni, per studiarne l'aria e il suolo. Il suo paracadute si aprì male, e la sonda si posò inclinata in una conca di ghiaccio, dove funzionò per qualche mese prima di spegnersi. Il suo braccio meteorologico, un'asta sottile alta un metro, è ancora in piedi. Mateo Iturriaga vi porta Oluwaseun Adeyemi per mostrargli i sensori di temperatura: tre fili sottilissimi, tesi fra due supporti a quote diverse.

Oluwaseun si aspettava un termometro con un bulbo e una colonnina. Mateo gli racconta allora come il termometro è arrivato a essere un filo, e perché un filo sottile è la scelta giusta per l'aria di questo pianeta.

## Dal termoscopio al termometro sigillato {#storia}

Il primo strumento per confrontare il caldo e il freddo fu il termoscopio di Galileo Galilei, costruito verso la fine del Cinquecento: un'ampolla di vetro con un lungo collo immerso in un recipiente d'acqua. Scaldando l'ampolla, l'aria all'interno si dilatava e l'acqua nel collo scendeva; raffreddandola, saliva. Il termoscopio era sensibile, ma risentiva anche della pressione atmosferica, perché il collo era aperto: era in parte un barometro. Il medico Santorio Santorio, professore a Padova, vi aggiunse una scala per misurare la febbre dei suoi pazienti.

A metà del Seicento, a Firenze, il granduca Ferdinando II de' Medici e gli studiosi dell'Accademia del Cimento costruirono termometri chiusi alla fiamma, con uno spirito di vino colorato in un bulbo e un tubicino sigillati. Il termometro sigillato era insensibile alla pressione dell'aria e misurava soltanto la dilatazione del liquido: fu il primo termometro nel senso moderno. Mancava ancora un accordo sui punti fissi, e ogni costruttore usava la sua scala.

## Le scale {#scale}

Nel 1714 Daniel Gabriel Fahrenheit, un costruttore di strumenti attivo in Olanda, costruì termometri a mercurio affidabili e ripetibili, e un decennio dopo descrisse la sua scala. Il mercurio si dilata in modo molto regolare e resta liquido in un intervallo ampio di temperature; la scala Fahrenheit, con il ghiaccio fondente a 32 gradi e il corpo umano verso i 96 della sua taratura originale, è ancora in uso negli Stati Uniti.

Nel 1742 l'astronomo svedese Anders Celsius propose una scala centigrada con cento gradi fra il ghiaccio fondente e l'acqua bollente, ma la orientò al contrario: zero per l'acqua bollente, cento per il ghiaccio. Poco dopo la sua morte la scala fu capovolta nella forma che usiamo oggi. Nell'Ottocento William Thomson, Lord Kelvin, introdusse la [scala assoluta](unit:physics-18#s-6-3), con gradi uguali a quelli Celsius e lo zero nello zero assoluto.

## Il platino {#platino}

Nell'Ottocento si scoprì che la resistenza elettrica dei metalli cresce con la temperatura in modo regolare. Nel 1871 l'industriale tedesco William Siemens propose di usare un filo di platino come termometro, e verso il 1887 il fisico inglese Hugh Longbourne Callendar ne fece uno strumento di precisione. Il platino è stabile, resiste alla corrosione e si purifica bene; un termometro a resistenza di platino, oggi, misura la temperatura con un'incertezza di qualche millesimo di grado, ed è lo strumento di riferimento della scala internazionale fra le temperature dell'idrogeno liquido e il punto di fusione dell'argento.

I fili della Bolis Toto sono termocoppie: due fili di metalli diversi saldati in un punto, dove nasce una piccola tensione elettrica che dipende dalla temperatura della saldatura. Una termocoppia di filo sottile ha una massa minuscola, e segue in pochi istanti le variazioni dell'aria. Le sonde inviate su Marte, a partire dai lander Viking, hanno usato termocoppie di questo tipo.

## Il problema della luce {#luce}

Mateo arriva al punto. Un termometro misura la propria temperatura, e si spera che sia uguale a quella dell'aria intorno. Questo accade se il sensore scambia calore con l'aria molto meglio che con qualunque altra cosa. Sotto la luce della stella, che porta sul pianeta circa {{sf|0}} watt per metro quadrato, il sensore assorbe energia e si scalda sopra l'aria; l'aria, sottraendogli calore per conduzione, lo riporta verso il suo valore. L'errore che resta dipende dal confronto fra l'energia assorbita e la capacità dell'aria di portarla via.

Qui entra la teoria cinetica. Il calore passa dal sensore all'aria per urti molecolari, e la conducibilità termica di un gas, secondo un risultato di Maxwell, è indipendente dalla pressione finché il cammino libero medio resta piccolo rispetto al sensore: una pressione minore porta meno molecole, ma ognuna viaggia più lontano prima di cedere la sua energia, e i due effetti si compensano. Maxwell lo dimostrò per la viscosità, una grandezza strettamente imparentata, e lo verificò sperimentalmente nel 1866, contro le aspettative di molti contemporanei.

Per un sensore piccolo, quindi, l'aria sottile del pianeta porta via il calore quasi quanto un'aria densa. Per un sensore grande la situazione è diversa: il trasporto è dominato dai moti convettivi dell'aria, che in un gas rarefatto sono molto più deboli. La conseguenza pratica è che sul pianeta conviene usare sensori minuscoli.

## Due sensori a confronto {#confronto}

Mateo fa una stima con due sensori, supponendo che assorbano metà della luce che li colpisce. Il primo è una pallina di un millimetro di diametro. Per una sfera così piccola, il calore passa all'aria soprattutto per conduzione, con un coefficiente di scambio di circa {{hb|0}} W/(m²·K), ricavato dalla conducibilità termica dell'anidride carbonica fredda, circa 0,011 W/(m·K). Una sfera intercetta la luce con una sezione pari a un quarto della sua superficie, e al sole l'errore vale circa {{db|1}} gradi.

Il secondo è un filo di 25 micrometri di diametro. Per un filo così sottile, il coefficiente di scambio cresce in proporzione inversa al diametro, e arriva a circa {{hw|0}} W/(m²·K). Un cilindro intercetta la luce con una sezione pari a $1/\pi$ della sua superficie, e l'errore scende a circa {{dw|1}} gradi. Il filo sottile è circa otto volte più preciso della pallina, ed è la ragione per cui le termocoppie della sonda sono fili.

Il cammino libero medio, nell'aria del pianeta, è di circa un micrometro: abbastanza piccolo, rispetto al filo, perché la conduzione funzioni come nell'aria ordinaria. Un filo ancora più sottile comincerebbe a sentire la natura discreta del gas, e lo scambio di calore diminuirebbe.

## Riassunto {#riassunto}

Il termoscopio di Galileo misurava la dilatazione dell'aria e risentiva della pressione; i termometri sigillati dell'Accademia del Cimento ne furono liberi. Fahrenheit costruì termometri a mercurio ripetibili, e Celsius propose una scala centigrada, poi capovolta. Kelvin introdusse la scala assoluta. Il termometro a resistenza di platino, proposto da Siemens e perfezionato da Callendar, è oggi lo strumento di riferimento, mentre le termocoppie di filo sottile servono per misure rapide. Sotto la luce di una stella un sensore si scalda sopra l'aria; la conducibilità di un gas è indipendente dalla pressione, e i sensori minuscoli restano precisi anche nell'aria sottile.

## Domande di controllo {#controllo}

::: esercizio Il termoscopio barometro [base]
Perché il termoscopio di Galileo dava letture diverse in giorni diversi anche alla stessa temperatura?
>>> soluzione
Il collo dell'ampolla era aperto sull'acqua del recipiente, e il livello dipendeva anche dalla pressione atmosferica, che cambia con il tempo meteorologico.
:::

::: esercizio La pallina più grande [medio]
Se la pallina avesse un diametro di 2 millimetri invece di 1, come cambierebbe l'errore dovuto alla luce, nel regime di conduzione?
>>> soluzione
Il coefficiente di scambio è inversamente proporzionale al diametro, e si dimezza; l'energia assorbita per unità di superficie resta la stessa. L'errore raddoppia.
:::

::: esercizio La notte [medio]
Di notte il sensore irraggia verso il cielo freddo più di quanto riceva. La sua lettura sarà più alta o più bassa della temperatura dell'aria?
>>> soluzione
Più bassa: il sensore perde energia per irraggiamento e l'aria deve rifornirgliela, e all'equilibrio la sua temperatura resta un poco sotto quella dell'aria.
:::
