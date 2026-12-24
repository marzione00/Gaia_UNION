# Banca di physics-15 «Galleggiamento e spinta di Archimede» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-15')
k = lambda *p: cerca(C, *p)

B = Banca('physics-15', 39, 'Fisica', 'base', 'Galleggiamento e spinta di Archimede · modelli parametrici')
m = B.modello

m(
    'pf15-spinta',
    'spinta di Archimede',
    [k('spinta di Archimede'), k('volume spostato')],
    'base',
    80,
    [
        vs('dens', [800, 1000, 1030, 1200, 1300, 2000]),
        vs('g', [5, 10]),
        vs('vol', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]),
    ],
    ['abs(dens)', 'abs(g)', 'abs(vol)', 'abs(dens*g*vol-dens*g)', 'abs(dens*g*vol-dens*vol)', 'abs(vol-1)'],
    'dens*g*vol',
    'risposta-dens*g*vol',
    'Un corpo immerso sposta \\({{vol}}\\) metri cubi di un liquido di densità \\({{dens}}\\) chilogrammi al metro cubo, dove il campo gravitazionale vale \\({{g}}\\) newton al chilogrammo. Quanto vale la spinta di Archimede?',
    'La spinta vale il peso del liquido spostato: \\({{dens}}\\cdot{{g}}\\cdot{{vol}}={{risposta}}\\) newton.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('dens*vol', 'Anche il campo gravitazionale entra nel peso del liquido spostato.'),
        ('dens*g', 'Anche il volume spostato entra nel conto.'),
        ('g*vol', 'Anche la densità del liquido entra nel conto.'),
        ('dens*g*vol*2', 'La spinta vale il prodotto, senza fattori.'),
    ],
)

m(
    'pf15-volume-spostato',
    'volume spostato',
    [k('volume spostato'), k('spinta di Archimede')],
    'media',
    100,
    [
        vs('spinta', [2000, 4000, 5000, 8000, 10000, 20000, 25000, 40000, 50000, 80000, 100000]),
        vs('dens', [800, 1000, 1250, 2000, 2500]),
        vs('g', [5, 10]),
    ],
    [
        'abs(spinta)',
        'abs(dens)',
        'abs(g)',
        'max(0,1-abs(spinta-round(spinta/(dens*g))*dens*g))',
        'abs(spinta/(dens*g)-spinta/dens)',
        'abs(spinta/(dens*g)-spinta/g)',
        'abs(spinta/(dens*g)-spinta)',
    ],
    'spinta/(dens*g)',
    'risposta*dens*g-spinta',
    'Una boa riceve una spinta di \\({{spinta}}\\) newton in un liquido di densità \\({{dens}}\\) chilogrammi al metro cubo, dove il campo gravitazionale vale \\({{g}}\\) newton al chilogrammo. Quanto liquido sposta?',
    'Dalla spinta si risale al volume: \\(V=S/(\\rho g)={{spinta}}/({{dens}}\\cdot{{g}})={{risposta}}\\) metri cubi.',
    format='\\({{valore}}\\ \\mathrm{m^3}\\)',
    distractors=[
        ('spinta/dens', 'Anche il campo gravitazionale sta al denominatore.'),
        ('spinta/g', 'Anche la densità sta al denominatore.'),
        ('spinta', 'Quella è la spinta, in newton.'),
        ('spinta*dens*g', 'Densità e campo stanno al denominatore.'),
    ],
)

m(
    'pf15-origine-pressione',
    'origine della spinta dalla pressione',
    [k('origine della spinta')],
    'alta',
    120,
    [
        vs('dp', [200, 400, 500, 800, 1000, 1200, 1500, 2000, 2500, 4000, 5000]),
        vs('area', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    ['abs(dp)', 'abs(area)', 'abs(dp-area)', 'abs(dp*area-dp-area)', 'abs(area-1)', 'abs(dp*area-2*dp)'],
    'dp*area',
    'risposta-dp*area',
    'Un blocco a facce orizzontali di area \\({{area}}\\) metri quadrati è immerso, e fra la faccia inferiore e quella superiore corrono \\({{dp}}\\) pascal di differenza. Quanto vale la spinta che ne risulta?',
    'La spinta nasce dalla differenza di pressione sulle due facce: \\({{dp}}\\cdot{{area}}={{risposta}}\\) newton verso l’alto.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('dp/area', 'Pressione e area si moltiplicano per dare una forza.'),
        ('dp', 'Quella è la differenza di pressione, in pascal.'),
        ('area', 'Quella è l’area delle facce, in metri quadrati.'),
        ('dp*area/2', 'La differenza agisce sull’intera faccia.'),
    ],
)

m(
    'pf15-peso-apparente',
    'peso apparente',
    [k('peso apparente'), k('spinta di Archimede')],
    'media',
    100,
    [
        vs('peso', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000]),
        vs('spinta', [20, 25, 40, 50, 60, 75, 80, 100, 120, 150, 200, 250]),
    ],
    ['abs(peso)', 'abs(spinta)', 'max(0,peso-spinta)', 'abs(peso-2*spinta)', 'abs(peso-spinta-spinta)'],
    'peso-spinta',
    'risposta-peso+spinta',
    'Un blocco che pesa \\({{peso}}\\) newton nell’aria riceve in acqua una spinta di \\({{spinta}}\\) newton. Quanto segna il dinamometro che lo regge immerso?',
    'Il peso apparente vale \\({{peso}}-{{spinta}}={{risposta}}\\) newton.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('peso+spinta', 'La spinta è diretta verso l’alto e alleggerisce il blocco.'),
        ('peso', 'Immerso, il blocco pesa meno.'),
        ('spinta', 'Quella è la spinta, mentre il dinamometro regge il resto.'),
        ('peso*2-spinta', 'Il peso entra nel conto una volta sola.'),
    ],
)

m(
    'pf15-peso-efficace',
    'peso efficace',
    [k('peso efficace'), k('peso apparente')],
    'alta',
    110,
    [
        vs('vol', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
        vs('dc', [2000, 2500, 3000, 4000, 5000, 8000]),
        vs('df', [800, 1000, 1200, 2000]),
        vs('g', [5, 10]),
    ],
    [
        'abs(vol)',
        'abs(dc)',
        'abs(df)',
        'abs(g)',
        'max(0,dc-df)',
        'abs(vol*g*(dc-df)-vol*g*dc)',
        'abs(vol*g*(dc-df)-vol*g*df)',
        'abs(vol*g*(dc-df)-vol*(dc-df))',
    ],
    'vol*g*(dc-df)',
    'risposta-vol*g*(dc-df)',
    'Un blocco di \\({{vol}}\\) metri cubi e densità \\({{dc}}\\) chilogrammi al metro cubo sta immerso in un fluido di densità \\({{df}}\\), dove il campo gravitazionale vale \\({{g}}\\) newton al chilogrammo. Quanto vale il suo peso efficace?',
    'Il peso efficace è il peso meno la spinta: \\({{vol}}\\cdot{{g}}({{dc}}-{{df}})={{risposta}}\\) newton.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('vol*g*dc', 'La spinta del fluido alleggerisce il blocco.'),
        ('vol*g*df', 'Quella è la spinta, mentre il peso efficace è la differenza.'),
        ('vol*g*(dc+df)', 'La spinta si sottrae al peso.'),
        ('vol*(dc-df)', 'Anche il campo gravitazionale entra nel conto.'),
    ],
)

m(
    'pf15-galleggiamento',
    'galleggiamento',
    [k('galleggiamento'), k('densità relativa')],
    'media',
    100,
    [
        vs(
            'dc',
            [
                200,
                240,
                250,
                300,
                360,
                400,
                480,
                500,
                600,
                625,
                720,
                750,
                800,
                900,
                960,
                1000,
                1200,
                1250,
                1500,
                1600,
                1800,
                2000,
                2400,
            ],
        ),
        vs('df', [1000, 1200, 1250, 2000, 2400, 2500, 3000]),
    ],
    [
        'abs(dc)',
        'abs(df)',
        'max(0,df-dc)',
        'max(0,1-abs(dc*100-round(dc*100/df)*df))',
        'abs(dc*100/df-100)',
        'abs(dc*100/df-df*100/dc)',
        'abs(dc*100/df-dc)',
    ],
    'dc*100/df',
    'risposta*df-dc*100',
    'Un corpo di densità \\({{dc}}\\) chilogrammi al metro cubo galleggia in un fluido di densità \\({{df}}\\). Quale percentuale del suo volume resta immersa?',
    'All’equilibrio la frazione immersa vale il rapporto fra le densità: \\({{dc}}/{{df}}\\), cioè \\({{risposta}}\\) per cento.',
    format='\\({{valore}}\\%\\)',
    distractors=[
        ('df*100/dc', 'Il rapporto chiesto ha la densità del corpo al numeratore.'),
        ('dc', 'Quella è la densità del corpo, in chilogrammi al metro cubo.'),
        ('100-dc*100/df', 'Quella è la parte che resta fuori dal fluido.'),
        ('dc*100/df*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf15-frazione-emersa',
    'frazione immersa',
    [k('frazione immersa'), k('galleggiamento')],
    'media',
    100,
    [
        vs('dc', [200, 240, 250, 300, 360, 400, 480, 500, 600, 720, 750, 800, 900, 960, 1000, 1200, 1500, 1600]),
        vs('df', [1000, 1200, 1250, 2000, 2500]),
    ],
    [
        'abs(dc)',
        'abs(df)',
        'max(0,df-dc)',
        'max(0,1-abs(dc*100-round(dc*100/df)*df))',
        'abs(100-dc*100/df-dc*100/df)',
        'abs(100-dc*100/df-100)',
        'abs(100-dc*100/df-dc)',
    ],
    '100-dc*100/df',
    'risposta*df-100*df+dc*100',
    'Un blocco di densità \\({{dc}}\\) chilogrammi al metro cubo galleggia in un fluido di densità \\({{df}}\\). Quale percentuale del volume resta fuori dal fluido?',
    'La parte immersa vale \\({{dc}}/{{df}}\\), quindi fuori resta il complemento: \\({{risposta}}\\) per cento.',
    format='\\({{valore}}\\%\\)',
    distractors=[
        ('dc*100/df', 'Quella è la parte immersa.'),
        ('100', 'Una parte del blocco sta sotto la superficie.'),
        ('df*100/dc', 'Il rapporto fra le densità va preso con quella del corpo al numeratore.'),
        ('dc', 'Quella è la densità del corpo, in chilogrammi al metro cubo.'),
    ],
)

m(
    'pf15-densita-relativa',
    'densità relativa',
    [k('densità relativa')],
    'base',
    80,
    [
        vs(
            'd1',
            [800, 1200, 1500, 2000, 2400, 2500, 3000, 3600, 4000, 5000, 6000, 7000, 7500, 8000, 10000, 11000, 12000],
        ),
        vs('d2', [1000, 1200, 1250, 2000, 2500]),
    ],
    [
        'abs(d1)',
        'abs(d2)',
        'abs(d1-d2)',
        'max(0,1-abs(d1*100-round(d1*100/d2)*d2))',
        'abs(d1*100/d2-100)',
        'abs(d1*100/d2-d1)',
        'abs(d1*100/d2-d2*100/d1)',
    ],
    'd1*100/d2',
    'risposta*d2-d1*100',
    'Un materiale ha densità \\({{d1}}\\) chilogrammi al metro cubo e il fluido di riferimento \\({{d2}}\\). Quanto vale la densità relativa, in centesimi?',
    'La densità relativa è il rapporto fra le due densità: \\({{d1}}/{{d2}}\\), cioè \\({{risposta}}\\) centesimi, un numero puro.',
    format='\\({{valore}}\\) centesimi',
    distractors=[
        ('d1+d2', 'La densità relativa nasce da un rapporto fra le due densità.'),
        ('d1', 'Quella è la densità assoluta, in chilogrammi al metro cubo.'),
        ('d1-d2', 'La densità relativa nasce da un rapporto, che resta un numero puro.'),
        ('d1*100/d2*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf15-misura-densita',
    'misure di densità',
    [k('misure di densità')],
    'media',
    90,
    [
        vs('mas', [120, 150, 200, 240, 300, 360, 400, 480, 500, 600, 750, 900, 1000, 1200]),
        vs('vol', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25]),
    ],
    [
        'abs(mas)',
        'abs(vol)',
        'abs(mas-vol)',
        'max(0,1-abs(mas-round(mas/vol)*vol))',
        'abs(mas/vol-mas)',
        'abs(mas/vol-vol)',
        'abs(mas/vol-mas*vol)',
        'abs(mas/vol-1)',
    ],
    'mas/vol',
    'risposta*vol-mas',
    'Un campione di \\({{mas}}\\) grammi occupa \\({{vol}}\\) centimetri cubi. Quanto vale la sua densità?',
    'La densità vale massa su volume: \\({{mas}}/{{vol}}={{risposta}}\\) grammi al centimetro cubo.',
    format='\\({{valore}}\\ \\mathrm{g/cm^3}\\)',
    distractors=[
        ('mas*vol', 'Massa e volume si dividono.'),
        ('mas-vol', 'La densità nasce da un rapporto fra massa e volume.'),
        ('mas', 'Quella è la massa, in grammi.'),
        ('vol', 'Quello è il volume, in centimetri cubi.'),
    ],
)

m(
    'pf15-densimetro',
    'densimetro',
    [k('densimetro'), k('frazione immersa')],
    'alta',
    120,
    [
        vs('h0', [12, 15, 16, 18, 20, 24, 25, 30, 36, 40, 45, 50, 60]),
        vs('d0', [1000, 1200]),
        vs('d1', [800, 1000, 1200, 1250, 1500, 2000]),
    ],
    [
        'abs(h0)',
        'abs(d0)',
        'abs(d1)',
        'abs(d0-d1)',
        'max(0,1-abs(h0*d0-round(h0*d0/d1)*d1))',
        'abs(h0*d0/d1-h0)',
        'abs(h0*d0/d1-h0*d1/d0)',
        'abs(h0*d0/d1-d1)',
    ],
    'h0*d0/d1',
    'risposta*d1-h0*d0',
    'Un densimetro affonda \\({{h0}}\\) millimetri in un liquido di densità \\({{d0}}\\) chilogrammi al metro cubo. Quanto affonda in un liquido di densità \\({{d1}}\\)?',
    'Il densimetro sposta sempre lo stesso peso, quindi l’affondamento va come l’inverso della densità: \\({{h0}}\\cdot{{d0}}/{{d1}}={{risposta}}\\) millimetri.',
    format='\\({{valore}}\\ \\mathrm{mm}\\)',
    distractors=[
        ('h0*d1/d0', 'In un liquido più denso il densimetro affonda meno.'),
        ('h0', 'La densità diversa cambia l’affondamento.'),
        ('h0*d0', 'Il prodotto va diviso per la nuova densità.'),
        ('h0*2', 'Il rapporto fra le densità decide il fattore.'),
    ],
)

m(
    'pf15-spinta-gas',
    'galleggiamento nei gas',
    [k('galleggiamento nei gas')],
    'media',
    110,
    [
        vs('vol', [100, 120, 150, 200, 250, 400, 500, 800, 1000, 1200, 1500, 2000]),
        vs('daria', [12, 13]),
        vs('g', [5, 10]),
    ],
    [
        'abs(vol)',
        'abs(daria)',
        'abs(g)',
        'max(0,1-abs(vol*daria*g-round(vol*daria*g/10)*10))',
        'abs(vol*daria*g/10-vol*daria)',
        'abs(vol*daria*g/10-vol*g)',
        'abs(vol*daria*g/10-vol)',
    ],
    'vol*daria*g/10',
    'risposta*10-vol*daria*g',
    'Un pallone occupa \\({{vol}}\\) metri cubi in un’aria di densità \\({{daria/10|1}}\\) chilogrammi al metro cubo, dove il campo gravitazionale vale \\({{g}}\\) newton al chilogrammo. Quanto vale la spinta che riceve?',
    'Anche i gas spingono: \\({{daria/10|1}}\\cdot{{g}}\\cdot{{vol}}={{risposta}}\\) newton, il peso dell’aria spostata.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('vol*daria', 'Anche il campo gravitazionale entra nel conto.'),
        ('vol*g', 'Anche la densità dell’aria entra nel conto.'),
        ('vol', 'Quello è il volume, in metri cubi.'),
        ('vol*daria*g', 'La densità dell’aria si legge in decimi di chilogrammo al metro cubo.'),
    ],
)

m(
    'pf15-aerostato',
    'aerostati',
    [k('aerostati'), k('galleggiamento nei gas')],
    'alta',
    130,
    [
        vs('vol', [100, 200, 250, 400, 500, 800, 1000, 1200, 2000]),
        vs('daria', [12, 13]),
        vs('dgas', [1, 2, 9]),
        vs('g', [10]),
    ],
    [
        'abs(vol)',
        'abs(daria)',
        'abs(dgas)',
        'abs(g)',
        'max(0,daria-dgas)',
        'max(0,1-abs(vol*(daria-dgas)*g-round(vol*(daria-dgas)*g/10)*10))',
        'abs(vol*(daria-dgas)*g/10-vol*daria*g/10)',
        'abs(vol*(daria-dgas)*g/10-vol*dgas*g/10)',
    ],
    'vol*(daria-dgas)*g/10',
    'risposta*10-vol*(daria-dgas)*g',
    'Un aerostato di \\({{vol}}\\) metri cubi è riempito di un gas di densità \\({{dgas/10|1}}\\) chilogrammi al metro cubo in un’aria di densità \\({{daria/10|1}}\\), dove il campo vale \\({{g}}\\) newton al chilogrammo. Quanto vale la forza ascensionale, senza contare l’involucro?',
    'La spinta meno il peso del gas lascia \\({{vol}}({{daria/10|1}}-{{dgas/10|1}}){{g}}={{risposta}}\\) newton.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('vol*daria*g/10', 'Anche il gas interno pesa e va sottratto.'),
        ('vol*dgas*g/10', 'Quello è il peso del gas, mentre la spinta viene dall’aria spostata.'),
        ('vol*(daria+dgas)*g/10', 'Il peso del gas si sottrae alla spinta.'),
        ('vol*(daria-dgas)/10', 'Anche il campo gravitazionale entra nel conto.'),
    ],
)

m(
    'pf15-centro-spinta',
    'baricentro e centro di spinta',
    [k('centro di spinta')],
    'media',
    110,
    [
        vs('hb', [20, 24, 30, 36, 40, 48, 60, 72, 80, 90, 100, 120]),
        vs('hs', [10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 50, 60]),
    ],
    ['abs(hb)', 'abs(hs)', 'max(0,hb-hs)', 'abs(hb-2*hs)', 'abs(hb-hs-hs)'],
    'hb-hs',
    'risposta-hb+hs',
    'Su uno scafo il baricentro sta a \\({{hb}}\\) centimetri dalla chiglia e il centro di spinta a \\({{hs}}\\). Quanto vale la distanza fra i due punti?',
    'La distanza vale \\({{hb}}-{{hs}}={{risposta}}\\) centimetri, con il baricentro sopra il centro di spinta.',
    format='\\({{valore}}\\ \\mathrm{cm}\\)',
    distractors=[
        ('hb+hs', 'La distanza nasce da una differenza di quote.'),
        ('hb', 'Quella è la quota del baricentro.'),
        ('hs', 'Quella è la quota del centro di spinta.'),
        ('hs-hb', 'Il baricentro sta più in alto del centro di spinta.'),
    ],
)

m(
    'pf15-metacentro',
    'metacentro',
    [k('metacentro'), k('stabilità del galleggiamento')],
    'alta',
    130,
    [
        vs('bm', [20, 24, 30, 36, 40, 48, 60, 72, 80, 90, 100, 120, 150]),
        vs('bg', [10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 50, 60, 75]),
    ],
    ['abs(bm)', 'abs(bg)', 'max(0,bm-bg)', 'abs(bm-2*bg)', 'abs(bm-bg-bg)'],
    'bm-bg',
    'risposta-bm+bg',
    'Su uno scafo il metacentro sta \\({{bm}}\\) centimetri sopra il centro di spinta e il baricentro \\({{bg}}\\) centimetri sopra lo stesso punto. Quanto vale l’altezza metacentrica?',
    'L’altezza metacentrica vale \\({{bm}}-{{bg}}={{risposta}}\\) centimetri: positiva, quindi lo scafo raddrizza da sé un’inclinazione.',
    format='\\({{valore}}\\ \\mathrm{cm}\\)',
    distractors=[
        ('bm+bg', 'L’altezza metacentrica nasce da una differenza.'),
        ('bm', 'Quella è la quota del metacentro sopra il centro di spinta.'),
        ('bg', 'Quella è la quota del baricentro sopra il centro di spinta.'),
        ('bg-bm', 'Con il metacentro sopra il baricentro la differenza resta positiva.'),
    ],
)

m(
    'pf15-stabilita-galleggiamento',
    'stabilità del galleggiamento',
    [k('stabilità del galleggiamento'), k('metacentro')],
    'alta',
    130,
    [
        vs('peso', [1000, 1200, 1500, 2000, 2400, 3000, 4000, 5000, 6000, 8000, 10000]),
        vs('gm', [10, 12, 15, 20, 24, 25, 30, 40, 50]),
        vs('ang', [2, 3, 4, 5, 6, 8, 10]),
    ],
    ['abs(peso)', 'abs(gm)', 'abs(ang)', 'max(0,1-abs(peso*gm*ang-round(peso*gm*ang/10000)*10000))', 'abs(ang-1)'],
    'peso*gm*ang/10000',
    'risposta*10000-peso*gm*ang',
    'Uno scafo che pesa \\({{peso}}\\) newton ha altezza metacentrica \\({{gm/100|2}}\\) metri e si inclina di un angolo il cui seno vale \\({{ang/100|2}}\\). Quanto vale il momento raddrizzante?',
    'Il momento raddrizzante vale \\(P\\cdot GM\\sin\\theta={{peso}}\\cdot{{gm/100|2}}\\cdot{{ang/100|2}}={{risposta}}\\) newton per metro.',
    format='\\({{valore}}\\ \\mathrm{N\\,m}\\)',
    distractors=[
        ('peso*gm/100', 'Anche l’inclinazione entra nel momento.'),
        ('peso*ang/100', 'Anche l’altezza metacentrica entra nel momento.'),
        ('gm*ang', 'Anche il peso dello scafo entra nel momento.'),
        ('peso*gm*ang/1000', 'I due valori hanno due decimali ciascuno, quindi il prodotto si divide per diecimila.'),
    ],
)

m(
    'pf15-velocita-limite-immerso',
    'velocità limite di un corpo immerso',
    [k('velocità limite'), k('peso efficace')],
    'alta',
    130,
    [
        vs('vol', [2, 4, 5, 8, 10, 20]),
        vs('dc', [2000, 2500, 3000, 4000, 5000]),
        vs('df', [1000, 1200, 2000]),
        vs('g', [10]),
        vs('b', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
    ],
    [
        'abs(vol)',
        'abs(dc)',
        'abs(df)',
        'abs(g)',
        'abs(b)',
        'max(0,dc-df)',
        'max(0,1-abs(vol*g*(dc-df)-round(vol*g*(dc-df)/b)*b))',
        'abs(vol*g*(dc-df)/b-vol*g*(dc-df))',
        'abs(vol*g*(dc-df)/b-vol*g*dc/b)',
        'abs(vol*g*(dc-df)/b-b)',
    ],
    'vol*g*(dc-df)/b',
    'risposta*b-vol*g*(dc-df)',
    'Un corpo di \\({{vol}}\\) metri cubi e densità \\({{dc}}\\) chilogrammi al metro cubo affonda in un fluido di densità \\({{df}}\\) che oppone una resistenza di \\({{b}}\\) newton per metro al secondo, con campo \\({{g}}\\) newton al chilogrammo. Quanto vale la velocità limite di discesa?',
    'La velocità limite arriva quando la resistenza eguaglia il peso efficace: \\(v={{vol}}\\cdot{{g}}({{dc}}-{{df}})/{{b}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('vol*g*dc/b', 'La spinta del fluido alleggerisce il corpo.'),
        ('vol*g*(dc-df)', 'Quello è il peso efficace, ancora da dividere per il coefficiente.'),
        ('vol*g*(dc+df)/b', 'La spinta si sottrae al peso.'),
        ('b', 'Quello è il coefficiente di resistenza.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-15')
