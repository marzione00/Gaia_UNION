---
id: m09
titolo: Dalle parole alle lettere
sottotitolo: Storia di una scoperta raccontata nel campo della prima spedizione, per seguire la lunga strada con cui l'algebra è passata dai problemi scritti a parole alle formule con le lettere, da al-Khwarizmi a Fibonacci, da Cardano a Viète e Descartes
tipo: scoperta
livello: base
minuti: 30
luogo: sito:spedizione
concetti: polinomi e grado; trinomio di secondo grado; proprietà distributiva; identità e verifica per sviluppo
fonti: Matematica di base, dispensa del corso, capitolo «Algebra»; Muhammad ibn Musa al-Khwarizmi, Libro compendioso sul calcolo per completamento e bilanciamento, Baghdad, intorno all'820, nella traduzione di F. Rosen, Londra, 1831; Leonardo Pisano, Liber Abaci, 1202; G. Cardano, Ars Magna, Norimberga, 1545; F. Viète, In artem analyticem isagoge, Tours, 1591; R. Descartes, La Géométrie, Leida, 1637
---
## Un problema scritto a parole {#parole}

Diciannove anni fa dieci persone della prima spedizione vissero alcuni mesi in questo campo per scegliere il luogo di {{colonia}}. Fra gli oggetti rimasti nei moduli, Lucilla Arcangeli ha trovato un libro di enigmi matematici, con le pagine gonfiate dall'umidità della laguna. Il primo enigma dice: «Un quadrato e dieci radici sono uguali a trentanove: quanto vale la radice?». Lucilla lo porta a Ludovica Braghieri, che lo riconosce subito. È un problema vecchio di dodici secoli, e oggi si scriverebbe
$$x^2+10x=39.$$
La distanza fra le due scritture, una frase e una riga di simboli, è la storia di questo modulo.

## Al-Khwarizmi e il completamento {#khwarizmi}

Intorno all'820, a Baghdad, Muhammad ibn Musa al-Khwarizmi lavorava alla Casa della sapienza, un centro di studi voluto dai califfi abbasidi. Scrisse un libro sul calcolo per completamento e bilanciamento, in arabo al-jabr e al-muqabala. Al-jabr indicava l'operazione di «restaurare» un'equazione spostando un termine sottratto dall'altra parte come termine aggiunto; al-muqabala l'operazione di «bilanciare», togliendo termini uguali dai due membri. Dalla prima parola viene il nostro «algebra», e dal nome dell'autore, latinizzato in Algoritmi, la parola «algoritmo».

Al-Khwarizmi non usava lettere né simboli. Scriveva tutto a parole, e giustificava le regole con figure geometriche. Per il problema del quadrato e delle dieci radici disegnava un quadrato di lato sconosciuto, la «radice», e vi accostava due rettangoli di lati la radice e cinque, cioè metà delle dieci radici, uno per lato. La figura aveva area trentanove. Per completarla in un quadrato più grande mancava un quadratino di lato cinque, cioè di area venticinque. Aggiungendolo, il quadrato grande aveva area $39+25=64$, e quindi lato 8. Il lato grande era la radice più cinque, e la radice valeva 3. In simboli moderni:
$$x^2+10x+25=64\quad\Longrightarrow\quad(x+5)^2=64\quad\Longrightarrow\quad x+5=8\quad\Longrightarrow\quad x=3.$$
È il completamento del quadrato, letto come costruzione con le forbici, ed è anche il prodotto notevole $(x+5)^2=x^2+10x+25$ usato al contrario. Al-Khwarizmi considerava soltanto la soluzione positiva; la soluzione $x=-13$, che pure soddisfa l'equazione, per lui non aveva senso, perché un lato non può essere negativo.

## Lo zero e i numeri negativi {#zero}

Fra al-Khwarizmi e i suoi predecessori c'è un anello che Ludovica non vuole dimenticare. Le cifre che usiamo, comprese lo zero e la notazione posizionale, vengono dall'India. Nel 628 l'astronomo indiano Brahmagupta scrisse un trattato, il Brahmasphutasiddhanta, in cui lo zero compare come numero a pieno titolo, con regole per le operazioni: la somma di un numero e dello zero è il numero stesso, il prodotto per zero è zero. Brahmagupta diede anche regole per i numeri negativi, che chiamava debiti, contrapposti ai positivi, chiamati beni: un debito moltiplicato per un debito dà un bene, cioè un numero positivo.

Su una sola regola Brahmagupta sbagliò: attribuì un valore anche alla divisione di zero per zero, che oggi si considera priva di significato. Al-Khwarizmi conobbe le cifre indiane e scrisse un trattato sul calcolo con esse, che, tradotto in latino, contribuì a diffonderle in Europa. Senza lo zero e senza i negativi, l'algebra simbolica non avrebbe potuto scrivere un'equazione nella forma $P(x)=0$, che oggi è il punto di partenza di ogni scomposizione: portare tutto a primo membro richiede di accettare che un membro valga zero e che un termine sia negativo.

## Dal mondo arabo all'Europa {#europa}

Il libro di al-Khwarizmi fu tradotto in latino nel XII secolo, e insieme ad altri testi arabi portò in Europa l'algebra e le cifre indiane. Nel 1202 Leonardo Pisano, detto Fibonacci, figlio di un mercante che lavorava a Bugia, nell'attuale Algeria, pubblicò il Liber Abaci, che spiegava ai mercanti italiani il calcolo con le cifre da 0 a 9 e i metodi algebrici arabi. L'algebra di Fibonacci era ancora quasi tutta a parole: l'incognita si chiamava «res», cioè la cosa, e il suo quadrato «census». Per questo nel Rinascimento gli algebristi italiani erano detti «cossisti», da «cosa».

Nel Cinquecento l'algebra italiana affrontò le equazioni di terzo grado. Scipione del Ferro, a Bologna, ne risolse un tipo intorno al 1515 e tenne segreto il metodo; Niccolò Tartaglia lo ritrovò nel 1535 e lo comunicò sotto giuramento a Girolamo Cardano, che lo pubblicò nell'Ars Magna del 1545, citandone gli scopritori. La disputa che ne seguì fu una delle più aspre della storia della matematica. Anche l'Ars Magna, però, scriveva le equazioni con parole abbreviate più che con simboli.

## Le lettere di Viète e di Descartes {#lettere}

Il passo decisivo venne dalla Francia. Nel 1591 François Viète, avvocato e consigliere del re, pubblicò un'introduzione all'arte analitica in cui usava le lettere per le incognite, indicate con le vocali, e anche per i numeri noti, indicati con le consonanti. Per la prima volta si poteva scrivere un problema in generale, per tutti i valori dei dati insieme, e studiarne la soluzione come una formula.

Nel 1637 René Descartes pubblicò La Géométrie, in appendice al Discorso sul metodo. Vi fissò le convenzioni che usiamo ancora: le ultime lettere dell'alfabeto, $x$, $y$, $z$, per le incognite, le prime, $a$, $b$, $c$, per i dati, e gli esponenti scritti in alto, come in $x^3$, al posto delle abbreviazioni dei cossisti. Una pagina di Descartes è leggibile da uno studente di oggi senza traduzione dei simboli.

Gli storici distinguono tre fasi: l'algebra retorica, tutta a parole, come quella di al-Khwarizmi; l'algebra sincopata, con abbreviazioni, come quella di Cardano; l'algebra simbolica, con lettere e segni, che prende forma con Viète e Descartes. Il passaggio ha richiesto più di otto secoli.

## Che cosa resta {#bilancio}

La storia mostra che le lettere sono il punto d'arrivo di una lunga conquista. Al-Khwarizmi risolveva le equazioni con figure e parole, completando quadrati; Fibonacci portò quei metodi in Europa; gli algebristi italiani risolsero il terzo grado; Viète e Descartes diedero all'algebra un linguaggio simbolico, in cui un'unica formula vale per tutti i problemi di un tipo. Lucilla riporta il libro di enigmi al campo e lo rimette nel modulo dove l'ha trovato, dopo aver riscritto i primi dieci problemi in simboli sul suo quaderno. Accanto a ciascuno annota anche in quale delle tre fasi della storia sarebbe stato scritto, e scopre che la stessa equazione, nelle tre forme, occupa una pagina, mezza riga e una manciata di simboli.

## Domande di controllo {#controllo}

::: esercizio Il metodo di al-Khwarizmi [base]
Risolvi «un quadrato e sei radici sono uguali a sedici» completando il quadrato, come avrebbe fatto al-Khwarizmi, e indica anche la soluzione che lui avrebbe scartato.
>>> soluzione
$x^2+6x=16$. Si accostano due rettangoli di lati $x$ e 3 e si aggiunge un quadratino di area 9: $(x+3)^2=25$, quindi $x+3=5$ e $x=2$. L'equazione ha anche la soluzione $x=-8$, perché $(x+3)^2=25$ vale pure per $x+3=-5$; al-Khwarizmi la scartava perché un lato negativo non aveva senso geometrico.
:::

::: esercizio Retorica, sincopata, simbolica [base]
Scrivi in forma simbolica il problema «la cosa moltiplicata per sé stessa, tolta tre volte la cosa, dà dieci», e risolvilo.
>>> soluzione
$x^2-3x=10$, cioè $x^2-3x-10=0$. Due numeri con somma $-3$ e prodotto $-10$ sono $-5$ e 2, quindi $(x-5)(x+2)=0$ e $x=5$ oppure $x=-2$. Un cossista del Cinquecento avrebbe probabilmente accettato soltanto $x=5$.
:::

::: esercizio Viète e i dati generali [base]
Scrivi in forma simbolica il problema generale «un quadrato e $b$ radici sono uguali a $c$», e completa il quadrato come al-Khwarizmi, supponendo $b$ e $c$ positivi.
>>> soluzione
L'equazione è $x^2+bx=c$. Aggiungendo il quadratino di lato $b/2$ si ottiene $\left(x+\tfrac b2\right)^2=c+\tfrac{b^2}{4}$, quindi la soluzione positiva è $x=\sqrt{c+b^2/4}-b/2$. È il passo che Viète rese possibile: con le lettere anche per i dati, un solo calcolo risolve tutti i problemi di quel tipo, mentre al-Khwarizmi doveva ripetere la costruzione per ogni coppia di numeri.
:::
