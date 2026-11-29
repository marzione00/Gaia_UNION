---
id: m17
titolo: L'equilibrio in una pagina
sottotitolo: Le grandezze, le condizioni e il metodo della statica dei corpi rigidi riassunti nella lavagna che Marta tiene nel cantiere, con le trappole più frequenti e i numeri che il pianeta cambia
tipo: sintesi
livello: base
minuti: 20
luogo: base
concetti: momento di una forza; braccio e retta d'azione; momento come prodotto vettoriale; coppia di forze; condizioni di equilibrio del corpo rigido; scelta del polo; reazioni vincolari; leve e vantaggio meccanico; baricentro; stabilità e ribaltamento; attrito nell'equilibrio
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», tutti i paragrafi; lavagna di cantiere di Marta Kovač a {{colonia}}
c-gr: 1/gRel
---
## La lavagna del cantiere {#lavagna}

Nella baracca del cantiere, accanto ai disegni delle passerelle, Marta Kovač tiene una lavagna su cui ha scritto le formule e le regole che usa per ogni verifica di equilibrio. I nuovi assunti la fotografano il primo giorno. Qui la lavagna è trascritta voce per voce, con una nota di commento.

## Le grandezze {#grandezze}

**Momento di una forza.** $\tau = F\,b$, in N·m, dove il braccio $b$ è la distanza fra l'asse e la retta d'azione della forza. In forma vettoriale, $\vec\tau = \vec r \times \vec F$, perpendicolare al piano di $\vec r$ e $\vec F$. Nei problemi piani si dà un segno: positivo per le rotazioni antiorarie.

**Coppia.** Due forze uguali e opposte su rette parallele distinte. Risultante nulla, momento $F\,d$ uguale rispetto a ogni polo.

**Baricentro.** Il punto in cui si può pensare applicato il peso di un corpo esteso. In un campo uniforme coincide con il centro di massa; per un corpo composto è la media dei baricentri delle parti pesata con le masse. Può cadere fuori dal corpo.

**Vantaggio meccanico.** Per una leva, il rapporto fra il braccio della forza motrice e quello della forza resistente. Maggiore di uno nelle leve di secondo genere, minore di uno in quelle di terzo, qualsiasi in quelle di primo.

**Reazioni vincolari.** Le forze che i vincoli esercitano sul corpo: un appoggio liscio dà una forza perpendicolare alla superficie; una cerniera una forza in qualsiasi direzione del piano; un incastro una forza e un momento; una fune o un tirante soltanto una trazione lungo il proprio asse.

## Le condizioni {#condizioni}

**Equilibrio di un corpo rigido.** $\sum \vec F_\text{est} = \vec 0$ e $\sum \vec\tau_\text{est} = \vec 0$. Nel piano sono tre equazioni: due per le componenti della risultante, una per i momenti.

**Indipendenza dal polo.** Se la risultante è nulla, il momento totale è lo stesso rispetto a ogni punto.

**Tre forze.** Un corpo in equilibrio sotto tre forze non parallele le riceve concorrenti in un punto; sotto due forze, uguali, opposte e sulla stessa retta.

**Ribaltamento.** Un corpo appoggiato resta in piedi finché la verticale del baricentro cade dentro la base d'appoggio. Inclinato lentamente attorno a uno spigolo, si ribalta quando $\tan\theta$ supera il rapporto fra la distanza orizzontale del baricentro dallo spigolo e la sua altezza.

**Tipi di equilibrio.** Stabile se un piccolo spostamento solleva il baricentro, instabile se lo abbassa, indifferente se lo lascia alla stessa quota.

**Attrito statico.** Una reazione tangente alla superficie che può crescere fino a $\mu N$. Una scala omogenea appoggiata a una parete liscia resta ferma se $\mu \geq 1/(2\tan\theta)$.

## Il metodo {#metodo}

1. Si isola il corpo e si disegnano tutte le forze esterne nel loro punto di applicazione, i pesi nei baricentri.
2. Si contano le incognite: nel piano, più di tre segnalano un problema che le sole equazioni dell'equilibrio lasciano indeterminato.
3. Si scrivono le componenti della risultante.
4. Si sceglie il polo dove agiscono più incognite e si scrive l'equazione dei momenti, con i segni.
5. Si risolve, e si controlla con i momenti rispetto a un secondo polo.
6. Si verifica che le reazioni abbiano un verso possibile: un appoggio che dovrebbe tirare, o una fune che dovrebbe spingere, indicano che il vincolo si stacca o si allenta.

## Gli ordini di grandezza {#ordini}

La lavagna riporta anche qualche numero di riferimento, utile per accorgersi degli errori grossolani. Un bullone di una ruota di rover si serra con circa cento newton metro; una maniglia di porta si apre con pochi newton metro; il momento d'incastro di una pensilina da insegna è di qualche centinaio di newton metro; quello alla base di un traliccio nella tempesta, di centinaia di kilonewton metro. Un muscolo che regge un oggetto in mano tira con una forza di molte volte il peso dell'oggetto, e un'articolazione del corpo riceve forze di qualche volta il peso del corpo. Un coefficiente d'attrito statico fra materiali comuni sta quasi sempre fra 0,2 e 1. Un risultato molto lontano da questi valori va ricontrollato prima di essere usato.

## Le trappole {#trappole}

- Misurare il braccio fino al punto di applicazione della forza, invece che fino alla sua retta d'azione.
- Dimenticare il peso della trave, o metterlo in un punto diverso dal baricentro.
- Scambiare la portata di una gru, che è un momento, per un peso.
- Usare un coefficiente d'attrito come se fosse un valore esatto, quando le tabelle danno un intervallo.
- Pensare che la gravità più bassa renda più stabile una gru o una scala: nei problemi di ribaltamento e di scivolamento la gravità moltiplica tutti i momenti e si semplifica.
- Fidarsi di una struttura su quattro appoggi come se le reazioni fossero sempre uguali.

## I numeri del pianeta {#numeri}

Su {{pianeta}} la gravità vale {{g|2}} metri al secondo quadrato, e tutte le reazioni dovute al peso sono circa {{gr|2}} volte più piccole delle corrispondenti terrestri. L'aria, invece, è più densa di quella terrestre, e i momenti del vento sono più grandi. La lavagna di Marta riporta, per questo, una riga in rosso: per le strutture alte, leggere ed esposte, il caso critico è quasi sempre la tempesta, e i tiranti ancorati alla roccia valgono più del cemento. Il paragrafo [«Le leve»](unit:physics-11#g-leve) del libro e quello sul [baricentro e la stabilità](unit:physics-11#g-baricentro) completano il riassunto.

## Domande per controllarsi {#controllo}

::: esercizio Il braccio giusto [base]
Una forza di 40 N è applicata a 50 cm da un perno, lungo una retta che passa a 30 cm dal perno. Quanto vale il momento?
>>> soluzione
Conta la distanza della retta d'azione: $40 \times 0{,}30 = 12$ N·m.
:::

::: esercizio Il vincolo che si stacca [medio]
Calcolando le reazioni di una trave appoggiata con un carico molto sporgente oltre un appoggio, uno studente trova una reazione negativa sull'altro appoggio. Che cosa significa?
>>> soluzione
Che l'appoggio dovrebbe tirare la trave verso il basso, cosa impossibile per un appoggio semplice: la trave si solleva da quell'appoggio e ruota attorno all'altro, a meno di ancorarla.
:::
