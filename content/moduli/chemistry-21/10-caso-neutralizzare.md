---
id: m10
titolo: Calcare, calce o soda
sottotitolo: Come neutralizzare l'acqua della miniera abbandonata con i vincoli della colonia
tipo: caso
livello: applica
minuti: 40
luogo: sito:miniera-abbandonata
concetti: neutralizzazione e stechiometria; acidi e basi forti; basi deboli e costante di basicità; equilibri dei carbonati e precipitazione del calcare; sali che cambiano il pH; neutralità
fonti: Libro della galassia, capitoli «Acidi, basi e pH» e «Stechiometria e reagente limitante»; U.S. Environmental Protection Agency, Abandoned mine drainage, schede tecniche sui sistemi di trattamento attivo e passivo; masse molari da tabelle IUPAC
c-qf: 2.0
c-acid: 0.006
c-nh: acid*qf*3600
c-nd: nh*dayH
c-mcc: nd/2*100.09/1000
c-mcc2: 2*mcc
c-mco: nd/2*56.08/1000
c-mch: nd/2*74.09/1000
c-mna: nd*40.00/1000
c-myr: mcc2*year/(dayH/24)/1000
---
## Il problema {#problema}

La miniera abbandonata a nord di {{colonia}} fu chiusa quando il filone di rame si esaurì. Le sue gallerie si sono riempite d'acqua, e da una frattura nella roccia esce da allora un flusso costante, circa {{qf|1}} litri al secondo, che finisce nel torrente da cui la colonia prende una parte della sua acqua per le serre. L'acqua della frattura ha un pH di 2,6 e contiene acido solforico, ferro e alluminio. Davide Orsini deve progettare un impianto che la neutralizzi prima che raggiunga il torrente.

I vincoli sono quelli di una colonia lontana dalla Terra. I reagenti importati costano molto e arrivano poche volte all'anno. L'impianto deve funzionare con poca manutenzione, perché la squadra tecnica è piccola. Lo scarico deve rispettare il regolamento della colonia, che chiede un pH fra 6 e 9 misurato a 25 gradi e vieta di scaricare fanghi nel torrente.

## Quanta base serve {#quantita}

Il primo passo è misurare l'acidità totale. Il pH dice quanto ione ossonio libero c'è nell'acqua, circa $2{,}5 \times 10^{-3}$ moli per litro a pH 2,6, ma una parte dell'acidità è nascosta negli ioni ferro e alluminio, che rilasciano protoni quando il pH sale e i loro idrossidi precipitano. Per misurare tutta l'acidità Hana Rautio titola un campione con una base fino a pH 8,3, e trova che servono {{acid|3}} moli di base per litro: più del doppio di quanto suggeriva il pH.

Con la portata della frattura, la quantità di acido da neutralizzare è di circa {{nh|0}} moli all'ora, e in un giorno del pianeta, lungo circa {{dayH|1}} ore, di circa {{nd|0}} moli. Ogni base neutralizza un numero preciso di protoni per mole, e da qui si ricava la massa di reagente necessaria.

| Reagente | Reazione con l'acido | Massa per giorno del pianeta |
|---|---|---|
| Calcare, $\mathrm{CaCO_3}$ | $\mathrm{CaCO_3} + 2\,\mathrm{H_3O^+} \rightarrow \mathrm{Ca^{2+}} + \mathrm{CO_2} + 3\,\mathrm{H_2O}$ | circa {{mcc|0}} kg |
| Calce viva, $\mathrm{CaO}$ | $\mathrm{CaO} + 2\,\mathrm{H_3O^+} \rightarrow \mathrm{Ca^{2+}} + 3\,\mathrm{H_2O}$ | circa {{mco|0}} kg |
| Calce spenta, $\mathrm{Ca(OH)_2}$ | $\mathrm{Ca(OH)_2} + 2\,\mathrm{H_3O^+} \rightarrow \mathrm{Ca^{2+}} + 4\,\mathrm{H_2O}$ | circa {{mch|0}} kg |
| Soda caustica, $\mathrm{NaOH}$ | $\mathrm{NaOH} + \mathrm{H_3O^+} \rightarrow \mathrm{Na^+} + 2\,\mathrm{H_2O}$ | circa {{mna|0}} kg |

Le masse sono quelle teoriche, calcolate supponendo che tutta la base reagisca. Le differenze dipendono dalle masse molari e dal numero di protoni che ogni unità di formula neutralizza: il calcare e le due forme di calce ne neutralizzano due, la soda uno solo.

## Tre soluzioni a confronto {#soluzioni}

**Il calcare.** È la base più economica e più sicura: si trova sul pianeta, è poco corrosiva e si maneggia senza protezioni particolari. Ha una proprietà preziosa per un impianto con poca sorveglianza, perché è incapace di rendere l'acqua troppo basica. Il carbonato di calcio si scioglie nell'acqua acida e si ferma quando l'acqua si avvicina alla neutralità, perché a quel punto lo ione carbonato si forma e si consuma in equilibrio con l'anidride carbonica prodotta. Il calcare ha però due difetti. Reagisce lentamente, perché la reazione avviene sulla superficie dei granuli. Inoltre, nell'acqua ricca di solfato e di ferro, i granuli si ricoprono di uno strato di gesso e di idrossido di ferro che li isola dall'acqua: gli ingegneri parlano di armatura del calcare. Nella pratica serve spesso il doppio della quantità teorica, cioè circa {{mcc2|0}} chilogrammi per giorno del pianeta.

**La calce.** Reagisce in pochi secondi e funziona anche con acque molto acide. Il suo difetto principale è l'eccesso: una sospensione satura di idrossido di calcio ha pH superiore a 12 a temperatura ambiente, e un dosaggio sbagliato renderebbe lo scarico molto basico. Serve quindi un sistema di controllo, con un pH-metro e una pompa dosatrice. La calce viva, inoltre, reagisce con l'acqua liberando molto calore e va maneggiata con occhiali e guanti. La neutralizzazione con calce produce un fango di idrossidi di ferro e alluminio e di gesso, che va raccolto in vasche di decantazione.

**La soda caustica.** È la più semplice da dosare, perché è molto solubile e si usa come soluzione. Produce meno fango, dato che il solfato di sodio resta sciolto. È però la più costosa per mole di acido neutralizzato, è molto corrosiva, e lascia nell'acqua tutto il sodio aggiunto: un'acqua ricca di sodio è inadatta all'irrigazione delle serre, perché il sodio danneggia la struttura del suolo e le radici.

## La scelta di Davide {#scelta}

Davide propone un impianto in due stadi. Il primo è un canale riempito di ghiaia calcarea, nel quale l'acqua scorre lentamente e sale fino a un pH vicino a 6: fa la maggior parte del lavoro senza energia e senza rischio di eccesso. Per limitare l'armatura, il canale viene coperto e mantenuto pieno d'acqua, in modo che il ferro resti nella forma ridotta, che precipita meno sui granuli. Il secondo stadio è una piccola vasca con dosaggio di calce, comandata da un pH-metro, che porta l'acqua fra 7 e 8 e fa precipitare il ferro e l'alluminio residui in una vasca di decantazione.

Resta una questione di provenienza. Il calcare più puro della zona è il travertino delle terrazze di Qualer, ma la colonia ha deciso di proteggere le terrazze come luogo raro. Selin Arıkan indica un affioramento di calcare più scuro a qualche chilometro, meno puro ma sufficiente. A conti fatti, con il fattore due dovuto all'armatura, il primo stadio consuma in un anno del pianeta circa {{myr|0}} tonnellate di calcare: una quantità che l'affioramento può fornire per decenni.

## Domande per discutere {#discussione}

1. Perché la misura del pH non basta a decidere quanta base serve, e serve una titolazione?
2. Il regolamento chiede un pH fra 6 e 9 misurato a 25 gradi. Che pH avrebbe lo scarico a {{Tc|0}} gradi, se a 25 gradi vale 7,5? Che cosa conviene scrivere nel regolamento?
3. Quale delle tre soluzioni sceglieresti se la colonia avesse un solo tecnico e nessun pH-metro di riserva?

## Domande di controllo {#controllo}

::: esercizio La massa di calcare [base]
Verifica la massa teorica di calcare per giorno del pianeta, partendo da {{nd|0}} moli di acido e dalla massa molare del carbonato di calcio, 100,09 g/mol.
>>> soluzione
Ogni mole di carbonato di calcio neutralizza due moli di ione ossonio, quindi servono $\frac{1}{2} \times {{nd|0}}$ moli di carbonato, cioè circa ${{mcc|0}}$ kg.
:::

::: esercizio Il calcare non esagera [medio]
Spiega perché un canale di ghiaia calcarea non può portare lo scarico a pH 12, mentre una sovradose di calce sì.
>>> soluzione
Il carbonato di calcio è una base debole e poco solubile: man mano che l'acqua si neutralizza, la sua dissoluzione rallenta e si ferma vicino alla neutralità, in equilibrio con l'anidride carbonica che la reazione stessa produce. L'idrossido di calcio è una base forte e libera ioni idrossido finché si scioglie: una sua sospensione satura ha pH superiore a 12.
:::

::: esercizio Il sodio nelle serre [base]
Perché la soda caustica, pur producendo meno fango, è la scelta peggiore per un'acqua destinata alle serre?
>>> soluzione
Lascia nell'acqua una mole di sodio per ogni mole di acido neutralizzata, e il sodio in eccesso danneggia la struttura del suolo e le radici delle piante.
:::
