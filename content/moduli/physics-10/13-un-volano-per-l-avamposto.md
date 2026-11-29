---
id: m13
titolo: Un volano per l'avamposto
sottotitolo: Il caso del progetto di un volano per un avamposto abbandonato che la colonia vuole riaprire, dove la velocità massima del bordo, fissata dal materiale, decide fra acciaio e fibra di carbonio, e dove la scelta finale tiene conto di perdite e sicurezza
tipo: caso
livello: applica
minuti: 45
luogo: sito:abbandonato
concetti: volani e accumulo di energia; energia cinetica di rotazione; momento d'inerzia; momenti d'inerzia notevoli; relazione fra grandezze angolari e lineari; posizione e velocità angolare
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafo «Energia di rotazione e rotolamento»; G. Genta, Kinetic Energy Storage (Butterworths, 1985); X. Li, A. Palazzolo, «A review of flywheel energy storage systems: state of the art and opportunities», Journal of Energy Storage 46 (2022), 103576; Engineering ToolBox, «Flywheels: Kinetic Energy», per le tensioni di progetto dei materiali compositi
c-wp: 2*pi/(dayH*3600)*1e5
c-tp: 10400*2*pi/(dayH*3600)
---
## L'avamposto da riaprire {#avamposto}

L'avamposto sulla piana a sud di {{colonia}} fu abbandonato anni fa, quando la sua sorgente si esaurì; ora un nuovo pozzo ha ritrovato l'acqua, e la colonia vuole riaprirlo. L'energia verrà da una turbina eolica, ma il vento della piana arriva a raffiche: la potenza della turbina sale e scende in pochi secondi, e le pompe del pozzo e le apparecchiature del laboratorio chiedono una potenza regolare. Henrik Aalto riceve l'incarico di progettare un accumulo che livelli le raffiche e copra le brevi cadute del vento. Ravi Menon lo affianca e tiene il quaderno del progetto.

## Le richieste {#richieste}

Il consiglio dell'avamposto fissa due richieste. L'accumulo deve fornire 10 kW per almeno cinque minuti quando il vento cade, e deve assorbire e restituire potenza molte volte al giorno senza consumarsi. Cinque minuti a 10 kW sono 3 MJ. Un volano, però, cede soltanto una parte della sua energia, perché sotto una certa velocità il generatore lavora male. Se lo si fa lavorare fra la velocità massima e la metà di quella, l'energia utilizzabile è tre quarti di quella immagazzinata, perché l'energia è proporzionale al quadrato della velocità angolare. Il volano deve quindi contenere circa 4 MJ alla velocità massima.

## Il limite del materiale {#limite}

Il modulo sul volano scoppiato nel relitto ha mostrato che un disco in rotazione è teso dalla forza centripeta che tiene insieme i suoi pezzi, e che la tensione cresce con il quadrato della velocità del bordo. Per un anello sottile la tensione vale $\rho v^2$, e il materiale cede quando questa raggiunge la sua resistenza a trazione $\sigma$. La velocità massima del bordo è quindi

$$ v_\text{max} = \sqrt{\sigma/\rho} , $$

e dipende soltanto dal materiale, a prescindere dalla dimensione del volano. Per un acciaio ad alta resistenza, con $\sigma$ di circa 800 milioni di pascal e densità di 7850 kg/m³, la velocità di rottura del bordo è di circa 320 m/s. Per un composito di fibra di carbonio, con le fibre avvolte lungo la circonferenza, una resistenza di circa 2400 milioni di pascal e una densità di circa 1550 kg/m³, sale a circa 1250 m/s.

Dalla stessa relazione segue l'energia massima per chilogrammo. Per un anello sottile vale $\tfrac12 v_\text{max}^2 = \tfrac12\sigma/\rho$; per altre forme vale $K\sigma/\rho$, con un fattore di forma $K$ che vale circa 0,6 per un disco pieno, circa 0,3 per un disco forato al centro e montato su un albero, e 1 per i dischi di profilo ideale, più spessi al centro, difficili da costruire. L'energia per chilogrammo dipende dal rapporto fra resistenza e densità: il materiale leggero e resistente vince.

## L'opzione d'acciaio {#acciaio}

Henrik non progetta al limite di rottura. Per l'acciaio adotta una tensione di progetto di 300 milioni di pascal, poco più di un terzo della resistenza. Con un disco pieno, l'energia per chilogrammo vale circa $0{,}6 \times 300 \times 10^6/7850 \approx 23$ kJ/kg, e per 4 MJ servono circa 170 kg di acciaio. Un disco di 40 cm di raggio e 4,4 cm di spessore, a circa 7300 giri al minuto, con il bordo a circa 300 m/s, risponde alle richieste. È un oggetto che l'officina della colonia sa costruire, ma il suo contenitore deve fermare frammenti di decine di chilogrammi in caso di rottura.

## L'opzione in composito {#composito}

Per il composito Henrik adotta una tensione di progetto di 750 milioni di pascal, il valore indicato per i compositi di fibra di carbonio e resina, con una densità di 1550 kg/m³. Con un anello sottile, l'energia per chilogrammo vale circa $0{,}5 \times 750 \times 10^6/1550 \approx 240$ kJ/kg, dieci volte quella dell'acciaio. Per 4 MJ bastano circa 17 kg di anello, più un mozzo leggero. Con un raggio di 30 cm e il bordo a circa 700 m/s, l'anello gira a circa 22 000 giri al minuto.

Il composito ha anche un vantaggio di sicurezza. Quando un anello in fibra cede, tende a sfaldarsi in fibre e frammenti piccoli, che il contenitore ferma più facilmente dei grossi pezzi d'acciaio. Il suo svantaggio riguarda la produzione: in colonia mancano le macchine per avvolgere le fibre, e l'anello andrebbe ordinato con la prossima nave.

## Le perdite {#perdite}

Un volano che gira a centinaia di metri al secondo nell'aria perde energia per attrito con l'aria stessa, e la perdita cresce rapidamente con la velocità. Per questo i volani di accumulo girano in un contenitore sotto vuoto, su cuscinetti magnetici o su cuscinetti di precisione. Anche così una parte dell'energia si perde ogni ora, per i residui d'aria, per i cuscinetti e per l'elettronica, e queste perdite a vuoto, secondo le rassegne tecniche, sono il punto debole dei volani rispetto alle batterie al litio, che si scaricano da sole molto più lentamente. L'aria del pianeta, a {{pBar|2}} bar, frena un volano meno dell'aria terrestre, ma il vuoto resta indispensabile.

Ne segue una divisione dei compiti. Il volano è adatto a scambiare molta potenza molte volte al giorno, per secondi o minuti, senza consumarsi: è il caso delle raffiche. Per le ore di calma, una batteria conserva meglio l'energia.

## Il volano gira con il pianeta {#pianeta}

Ravi solleva un dubbio dopo il modulo sul giroscopio: un volano è un giroscopio, e il suo asse tende a restare fisso rispetto alle stelle, mentre il pavimento dell'officina gira con il pianeta. I cuscinetti devono quindi esercitare sul volano un momento che ne faccia girare l'asse insieme al pianeta. Il momento necessario è il prodotto del momento angolare del volano per la velocità angolare con cui l'asse viene trascinato. Il volano d'acciaio, a velocità massima, ha un momento angolare di circa 10 000 kg·m²/s; il pianeta gira a circa {{wp|1}} centomillesimi di radiante al secondo, e il momento richiesto è al massimo di circa {{tp|1}} N·m, un carico trascurabile per i cuscinetti.

La situazione cambia per un volano montato su un veicolo che curva: un carro che gira di novanta gradi in dieci secondi fa ruotare l'asse a circa 0,16 rad/s, e il momento richiesto sale a circa 1600 N·m. I volani per i veicoli si montano per questo su sospensioni cardaniche, o a coppie che girano in versi opposti, in modo che i loro momenti angolari si annullino.

## La decisione {#decisione}

Il progetto finale combina le due cose. Un volano d'acciaio, costruito in colonia, montato in un contenitore sotto vuoto interrato sotto il pavimento dell'officina, livella le raffiche e copre le cadute di pochi minuti; una piccola batteria copre le calme più lunghe. L'anello in composito viene ordinato per il volano successivo, che occuperà meno spazio e richiederà un contenitore più leggero. Ravi chiude il quaderno con l'osservazione che lo ha colpito di più: la quantità di energia che un volano può contenere per chilogrammo è decisa dal materiale, e nessun trucco di forma o di velocità permette di superare quel limite.

## Domande di controllo {#controllo}

::: esercizio La velocità di rottura [base]
Calcola la velocità massima del bordo di un anello di alluminio, con resistenza di 300 milioni di pascal e densità di 2700 kg/m³.
>>> soluzione
$v_\text{max} = \sqrt{3 \times 10^8/2700} \approx 333$ m/s, simile a quella dell'acciaio: l'alluminio è meno resistente, ma anche meno denso.
:::

::: esercizio I giri del disco d'acciaio [medio]
Verifica che un disco pieno d'acciaio di 170 kg e 40 cm di raggio, a 7300 giri al minuto, contiene circa 4 MJ.
>>> soluzione
$I = \tfrac12 \times 170 \times 0{,}16 = 13{,}6$ kg·m²; $\omega = 7300 \times 2\pi/60 \approx 764$ rad/s; $K = \tfrac12 \times 13{,}6 \times 764^2 \approx 4{,}0$ MJ.
:::

::: esercizio La metà della velocità [medio]
Perché un volano che lavora fra la velocità massima e la sua metà può cedere tre quarti dell'energia immagazzinata?
>>> soluzione
A metà della velocità angolare l'energia è un quarto di quella massima, perché è proporzionale al quadrato. La differenza, tre quarti, è l'energia ceduta.
:::
