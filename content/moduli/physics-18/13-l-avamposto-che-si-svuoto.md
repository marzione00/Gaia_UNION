---
id: m13
titolo: L'avamposto che si svuotò
sottotitolo: Caso dell'avamposto abbandonato dopo una perdita d'aria, ricostruito dalla curva di pressione del suo registratore con l'equazione dei gas e con il flusso critico attraverso un foro, per stimare la grandezza della falla e il tempo che ebbero gli occupanti, accanto alla tragedia della Soyuz 11 del 1971
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: equazione del gas ideale; teoria cinetica della pressione; velocità quadratica media; pressioni parziali; leggi dei gas
fonti: Libro della galassia, capitolo «Gas ideali», paragrafo «Teoria cinetica dei gas»; per la Soyuz 11, le ricostruzioni pubblicate dalla NASA nei suoi messaggi di sicurezza («Descent into the void»)
c-cst: 0.5787*sqrt(1.4*287*293)
c-tau: 3*3600/ln(2)
c-ar: 40/(cst*tau)*1e6
c-dd: sqrt(4*ar/pi)
c-pcr: 1.893*pPa/1000
c-tf: tau*ln(100/(1.893*pPa/1000))/3600
c-taur: round(tau/100)*100
c-tau10: 40/(cst*pi*(0.01)^2/4)/60
---
## Il registratore dell'Excubitorium Nemo {#nemo}

L'Excubitorium Nemo era un modulo abitativo isolato, con un volume interno di circa 40 metri cubi, installato su una dorsale a mezza giornata di rover da {{colonia}} per sorvegliare un campo di geyser. Una notte, tre anni fa, il modulo perse la sua aria. I due occupanti se ne accorsero dall'allarme di pressione, indossarono le tute e raggiunsero il rover; nessuno si fece male. L'avamposto fu abbandonato, e la sua indagine fu affidata a Defne Kaya.

Il modulo è ancora lì, aperto sull'aria del pianeta. Defne vi torna con Oluwaseun Adeyemi per recuperare il registratore di pressione e trovare la falla. La memoria del registratore contiene la curva completa di quella notte: la pressione parte da 100 kPa, scende in modo regolare e dopo circa tre ore è dimezzata. Al mattino il modulo è alla pressione esterna.

## La falla dai dati {#falla}

La curva ha una forma riconoscibile: in tempi uguali la pressione si riduce dello stesso fattore. È una curva esponenziale, $p(t) = p_0\,e^{-t/\tau}$, con un tempo caratteristico $\tau$ che si ricava dal tempo di dimezzamento: $\tau = t_{1/2}/\ln 2 \approx {{taur|0}}$ secondi, poco più di quattro ore.

Per capire che cosa determina $\tau$, Defne usa la teoria cinetica. Se la pressione interna è più di circa 1,9 volte quella esterna, il gas esce da un foro a una velocità che non può superare quella del suono nel gas che si espande. Il flusso si dice critico, o strozzato, e la massa che esce ogni secondo è proporzionale alla pressione interna e all'area del foro, e indipendente dalla pressione esterna. Il flusso resta critico finché la pressione interna supera circa {{pcr|1}} kPa, cioè per quasi tutta la discesa.

Con un flusso proporzionale alla pressione, le moli nel modulo calano in proporzione a quante ce ne sono, e la curva è esponenziale. Il tempo caratteristico vale

$$\tau = \frac{V}{A\,c^*},$$

dove $V$ è il volume, $A$ l'area efficace del foro e $c^*$ una velocità di scarico che per l'aria a 293 K vale circa {{cst|0}} m/s, poco più di metà della velocità del suono. La formula vale se il gas resta alla temperatura delle pareti, una buona approssimazione per una perdita che dura ore.

Con $V = 40$ m³ e $\tau \approx {{taur|0}}$ s, l'area efficace del foro risulta di circa {{ar|1}} millimetri quadrati, pari a un foro circolare di circa {{dd|1}} millimetri di diametro. Il foro vero è un poco più grande, perché il gas non attraversa tutta l'area con la stessa velocità.

## La ricerca {#ricerca}

Una falla di una dozzina di millimetri quadrati è difficile da vedere in un modulo di 40 metri cubi, soprattutto se ha la forma di una fessura. Defne e Oluwaseun lo cercano dove le perdite sono più probabili: le guarnizioni dei portelli, i passaggi dei cavi, le saldature. Lo trovano in un passacavo sul pavimento: la guarnizione di gomma, irrigidita dal freddo notturno, si era staccata dal metallo lasciando una fessura sottile, lunga qualche centimetro. L'area della fessura è compatibile con la stima.

La ricostruzione spiega perché quella notte non ci furono vittime. Una perdita con un tempo caratteristico di quattro ore lascia il tempo di reagire: dopo dieci minuti la pressione è scesa di appena il 4 per cento, e l'allarme, tarato su un calo del 3 per cento, era già scattato. La pressione parziale dell'ossigeno scende a livelli pericolosi soltanto dopo un'ora o due. Al mattino, dopo circa {{tf|1}} ore, il flusso smette di essere critico e la pressione interna si avvicina lentamente a quella esterna.

## La Soyuz 11 {#soyuz}

Una perdita molto più rapida, nel 1971, uccise i tre cosmonauti della Soyuz 11, Georgij Dobrovolskij, Vladislav Volkov e Viktor Pacaev. Il 30 giugno, dopo ventitré giorni a bordo della prima stazione spaziale, la Saljut 1, la loro capsula si separò dal resto della navicella per il rientro. Lo strappo della separazione aprì una valvola di equalizzazione della pressione, che doveva aprirsi soltanto a pochi chilometri dal suolo per far entrare l'aria esterna. A più di cento chilometri di quota, la valvola si aprì sul vuoto.

La capsula era piccola, e i cosmonauti non indossavano tute pressurizzate, perché non c'era spazio per tre persone con le tute. Con un volume piccolo e un'apertura di quella grandezza, il tempo caratteristico era di poche decine di secondi: in meno di due minuti la pressione nella capsula era quasi nulla. I dati biomedici registrati mostrarono che i cosmonauti persero conoscenza in meno di un minuto. La capsula atterrò regolarmente, e le squadre di recupero trovarono i tre uomini senza vita ai loro posti.

Dopo l'incidente, i cosmonauti sovietici indossarono sempre una tuta pressurizzata durante il lancio e il rientro, e per alcuni anni gli equipaggi delle Soyuz scesero da tre a due persone, per fare spazio alle tute. La regola che ne nacque vale anche per la colonia: ogni volume abitato deve avere un tempo caratteristico di svuotamento abbastanza lungo da permettere una reazione, oppure le persone devono già avere addosso la protezione.

## Riassunto {#riassunto}

La curva di pressione di un modulo che perde aria da un piccolo foro è esponenziale, perché il flusso attraverso il foro è critico e proporzionale alla pressione interna. Il tempo caratteristico vale $\tau = V/(Ac^*)$, con $c^*$ circa metà della velocità del suono. Dal tempo di dimezzamento si ricava l'area della falla: per l'Excubitorium Nemo, un foro di una dozzina di millimetri quadrati, compatibile con la guarnizione staccata di un passacavo. Un tempo caratteristico di ore lascia tempo di reagire; nella Soyuz 11, con un volume piccolo e un'apertura grande, la pressione cadde quasi a zero in meno di due minuti, e la tragedia portò all'uso obbligatorio delle tute pressurizzate.

## Domande di controllo {#controllo}

::: esercizio Il foro doppio [base]
Se la falla dell'avamposto avesse avuto un'area doppia, quale sarebbe stato il tempo di dimezzamento?
>>> soluzione
Il tempo caratteristico è inversamente proporzionale all'area: si dimezza, e il tempo di dimezzamento scende a un'ora e mezza.
:::

::: esercizio Il modulo più grande [medio]
Un modulo di 400 metri cubi ha una falla uguale a quella dell'Excubitorium Nemo. Dopo quanto tempo la sua pressione si dimezza?
>>> soluzione
Il tempo caratteristico è proporzionale al volume: dieci volte più grande. Il tempo di dimezzamento sale a circa trenta ore.
:::

::: esercizio Un foro di un centimetro [medio]
Nell'Excubitorium Nemo, con un foro circolare di un centimetro di diametro, quanto varrebbe il tempo caratteristico?
>>> soluzione
$\tau = V/(Ac^*) = 40/({{cst|0}} \times \pi \times 0{,}01^2/4)$ secondi, circa {{tau10|0}} minuti.
:::
