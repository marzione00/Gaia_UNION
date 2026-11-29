---
id: m05
titolo: Il peso dei cristalli
sottotitolo: Esperimento nella caverna dei cristalli giganti, dove una studentessa misura con la bilancia idrostatica la densità di cinque frammenti caduti, sceglie un liquido che non li sciolga, stima l'incertezza e riconosce il minerale, poi calcola quanto peserebbe uno dei cristalli interi
tipo: esperimento
livello: applica
minuti: 45
luogo: raro:cristalli
concetti: misure di densità; peso apparente; spinta di Archimede; volume spostato; densità relativa
fonti: Libro della galassia, capitolo «Galleggiamento e Archimede», paragrafo «Peso apparente e misure di densità»; misure di Tamar Ben-David, dati di fantasia costruiti per l'esercizio
c-r1: 850*0.4630/(0.4630-0.2934)
c-r2: 850*0.8215/(0.8215-0.5204)
c-r3: 850*0.2540/(0.2540-0.1607)
c-r4: 850*1.1050/(1.1050-0.7010)
c-r5: 850*0.6120/(0.6120-0.3880)
c-rm: (850*0.4630/(0.4630-0.2934)+850*0.8215/(0.8215-0.5204)+850*0.2540/(0.2540-0.1607)+850*1.1050/(1.1050-0.7010)+850*0.6120/(0.6120-0.3880))/5
c-vc: pi*0.5^2*7
c-mc: pi*0.5^2*7*2320/1000
c-wc: pi*0.5^2*7*2320*g/1000
c-rg: 0.8215/(0.052*0.041*0.165)
---
## La caverna {#caverna}

Sotto un costone di roccia a est di {{colonia}}, l'erosione ha aperto una cavità piena di cristalli giganti: colonne trasparenti e lattiginose, lunghe parecchi metri, che attraversano la caverna in tutte le direzioni come travi gettate a caso. Sono cresciuti per centinaia di migliaia di anni in un'acqua sotterranea satura di sali, prima che la cavità si svuotasse. Leilani Kahale ritiene che siano di gesso, il solfato di calcio idrato, ma vuole una conferma che non richieda di portare un campione in un laboratorio della Terra. Affida a Tamar Ben-David la misura della densità.

Tamar porta nella caverna una bilancia elettronica da campo, con un gancio sotto il piatto, un recipiente, un termometro e cinque frammenti caduti dalle colonne, di forma irregolare. Il metodo è la bilancia idrostatica: pesare ogni frammento in aria e immerso in un liquido di densità nota.

## La scelta del liquido {#liquido}

Il primo problema è il liquido. L'acqua è comoda, ma il gesso vi si scioglie, lentamente, e un frammento immerso perderebbe massa durante la misura, tanto più in fretta quanto più l'acqua è calda e povera di sali. Tamar sceglie un olio minerale, in cui il gesso è insolubile. Ne misura la densità con un densimetro alla temperatura della caverna: 850 kg/m³. L'olio ha un secondo vantaggio: bagna bene la superficie dei cristalli, e lascia aderire meno bollicine d'aria, che falserebbero la spinta.

## Le misure {#misure}

Per ogni frammento Tamar legge la bilancia due volte: con il frammento appeso in aria e con il frammento appeso dentro l'olio, senza toccare il fondo né le pareti del recipiente. La bilancia è tarata in chilogrammi, e le letture sono le masse apparenti.

| frammento | lettura in aria (kg) | lettura nell'olio (kg) | densità (kg/m³) |
|:---:|---:|---:|---:|
| 1 | 0,4630 | 0,2934 | {{r1|0}} |
| 2 | 0,8215 | 0,5204 | {{r2|0}} |
| 3 | 0,2540 | 0,1607 | {{r3|0}} |
| 4 | 1,1050 | 0,7010 | {{r4|0}} |
| 5 | 0,6120 | 0,3880 | {{r5|0}} |

La densità di ogni frammento si ottiene dalla relazione

$$\rho = \rho_\text{olio}\,\frac{m_\text{aria}}{m_\text{aria} - m_\text{olio}},$$

perché la differenza fra le due letture è la massa dell'olio spostato, e quindi, divisa per la densità dell'olio, il volume del frammento.

## L'analisi {#analisi}

Le cinque densità sono vicine fra loro, con una media di circa {{rm|0}} kg/m³ e uno scarto massimo di una decina di kilogrammi per metro cubo. Il frammento più piccolo, il terzo, si discosta di più, come ci si aspetta: con una massa minore, l'errore di un decimo di grammo della bilancia pesa di più sul risultato.

Tamar stima l'incertezza. La bilancia legge al decimo di grammo; per il frammento 1, la differenza fra le letture, 0,1696 kg, è nota con un'incertezza di circa due decimi di grammo, poco più dell'uno per mille. La densità dell'olio, letta sul densimetro, è nota con un'incertezza di qualche kilogrammo per metro cubo, circa il tre per mille, e questa è la fonte d'errore principale. L'incertezza complessiva sulla densità è quindi di qualche millesimo, circa dieci kilogrammi per metro cubo, in accordo con la dispersione delle misure.

La tabella dei minerali dà per il gesso una densità di circa 2320 kg/m³, per l'anidrite, il solfato di calcio senza acqua, circa 2970, per il quarzo 2650 e per la calcite 2710. La misura di Tamar esclude tutti i minerali tranne il gesso, con un margine molto più grande dell'incertezza. La bilancia idrostatica, con un liquido scelto bene, distingue con sicurezza minerali che a occhio sembrano identici.

## Un controllo con il calibro {#calibro}

Per convincersi che il metodo funziona, Tamar sceglie il frammento 2, il più regolare, un prisma quasi rettangolare, e ne misura i lati con un calibro: circa 5,2 centimetri, 4,1 e 16,5. Il volume del prisma, il prodotto dei tre lati, divide la massa di 0,8215 kg e dà una densità di circa {{rg|0}} kg/m³, vicina a quella ottenuta con l'olio. Ma il frammento ha spigoli scheggiati e facce leggermente ondulate, e un errore di mezzo millimetro su ciascun lato cambia il volume di circa il due per cento, cinque volte più dell'incertezza della bilancia idrostatica. Il calibro conferma l'ordine di grandezza; la bilancia dà il numero.

Leilani aggiunge che il metodo geometrico, per un geologo, ha un difetto ulteriore: funziona soltanto per i frammenti con una forma semplice, che in natura sono rari. La bilancia idrostatica misura il volume di qualunque forma, anche di un frammento pieno di cavità, purché il liquido le riempia tutte e nessuna bolla resti intrappolata. È la ragione per cui Archimede, secondo il racconto, avrebbe potuto misurare il volume di una corona piena di ornamenti senza toccarla con uno strumento.

## Quanto pesa un cristallo {#cristallo}

Leilani chiede a Tamar un ultimo conto. Il cristallo più grande della caverna, una colonna di circa un metro di diametro e sette metri di lunghezza, ha un volume di circa {{vc|1}} metri cubi. Con la densità del gesso, la sua massa è di circa {{mc|1}} tonnellate, e sul pianeta il suo peso vale circa {{wc|0}} kilonewton. Le sue estremità sono incastrate nelle pareti della caverna, e la colonna regge il proprio peso come una trave: Leilani vuole sapere se è sicuro passarci sotto, e dovrà chiederlo a un ingegnere strutturale. Ma la densità, il primo dato del conto, ora è nota al centesimo.

Tamar aggiunge una nota. Quando la caverna era piena d'acqua, i cristalli erano sostenuti anche dalla spinta: un cristallo di gesso immerso nell'acqua satura pesava poco più della metà di quanto pesa ora in aria. Lo svuotamento della caverna ha dato alle colonne un carico mai sopportato durante la crescita, e alcune si sono spezzate: i frammenti misurati da Tamar vengono proprio da lì.

## Domande di controllo {#controllo}

::: esercizio La bollicina [base]
Durante una misura, una bollicina d'aria resta attaccata al frammento immerso. La densità misurata risulterà maggiore o minore di quella vera?
>>> soluzione
Minore: la bollicina aumenta il volume immerso e quindi la spinta, la lettura nell'olio diminuisce, la differenza fra le letture cresce e la densità calcolata scende.
:::

::: esercizio L'acqua che scioglie [medio]
Se Tamar avesse usato l'acqua, e un frammento avesse perso per dissoluzione mezzo grammo durante la misura in acqua, quale errore avrebbe commesso sulla densità del frammento 1?
>>> soluzione
La lettura in acqua sarebbe stata più bassa di mezzo grammo, e il volume calcolato più grande di circa lo 0,3 per cento rispetto a una differenza di circa 0,17 kg: la densità sarebbe risultata più bassa dello stesso 0,3 per cento, circa 7 kg/m³.
:::

::: esercizio Il gesso nell'acqua [medio]
Con una densità di 2320 kg/m³, quale frazione del suo peso perde un cristallo di gesso immerso in un'acqua salata di densità 1100 kg/m³?
>>> soluzione
La frazione è il rapporto fra le densità, $1100/2320 \approx 0{,}47$: il cristallo perde quasi metà del suo peso.
:::
