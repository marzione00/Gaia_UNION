"""Tutte le lezioni sul telefono: formule senza errori, niente scorrimento di lato con tutto aperto, laboratori accesi,
codice, passaggio da una lezione all'altra."""

import os
import re

from comune import attendi

from .visita import LARGO, NOMI, PRONTE, TESTO, Visita, parole_italiane

TELEFONO = {'width': 390, 'height': 844}

# Sceglie il livello più alto, apre ogni svolgimento fino in fondo e preme ogni alternativa.
APRI_TUTTO = """() => {
    const tutti = (s, r = document) => [...r.querySelectorAll(s)];
    // una lezione senza dimostrazioni si ferma al secondo livello
    tutti('[data-livello]').at(-1).click();
    for (const d of tutti('.libro-capitolo details')) {
        d.open = true;
        const avanti = d.querySelector('[data-azione=passo]');
        while (avanti && !avanti.hidden) avanti.click();
    }
    for (const b of tutti('.libro-capitolo [data-domanda] button, .libro-capitolo [data-previsione] button')) b.click();
}"""

# Le formule che escono dallo schermo senza stare in un riquadro che scorre.
FORMULE_FUORI = """() => [...document.querySelectorAll('.libro-capitolo mjx-container')].filter(c => {
    const r = c.getBoundingClientRect(),
        riquadro = c.closest('.libro-formula,.libro-formula-lunga,table,.lab,.libro-tabella,svg');
    return r.width && !riquadro && r.right > innerWidth - 8;
}).length"""

CODICE_COMPLETO = """() => {
    const codici = [...document.querySelectorAll('.fr-codice')];
    return codici.length >= 1 && codici.every(f =>
        f.querySelector('.fr-uscita') && f.querySelector('[data-azione=copia]') && f.querySelector('b,i,em,span'));
}"""

# Il pulsante che, in queste lezioni, porta il laboratorio nella posizione giusta.
POSIZIONE_GIUSTA = {
    'ortogonalita-e-minimi-quadrati-1': ('Vai alla proiezione', 'Go to the projection'),
    'decomposizione-ai-valori-singolari-4': ('Vai alla coppia giusta', 'Go to the right pair'),
}


async def prova(v, lezione):
    pg = v.pg
    await v.lezione(lezione)
    await pg.evaluate(APRI_TUTTO)
    laboratori = await pg.locator('[data-laboratorio]').count()
    for i in range(laboratori):
        await pg.evaluate("i => document.querySelectorAll('[data-laboratorio]')[i].scrollIntoView()", i)
        await attendi(
            pg, "i => document.querySelectorAll('[data-laboratorio]')[i].querySelector('.lab')", arg=i, timeout=20000
        )
    await pg.wait_for_timeout(700)
    testo = await pg.evaluate(TESTO)
    # un dollaro da solo è il segno di fine parola degli analizzatori; attaccato a qualcosa è una formula sfuggita
    # (e in Q# il dollaro apre un testo con dei valori dentro)
    testo = testo.replace('$"', '"')
    sfuggita = re.search(r'\$(?=\S)|(?<=\S)\$', testo)
    problemi = {
        'errori': await pg.locator('mjx-merror,[data-mjx-error],.lab-guasto').count(),
        'formule fuori': await pg.evaluate(FORMULE_FUORI),
        'senza nome': await pg.evaluate(NOMI),
        'scorre di lato': not await pg.evaluate(LARGO),
        'formula nel testo': testo[max(0, sfuggita.start() - 60) : sfuggita.start() + 60] if sfuggita else '',
    }
    v.check(f'{lezione}: formule, larghezza, nomi e {laboratori} laboratori', not any(problemi.values()), problemi)
    if v.inglese:
        v.check(f'{lezione}: nessuna parola italiana', not parole_italiane(testo), parole_italiane(testo))
    if lezione in POSIZIONE_GIUSTA:
        await pg.locator('.fr-lab .lab button', has_text=v.T(*POSIZIONE_GIUSTA[lezione])).first.click()
        await pg.wait_for_timeout(200)
        v.check(
            f'{lezione}: il pulsante porta alla posizione giusta',
            await pg.locator('.fr-lab .lab-esito.si').count() >= 1,
        )
    if lezione.startswith('ricorsione-'):
        v.check(f'{lezione}: il codice porta titolo, uscita e pulsante', await pg.evaluate(CODICE_COMPLETO))


async def tutte(browser, lingua):
    """Le lezioni di ogni stazione, o di quelle scelte con GAIA_STAZIONI."""
    scelte = os.environ.get('GAIA_STAZIONI')
    stazioni = [s for s in PRONTE if not scelte or s in scelte.split(',')]
    v = await Visita.apre(browser, f'lezioni {lingua}', lingua, TELEFONO)
    for stazione in stazioni:
        for k in range(1, 5):
            await prova(v, f'{stazione}-{k}')
    await v.pg.evaluate("document.querySelector('.fr-accanto a,.fr-accanto button').click()")
    await attendi(v.pg, 'x => location.hash.includes(x)', arg=stazioni[-1] + '-3', timeout=8000)
    v.check('dalla quarta lezione si passa alla terza', True)
    v.testi.clear()
    await v.chiudi()
