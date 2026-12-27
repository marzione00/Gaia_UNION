"""Il banco dei laboratori: gli attrezzi comuni alle prove di ciascuno. Un laboratorio si apre con tutti i suoi strumenti, e per
ogni strumento si scrive una prova con `dopo` (qualche cursore spostato) o con `fine` (un esempio portato in fondo)."""

from .visita import TESTO, punto


async def corsa(v, quale, valore):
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
    if (/\\b(NaN|undefined|null)\\b/.test(lab.textContent)) difetti.push(lab.textContent.match(/.{0,40}\\b(NaN|undefined|null)\\b/)[0]);
    const piano = lab.querySelector('.lab-piano');
    if (!piano.closest('[hidden]') && !piano.querySelector('*')) difetti.push('disegno vuoto');
    for (const p of lab.querySelectorAll('.lab-piano path'))
        if (/NaN|undefined/.test(p.getAttribute('d'))) difetti.push('tracciato: ' + p.getAttribute('d').slice(0, 40));
    return difetti.slice(0, 4);
}"""


async def banco(v, laboratorio, prove):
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


def dopo(gesti, atteso, dove='conti'):
    """Una prova: qualche cursore spostato, poi un testo che deve comparire fra i conti o nella frase."""

    async def prova(v, nome):
        for quale, valore in gesti:
            await corsa(v, quale, valore)
        trovato = punto(await (v.conti() if dove == 'conti' else v.esito())).replace('−', '-')
        v.check(f'{nome}, si legge {atteso}', atteso in trovato, trovato)

    return prova


def fine(atteso, dove='conti', esempio=0, gesti=()):
    """Una prova sui laboratori con gli esempi: sceltone uno, spostati i cursori, all'ultimo passo si legge un testo."""

    async def prova(v, nome):
        if esempio:
            esempi = v.pg.locator('.lab-comandi .lab-campo:not(.lab-strumento) select').first
            await esempi.select_option(index=esempio)
        for quale, valore in gesti:
            await corsa(v, quale, valore)
        await v.ultimo()
        trovato = punto(await (v.conti() if dove == 'conti' else v.esito())).replace('−', '-')
        v.check(f'{nome}, alla fine si legge {atteso}', atteso in trovato, trovato)

    return prova
