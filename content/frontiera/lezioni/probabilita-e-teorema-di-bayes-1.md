---
unit: probabilita-e-teorema-di-bayes-1
titolo: Probabilità condizionata e teorema di Bayes
sottotitolo: Un esame quasi perfetto, una malattia rara e una fiducia da ricalcolare
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Probabilità di malattia dopo un esame positivo
Una malattia colpisce una persona su cento. L'esame per scoprirla riconosce novanta malati su cento, e sbaglia con cinque sani su cento, dichiarandoli positivi. Una persona scelta a caso fa l'esame e risulta positiva. Quanto è probabile che sia malata?
:::

Molti rispondono novanta per cento, e la risposta giusta è circa quindici. La differenza nasce da una domanda scambiata con un'altra. Sapere quanti malati risultano positivi è una cosa; sapere quanti positivi sono malati è una cosa diversa, e per ricavarla serve un dato che si tende a trascurare: quanti sono i malati in partenza. Questa lezione costruisce il ragionamento contando persone. Le successive lo trasformano in formule, in un metodo di calcolo e in strumenti per filtrare la posta, cercare guasti e giudicare prove.

## L'idea in parole {#idea}

::: idea Un indizio restringe la folla
Immaginiamo tutte le persone che potrebbero trovarsi nella nostra situazione. Un indizio ne manda via una parte e ne lascia un'altra. La nuova probabilità è la quota di casi giusti fra quelli rimasti. Se in partenza i casi giusti erano pochissimi, anche un buon indizio può lasciare una maggioranza di casi sbagliati.
:::

Un pescatore cerca salmoni in un lago pieno di trote. La sua rete trattiene quasi tutti i salmoni e soltanto qualche trota. Se nel lago le trote sono mille volte più numerose, tirando su la rete troverà soprattutto trote. La rete è buona; il lago conta quanto la rete.

L'analogia ha due limiti.

- Il pescatore può guardare i pesci uno per uno e distinguerli. Chi riceve un esame positivo vede soltanto di essere rimasto nella rete.
- Una rete gettata due volte prende pesci nuovi. Un secondo esame riguarda la stessa persona, e il suo valore dipende da quanto i due errori sono legati fra loro.

## L'esperimento guidato {#esperimento}

::: previsione Stima intuitiva e frequenza di base
Malati uno su cento; positivi novanta malati su cento e cinque sani su cento. Quanto è probabile la malattia dopo un esame positivo?
( ) Circa il $90\%$.
( ) Circa il $50\%$.
(x) Circa il $15\%$.
( ) Circa l'$1\%$, come prima dell'esame.
>>> esito
Su $10\,000$ persone i malati sono $100$, e $90$ risultano positivi. I sani sono $9900$, e $495$ risultano positivi per errore. I positivi sono in tutto $585$, e i malati fra loro $90$: circa il $15\%$. L'esame ha moltiplicato la probabilità per quindici, partendo però da un valore minuscolo.
:::

::: laboratorio bayes
{"storia":"esame","prima":1,"vero":90,"falso":5}
---
Ogni punto è una persona. I positivi sono quelli arancioni pieni e quelli rossi. Porta i malati da uno a dieci su cento e guarda che cosa cambia nel gruppo dei positivi. Poi torna all'inizio e premi due volte «Arriva un secondo segnale».
:::

Con dieci malati su cento la fiducia dopo un positivo sale al $66{,}7\%$: l'esame è lo stesso, è cambiata la popolazione. Ripartendo da uno su cento, il secondo positivo porta dal $15{,}4\%$ al $76{,}6\%$ e il terzo al $98{,}3\%$. Ogni segnale lavora sulla fiducia lasciata dal precedente, e l'ultima stima diventa il punto di partenza della successiva. Il conto suppone che gli errori dei tre esami siano indipendenti; più avanti si vede che cosa accade quando questa ipotesi cade.

## Il formalismo {#formalismo}

Scriviamo $P(A)$ per la probabilità di un evento, un numero fra $0$ e $1$, e $A\cap B$ per l'evento «accadono tutti e due».

::: definizione Probabilità condizionata
Se $P(B)>0$, la probabilità di $A$ sapendo che è accaduto $B$ è $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$: la parte di $B$ che sta anche in $A$.
:::

La barra verticale si legge «sapendo che». A destra sta ciò che è noto, a sinistra ciò che si vuole stimare.

::: legge Teorema di Bayes
Se $P(A)$ e $P(B)$ sono maggiori di zero, $P(A\mid B)=\dfrac{P(B\mid A)\,P(A)}{P(B)}$.
:::

::: lettura Le aree del quadrato
{"w":440,"h":262,"items":[{"t":"rect","vuoto":true,"p":[40,26,300,190],"c":"muted","r":2},{"t":"poly","pts":[[40,216],[40,45.0],[100.0,45.0],[100.0,216]],"close":true,"fill":true,"c":"accent","parte":"s"},{"t":"poly","pts":[[100.0,216],[100.0,168.5],[340,168.5],[340,216]],"close":true,"fill":true,"c":"force3","parte":"f"},{"t":"line","p":[100.0,26,100.0,216],"c":"muted","w":1.6},{"t":"line","p":[42,229,98.0,229],"c":"force","w":4,"parte":"a"},{"t":"text","p":[70.0,249],"s":"malati","size":15,"c":"force","parte":"a"},{"t":"text","p":[220.0,249],"s":"sani","size":15,"c":"muted"},{"t":"text","p":[220.0,102.0],"s":"negativi","size":15,"c":"muted"},{"t":"text","p":[110.0,46],"s":"malati positivi","size":15,"c":"accent","a":"start","parte":"s"},{"t":"text","p":[352,197.25],"s":"sani","size":15,"c":"force3","a":"start","parte":"f"},{"t":"text","p":[352,215.25],"s":"positivi","size":15,"c":"force3","a":"start","parte":"f"}]}
---
$$P(M\mid +)=\frac{\parte{s}{P(+\mid M)}\,\parte{a}{P(M)}}{\parte{s}{P(+\mid M)}\,\parte{a}{P(M)}+\parte{f}{P(+\mid S)}\,P(S)}$$

[a] $P(M)$ : la larghezza della colonna dei malati, prima dell'esame
[s] $P(+\mid M)$ : l'altezza della parte positiva fra i malati: la sensibilità dell'esame
[f] $P(+\mid S)$ : l'altezza della parte positiva fra i sani: i falsi positivi
:::

Il quadrato ha area uno e contiene tutti. Il risultato dell'esame conserva soltanto le due zone colorate, e la probabilità cercata è la quota che la prima occupa nella loro somma. Una colonna stretta produce una zona piccola anche quando è colorata quasi per intero.

| Su $10\,000$ persone | Positivi | Negativi | Totale |
|---|---|---|---|
| malati | $90$ | $10$ | $100$ |
| sani | $495$ | $9405$ | $9900$ |
| totale | $585$ | $9415$ | $10\,000$ |

Letta per righe la tabella dice quanto è buono l'esame; letta per colonne dice quanto fidarsi del risultato. Le due letture hanno denominatori diversi, e questo è tutto il segreto del problema.

::: approfondimento Frequenze naturali
Lo stesso problema si può porre con le percentuali o con le persone: «dieci su mille sono malati, nove di loro risultano positivi, altri cinquanta sono positivi pur essendo sani». Le ricerche di Gerd Gigerenzer e Ulrich Hoffrage, negli anni Novanta, mostrarono che con la seconda forma le risposte corrette aumentano nettamente, anche fra i medici. Una ragione è che i numeri interi portano con sé la dimensione dei gruppi, mentre le percentuali la nascondono. Quando un problema di questo tipo confonde, conviene scegliere una folla di mille o diecimila casi e contare. Il teorema di Bayes è lo stesso conto, scritto per una folla di grandezza uno.
:::

## Le dimostrazioni {#dimostrazione}

**Il teorema.** Dalla definizione, $P(A\cap B)=P(A\mid B)\,P(B)$. Scambiando i ruoli, $P(A\cap B)=P(B\mid A)\,P(A)$. I due secondi membri sono la stessa quantità, la probabilità che accadano tutti e due; uguagliandoli e dividendo per $P(B)$ si ha la tesi. $\square$

**Il denominatore.** Ogni positivo è malato oppure sano, e mai le due cose insieme. La probabilità di un positivo è quindi la somma delle due zone: $P(+)=P(+\cap M)+P(+\cap S)=P(+\mid M)P(M)+P(+\mid S)P(S)$. Sostituendola nel teorema si ottiene la formula del riquadro. $\square$

**Il caso raro.** Se $P(M)=a$ è molto piccola, il denominatore è circa $P(+\mid S)=f$, e $P(M\mid +)\approx\tfrac{s}{f}\,a$ finché il risultato resta piccolo. Un positivo moltiplica la probabilità per il rapporto $\tfrac sf$, qui $\tfrac{0{,}9}{0{,}05}=18$. Per arrivare a valori alti servono una partenza meno rara oppure un rapporto molto grande. $\square$

## Esempi svolti {#esempi}

::: esempio Valore predittivo di un esame negativo
Con gli stessi numeri, quanto è probabile la malattia dopo un esame negativo?

**Il gruppo.** I negativi sono $10+9405=9415$, e i malati fra loro $10$.

**Il conto.** $\tfrac{10}{9415}\approx 0{,}0011$, circa uno su mille.

**La lettura.** La probabilità scende da uno su cento a uno su mille. Lo stesso esame è debole nel confermare e forte nell'escludere, ed è questa la ragione per cui si usa come primo controllo su molte persone.
:::

::: esempio Ripetizione di un esame positivo
Tutti i $585$ positivi ripetono l'esame, e gli errori del secondo sono indipendenti da quelli del primo. Quanto è probabile la malattia per chi è di nuovo positivo?

**I malati.** Di $90$ ne risultano ancora positivi $0{,}9\cdot 90=81$.

**I sani.** Di $495$ ne restano $0{,}05\cdot 495=24{,}75$.

**La quota.** $\tfrac{81}{81+24{,}75}=\tfrac{81}{105{,}75}\approx 76{,}6\%$, come nel laboratorio.
:::

::: esempio Origine di un pezzo difettoso
La macchina A produce il $60\%$ dei pezzi, con due difettosi su cento; la macchina B il resto, con cinque difettosi su cento. Un pezzo è difettoso. Da quale macchina viene, più probabilmente?

**La folla.** Su $1000$ pezzi, A ne produce $600$, dei quali $12$ difettosi; B ne produce $400$, dei quali $20$ difettosi.

**La quota.** I difettosi sono $32$, e quelli di B sono $\tfrac{20}{32}=62{,}5\%$.

**Il confronto.** Prima di sapere del difetto B aveva il $40\%$. L'indizio ha spostato la fiducia verso la macchina meno precisa, e l'ha fermata a poco più di sei decimi perché A lavora di più.
:::

## Gli errori tipici {#errori}

::: errore Scambio fra probabilità condizionate
$P(+\mid M)$ e $P(M\mid +)$ hanno lo stesso numeratore e denominatori diversi. Quasi tutti i calciatori di serie A hanno due gambe, e pochissime persone con due gambe giocano in serie A.
:::

::: errore Frequenza di base trascurata
«L'esame sbaglia solo nel cinque per cento dei casi» descrive l'esame. La fiducia nel risultato richiede anche la frequenza della malattia nel gruppo da cui viene la persona.
:::

::: errore Indizio dipendente contato due volte
Ripetere un esame serve se il secondo errore può andare diversamente dal primo. Se un farmaco altera sempre il risultato, il secondo positivo ripete il primo e aggiunge pochissimo.
:::

## Esercizi {#esercizi}

::: esercizio Condizionamento su un risultato pari [base]
Un dado è stato lanciato e il risultato è pari. Quanto è probabile che sia $6$? E se l'indizio fosse «maggiore di $3$»?
>>> soluzione
**Il pari.** Restano $2,4,6$: la probabilità è $\tfrac13$.
---
**Maggiore di tre.** Restano $4,5,6$: ancora $\tfrac13$.
---
**I due insieme.** Restano $4$ e $6$: $\tfrac12$.
:::

::: esercizio Esame in un reparto ad alta frequenza [base]
In un reparto i malati sono venti su cento. L'esame riconosce ancora novanta malati su cento e sbaglia con cinque sani su cento. Quanto vale un positivo?
>>> soluzione
**La folla.** Su $1000$: $200$ malati, $180$ positivi; $800$ sani, $40$ positivi.
---
**La quota.** $\tfrac{180}{220}\approx 81{,}8\%$.
:::

::: esercizio Tasso di falsi positivi richiesto [medio]
Con un malato su cento e sensibilità del $90\%$, quale tasso di falsi positivi serve perché un positivo valga il $50\%$?
>>> soluzione
**La condizione.** Le due zone colorate devono avere la stessa area: $0{,}9\cdot 0{,}01=f\cdot 0{,}99$.
---
**Il valore.** $f=\tfrac{0{,}009}{0{,}99}\approx 0{,}0091$, meno di un sano su cento.
---
**La regola.** Per eventi rari i falsi positivi devono essere rari quanto l'evento stesso.
:::

::: esercizio Paradosso dei cassetti di Bertrand [medio]
Tre cassetti contengono due monete ciascuno: due d'oro nel primo, due d'argento nel secondo, una d'oro e una d'argento nel terzo. Si apre un cassetto a caso e si estrae una moneta a caso: è d'oro. Quanto è probabile che l'altra moneta dello stesso cassetto sia d'oro?
>>> soluzione
**Le monete.** Le tre monete d'oro hanno la stessa probabilità di essere quella estratta: due stanno nel primo cassetto, una nel terzo.
---
**La quota.** In due casi su tre l'altra moneta è d'oro: $\tfrac23$.
---
**Con il teorema.** $\dfrac{1\cdot\frac13}{1\cdot\frac13+0\cdot\frac13+\frac12\cdot\frac13}=\dfrac{\frac13}{\frac12}=\tfrac23$. Restringere ai cassetti possibili e dire $\tfrac12$ dimentica che il primo cassetto produce oro due volte più spesso.
:::

::: esercizio Errori correlati in due esami [avanzato]
I falsi positivi sono cinque su cento. In quattro casi su dieci la causa è permanente, e la stessa persona risulterà positiva anche al secondo esame; negli altri casi il secondo esame sbaglia come il primo, con probabilità $5\%$. Con un malato su cento e sensibilità del $90\%$, indipendente nei due esami, quanto valgono due positivi?
>>> soluzione
**I sani due volte positivi.** $0{,}05\cdot(0{,}4+0{,}6\cdot 0{,}05)=0{,}05\cdot 0{,}43=0{,}0215$, contro lo $0{,}0025$ degli errori indipendenti.
---
**I malati due volte positivi.** $0{,}81$.
---
**La fiducia.** $\dfrac{0{,}0081}{0{,}0081+0{,}99\cdot 0{,}0215}\approx 27{,}6\%$, lontana dal $76{,}6\%$ del caso indipendente.
---
**La lezione.** Conviene confermare con un esame di tipo diverso, che sbagli per ragioni diverse.
:::

## Hai capito? {#domande}

::: domanda Dati necessari per invertire una condizionata
«Il novantacinque per cento degli incendi fa scattare l'allarme.» L'allarme scatta. Che cosa serve per stimare la probabilità di un incendio?
( ) Niente: la probabilità è $95\%$. | Quel numero dice quanti incendi fanno scattare l'allarme, e la domanda chiede il contrario.
( ) Soltanto la frequenza degli incendi. | Senza sapere quanti allarmi scattano a vuoto il denominatore resta sconosciuto.
(x) La frequenza degli incendi e quella degli allarmi a vuoto. | Con le due si costruiscono le due zone colorate del quadrato.
:::

::: domanda Effetto della popolazione esaminata
Lo stesso esame si usa per un controllo su tutta la cittadinanza e in un reparto dove trenta persone su cento sono malate. Dove un positivo è più affidabile?
(x) Nel reparto. | La colonna dei malati è più larga, e la sua zona colorata pesa di più.
( ) Nella cittadinanza, perché le persone sono di più. | Il numero di persone cambia i conteggi e lascia uguali le quote.
( ) È uguale, perché l'esame è lo stesso. | Sono uguali le altezze delle zone colorate; le larghezze cambiano.
:::

::: domanda Informazione di un risultato negativo
Un malato su cento, sensibilità $90\%$, falsi positivi $5\%$. Dopo un esame negativo la probabilità di essere malati è circa:
( ) $10\%$, perché l'esame perde dieci malati su cento. | Dieci su cento è la quota dei malati che risultano negativi, e qui si chiede la quota dei negativi che sono malati.
( ) zero. | Alcuni malati risultano negativi, dieci su diecimila persone.
(x) $0{,}1\%$. | Dieci malati fra $9415$ negativi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La probabilità condizionata è una quota: i casi giusti fra quelli compatibili con l'indizio.
- $P(A\mid B)$ e $P(B\mid A)$ rispondono a domande diverse.
- Il teorema di Bayes passa dall'una all'altra usando la frequenza di partenza.
- Per eventi rari, anche un buon segnale lascia una maggioranza di falsi allarmi.
- La stima ottenuta diventa il punto di partenza per l'indizio successivo.
:::

**Dopo questa lezione**: [Eventi, regole, indipendenza](unit:probabilita-e-teorema-di-bayes-2), dove le regole usate qui contando persone diventano assiomi e teoremi.

**Per approfondire**: G. Gigerenzer, *Quando i numeri ingannano*, sui numeri interi al posto delle percentuali; J. K. Blitzstein e J. Hwang, *Introduction to Probability*, il capitolo sulla probabilità condizionata.
