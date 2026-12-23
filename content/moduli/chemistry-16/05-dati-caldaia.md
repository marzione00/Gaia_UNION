---
id: m05
titolo: Sei mesi di caldaia
sottotitolo: I dati che la sonda termica di {{pianeta}} registra all'imbocco delle gallerie, letti come una serie: il metano bruciato, la differenza di temperatura fra dentro e fuori, il rapporto fra i due che dovrebbe restare costante, il mese in cui non lo è stato e quello in cui il calore è arrivato da un'altra parte
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: potere calorifico dei combustibili; capacità termica e calore specifico; calore e lavoro; entalpia e variazione di entalpia; ordini di grandezza
fonti: ASHRAE Handbook, Fundamentals, 2021, capitolo 18; R. M. Felder, R. W. Rousseau, Elementary Principles of Chemical Processes, 3ª edizione, Wiley, 2005, capitolo 8; Libro della galassia, capitolo «Termochimica e calorimetria», sezioni «Calore e capacità termica» e «I combustibili»
---
## I dati {#dati}

Una sonda automatica posata all'imbocco delle gallerie di {{colonia}} misura ogni ora la temperatura esterna, e il registro della caldaia annota ogni mese il metano consumato. Imani Okoro consegna sei mesi di dati alla classe di Tiago Ferreira. Le gallerie sono tenute a venti gradi, e la differenza fra questa temperatura e quella esterna è la colonna che conta.

| Mese | Esterna media (°C) | $\Delta T$ (K) | Metano (kg) | kg per kelvin |
|---|---|---|---|---|
| 1 | 12 | 8 | 487 | 60,9 |
| 2 | 5 | 15 | 914 | 60,9 |
| 3 | −2 | 22 | 1340 | 60,9 |
| 4 | −8 | 28 | 2210 | 78,9 |
| 5 | −8 | 28 | 1705 | 60,9 |
| 6 | 2 | 18 | 712 | 39,6 |

## Prima osservazione: la proporzionalità {#proporzionalita}

La quarta colonna divisa per la terza dà la quinta, e in quattro mesi su sei vale 60,9 chilogrammi per kelvin. La costanza di quel rapporto dice che il calore disperso dalle gallerie è proporzionale alla differenza di temperatura, come prevede la legge del raffreddamento: una parete lascia passare un flusso di calore tanto maggiore quanto più grande è il salto di temperatura ai suoi lati.

Gli studenti traducono il numero in potenza. Un chilogrammo di metano libera 55,5 megajoule, e la caldaia ne consegna all'acqua il 92 per cento, cioè 51 megajoule. In un mese di trenta giorni, 60,9 chilogrammi per kelvin corrispondono a

$$\frac{60{,}9 \times 51 \times 10^6}{2{,}592 \times 10^6} \approx 1200\ \text{watt per kelvin}.$$

Le gallerie disperdono quindi 1,2 kilowatt per ogni grado di differenza: con i ventotto gradi del mese più freddo, trentaquattro kilowatt continui.

## Seconda osservazione: il mese anomalo {#anomalo}

I mesi 4 e 5 hanno la stessa temperatura esterna e consumi diversi: 2210 chilogrammi contro 1705, cioè il 30 per cento in più. Il rapporto per kelvin sale da 60,9 a 78,9. Poiché la differenza di temperatura è identica, la spiegazione sta nelle gallerie o nella caldaia.

Il registro della caldaia del mese 4 riporta la risposta: una delle due porte della camera di compensazione nord era rimasta bloccata in posizione socchiusa per undici giorni, e l'aria densa del pianeta entrava di continuo nel corridoio esterno. Imani fa il conto della verifica: cinquecento chilogrammi di metano in più sono 25 gigajoule, che divisi per undici giorni danno ventisei kilowatt, l'equivalente di un salto di temperatura in più di venti gradi su una porta sola. L'ordine di grandezza torna.

## Terza osservazione: il mese generoso {#generoso}

Il mese 6 ha il problema opposto: 39,6 chilogrammi per kelvin, un terzo in meno del normale. Questa volta la spiegazione è nell'impianto accanto. Nel mese 6 il reattore che produce il metano ha lavorato a pieno regime, e il calore della sua reazione, che è esotermica, è stato recuperato con uno scambiatore e mandato nel circuito delle gallerie.

La classe calcola quanto: il risparmio è $(60{,}9 - 39{,}6) \times 18 = 383$ chilogrammi di metano, cioè circa venti gigajoule, 7,5 kilowatt medi. Tiago fa notare che il calore recuperato è, in un certo senso, metano già bruciato: la reazione di Sabatier che produce il metano ne libera una parte dell'energia, e recuperarla significa bruciare meno prodotto per scaldarsi.

## Quarta osservazione: che cosa manca {#manca}

Elencati i tre fenomeni, Tiago chiede che cosa la tabella non dica. Gli studenti notano quattro mancanze. Manca il contributo del calore prodotto dalle persone e dalle macchine, che in una colonia abitata è tutt'altro che trascurabile: ottanta persone che dissipano cento watt ciascuna fanno otto kilowatt, cioè quasi sette gradi di differenza di temperatura in meno da coprire. Manca la temperatura minima notturna, che su un giorno di {{dayH|0}} ore può scendere molto sotto la media. Manca il rendimento della caldaia, qui assunto costante al 92 per cento, che in realtà cala quando la caldaia lavora a carico ridotto. E manca l'umidità, perché condensare il vapore dei fumi restituisce il dieci per cento dell'energia, e il registro non dice quanto ne è stato recuperato.

## Che cosa se ne ricava {#ricava}

La lezione della serie è che una grandezza derivata, qui i chilogrammi per kelvin, rivela ciò che le colonne grezze nascondono. Il consumo di metano, da solo, dice soltanto che in inverno si brucia di più; diviso per la differenza di temperatura, diventa una misura dell'isolamento dell'intera colonia, confrontabile da un mese all'altro e anche con altre colonie.

Imani aggiunge che è il numero che porta alle riunioni: 1,2 kilowatt per kelvin oggi, contro 1,8 di cinque anni fa, dopo che i corridoi esterni sono stati rivestiti. Ogni decimo guadagnato vale, su un inverno, qualche centinaio di chilogrammi di metano.

## Domande {#esercizi}

::: esercizio Il settimo mese [medio]
Nel mese 7 la temperatura esterna media è −5 gradi e il consumo è 1460 chilogrammi. Il valore è normale?
>>> soluzione
La differenza è 25 kelvin, e il rapporto vale $1460/25 = 58{,}4$ chilogrammi per kelvin: poco sotto il valore normale di 60,9, quindi nella norma.
:::

::: esercizio La potenza dispersa [medio]
Quanti kilowatt disperdono le gallerie con una differenza di dieci gradi? E quanto metano consumano in un giorno di {{pianeta}}?
>>> soluzione
$1{,}2 \times 10 = 12$ kilowatt. In {{dayH|0}} ore sono circa 1,9 gigajoule, cioè 37 chilogrammi di metano.
:::

::: esercizio Il contributo delle persone [medio]
Ottanta persone dissipano circa cento watt ciascuna. A quanti gradi di differenza di temperatura corrisponde quel calore, in gallerie che disperdono 1,2 kilowatt per kelvin? E quanto metano al mese fa risparmiare?
>>> soluzione
Otto kilowatt divisi per 1,2 danno 6,7 kelvin. Su un mese di trenta giorni sono $8 \times 24 \times 30 = 5760$ kilowattora, cioè 20,7 gigajoule, pari a circa 410 chilogrammi di metano con una caldaia al 92 per cento.
:::
