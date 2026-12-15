---
id: m10
titolo: Il propellente della navetta
sottotitolo: Quanto ghiaccio, quanta energia e quanto ossigeno in più servono per un volo della navetta di {{colonia}}, e quale propellente conviene scegliere
tipo: caso
livello: applica
minuti: 45
luogo: sito:spedizione
concetti: rapporti molari nelle reazioni; conversioni fra massa, moli e particelle; massa molare; moli di elettroni e costante di Faraday; quantità di sostanza
fonti: G. P. Sutton, O. Biblarz, Rocket Propulsion Elements, 9ª edizione, Wiley, 2017, capitoli sui propellenti liquidi e sul rapporto di miscela; NASA, Mars Design Reference Architecture 5.0, NASA/SP-2009-566, 2009, per l'uso delle risorse locali nella produzione di propellente; Libro della galassia, capitolo «Mole e quantità di sostanza»
c-mp: 12000
c-of: 6
c-mox: mp*of/(of+1)
c-mf: mp/(of+1)
c-nox: mox*1000/31.998
c-nf: mf*1000/2.016
c-rmol: nf/nox
c-ex: (rmol/2-1)*100
c-nw: nf
c-mw: nw*18.015/1000
c-no2p: nw/2
c-mo2p: no2p*31.998/1000
c-extra: mo2p-mox
c-days: extra/(60*0.84)
c-en: nf*2*96485.33*1.8/3.6e6
c-liq: mf*10
c-of2: 3.5
c-mch: mp/(of2+1)
c-mox2: mp-mch
---
## La richiesta {#richiesta}

La navetta di {{colonia}} collega il campo della prima spedizione, dove si trova la piazzola di lancio, con il porto in orbita. Yuki Takahashi, l'ingegnera che la mantiene in servizio, ha presentato al consiglio della colonia il fabbisogno per la prossima stagione: ogni volo di andata e ritorno richiede circa {{mp|0}} chilogrammi di propellente, una miscela di idrogeno e ossigeno liquidi bruciati nel rapporto di miscela di {{of|0}} chilogrammi di ossigeno per ogni chilogrammo di idrogeno. Il consiglio chiede due cose: quanta acqua e quanta energia servono per produrlo, e se esiste un'alternativa migliore.

## Le moli del propellente {#moli}

Con un rapporto di miscela di {{of|0}} a 1, i {{mp|0}} chilogrammi di propellente comprendono circa {{mox|0}} chilogrammi di ossigeno e {{mf|0}} di idrogeno. In moli, sono circa {{nox|0}} moli di ossigeno molecolare e {{nf|0}} moli di idrogeno molecolare. Il rapporto fra le moli di idrogeno e di ossigeno vale circa {{rmol|2}}, più del rapporto stechiometrico di 2 a 1 della reazione

$$2\,\mathrm{H_2} + \mathrm{O_2} \rightarrow 2\,\mathrm{H_2O} .$$

L'idrogeno è in eccesso di circa il {{ex|0}}% rispetto all'ossigeno. La scelta è voluta: i motori a idrogeno e ossigeno lavorano con miscele ricche di idrogeno perché i gas di scarico, contenendo molecole più leggere, escono dall'ugello più veloci, e la spinta per chilogrammo di propellente aumenta. In massa, la miscela stechiometrica avrebbe un rapporto di circa otto a uno; il rapporto di sei a uno è un compromesso fra velocità dei gas di scarico, temperatura della camera di combustione e volume dei serbatoi, perché l'idrogeno liquido è molto poco denso.

## Quanta acqua {#acqua}

L'idrogeno e l'ossigeno vengono dall'elettrolisi dell'acqua, che li produce nel rapporto fisso di due moli di idrogeno per una di ossigeno. Per ottenere {{nf|0}} moli di idrogeno servono altrettante moli d'acqua, cioè circa {{mw|0}} chilogrammi. La stessa elettrolisi produce però {{no2p|0}} moli di ossigeno, circa {{mo2p|0}} chilogrammi, più di quanto serva alla navetta. L'idrogeno è il prodotto che limita: per averne abbastanza si produce ossigeno in eccesso.

L'eccesso, circa {{extra|0}} chilogrammi per volo, ha un uso prezioso. Con un consumo di circa 0,84 chilogrammi di ossigeno al giorno per persona, basta a far respirare i sessanta coloni per circa {{days|0}} giorni. Il consiglio può quindi trattare la produzione di propellente e quella di ossigeno respirabile come un'unica attività, e ridurre di conseguenza il lavoro normale delle celle.

## Quanta energia {#energia}

Ogni mole di idrogeno richiede due moli di elettroni. Con le celle della colonia, che lavorano a circa 1,8 volt, l'energia elettrica per l'elettrolisi è

$$E = n_{\mathrm{H_2}} \times 2 F \times 1{,}8\un{V} \approx {{en|0}}\un{kWh}$$

per ogni volo. A questa si aggiungono l'energia per fondere e purificare il ghiaccio, piccola in confronto, e quella per liquefare i gas. La liquefazione dell'idrogeno è la voce più pesante dopo l'elettrolisi: gli impianti terrestri consumano circa dieci chilowattora per chilogrammo, cioè circa {{liq|0}} chilowattora per volo. Il freddo del pianeta aiuta poco, perché l'idrogeno liquido deve stare sotto i 253 gradi sotto zero, molto più in basso dei {{Tc|0}} gradi del suolo; aiuta di più con l'ossigeno, che liquefa a meno 183 gradi e ha bisogno di meno lavoro di raffreddamento a partire da un ambiente già freddo.

## L'alternativa del metano {#metano}

Pochi mesi fa il laboratorio di Bastien Leclerc ha trovato metano intrappolato nel ghiaccio di un nuovo fronte di scavo. Yuki propone di valutare un propellente di metano e ossigeno, già usato da alcuni motori terrestri. La combustione completa è

$$\mathrm{CH_4} + 2\,\mathrm{O_2} \rightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O} ,$$

e i motori lavorano con un rapporto di miscela intorno a 3,5 chilogrammi di ossigeno per chilogrammo di metano. Per la stessa massa di propellente servirebbero circa {{mch|0}} chilogrammi di metano e {{mox2|0}} di ossigeno.

| Criterio | Idrogeno e ossigeno | Metano e ossigeno |
|---|---|---|
| Spinta per chilogrammo | più alta | più bassa, circa il 20% in meno |
| Temperatura di stoccaggio | −253 °C per l'idrogeno | −161 °C per il metano |
| Densità del combustibile liquido | 0,07 kg/L | 0,42 kg/L |
| Origine del combustibile | acqua, abbondante | metano nel ghiaccio, quantità da accertare |
| Energia per produrre il combustibile | elettrolisi, molto alta | estrazione e purificazione, bassa |

Il confronto non dà una risposta univoca. Il metano è più facile da conservare e richiede serbatoi più piccoli, e se il ghiaccio ne contiene abbastanza costa molto meno energia. Ma la spinta per chilogrammo è minore, e servirebbe più propellente per lo stesso volo. Soprattutto, la quantità di metano disponibile resta ignota, perché Bastien ha analizzato un solo fronte.

## La sicurezza dei serbatoi {#sicurezza}

Yuki aggiunge al suo rapporto una nota sulla sicurezza, che si legge anch'essa in moli. I serbatoi di idrogeno liquido assorbono un poco di calore dall'esterno anche se ben isolati, e una piccola frazione del liquido evapora ogni giorno. Il gas che si forma va sfiatato per non far salire la pressione. Sulla piazzola della spedizione, all'aperto, nel vuoto del pianeta, lo sfiato si disperde senza pericolo; nei locali chiusi della colonia, invece, ogni mole di idrogeno liberata in un ambiente con ossigeno è una potenziale miscela infiammabile. Per questo la produzione e lo stoccaggio del propellente avvengono lontano dalle cupole abitate, e il trasferimento alla navetta si fa con tubazioni esterne.

## La decisione {#decisione}

Il consiglio decide di mantenere per la prossima stagione il propellente a idrogeno e ossigeno, che usa una risorsa sicura, e di finanziare una campagna di analisi del ghiaccio per stimare le riserve di metano. Se la campagna confermerà riserve sufficienti, la navetta potrà essere modificata per bruciare metano, liberando energia elettrica per le serre. La decisione ha una base quantitativa, fatta di moli e chilowattora, e una base prudenziale: fra due opzioni, la colonia sceglie quella che non dipende da un dato ancora incerto.

## Domande di controllo {#controllo}

::: esercizio Il rapporto stechiometrico [base]
Qual è il rapporto di miscela in massa che corrisponde alla miscela stechiometrica di idrogeno e ossigeno?
>>> soluzione
Due moli di idrogeno, 4,032 grammi, per una mole di ossigeno, 31,998 grammi: il rapporto è $31{,}998/4{,}032 \approx 7{,}94$ chilogrammi di ossigeno per chilogrammo di idrogeno.
:::

::: esercizio Un rapporto di miscela diverso [medio]
Se il motore lavorasse con un rapporto di miscela di 5 a 1, a parità di massa totale di propellente, l'acqua da elettrolizzare aumenterebbe o diminuirebbe? Perché?
>>> soluzione
Aumenterebbe. Con un rapporto di 5 a 1 l'idrogeno sale a un sesto della massa totale, cioè 2000 chilogrammi invece di {{mf|0}}; l'acqua necessaria dipende dall'idrogeno, il prodotto che limita, e cresce nella stessa proporzione, di circa il 17%.
:::
