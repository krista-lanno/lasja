/* Eksami vastused 202...225: laineoptika (YFX0012_10loeng_p) ning aatom ja kiirgus.
   Küsimuste 216...225 kohta on konspektides ainult üksikud laused või ei ole midagi, vt väli miss. */
(function () {
const R = String.raw;
const LO = 'YFX0012_10loeng_p';

A(202, [
  ['Teke', R`Elektromagnetlaineid tekitavad kiirendusega liikuvad elektrilaengud. Muutuv elektriväli tekitab endaga ristuva magnetvälja ja vastupidi. Üksteist vastastikku tekitades levivad nad ruumis lainena.`],
  ['Levimine', R`Elektromagnetlained on ristlained: elektriväli ja magnetväli on mõlemad risti levimissuunaga ja ka omavahel. Keskkonda nad levimiseks ei vaja. Vaakumis on kiirus $$c = \frac{1}{\sqrt{\varepsilon_0\mu_0}} = 3\cdot10^8\ \text{m/s}$$`],
  ['Murdumisnäitaja', R`Keskkonnas on kiirus väiksem: $v = \dfrac cn$, kus $$n = \sqrt{\varepsilon\mu}$$ $\varepsilon$ on keskkonna dielektriline ja $\mu$ magnetiline läbitavus.`],
  ['Sagedus ja lainepikkus', R`$\upsilon\lambda = v$. Ühest keskkonnast teise minnes muutub lainepikkus, sagedus jääb samaks.`]
], { src: LO + ', lk 1–2', fig: FIG.emlaine });

A(203, [
  ['Skaala lainepikkuse järgi', R`<ol>
<li>raadiolained: $\lambda > 1$ mm</li>
<li>infrapunane valgus: 1 mm kuni 760 nm</li>
<li>nähtav valgus: 760 nm (punane) kuni 380 nm (violetne)</li>
<li>ultravioletne valgus: 380 nm kuni 10 nm</li>
<li>röntgenikiirgus: 10 nm kuni 10 pm</li>
<li>gammakiirgus: alla 10 pm</li></ol>`],
  ['Teke', R`<ul>
<li>Üldiselt tekitavad elektromagnetlaineid kiirendusega liikuvad laengud.</li>
<li>Infrapunast, nähtavat ja ultravioletset valgust kiirgavad kehad, mille temperatuur on ümbrusest kõrgem.</li>
<li>Röntgenikiirgus tekib ülisuure kineetilise energiaga elementaarosakeste äkilisel pidurdamisel.</li>
<li>Gammakiirgus tekib aatomituumade radioaktiivsel lagunemisel, väga lühikese lainepikkusega gammakiirgus ka osakeste annihileerumisel antiosakestega.</li></ul>`]
], { src: LO + ', lk 1–3' });

A(204, [
  ['Definitsioon', R`Lineaarselt polariseeritud valgus on valgus, kus elektrivälja tugevuse võnkumine toimub ainult ühes kindlas, levimissuunaga ristuvas sihis.`],
  ['Võrdlus', R`Polariseerimata valguses võngub elektriväli ühesuguse tõenäosusega kõigis levimissuunaga ristuvates sihtides.`]
], { src: LO + ', lk 3–4' });

A(205, [
  ['Definitsioon', R`Polarisaator on seade, mis laseb läbi ainult ühes kindlas sihis võnkuva elektriväljaga valgust.`],
  ['Ehitus', R`Lihtsaim polarisaator on läbipaistev keha, mis koosneb paralleelsetest pikkadest ahelmolekulidest, mille läbimõõt on pikkusega võrreldes tühine.`],
  ['Näited', R`Turmaliinikristallid, eriliselt töödeldud orgaanilised kiled.`]
], { src: LO + ', lk 4' });

A(206, [
  ['Tulemus', R`Valgus neeldub polarisaatoris kas täielikult või osaliselt.`],
  ['Põhjendus', [
    R`Ahelmolekulides on laetud osakesed (elektronid, aatomituumad), mis hakkavad elektrivälja mõjul võnkuma.`,
    R`Väli on ahelmolekulide sihis, seega saavad osakesed võnkuda piki molekule.`,
    R`Valguse elektrivälja energia muutub osakeste võnkumise energiaks.`,
    R`Võnkumise energia muutub soojuseks, valgus kaotab energiat ja neeldub.`
  ]]
], { src: LO + ', lk 4–5', fig: FIG.polA });

A(207, [
  ['Tulemus', R`Valgus läbib polarisaatori ja praktiliselt energiat ei kaota.`],
  ['Põhjendus', [
    R`Laetud osakesed peaksid nüüd võnkuma ahelmolekulidega risti.`,
    R`Molekulide läbimõõt on väga väike, seega on võnkumise amplituud tugevasti piiratud.`,
    R`Osakeste võnkumise energia on väike ja valgusel jääb energia alles.`
  ]]
], { src: LO + ', lk 5', fig: FIG.polB });

A(208, [
  ['Käik', [
    R`Lahutame elektrivälja kaheks: ahelmolekulidega paralleelne $E_\parallel = E\cos\alpha$ ja ristuv $E_\perp = E\sin\alpha$, kus $\alpha$ on nurk molekulide ja võnkumise sihi vahel.`,
    R`Paralleelkomponent neeldub polarisaatoris.`,
    R`Ristkomponent läheb läbi.`,
    R`Väljunud valguse elektriväli võngub ahelmolekulidega risti ja tema tugevus on $E_\perp = E\sin\alpha$.`
  ]]
], { src: LO + ', lk 5–6', fig: FIG.polC });

A(209, [
  ['Malusi seadus', R`Polarisaatorit läbinud polariseeritud valguse energiatihedus on $$w = w_0\sin^2\alpha$$ $w_0$ on energiatihedus enne ja $w$ pärast polarisaatorit, $\alpha$ nurk pealelangeva valguse elektrivälja ja polarisaatori ahelmolekulide vahel.`],
  ['Põhjendus', [
    R`Võnkumise energia on võrdeline amplituudi ruuduga, seega on valguse energiatihedus enne polarisaatorit $w_0 \sim E^2$.`,
    R`Polarisaatori läbib ainult ristkomponent $E_\perp = E\sin\alpha$.`,
    R`Pärast polarisaatorit $w \sim E_\perp^2 = E^2\sin^2\alpha$.`,
    R`Võrdleme: $w = w_0\sin^2\alpha$.`
  ]]
], { src: LO + ', lk 7' });

A(210, [
  ['Sõnastus', R`Iga ruumipunkt, milleni lainefront mingiks ajahetkeks on jõudnud, muutub ise elementaarsete keralainete allikaks. Nende keralainete mähispind moodustab uue, järgmisele ajahetkele vastava lainefrondi.`],
  ['Lainefront', R`Kaugeim pind, milleni laine on allikast vaadeldavaks hetkeks jõudnud. Ta eraldab piirkonda, kus võnkumine juba toimub, sellest, kus veel ei toimu.`]
], { src: LO + ', lk 8–9', fig: FIG.huygens });

A(211, [
  ['Printsiip', R`Kui mingis ruumipunktis kohtuvad erinevad valguslained, siis nende tekitatud elektriväljad (ühtlasi ka magnetväljad) liituvad kui vektorid.`],
  ['Järeldus', R`Sellest printsiibist järeldub valguslainete interferents.`]
], { src: LO + ', lk 9' });

A(212, [
  ['Monokromaatiline valgusallikas', R`Valgusallikas, mis kiirgab ainult ühe kindla sagedusega (ja lainepikkusega) valgust. Tüüpiline näide on laser.`],
  ['Koherentsed valgusallikad', R`Monokromaatilised valgusallikad, mis kiirgavad võrdse sagedusega ja konstantse faasivahega valgust.`]
], { src: LO + ', lk 9–10' });

A(213, [
  ['Interferents', R`Nähtus, mille korral vähemalt kaks ühesuguse sagedusega valguslainet omavahel kohtudes teineteist tugevdavad või nõrgendavad.`],
  ['Maksimum', R`Lained on punktis <b>samas faasis</b>. Väljad tugevdavad teineteist, liitlaine amplituud on üksikute lainete amplituudide summa. Punkt on naabritest tugevamini valgustatud.`],
  ['Miinimum', R`Lained on punktis <b>vastandfaasis</b>. Väljad nõrgendavad teineteist, liitlaine amplituud on amplituudide vahe absoluutväärtus. Punkt on naabritest nõrgemini valgustatud.`]
], { src: LO + ', lk 10–11', fig: FIG.interf });

A(214, [
  ['Selgitus', [
    R`Kilele langeb kiir $k$. Osa valgusest peegeldub ülemiselt pinnalt punktist $O$ (kiir $k'$).`,
    R`Teine osa läheb kilesse, peegeldub alumiselt pinnalt punktist $P$ ja väljub punktist $Q$ (kiir $k''$).`,
    R`Kiired $k'$ ja $k''$ levivad edasi paralleelselt ja väga lähestikku, seega nad interfereeruvad.`,
    R`See, kas nad teineteist tugevdavad või nõrgendavad, sõltub muu hulgas lainepikkusest.`,
    R`Valges valguses on kõik lainepikkused. Mõned nõrgenevad või kaovad, mõned tugevnevad ja kile paistab värviline.`
  ]],
  ['Näited', R`Õlikiht veepinnal, seebimullikile.`]
], { src: LO + ', lk 11', fig: FIG.kile });

A(215, [
  ['Definitsioon', R`Difraktsioon on lainete levimine tõkete ja avade taha. See on jälgitav, kui tõkke või ava mõõtmed ei ole väga palju suuremad lainepikkusest.`],
  ['Põhjendus ava korral', [
    R`Lainefront jõuab avani. Huygens-Fresneli printsiibi järgi hakkab iga frondi punkt (nt $A$ ja $B$) kiirgama elementaarlaineid.`,
    R`Elementaarlainete mähispinnad moodustavad uued lainefrondid.`,
    R`Võrdse suurusega elementaarlainete 2 ja 4 mähispind $CD$ levib esialgse laine suunas, sest lainefront levib alati iseendaga risti.`,
    R`Elementaarlainete 2 ja 3 mähispind $EF$ on kaldu, seega levib see front esialgsest suunast kõrvale ehk paindub ava taha.`,
    R`Tegelikult on selliseid punkte palju ja uusi lainefronte tekib väga paljudes suundades.`
  ]]
], { src: LO + ', lk 12–13', fig: FIG.difr });

A(216, [
  ['Aatomi ehitus (LAJSA10)', R`Aatom koosneb positiivselt laetud tuumast ja selle ümber tiirlevatest negatiivselt laetud elektronidest. Tuum koosneb positiivsetest prootonitest ja laenguta neutronitest.`],
  ['Vihje puuduse kohta', R`Konspektis on kirjas, et kiirendusega liikuvad laengud tekitavad elektromagnetlaineid ja et ringjoonel liikuval kehal on kesktõmbekiirendus. Nende järgi peaks tiirlev elektron pidevalt energiat kiirgama. Rutherfordi mudelit ennast ja tema puudust konspektides eraldi ei käsitleta, seega kontrolli see koht loengust üle.`]
], { src: 'LAJSA10, lk 2; ' + LO + ', lk 1; week3.1, lk 3', miss: 'part', fig: FIG.aatom });

[217, 218, 219, 220, 221, 222].forEach(n => A(n, [], { miss: 'full' }));

A(223, [
  ['Mis konspektis on', R`Soojuskiirguse omaduste loetelus: keha temperatuuri tõustes suureneb keha pinna kiirgustugevus. Soojuskiirgus tekib aatomite või molekulide soojusliikumise tõttu ja kõrgemal temperatuuril on see liikumine kiirem.`],
  ['Mis puudub', R`Stefan-Boltzmanni seaduse täpset sõnastust ja valemit konspektides ei ole.`]
], { src: 'LAJSA8, lk 3 ja 14', miss: 'part' });

A(224, [
  ['Mis konspektis on', R`Soojuskiirguse omaduste loetelus: keha temperatuuri tõustes suureneb kiiratavate elektromagnetlainete sagedus. Kuna $\upsilon\lambda = v$, siis lainepikkus väheneb. Päikese kiirguse energia maksimum on lainepikkusel 555 nm.`],
  ['Mis puudub', R`Wieni nihkeseaduse sõnastust, valemit ja graafikut konspektides ei ole.`]
], { src: 'LAJSA8, lk 14; LAJSA14, lk 1; ' + LO + ', lk 2', miss: 'part' });

A(225, [], { miss: 'full' });
})();
