---
id: m12
titolo: Quanti giorni per riempire le vasche
sottotitolo: Una stima di Fermi che usa i logaritmi per contare i raddoppi
tipo: stima
livello: base
minuti: 20
luogo: raro:barcane, minore:grotta
concetti: tempo di raddoppio; definizione di logaritmo; cambiamento di base; crescita additiva e crescita moltiplicativa; limiti della crescita esponenziale e modello logistico
fonti: NASA, Human Integration Design Handbook (2014), consumo medio di ossigeno di un astronauta; dati medi di produttività delle colture di microalghe in vasche aperte, ordine di grandezza da manuali di biotecnologia algale; i numeri della colonia sono ipotesi dichiarate
c-col: 120
c-o2: 0.84
c-prod: 28
c-sup: o2*1000/prod
c-atot: col*sup
c-dens: 300
c-mtot: atot*dens/1000
c-m0: 0.001
c-ratio: mtot/m0
c-n: log2(ratio)
c-t2: 2.64
c-days: n*t2
c-n10: log10(ratio)
c-dd: t2*4
c-lo: days-dd
c-hi: days+dd
c-t4: 4
c-days4: n*t4
---
## La domanda {#domanda}

Seduto sulla cresta di una duna da cui si vedono le cupole della colonia, un giovane colono si pone una domanda pratica. La colonia vuole produrre una parte del proprio ossigeno con le alghe delle serre. Se una nave portasse dalla Terra una sola provetta di alghe, un grammo, quanti giorni servirebbero per avere vasche piene abbastanza da fornire ossigeno a tutti? Nessuno conosce i numeri esatti; una stima di Fermi, con ipotesi dichiarate e arrotondate, basta per capire se si parla di settimane o di anni.

## Le ipotesi {#ipotesi}

1. La colonia ha circa {{col}} abitanti.
2. Una persona consuma circa {{o2|2}} kg di ossigeno al giorno: è il valore medio usato dalla NASA per gli astronauti.
3. Una vasca di alghe ben illuminata produce circa {{prod}} grammi di ossigeno al giorno per metro quadrato. La luce della stella sul pianeta è abbondante, ma le alghe sfruttano la luce intensa in modo poco efficiente; il valore è un ordine di grandezza ragionevole per colture curate.
4. Una vasca in piena produzione contiene circa {{dens}} grammi di alghe per metro quadrato.
5. Finché c'è spazio e nutrimento, le alghe raddoppiano la loro massa ogni {{t2|2}} giorni, il valore misurato nelle serre della colonia.

## Il calcolo {#calcolo}

Ogni abitante ha bisogno di ${{o2|2}}\un{kg} \div {{prod}}\un{g/m^2}$ al giorno, cioè di circa {{sup|0}} metri quadrati di vasche. Per tutta la colonia servono circa {{atot|0}} metri quadrati, che a regime contengono circa {{mtot|0}} chilogrammi di alghe.

Dalla provetta di un grammo si deve arrivare a circa {{mtot|0}} chilogrammi, cioè a un fattore di circa {{ratio}}. Quanti raddoppi servono? Il numero di raddoppi è il logaritmo in base 2 del fattore:

$$n = \log_2 {{ratio}} = \frac{\log_{10} {{ratio}}}{\log_{10} 2} \approx {{n|1}} .$$

Il calcolo si può fare anche a mente, con il trucco dei raddoppi visto nel primo capitolo: dieci raddoppi moltiplicano per circa mille, venti per circa un milione, trenta per circa un miliardo. Un fattore di poco superiore al milione richiede quindi circa venti raddoppi. Con un raddoppio ogni {{t2|2}} giorni, servono circa

$${{n|1}} \times {{t2|2}} \approx {{days|0}} \text{ giorni}.$$

## Quanto regge la stima agli errori {#errori}

Ogni ipotesi della lista può essere sbagliata. Il consumo di ossigeno di un colono che lavora all'aperto con la tuta può superare quello di un astronauta in una stazione orbitale; la produzione delle vasche dipende dalla temperatura e dalla cura con cui vengono mescolate; la colonia può crescere. Conviene chiedersi quanto cambierebbe il risultato se una delle ipotesi fosse sbagliata di un fattore due.

La risposta è sorprendente per chi la vede la prima volta. Il fattore da percorrere è il prodotto di tutte le ipotesi: abitanti, consumo, densità delle alghe, inverso della produzione. Un errore di un fattore due in una qualunque di esse raddoppia o dimezza il fattore finale, e il logaritmo in base 2 trasforma questo raddoppio in un'unità in più o in meno: un solo tempo di raddoppio, circa {{t2|2}} giorni. Anche nel caso peggiore, con tutte e quattro le ipotesi sbagliate di un fattore due nella stessa direzione, il fattore finale cambierebbe di sedici volte e il tempo di quattro raddoppi, circa {{dd|0}} giorni. La stima starebbe comunque fra circa {{lo|0}} e {{hi|0}} giorni.

Questa robustezza è la ragione per cui i logaritmi si prestano così bene alle stime di Fermi. Gli errori sulle ipotesi si moltiplicano, e il logaritmo li converte in errori che si sommano e restano piccoli rispetto al risultato. Un'ipotesi diversa ha invece un peso molto maggiore: il tempo di raddoppio. Il numero dei raddoppi resta lo stesso, ma la durata di ciascuno moltiplica tutto il risultato. Se le alghe raddoppiassero ogni {{t4}} giorni, l'attesa salirebbe a circa {{days4|0}} giorni. Prima di fidarsi della stima conviene quindi misurare con cura proprio il tempo di raddoppio, e accettare un'incertezza maggiore sugli altri numeri.

## Che cosa dice la stima {#conclusione}

La risposta è quasi due mesi. Il numero colpisce per due ragioni. La prima è che un fattore di un milione, che sembra enorme, si percorre in un tempo modesto perché la crescita è esponenziale: il logaritmo di un numero grande è un numero piccolo. La seconda è che il tempo dipende molto poco dalla quantità di partenza. Se la nave portasse dieci grammi invece di uno, il fattore si ridurrebbe di dieci, cioè di $\log_2 10 \approx 3{,}3$ raddoppi, e si risparmierebbero meno di nove giorni. Se portasse un chilogrammo, si risparmierebbero dieci raddoppi, meno di un mese.

La stima ha anche un limite evidente: per tutto il tempo si è supposta una crescita esponenziale. Nelle ultime settimane le alghe dovrebbero essere trasferite in vasche sempre più grandi, e ogni passaggio rallenta la crescita; vicino al regime le risorse limitano il ritmo, come mostra il modulo sul registro della serra abbandonata. Il tempo reale sarà quindi più lungo, forse il doppio. L'ordine di grandezza, settimane e non anni, resta valido.

## Domanda di controllo {#controllo}

::: esercizio La provetta più grande [base]
Di quanti giorni si accorcerebbe l'attesa se la nave portasse cento grammi di alghe invece di uno?
>>> soluzione
Il fattore da percorrere si riduce di cento volte, cioè di $\log_2 100 \approx 6{,}6$ raddoppi. Con un raddoppio ogni {{t2|2}} giorni si risparmiano circa 17 giorni e mezzo.
:::

::: esercizio L'ipotesi che pesa di più [base]
Un collega propone di rifare la stima con un consumo di ossigeno doppio. Un altro propone di misurare meglio il tempo di raddoppio, che potrebbe essere di {{t4}} giorni invece di {{t2|2}}. Quale delle due revisioni cambia di più il risultato?
>>> soluzione
Il consumo doppio aggiunge un solo raddoppio, circa {{t2|2}} giorni. Un tempo di raddoppio di {{t4}} giorni moltiplica la durata di tutti i circa {{n|0}} raddoppi e porta l'attesa a circa {{days4|0}} giorni, quindi la seconda revisione pesa molto di più.
:::
