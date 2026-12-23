---
id: m18
titolo: I limiti della spettroscopia a distanza
sottotitolo: Che cosa un'antenna non può dire
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:masso
concetti: righe spettrali; spettroscopia rotazionale; censimento delle molecole interstellari; transizioni molecolari; nube molecolare
fonti: C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, capitoli 1 e 4; B. A. McGuire, 2021 Census of Interstellar Molecules, Astrophysical Journal Supplement 259 (2022) 30; L. E. Snyder e altri, A Rigorous Attempt to Verify Interstellar Glycine, Astrophysical Journal 619 (2005) 914-930; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, capitoli 1, 4 e 6; Libro della galassia, capitolo «Elementi e molecole della vita nello spazio», sezione «Riconoscere le molecole a distanza»
---

## Che cosa il metodo fa bene {#bene}

La spettroscopia rotazionale identifica specie chimiche a migliaia di anni luce, ne misura l'abbondanza, la temperatura e la velocità, e lo fa con precisione che nessun'altra tecnica remota raggiunge.

Le identificazioni confermate sono quasi trecento, e nessuna è stata smentita quando i criteri sono stati applicati correttamente.

Questo modulo elenca quello che il metodo lascia fuori.

## Primo limite: le molecole simmetriche {#simmetriche}

Una molecola senza momento di dipolo permanente non ha spettro rotazionale.

La categoria comprende specie importantissime: l'idrogeno molecolare, l'azoto molecolare, l'anidride carbonica, il metano, l'acetilene, il benzene.

| Molecola | Dipolo | Osservabile per rotazione |
|---|---|---|
| H₂ | nullo | no |
| N₂ | nullo | no |
| CO₂ | nullo | no |
| CH₄ | nullo | no |
| C₂H₂ | nullo | no |
| CO | 0,11 debye | sì |
| H₂O | 1,85 debye | sì |
| HCN | 2,98 debye | sì |

La prima parte della tabella è composta da molecole che il censimento vede soltanto in altri modi: in assorbimento infrarosso nei ghiacci, oppure in transizioni vibrazionali nel gas caldo.

L'azoto molecolare, probabile serbatoio principale dell'azoto delle nubi, resta privo di osservazioni dirette in qualunque nube fredda.

## Secondo limite: la sensibilità dipende dal dipolo {#dipolo}

Fra le molecole osservabili, l'intensità delle righe cresce con il quadrato del momento di dipolo.

Il monossido di carbonio, con dipolo di 0,11 debye, emette debolmente per molecola, e si osserva facilmente soltanto perché è abbondantissimo.

Una specie con dipolo di 3 debye emette settecento volte di più per molecola, quindi si rileva a concentrazioni settecento volte minori.

Il censimento è quindi sbilanciato: le molecole molto polari sono sovrarappresentate, e quelle poco polari sono invisibili anche quando abbondano.

## Terzo limite: la fase solida {#solida}

Le molecole congelate sui grani non ruotano, quindi non emettono righe rotazionali.

Nelle nubi fredde la maggior parte del materiale è congelato, quindi la spettroscopia rotazionale vede la minoranza che resta nel gas.

Le misure infrarosse dei ghiacci colmano la lacuna e hanno tre svantaggi: richiedono una sorgente calda dietro la nube, hanno risoluzione spettrale molto minore, e le bande vibrazionali sono larghe e si sovrappongono, quindi distinguono le classi di legami invece delle singole specie.

## Quarto limite: la risoluzione angolare {#angolare}

Un'antenna singola mescola tutto quello che sta nel suo fascio.

Per l'antenna dell'avamposto, cinquantacinque secondi d'arco a 115 gigahertz corrispondono, alla distanza della nube vicina, a 0,11 anni luce, cioè a una regione che contiene molte strutture diverse.

Le abbondanze misurate sono quindi medie pesate su regioni eterogenee, e un segnale forte proveniente da una regione piccola è indistinguibile da un segnale debole diffuso.

## Quinto limite: la conversione in abbondanza {#conversione}

L'intensità di una riga dipende da tre cose insieme: quante molecole ci sono, a quale temperatura stanno, e quanto la riga sia otticamente spessa.

L'ultimo punto è il più insidioso. Se la riga è così intensa da assorbire la propria emissione, l'intensità osservata satura e non cresce più con l'abbondanza.

Il controllo si fa osservando l'isotopo raro della stessa specie, per esempio il monossido di carbonio con carbonio tredici, la cui abbondanza è settanta volte minore e la cui riga è quindi otticamente sottile.

Il rapporto fra le due intensità dovrebbe valere settanta, e in pratica vale fra cinque e venti nelle regioni dense, il che misura quanto la riga principale sia satura.

## Che cosa resta del metodo {#resta}

Dag Sørensen riassume la valutazione in tre punti.

**Il metodo è insostituibile per quello che fa.** Nessuna alternativa identifica specie chimiche a quelle distanze.

**Il metodo ha un campo di vista parziale e conosciuto.** I cinque limiti sono tutti quantificabili, e le correzioni si applicano.

**Il metodo va integrato.** I ghiacci richiedono l'infrarosso, la struttura richiede l'interferometria, le molecole simmetriche richiedono tecniche di assorbimento, e le conferme definitive richiedono campioni.

L'ultimo punto spiega perché la questione della glicina sia stata risolta da sonde invece che da antenne.

## Il masso {#masso}

Il modulo si tiene presso il masso erratico della piana orientale, che Mira Kovač usa per un'ultima osservazione.

Il masso è una condrite carbonacea di 1,4 tonnellate, la più grande trovata sul pianeta, e fu scoperta perché affiora in una piana di regolite chiara.

Nessuna osservazione a distanza avrebbe potuto dire che cosa contenesse. Ci sono volute una spedizione, una carotatrice e sei mesi di analisi.

L'osservazione generale è che le tecniche remote restringono il campo e le conclusioni definitive richiedono il contatto, e questa è la ragione per cui le missioni di ritorno di campioni valgono il loro costo.

## Domande {#esercizi}

::: esercizio Le molecole invisibili [medio]
Perché l'azoto molecolare non è mai stato osservato in una nube fredda?
>>> soluzione
Perché è simmetrico e privo di momento di dipolo permanente, quindi non ha spettro rotazionale. Le tecniche alternative non sono applicabili alle condizioni di una nube fredda.
:::

::: esercizio Il peso del dipolo [avanzato]
Di quanto è più facile rilevare una molecola con dipolo 3 D rispetto a una con 0,11 D, a parità di abbondanza?
>>> soluzione
L'intensità cresce con il quadrato del dipolo, quindi il rapporto vale $(3/0{,}11)^2 = 744$, cioè circa settecento volte.
:::

::: esercizio La riga satura [avanzato]
Come si riconosce che una riga è otticamente spessa?
>>> soluzione
Confrontandola con la riga dell'isotopo raro della stessa specie. Il rapporto delle intensità dovrebbe valere quanto il rapporto delle abbondanze isotopiche, circa settanta; valori molto minori indicano saturazione della riga principale.
:::

::: esercizio Remoto e diretto [base]
Perché la questione della glicina è stata risolta da sonde invece che da antenne?
>>> soluzione
Perché la spettrometria di massa su campioni conta le molecole direttamente, senza i problemi di coincidenza spettrale, di saturazione e di mescolamento spaziale che affliggono l'osservazione a distanza.
:::
