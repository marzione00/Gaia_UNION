---
id: m02
titolo: Le regole della stazione
sottotitolo: Capitolo di campo presso la stazione meteorologica automatica, il cui programma è scritto come un elenco di regole «se... allora», per imparare che cos'è una proposizione, come si combinano le proposizioni con i connettivi e quando una condizione è necessaria, sufficiente o entrambe le cose
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:stazione
concetti: proposizioni ed enunciati aperti; connettivi e tavole di verità; implicazione e doppia implicazione; inversa e contronominale; condizioni necessarie e sufficienti
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafo «Una conclusione deve seguire dalle ipotesi»; per il punto triplo dell'acqua, IAPWS, Revised Release on the Pressure along the Melting and Sublimation Curves of Ordinary Water Substance, 2011
c-pt: pPa/611.657
---
## Un programma fatto di frasi {#programma}

La Stazione meteorologica Solten lavora da sola per settimane. Registra una temperatura media al suolo di {{Tc|0}} °C e una pressione di {{pBar|2}} bar, e un piccolo calcolatore decide che cosa trasmettere alla colonia. Quando Ginevra Altobelli sale alla stazione per la visita mensile, porta con sé il listato del programma, che i tecnici hanno scritto in forma leggibile come un elenco di regole. Ne copia tre sul quaderno:

1. Se la pressione scende sotto 0,10 bar, la stazione invia un allarme.
2. La stazione invia il bollettino completo se e solo se la batteria è carica oltre il 40%.
3. Se il vento supera 20 m/s oppure la temperatura scende sotto −70 °C, il braccio del pluviometro si ripiega.

Ogni regola è costruita con frasi più semplici legate da parole come «se... allora», «e», «oppure», «se e solo se». Per capire che cosa fa la stazione, e quando il programma sbaglia, bisogna sapere con esattezza che cosa significano quelle parole. La logica matematica ne fissa il significato in modo che non dipenda dal tono o dal contesto.

## Proposizioni ed enunciati aperti {#proposizioni}

Una proposizione è un'affermazione di cui si può dire se è vera o falsa. «La pressione al suolo è minore di 0,2 bar» è una proposizione vera su questo pianeta. «Il pianeta ha due lune» è una proposizione falsa, perché ne ha una. «Chiudete le paratie!» è un ordine, privo di valore di verità, e lo stesso vale per una domanda.

Molte frasi utili contengono una variabile: «$x$ è minore di −40». Il suo valore di verità dipende da $x$, e la frase si chiama enunciato aperto, o predicato, e si scrive $P(x)$. Un enunciato aperto diventa una proposizione quando si assegna un valore alla variabile, come in «−46 è minore di −40», che è vera, oppure quando lo si chiude con un quantificatore, come in «per ogni $x$ reale, $x$ è minore di −40», che è falsa. Le regole della stazione sono enunciati aperti nelle grandezze misurate: diventano vere o false ogni volta che arriva una nuova misura.

## I connettivi {#connettivi}

Da proposizioni semplici, indicate con lettere come $P$ e $Q$, se ne costruiscono di composte con i connettivi. Il loro significato si descrive con una tavola di verità, che elenca tutti i casi possibili. La negazione $\neg P$ è vera quando $P$ è falsa, e viceversa. La congiunzione $P\wedge Q$, «$P$ e $Q$», è vera soltanto quando entrambe sono vere. La disgiunzione $P\vee Q$, «$P$ oppure $Q$», è vera quando almeno una delle due è vera, e quindi anche quando lo sono entrambe:

| $P$ | $Q$ | $\neg P$ | $P\wedge Q$ | $P\vee Q$ |
|---|---|---|---|---|
| V | V | F | V | V |
| V | F | F | F | V |
| F | V | V | F | V |
| F | F | V | F | F |

La terza regola della stazione usa una disgiunzione. Il braccio del pluviometro si ripiega con vento forte, con freddo estremo, e anche quando i due eventi capitano insieme. Un tecnico che intendesse un «oppure» esclusivo, vero quando vale una sola delle due condizioni, avrebbe scritto un programma che lascia il braccio aperto proprio nella situazione peggiore. La matematica usa l'«oppure» inclusivo; per quello esclusivo occorre dirlo esplicitamente.

## L'implicazione {#implicazione}

La prima regola ha la forma $P\Rightarrow Q$, «se $P$ allora $Q$», con $P$ la proposizione «la pressione è sotto 0,10 bar» e $Q$ la proposizione «la stazione invia un allarme». $P$ si chiama premessa, o ipotesi, $Q$ conseguenza, o tesi. Quando la regola è violata? Soltanto in un caso: la pressione scende sotto la soglia e l'allarme manca. Negli altri casi la regola è rispettata:

| $P$ | $Q$ | $P\Rightarrow Q$ |
|---|---|---|
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

Le ultime due righe sorprendono spesso chi incontra la tavola la prima volta. Se la pressione è normale, la regola tace: un allarme inviato per un altro motivo, per esempio un guasto alla batteria, è compatibile con la regola, e lo è anche il silenzio. Un'implicazione con la premessa falsa è vera, perché nessun caso la smentisce. Ginevra lo spiega così ai tecnici: una regola «se... allora» è una promessa condizionata, e una promessa condizionata si rompe soltanto quando la condizione si avvera e la promessa manca.

## Inversa, contraria e contronominale {#contronominale}

Da un'implicazione $P\Rightarrow Q$ si ottengono tre implicazioni imparentate: l'inversa $Q\Rightarrow P$, la contraria $\neg P\Rightarrow\neg Q$ e la contronominale $\neg Q\Rightarrow\neg P$. Applicate alla prima regola, dicono:

- inversa: se la stazione invia un allarme, la pressione è sotto 0,10 bar;
- contraria: se la pressione è almeno 0,10 bar, la stazione resta in silenzio;
- contronominale: se la stazione resta in silenzio, la pressione è almeno 0,10 bar.

La contronominale ha la stessa tavola di verità dell'implicazione di partenza: è falsa soltanto quando $Q$ è falsa e $P$ è vera, cioè nello stesso unico caso. Le due frasi dicono la stessa cosa in due modi, e chi riceve il silenzio della stazione può concludere che la pressione non è scesa sotto la soglia, purché la regola funzioni. L'inversa e la contraria, invece, sono equivalenti fra loro e diverse dalla regola: la stazione può inviare allarmi per altri motivi, e un allarme non dice da solo quale sia la causa. Confondere un'implicazione con la sua inversa è uno degli errori di ragionamento più frequenti, nella matematica come nella vita quotidiana.

## Condizioni necessarie e sufficienti {#condizioni}

Quando vale $P\Rightarrow Q$ si dice che $P$ è condizione sufficiente per $Q$, perché basta a garantirla, e che $Q$ è condizione necessaria per $P$, perché senza $Q$ non può esserci $P$. Un esempio numerico: essere multiplo di 6 è sufficiente per essere pari, perché $6k=2(3k)$; essere pari è necessario per essere multiplo di 6, perché nessun multiplo di 6 è dispari. Essere pari è insufficiente: 8 è pari e non è multiplo di 6.

Un esempio fisico viene dai geyser della zona. L'acqua può esistere allo stato liquido soltanto se la pressione supera quella del suo punto triplo, circa 611 pascal. Qui la pressione al suolo è circa {{pt|0}} volte maggiore, e la condizione necessaria è soddisfatta. La condizione però è insufficiente: serve anche una temperatura compresa fra il punto di fusione e quello di ebollizione, che a questa pressione è intorno a 47 °C. Con −46 °C all'aperto, l'acqua dei geyser gela in pochi minuti, e il fatto che la pressione sia adatta non cambia questo esito.

La seconda regola della stazione usa la doppia implicazione $P\Leftrightarrow Q$, «se e solo se»: la batteria carica oltre il 40% è condizione necessaria e sufficiente per il bollettino completo. La doppia implicazione è vera quando $P$ e $Q$ hanno lo stesso valore di verità, ed equivale alla congiunzione di $P\Rightarrow Q$ e $Q\Rightarrow P$. In una definizione matematica il «se e solo se» è spesso sottinteso: «un numero si dice pari se è divisibile per 2» significa che lo è se e solo se è divisibile per 2.

## «Se» e «solo se» {#solose}

Le due metà del «se e solo se» si confondono facilmente. La frase «$P$ se $Q$» significa $Q\Rightarrow P$: la condizione dopo il «se» è sufficiente. La frase «$P$ solo se $Q$» significa invece $P\Rightarrow Q$: la condizione dopo il «solo se» è necessaria. «La stazione trasmette solo se l'antenna è libera dal ghiaccio» afferma che un'antenna ghiacciata impedisce la trasmissione; un'antenna libera potrebbe tuttavia essere insufficiente, perché potrebbero mancare la batteria o il segnale. Nei regolamenti della colonia le due espressioni compaiono spesso nella stessa frase, e un tecnico attento le separa riscrivendole come due implicazioni distinte prima di decidere che cosa fare.

## Che cosa resta {#bilancio}

Al ritorno, Ginevra riscrive le tre regole sul registro della sala radio con i simboli della logica. La prima è un'implicazione, e la sua contronominale permette di leggere il silenzio della stazione; la seconda è una doppia implicazione, che lega in entrambi i versi batteria e bollettino; la terza è un'implicazione con una disgiunzione inclusiva nella premessa. Aggiunge una nota per i turni di notte: un allarme è un segnale da verificare, e la regola da sola non indica la sua causa.

## Domande di controllo {#controllo}

::: esercizio La regola del braccio [base]
La terza regola dice: se il vento supera 20 m/s oppure la temperatura scende sotto −70 °C, il braccio si ripiega. Una notte il vento è di 25 m/s, la temperatura −50 °C, e il braccio resta aperto. La regola è stata violata?
>>> soluzione
Sì. La premessa è una disgiunzione, vera perché il vento supera 20 m/s; la conseguenza è falsa. È l'unico caso in cui un'implicazione è falsa. Chi risponde che la regola regge perché la temperatura non era estrema legge l'«oppure» come una congiunzione.
:::

::: esercizio Quale frase equivale [medio]
Fra l'inversa, la contraria e la contronominale di «se un numero è multiplo di 4, allora è pari», quale ha sempre lo stesso valore di verità della frase data? Verifica con il numero 6 che le altre due sono false.
>>> soluzione
La contronominale, «se un numero è dispari, allora non è multiplo di 4», equivale alla frase data. L'inversa, «se un numero è pari, allora è multiplo di 4», è falsa per 6; la contraria, «se un numero non è multiplo di 4, allora è dispari», è falsa ancora per 6, che non è multiplo di 4 ed è pari.
:::

::: esercizio Necessaria o sufficiente [medio]
Per ciascuna coppia indica se la prima condizione è necessaria, sufficiente, entrambe o nessuna per la seconda, su $x$ reale: (a) $x>3$ per $x^2>9$; (b) $x^2=4$ per $x=2$; (c) $x\ge0$ per $\sqrt{x^2}=x$.
>>> soluzione
(a) Sufficiente, senza essere necessaria. $x>3$ garantisce $x^2>9$, eppure anche $x=-4$ dà $x^2=16>9$. (b) Necessaria, senza essere sufficiente. Se $x=2$ allora $x^2=4$, eppure $x=-2$ soddisfa $x^2=4$. (c) Necessaria e sufficiente: $\sqrt{x^2}=|x|$, che coincide con $x$ esattamente quando $x\ge0$.
:::
