---
id: m18
titolo: Banca di problemi su acidi, basi e pH
sottotitolo: Dodici problemi su tre livelli, con le acque e i numeri di {{pianeta}}
tipo: problemi
livello: applica
minuti: 75
luogo: base
concetti: pH e pOH; neutralità; dipendenza del prodotto ionico dalla temperatura; acidi e basi forti; acidi deboli e costante di acidità; basi deboli e costante di basicità; relazione fra Ka e Kb; legge di Henry; equilibri dei carbonati e precipitazione del calcare; neutralizzazione e stechiometria; diluizione e pH; indicatori e intervallo di viraggio
fonti: Libro della galassia, capitolo «Acidi, basi e pH»; L. N. Plummer, E. Busenberg, Geochimica et Cosmochimica Acta 46 (1982) 1011-1040; A. V. Bandura, S. N. Lvov, Journal of Physical and Chemical Reference Data 35 (2006) 15-30; problemi originali scritti per questo pianeta
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-pn: pkw/2
c-p4: pkw-2.4
c-hac: sqrt(1.8e-5*0.050)
c-phac: -log10(hac)
c-kb: 1e-14/1.8e-5
c-ohb: sqrt(kb*0.10)
c-phb: 14+log10(ohb)
c-lkh: 108.3865+0.01985076*T-6919.53/T-40.45154*log10(T)+669365/T^2
c-kh: 10^lkh
c-pco2: co2*pBar/1.01325
c-cq: kh*pco2
---
## Come usare la banca {#uso}

I problemi sono divisi in tre livelli. Quelli di base richiedono una definizione o un passaggio; quelli intermedi un equilibrio o un bilancio; quelli avanzati un ragionamento con più passaggi o la valutazione di un'approssimazione. Dove serve, si indica la temperatura: in mancanza di indicazioni, i valori si riferiscono a 25 °C.

## Livello base {#base}

::: esercizio Dal pH alla concentrazione [base]
Un'acqua ha pH 3,40. Calcola $[\mathrm{H_3O^+}]$ e, a 25 °C, $[\mathrm{OH^-}]$.
>>> soluzione
$[\mathrm{H_3O^+}] = 10^{-3{,}40} \approx 4{,}0 \times 10^{-4}$ M; $[\mathrm{OH^-}] = 10^{-14}/4{,}0 \times 10^{-4} = 2{,}5 \times 10^{-11}$ M.
:::

::: esercizio La neutralità sul pianeta [base]
Qual è il pH dell'acqua pura a {{Tc|0}} °C, se $\mathrm{p}K_\mathrm{w}$ vale {{pkw|2}}? Un campione con pH 6,5 a quella temperatura è acido o basico?
>>> soluzione
pH neutro $= {{pkw|2}}/2 \approx {{pn|2}}$. Il campione, con pH maggiore del valore neutro, è leggermente basico.
:::

::: esercizio Le coppie coniugate [base]
Scrivi la base coniugata di $\mathrm{HSO_4^-}$, $\mathrm{NH_4^+}$, $\mathrm{H_2O}$ e l'acido coniugato di $\mathrm{CO_3^{2-}}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$.
>>> soluzione
Basi coniugate: $\mathrm{SO_4^{2-}}$, $\mathrm{NH_3}$, $\mathrm{OH^-}$. Acidi coniugati: $\mathrm{HCO_3^-}$, $\mathrm{NH_4^+}$, $\mathrm{H_3O^+}$.
:::

::: esercizio Una base forte calda [base]
Calcola il pH di una soluzione di idrossido di sodio 0,0040 M a 25 °C e a {{Tc|0}} °C.
>>> soluzione
pOH $= -\log 0{,}0040 \approx 2{,}40$ a entrambe le temperature. pH $= 11{,}60$ a 25 °C e circa ${{pkw|2}} - 2{,}40 \approx {{p4|2}}$ a {{Tc|0}} °C.
:::

## Livello intermedio {#intermedio}

::: esercizio L'aceto della mensa [medio]
Calcola il pH di una soluzione di acido acetico 0,050 M ($K_\mathrm{a} = 1{,}8 \times 10^{-5}$) e verifica l'approssimazione.
>>> soluzione
$[\mathrm{H_3O^+}] \approx \sqrt{1{,}8 \times 10^{-5} \times 0{,}050} \approx {{hac}}$ M, pH circa {{phac|2}}. Il grado di dissociazione è circa 1,9%, sotto il 5%: l'approssimazione regge.
:::

::: esercizio L'acetato di sodio [medio]
Calcola il pH di una soluzione di acetato di sodio 0,10 M a 25 °C.
>>> soluzione
$K_\mathrm{b} = K_\mathrm{w}/K_\mathrm{a} \approx {{kb}}$; $[\mathrm{OH^-}] \approx \sqrt{K_\mathrm{b} \times 0{,}10} \approx {{ohb}}$ M; pOH circa 5,13 e pH circa {{phb|2}}.
:::

::: esercizio Il gas nel serbatoio [medio]
Con la costante di Henry a {{Tc|0}} °C, circa {{kh|4}} mol/(L·atm), e la pressione parziale dell'anidride carbonica, circa {{pco2|4}} atm, calcola la concentrazione di $\mathrm{CO_2(aq)}$ nell'acqua all'aperto.
>>> soluzione
$[\mathrm{CO_2(aq)}] = K_\mathrm{H}\,p_\mathrm{CO_2} \approx {{cq}}$ mol/L.
:::

::: esercizio Una titolazione di campo [medio]
Per titolare 25,0 mL di un'acqua di miniera fino a pH 8,3 servono 21,0 mL di idrossido di sodio 0,0050 M. Calcola l'acidità totale e la massa di calcare teorica per neutralizzare un metro cubo di quell'acqua.
>>> soluzione
Moli di base: $0{,}0210 \times 0{,}0050 = 1{,}05 \times 10^{-4}$; acidità $= 1{,}05 \times 10^{-4}/0{,}0250 = 4{,}2 \times 10^{-3}$ mol/L. Per mille litri servono 4,2 moli di ione ossonio da neutralizzare, cioè 2,1 moli di carbonato di calcio, circa 210 g.
:::

## Livello avanzato {#avanzato}

::: esercizio Il bicarbonato a due temperature [avanzato]
Calcola il pH di una soluzione di bicarbonato di sodio con $\mathrm{p}K_1 = 6{,}35$ e $\mathrm{p}K_2 = 10{,}33$ a 25 °C, e con $\mathrm{p}K_1 = 6{,}36$ e $\mathrm{p}K_2 = 10{,}13$ a {{Tc|0}} °C. Indica la condizione che rende valida la formula.
>>> soluzione
$\mathrm{pH} = \frac{1}{2}(\mathrm{p}K_1 + \mathrm{p}K_2)$: circa 8,34 a 25 °C e circa 8,25 a {{Tc|0}} °C. La formula vale se la concentrazione del bicarbonato è molto maggiore di $K_1$ e se $K_2 C$ è molto maggiore di $K_\mathrm{w}$.
:::

::: esercizio Saturo o no [avanzato]
Un'acqua a {{Tc|0}} °C contiene calcio $2{,}0 \times 10^{-3}$ M e idrogenocarbonato $3{,}0 \times 10^{-3}$ M, e ha pH 7,5. Con $\mathrm{p}K_2 = 10{,}13$ e $K_\mathrm{s} = 8{,}4 \times 10^{-10}$, decidi se deposita calcite.
>>> soluzione
$[\mathrm{CO_3^{2-}}] = 3{,}0 \times 10^{-3} \times 10^{7{,}5 - 10{,}13} \approx 7{,}0 \times 10^{-6}$ M; $\Omega = 2{,}0 \times 10^{-3} \times 7{,}0 \times 10^{-6}/8{,}4 \times 10^{-10} \approx 17$. L'acqua è sovrasatura e può depositare calcite.
:::

::: esercizio L'acido diluitissimo [avanzato]
Calcola il pH di una soluzione di acido nitrico $5{,}0 \times 10^{-8}$ M a 25 °C. Perché la risposta 7,30 è sbagliata?
>>> soluzione
Si usa $[\mathrm{H_3O^+}] = C/2 + \sqrt{C^2/4 + K_\mathrm{w}}$, che dà circa $1{,}28 \times 10^{-7}$ M e pH circa 6,89. Il valore 7,30 ignora gli ioni ossonio dell'acqua e descriverebbe una soluzione basica ottenuta aggiungendo un acido.
:::

::: esercizio Il giudizio sull'indicatore [avanzato]
Un tecnico usa il blu di bromotimolo (viraggio 6,0-7,6 a 25 °C) direttamente nell'acqua di una sorgente a {{Tc|0}} °C e conclude dal colore che l'acqua è neutra. Indica due ragioni per cui la conclusione è dubbia.
>>> soluzione
L'intervallo di viraggio è stato determinato a 25 °C, e la costante dell'indicatore cambia con la temperatura. Inoltre la neutralità a {{Tc|0}} °C corrisponde a pH circa {{pn|2}}, e un colore intermedio a quella temperatura può indicare un'acqua basica.
:::
