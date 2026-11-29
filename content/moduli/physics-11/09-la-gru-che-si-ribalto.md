---
id: m09
titolo: La gru che si ribaltò
sottotitolo: Il registro di un relitto racconta come una gru da scarico si ribaltò sollevando un carico che la sua targa diceva leggero, e come due errori, uno sulla portata e uno sulla gravità del pianeta, nascano dallo stesso equivoco sui momenti
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: stabilità e ribaltamento; momento di una forza; braccio e retta d'azione; baricentro; leve e vantaggio meccanico; condizioni di equilibrio del corpo rigido
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafi «Le leve» e «Baricentro e stabilità»; il registro del relitto è di fantasia, e i dati della gru sono arrotondati
c-mr: 20*3
---
## Il relitto e la gru {#relitto}

Sulla costa a sud di {{colonia}} giace lo scafo di una nave da carico che si arenò negli anni della fondazione e servì a lungo da magazzino. Sul ponte c'è ancora la gru da scarico, piegata su un fianco, con il braccio spezzato fra le rocce. Diego Salvatierra ci porta Kofi Asante: nella cabina della gru è rimasto il registro di bordo, e l'ultima pagina racconta l'incidente. La gruista doveva scaricare un generatore di cinque tonnellate su una chiatta accostata alla nave. La targa della gru diceva «portata massima 18 t». Cinque tonnellate sembravano poche, e la gruista allungò il braccio per raggiungere la chiatta, lontana, senza riposizionare la gru. Il carico si staccò dal ponte, il braccio scese, e la gru si inclinò fino a ribaltarsi.

## L'errore sulla portata {#portata}

L'errore sta nella lettura della targa. Una gru si ribalta attorno alla linea che unisce i suoi appoggi più vicini al carico, gli stabilizzatori che si allargano sul ponte. Il carico, appeso alla punta del braccio, ha un momento rispetto a quella linea pari al suo peso per la distanza orizzontale fra la linea e il gancio. La gru, con il suo contrappeso, ha un momento opposto, pari al suo peso per la distanza del suo baricentro dalla stessa linea. La gru resta in piedi finché il secondo momento supera il primo.

La grandezza che conta, dunque, è un momento, e la portata di una gru dipende dalla distanza a cui si solleva. Le «18 t» della targa erano la portata al raggio minimo, con il gancio vicino alla gru. Il manuale della gru, che Kofi trova nella cabina, conteneva una tabella con la portata per ogni raggio.

## I numeri {#numeri}

La gru, contrappeso compreso, pesava 20 tonnellate, con il baricentro a mezzo metro dietro l'asse di rotazione, dalla parte opposta al braccio. Gli stabilizzatori anteriori stavano a 2,5 m dall'asse. Rispetto alla linea degli stabilizzatori, il peso della gru aveva quindi un braccio di 3 m, e un momento stabilizzante di {{mr|0}} tonnellate metro, moltiplicate per la gravità.

Un carico appeso a un raggio $R$ dall'asse ha un braccio $R - 2{,}5$ m rispetto agli stabilizzatori. Al raggio di 5 m, il braccio è di 2,5 m, e la gru si sarebbe ribaltata soltanto con 24 tonnellate; la portata di targa, 18 t, è i tre quarti di quel valore, un margine di sicurezza comune per le gru mobili. A 15 m, invece, il braccio sale a 12,5 m, e la gru si ribalta già con 4,8 tonnellate. La portata ammessa a quel raggio, con lo stesso margine, era di 3,6 t. Il generatore da cinque tonnellate, portato a 15 m, faceva un momento di 62,5 tonnellate metro, oltre il limite di 60.

La tabella del manuale riportava proprio questi valori, e la gruista, leggendo soltanto la targa, aveva scambiato un momento per un peso. Le gru moderne hanno un limitatore di momento, un dispositivo che misura il carico e il raggio e blocca il movimento quando il loro prodotto si avvicina al limite. La gru della nave ne aveva uno, disattivato da tempo, come annota il registro.

## Il secondo errore {#gravita}

Nella stessa pagina la gruista aveva scritto una giustificazione: su {{pianeta}} la gravità è più bassa che sulla Terra, quindi la gru regge di più. L'argomento sembra ragionevole, perché qui il generatore pesa circa un quinto in meno che sulla Terra. È sbagliato per il ribaltamento. Il momento del carico è proporzionale alla sua massa per la gravità per il braccio; il momento stabilizzante, alla massa della gru per la gravità per il suo braccio. La gravità moltiplica entrambi i momenti e lascia intatto il loro rapporto, e la gru si ribalta con lo stesso carico, in tonnellate, su qualsiasi pianeta. Una gravità più bassa riduce il carico in newton, ma riduce nella stessa proporzione anche il peso del contrappeso che lo bilancia.

La gravità più bassa aiuta invece la resistenza delle strutture: il braccio, i cavi e il gancio sono sollecitati dal peso del carico, e qui lavorano un poco meno che sulla Terra. Le tabelle di portata delle gru della colonia, per questo, hanno due colonne: una per il ribaltamento, uguale a quella terrestre, e una per la resistenza del braccio, più generosa. La portata ammessa è sempre la più piccola delle due.

## Che cosa avrebbe dovuto fare {#correzione}

Diego elenca a Kofi le scelte corrette. Avvicinare la gru alla chiatta, o la chiatta alla nave, in modo da sollevare il generatore a un raggio minore. Leggere la tabella di portata per il raggio effettivo, al posto della targa. Tenere attivo il limitatore di momento. Allargare gli stabilizzatori al massimo, perché spostare la linea di ribaltamento verso il carico riduce il braccio del carico e aumenta quello della gru. E fare attenzione al vento: nell'aria densa del pianeta, una raffica sul carico e sul braccio aggiunge un momento ribaltante che le tabelle terrestri non prevedono.

## Il limitatore di momento {#limitatore}

Kofi smonta, con il permesso di Diego, il limitatore di momento della gru del relitto, rimasto nella cabina. È una scatola collegata a due sensori: una cella di carico sul cavo del gancio, che misura il peso sollevato, e un sensore d'angolo alla base del braccio, che misura l'inclinazione del braccio e quindi, nota la sua lunghezza, il raggio. Un piccolo calcolatore moltiplica il carico per il raggio, confronta il prodotto con la tabella di portata e, quando si avvicina al limite, accende una spia; al limite, blocca i movimenti che aumenterebbero il momento, cioè sollevare il carico o allungare e abbassare il braccio, e lascia liberi soltanto quelli che lo riducono. Nel registro, un tecnico aveva annotato che il limitatore «scattava troppo spesso» e lo aveva escluso: è la decisione che, più della lettura sbagliata della targa, ha permesso l'incidente.

## Domande di controllo {#controllo}

::: esercizio Il raggio giusto [base]
Con i dati della gru del relitto, a quale raggio massimo si sarebbe potuto sollevare il generatore da cinque tonnellate rispettando il margine dei tre quarti?
>>> soluzione
Il momento ammesso è $0{,}75 \times 60 = 45$ tonnellate metro. Il braccio del carico può valere al massimo $45/5 = 9$ m, e il raggio $9 + 2{,}5 = 11{,}5$ m.
:::

::: esercizio Il contrappeso [base]
Se si aggiungessero 4 tonnellate di contrappeso, con il baricentro a 3 m dietro l'asse, di quanto crescerebbe il momento stabilizzante?
>>> soluzione
Il nuovo contrappeso ha un braccio di $3 + 2{,}5 = 5{,}5$ m rispetto agli stabilizzatori: il momento cresce di $4 \times 5{,}5 = 22$ tonnellate metro, da 60 a 82.
:::

::: esercizio Sulla Luna [medio]
Sulla Luna, con un sesto della gravità terrestre, la stessa gru si ribalterebbe con un carico più grande, più piccolo o uguale, allo stesso raggio?
>>> soluzione
Uguale, in tonnellate: la gravità moltiplica entrambi i momenti, e il confronto non cambia.
:::
