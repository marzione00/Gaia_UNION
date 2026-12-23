---
id: m07
titolo: L'azoto aggiunto al reattore
sottotitolo: Un errore sull'aggiunta di azoto, con il suo costo e la sua correzione
tipo: errore
livello: applica
minuti: 40
luogo: sito:faro
concetti: gas inerte a volume costante; gas inerte a pressione costante; variazione di pressione totale; principio di Le Chatelier; quoziente di reazione
fonti: M. Appl, Ammonia, Wiley-VCH, 1999, capitolo 3; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 15-6; O. Levenspiel, Chemical Reaction Engineering, 3ª edizione, Wiley, 1999, capitolo 5; Libro della galassia, capitolo «Perturbazioni dell’equilibrio», sezione «Che cosa lascia l’equilibrio dov’è»
---

## L'episodio {#episodio}

Il quaderno delle perturbazioni riporta l'episodio alla pagina ventidue, con la firma di Mateo Arrieta e la data del quinto anno della stazione.

Il reattore dell'ammoniaca lavora a centoventi bar, con una miscela di azoto e idrogeno in rapporto uno a tre. Un tecnico propose di aumentare la resa alzando la pressione totale a centocinquanta bar, senza modificare il compressore, immettendo azoto supplementare.

Il ragionamento era questo: la reazione riduce il numero di moli gassose, quindi un aumento di pressione la sposta verso l'ammoniaca; inoltre l'azoto è un reagente, quindi la sua aggiunta spinge anch'essa verso i prodotti. Due effetti concordi.

La proposta fu accolta, e la resa calò del nove per cento.

## Che cosa era sbagliato {#sbagliato}

Il primo errore è l'effetto della pressione. Aumentando la pressione totale con l'immissione di uno dei reagenti, l'aumento non equivale a una compressione. Comprimendo si riducono tutti i volumi molari insieme; immettendo azoto si aumenta la sua pressione parziale e si lasciano invariate le altre, se il volume è fisso.

Il quoziente, scritto in pressioni parziali, vale

$$Q = \frac{p_{\mathrm{NH_3}}^2}{p_{\mathrm{N_2}}\,p_{\mathrm{H_2}}^3} .$$

Aggiungendo azoto a volume costante, il denominatore cresce, il quoziente scende sotto la costante, e il sistema si sposta verso l'ammoniaca. In un recipiente chiuso il ragionamento regge; il reattore della stazione è un'altra cosa.

## Dove stava il problema {#problema}

Il reattore dell'impianto lavora in continuo invece che a volume chiuso. Il gas entra, attraversa il letto catalitico ed esce, e la grandezza che determina la resa è la composizione all'uscita per unità di gas trattato.

Immettendo azoto supplementare, la portata totale aumenta e il tempo di contatto nel letto diminuisce in proporzione. Il gas passa più in fretta, si avvicina meno all'equilibrio, e la frazione di ammoniaca all'uscita cala anche se la composizione di equilibrio sarebbe migliore.

C'è di più, e il conto quantitativo lo mostra. A pressione totale fissata, arricchire la miscela in azoto peggiora anche l'equilibrio: con il rapporto azoto su idrogeno portato da 1 a 3 fino a 1,45 a 3, la frazione di ammoniaca all'equilibrio scende dal 20,0 al 19,2 per cento.

La ragione è che il denominatore del quoziente contiene il prodotto $p_{\mathrm{N_2}} p_{\mathrm{H_2}}^3$, e a somma delle pressioni parziali fissata quel prodotto è massimo quando le pressioni stanno nel rapporto dei coefficienti, cioè uno a tre. Ogni scostamento da quel rapporto riduce il denominatore e con esso la pressione di ammoniaca di equilibrio.

Il tempo di contatto, intanto, cala del dieci per cento, perché la portata molare è cresciuta. I due effetti sommati spiegano la perdita del nove per cento registrata sull'impianto.

## La forma generale dell'errore {#forma}

Il quaderno enuncia l'errore in una riga: applicare il principio di Le Chatelier a un reattore in continuo come se fosse un recipiente chiuso.

In un recipiente chiuso, il sistema ha tutto il tempo di raggiungere il nuovo equilibrio, e il principio dà la risposta giusta. In un reattore in continuo, la composizione all'uscita dipende sia dall'equilibrio sia dal tempo di contatto, e una perturbazione che migliora il primo può peggiorare il secondo.

La distinzione vale per tre perturbazioni in particolare.

L'aggiunta di un reagente, che aumenta la portata e riduce il tempo di contatto.

L'aggiunta di un inerte, che fa lo stesso senza nemmeno il beneficio sull'equilibrio.

L'aumento di temperatura, che per una reazione esotermica peggiora l'equilibrio e migliora la cinetica, con un ottimo intermedio.

## La correzione {#correzione}

Mateo rifece il calcolo in forma corretta, con il modello del reattore invece che con il solo equilibrio.

Il rapporto ottimale fra azoto e idrogeno, per l'impianto della stazione, risultò di 1 a 3,05, cioè praticamente quello stechiometrico. Il risultato ha una spiegazione: la miscela stechiometrica massimizza il prodotto delle pressioni parziali al denominatore del quoziente, quindi dà la frazione di ammoniaca di equilibrio più alta a pressione totale fissata.

Il reattore fu riportato al rapporto stechiometrico, e la resa tornò al valore di prima. La proposta di salire a centocinquanta bar fu ripresa due anni dopo, con un compressore nuovo, e quella volta funzionò, perché la compressione aumenta la pressione senza aumentare la portata molare.

## Che cosa si registra oggi {#oggi}

L'episodio ha prodotto una modifica alla procedura. Ogni proposta di modifica alle condizioni del reattore deve riportare tre numeri: la frazione di equilibrio prima e dopo, il tempo di contatto prima e dopo, e la frazione effettiva attesa all'uscita calcolata con il modello cinetico.

Mateo fa notare ai tecnici nuovi che il primo numero è quello che si calcola in cinque minuti e il terzo è quello che conta, e che l'unica ragione per calcolare il primo è che un peggioramento dell'equilibrio rende inutile il resto del lavoro.

## Domande {#esercizi}

::: esercizio Il reattore chiuso e quello in continuo [base]
Perché il principio di Le Chatelier dà la risposta giusta in un recipiente chiuso e può sbagliarla in un reattore in continuo?
>>> soluzione
Perché in un recipiente chiuso il sistema raggiunge il nuovo equilibrio, mentre in un reattore in continuo la composizione all'uscita dipende anche dal tempo di contatto, che la perturbazione può ridurre.
:::

::: esercizio Il rapporto stechiometrico [medio]
Perché la miscela stechiometrica massimizza la frazione di ammoniaca all'equilibrio a pressione totale fissata?
>>> soluzione
Perché massimizza il prodotto $p_{\mathrm{N_2}} p_{\mathrm{H_2}}^3$ al denominatore del quoziente, a somma delle pressioni parziali fissata, quindi massimizza la pressione di ammoniaca che soddisfa la condizione di equilibrio.
:::

::: esercizio I tre numeri [medio]
Quali tre numeri la procedura richiede oggi per ogni proposta di modifica, e perché il primo da solo non basta?
>>> soluzione
Frazione di equilibrio prima e dopo, tempo di contatto prima e dopo, frazione effettiva attesa all'uscita. Il primo da solo ignora che la perturbazione può ridurre il tempo di contatto, peggiorando la resa reale.
:::

::: esercizio La compressione vera [avanzato]
Perché salire a centocinquanta bar con un compressore nuovo funzionò, mentre immettere azoto fallì?
>>> soluzione
Perché la compressione aumenta la pressione senza aumentare la portata molare, quindi migliora l'equilibrio senza accorciare il tempo di contatto. L'immissione di azoto aumentava la portata e accorciava il contatto.
:::
