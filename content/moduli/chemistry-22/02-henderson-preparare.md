---
id: m02
titolo: L'equazione di Henderson-Hasselbalch
sottotitolo: Il pH di un tampone, l'intervallo utile e come se ne prepara uno
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: equazione di Henderson-Hasselbalch; pKa; intervallo di tamponamento; preparazione di un tampone; coppia coniugata; diluizione di un tampone; tampone fosfato
fonti: L. J. Henderson, Concerning the Relationship between the Strength of Acids and their Capacity to Preserve Neutrality, American Journal of Physiology 21 (1908) 173-179; K. A. Hasselbalch, Die Berechnung der Wasserstoffzahl des Blutes, Biochemische Zeitschrift 78 (1916) 112-144; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 17-2; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitolo 9; Libro della galassia, capitolo «Soluzioni tampone», sezioni «L’equazione di Henderson-Hasselbalch» e «Preparare un tampone»
---

## Dalla costante al pH {#dalla}

La costante di dissociazione di un acido debole si scrive

$$K_a = \frac{[\mathrm{H^+}][\mathrm{A^-}]}{[\mathrm{HA}]} .$$

Isolando la concentrazione di ioni idrogeno:

$$[\mathrm{H^+}] = K_a\,\frac{[\mathrm{HA}]}{[\mathrm{A^-}]} ,$$

e prendendo il logaritmo cambiato di segno di entrambi i membri si ottiene l'equazione che porta i nomi di Henderson e Hasselbalch:

$$\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} .$$

L'equazione dice tre cose, e conviene fissarle prima di usarla.

Il pH di un tampone è determinato dalla costante dell'acido e dal rapporto fra base coniugata e acido, invece che dalle loro concentrazioni assolute.

Quando le due specie sono presenti in quantità uguali, il logaritmo si annulla e il pH eguaglia il pKa. È il modo più rapido per sapere a quale pH una coppia lavora.

Il rapporto entra nell'equazione attraverso il suo logaritmo, quindi serve un fattore dieci nel rapporto per spostare il pH di una unità.

::: figura libro-henderson
{"w":660,"h":290,"items":[{"t":"line","p":[80,250,620,250],"c":"ax","w":1.4},{"t":"arrow","p":[330,282,330,22],"c":"ax","w":1.6,"head":9},{"t":"text","p":[338,30],"s":"pH","c":"ax","size":13,"a":"start"},{"t":"text","p":[618,236],"s":"log([A⁻]/[HA])","c":"ax","size":12,"a":"end"},{"t":"line","p":[130,246,130,254],"c":"ax","w":1.2},{"t":"text","p":[130,270],"s":"−2","c":"muted","size":11},{"t":"line","p":[230,246,230,254],"c":"ax","w":1.2},{"t":"text","p":[230,270],"s":"−1","c":"muted","size":11},{"t":"line","p":[430,246,430,254],"c":"ax","w":1.2},{"t":"text","p":[430,270],"s":"1","c":"muted","size":11},{"t":"line","p":[530,246,530,254],"c":"ax","w":1.2},{"t":"text","p":[530,270],"s":"2","c":"muted","size":11},{"t":"line","p":[326,190.0,334,190.0],"c":"ax","w":1.2},{"t":"text","p":[320,194.0],"s":"3","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,150.0,334,150.0],"c":"ax","w":1.2},{"t":"text","p":[320,154.0],"s":"4","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,110.0,334,110.0],"c":"ax","w":1.2},{"t":"text","p":[320,114.0],"s":"5","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,70.0,334,70.0],"c":"ax","w":1.2},{"t":"text","p":[320,74.0],"s":"6","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,30.0,334,30.0],"c":"ax","w":1.2},{"t":"text","p":[320,34.0],"s":"7","c":"muted","size":11,"a":"end"},{"t":"poly","pts":[[230,80.2],[430,80.2],[430,160.2],[230,160.2]],"close":true,"c":"force3","w":1.4,"dash":true},{"t":"plot","o":[330,250],"sx":100,"sy":40,"pts":[[-2.4,0.8447275],[2.4,5.6447275]],"c":"force2","w":2.6},{"t":"circle","p":[330,120.2,5],"c":"force4"},{"t":"text","p":[342,146.2],"s":"pH = pKₐ = 4,74","c":"force4","size":12,"a":"start"},{"t":"text","p":[234,72.2],"s":"zona utile del tampone","c":"force3","size":11,"a":"start"}]}
---
pH di un tampone acido acetico-acetato in funzione del logaritmo del rapporto fra base coniugata e acido. La retta ha pendenza $1$ e passa per $\mathrm pK_\mathrm a=4{,}74$. Il riquadro tratteggiato indica l'intervallo in cui il rapporto è compreso fra $0{,}1$ e $10$, la zona utile del tampone.
:::

## Perché il rapporto invece delle concentrazioni {#rapporto}

La conseguenza più utile dell'equazione è che diluire un tampone non ne cambia il pH, perché la diluizione divide per lo stesso fattore entrambe le concentrazioni e lascia invariato il rapporto.

L'affermazione vale entro limiti. Diluendo molto, le concentrazioni delle due specie si avvicinano a quella degli ioni idrogeno e idrossido dell'acqua, e l'approssimazione che l'equazione contiene cade. Nella pratica, un tampone resta affidabile finché le sue concentrazioni restano sopra il millimolare.

Vale anche una conseguenza pratica opposta. Poiché il pH dipende dal rapporto, un errore nel pesare uno dei due componenti sposta il pH; un errore nel misurare il volume della soluzione finale lo lascia dov'è, perché diluisce entrambi.

Pietro Sandri ne ricava la regola del laboratorio di {{colonia}}: i componenti di un tampone si pesano con la bilancia analitica, e il volume si porta a segno con la tacca del matraccio senza particolare cura, perché l'errore sul volume non entra nel pH.

## L'intervallo di tamponamento {#intervallo}

Un tampone funziona finché entrambe le specie sono presenti in quantità confrontabile, e questo limita l'intervallo di pH utile.

Convenzionalmente si accetta un rapporto compreso fra uno a dieci e dieci a uno, cioè

$$\mathrm{p}K_a - 1 \le \mathrm{pH} \le \mathrm{p}K_a + 1 .$$

Fuori da quell'intervallo una delle due specie è presente in quantità dieci volte minore dell'altra, e il serbatoio corrispondente si esaurisce in fretta.

La tabella raccoglie le coppie che {{colonia}} tiene in magazzino, con i rispettivi intervalli.

| Coppia | pKa | Intervallo utile |
|---|---|---|
| acido formico e formiato | 3,75 | 2,75 - 4,75 |
| acido acetico e acetato | 4,74 | 3,74 - 5,74 |
| diidrogenofosfato e idrogenofosfato | 7,20 | 6,20 - 8,20 |
| acido borico e borato | 9,24 | 8,24 - 10,24 |
| idrogenocarbonato e carbonato | 10,33 | 9,33 - 11,33 |

La scelta della coppia è il primo passo nella preparazione di un tampone, e consiste nel cercare un pKa vicino al pH voluto. Per il circuito delle serre, che lavora a pH 6,0, la coppia fosfato è la meno inadatta fra quelle in magazzino, benché lavori appena fuori dal proprio intervallo.

## Come si prepara {#prepara}

Il procedimento ha quattro passaggi, e il registro dei tamponi lo riporta in testa alla sezione delle ricette.

**Si sceglie la coppia** con il pKa più vicino al pH voluto. Lo scostamento accettabile è di una unità, e mezza unità è meglio.

**Si calcola il rapporto** dall'equazione: $[\mathrm{A^-}]/[\mathrm{HA}] = 10^{\mathrm{pH} - \mathrm{p}K_a}$.

**Si sceglie la concentrazione totale** in base alla quantità di acido o base che il tampone dovrà assorbire. Il modulo sulla capacità dà il criterio.

**Si pesano i due componenti** e si porta a volume.

Per il circuito delle serre, a pH 6,0 con la coppia fosfato, il rapporto vale $10^{6{,}0-7{,}2} = 10^{-1{,}2} = 0{,}063$. Su una concentrazione totale di 0,050 molari, l'idrogenofosfato vale $0{,}050 \times 0{,}063/1{,}063 = 2{,}96\times10^{-3}$ molari e il diidrogenofosfato $4{,}70\times10^{-2}$.

In pratica si pesano, per dieci litri di soluzione, 64,0 grammi di diidrogenofosfato di potassio e 5,2 grammi di idrogenofosfato dipotassico.

## Il controllo e la correzione {#controllo}

Il tampone preparato per pesata va sempre controllato con il pH-metro, e il valore misurato si discosta di solito di qualche centesimo da quello calcolato.

Le ragioni dello scostamento sono tre, e il modulo sui limiti le tratta: i pKa tabulati valgono a forza ionica nulla, i sali contengono acqua di cristallizzazione in quantità variabile, e il pH-metro ha la sua taratura.

La correzione si fa aggiungendo piccole quantità di uno dei due componenti, oppure di acido o base forte, controllando dopo ogni aggiunta. Il registro prescrive di non superare il cinque per cento della concentrazione totale in correzioni, perché oltre quella soglia conviene rifare la preparazione.

Per i tamponi di precisione il laboratorio usa il metodo inverso: si prepara la soluzione del solo componente acido, alla concentrazione totale voluta, e la si porta al pH voluto aggiungendo base forte sotto controllo del pH-metro. Il metodo richiede più tempo e dà il pH esatto senza calcoli.

## Che cosa fare quando la coppia giusta manca {#manca}

Il caso si presenta spesso in una colonia, e il registro elenca quattro vie.

**Miscelare due coppie.** Due coppie con pKa diversi, usate insieme, danno una capacità distribuita su un intervallo più ampio di quello di ciascuna. Il tampone universale che il laboratorio usa per le tarature contiene citrato, fosfato e borato insieme, e copre l'intervallo da 2 a 12 con capacità quasi uniforme.

**Usare un poliprotico.** Un acido con più costanti è equivalente a più coppie, e l'acido citrico, con pKa a 3,13, 4,76 e 6,40, copre da solo quattro unità di pH.

**Sintetizzare la coppia.** È la via che richiede più tempo, e il laboratorio di Pietro Sandri la usa per i composti che l'idroponica richiede e che il magazzino non ha.

**Accettare una capacità minore e correggere più spesso.** È la via che il modulo sulla stima descrive: quando la coppia giusta manca, si usa quella disponibile con controlli ravvicinati.

La scelta fra le quattro dipende dal tempo disponibile e dalla criticità dell'applicazione. Per un esperimento di una giornata si corregge; per un circuito che deve funzionare per anni si sintetizza.

## Il tampone universale {#universale}

Vale la pena di descrivere il tampone universale, perché mostra che cosa accade sommando capacità.

La ricetta che il laboratorio usa contiene, per litro, 0,04 moli di acido citrico, 0,04 di diidrogenofosfato di potassio e 0,04 di acido borico, più idrossido di sodio fino al pH voluto.

Le costanti in gioco sono sei: tre del citrico, a 3,13, 4,76 e 6,40; una del fosfato utilizzabile nell'intervallo, a 7,20; una del borico, a 9,24; e l'ultima del fosfato, a 12,35.

La capacità complessiva è la somma dei contributi delle sei coppie, ciascuno calcolato con la formula di Van Slyke. Il risultato è una capacità che resta fra 0,012 e 0,038 moli al litro per unità di pH su tutto l'intervallo da 3 a 10, cioè entro un fattore tre, contro il fattore di quasi ottocento che una coppia singola, centrata a metà strada, mostra sullo stesso intervallo.

| pH | Capacità calcolata | Coppia dominante |
|---|---|---|
| 3,0 | 0,024 | citrato, prima |
| 4,0 | 0,022 | citrato, prima e seconda |
| 5,0 | 0,027 | citrato, seconda |
| 6,0 | 0,029 | citrato, terza |
| 7,0 | 0,038 | fosfato e citrato |
| 8,0 | 0,018 | fosfato e borato |
| 9,0 | 0,023 | borato |
| 10,0 | 0,012 | borato |

Il tampone universale ha un difetto che ne limita l'uso: contiene molte specie, quindi interferisce con le analisi e con i sistemi biologici più di un tampone a una coppia sola. Il laboratorio lo usa per le tarature e per le prove preliminari, e preferisce la coppia singola per tutto il resto.

## Che cosa va scritto sull'etichetta {#etichetta}

Il registro prescrive sette voci per l'etichetta di ogni tampone preparato, e la prescrizione nasce da un episodio in cui un tampone senza data fu usato dopo otto mesi.

La coppia, con i nomi dei due sali o del sale e dell'acido.

La concentrazione totale della coppia, in moli al litro.

Il pH, con l'indicazione se calcolato o misurato, e la temperatura di misura.

La data di preparazione e quella di scadenza.

Il nome di chi l'ha preparato.

La forza ionica, quando il tampone contiene altri sali.

L'uso previsto, perché un tampone preparato per una taratura e uno preparato per una coltura hanno requisiti di purezza diversi.

## Domande {#esercizi}

::: esercizio Il pH al rapporto uno [base]
Quanto vale il pH di un tampone in cui acido e base coniugata sono alla stessa concentrazione?
>>> soluzione
Vale il pKa dell'acido, perché il logaritmo del rapporto si annulla.
:::

::: esercizio La diluizione [medio]
Perché diluire un tampone dieci volte ne lascia il pH quasi invariato?
>>> soluzione
Perché l'equazione contiene il rapporto fra le due specie, e la diluizione divide entrambe per lo stesso fattore. L'invarianza cade soltanto quando le concentrazioni scendono tanto da avvicinarsi a quelle degli ioni dell'acqua.
:::

::: esercizio La scelta della coppia [medio]
Si deve preparare un tampone a pH 9,0. Quale coppia della tabella conviene, e con quale rapporto?
>>> soluzione
Acido borico e borato, con pKa 9,24. Il rapporto vale $10^{9{,}0-9{,}24} = 10^{-0{,}24} = 0{,}575$, cioè poco più acido della miscela equimolare.
:::

::: esercizio Il tampone delle serre [avanzato]
Calcola le concentrazioni delle due specie per un tampone fosfato 0,050 molari a pH 6,5.
>>> soluzione
Il rapporto vale $10^{6{,}5-7{,}2} = 0{,}200$. Quindi idrogenofosfato $= 0{,}050 \times 0{,}200/1{,}200 = 8{,}32\times10^{-3}$ molari e diidrogenofosfato $= 4{,}17\times10^{-2}$ molari.
:::
