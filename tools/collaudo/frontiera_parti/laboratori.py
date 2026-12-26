"""I laboratori della frontiera: ognuno si apre, dà i numeri noti e risponde ai comandi. Una funzione per laboratorio."""

from .visita import TESTO, punto


async def autovettori(v):
    """Le frecce portano v sulla bisettrice, dove il laboratorio riconosce l’autovettore; poi il metodo delle potenze."""
    pg = v.pg
    await v.apri('autovettori')
    await v.comune('autovettori')
    await pg.locator('.lab-piano').focus()
    for _ in range(25):
        await pg.keyboard.press('ArrowLeft')
    e = await v.esito()
    v.check(
        'a 45° v è un autovettore con λ = 3',
        'λ = 3' in e and await pg.locator('.lab-esito.si').count() == 1,
        e,
    )
    v.check('la formula di Av è composta', await pg.locator('.lab-formula mjx-container').count() >= 1)
    v.testi.append(e)
    q = await pg.locator('.lab-piano').bounding_box()
    g = await pg.locator('.lab-presa').bounding_box()
    m = pg.mouse
    await m.move(g['x'] + 28, g['y'] + 28)
    await m.down()
    await m.move(q['x'] + q['width'] * 0.3, q['y'] + q['height'] * 0.3, steps=6)
    await m.up()
    e = await v.esito()
    v.check('trascinando la punta di v si trova la seconda direzione', 'λ = 1' in e, e)
    v.check(
        'fuori dalla punta la figura lascia scorrere la pagina',
        await pg.evaluate("getComputedStyle(document.querySelector('.lab-piano')).touchAction") == 'auto',
    )
    v.testi.append(e)
    await pg.locator('.lab-comandi select').select_option('rotazione')
    e = await v.esito()
    v.check('la rotazione cambia ogni direzione', v.T('complessi', 'complex') in e, e)
    v.testi.append(e)
    await pg.locator('.lab-altro summary').click()
    await pg.wait_for_timeout(700)
    v.check('gli autovalori della rotazione sono ±i', await pg.locator('.lab-altro mjx-container').count() == 2)
    await v.scatto('autovettori')
    # Il metodo delle potenze: con la matrice simmetrica v si avvicina alla direzione dell'autovalore maggiore.
    await v.apri('autovettori')
    potenze = pg.locator('.lab-riga button', has_text=v.T('Metti v dove sta Av', 'Put v where Av is'))
    for _ in range(8):
        await potenze.click()
    e = await v.esito()
    v.check(
        'mettendo v dove sta Av si arriva a λ = 3',
        'λ = 3' in e and await pg.locator('.lab-piano .scia').count() == 8,
        e,
    )
    v.testi.append(await pg.evaluate(TESTO))


async def ricorsione(v):
    """Fibonacci di 4 fa nove chiamate; il codice cambia lingua di programmazione."""
    pg = v.pg
    await v.apri('ricorsione')
    await v.comune('ricorsione')
    await pg.locator('.lab-comandi select').first.select_option('fibonacci')
    await v.ultimo()
    v.check(
        'fib(4) = 3 con nove chiamate',
        await v.esito() == 'fib(4) = 2 + 1 = 3.'
        and await pg.locator('.lab-albero .nodo').count() == 9
        and ': 9' in await pg.locator('.lab-conti').text_content(),
        await v.esito(),
    )
    await pg.locator('.lab-comandi select').last.select_option('cpp')
    v.check(
        'il codice passa in C++ con la riga in evidenza',
        'long fib(int n)' in await pg.locator('.lab-codice').text_content()
        and await pg.locator('.lab-codice li.qui').count() == 1,
    )
    await pg.locator('.lab-freccia').nth(1).focus()
    await pg.keyboard.press('Home')
    v.check('Home torna al primo passo', (await pg.locator('.lab-conto').text_content()).startswith('0 '))
    for f in ['fattoriale', 'potenza', 'mcd', 'hanoi', 'ricerca', 'fusione']:
        await pg.locator('.lab-comandi select').first.select_option(f)
        n = int(await pg.locator('.lab-passi input').get_attribute('max'))
        v.testi.append(
            await pg.evaluate(
                """n=>{const r=document.querySelector('.lab-passi input'),o=[];for(let i=0;i<=n;i++){r.value=i;r.dispatchEvent(new Event('input'));o.push(document.querySelector('.lab-esito').textContent)}return document.querySelector('.lab-codice').textContent+' '+document.querySelector('.lab-albero').textContent+' '+o.join(' ')}""",
                n,
            )
        )
    v.check(
        'le sette funzioni girano, e il codice inglese ha nomi inglesi',
        (v.T('fondi(', 'merge(') in v.testi[-1]) and (v.T('ordina', 'sort') in v.testi[-1]),
    )
    await v.scatto('ricorsione')


async def automi(v):
    """Una parola letta fino in fondo, la trasformazione in deterministico, una casella sbagliata."""
    pg = v.pg
    await v.apri('automi')
    await v.comune('automi')
    await pg.locator('.lab-comandi input').fill('101')
    await v.ultimo()
    e = await v.esito()
    v.check('101 ha un numero pari di 1', v.T('accettata', 'accepted') in e, e)
    v.testi.append(e)
    await pg.locator('.lab-comandi input').fill('10')
    await v.ultimo()
    e = await v.esito()
    v.check('10 è rifiutata', v.T('rifiutata', 'rejected') in e, e)
    v.testi.append(e)
    await pg.locator('.lab-comandi select').select_option('fine')
    prima = await pg.locator('.lab-parole').text_content()
    await pg.locator('.lab-altro summary').click()
    await pg.locator('.lab-altro button', has_text=v.T('Rendi deterministico', 'Make deterministic')).click()
    v.check(
        'l’automa deterministico accetta le stesse parole',
        await pg.locator('.lab-parole').text_content() == prima
        and await pg.locator(
            '.lab-altro button', has_text=v.T('Rendi deterministico', 'Make deterministic')
        ).is_disabled(),
    )
    await pg.locator('.lab-tabella input[type=text]').first.fill('z9')
    await pg.locator('.lab-tabella input[type=text]').first.blur()
    e = await pg.locator('.lab-avviso').text_content()
    v.check('uno stato inesistente è spiegato', 'z9' in e, e)
    v.testi.append(await pg.evaluate(TESTO))
    await v.comune('automi aperti')
    await v.scatto('automi')


async def turing(v):
    """1011 + 1 = 1100; un palindromo e una parola che non lo è."""
    pg = v.pg
    await v.apri('turing')
    await v.comune('turing')
    await v.ultimo()
    e = await v.esito()
    v.check('1011 più 1 fa 1100', '1100' in e, e)
    v.testi.append(e)
    for q, p, buona in [
        ('palindromi', 'abba', True),
        ('palindromi', 'abb', False),
        ('uguali', 'aabb', True),
        ('uguali', 'aab', False),
    ]:
        await pg.locator('.lab-comandi select').select_option(q)
        await pg.locator('.lab-comandi input').fill(p)
        await v.ultimo()
        v.check(f'{q}, {p}', await pg.locator('.lab-esito.' + ('si' if buona else 'no')).count() == 1, await v.esito())
        v.testi.append(await pg.evaluate(TESTO))
    await v.scatto('turing')


async def circuiti(v):
    """La coppia di Bell, una porta posata e tolta, Grover con un esito certo."""
    pg = v.pg
    await v.apri('circuiti')
    await v.comune('circuiti')
    await pg.wait_for_selector('.lab-formula mjx-container')
    quote = "[...document.querySelectorAll('.lab-barre:not(.misure) .barra')].filter(x=>!x.classList.contains('spenta')).map(x=>x.querySelector('.nome').textContent+x.querySelector('.quota').textContent).join()"
    v.check(
        'la coppia di Bell ha due esiti al 50%',
        await pg.evaluate(quote) == '|00⟩50%,|11⟩50%',
        await pg.evaluate(quote),
    )
    await pg.locator('[data-porta=X]').click()
    await pg.locator('.posto').first.click()
    v.check(
        'la porta X sul primo filo scambia gli esiti',
        await pg.evaluate(quote) == '|01⟩50%,|10⟩50%',
        await pg.evaluate(quote),
    )
    await pg.locator('.lab-fili .porta').last.click()
    v.check('toccare la porta la toglie', await pg.evaluate(quote) == '|00⟩50%,|11⟩50%')
    await pg.locator('[data-porta=CX]').click()
    await pg.locator('.posto').nth(1).click()
    v.testi.append(await v.esito())
    await pg.locator('.posto').first.click()
    v.check(
        'CNOT prende prima il controllo e poi il bersaglio',
        await pg.evaluate(quote) == '|00⟩50%,|01⟩50%',
        await pg.evaluate(quote),
    )
    await pg.locator('.lab-comandi select').select_option('grover')
    v.check('Grover trova |11⟩ con certezza', await pg.evaluate(quote) == '|11⟩100%', await pg.evaluate(quote))
    await pg.locator('.lab-altro summary').click()
    q = await pg.locator('.lab-qiskit').text_content()
    v.check('il codice Qiskit porta l’avvertenza sull’ordine', 'QuantumCircuit(2)' in q and '#' in q, q)
    v.testi.append(await pg.evaluate(TESTO))
    await v.comune('circuiti aperti')
    for k in ['fase', 'nascosta', 'fourier']:
        await pg.locator('.lab-comandi select').select_option(k)
        for i in range(3):
            await pg.locator('.lab-freccia').nth(1).click()
            v.testi.append(await v.esito())
    await pg.wait_for_timeout(500)
    await v.scatto('circuiti')


async def bloch(v):
    """H, T, H da |0⟩; una misura ripetuta dà lo stesso esito; lo stato si riprepara."""
    pg = v.pg
    await v.apri('bloch')
    await v.comune('sfera')
    await pg.locator('.lab-comandi select').select_option('0')
    for g in ['H', 'T', 'H']:
        await pg.locator('.lab-tavola button', has_text=g).first.click()
    barre = "[...document.querySelectorAll('.lab-bloch .barra')].map(x=>x.querySelector('.nome').textContent+x.querySelector('.quota').textContent.replace(',','.')).join()"
    v.check(
        'H, T, H danno 0 con probabilità 85,4%',
        await pg.evaluate(barre) == '|0⟩85.4%,|1⟩14.6%,|+⟩50%,|−⟩50%,|i⟩14.6%,|−i⟩85.4%',
        await pg.evaluate(barre),
    )
    v.testi.append(await v.esito())
    lungo = pg.locator('.lab-bloch button', has_text=v.T('Misura lungo x', 'Measure along x'))
    await lungo.click()
    uno = await pg.evaluate(barre)
    v.testi.append(await v.esito())
    for _ in range(4):
        await lungo.click()
    v.check(
        'la misura ripetuta lungo x conferma il primo esito',
        await pg.evaluate(barre) == uno
        and ('|+⟩100%' in uno or '|−⟩100%' in uno)
        and '5' in await pg.locator('.lab-bloch .lab-lato > .lab-legenda').text_content(),
        uno,
    )
    v.testi.append(await pg.evaluate(TESTO))
    await pg.locator('.lab-bloch button', has_text=v.T('Prepara di nuovo', 'Prepare the state')).click()
    v.check('lo stato si riprepara', '|0⟩85.4%' in await pg.evaluate(barre))
    await pg.locator('.lab-corsa input').first.fill('90')
    await pg.locator('.lab-corsa input').last.fill('90')
    v.check('con θ e φ a 90° lo stato è |i⟩', '|i⟩100%' in await pg.evaluate(barre), await pg.evaluate(barre))
    await v.scatto('bloch')


async def gauss(v):
    """Una mossa scelta a mano, un moltiplicatore scritto male, l’algoritmo fino in fondo, il ritorno."""
    pg = v.pg
    await v.apri('gauss')
    await v.comune('gauss')
    k = pg.locator('.lab-comandi input[type=text]')
    applica = pg.locator('.lab-comandi button.lab-forte')
    await k.fill('mezzo')
    await applica.click()
    a = await pg.locator('.lab-avviso').text_content()
    v.check('un moltiplicatore che non è un numero è spiegato', '−3/2' in a, a)
    v.testi.append(a)
    await k.fill('-1/2')
    await applica.click()
    v.check(
        'R2 − ½ R1 porta il sistema a gradini',
        await pg.locator('.lab-mosse li').count() == 1 and await pg.locator('.lab-esito.si').count() == 1,
        await v.esito(),
    )
    v.testi.append(await v.esito())
    await pg.locator('.lab-gauss button', has_text=v.T('Fino in fondo', 'All the way')).click()
    e = await v.esito()
    v.check('la forma ridotta dà x = 2, y = 1', 'x = 2, y = 1' in e, e)
    v.testi.append(e)
    for mossa in ['scambia', 'scala', 'somma']:
        await pg.locator('.lab-comandi select').first.select_option(mossa)
        v.testi.append(await pg.evaluate(TESTO))
    await pg.locator('.lab-gauss button', has_text=v.T('Ricomincia', 'Start again')).click()
    v.check('si torna al sistema di partenza', await pg.locator('.lab-mosse li').count() == 0)
    await v.scatto('gauss')


async def trasformazioni(v):
    """Il laboratorio come si apre dalla pagina."""
    await v.apri('trasformazioni')
    await v.comune('trasformazioni')
    await v.scatto('trasformazioni')


async def minimi(v):
    """La retta migliore annulla le due somme degli scarti."""
    pg = v.pg
    await v.apri('minimi')
    await v.comune('minimi')
    v.testi.append(await v.esito())
    await pg.locator('.lab-minimi button', has_text=v.T('Metti la retta migliore', 'Place the best line')).click()
    e = await v.esito()
    z = await pg.evaluate("[...document.querySelectorAll('.lab-somme dd')].map(x=>x.textContent).join()")
    v.check(
        'la retta migliore annulla le due somme degli scarti',
        await pg.locator('.lab-esito.si').count() == 1 and z.replace('.', ',').split(',')[-2:] == ['0', '0'],
        [e, z],
    )
    v.testi.append(e)
    await v.scatto('minimi')


async def bayes(v):
    """Un segnale, poi un secondo, poi il ritorno alla partenza."""
    pg = v.pg
    await v.apri('bayes')
    await v.comune('bayes')
    e = punto(await v.esito())
    v.testi.append(e)
    v.check('un positivo su sei e mezzo è malato', '59' in e and '15.4%' in e, e)
    await v.tasto('Arriva un secondo segnale', 'A second signal').click()
    e = punto(await v.esito())
    v.testi.append(e)
    v.check('il secondo segnale porta la fiducia al 76,6%', '76.6%' in e, e)
    await v.tasto('Ricomincia', 'Start again').click()
    v.check('Bayes torna alla partenza', '15.4%' in punto(await v.esito()))
    for k in ['posta', 'allarme']:
        await pg.locator('.lab-comandi select').select_option(k)
        v.testi.append(await pg.evaluate(TESTO))
    await v.scatto('bayes')


async def leggi(v):
    """Le sei leggi hanno la varianza nota; la normale entro una deviazione vale 0,6827."""
    pg = v.pg
    await v.apri('leggi')
    await v.comune('leggi')
    for legge, varianza in {
        'binomiale': '2.5',
        'geometrica': '12',
        'poisson': '3',
        'uniforme': '0.0833',
        'esponenziale': '4',
        'normale': '1',
    }.items():
        await pg.locator('.lab-comandi select').select_option(legge)
        c = punto(await v.conti())
        v.check(f'{legge}, la varianza è {varianza}', c.split('|')[1] == varianza, c)
        v.testi.append(await pg.evaluate(TESTO))
    for k in ['poisson', 'normale']:
        await pg.locator('.lab-comandi select').select_option(k)
    e = punto(await v.esito())
    v.check('la normale entro una deviazione vale 0,6827', '0.6827' in e, e)
    await pg.locator('.lab-comandi input[type=checkbox]').click()
    await pg.wait_for_timeout(100)
    v.check('la ripartizione si disegna', await pg.locator('.lab-legge .livella').count() == 2)
    await v.scatto('leggi')


async def congiunte(v):
    """Una colonna toccata condiziona; le variabili rese indipendenti hanno covarianza zero."""
    pg = v.pg
    await v.apri('congiunte')
    await v.comune('congiunte')
    await pg.locator('.lab-tabella thead button').first.click()
    v.testi.append(await pg.evaluate(TESTO))
    v.check('toccando una colonna si condiziona', await pg.locator('.lab-tabella td.spenta').count() > 0)
    await v.tasto('Rendi indipendenti', 'Make independent').click()
    c = (await v.conti()).split('|')
    v.check('le variabili rese indipendenti hanno covarianza zero', c[2:] == ['0', '0'], c)
    v.testi.append(await pg.evaluate(TESTO))
    await v.scatto('congiunte')


async def campioni(v):
    """Una nuova estrazione cambia le medie."""
    pg = v.pg
    await v.apri('campioni')
    await v.comune('campioni')
    a = await v.esito()
    await v.tasto('Estrai di nuovo', 'Draw again').click()
    v.check('una nuova estrazione cambia le cinque medie', a != await v.esito(), a)
    for k in ['moneta', 'attesa', 'raro', 'pesante']:
        await pg.locator('.lab-comandi select').select_option(k)
        v.testi.append(await pg.evaluate(TESTO))
    await v.scatto('campioni')


async def entropia(v):
    """Entropia e codice con i pesi di partenza e con pesi uguali."""
    pg = v.pg
    await v.apri('entropia')
    await v.comune('entropia')
    c = punto(await v.conti())
    v.check(
        'entropia e codice valgono 1,75 bit',
        c.split('|')[0].startswith('1.75 ') and c.split('|')[2].startswith('1.75 '),
        c,
    )
    await v.tasto('Rendi uguali i pesi', 'Make the weights equal').click()
    c = punto(await v.conti())
    v.check('con pesi uguali servono due bit', c.split('|')[0].startswith('2 '), c)
    v.testi.append(await pg.evaluate(TESTO))
    await v.scatto('entropia')


async def _corsa(v, quale, valore):
    """Porta un cursore a un valore, come farebbe il dito."""
    await (
        v.pg.locator('.lab-dose input[type=range]')
        .nth(quale)
        .evaluate(
            """(x, valore) => {
            x.value = valore;
            x.dispatchEvent(new Event('input', { bubbles: true }));
        }""",
            str(valore),
        )
    )
    await v.pg.wait_for_timeout(60)


# Un numero che manca, o un disegno rimasto vuoto.
GUASTI = """() => {
    const lab = document.querySelector('.lab'), difetti = [];
    if (/NaN|undefined|null/.test(lab.textContent)) difetti.push(lab.textContent.match(/.{0,40}(NaN|undefined|null)/)[0]);
    if (lab.querySelector('.lab-piano').childElementCount < 4) difetti.push('disegno vuoto');
    for (const p of lab.querySelectorAll('.lab-piano path'))
        if (/NaN|undefined/.test(p.getAttribute('d'))) difetti.push('tracciato: ' + p.getAttribute('d').slice(0, 40));
    return difetti.slice(0, 4);
}"""


async def _banco(v, laboratorio, prove):
    """Un laboratorio con tutti i suoi strumenti: ogni scelta si disegna, e ogni strumento passa la sua prova."""
    pg = v.pg
    await v.apri(laboratorio)
    await v.comune(laboratorio)
    strumenti = pg.locator('.lab-strumento select')
    quanti = await strumenti.locator('option').count() if await strumenti.count() else 1
    v.check(f'{laboratorio}, gli strumenti sono {len(prove)}', quanti == len(prove), quanti)
    for k, prova in enumerate(prove):
        if quanti > 1:
            await strumenti.select_option(str(k))
            await pg.wait_for_timeout(400)
        guasti = await pg.evaluate(GUASTI)
        esempi = pg.locator('.lab-comandi .lab-campo:not(.lab-strumento) select').first
        if await esempi.count():
            for voce in await esempi.locator('option').evaluate_all('x => x.map(o => o.value)'):
                await esempi.select_option(voce)
                await pg.wait_for_timeout(60)
                guasti += await pg.evaluate(GUASTI)
                v.testi.append(await pg.evaluate(TESTO))
            await esempi.select_option(index=0)
        v.check(f'{laboratorio}, strumento {k + 1}, ogni esempio si disegna', not guasti, guasti)
        await prova(v, f'{laboratorio}, strumento {k + 1}')
        v.testi.append(await pg.evaluate(TESTO))
        await v.scatto(f'{laboratorio}-{k + 1}')


def _dopo(gesti, atteso, dove='conti'):
    """Una prova: qualche cursore spostato, poi un testo che deve comparire fra i conti o nella frase."""

    async def prova(v, nome):
        for quale, valore in gesti:
            await _corsa(v, quale, valore)
        trovato = punto(await (v.conti() if dove == 'conti' else v.esito())).replace('−', '-')
        v.check(f'{nome}, si legge {atteso}', atteso in trovato, trovato)

    return prova


async def successioni(v):
    """Una fascia stretta attorno al limite, poi le somme parziali."""
    await _banco(v, 'successioni', [_dopo([(0, -1)], 'N = 11', 'esito'), _dopo([], '40', 'esito')])


async def funzioni(v):
    """I sei strumenti: limite, secante, studio, Taylor, area, area senza fine."""
    prove = [
        _dopo([], '0.3', 'esito'),
        _dopo([], '3.5'),
        _dopo([], '-0.4'),
        _dopo([], '1.5'),
        _dopo([], '0.3281'),
        _dopo([], '0.6667'),
    ]
    await _banco(v, 'funzioni', prove)


async def fourier(v):
    """Con una sola armonica si vede la fondamentale."""
    await _banco(v, 'fourier', [_dopo([], '%')])


async def pendenze(v):
    """La logistica arriva vicino a uno; i due oscillatori si smorzano o vanno a regime."""
    await _banco(v, 'pendenze', [_dopo([], '0.997'), _dopo([], '0.016'), _dopo([], '1.322')])


async def livelli(v):
    """Il gradiente della conca, la discesa che arriva, il massimo sul cerchio."""
    prove = [
        _dopo([], '1.5|2|2.5'),
        _dopo([(1, 60)], '15.25|0|(0; 0)|0'),
        _dopo([(0, 0.1762)], '2.236'),
    ]
    await _banco(v, 'livelli', prove)


async def doppi(v):
    """Una colonna sola, tutte le fette, una cella polare."""
    prove = [
        _dopo([(0, 1)], '3.5|3.3333'),
        _dopo([(0, 1)], '0.0417|0.0417'),
        _dopo([(0, 1)], '1.8|1.8'),
    ]
    await _banco(v, 'doppi', prove)


async def campi(v):
    """La punta dell'ellisse, la sfera, il giro nel gorgo, il fiume che fa girare un mulinello."""
    prove = [
        _dopo([(0, 0)], '|2|0.5'),
        _dopo([], '12.5664'),
        _dopo([(0, 1)], '6.283|6.283'),
        _dopo([], '-1|-1'),
    ]
    await _banco(v, 'campi', prove)


def _fine(atteso, dove='conti', esempio=0):
    """Una prova sui laboratori a passi: scelto un esempio, all'ultimo passo si legge un testo."""

    async def prova(v, nome):
        esempi = v.pg.locator('.lab-comandi .lab-campo:not(.lab-strumento) select').first
        await esempi.select_option(index=esempio)
        await v.ultimo()
        trovato = punto(await (v.conti() if dove == 'conti' else v.esito()))
        v.check(f'{nome}, alla fine si legge {atteso}', atteso in trovato, trovato)

    return prova


async def verita(v):
    """Una riga vera su quattro, due formule uguali, una formula riscritta a mano, una scritta male."""

    async def riscrive(v, nome):
        campo = v.pg.locator('.lab-formule input').last
        await campo.fill('p <-> (q | !q)')
        await campo.press('Enter')
        e = await v.esito()
        v.check(f'{nome}, la conclusione riscritta segue ancora', '1' in e and v.T('segue', 'follows') in e, e)
        await campo.fill('p -> (q')
        await campo.press('Enter')
        avviso = await v.pg.locator('.lab-avviso').text_content()
        v.check(f'{nome}, una formula scritta male lascia un avviso', len(avviso) > 10, avviso)
        v.testi.append(await v.pg.evaluate(TESTO))

    prove = [_dopo([], '1 ', 'esito'), _dopo([], v.T('equivalenti', 'equivalent'), 'esito'), riscrive]
    await _banco(v, 'verita', prove)


async def relazioni(v):
    """Una casella spenta toglie una chiave, i pulsanti chiudono la relazione, due frecce sullo stesso arrivo."""
    casella = lambda k: v.pg.locator('.lab-caselle button').nth(k)

    async def chiave(v, nome):
        await casella(0).click()
        e = await v.esito()
        v.check(
            f'{nome}, senza la chiave la prima frase cade', await casella(0).get_attribute('aria-pressed') == 'false', e
        )
        v.testi.append(e)

    async def chiude(v, nome):
        for k in range(3):
            await v.pg.locator('.lab-riga button').nth(k).click()
        e = await v.esito()
        v.check(
            f'{nome}, chiudendo la relazione nasce un’equivalenza', await v.pg.locator('.lab-esito.si').count() == 1, e
        )
        v.testi.append(e)

    async def scontro(v, nome):
        await casella(1).click()
        await casella(0).click()
        e = await v.esito()
        v.check(
            f'{nome}, spostata una freccia la corrispondenza cambia',
            await v.pg.locator('.lab-esito.si').count() == 0,
            e,
        )
        v.testi.append(e)

    await _banco(v, 'relazioni', [chiave, chiude, scontro])


async def ricorrenze(v):
    """Dieci strati di numeri dispari fanno cento; Fibonacci cresce del rapporto aureo."""
    await _banco(v, 'ricorrenze', [_dopo([(0, 10)], '100', 'esito'), _dopo([], '1.618', 'esito')])


async def contare(v):
    """I percorsi verso il centro della riga otto, e i multipli di 2, 3, 5 fino a cento."""
    await _banco(v, 'contare', [_dopo([(0, 8), (1, 4)], '70', 'esito'), _dopo([], '= 74', 'esito')])


async def orologio(v):
    """Passi di quattro ore, il rettangolo 30 × 18, le potenze di 2 modulo 7."""
    prove = [_dopo([(1, 4)], '3'), _dopo([(1, 18)], '6'), _dopo([(1, 2)], '1')]
    await _banco(v, 'orologio', prove)


async def gruppi(v):
    """Sei mosse che riportano il quadrato com'era, e un generatore dell'orologio di sei ore."""

    async def mosse(v, nome):
        tasto = lambda k: v.pg.locator('.lab-riga button').nth(k)
        await tasto(2).click()
        for k in (0, 1, 0, 0, 1, 0):
            await tasto(k).click()
        c = punto(await v.conti())
        v.check(
            f'{nome}, sei mosse tornano all’inizio', '8|4 ' in c and await v.pg.locator('.lab-esito.si').count() == 1, c
        )

    await _banco(v, 'gruppi', [mosse, _dopo([(0, 5)], '6', 'esito')])


async def grafi(v):
    """La passeggiata con un ponte in più, l'albero da 13, la visita che finisce, i colori, 23 minuti di strada."""
    prove = [
        _fine('8 ', esempio=1),
        _fine('13'),
        _fine('A. B. C. D. E. F. G. H'),
        _fine('4|3|4 '),
        _fine('23'),
    ]
    await _banco(v, 'grafi', prove)
    # un tocco su un nodo cambia la partenza
    q = await v.pg.locator('.lab-piano').bounding_box()
    await v.pg.mouse.click(q['x'] + q['width'] * 0.93, q['y'] + q['height'] * 0.75)
    c = punto(await v.conti())
    v.check('grafi, toccando H si parte da lì', c.endswith('|0'), c)


TUTTI = [
    autovettori,
    ricorsione,
    automi,
    turing,
    circuiti,
    bloch,
    gauss,
    trasformazioni,
    minimi,
    bayes,
    leggi,
    congiunte,
    campioni,
    entropia,
    successioni,
    funzioni,
    fourier,
    pendenze,
    livelli,
    doppi,
    campi,
    verita,
    relazioni,
    ricorrenze,
    contare,
    orologio,
    gruppi,
    grafi,
]
