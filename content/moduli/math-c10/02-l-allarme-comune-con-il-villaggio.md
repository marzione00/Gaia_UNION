---
id: m02
titolo: L'allarme comune con il villaggio
sottotitolo: Capitolo di campo sul sistema d'allarme per le tempeste che la colonia condivide con il villaggio, con due stazioni che possono sbagliare, per imparare lo spazio campionario e gli eventi, la probabilità classica con le sue ipotesi, l'unione e il complemento, la probabilità condizionata, l'indipendenza e le estrazioni senza reinserimento
tipo: capitolo
livello: applica
minuti: 45
luogo: villaggio
concetti: spazio campionario ed eventi; probabilità classica; unione e complemento; probabilità condizionata; indipendenza
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Modelli di probabilità», con il sottoparagrafo «Spazio campionario ed eventi», e «Condizionamento e indipendenza», con il sottoparagrafo «Il gruppo di riferimento»; unità «Combinatoria, probabilità e statistica» del percorso guidato
---
## L'allarme comune {#allarme}

Le tempeste arrivano dal mare, e la colonia {{colonia}} e il {{villaggio}} hanno costruito insieme un sistema d'allarme: due stazioni sulla costa, ciascuna con i suoi sensori di pressione e di vento, mandano un segnale quando una tempesta si avvicina, e le sirene suonano nella colonia e nel villaggio. Il villaggio ha incaricato Oseme di seguire il sistema, e Leopoldo Cicognani lo gestisce dalla sala radio della colonia. Oseme pone una domanda semplice: quanto ci si può fidare delle sirene?

Annunziata Varchi accompagna la classe alla riunione. Per rispondere, dice, bisogna prima costruire un modello: quali risultati sono possibili, quali probabilità assegnare a ciascuno, quali ipotesi si fanno.

## Spazio campionario ed eventi {#spazio}

L'insieme di tutti i risultati possibili di un esperimento si chiama spazio campionario, e si indica con $\Omega$. Un evento è un insieme di risultati. Per il lancio di un dado lo spazio campionario è $\{1,2,3,4,5,6\}$, e l'evento «esce un numero pari» è l'insieme $\{2,4,6\}$. L'evento certo è $\Omega$, quello impossibile l'insieme vuoto.

Con gli eventi si costruiscono altri eventi. L'unione $A\cup B$ si verifica quando si verifica almeno uno dei due eventi, l'intersezione $A\cap B$ quando si verificano entrambi, il complemento $\bar A$ quando $A$ non si verifica. Per le due stazioni, chiamando $A$ l'evento «la prima stazione dà l'allarme» e $B$ l'evento «la seconda dà l'allarme», l'evento «suona almeno una sirena» è $A\cup B$, e l'evento «nessuna stazione dà l'allarme» è il complemento dell'unione.

Una probabilità assegna a ogni evento un numero fra 0 e 1, con $P(\Omega)=1$, e somma le probabilità degli eventi che non hanno risultati comuni. Da queste regole seguono due formule usate di continuo:
$$P(\bar A)=1-P(A),\qquad P(A\cup B)=P(A)+P(B)-P(A\cap B).$$
Nella seconda si sottrae l'intersezione perché i risultati comuni ai due eventi sono stati contati sia in $A$ sia in $B$.

## La probabilità classica e le sue ipotesi {#classica}

Ippolito Gualandi ricorda la formula imparata alle medie: favorevoli diviso possibili. Annunziata la scrive con la sua condizione:
$$P(A)=\frac{\text{numero dei risultati favorevoli}}{\text{numero dei risultati possibili}},$$
valida quando i risultati sono in numero finito e tutti ugualmente probabili. L'equiprobabilità è un'ipotesi del modello, e va controllata.

Per mostrarlo, la classe lancia due dadi. Le coppie ordinate di risultati sono 36, e con dadi equilibrati e indipendenti sono equiprobabili, ciascuna con probabilità $1/36$. Le somme vanno da 2 a 12, con probabilità diverse fra loro: il 2 nasce soltanto dalla coppia $(1,1)$, il 7 da sei coppie, $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$, $(6,1)$. La probabilità della somma 7 è $6/36=1/6$, quella della somma 8, che nasce da cinque coppie, è $5/36$, e dire che ogni somma ha probabilità $1/11$ sarebbe un errore, perché le undici somme non sono risultati equiprobabili.

Annunziata aggiunge un esempio della formula dell'unione. Sul dado, sia $A$ l'evento «pari» e $B$ l'evento «maggiore di quattro», cioè $\{5,6\}$. L'intersezione è $\{6\}$, e $P(A\cup B)=\tfrac36+\tfrac26-\tfrac16=\tfrac23$. Ippolito controlla contando: l'unione è $\{2,4,5,6\}$, quattro risultati su sei.

## Due stazioni e il complemento {#stazioni}

Leopoldo fornisce i dati delle prove. Quando una tempesta arriva davvero, la prima stazione dà l'allarme nel 90% dei casi, la seconda nell'80%: i sensori possono guastarsi, o la tempesta può arrivare da una direzione mal coperta. Le due stazioni hanno alimentazioni e sensori separati, e i loro guasti si possono considerare indipendenti.

Due eventi si dicono indipendenti quando $P(A\cap B)=P(A)\,P(B)$. Con questa ipotesi, la probabilità che entrambe le stazioni diano l'allarme durante una tempesta è $0{,}9\cdot0{,}8=0{,}72$. Per la sirena basta una stazione, e conviene il complemento: entrambe tacciono con probabilità $0{,}1\cdot0{,}2=0{,}02$, quindi almeno una dà l'allarme con probabilità
$$1-0{,}02=0{,}98.$$
Oseme osserva che due stazioni mediocri insieme fanno meglio di una buona. Annunziata ricorda che il risultato dipende dall'indipendenza: se le due stazioni fossero alimentate dalla stessa linea, un solo guasto le spegnerebbe entrambe, e il calcolo sarebbe sbagliato.

## I falsi allarmi {#falsi}

Oseme ha una seconda preoccupazione: le sirene che suonano senza tempesta. Leopoldo stima che, in un giorno calmo, ciascuna stazione dia un falso allarme con probabilità 0,05, per una raffica isolata o un sensore disturbato, e anche questi errori sono indipendenti fra le due stazioni. La sirena suona per errore se sbaglia almeno una delle due, e il complemento dà
$$1-0{,}95\cdot0{,}95=1-0{,}9025\approx0{,}098.$$
Quasi un giorno calmo su dieci avrebbe una sirena inutile. Il sistema che fa suonare la sirena al primo segnale protegge meglio dalle tempeste e sbaglia più spesso nei giorni calmi. Leopoldo propone l'alternativa opposta, la sirena soltanto quando suonano entrambe le stazioni: i falsi allarmi scenderebbero a $0{,}05^2=0{,}0025$, uno ogni quattrocento giorni calmi, ma una tempesta resterebbe senza sirena con probabilità $1-0{,}72=0{,}28$. Oseme e Leopoldo scelgono la regola del primo segnale, perché una tempesta senza allarme costa molto più di una sirena inutile, e decidono di spiegare alle famiglie della colonia e del villaggio che qualche allarme sarà falso.

## Frequenze e probabilità {#frequenze}

Annunziata fa notare che i numeri del registro sono frequenze osservate in 120 giorni, e che le probabilità del modello sono una loro idealizzazione. Con un'altra stagione il registro darebbe numeri un poco diversi: 29 o 32 giorni al posto di 30. Le frequenze stimano le probabilità tanto meglio quanto più lungo è il periodo osservato, purché le condizioni restino le stesse; una stagione insolitamente tempestosa sposterebbe tutte le stime.

## La probabilità condizionata {#condizionata}

Oseme porta il registro della stagione passata: 120 giorni di osservazione. La prima stazione ha dato l'allarme in 30 giorni, la seconda in 24, entrambe in 18. Scegliendo a caso uno dei 120 giorni, la probabilità che entrambe abbiano suonato è $18/120=0{,}15$.

Se si sa che la seconda stazione ha suonato, il gruppo di riferimento si restringe ai suoi 24 giorni, e di questi 18 hanno visto suonare anche la prima. La probabilità della prima stazione, sapendo che ha suonato la seconda, è quindi $18/24=0{,}75$. Annunziata scrive la definizione generale: per $P(B)>0$,
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}.$$
Con le frequenze del registro, $P(A\mid B)=0{,}15/0{,}20=0{,}75$. Nel verso opposto, $P(B\mid A)=18/30=0{,}6$: le due probabilità condizionate hanno lo stesso numeratore e denominatori diversi, perché cambia l'informazione nota.

Gli allarmi del registro sono indipendenti? Senza informazioni, la prima stazione suona con probabilità $30/120=0{,}25$; sapendo che ha suonato la seconda, con probabilità $0{,}75$. Le due probabilità sono molto diverse, e infatti $P(A)\,P(B)=0{,}25\cdot0{,}20=0{,}05$, lontano da $0{,}15$. Gli allarmi sono fortemente dipendenti, ed è giusto: rispondono alle stesse tempeste. Ippolito trova la differenza con il calcolo precedente. I guasti delle due stazioni sono indipendenti a tempesta data; gli allarmi, considerati su tutti i giorni, dipendono dalla presenza della tempesta, che li fa suonare insieme.

## Incompatibili e indipendenti {#incompatibili}

Ippolito confonde per un momento due parole, e Annunziata le separa. Due eventi incompatibili si escludono a vicenda, come «la tempesta arriva prima di mezzogiorno» e «la tempesta arriva dopo mezzogiorno», per una stessa tempesta. Due eventi indipendenti restano estranei l'uno all'altro, nel senso che sapere che uno è avvenuto lascia invariata la probabilità dell'altro. Se due eventi incompatibili hanno entrambi probabilità positiva, sono dipendenti: sapere che uno è avvenuto rende impossibile l'altro, e la probabilità condizionata scende a zero.

## Un sorteggio senza reinserimento {#urna}

Per il collaudo annuale delle stazioni si sorteggiano due ispettori fra otto volontari, cinque della colonia e tre del villaggio. Oseme vuole sapere quanto è probabile che il villaggio resti senza ispettori. Si estrae un nome, poi un secondo fra i rimasti. La probabilità che il primo sia della colonia è $5/8$; sapendo che lo è, restano sette nomi, di cui quattro della colonia, e la probabilità che anche il secondo lo sia è $4/7$. Lungo un percorso dell'albero le probabilità si moltiplicano:
$$P(\text{due della colonia})=\frac58\cdot\frac47=\frac{20}{56}=\frac5{14}.$$
Due ispettori del villaggio escono con probabilità $\tfrac38\cdot\tfrac27=\tfrac6{56}$, uno per parte con probabilità $\tfrac{15}{56}+\tfrac{15}{56}=\tfrac{15}{28}$, sommando i due percorsi distinti. Le quattro probabilità finali sommano a 1. Con il reinserimento, cioè rimettendo il primo nome nell'urna, la probabilità di due nomi della colonia sarebbe $(5/8)^2=25/64$: l'ipotesi sul procedimento cambia il risultato. Il consiglio comune decide di sorteggiare un ispettore per parte.

## Che cosa resta {#bilancio}

Un modello di probabilità parte dallo spazio campionario e dagli eventi; la formula dei casi favorevoli sui casi possibili richiede risultati equiprobabili, e le somme di due dadi mostrano che l'ipotesi va controllata. Il complemento trasforma «almeno uno» in «nessuno», e la formula dell'unione sottrae l'intersezione contata due volte. La probabilità condizionata restringe il gruppo di riferimento all'informazione nota, e due eventi sono indipendenti quando il condizionamento lascia invariata la probabilità. Incompatibilità e indipendenza sono concetti diversi. Nelle estrazioni senza reinserimento le probabilità cambiano dopo ogni estrazione. Oseme riporta al villaggio la risposta: con le due stazioni indipendenti, una tempesta resta senza allarme due volte su cento.

## Domande di controllo {#controllo}

::: esercizio La somma 10 [medio]
Con due dadi equilibrati, qual è la probabilità che la somma sia 10? E che sia almeno 10?
>>> soluzione
La somma 10 nasce da $(4,6)$, $(5,5)$, $(6,4)$: $3/36=1/12$. Almeno 10: aggiungendo le somme 11, due coppie, e 12, una coppia, si ottiene $6/36=1/6$.
:::

::: esercizio Tre stazioni [medio]
Se si aggiungesse una terza stazione indipendente, che dà l'allarme con probabilità 0,7, quale sarebbe la probabilità che almeno una delle tre suoni durante una tempesta?
>>> soluzione
Tutte tacciono con probabilità $0{,}1\cdot0{,}2\cdot0{,}3=0{,}006$; almeno una suona con probabilità $0{,}994$.
:::

::: esercizio Dal registro [medio]
Con i dati del registro, qual è la probabilità che nessuna delle due stazioni abbia suonato in un giorno scelto a caso?
>>> soluzione
Almeno una ha suonato in $30+24-18=36$ giorni. Nessuna in $120-36=84$ giorni: probabilità $84/120=0{,}7$.
:::
