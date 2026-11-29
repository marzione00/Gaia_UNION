---
id: m18
titolo: Problemi di misura su {{pianeta}}
sottotitolo: Tredici problemi su tre livelli, dalle conversioni di unità alla pendenza di una retta in scala logaritmica
tipo: problemi
livello: applica
minuti: 80
luogo: base
concetti: conversione di unità; cifre significative; notazione scientifica e ordini di grandezza; analisi dimensionale; media, deviazione standard e incertezza della media; compatibilità fra misure; propagazione delle incertezze; incertezza relativa; dilatazione termica degli strumenti; stime di Fermi; linearizzazione e retta dei minimi quadrati; tempo e frequenza; leggi di potenza e grafici logaritmici
fonti: Libro della galassia, capitolo «Misure, unità e incertezza»; problemi originali scritti per questo pianeta
c-vr: 36/3.6
c-sd: dayH*3600
c-ar: 4*pi*(R*1000)^2
c-tf: sqrt(2*20/g)
c-ug: 100*2*0.02/tf
c-dl: abs(30*11.5e-6*(Tc-20))*100
c-rl: 30+dl/100
c-ny: 80*365.25/year
c-hb: 70*60*24*365.25*80
c-qd: 2e-6*sd
c-qs: 0.1/2e-6/3600
c-ta: 2*pi*sqrt(0.5/g)
c-tb: 2*pi*sqrt(2/g)
c-sl: (tb^2-ta^2)/1.5
c-gs: 4*pi^2/sl
c-k3: 6/pow(2,0.75)
---
## Prima di cominciare {#uso}

La banca raccoglie problemi di tre livelli. Al livello base basta una relazione e un calcolo; al livello intermedio bisogna collegare due idee o decidere quale incertezza conta; al livello avanzato serve una catena di passaggi, spesso con un grafico da immaginare. Le soluzioni riportano anche il controllo delle unità e il numero di cifre con cui ha senso scrivere il risultato. I dati del pianeta sono quelli della scheda di {{pianeta}}: gravità di {{g|3}} m/s², giorno di {{dayH|2}} ore, temperatura media della superficie di {{Tc|0}} °C.

## Livello base {#base}

::: esercizio Il rover e il giorno [base]
Un rover della colonia viaggia a 36 km/h. Esprimi la velocità in metri al secondo. Esprimi poi in secondi la durata del giorno di {{pianeta}}.
>>> soluzione
$36 / 3{,}6 = {{vr|1}}$ m/s, perché 1 km/h vale 1000 m in 3600 s. Il giorno dura ${{dayH|2}} \times 3600 \approx {{sd}}$ s.
:::

::: esercizio Un pannello da misurare [base]
Un pannello solare misura 2,35 m per 1,2 m. Quanto vale la sua area, scritta con il numero corretto di cifre significative?
>>> soluzione
Il prodotto vale 2,82 m². Il fattore meno preciso, 1,2 m, ha due cifre significative, e il risultato si scrive 2,8 m².
:::

::: esercizio La superficie del pianeta [base]
Il raggio di {{pianeta}} è di circa {{R|0}} km. Scrivi il raggio in metri in notazione scientifica e calcola l'area della superficie del pianeta.
>>> soluzione
$R \approx {{R|0}} \times 10^3$ m. L'area vale $4\pi R^2 \approx {{ar}}$ m²: l'ordine di grandezza è $10^{14}$ m².
:::

::: esercizio Cinque periodi [base]
Cinque misure del periodo di un pendolo danno 2,31 s, 2,35 s, 2,29 s, 2,33 s e 2,32 s. Calcola media, deviazione standard e incertezza della media.
>>> soluzione
La media vale 2,320 s. Gli scarti sono $-0{,}01$, $0{,}03$, $-0{,}03$, $0{,}01$ e $0$ s; la somma dei quadrati vale $2{,}0 \times 10^{-3}$ s², che divisa per 4 e messa sotto radice dà una deviazione standard di circa 0,022 s. L'incertezza della media vale $0{,}022/\sqrt{5} \approx 0{,}010$ s, e il risultato si scrive $(2{,}320 \pm 0{,}010)$ s.
:::

::: esercizio Tre formule per un pendolo [base]
Uno studente ricorda tre formule per il periodo di un pendolo di lunghezza $L$: $T = 2\pi\sqrt{L/g}$, $T = 2\pi\sqrt{g/L}$ e $T = 2\pi L/g$. Quale è dimensionalmente corretta?
>>> soluzione
$L/g$ ha dimensioni $\mathrm{m}/(\mathrm{m/s^2}) = \mathrm{s^2}$, e la sua radice è un tempo. La prima formula è l'unica omogenea; la seconda dà l'inverso di un tempo, la terza dà secondi al quadrato.
:::

## Livello intermedio {#intermedio}

::: esercizio Due misure di g [medio]
Due squadre misurano la gravità del pianeta e ottengono $(8{,}21 \pm 0{,}02)$ m/s² e $(8{,}26 \pm 0{,}02)$ m/s², con incertezze tipo indipendenti. Le due misure sono compatibili?
>>> soluzione
La differenza vale 0,05 m/s²; la sua incertezza vale $\sqrt{0{,}02^2 + 0{,}02^2} \approx 0{,}028$ m/s². Il rapporto è circa 1,8: la differenza è minore di due incertezze combinate, e con il criterio usuale le misure sono compatibili. Il margine è stretto, e conviene cercare un possibile errore sistematico.
:::

::: esercizio La densità di un cubetto [medio]
Un cubetto metallico ha lato $(2{,}00 \pm 0{,}01)$ cm e massa $(62{,}4 \pm 0{,}1)$ g. Calcola la densità e la sua incertezza.
>>> soluzione
$\rho = 62{,}4/8{,}00 = 7{,}80$ g/cm³. L'incertezza relativa del lato è 0,5%, e quella del volume è il triplo, 1,5%; quella della massa è circa 0,16%. In quadratura $\sqrt{1{,}5^2 + 0{,}16^2} \approx 1{,}5\%$, e $\rho = (7{,}80 \pm 0{,}12)$ g/cm³. Il lato domina l'incertezza.
:::

::: esercizio Un sasso dal monolite [medio]
Un sasso cade da 20,0 m su {{pianeta}}. Quanto dura la caduta? Se il tempo si misura con un'incertezza di 0,02 s, quale incertezza relativa ne deriva per g?
>>> soluzione
$t = \sqrt{2h/g} \approx {{tf|3}}$ s. Poiché $g = 2h/t^2$, l'incertezza relativa di $g$ è il doppio di quella del tempo: $2 \times 0{,}02/{{tf|3}} \approx {{ug|1}}\%$.
:::

::: esercizio Il nastro d'acciaio al freddo [medio]
Un nastro metrico d'acciaio lungo 30 m, tarato a 20 °C, viene usato all'aperto a {{Tc|0}} °C. Con un coefficiente di dilatazione di $11{,}5 \times 10^{-6}$ K⁻¹, di quanto si accorcia? Che cosa legge il nastro su una distanza vera di 30,000 m?
>>> soluzione
$\Delta L = 30 \times 11{,}5 \times 10^{-6} \times ({{Tc|0}} - 20) \approx -{{dl|1}}$ cm. Le tacche sono più vicine del dovuto, e il nastro legge circa {{rl|3}} m: la distanza appare più lunga del vero.
:::

::: esercizio Battiti in anni del pianeta [medio]
Un anno di {{pianeta}} dura {{year|0}} giorni terrestri. Quanti anni locali vive un colono di ottant'anni terrestri, e quanti battiti compie il suo cuore, stimando 70 battiti al minuto?
>>> soluzione
$80 \times 365{,}25/{{year|0}} \approx {{ny|0}}$ anni locali. I battiti sono circa $70 \times 60 \times 24 \times 365{,}25 \times 80 \approx {{hb}}$, cioè circa tre miliardi.
:::

## Livello avanzato {#avanzato}

::: esercizio Un orologio al quarzo [avanzato]
Un orologio al quarzo ha uno scarto relativo di frequenza di $2 \times 10^{-6}$ rispetto all'orologio atomico. Di quanto si sposta in un giorno di {{pianeta}}? Ogni quante ore va sincronizzato se la misura dell'eclissi richiede un accordo entro 0,1 s?
>>> soluzione
In un giorno lo spostamento vale $2 \times 10^{-6} \times {{sd}}$ s $\approx {{qd|2}}$ s. L'accordo entro 0,1 s si mantiene per $0{,}1/(2 \times 10^{-6}) = 5 \times 10^4$ s, circa {{qs|1}} ore: serve una sincronizzazione almeno due volte per giorno locale.
:::

::: esercizio Una retta da due pendoli [avanzato]
Due pendoli lunghi 0,500 m e 2,000 m hanno periodi di {{ta|3}} s e {{tb|3}} s. Quale grafico conviene disegnare per ottenere una retta? Ricava g dalla pendenza.
>>> soluzione
Poiché $T^2 = (4\pi^2/g)\,L$, il grafico di $T^2$ in funzione di $L$ è una retta per l'origine. La pendenza vale $({{tb|3}}^2 - {{ta|3}}^2)/1{,}500 \approx {{sl|3}}$ s²/m, e $g = 4\pi^2/{{sl|3}} \approx {{gs|2}}$ m/s².
:::

::: esercizio Il metabolismo di una specie locale [avanzato]
Due animali allevati nella colonia, di 2,0 kg e 32 kg, consumano a riposo 6,0 W e 48 W. Supponendo una legge $B = c\,M^k$, ricava $k$ e $c$ con le unità di $c$.
>>> soluzione
In scala doppiamente logaritmica, $k = \log(48/6{,}0)/\log(32/2{,}0) = \log 8/\log 16 = 0{,}75$. Poi $c = 6{,}0/2{,}0^{0{,}75} \approx {{k3|2}}$ W/kg$^{0{,}75}$, un valore vicino a quello della legge di Kleiber per i mammiferi terrestri.
:::
