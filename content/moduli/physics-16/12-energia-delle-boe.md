---
id: m12
titolo: Quanta energia disperdono le boe della laguna
sottotitolo: Una stima di Fermi con ipotesi dichiarate
tipo: stima
livello: base
minuti: 15
luogo: raro:masso, raro:barcane
concetti: energia cinetica e potenziale elastica; legge di Hooke e costante elastica; limiti del modello ideale (grandi ampiezze, attrito); periodo e frequenza
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezioni 5.4 e 5.6; i numeri della colonia sono ipotesi dichiarate nel testo
c-Nb: 400
c-Sb: 0.25
c-kb: 1000*g*Sb
c-Ab: 0.02
c-Eb: 0.5*kb*Ab^2
c-fl: 0.3
c-Pw: 3
c-ncyc: dayH*3600/Pw
c-Eday: Eb*fl*ncyc
c-Etot: Eday*Nb
c-Pmean: Etot/(dayH*3600)
c-sun: 0.25*S*0.5
---
## La domanda {#domanda}

Un colono con la passione per le energie rinnovabili, seduto sul grande masso che domina la laguna, guarda le centinaia di boe delle passerelle che ondeggiano con le onde e si chiede se valga la pena di raccoglierne l'energia. Prima di progettare qualunque cosa, conviene stimare l'ordine di grandezza: quanta energia disperdono in un giorno le boe della laguna? Una stima di questo tipo, fatta con ipotesi grossolane ma dichiarate, si chiama stima di Fermi, dal fisico Enrico Fermi che amava porre ai suoi studenti domande di questo genere.

## Le ipotesi {#ipotesi}

1. Le passerelle poggiano su circa {{Nb}} boe. Si arriva al numero contando le campate visibili dal masso e moltiplicando per le boe di ogni campata; un errore del doppio non cambia la conclusione.
2. Ogni boa ha una sezione di circa {{Sb|2}} m² e quindi, come calcolato nel primo capitolo di campo, una costante elastica $k = \rho g S \approx {{kb|0}}\un{N/m}$ sul pianeta.
3. Con un mare leggero le onde fanno oscillare le boe con un'ampiezza tipica di {{Ab|2}} m, al ritmo delle onde, con un periodo di circa {{Pw}} s.
4. L'acqua smorza fortemente il moto: in ogni ciclo la boa perde circa il {{fl|1}} della sua energia, cioè il 30%, che le onde restituiscono nel ciclo successivo.
5. Le onde sono presenti per tutto il giorno del pianeta, di circa {{dayH|1}} ore.

## Il calcolo {#calcolo}

L'energia di oscillazione di una boa è $\frac12 k A^2 \approx {{Eb|2}}\un{J}$. In un ciclo ne viene dispersa la frazione indicata, e i cicli in un giorno sono circa {{ncyc|0}}. L'energia dispersa da una boa in un giorno è dunque

$$E_{\text{boa}} \approx {{Eb|2}}\un{J} \times {{fl|1}} \times {{ncyc|0}} \approx {{Eday|0}}\un{J},$$

e per tutte le boe circa {{Etot|0}} J, poco più di un megajoule. Distribuita sul giorno, corrisponde a una potenza media di circa {{Pmean|0}} W.

## Il confronto e la conclusione {#conclusione}

Un numero ha senso solo se confrontato con qualcosa. La luce della stella che arriva sulla superficie di {{pianeta}}, mediata fra giorno e notte e tenendo conto delle nubi in modo grossolano, è dell'ordine di {{sun|0}} watt per ogni metro quadrato. Un solo metro quadrato di pannello solare, con un rendimento del 20%, darebbe in media alcune decine di watt: più di tutte le boe della laguna messe insieme.

La conclusione della stima è netta: raccogliere l'energia delle boe delle passerelle non conviene. Le macchine che sfruttano davvero il moto ondoso funzionano in mare aperto, con onde alte metri invece che centimetri; poiché l'energia cresce con il quadrato dell'ampiezza, un'onda cento volte più alta porta diecimila volte più energia per ogni boa. La stima ha anche mostrato dove guardare: il fattore decisivo è l'ampiezza, molto più del numero delle boe.

## Domanda di controllo {#controllo}

::: esercizio La stima più sensibile [base]
Quale delle ipotesi, se fosse sbagliata del doppio, cambierebbe di più il risultato?
>>> soluzione
L'ampiezza: l'energia è proporzionale al suo quadrato, quindi un'ampiezza doppia quadruplica il risultato. Un errore del doppio sul numero delle boe, sulla frazione dispersa o sul periodo delle onde cambia il risultato soltanto del doppio.
:::
