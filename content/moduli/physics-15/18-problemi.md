---
id: m18
titolo: Problemi di galleggiamento su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dal peso apparente di un sasso alla stabilità di una zattera, passando per la frazione immersa, la bilancia idrostatica, il densimetro, i palloni nell'aria calda, la lava, la velocità limite e la corrente di gravità di un gas pesante
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: spinta di Archimede; volume spostato; peso apparente; peso efficace; galleggiamento; frazione immersa; densità relativa; misure di densità; densimetro; galleggiamento nei gas; aerostati; baricentro e centro di spinta; stabilità del galleggiamento; metacentro; velocità limite di un corpo immerso
fonti: Libro della galassia, capitolo «Galleggiamento e Archimede», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-p1f: 968*g*0.0015
c-p1a: 4*g-968*g*0.0015
c-p2: 100*450/968
c-p3: (968-450)*0.25*1000/1000
c-p4: 968*0.640/(0.640-0.410)
c-p5: 100*917/1025
c-p6a: (pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)-pPa*0.004/(8.314*T))*1000
c-p7: 100*500/2700
c-p9: (11340-968)*g*4/3*pi*0.005^3
c-p10: sqrt(2*(11340-968)*g*4/3*pi*0.005^3/(0.47*968*pi*0.005^2))
c-p11: 2^2/(12*0.3)
c-p12: 2/9*(2650-968)*g*(0.00001)^2/0.00032*1000
c-p13: (pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)-pPa*0.004/(8.314*T))*4/3*pi*0.15^3*1000
c-p14: 1000*pPa*(co2*0.044+(1-co2)*0.028)/8.314*(1/T-1/(T+30))
c-p15: g*(pPa*0.044/(8.314*T)-pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))/(pPa*0.044/(8.314*T))
---
## I dati {#dati}

I problemi usano i dati del pianeta: gravità {{g|2}} m/s², pressione dell'aria {{pBar|3}} bar, temperatura media {{Tc|0}} °C, densità dell'aria circa {{ra|3}} kg/m³. Dove non è detto altrimenti, l'acqua dei laghi e delle vasche, calda, ha densità 968 kg/m³, la lava 2700 kg/m³, il piombo 11 340 kg/m³.

## Come verificare un risultato {#verifica}

Tre domande aiutano a controllare i risultati. Il fluido giusto: la spinta dipende dalla densità del fluido in cui il corpo è immerso, e un'acqua calda o salata cambia il risultato di qualche punto percentuale. La gravità: nei problemi di galleggiamento la gravità si semplifica spesso, e se un risultato sulla frazione immersa dipende da $g$ c'è un errore. Il segno: un peso efficace negativo vuol dire che il corpo sale.

## Livello base {#base}

::: esercizio Il sasso nella vasca [base]
Un sasso di 4 kg e volume 1,5 litri è appeso a un dinamometro e immerso nella vasca. Calcola la spinta e la lettura del dinamometro.
>>> soluzione
La spinta vale $\rho g V \approx {{p1f|1}}$ N; il dinamometro segna il peso meno la spinta, circa {{p1a|1}} N.
:::

::: esercizio Il legno sull'acqua calda [base]
Quale frazione del suo volume tiene immersa un'asse di legno di densità 450 kg/m³ che galleggia sull'acqua della vasca?
>>> soluzione
$\rho_\text{legno}/\rho_\text{acqua} = 450/968$, circa il {{p2|0}} per cento.
:::

::: esercizio Il carico della tavola [base]
Una tavola di legno di 450 kg/m³ ha un volume di 0,25 m³. Quale carico massimo può portare senza affondare del tutto?
>>> soluzione
$(\rho_\text{acqua} - \rho_\text{legno})V \approx {{p3|0}}$ kg.
:::

::: esercizio La densità di un sasso [base]
Un sasso fa segnare a una bilancia 0,640 kg in aria e 0,410 kg immerso nell'acqua della vasca. Calcola la sua densità.
>>> soluzione
$\rho = 968 \times 0{,}640/0{,}230 \approx {{p4|0}}$ kg/m³.
:::

::: esercizio L'iceberg terrestre [base]
Quale frazione di un iceberg, di densità 917 kg/m³, sta sotto la superficie di un mare terrestre a 1025 kg/m³? Cambierebbe sul pianeta, a parità di densità?
>>> soluzione
Circa il {{p5|0}} per cento. Sul pianeta la frazione sarebbe la stessa: la gravità si semplifica.
:::

## Livello medio {#medio}

::: esercizio Un pallone di elio [medio]
Quanto carico solleva, sul pianeta, un metro cubo di elio, alla pressione e alla temperatura dell'aria?
>>> soluzione
La differenza di densità fra aria ed elio, circa {{p6a|0}} grammi per metro cubo.
:::

::: esercizio La pomice sulla lava [medio]
Quale frazione del suo volume tiene immersa un blocco di pomice di densità 500 kg/m³ che galleggia sulla lava?
>>> soluzione
$500/2700$, circa il {{p7|0}} per cento.
:::

::: esercizio La zavorra del galleggiante [medio]
Un galleggiante di volume 1 litro, di densità 850 kg/m³, deve restare sospeso nella vasca. Quanta massa di zavorra, di volume trascurabile, bisogna aggiungere?
>>> soluzione
Serve che la massa totale sia $968 \times 0{,}001 = 0{,}968$ kg; il galleggiante ne ha 0,850, e la zavorra deve essere di circa 118 grammi.
:::

::: esercizio Il peso efficace di un pallino [medio]
Calcola il peso efficace di un pallino di piombo di 1 cm di diametro immerso nella vasca.
>>> soluzione
$(\rho_\text{Pb} - \rho_\text{acqua})\,g\,V \approx {{p9|4}}$ N.
:::

::: esercizio La velocità limite del pallino [medio]
Con un coefficiente di resistenza di 0,47, quale velocità limite raggiunge il pallino del problema precedente scendendo nella vasca?
>>> soluzione
$v_t = \sqrt{2W_\text{eff}/(C_D \rho A)} \approx {{p10|2}}$ m/s.
:::

## Livello avanzato {#avanzato}

::: esercizio La zattera stretta [avanzato]
Una zattera a scatola larga 2 metri è immersa per 30 centimetri. Quanto vale la distanza fra centro di spinta e metacentro? Se il baricentro sta 50 cm sopra il centro di spinta, la zattera è stabile?
>>> soluzione
$BM = b^2/(12d) \approx {{p11|2}}$ m. Il metacentro sta circa 1,1 m sopra il centro di spinta, sopra il baricentro: la zattera è stabile, con un'altezza metacentrica di circa 0,6 m.
:::

::: esercizio Il granello che scende [avanzato]
Un granello di quarzo di 0,02 mm di diametro, densità 2650 kg/m³, scende nell'acqua calda, di viscosità 0,32 millesimi di pascal per secondo. Con la legge di Stokes, calcola la sua velocità limite.
>>> soluzione
$v = \tfrac29\,\Delta\rho\, g r^2/\eta \approx {{p12|1}}$ mm/s. Il numero di Reynolds, circa 0,08, conferma che la legge di Stokes è applicabile.
:::

::: esercizio Il palloncino della festa [avanzato]
Un palloncino di elio di 30 cm di diametro, quanto carico solleva sul pianeta, involucro compreso?
>>> soluzione
Il volume è di circa 14 litri, e il carico $(\rho_\text{aria} - \rho_\text{He})V \approx {{p13|1}}$ grammi.
:::

::: esercizio La mongolfiera del pianeta [avanzato]
Quanto carico solleva un metro cubo d'aria scaldata di 30 gradi sopra la temperatura dell'aria del pianeta, alla stessa pressione?
>>> soluzione
La differenza di densità vale $\tfrac{pM}{R}\left(\tfrac1T - \tfrac1{T+30}\right)$, circa {{p14|0}} grammi per metro cubo.
:::

::: esercizio La nube di gas [avanzato]
Calcola la gravità ridotta $g' = g(\rho_\text{CO}_2 - \rho_\text{aria})/\rho_\text{CO}_2$ per uno strato di anidride carbonica che scorre sotto l'aria del pianeta.
>>> soluzione
Con le densità del gas e dell'aria alla temperatura del suolo, $g' \approx {{p15|2}}$ m/s².
:::
