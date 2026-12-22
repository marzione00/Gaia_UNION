---
id: m08
titolo: Il registro delle serre chiuse
sottotitolo: Errore del colono ricostruito sul registro di una serra abbandonata dopo tre raccolti perduti, dove cinque conclusioni affrettate sembravano ragionevoli, per riconoscere l'inversa scambiata per l'implicazione, la generalizzazione da pochi casi, la negazione sbagliata, la divisione che perde soluzioni e le percentuali sommate
tipo: errore
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: inversa e contronominale; controesempio; negazione con quantificatori; trasformazioni equivalenti; percentuali e variazioni successive
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafi «Una conclusione deve seguire dalle ipotesi», «Quantificatori, negazioni e controesempi», «Espressioni, dominio e trasformazioni» e «Percentuali e variazioni successive»
c-f1: 0.7*1.3
c-p1: 100*(1-f1)
---
## Un registro lasciato sul bancale {#registro}

Le Domus vitreae Vadu sono chiuse da cinque anni. Tre raccolti consecutivi andarono perduti per un fungo parassita, e l'energia delle lampade, indispensabile con una stella che dà circa metà della luce terrestre, costava ormai più del cibo prodotto. Tra le intelaiature rotte crescono ancora, inselvatichite, alcune delle colture di un tempo. Sul bancale dell'ingresso è rimasto il registro di Rodolfo Ferretti, l'ultimo responsabile delle serre, oggi addetto agli impianti di {{colonia}}.

Severina Locatelli lo ha recuperato per decidere se riaprire le serre, e lo legge con Rodolfo e con Dario Pescarolo. Il registro contiene cinque conclusioni che, rilette oggi, contengono un errore di ragionamento. Ciascuna sembrava ragionevole quando fu scritta, e ciascuna ha avuto conseguenze. Vale la pena di guardarle una per una.

## Primo errore: le foglie gialle {#inversa}

Il registro dice: «Il fungo fa ingiallire le foglie. Le foglie del bancale 4 sono gialle: il fungo è arrivato anche lì». Il bancale 4 venne bruciato per prudenza.

L'errore è l'uso dell'inversa al posto dell'implicazione. La frase vera è «se c'è il fungo, le foglie ingialliscono», $F\Rightarrow G$. Rodolfo ne ha usato l'inversa, $G\Rightarrow F$, che è un'altra frase e può essere falsa. Le foglie ingialliscono anche per mancanza di luce, per un eccesso di sali nell'acqua, per il freddo di una notte senza riscaldamento. In seguito si scoprì che quella settimana una fila di lampade del bancale 4 era guasta.

La conclusione legittima dall'implicazione è la contronominale: «se le foglie restano verdi, il fungo non c'è», $\neg G\Rightarrow\neg F$. Le foglie gialle sono un indizio da verificare con un'analisi, per esempio cercando le spore al microscopio.

## Secondo errore: il trattamento che funzionava {#generalizzare}

Il registro dice: «Spruzzato il preparato al rame su cinque piante malate: dopo dieci giorni tutte e cinque stanno meglio. Il preparato cura il fungo. Si tratti tutta la serra».

L'errore è la generalizzazione da pochi casi. Cinque esiti favorevoli non dimostrano una proposizione universale, e nemmeno la rendono certa nella pratica. Quelle cinque piante erano state scelte fra le più robuste, e alcune piante non trattate guarirono da sole nello stesso periodo. Una prova affidabile richiede un confronto con piante non trattate, scelte allo stesso modo. Il trattamento di tutta la serra consumò la scorta di rame, e il fungo tornò nel raccolto seguente: il caso, rimasto nel registro, funziona da controesempio alla frase «il preparato cura il fungo».

## Terzo errore: la negazione sbagliata {#negazione}

Una riga del registro, scritta dopo un'ispezione, dice: «Non tutte le piante del bancale 2 sono malate». Il turno di notte la lesse come «nessuna pianta del bancale 2 è malata» e spostò alcune piantine sane accanto a quel bancale.

La frase «non tutte le piante sono malate» è la negazione di un universale, e significa «esiste almeno una pianta sana». Dice poco, perché è compatibile con un bancale dove una sola pianta è sana e tutte le altre sono malate. La frase «nessuna pianta è malata» è molto più forte: significa «ogni pianta è sana». Confondere le due cose equivale a scambiare la negazione di «per ogni» con un «per ogni» negato. La regola corretta è $\neg\forall x\,P(x)\iff\exists x\,\neg P(x)$.

## Quarto errore: la soluzione perduta {#divisione}

Per dimensionare l'impianto di irrigazione, Rodolfo doveva risolvere un'equazione in cui l'incognita $x$, la portata aggiuntiva in litri al minuto, soddisfaceva $x^2=3x$. Sul registro scrisse: «Divido per $x$ e ottengo $x=3$».

L'errore è una trasformazione che perde soluzioni. Dividere per $x$ è lecito soltanto se $x\neq0$, e quella condizione andava trattata a parte. Il procedimento corretto porta tutto a primo membro e scompone:
$$x^2-3x=0\iff x(x-3)=0\iff x=0\ \text{oppure}\ x=3.$$
Una trasformazione è equivalente quando conserva l'insieme delle soluzioni: aggiungere lo stesso numero ai due membri, moltiplicarli per lo stesso numero diverso da zero. Dividere per un'espressione che può annullarsi cambia l'insieme delle soluzioni. Qui la soluzione perduta, $x=0$, significava che l'impianto esistente bastava già, e la nuova pompa, ordinata per la portata aggiuntiva di 3 litri al minuto, si rivelò superflua.

## Quinto errore: le percentuali che si compensano {#percentuali}

L'ultima pagina dice: «Il raccolto è calato del 30% per il fungo; con le nuove lampade aumenterà del 30%. Torneremo al raccolto di prima».

L'errore è trattare le variazioni percentuali come quantità che si sommano. Una diminuzione del 30% moltiplica la quantità per 0,7; un aumento successivo del 30% moltiplica il nuovo valore per 1,3. Il risultato è
$$0{,}7\cdot1{,}3={{f1|2}},$$
cioè il {{p1|0}}% in meno rispetto al raccolto iniziale. Il secondo 30% si calcola su una base più piccola, e quindi aggiunge meno di quanto il primo aveva tolto. Per tornare al valore iniziale dopo un calo del 30% serve un aumento di $0{,}3/0{,}7$, circa il 43%.

## Perché errori così sono frequenti {#wason}

Rodolfo si chiede come abbia potuto sbagliare cinque volte in modo così evidente. Severina gli racconta un esperimento di psicologia del ragionamento proposto da Peter Wason nel 1966. Si mostrano quattro carte, ciascuna con una lettera da un lato e un numero dall'altro; sul tavolo si vedono «E», «K», «4» e «7». La regola da controllare è «se una carta ha una vocale da un lato, allora ha un numero pari dall'altro». Quali carte bisogna girare? La maggior parte delle persone sceglie «E» e «4». La risposta corretta è «E» e «7». La carta «4» è inutile, perché qualunque lettera ci sia dietro la regola resta rispettata; la carta «7» è decisiva, perché una vocale sul retro sarebbe un controesempio. Girare il «7» significa usare la contronominale.

Lo stesso esperimento, riformulato con una regola familiare, come «se una persona beve alcolici, allora ha più di diciotto anni», viene risolto quasi da tutti. Le regole astratte mettono in difficoltà anche persone istruite, e la tendenza a cercare conferme invece di controesempi è uno degli errori di ragionamento più studiati. Riconoscerla è il primo passo per evitarla.

## Che cosa resta {#bilancio}

Severina riassume le cinque correzioni sul retro della copertina del registro. Un sintomo compatibile con una causa non dimostra la causa. Pochi successi non provano una regola, e un solo insuccesso basta a smentirla. «Non tutti» significa «almeno uno no». Prima di dividere per un'espressione, si controlla che non possa valere zero. Le percentuali successive si moltiplicano come fattori. Rodolfo aggiunge una riga: le serre si possono riaprire, purché ogni decisione poggi su prove controllate.

## Domande di controllo {#controllo}

::: esercizio Un altro sintomo [base]
«Se una lampada è guasta, il bancale si raffredda». Il bancale 6 è freddo. Che cosa puoi concludere? E se il bancale 6 fosse caldo?
>>> soluzione
Dal bancale freddo nulla di certo: il freddo può avere altre cause, e concludere che la lampada è guasta significa usare l'inversa. Dal bancale caldo segue, per contronominale, che nessuna lampada del bancale è guasta, purché la regola sia vera.
:::

::: esercizio Calo e recupero [base]
Un raccolto cala del 20% e poi aumenta del 25%. È tornato al valore iniziale?
>>> soluzione
Sì: $0{,}8\cdot1{,}25=1$. Il recupero richiede un aumento percentuale più grande del calo, perché si calcola sulla base ridotta. Chi risponde «c'è il 5% in più» somma le percentuali come se si riferissero alla stessa base.
:::

::: esercizio La divisione prudente [base]
Risolvi $x^3=4x$ senza perdere soluzioni.
>>> soluzione
$x^3-4x=x(x^2-4)=x(x-2)(x+2)=0$, quindi $x=0$, $x=2$ oppure $x=-2$. Dividendo per $x$ si perderebbe lo zero; prendendo la radice quadrata di $x^2=4$ come se valesse soltanto $x=2$ si perderebbe anche $-2$.
:::
