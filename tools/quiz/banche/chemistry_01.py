# Banca di chemistry-01 «Materia, densità e misura» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('chemistry-01')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-01', 65, 'Chimica', 'base', 'Materia, densità e misura · modelli parametrici')
m = B.modello

m(
    'pc01-massa-peso',
    'materia, massa e peso',
    [k('materia, massa e peso')],
    'base',
    80,
    [
        vs('mas', [2, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 75, 80, 100]),
        vs('g', [2, 3, 4, 5, 6, 8, 10, 11, 16, 24, 25]),
    ],
    ['abs(mas)', 'abs(g)', 'abs(mas-g)', 'abs(mas*g-mas-g)', 'abs(g-2)', 'abs(mas-2)'],
    'mas*g',
    'risposta-mas*g',
    'Un campione di \\({{mas}}\\) chilogrammi si trova dove il campo gravitazionale vale \\({{g}}\\) newton al chilogrammo. Quanto pesa?',
    'Il peso vale \\(P=mg={{mas}}\\cdot{{g}}={{risposta}}\\) newton, mentre la massa resta \\({{mas}}\\) chilogrammi ovunque: la bilancia a bracci confronta masse, il dinamometro misura pesi.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('mas', 'Quella è la massa, che non cambia da un luogo all’altro.'),
        ('g', 'Quello è il campo gravitazionale, in newton al chilogrammo.'),
        ('mas+g', 'Massa e campo si moltiplicano.'),
        ('mas*g*2', 'Il peso vale il prodotto, senza fattori.'),
    ],
)

m(
    'pc01-densita',
    'definizione di densità',
    [k('definizione di densità')],
    'base',
    90,
    [
        vs('mas', [120, 150, 180, 200, 240, 300, 360, 400, 480, 500, 600, 720, 750, 900, 1000, 1200]),
        vs('vol', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30]),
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
    'La densità vale massa su volume: \\({{mas}}/{{vol}}={{risposta}}\\) grammi al centimetro cubo, una proprietà intensiva del materiale.',
    format='\\({{valore}}\\ \\mathrm{g/cm^3}\\)',
    distractors=[
        ('mas*vol', 'Massa e volume si dividono.'),
        ('mas', 'Quella è la massa, in grammi.'),
        ('vol', 'Quello è il volume, in centimetri cubi.'),
        ('mas/vol*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pc01-intensive-estensive',
    'proprietà intensive ed estensive',
    [k('intensive ed estensive'), k('definizione di densità')],
    'media',
    100,
    [vs('dens', [2, 3, 4, 5, 6, 7, 8, 10, 11, 13, 19, 21]), vs('vol', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30])],
    ['abs(dens)', 'abs(vol)', 'abs(dens-vol)', 'abs(dens*vol-dens-vol)', 'abs(vol-2)', 'abs(dens*vol-2*dens)'],
    'dens',
    'risposta-dens',
    'Un blocco di densità \\({{dens}}\\) grammi al centimetro cubo e volume \\({{vol}}\\) centimetri cubi viene tagliato a metà. Quanto vale la densità di ciascuna metà?',
    'La densità è una proprietà intensiva: resta \\({{risposta}}\\) grammi al centimetro cubo, mentre massa e volume, estensivi, si dimezzano.',
    format='\\({{valore}}\\ \\mathrm{g/cm^3}\\)',
    distractors=[
        ('dens*vol', 'Quella è la massa, in grammi.'),
        ('dens*vol/2', 'Quella è la massa di una metà, in grammi.'),
        ('vol', 'Quello è il volume, in centimetri cubi.'),
        ('dens*2', 'Tagliare il blocco lascia la densità com’è.'),
    ],
)

m(
    'pc01-conversioni',
    'unità di misura e conversioni',
    [k('conversioni')],
    'media',
    100,
    [vs('dens', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 25]), vs('fat', [1000])],
    ['abs(dens)', 'abs(fat)', 'abs(dens-fat)', 'abs(dens*fat-dens)', 'abs(dens*fat-fat)', 'abs(dens-1)'],
    'dens*fat',
    'risposta-dens*fat',
    'Un materiale ha densità \\({{dens}}\\) grammi al centimetro cubo. Quanto vale in chilogrammi al metro cubo, sapendo che il fattore di conversione vale \\({{fat}}\\)?',
    'Un grammo al centimetro cubo vale mille chilogrammi al metro cubo: \\({{dens}}\\cdot{{fat}}={{risposta}}\\) chilogrammi al metro cubo.',
    format='\\({{valore}}\\ \\mathrm{kg/m^3}\\)',
    distractors=[
        ('dens', 'Quella è la densità in grammi al centimetro cubo.'),
        ('fat', 'Quello è il fattore di conversione.'),
        ('dens+fat', 'Il fattore moltiplica la densità.'),
        ('dens*fat/10', 'Il fattore di conversione vale mille.'),
    ],
)

m(
    'pc01-densita-temperatura',
    'densità e temperatura',
    [k('densità e temperatura')],
    'media',
    110,
    [vs('dens', [1000, 1200, 1250, 2000, 2500, 4000, 5000]), vs('calo', [1, 2, 4, 5, 8, 10, 20, 25])],
    [
        'abs(dens)',
        'abs(calo)',
        'max(0,1-abs(dens*calo-round(dens*calo/1000)*1000))',
        'max(0,dens-dens*calo/1000)',
        'abs(dens-dens*calo/1000-dens)',
        'abs(dens-dens*calo/1000-calo)',
    ],
    'dens-dens*calo/1000',
    'risposta*1000-dens*1000+dens*calo',
    'Scaldando un liquido la sua densità cala del \\({{calo/10|1}}\\) per cento, partendo da \\({{dens}}\\) chilogrammi al metro cubo. Quanto vale dopo il riscaldamento?',
    'Il volume si dilata e la densità cala: restano \\({{risposta}}\\) chilogrammi al metro cubo.',
    format='\\({{valore}}\\ \\mathrm{kg/m^3}\\)',
    distractors=[
        ('dens', 'Scaldando, il liquido si dilata e la densità cala.'),
        ('dens+dens*calo/1000', 'La dilatazione abbassa la densità.'),
        ('dens*calo/1000', 'Quella è la parte perduta.'),
        ('calo', 'Quello è il calo, in decimi di punto percentuale.'),
    ],
)

m(
    'pc01-anomalia-acqua',
    'anomalia dell’acqua',
    [k('anomalia dell')],
    'media',
    110,
    [
        vs('ghiaccio', [900, 905, 910, 915, 917, 920, 925, 930]),
        vs('acqua', [995, 1000, 1005, 1010]),
        vs('vol', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]),
    ],
    ['abs(ghiaccio)', 'abs(acqua)', 'abs(vol)', 'max(0,acqua-ghiaccio)', 'abs(vol*(acqua-ghiaccio)-vol)'],
    'acqua-ghiaccio',
    'risposta-acqua+ghiaccio',
    'L’acqua liquida ha densità \\({{acqua}}\\) e il ghiaccio \\({{ghiaccio}}\\) chilogrammi al metro cubo, con un campione di \\({{vol}}\\) metri cubi. Di quanto differiscono le due densità?',
    'La differenza vale \\({{acqua}}-{{ghiaccio}}={{risposta}}\\) chilogrammi al metro cubo: il ghiaccio è meno denso e galleggia, cosa rara fra le sostanze.',
    format='\\({{valore}}\\ \\mathrm{kg/m^3}\\)',
    distractors=[
        ('acqua+ghiaccio', 'La differenza nasce da una sottrazione.'),
        ('acqua', 'Quella è la densità dell’acqua liquida.'),
        ('ghiaccio', 'Quella è la densità del ghiaccio.'),
        ('vol', 'Quello è il volume del campione.'),
    ],
)

m(
    'pc01-densita-gas',
    'densità dei gas',
    [k('densità dei gas')],
    'media',
    110,
    [
        vs('massa', [2, 4, 5, 8, 10, 16, 20, 28, 32, 40, 44, 64, 80, 100]),
        vs('volume', [2, 4, 5, 8, 10, 20, 25, 40, 50]),
    ],
    [
        'abs(massa)',
        'abs(volume)',
        'max(0,1-abs(massa*1000-round(massa*1000/volume)*volume))',
        'abs(massa*1000/volume-massa)',
        'abs(massa*1000/volume-volume)',
        'abs(massa*1000/volume-massa*volume)',
    ],
    'massa*1000/volume',
    'risposta*volume-massa*1000',
    'Un gas pesa \\({{massa}}\\) grammi in \\({{volume}}\\) litri. Quanto vale la sua densità, in milligrammi al litro?',
    'La densità vale \\({{massa}}/{{volume}}\\) grammi al litro, cioè \\({{risposta}}\\) milligrammi al litro: i gas sono assai meno densi dei liquidi.',
    format='\\({{valore}}\\ \\mathrm{mg/L}\\)',
    distractors=[
        ('massa', 'Quella è la massa, in grammi.'),
        ('volume', 'Quello è il volume, in litri.'),
        ('massa*volume', 'Massa e volume si dividono.'),
        ('massa*100/volume', 'Un grammo vale mille milligrammi.'),
    ],
)

m(
    'pc01-misura-densita',
    'misura della densità di solidi e liquidi',
    [k('misura della densità')],
    'media',
    110,
    [
        vs('massa', [120, 150, 180, 200, 240, 300, 360, 400, 480, 600, 720, 900]),
        vs('v1', [10, 15, 20, 25, 30, 40, 50]),
        vs('v2', [20, 25, 30, 40, 50, 60, 75, 80, 100]),
    ],
    [
        'abs(massa)',
        'abs(v1)',
        'abs(v2)',
        'max(0,v2-v1)',
        'max(0,1-abs(massa-round(massa/(v2-v1))*(v2-v1)))',
        'abs(massa/(v2-v1)-massa/v2)',
        'abs(massa/(v2-v1)-massa)',
        'abs(massa/(v2-v1)-v2+v1)',
    ],
    'massa/(v2-v1)',
    'risposta*(v2-v1)-massa',
    'Un solido di \\({{massa}}\\) grammi immerso in un cilindro graduato porta il livello da \\({{v1}}\\) a \\({{v2}}\\) millilitri. Quanto vale la sua densità?',
    'Il volume del solido vale \\({{v2}}-{{v1}}={{v2-v1}}\\) millilitri, quindi la densità vale \\({{risposta}}\\) grammi al millilitro.',
    format='\\({{valore}}\\ \\mathrm{g/mL}\\)',
    distractors=[
        ('massa/v2', 'Il volume del solido è la differenza fra i due livelli.'),
        ('massa/v1', 'Il volume del solido è la differenza fra i due livelli.'),
        ('v2-v1', 'Quello è il volume, in millilitri.'),
        ('massa', 'Quella è la massa, in grammi.'),
    ],
)

m(
    'pc01-archimede',
    'principio di Archimede',
    [k('Archimede')],
    'media',
    110,
    [
        vs('peso', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000]),
        vs('spinta', [20, 25, 40, 50, 60, 75, 80, 100, 120, 150, 200, 250]),
    ],
    ['abs(peso)', 'abs(spinta)', 'max(0,peso-spinta)', 'abs(peso-2*spinta)', 'abs(peso-spinta-spinta)'],
    'peso-spinta',
    'risposta-peso+spinta',
    'Un campione pesa \\({{peso}}\\) millinewton in aria e riceve in acqua una spinta di \\({{spinta}}\\) millinewton. Quanto segna la bilancia con il campione immerso?',
    'Il peso apparente vale \\({{peso}}-{{spinta}}={{risposta}}\\) millinewton, e la spinta eguaglia il peso del liquido spostato.',
    format='\\({{valore}}\\ \\mathrm{mN}\\)',
    distractors=[
        ('peso+spinta', 'La spinta è diretta verso l’alto e alleggerisce il campione.'),
        ('peso', 'Immerso, il campione pesa meno.'),
        ('spinta', 'Quella è la spinta, mentre la bilancia regge il resto.'),
        ('peso*2-spinta', 'Il peso entra nel conto una volta sola.'),
    ],
)

m(
    'pc01-galleggiamento',
    'galleggiamento e densità relativa',
    [k('galleggiamento')],
    'media',
    110,
    [
        vs('dc', [200, 240, 250, 300, 360, 400, 480, 500, 600, 720, 750, 800, 900]),
        vs('df', [1000, 1200, 1250, 2000, 2400, 2500]),
    ],
    [
        'abs(dc)',
        'abs(df)',
        'max(0,df-dc)',
        'max(0,1-abs(dc*100-round(dc*100/df)*df))',
        'abs(dc*100/df-100)',
        'abs(dc*100/df-dc)',
        'abs(dc*100/df-100+dc*100/df)',
    ],
    'dc*100/df',
    'risposta*df-dc*100',
    'Un corpo di densità \\({{dc}}\\) chilogrammi al metro cubo galleggia in un liquido di densità \\({{df}}\\). Quale percentuale del suo volume resta immersa?',
    'La frazione immersa vale il rapporto fra le densità: \\({{dc}}/{{df}}\\), cioè \\({{risposta}}\\) per cento.',
    format='\\({{valore}}\\%\\)',
    distractors=[
        ('100-dc*100/df', 'Quella è la parte che resta fuori dal liquido.'),
        ('dc', 'Quella è la densità del corpo.'),
        ('df', 'Quella è la densità del liquido.'),
        ('dc*100/df*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pc01-cifre-significative',
    'incertezza e cifre significative',
    [k('cifre significative')],
    'media',
    110,
    [
        vs('misura', [120, 150, 200, 240, 250, 300, 400, 500, 600, 750, 800, 1000]),
        vs('incert', [1, 2, 4, 5, 8, 10, 20, 25]),
    ],
    [
        'abs(misura)',
        'abs(incert)',
        'max(0,1-abs(misura*incert-round(misura*incert/1000)*1000))',
        'abs(misura*incert/1000-misura)',
        'abs(misura*incert/1000-incert)',
        'abs(misura*incert/1000-misura*incert)',
    ],
    'misura*incert/1000',
    'risposta*1000-misura*incert',
    'Una misura vale \\({{misura}}\\) unità con incertezza relativa del \\({{incert/10|1}}\\) per cento. Quanto vale l’incertezza assoluta?',
    'L’incertezza assoluta vale \\({{misura}}\\cdot{{incert/10|1}}/100={{risposta}}\\) unità, e decide quante cifre significative ha senso scrivere.',
    format='\\({{valore}}\\)',
    distractors=[
        ('misura', 'Quella è la misura stessa, mentre si chiede il suo margine.'),
        ('incert', 'Quella è l’incertezza relativa, in decimi di punto percentuale.'),
        ('misura*incert', 'La percentuale va divisa per cento, con il decimo di punto.'),
        ('misura*incert/100', 'L’incertezza si legge in decimi di punto percentuale.'),
    ],
)

m(
    'pc01-propagazione',
    'propagazione dell’incertezza in un rapporto',
    [k('propagazione')],
    'alta',
    130,
    [vs('em', [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('ev', [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(em)', 'abs(ev)', 'abs(em-ev)', 'abs(em+ev-em)', 'abs(em+ev-ev)', 'abs(em+ev-2*em)'],
    'em+ev',
    'risposta-em-ev',
    'La massa ha incertezza relativa del \\({{em/10|1}}\\) per cento e il volume del \\({{ev/10|1}}\\) per cento. Quanta incertezza relativa ha la densità, sommando i contributi, in decimi di punto percentuale?',
    'In un rapporto le incertezze relative si sommano: \\({{em}}+{{ev}}={{risposta}}\\) decimi di punto percentuale.',
    format='\\({{valore}}\\) decimi di punto',
    distractors=[
        ('abs(em-ev)', 'In un rapporto le incertezze relative si sommano.'),
        ('em', 'Anche l’incertezza sul volume contribuisce.'),
        ('ev', 'Anche l’incertezza sulla massa contribuisce.'),
        ('em*ev', 'Le incertezze relative si sommano.'),
    ],
)

m(
    'pc01-miscugli',
    'sostanze pure e miscugli',
    [k('sostanze pure')],
    'media',
    110,
    [
        vs('totale', [100, 120, 150, 200, 240, 250, 300, 400, 500, 600, 750, 800, 1000]),
        vs('perc', [10, 20, 25, 40, 50, 60, 75, 80]),
    ],
    [
        'abs(totale)',
        'abs(perc)',
        'abs(perc-100)',
        'max(0,1-abs(totale*perc-round(totale*perc/100)*100))',
        'abs(totale*perc/100-totale*(100-perc)/100)',
        'abs(totale*perc/100-totale)',
        'abs(totale*perc/100-perc)',
    ],
    'totale*perc/100',
    'risposta*100-totale*perc',
    'Un miscuglio di \\({{totale}}\\) grammi contiene il \\({{perc}}\\) per cento di una sostanza pura. Quanti grammi ne contiene?',
    'La parte pura vale \\({{totale}}\\cdot{{perc}}/100={{risposta}}\\) grammi, e nel miscuglio ogni componente conserva le proprie proprietà.',
    format='\\({{valore}}\\ \\mathrm{g}\\)',
    distractors=[
        ('totale*(100-perc)/100', 'Quella è la parte restante del miscuglio.'),
        ('totale', 'Quella è la massa totale del miscuglio.'),
        ('perc', 'Quella è la percentuale.'),
        ('totale*100/perc', 'La percentuale moltiplica la massa totale.'),
    ],
)

m(
    'pc01-omogenei',
    'miscugli omogenei ed eterogenei',
    [k('omogenei'), k('tecniche di separazione')],
    'media',
    110,
    [vs('fasi', [2, 3, 4, 5, 6, 7, 8]), vs('componenti', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20])],
    ['abs(fasi)', 'abs(componenti)', 'max(0,componenti-fasi)', 'abs(componenti-2*fasi)', 'abs(componenti-fasi-fasi)'],
    'componenti-fasi',
    'risposta-componenti+fasi',
    'Un miscuglio contiene \\({{componenti}}\\) componenti distribuiti in \\({{fasi}}\\) fasi visibili. Quanti componenti in più ci sono rispetto alle fasi?',
    'La differenza vale \\({{componenti}}-{{fasi}}={{risposta}}\\): in un miscuglio omogeneo più componenti condividono una sola fase, mentre in uno eterogeneo le fasi si distinguono.',
    format='\\({{valore}}\\)',
    distractors=[
        ('componenti+fasi', 'La differenza nasce da una sottrazione.'),
        ('componenti', 'Quello è il numero dei componenti.'),
        ('fasi', 'Quello è il numero delle fasi.'),
        ('fasi-componenti', 'I componenti sono più numerosi delle fasi.'),
    ],
)

m(
    'pc01-densita-miscugli',
    'densità dei miscugli',
    [k('densità dei miscugli')],
    'alta',
    130,
    [
        vs('m1', [100, 120, 150, 200, 240, 300, 400, 500]),
        vs('m2', [100, 120, 150, 200, 240, 300, 400, 500]),
        vs('v1', [100, 120, 150, 200, 250, 300]),
        vs('v2', [100, 120, 150, 200, 250, 300]),
    ],
    [
        'abs(m1)',
        'abs(m2)',
        'abs(v1)',
        'abs(v2)',
        'max(0,1-abs((m1+m2)*100-round((m1+m2)*100/(v1+v2))*(v1+v2)))',
        'abs((m1+m2)*100/(v1+v2)-m1*100/v1)',
        'abs((m1+m2)*100/(v1+v2)-100)',
    ],
    '(m1+m2)*100/(v1+v2)',
    'risposta*(v1+v2)-(m1+m2)*100',
    'Si mescolano \\({{m1}}\\) grammi in \\({{v1}}\\) millilitri con \\({{m2}}\\) grammi in \\({{v2}}\\) millilitri, senza variazione di volume. Quanto vale la densità del miscuglio, in centesimi di grammo al millilitro?',
    'La densità del miscuglio vale massa totale su volume totale: \\(({{m1}}+{{m2}})/({{v1}}+{{v2}})\\), cioè \\({{risposta}}\\) centesimi di grammo al millilitro.',
    format='\\({{valore}}\\) centesimi di g/mL',
    distractors=[
        ('m1*100/v1', 'Quella è la densità del solo primo componente.'),
        ('m1+m2', 'Quella è la massa totale, in grammi.'),
        ('v1+v2', 'Quello è il volume totale, in millilitri.'),
        ('(m1+m2)*100/(v1+v2)*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pc01-conservazione-massa',
    'conservazione della massa',
    [k('conservazione della massa'), k('trasformazioni fisiche e chimiche')],
    'base',
    100,
    [
        vs('r1', [12, 16, 24, 28, 32, 44, 56, 64, 80, 100, 120, 150]),
        vs('r2', [2, 4, 6, 8, 12, 16, 18, 20, 24, 32, 36, 44]),
        vs('p1', [2, 4, 6, 8, 12, 16, 18, 20, 24, 28, 32]),
    ],
    ['abs(r1)', 'abs(r2)', 'abs(p1)', 'max(0,r1+r2-p1)', 'abs(r1+r2-p1-p1)', 'abs(r1+r2-p1-r1)'],
    'r1+r2-p1',
    'risposta-r1-r2+p1',
    'In una reazione entrano \\({{r1}}\\) e \\({{r2}}\\) grammi di reagenti e si raccolgono \\({{p1}}\\) grammi di un prodotto. Quanti grammi pesa l’altro prodotto, in un recipiente chiuso?',
    'La massa si conserva: \\({{r1}}+{{r2}}-{{p1}}={{risposta}}\\) grammi, e in un recipiente aperto una parte potrebbe sfuggire come gas.',
    format='\\({{valore}}\\ \\mathrm{g}\\)',
    distractors=[
        ('r1+r2+p1', 'Il prodotto già pesato va sottratto alla massa dei reagenti.'),
        ('r1+r2', 'Quella è la massa totale dei reagenti.'),
        ('p1', 'Quella è la massa del prodotto già raccolto.'),
        ('r1-r2+p1', 'I due reagenti si sommano fra loro.'),
    ],
)

m(
    'pc01-stati-aggregazione',
    'stati di aggregazione',
    [k('stati di aggregazione'), k('proprietà fisiche')],
    'base',
    90,
    [
        vs('fusione', [0, 100, 200, 300, 400, 500, 600, 660, 800, 1000, 1500]),
        vs('ebollizione', [1200, 1500, 1800, 2000, 2400, 2500, 2800, 3000]),
        vs('temp', [50, 100, 200, 400, 500, 800, 1000, 1200, 1600, 2000]),
    ],
    ['abs(ebollizione-fusione)', 'abs(temp)', 'max(0,ebollizione-fusione)', 'abs(ebollizione-fusione-temp)'],
    'ebollizione-fusione',
    'risposta-ebollizione+fusione',
    'Una sostanza fonde a \\({{fusione}}\\) gradi e bolle a \\({{ebollizione}}\\), mentre il campione sta a \\({{temp}}\\) gradi. In quale intervallo di temperatura resta liquida?',
    'L’intervallo liquido vale \\({{ebollizione}}-{{fusione}}={{risposta}}\\) gradi, fra il punto di fusione e quello di ebollizione.',
    format='\\({{valore}}\\ \\mathrm{^\\circ C}\\)',
    distractors=[
        ('ebollizione+fusione', 'L’intervallo nasce da una differenza.'),
        ('ebollizione', 'Quella è la temperatura di ebollizione.'),
        ('temp', 'Quella è la temperatura del campione.'),
        ('fusione', 'Quella è la temperatura di fusione.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-01')
