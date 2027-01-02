---
unit: spiegabilita-e-limiti-4
titolo: Equità e affidabilità dei modelli
sottotitolo: Gruppi diversi, casi mai visti, decisioni che cambiano i dati
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Definizioni incompatibili di equità
Un programma aiuta i giudici a stimare chi commetterà un altro reato. Un giornale lo accusa: fra chi **non** lo ha commesso, un gruppo era stato segnalato quasi il doppio dell'altro. L'azienda risponde: fra i segnalati, la quota di chi lo ha commesso è uguale nei due gruppi. Controlli i numeri, e sono esatti tutti e due. Il programma è giusto o ingiusto?
:::

Finora abbiamo cercato di capire un modello e di metterlo in difficoltà. Resta la domanda che viene prima: per questa decisione, su queste persone, conviene usarlo?

## L'idea in parole {#idea}

::: idea La mappa di una città che cambia
Una mappa del $2010$ è ancora utile. Va bene in centro, e sbaglia nei quartieri nuovi. Tace quando la stai usando fuori dal suo bordo, perché dove finisce il foglio qualcuno ha disegnato strade verosimili. E se il comune la usa per decidere dove mettere gli autobus, le case nasceranno lungo quelle linee, e la mappa sembrerà aver avuto ragione.
:::

Tre avvertenze in una: un modello è buono **dove** ha visto dati, risponde anche dove non ne ha visti, e può **produrre** il mondo che dice di descrivere.

L'analogia ha due limiti.

- Una mappa sbagliata fa perdere tempo a chi la usa. Un modello sbagliato spesso fa pagare qualcun altro.
- Una mappa si guarda con i propri occhi. Un numero su uno schermo sembra già una conclusione.

## L'esperimento guidato {#esperimento}

Due gruppi di persone. Nel gruppo A il fatto da prevedere riguarda il $25\%$, nel gruppo B il $43\%$. Il punteggio è perfetto: fra tutte le persone a cui dà $0{,}4$, in **entrambi** i gruppi, il fatto accade davvero $40$ volte su $100$. Si sceglie chi supera $0{,}4$.

::: previsione Frequenze diverse e falsi positivi
Fra le persone in cui il fatto **non** accadrà, quante vengono scelte per errore nei due gruppi?
( ) La stessa quota: il punteggio è perfetto e la soglia è unica.
( ) Nessuna.
(x) $11\%$ in A e $42\%$ in B.
( ) $42\%$ in A e $11\%$ in B.
>>> esito
In B molte più persone stanno vicino alla soglia, anche fra quelle a cui poi non succederà nulla. Nessun difetto del punteggio, nessuna cattiva intenzione: è aritmetica.
:::

::: laboratorio lente
{"vista":"soglie"}
---
Usa i pulsanti per pareggiare una riga alla volta. Ogni volta che una riga diventa uguale nei due gruppi, quali altre si allontanano? Che soglia serve in B per avere gli stessi falsi allarmi di A?
:::

Per pareggiare i falsi allarmi serve $0{,}59$ in B: due persone con lo **stesso** rischio, $0{,}5$, verrebbero trattate in modo diverso secondo il gruppo. Qualcosa si perde sempre.

## Il formalismo {#formalismo}

::: lettura Una soglia, due folle
{"w":424,"h":222,"items":[{"t":"poly","pts":[[174.8,96],[174.8,64.6],[180.1,67.3],[185.4,69.9],[190.6,72.4],[195.9,74.7],[201.2,76.9],[206.5,79.0],[211.8,80.9],[217.0,82.6],[222.3,84.3],[227.6,85.8],[232.9,87.1],[238.2,88.4],[243.4,89.5],[248.7,90.5],[254.0,91.3],[259.3,92.1],[264.6,92.8],[269.8,93.4],[275.1,93.9],[280.4,94.3],[285.7,94.6],[291.0,94.9],[296.2,95.2],[301.5,95.4],[306.8,95.5],[312.1,95.7],[317.4,95.8],[322.6,95.8],[327.9,95.9],[333.2,95.9],[338.5,96.0],[343.8,96.0],[349.0,96.0],[354.3,96.0],[359.6,96.0],[364.9,96.0],[370.2,96.0],[375.4,96.0],[380.7,96.0],[386.0,96.0],[386,96]],"close":true,"fill":true,"c":"force3","parte":"a"},{"t":"poly","pts":[[174.8,96],[174.8,77.2],[180.1,79.2],[185.4,81.1],[190.6,82.9],[195.9,84.5],[201.2,86.0],[206.5,87.3],[211.8,88.5],[217.0,89.6],[222.3,90.5],[227.6,91.4],[232.9,92.1],[238.2,92.8],[243.4,93.4],[248.7,93.8],[254.0,94.2],[259.3,94.6],[264.6,94.9],[269.8,95.1],[275.1,95.3],[280.4,95.5],[285.7,95.6],[291.0,95.7],[296.2,95.8],[301.5,95.9],[306.8,95.9],[312.1,95.9],[317.4,96.0],[322.6,96.0],[327.9,96.0],[333.2,96.0],[338.5,96.0],[343.8,96.0],[349.0,96.0],[354.3,96.0],[359.6,96.0],[364.9,96.0],[370.2,96.0],[375.4,96.0],[380.7,96.0],[386.0,96.0],[386,96]],"close":true,"fill":true,"c":"force2","parte":"f"},{"t":"poly","pts":[[34.0,96.0],[39.9,80.6],[45.7,67.6],[51.6,57.0],[57.5,48.4],[63.3,41.6],[69.2,36.5],[75.1,32.8],[80.9,30.3],[86.8,28.9],[92.7,28.5],[98.5,28.9],[104.4,29.9],[110.3,31.6],[116.1,33.7],[122.0,36.2],[127.9,39.0],[133.7,42.0],[139.6,45.2],[145.5,48.4],[151.3,51.8],[157.2,55.1],[163.1,58.3],[168.9,61.5],[174.8,64.6],[180.7,67.6],[186.5,70.5],[192.4,73.2],[198.3,75.7],[204.1,78.1],[210.0,80.2],[215.9,82.3],[221.7,84.1],[227.6,85.8],[233.5,87.3],[239.3,88.6],[245.2,89.8],[251.1,90.9],[256.9,91.8],[262.8,92.6],[268.7,93.2],[274.5,93.8],[280.4,94.3],[286.3,94.7],[292.1,95.0],[298.0,95.3],[303.9,95.5],[309.7,95.6],[315.6,95.7],[321.5,95.8],[327.3,95.9],[333.2,95.9],[339.1,96.0],[344.9,96.0],[350.8,96.0],[356.7,96.0],[362.5,96.0],[368.4,96.0],[374.3,96.0],[380.1,96.0],[386.0,96.0]],"c":"ax","w":2.4},{"t":"line","p":[34,96,386,96],"c":"ax","w":1.6},{"t":"line","p":[174.8,96,174.8,26.4],"c":"accent","w":2.8},{"t":"text","p":[16,92],"s":"A","size":17,"c":"ax"},{"t":"poly","pts":[[174.8,190],[174.8,140.2],[180.1,140.3],[185.4,140.7],[190.6,141.3],[195.9,142.0],[201.2,143.0],[206.5,144.1],[211.8,145.5],[217.0,146.9],[222.3,148.6],[227.6,150.3],[232.9,152.2],[238.2,154.1],[243.4,156.1],[248.7,158.2],[254.0,160.3],[259.3,162.5],[264.6,164.6],[269.8,166.8],[275.1,168.9],[280.4,170.9],[285.7,173.0],[291.0,174.9],[296.2,176.7],[301.5,178.5],[306.8,180.1],[312.1,181.7],[317.4,183.1],[322.6,184.4],[327.9,185.5],[333.2,186.5],[338.5,187.3],[343.8,188.1],[349.0,188.7],[354.3,189.1],[359.6,189.5],[364.9,189.7],[370.2,189.9],[375.4,190.0],[380.7,190.0],[386.0,190.0],[386,190]],"close":true,"fill":true,"c":"force3","parte":"b"},{"t":"poly","pts":[[174.8,190],[174.8,160.1],[180.1,161.0],[185.4,161.9],[190.6,162.9],[195.9,164.1],[201.2,165.3],[206.5,166.6],[211.8,168.0],[217.0,169.3],[222.3,170.7],[227.6,172.1],[232.9,173.5],[238.2,174.9],[243.4,176.3],[248.7,177.6],[254.0,178.9],[259.3,180.1],[264.6,181.2],[269.8,182.3],[275.1,183.3],[280.4,184.3],[285.7,185.1],[291.0,185.9],[296.2,186.6],[301.5,187.2],[306.8,187.8],[312.1,188.3],[317.4,188.7],[322.6,189.0],[327.9,189.3],[333.2,189.5],[338.5,189.6],[343.8,189.8],[349.0,189.9],[354.3,189.9],[359.6,190.0],[364.9,190.0],[370.2,190.0],[375.4,190.0],[380.7,190.0],[386.0,190.0],[386,190]],"close":true,"fill":true,"c":"force2","parte":"f"},{"t":"poly","pts":[[34.0,190.0],[39.9,189.6],[45.7,188.6],[51.6,186.9],[57.5,184.8],[63.3,182.3],[69.2,179.5],[75.1,176.5],[80.9,173.3],[86.8,170.1],[92.7,166.9],[98.5,163.6],[104.4,160.5],[110.3,157.5],[116.1,154.7],[122.0,152.0],[127.9,149.6],[133.7,147.4],[139.6,145.5],[145.5,143.9],[151.3,142.6],[157.2,141.6],[163.1,140.8],[168.9,140.4],[174.8,140.2],[180.7,140.4],[186.5,140.8],[192.4,141.5],[198.3,142.4],[204.1,143.6],[210.0,145.0],[215.9,146.6],[221.7,148.4],[227.6,150.3],[233.5,152.4],[239.3,154.6],[245.2,156.8],[251.1,159.2],[256.9,161.5],[262.8,163.9],[268.7,166.3],[274.5,168.6],[280.4,170.9],[286.3,173.2],[292.1,175.3],[298.0,177.3],[303.9,179.2],[309.7,181.0],[315.6,182.6],[321.5,184.1],[327.3,185.4],[333.2,186.5],[339.1,187.4],[344.9,188.2],[350.8,188.8],[356.7,189.3],[362.5,189.6],[368.4,189.8],[374.3,190.0],[380.1,190.0],[386.0,190.0]],"c":"ax","w":2.4},{"t":"line","p":[34,190,386,190],"c":"ax","w":1.6},{"t":"line","p":[174.8,190,174.8,120.4],"c":"accent","w":2.8},{"t":"text","p":[16,186],"s":"B","size":17,"c":"ax"},{"t":"text","p":[182,24],"s":"soglia 0,4","size":14.5,"c":"accent","a":"start"},{"t":"text","p":[290,64],"s":"scelti: 16%","size":15,"c":"force3","a":"start","parte":"a"},{"t":"text","p":[312,140],"s":"scelti: 54%","size":15,"c":"force3","a":"start","parte":"b"},{"t":"text","p":[212,212],"s":"in azzurro chi viene scelto per errore","size":14.5,"c":"force2","parte":"f"}]}
---
La somma delle due zone colorate è la quota di persone scelte. La parte azzurra è fatta di persone a cui il fatto non accadrà.
[a] scelti in A : pochi oltre la soglia, perché il fatto è più raro
[b] scelti in B : la folla è spostata verso destra, e molti la superano
[f] scelti per errore : in B sono di più in assoluto e in proporzione a chi non avrebbe dovuto esserci
:::

**Tre idee di giustizia**, tutte ragionevoli.

- **Il numero vuol dire la stessa cosa** in ogni gruppo: $0{,}4$ è sempre $40$ su $100$.
- **Gli errori sono divisi alla pari**: stessi falsi allarmi, stessi casi mancati.
- **La stessa quota di scelti** in ogni gruppo.

::: legge Incompatibilità dei criteri di equità
Se la frequenza $p$ del fatto è diversa nei due gruppi e il punteggio sbaglia qualche volta, precisione $V$, quota di fatti trovati $T$ e falsi allarmi $F$ non possono essere uguali tutti e tre, perché in ogni gruppo

$$F=\frac p{1-p}\cdot\frac{1-V}V\cdot T.$$
:::

Quale delle tre conta di più è una domanda per chi subisce la decisione, per chi la prende e per la legge. La matematica mostra il prezzo di ogni scelta.

**Fuori dal bordo.** Una rete che distingue dieci cifre dà sempre una delle dieci. A mille immagini di puro rumore la rete del laboratorio risponde con sicurezza media dell'$83\%$, e su $528$ supera il $90\%$. A un foglio tutto acceso dice «sette», sicura al $100\%$. La sicurezza confronta le dieci cifre fra loro, e «nessuna di queste» manca dall'elenco.

**Che cosa chiedere prima di usarlo.**

- **Su chi è stato provato?** Luoghi, anni, gruppi, strumenti: vanno scritti in una scheda che accompagna il modello.
- **Che cosa misura davvero l'etichetta?** Un arresto è meno di un reato, una spesa medica è altro dalla salute.
- **Che cosa fa quando è incerto?** Deve potersi astenere, e passare il caso a una persona che abbia tempo e potere di decidere altrimenti.
- **Chi può contestarlo, e chi ne risponde?**
- **E dopo?** Il mondo cambia: le prestazioni vanno misurate ogni mese, su casi nuovi.

::: approfondimento Dibattito sul programma COMPAS
Il programma dell'inizio è esistito. Nel $2016$ una redazione raccolse i punteggi di migliaia di imputati in una contea della Florida, e trovò che fra chi non era stato arrestato di nuovo i neri erano stati segnalati quasi il doppio delle volte dei bianchi. L'azienda mostrò che a parità di punteggio la quota dei nuovi arresti era simile. Nei mesi seguenti più gruppi di studiosi dimostrarono, ciascuno per conto proprio, che le due proprietà sono incompatibili quando le frequenze di partenza sono diverse. E le frequenze, a loro volta, contavano gli arresti, che dipendono anche da dove la polizia va a guardare. Nell'Unione europea una legge del $2024$ divide gli usi di questi sistemi per rischio: alcuni sono vietati, altri permessi con obblighi precisi.
:::

## Le dimostrazioni {#dimostrazione}

**L'identità.** In un gruppo di $N$ persone il fatto riguarda $Np$. I trovati sono $NpT$, i falsi allarmi $N(1-p)F$. La precisione è $V=\tfrac{pT}{pT+(1-p)F}$, da cui $\tfrac{1-V}V=\tfrac{(1-p)F}{pT}$, e quindi la formula. $\square$

**L'incompatibilità.** Se $V$, $T$ e $F$ sono uguali nei due gruppi, con $T\ne0$ e $V<1$, allora $\tfrac p{1-p}$ è uguale, e quindi $p$. Con $p$ diversi restano due casi: $V=1$, cioè nessun falso allarme, oppure $T=0$, cioè nessuno trovato. Solo un oracolo o un sistema inutile evitano la scelta. $\square$

**Perché il rumore riceve sicurezza.** La softmax dipende solo dalle differenze fra i punteggi: $\tfrac{p_a}{p_b}=e^{z_a-z_b}$. Una rete con pezzi rettilinei, lontano dai dati, è lineare lungo ogni direzione: allontanandosi di $t$ le differenze crescono in proporzione a $t$, e la probabilità più alta tende a $1$. Più un caso è lontano da tutto ciò che si è visto, più la rete può esserne sicura. $\square$

## Esempi svolti {#esempi}

::: esempio Falsi positivi a parità di precisione
Un sistema ha precisione $0{,}6$ e trova il $60\%$ dei fatti in entrambi i gruppi. Il fatto riguarda il $25\%$ in A e il $43\%$ in B. Quanti falsi allarmi ci sono?

**In A.** $\tfrac{0{,}25}{0{,}75}\cdot\tfrac{0{,}4}{0{,}6}\cdot0{,}6\approx 0{,}133$.

**In B.** $\tfrac{0{,}43}{0{,}57}\cdot\tfrac{0{,}4}{0{,}6}\cdot0{,}6\approx 0{,}302$.

**La lettura.** Due volte e un quarto di più, senza che nessuno abbia truccato nulla. L'azienda cita il $60\%$, il giornale il $13\%$ contro il $30\%$.
:::

::: esempio Previsione con astensione
Un modello è sicuro su $800$ casi di $1000$, e lì ne indovina il $99\%$. Sugli altri $200$ ne indovina il $70\%$. Una persona, con calma, ne indovinerebbe il $95\%$. Quanto si guadagna passandole i casi incerti?

**Il modello da solo.** $0{,}8\cdot0{,}99+0{,}2\cdot0{,}70=93{,}2\%$.

**Insieme.** $0{,}8\cdot0{,}99+0{,}2\cdot0{,}95=98{,}2\%$.

**La lettura.** Meglio di entrambi, purché la persona guardi davvero. Con la risposta del modello già sullo schermo e dieci secondi a caso, molti la confermano e basta.
:::

::: esempio Immagini estranee e documenti
In un ufficio il $5\%$ delle immagini che arrivano al lettore di cifre è rumore: macchie, bordi di foglio. La rete supera $0{,}9$ di sicurezza sull'$86\%$ delle cifre vere e sul $53\%$ del rumore. Fra le risposte accettate, quante sono rumore? Basta alzare la soglia?

**Il conto.** $\tfrac{0{,}05\cdot0{,}53}{0{,}05\cdot0{,}53+0{,}95\cdot0{,}86}\approx 3{,}1\%$.

**La lettura.** Una risposta accettata su trenta è inventata. Alzare la soglia scarta anche cifre buone, e parte del rumore supera qualunque soglia. Serve un controllo diverso, che chieda se l'immagine somiglia a quelle dell'addestramento.
:::

```python Guardare dove si è già guardato
from random import Random

def pattuglia(regola, seme, giorni=2000):
    r = Random(seme)
    trovati, visite = [6, 4], [60, 40]
    primo = 0
    for _ in range(giorni):
        if regola == "dove ce ne sono di più":
            q = [trovati[0] >= trovati[1], trovati[0] < trovati[1]]
        elif regola == "in proporzione":
            q = trovati
        else:
            q = [a / b for a, b in zip(trovati, visite)]
        k = 0 if r.random() * sum(q) < q[0] else 1
        primo += k == 0
        visite[k] += 1
        trovati[k] += r.random() < 0.1
    return round(100 * primo / giorni)

for regola in ("dove ce ne sono di più", "in proporzione", "trovati per visita"):
    print(f"{regola:24}", [pattuglia(regola, k) for k in range(8)])
>>> uscita
dove ce ne sono di più   [100, 100, 100, 100, 100, 100, 100, 100]
in proporzione           [46, 60, 73, 51, 50, 64, 54, 66]
trovati per visita       [45, 51, 53, 51, 47, 55, 49, 51]
```

Due quartieri identici, con un reato visibile ogni dieci visite. Per ogni regola, la percentuale di giorni passati nel primo in otto simulazioni. I dati raccolti confermano la scelta da cui sono nati, finché qualcuno divide per il numero di visite.

## Gli errori tipici {#errori}

::: errore Esclusione della variabile sensibile
Cancellare sesso o origine dai dati lascia le altre misure che li rivelano: quartiere, scuola, nome, orari. E senza quella colonna nessuno può più controllare se i gruppi sono trattati in modo diverso.
:::

::: errore Supervisione umana solo formale
Vale se quella persona ha tempo, informazioni diverse da quelle del modello e il potere di dire no. Se deve giustificarsi soltanto quando lo contraddice, la decisione è già del modello.
:::

::: errore Confronto con un ideale irrealizzabile
Un modello con difetti può essere peggiore o migliore di ciò che sostituisce: giudici stanchi, regole antiquate, il caso. La domanda utile è rispetto a che cosa, per chi, e con quale rimedio quando sbaglia.
:::

## Esercizi {#esercizi}

::: esercizio Verifica della calibrazione in una fascia [base]
Un modello dà rischio fra $0{,}6$ e $0{,}8$ a $250$ persone, e il fatto accade a $130$. Fra $0{,}1$ e $0{,}3$ stanno $400$ persone, e accade a $84$. È calibrato nelle due fasce? Che cosa rischia chi si fida del primo numero?
>>> soluzione
**La fascia alta.** $\tfrac{130}{250}=52\%$, contro il $70\%$ promesso: troppo allarmista.
---
**La fascia bassa.** $\tfrac{84}{400}=21\%$, in linea con $20\%$.
---
**Il rischio** è intervenire su persone per le quali metà degli allarmi è ingiustificata.
:::

::: esercizio Falsi positivi in due scuole [base]
In due scuole un sistema segnala chi rischia di abbandonare. Precisione $0{,}5$ e quota di trovati $0{,}8$ in entrambe. Nella prima abbandona il $10\%$, nella seconda il $30\%$. Quanti studenti che non avrebbero abbandonato vengono segnalati, in percentuale? Se la segnalazione porta un aiuto, è un danno?
>>> soluzione
**La prima.** $\tfrac{0{,}1}{0{,}9}\cdot1\cdot0{,}8\approx 8{,}9\%$. **La seconda.** $\tfrac{0{,}3}{0{,}7}\cdot0{,}8\approx 34{,}3\%$.
---
**Dipende da che cosa segue.** Un colloquio in più è un falso allarme che costa poco. Un'etichetta che riduce le aspettative degli insegnanti costa molto. Il confronto fra errori va fatto sulle conseguenze.
:::

::: esercizio Degrado annuale di un modello [medio]
Un modello indovina il $92\%$ dei casi. Ogni mese il $2\%$ dei casi cambia natura, e su quelli indovina il $50\%$. Dopo quanti mesi scende sotto l'$85\%$, se nessuno interviene? Quanti casi nuovi etichettati al mese servono per accorgersi di un calo di $5$ punti?
>>> soluzione
**Il calo.** Dopo $m$ mesi i casi cambiati sono $1-0{,}98^m$ e l'accuratezza $0{,}92-0{,}42(1-0{,}98^m)$. Scende sotto $0{,}85$ quando $1-0{,}98^m>\tfrac{0{,}07}{0{,}42}=\tfrac16$, cioè $m>\tfrac{\ln(5/6)}{\ln0{,}98}\approx 9{,}02$: al decimo mese.
---
**I casi.** L'errore di una quota è circa $\sqrt{\tfrac{0{,}92\cdot0{,}08}n}$. Perché $5$ punti valgano due errori serve $n\approx\tfrac{0{,}0736}{0{,}025^2}\approx 118$.
:::

::: esercizio Retroazione fra previsione e dati [medio]
Due quartieri hanno lo stesso tasso di reati visibili per visita. Nel registro ce ne sono $60$ e $40$, e il giorno dopo le visite si dividono in proporzione al registro. Quanti reati ci si aspetta di aggiungere a ognuno con $1000$ visite e un reato ogni dieci? Come diventa la proporzione? Che cosa bisogna registrare per uscirne?
>>> soluzione
**Aggiunti.** $600$ visite e $60$ reati, $400$ visite e $40$ reati. Il registro diventa $120$ e $80$.
---
**La proporzione** resta $60\%$: i dati nuovi, per quanti siano, ripetono la situazione iniziale e sembrano confermarla.
---
**Per uscirne** si registrano le visite, e si confronta il numero di reati **per visita**: $0{,}1$ e $0{,}1$.
:::

::: esercizio Criteri compatibili e incompatibili [avanzato]
Con frequenze $p_A\ne p_B$, supponi di scegliere una regola con stesse quote di trovati $T$ e di falsi allarmi $F$ nei due gruppi. Scrivi la precisione in funzione di $p$ e mostra che cresce con $p$. Calcolala per $T=0{,}7$, $F=0{,}2$, $p_A=0{,}25$, $p_B=0{,}43$. Che cosa significa per una persona scelta nel gruppo A?
>>> soluzione
**La precisione.** $V=\tfrac{pT}{pT+(1-p)F}=\tfrac1{1+\frac{1-p}p\cdot\frac FT}$. Al crescere di $p$ il termine $\tfrac{1-p}p$ cala, quindi $V$ cresce.
---
**I numeri.** $V_A=\tfrac{0{,}175}{0{,}175+0{,}15}\approx 0{,}54$; $V_B=\tfrac{0{,}301}{0{,}301+0{,}114}\approx 0{,}73$.
---
**Per chi è scelto in A** la segnalazione vale meno: quasi una su due è sbagliata, contro una su quattro in B. Gli errori divisi alla pari hanno reso il segnale diverso.
:::

## Hai capito? {#domande}

::: domanda Impossibilità di tre garanzie simultanee
Due gruppi hanno frequenze diverse del fatto. Un fornitore promette stessa precisione, stessi falsi allarmi e stessa quota di trovati. Che cosa pensi?
( ) Che servono più dati. | Più dati migliorano il modello, e l'identità resta.
(x) Che la promessa è impossibile, a meno di un sistema che non sbaglia mai. | Con frequenze diverse almeno una delle tre deve cambiare.
( ) Che ha un modello molto avanzato. | La formula vale per qualunque modello.
:::

::: domanda Ingresso estraneo al dominio
Un modello addestrato su toraci umani riceve per sbaglio la lastra di un gatto, e risponde «polmonite, $97\%$». Che cosa indica quel $97\%$?
( ) Che il gatto quasi certamente è malato. | Il modello non ha mai visto un gatto.
( ) Che il modello è mal calibrato sui pazienti. | Potrebbe essere calibratissimo su di loro.
(x) Che, dovendo scegliere fra le sue voci, quella vince di molto. | Il numero confronta le voci fra loro, e tace sul fatto che il caso sia estraneo.
:::

::: domanda Dati selezionati dalle decisioni passate
Una banca addestra il modello solo sui clienti a cui ha già concesso un prestito. Quale problema nasce?
(x) Di chi fu rifiutato non sa nulla, e continuerà a non sapere se il rifiuto era giusto. | La scelta di ieri decide quali dati esisteranno domani.
( ) Nessuno: sono i dati più affidabili. | Sono affidabili su chi è stato accettato.
( ) I dati sono troppo pochi. | Può averne milioni, e il problema resta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con frequenze diverse nei gruppi, precisione, falsi allarmi e fatti trovati si pareggiano due alla volta, mai tutti insieme.
- Quale uguaglianza scegliere è una decisione delle persone, e va resa pubblica.
- Un modello risponde anche fuori dal suo bordo, e lì la sicurezza che dichiara vale poco.
- Una decisione automatica può creare i dati che la confermano.
- Prima di usarlo: su chi è stato provato, che cosa misura, quando si astiene, chi può contestarlo.
:::

**Prima di questa lezione**: [Esempi avversari](unit:spiegabilita-e-limiti-3); [Scelta della soglia e curva ROC](unit:classificazione-3).

**Dopo questa lezione**: [Progettazione dei test e copertura](unit:test-versioni-e-progettazione-1); [Classificazione bayesiana e soglie di decisione](unit:probabilita-e-teorema-di-bayes-4).

**Per approfondire**: A. Chouldechova, «Fair prediction with disparate impact», 2017; J. Kleinberg, S. Mullainathan, M. Raghavan, «Inherent Trade-Offs in the Fair Determination of Risk Scores», 2017; M. Mitchell e altri, «Model Cards for Model Reporting», 2019; S. Barocas, M. Hardt, A. Narayanan, *Fairness and Machine Learning*.
