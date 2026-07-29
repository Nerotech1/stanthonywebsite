import liturgicalCalendar from 'liturgical-calendar';

export type LiturgicalSeason =
  | 'Advent'
  | 'Christmas'
  | 'Lent'
  | 'Easter'
  | 'Ordinary Time';

export type LiturgicalDayInfo = {
  date: Date;
  title: string;
  englishTitle: string;
  type: string;
  liturgicalClass: number;
  season: LiturgicalSeason;
  seasonColor: string;
  commemorations: { title: string; englishTitle: string; type: string }[];
  isHolyDay: boolean;
  isSunday: boolean;
  isFeast: boolean;
  isMemorial: boolean;
  isOptionalMemorial: boolean;
  isFeria: boolean;
};

// Latin to English translation map for the most common titles
const LATIN_TRANSLATIONS: Record<string, string> = {
  'In Nativitate Domini': 'Christmas (Nativity of the Lord)',
  'Dominica Resurrectionis': 'Easter Sunday (Resurrection of the Lord)',
  'Dominica Pentecostes': 'Pentecost Sunday',
  'In Epiphania Domini': 'Epiphany of the Lord',
  'In Ascensione Domini': 'Ascension of the Lord',
  'In festo Sanctissimæ Trinitatis': 'Solemnity of the Most Holy Trinity',
  'In festo Sacratissimi Cordis Jesu': 'Solemnity of the Most Sacred Heart of Jesus',
  'In festo Ssm̃i Corporis Christi': 'Solemnity of Corpus Christi',
  'In Conceptione Immaculata Beatæ Mariæ Virginis': 'Immaculate Conception of the Blessed Virgin Mary',
  'In Assumptione Beatæ Mariæ Virginis': 'Assumption of the Blessed Virgin Mary',
  'In Nativitate Beatæ Mariæ Virginis': 'Nativity of the Blessed Virgin Mary',
  'In Purificatione Beatæ Mariæ Virginis': 'Presentation of the Lord (Candlemas)',
  'In Annuntiatione Beate Mariæ Virgine': 'Annunciation of the Blessed Virgin Mary',
  'In Visitatione B. Mariæ Virginis': 'Visitation of the Blessed Virgin Mary',
  'In Presentatione Beatæ Mariæ Virginis': 'Presentation of the Blessed Virgin Mary',
  'In festo Omnium Sanctorum': 'All Saints Day',
  'In Commemoratione Omnium Fidelium Defunctorum': 'All Souls Day (Commemoration of the Faithful Departed)',
  'In Nativitate S. Joannis Baptistæ': 'Nativity of St. John the Baptist',
  'In Exaltatione S. Crucis': 'Exaltation of the Holy Cross',
  'In Transfiguratione Domini Nostri Jesu Christi': 'Transfiguration of the Lord',
  'In Dedicatione S. Michælis Archangeli': 'Dedication of St. Michael the Archangel',
  'In Dedicatione S. Mariæ ad Nives': 'Dedication of St. Mary Major',
  'In Dedic. Archbasilicæ Ssm̃i. Salvatoris': 'Dedication of the Basilica of St. John Lateran',
  'In Dedicatione Basilicarum Ss. Petri et Pauli App.': 'Dedication of the Basilicas of Sts. Peter and Paul',
  'In Apparitione B. Mariæ V.': 'Apparition of the Blessed Virgin Mary (Guadalupe)',
  'In Commemoratione Baptismatis Domini Nostri Jesu Christi': 'Baptism of the Lord',
  'In Commemoratione Sancti Pauli Apostoli': 'Commemoration of St. Paul the Apostle',
  'In vigilia Nativitatis Domini': 'Vigil of Christmas',
  'In vigilia Assumptionis B. Mariæ Virg.': 'Vigil of the Assumption',
  'In vigilia Ascensionis': 'Vigil of the Ascension',
  'In vigilia Nativitatis S. Joannis Baptistæ': 'Vigil of the Nativity of St. John the Baptist',
  'Octava Nativitatis Domini': 'Octave of Christmas (Mary, Mother of God)',
  'Pretiosissimi Sanguinis D.N.I.C': 'Precious Blood of Our Lord Jesus Christ',
  'Domine Nostri Jesu Christi Regis': 'Christ the King',
  'Immaculati Cordis B. Mariæ Virginis': 'Immaculate Heart of Mary',
  'Septem Dolorum Beatæ Mariæ Virginis': 'Seven Sorrows of the Blessed Virgin Mary',
  'Impressionis Ss. Stigmatum S. Francisci': 'Impression of the Sacred Stigmata on St. Francis',

  // Sundays
  'Dominica I Adventus': 'First Sunday of Advent',
  'Dominica II Adventus': 'Second Sunday of Advent',
  'Dominica III Adventus': 'Third Sunday of Advent (Gaudete)',
  'Dominica IV Adventus': 'Fourth Sunday of Advent',
  'Dominica I in Quadragesima': 'First Sunday of Lent',
  'Dominica II in Quadragesima': 'Second Sunday of Lent',
  'Dominica III in Quadragesima': 'Third Sunday of Lent',
  'Dominica IV in Quadragesima': 'Fourth Sunday of Lent (Laetare)',
  'Dominica I Passionis': 'First Sunday of the Passion',
  'Dominica II Passionis seu in Palmis': 'Palm Sunday of the Passion of the Lord',
  'Dominica in Septuagesima': 'Septuagesima Sunday',
  'Dominica in Sexagesima': 'Sexagesima Sunday',
  'Dominica in Quinquagesima': 'Quinquagesima Sunday',
  'Dominica I post Epiphaniam, Sanctæ Familiæ Jesu, Mariæ, Joseph': 'Holy Family of Jesus, Mary, and Joseph',
  'Dominica I post Pascha': 'First Sunday after Easter (Low Sunday / Quasimodo)',
  'Dominica II post Pascha': 'Second Sunday after Easter',
  'Dominica III post Pascha': 'Third Sunday after Easter',
  'Dominica IV post Pascha': 'Fourth Sunday after Easter',
  'Dominica V post Pascha': 'Fifth Sunday after Easter',
  'Dominica post Ascensionem': 'Sunday after the Ascension',
  'Dominica in albis': 'Low Sunday (Quasimodo)',
  'Dominica infra octavam Nativitatis Domini': 'Sunday within the Octave of Christmas',
  'Dominica infra octavam Pentecostes': 'Sunday within the Octave of Pentecost',
  'Dominica I post Pentecosten': 'Trinity Sunday',
  'Dominica II post Pentecosten': 'Second Sunday after Pentecost',
  'Dominica III post Pentecosten': 'Third Sunday after Pentecost',
  'Dominica IV post Pentecosten': 'Fourth Sunday after Pentecost',
  'Dominica V post Pentecosten': 'Fifth Sunday after Pentecost',
  'Dominica VI post Pentecosten': 'Sixth Sunday after Pentecost',
  'Dominica VII post Pentecosten': 'Seventh Sunday after Pentecost',
  'Dominica VIII post Pentecosten': 'Eighth Sunday after Pentecost',
  'Dominica IX post Pentecosten': 'Ninth Sunday after Pentecost',
  'Dominica X post Pentecosten': 'Tenth Sunday after Pentecost',
  'Dominica XI post Pentecosten': 'Eleventh Sunday after Pentecost',
  'Dominica XII post Pentecosten': 'Twelfth Sunday after Pentecost',
  'Dominica XIII post Pentecosten': 'Thirteenth Sunday after Pentecost',
  'Dominica XIV post Pentecosten': 'Fourteenth Sunday after Pentecost',
  'Dominica XV post Pentecosten': 'Fifteenth Sunday after Pentecost',
  'Dominica XVI post Pentecosten': 'Sixteenth Sunday after Pentecost',
  'Dominica XVII post Pentecosten': 'Seventeenth Sunday after Pentecost',
  'Dominica XVIII post Pentecosten': 'Eighteenth Sunday after Pentecost',
  'Dominica XIX post Pentecosten': 'Nineteenth Sunday after Pentecost',
  'Dominica XX post Pentecosten': 'Twentieth Sunday after Pentecost',
  'Dominica XXI post Pentecosten': 'Twenty-First Sunday after Pentecost',
  'Dominica XXII post Pentecosten': 'Twenty-Second Sunday after Pentecost',
  'Dominica XXIII post Pentecosten': 'Twenty-Third Sunday after Pentecost',
  'Dominica XXIV post Pentecosten': 'Twenty-Fourth Sunday after Pentecost',
  'Dominica XXV post Pentecosten': 'Twenty-Fifth Sunday after Pentecost',
  'Dominica XXVI post Pentecosten': 'Twenty-Sixth Sunday after Pentecost',
  'Dominica XXVII post Pentecosten': 'Twenty-Seventh Sunday after Pentecost',

  // Major saints
  'S. Barnabæ': 'St. Barnabas, Apostle',
  'S. Andreæ': 'St. Andrew, Apostle',
  'S. Petri': 'St. Peter, Apostle',
  'S. Pauli': 'St. Paul, Apostle',
  'S. Jacobi': 'St. James, Apostle',
  'S. Joannis': 'St. John, Apostle and Evangelist',
  'S. Thomæ': 'St. Thomas, Apostle',
  'S. Matthæi': 'St. Matthew, Apostle and Evangelist',
  'S. Marci': 'St. Mark, Evangelist',
  'S. Lucæ': 'St. Luke, Evangelist',
  'S. Matthiæ': 'St. Matthias, Apostle',
  'S. Bartholomæi': 'St. Bartholomew, Apostle',
  'S. Simonis et Judæ': 'Sts. Simon and Jude, Apostles',
  'Ss. Petri et Pauli': 'Solemnity of Sts. Peter and Paul, Apostles',
  'S. Stephani': 'St. Stephen, First Martyr',
  'Ss. Innocentium': 'The Holy Innocents, Martyrs',
  'S. Joseph Sponsi B. Mariæ V.': 'St. Joseph, Spouse of the Blessed Virgin Mary',
  'S. Joseph Opificis': 'St. Joseph the Worker',
  'S. Mariæ Magdalenæ': 'St. Mary Magdalene',
  'S. Marthæ': 'St. Martha',
  'S. Monicæ': 'St. Monica',
  'S. Augustini Hipponensis': 'St. Augustine of Hippo',
  'S. Augustini': 'St. Augustine',
  'S. Ambrosii': 'St. Ambrose',
  'S. Hieronymi': 'St. Jerome',
  'S. Gregorii I': 'St. Gregory the Great, Pope',
  'S. Gregorii Nazianzeni': 'St. Gregory Nazianzen',
  'S. Basilius Magni': 'St. Basil the Great',
  'S. Thomæ de Aquino': 'St. Thomas Aquinas',
  'S. Bonaventuræ': 'St. Bonaventure',
  'S. Anselmi': 'St. Anselm',
  'S. Athanasii': 'St. Athanasius',
  'S. Cyrilli Hierosolymitani': 'St. Cyril of Jerusalem',
  'S. Irenæi': 'St. Irenaeus',
  'S. Polycarpi': 'St. Polycarp',
  'S. Ignatii Confessoris': 'St. Ignatius of Antioch',
  'S. Justini': 'St. Justin Martyr',
  'S. Francisci Assisiensis': 'St. Francis of Assisi',
  'S. Francisci Salesii': 'St. Francis de Sales',
  'S. Francisci Xaverii': 'St. Francis Xavier',
  'S. Theresiæ a Jesu Infante': 'St. Therese of the Child Jesus',
  'S. Teresiæ': 'St. Teresa of Avila',
  'S. Catharina Senensis': 'St. Catherine of Siena',
  'S. Bernardi': 'St. Bernard of Clairvaux',
  'S. Dominici': 'St. Dominic',
  'S. Norberti': 'St. Norbert',
  'S. Benedicti': 'St. Benedict',
  'S. Scholasticæ': 'St. Scholastica',
  'S. Claræ': 'St. Clare',
  'S. Antonii de Padua': 'St. Anthony of Padua',
  'S. Antonii': 'St. Anthony of Padua',
  'S. Francisci Borgiæ': 'St. Francis Borgia',
  'S. Aloisius Gonzagæ': 'St. Aloysius Gonzaga',
  'S. Aloisius': 'St. Aloysius Gonzaga',
  'S. Stanislai': 'St. Stanislaus',
  'S. Bonifatii': 'St. Boniface',
  'S. Cyrilli et Methodii': 'Sts. Cyril and Methodius',
  'S. Patricii': 'St. Patrick',
  'S. Georgii': 'St. George',
  'S. Marki': 'St. Mark',
  'S. Pii V': 'St. Pius V, Pope',
  'S. Pii X': 'St. Pius X, Pope',
  'S. Pii I': 'St. Pius I, Pope',
  'S. Joannis Baptistæ de la Salle': 'St. John Baptist de La Salle',
  'S. Joannis Bosco': 'St. John Bosco',
  'S. Joannis Mariæ Vianney': 'St. John Mary Vianney (Curé of Ars)',
  'S. Joannis a Cruce': 'St. John of the Cross',
  'S. Joannis Chrysostomi': 'St. John Chrysostom',
  'S. Joannis Damasceni': 'St. John Damascene',
  'S. Camilli de Lellis': 'St. Camillus de Lellis',
  'S. Vincentii a Paulo': 'St. Vincent de Paul',
  'S. Caroli': 'St. Charles Borromeo',
  'S. Roberti Bellarmino': 'St. Robert Bellarmine',
  'S. Petri Canisii': 'St. Peter Canisius',
  'S. Petri Chrysologi': 'St. Peter Chrysologus',
  'S. Petri Damiani': 'St. Peter Damian',
  'S. Margaritæ Mariæ Alaquoque': 'St. Margaret Mary Alacoque',
  'S. Catharinæ': 'St. Catherine of Alexandria',
  'S. Luciæ': 'St. Lucy',
  'S. Agnetis': 'St. Agnes',
  'S. Agathæ': 'St. Agatha',
  'S. Cæciliæ': 'St. Cecilia',
  'S. Brigittæ': 'St. Bridget',
  'S. Hedwigis': 'St. Hedwig',
  'S. Elisabeth': 'St. Elizabeth of Hungary',
  'S. Martini': 'St. Martin of Tours',
  'S. Valentini': 'St. Valentine',
  'S. Blasii': 'St. Blaise',
  'S. Gabrielis': 'St. Gabriel',
  'S. Raphælis Archangeli': 'St. Raphael the Archangel',
  'S. Michælis Archangeli': 'St. Michael the Archangel',
  'Ss. Angelorum Custodum': 'Guardian Angels',
  'S. Silvestri': 'St. Sylvester I, Pope',
  'S. Martini I': 'St. Martin I, Pope',
  'S. Clementis I': 'St. Clement I, Pope',
  'S. Aniceti': 'St. Anicetus, Pope',
  'S. Evaristi': 'St. Evaristus, Pope',
  'S. Lini': 'St. Linus, Pope',
  'S. Callisti': 'St. Callistus I, Pope',
  'S. Damasi': 'St. Damasus I, Pope',
  'S. Telesphori': 'St. Telesphorus, Pope',
  'S. Soteris et Caji': 'Sts. Soter and Caius, Popes',
  'S. Zephirini': 'St. Zephyrinus, Pope',
  'S. Pontiani': 'St. Pontian, Pope',
  'S. Marcelli I': 'St. Marcellus I, Pope',
  'S. Marci I': 'St. Mark I, Pope',
  'S. Lucii I': 'St. Lucius I, Pope',
  'S. Silverii': 'St. Silverius, Pope',
  'S. Felicis': 'St. Felix',
  'S. Pii': 'St. Pius',

  // Ash Wednesday & Holy Week
  'Feria IV cinerum': 'Ash Wednesday',
  'Feria V in Cena Domini': 'Holy Thursday (Mass of the Lord\'s Supper)',
  'Feria VI in Passione et Morte Domini': 'Good Friday (Passion of the Lord)',
  'Sabbato sancto': 'Holy Saturday (Easter Vigil)',

  // Rogation / Ember days
  'Feria IV Quatuor Temporum Adventus': 'Ember Wednesday of Advent',
  'Feria VI Quatuor Temporum Adventus': 'Ember Friday of Advent',
  'Sabbato Quatuor Temporum Adventus': 'Ember Saturday of Advent',
  'Feria IV Quatuor Temporum Quadragesimae': 'Ember Wednesday of Lent',
  'Feria VI Quatuor Temporum Quadragesimae': 'Ember Friday of Lent',
  'Sabbato Quatuor Temporum Quadragesimae': 'Ember Saturday of Lent',
  'Feria IV Quatuor Temporum Pentecostes': 'Ember Wednesday of Pentecost',
  'Feria VI Quatuor Temporum Pentecostes': 'Ember Friday of Pentecost',
  'Sabbato Quatuor Temporum Pentecostes': 'Ember Saturday of Pentecost',
  'Feria IV Quatuor Temporum septembris': 'Ember Wednesday of September',
  'Feria VI Quatuor Temporum septembris': 'Ember Friday of September',
  'Sabbato Quatuor Temporum septembris': 'Ember Saturday of September',

  // Our Lady on Saturday
  'S. Maria in sabbato a Nativitate Domini usque ad Purificationem': 'Our Lady on Saturday (Christmas to Candlemas)',
  'S. Maria in sabbato a die 3 februari usque ad feriam IV Hebdomadae Sanctae': 'Our Lady on Saturday (after Candlemas)',
  'S. Maria in sabbato a festo SS. Trinitatis usque ad sabbatum ante dominicam I Adventus': 'Our Lady on Saturday (Ordinary Time)',
  'S. Maria in sabbato in tempore Paschali': 'Our Lady on Saturday (Easter Season)',

  'Ssm̃i Nominis Jesu': 'Most Holy Name of Jesus',
  'Ssm̃i. Nominis Mariæ': 'Most Holy Name of Mary',
};

// Generic Latin title translator for saints not in the explicit map
function translateLatinTitle(latin: string): string {
  if (LATIN_TRANSLATIONS[latin]) return LATIN_TRANSLATIONS[latin];

  let result = latin;

  // "S." prefix = Saint
  result = result.replace(/^S\.\s*/g, 'St. ');
  // "Ss." prefix = Saints
  result = result.replace(/^Ss\.\s*/g, 'Sts. ');

  // Common Latin saint name endings
  const nameReplacements: [RegExp, string][] = [
    [/Joannis/gi, 'John'],
    [/Petri/gi, 'Peter'],
    [/Pauli/gi, 'Paul'],
    [/Andreæ/gi, 'Andrew'],
    [/Jacobi/gi, 'James'],
    [/Thomæ/gi, 'Thomas'],
    [/Matthæi/gi, 'Matthew'],
    [/Matthiæ/gi, 'Matthias'],
    [/Marci/gi, 'Mark'],
    [/Lucæ/gi, 'Luke'],
    [/Bartholomæi/gi, 'Bartholomew'],
    [/Simonis/gi, 'Simon'],
    [/Judæ/gi, 'Jude'],
    [/Barnabæ/gi, 'Barnabas'],
    [/Stephani/gi, 'Stephen'],
    [/Josephi/gi, 'Joseph'],
    [/Joseph/gi, 'Joseph'],
    [/Mariæ/gi, 'Mary'],
    [/Mariæ Magdalenæ/gi, 'Mary Magdalene'],
    [/Marthæ/gi, 'Martha'],
    [/Monicæ/gi, 'Monica'],
    [/Augustini/gi, 'Augustine'],
    [/Ambrosii/gi, 'Ambrose'],
    [/Hieronymi/gi, 'Jerome'],
    [/Gregorii/gi, 'Gregory'],
    [/Basili/gi, 'Basil'],
    [/Thomæ de Aquino/gi, 'Thomas Aquinas'],
    [/Bonaventuræ/gi, 'Bonaventure'],
    [/Anselmi/gi, 'Anselm'],
    [/Athanasii/gi, 'Athanasius'],
    [/Irenæi/gi, 'Irenaeus'],
    [/Polycarpi/gi, 'Polycarp'],
    [/Ignatii/gi, 'Ignatius'],
    [/Justini/gi, 'Justin'],
    [/Francisci/gi, 'Francis'],
    [/Theresiæ/gi, 'Therese'],
    [/Teresiæ/gi, 'Teresa'],
    [/Catharinæ/gi, 'Catherine'],
    [/Bernardi/gi, 'Bernard'],
    [/Dominici/gi, 'Dominic'],
    [/Benedicti/gi, 'Benedict'],
    [/Scholasticæ/gi, 'Scholastica'],
    [/Claræ/gi, 'Clare'],
    [/Antonii/gi, 'Anthony'],
    [/Stanislai/gi, 'Stanislaus'],
    [/Bonifatii/gi, 'Boniface'],
    [/Patricii/gi, 'Patrick'],
    [/Georgii/gi, 'George'],
    [/Pii/gi, 'Pius'],
    [/Vincentii/gi, 'Vincent'],
    [/Caroli/gi, 'Charles'],
    [/Valentini/gi, 'Valentine'],
    [/Blasii/gi, 'Blaise'],
    [/Gabrielis/gi, 'Gabriel'],
    [/Raphælis/gi, 'Raphael'],
    [/Michælis/gi, 'Michael'],
    [/Luciæ/gi, 'Lucy'],
    [/Agnetis/gi, 'Agnes'],
    [/Agathæ/gi, 'Agatha'],
    [/Cæciliæ/gi, 'Cecilia'],
    [/Elisabeth/gi, 'Elizabeth'],
    [/Martini/gi, 'Martin'],
    [/Silvestri/gi, 'Sylvester'],
    [/Clementis/gi, 'Clement'],
    [/Laurentii/gi, 'Lawrence'],
    [/Vincentii/gi, 'Vincent'],
    [/Hedwigis/gi, 'Hedwig'],
    [/Brigittæ/gi, 'Bridget'],
    [/Margaretæ/gi, 'Margaret'],
    [/Aniceti/gi, 'Anicetus'],
    [/Evaristi/gi, 'Evaristus'],
    [/Lini/gi, 'Linus'],
    [/Callisti/gi, 'Callistus'],
    [/Damasi/gi, 'Damasus'],
    [/Telesphori/gi, 'Telesphorus'],
    [/Pontiani/gi, 'Pontian'],
    [/Marcelli/gi, 'Marcellus'],
    [/Lucii/gi, 'Lucius'],
    [/Silverii/gi, 'Silverius'],
    [/Felicis/gi, 'Felix'],
    [/Hilarionis/gi, 'Hilarion'],
    [/Hilarii/gi, 'Hilary'],
    [/Alexii/gi, 'Alexis'],
    [/Adriani/gi, 'Adrian'],
    [/Barbaræ/gi, 'Barbara'],
    [/Christophori/gi, 'Christopher'],
    [/Dorotheæ/gi, 'Dorothy'],
    [/Cyrilli/gi, 'Cyril'],
    [/Methodii/gi, 'Methodius'],
    [/Chrysostomi/gi, 'Chrysostom'],
    [/Damasceni/gi, 'Damascene'],
    [/Canisii/gi, 'Canisius'],
    [/Chrysologi/gi, 'Chrysologus'],
    [/Damiani/gi, 'Damian'],
    [/Bellarmino/gi, 'Bellarmine'],
    [/Bosco/gi, 'Bosco'],
    [/Vianney/gi, 'Vianney'],
    [/Crucis/gi, 'of the Cross'],
    [/Cruce/gi, 'of the Cross'],
    [/Salesii/gi, 'de Sales'],
    [/Xaverii/gi, 'Xavier'],
    [/Borgiæ/gi, 'Borgia'],
    [/Gonzagæ/gi, 'Gonzaga'],
    [/Claret/gi, 'Claret'],
    [/Cantuariae/gi, 'of Canterbury'],
    [/Villanova/gi, 'of Villanova'],
    [/Aquino/gi, 'Aquinas'],
    [/Padua/gi, 'of Padua'],
    [/Assisiensis/gi, 'of Assisi'],
    [/Hipponensis/gi, 'of Hippo'],
    [/Senensis/gi, 'of Siena'],
    [/Alexandrini/gi, 'of Alexandria'],
    [/Hierosolymitani/gi, 'of Jerusalem'],
    [/Nazianzeni/gi, 'of Nazianzus'],
    [/Thaumaturgi/gi, 'the Thaumaturge'],
    [/Barbadici/gi, 'Barbadico'],
    [/Justiniani/gi, 'Justinian'],
    [/Brundusio/gi, 'of Brindisi'],
    [/Emiliani/gi, 'Emiliani'],
    [/Cupertino/gi, 'of Cupertino'],
    [/Calasanctii/gi, 'Calasanctius'],
    [/Tolentino/gi, 'of Tolentino'],
    [/Lellis/gi, 'de Lellis'],
    [/Sigaringa/gi, 'of Sigmaringen'],
    [/Nonnati/gi, 'Nonnatus'],
    [/Peñafort/gi, 'de Peñafort'],
    [/Romualdi/gi, 'Romuald'],
    [/Sabbæ/gi, 'Saba'],
    [/Venantii/gi, 'Venantius'],
    [/Wenceslai/gi, 'Wenceslaus'],
    [/Casimiri/gi, 'Casimir'],
    [/Eduardi/gi, 'Edward'],
    [/Henrici/gi, 'Henry'],
    [/Hermenegildi/gi, 'Hermenegild'],
    [/Ludovici/gi, 'Louis'],
    [/Canuti/gi, 'Canute'],
    [/Liborii/gi, 'Liborius'],
    [/Mennæ/gi, 'Mennas'],
    [/Nicomedis/gi, 'Nicomedes'],
    [/Chrysogoni/gi, 'Chrysogonus'],
    [/Gorgonii/gi, 'Gorgonius'],
    [/Apollinaris/gi, 'Apollinaris'],
    [/Agapiti/gi, 'Agapitus'],
    [/Eusebii/gi, 'Eusebius'],
    [/Donati/gi, 'Donatus'],
    [/Emerentianæ/gi, 'Emerentiana'],
    [/Praxedis/gi, 'Praxedes'],
    [/Pudentianæ/gi, 'Pudentiana'],
    [/Christinæ/gi, 'Christina'],
    [/Bibianæ/gi, 'Bibiana'],
    [/Apolloniæ/gi, 'Apollonia'],
    [/Martinae/gi, 'Martina'],
    [/Scholasticæ/gi, 'Scholastica'],
    [/Franciscæ/gi, 'Frances'],
    [/Aloisius/gi, 'Aloysius'],
    [/Didaci/gi, 'Diego'],
    [/Gabrielis a Virgine Perdolente/gi, 'Gabriel of Our Lady of Sorrows'],
    [/Margaretæ Scotorum Reginae/gi, 'Margaret of Scotland'],
    [/Joannæ Franciscæ Frémiot de Chantal/gi, 'Jane Frances de Chantal'],
    [/Elisabeth Reginæ Portugaliæ/gi, 'Elizabeth of Portugal'],
    [/Stephani Regis Hungariæ/gi, 'Stephen of Hungary'],
    [/Gertrudis/gi, 'Gertrude'],
    [/Ephræm/gi, 'Ephraim'],
    [/Brunonis/gi, 'Bruno'],
    [/Gulielmi/gi, 'William'],
    [/Andreæ Avellini/gi, 'Andrew Avellino'],
    [/Andreæ Corsini/gi, 'Andrew Corsini'],
    [/Angelæ Mericiæ/gi, 'Angela Merici'],
    [/Bernardini Senensis/gi, 'Bernardine of Siena'],
    [/Joannis Cantii/gi, 'John of Kanty'],
    [/Joannis Leonardi/gi, 'John Leonard'],
    [/Joannis Eudes/gi, 'John Eudes'],
    [/Joannis a Capistrano/gi, 'John of Capistrano'],
    [/Julianæ de Falconeriis/gi, 'Juliana Falconieri'],
    [/Paulini/gi, 'Paulinus'],
    [/Petri Celestini/gi, 'Peter Celestine'],
    [/Petri Nolasci/gi, 'Peter Nolasco'],
    [/Petri de Alcantara/gi, 'Peter of Alcantara'],
    [/Petri Martyris/gi, 'Peter Martyr'],
    [/Petri Alexandrini/gi, 'Peter of Alexandria'],
    [/Raymundi/gi, 'Raymond'],
    [/Romualdi/gi, 'Romuald'],
    [/Sabina/gi, 'Sabina'],
    [/Cajetani/gi, 'Cajetan'],
    [/Hyacinthi/gi, 'Hyacinth'],
    [/Pantaleonis/gi, 'Panteleon'],
    [/Evaristi/gi, 'Evaristus'],
    [/Fidelis/gi, 'Fidelis'],
    [/Franciscæ Romanæ/gi, 'Frances of Rome'],
    [/Margaretæ Mariæ Alaquoque/gi, 'Margaret Mary Alacoque'],
    [/Catharina Senensis/gi, 'Catherine of Siena'],
    [/Rosæ Limanæ/gi, 'Rose of Lima'],
    [/Aloisius Gonzagæ/gi, 'Aloysius Gonzaga'],
    [/Cajetani/gi, 'Cajetan'],
    [/Camilli/gi, 'Camillus'],
    [/Henrici/gi, 'Henry'],
    [/Hedwigis/gi, 'Hedwig'],
    [/Margaretæ Scotorum/gi, 'Margaret of Scotland'],
    [/Joannis et Pauli/gi, 'John and Paul'],
    [/Joannis Baptistæ/gi, 'John the Baptist'],
    [/Joannis Baptistæ de la Salle/gi, 'John Baptist de La Salle'],
    [/Joannis Bosco/gi, 'John Bosco'],
    [/Joannis Cantii/gi, 'John of Kanty'],
    [/Joannis Chrysostomi/gi, 'John Chrysostom'],
    [/Joannis Damasceni/gi, 'John Damascene'],
    [/Joannis Eudes/gi, 'John Eudes'],
    [/Joannis Leonardi/gi, 'John Leonard'],
    [/Joannis Mariæ Vianney/gi, 'John Mary Vianney'],
    [/Joannis a Capistrano/gi, 'John of Capistrano'],
    [/Joannis a Cruce/gi, 'John of the Cross'],
    [/Joannæ/gi, 'Jane'],
    [/Josaphat/gi, 'Josaphat'],
    [/Justini/gi, 'Justin'],
    [/Laurentii/gi, 'Lawrence'],
    [/Laurentii Justiniani/gi, 'Lawrence Justinian'],
    [/Laurentii a Brundusio/gi, 'Lawrence of Brindisi'],
    [/Liborii/gi, 'Liborius'],
    [/Lini/gi, 'Linus'],
    [/Lucii I/gi, 'Lucius I'],
    [/Ludovici/gi, 'Louis'],
    [/Marcelli I/gi, 'Marcellus I'],
    [/Marci/gi, 'Mark'],
    [/Marci I/gi, 'Mark I'],
    [/Margaritæ/gi, 'Margaret'],
    [/Maria/gi, 'Mary'],
    [/Mariæ Magdalenæ/gi, 'Mary Magdalene'],
    [/Marthæ/gi, 'Martha'],
    [/Martini/gi, 'Martin'],
    [/Martini I/gi, 'Martin I'],
    [/Martinæ/gi, 'Martina'],
    [/Matthiæ/gi, 'Matthias'],
    [/Matthæi/gi, 'Matthew'],
    [/Mauri/gi, 'Maurus'],
    [/Melchiadis/gi, 'Melchiades'],
    [/Mennæ/gi, 'Mennas'],
    [/Monicæ/gi, 'Monica'],
    [/Nicolai/gi, 'Nicholas'],
    [/Nicomedis/gi, 'Nicomedes'],
    [/Norberti/gi, 'Norbert'],
    [/Pantaleonis/gi, 'Panteleon'],
    [/Patricii/gi, 'Patrick'],
    [/Pauli/gi, 'Paul'],
    [/Pauli a Cruce/gi, 'Paul of the Cross'],
    [/Paulini/gi, 'Paulinus'],
    [/Petri/gi, 'Peter'],
    [/Petri Alexandrini/gi, 'Peter of Alexandria'],
    [/Petri Canisii/gi, 'Peter Canisius'],
    [/Petri Celestini/gi, 'Peter Celestine'],
    [/Petri Chrysologi/gi, 'Peter Chrysologus'],
    [/Petri Damiani/gi, 'Peter Damian'],
    [/Petri Martyris/gi, 'Peter Martyr'],
    [/Petri Nolasci/gi, 'Peter Nolasco'],
    [/Petri de Alcantara/gi, 'Peter of Alcantara'],
    [/Pii I/gi, 'Pius I'],
    [/Pii V/gi, 'Pius V'],
    [/Pii X/gi, 'Pius X'],
    [/Polycarpi/gi, 'Polycarp'],
    [/Pontiani/gi, 'Pontian'],
    [/Praxedis/gi, 'Praxedes'],
    [/Pudentianæ/gi, 'Pudentiana'],
    [/Raphælis/gi, 'Raphael'],
    [/Raymundi/gi, 'Raymond'],
    [/Remigii/gi, 'Remigius'],
    [/Roberti/gi, 'Robert'],
    [/Romualdi/gi, 'Romuald'],
    [/Sabbæ/gi, 'Saba'],
    [/Sabina/gi, 'Sabina'],
    [/Scholasticæ/gi, 'Scholastica'],
    [/Silverii/gi, 'Silverius'],
    [/Silvesteri/gi, 'Sylvester'],
    [/Silvestri/gi, 'Sylvester'],
    [/Stanislai/gi, 'Stanislaus'],
    [/Stephani/gi, 'Stephen'],
    [/Stephani Regis Hungariæ/gi, 'Stephen of Hungary'],
    [/Telesphori/gi, 'Telesphorus'],
    [/Teresiæ/gi, 'Teresa'],
    [/Theresiæ/gi, 'Therese'],
    [/Theclæ/gi, 'Thecla'],
    [/Thomæ/gi, 'Thomas'],
    [/Thomæ de Aquino/gi, 'Thomas Aquinas'],
    [/Thomæ de Cantuariae/gi, 'Thomas of Canterbury'],
    [/Thomæ de Villanova/gi, 'Thomas of Villanova'],
    [/Timothei/gi, 'Timothy'],
    [/Titi/gi, 'Titus'],
    [/Ubaldi/gi, 'Ubald'],
    [/Valentini/gi, 'Valentine'],
    [/Venantii/gi, 'Venantius'],
    [/Wenceslai/gi, 'Wenceslaus'],
    [/Zephirini/gi, 'Zephyrinus'],
    [/Ægidii/gi, 'Aegidius (Giles)'],
  ];

  for (const [pattern, replacement] of nameReplacements) {
    result = result.replace(pattern, replacement);
  }

  // Clean up common Latin suffixes
  result = result.replace(/\bEpiscopi\b/g, 'Bishop');
  result = result.replace(/\bEpiscoporum\b/g, 'Bishops');
  result = result.replace(/\bMartyris\b/g, 'Martyr');
  result = result.replace(/\bMartyrum\b/g, 'Martyrs');
  result = result.replace(/\bConfessoris\b/g, 'Confessor');
  result = result.replace(/\bConfessorum\b/g, 'Confessors');
  result = result.replace(/\bVirginis\b/g, 'Virgin');
  result = result.replace(/\bVirginum\b/g, 'Virgins');
  result = result.replace(/\bAbbatis\b/g, 'Abbot');
  result = result.replace(/\bAbbatisse\b/g, 'Abbess');
  result = result.replace(/\bPapæ\b/g, 'Pope');
  result = result.replace(/\bApostoli\b/g, 'Apostle');
  result = result.replace(/\bApostolorum\b/g, 'Apostles');
  result = result.replace(/\bDoctoris\b/g, 'Doctor of the Church');
  result = result.replace(/\bEcclesiæ Doctoris\b/g, 'Doctor of the Church');
  result = result.replace(/\bRegis\b/g, 'King');
  result = result.replace(/\bReginæ\b/g, 'Queen');
  result = result.replace(/\bViduæ\b/g, 'Widow');
  result = result.replace(/\bDiaconi\b/g, 'Deacon');
  result = result.replace(/\bFestum\b/g, 'Feast of');
  result = result.replace(/\bIn festo\b/g, 'Feast of');
  result = result.replace(/\bIn Commemoratione\b/g, 'Commemoration of');
  result = result.replace(/\bIn Nativitate\b/g, 'Nativity of');
  result = result.replace(/\bIn Dedicatione\b/g, 'Dedication of');
  result = result.replace(/\bIn vigilia\b/g, 'Vigil of');
  result = result.replace(/\bBeatæ Mariæ Virginis\b/g, 'Blessed Virgin Mary');
  result = result.replace(/\bBeatæ\b/g, 'Blessed');
  result = result.replace(/\bSancti\b/g, 'St.');
  result = result.replace(/\bSanctæ\b/g, 'St.');
  result = result.replace(/\bDomini\b/g, 'of the Lord');
  result = result.replace(/\bDomini Nostri\b/g, 'of Our Lord');
  result = result.replace(/\bJesu Christi\b/g, 'Jesus Christ');
  result = result.replace(/\bJesu\b/g, 'Jesus');
  result = result.replace(/\bCordis\b/g, 'Heart of');
  result = result.replace(/\bCorporis\b/g, 'Body of');
  result = result.replace(/\bSanguinis\b/g, 'Blood of');
  result = result.replace(/\bTrinitatis\b/g, 'Trinity');
  result = result.replace(/\bPentecostes\b/g, 'Pentecost');
  result = result.replace(/\bPaschæ\b/g, 'Easter');
  result = result.replace(/\bPascha\b/g, 'Easter');
  result = result.replace(/\bAdventus\b/g, 'of Advent');
  result = result.replace(/\bQuadragesimæ\b/g, 'of Lent');
  result = result.replace(/\bPassionis\b/g, 'of the Passion');
  result = result.replace(/\bCinerum\b/g, 'of Ashes');
  result = result.replace(/\bCena\b/g, 'Supper');
  result = result.replace(/\bPassione\b/g, 'Passion');
  result = result.replace(/\bMorte\b/g, 'Death');
  result = result.replace(/\bOctava\b/g, 'Octave');
  result = result.replace(/\bOctavam\b/g, 'Octave of');
  result = result.replace(/\binfra octavam\b/g, 'within the Octave of');
  result = result.replace(/\bSanctæ Familiæ\b/g, 'Holy Family');
  result = result.replace(/\bApparitione\b/g, 'Apparition of');
  result = result.replace(/\bAnnuntiatione\b/g, 'Annunciation');
  result = result.replace(/\bVisitatione\b/g, 'Visitation');
  result = result.replace(/\bPresentatione\b/g, 'Presentation');
  result = result.replace(/\bAssumptione\b/g, 'Assumption');
  result = result.replace(/\bConceptione\b/g, 'Conception');
  result = result.replace(/\bPurificatione\b/g, 'Purification');
  result = result.replace(/\bTransfiguratione\b/g, 'Transfiguration');
  result = result.replace(/\bExaltatione\b/g, 'Exaltation');
  result = result.replace(/\bDedicatione\b/g, 'Dedication');
  result = result.replace(/\bCommemoratione\b/g, 'Commemoration');
  result = result.replace(/\bNativitate\b/g, 'Nativity');
  result = result.replace(/\bDecollatione\b/g, 'Beheading of');
  result = result.replace(/\bImpressionis\b/g, 'Impression of');
  result = result.replace(/\bStigmatum\b/g, 'Stigmata');
  result = result.replace(/\bDolorum\b/g, 'Sorrows');
  result = result.replace(/\bCordis\b/g, 'Heart');
  result = result.replace(/\bBeatæ\b/g, 'Blessed');
  result = result.replace(/\bVirginis a Mercede\b/g, 'Virgin of Mercy');
  result = result.replace(/\bVirginis a Rosario\b/g, 'Virgin of the Rosary');
  result = result.replace(/\bVirginis de Monte Carmelo\b/g, 'Virgin of Mount Carmel');
  result = result.replace(/\bAngelorum Custodum\b/g, 'Guardian Angels');
  result = result.replace(/\bOmnium Sanctorum\b/g, 'All Saints');
  result = result.replace(/\bFidelium Defunctorum\b/g, 'Faithful Departed');
  result = result.replace(/\bQuatuor Temporum\b/g, 'Ember Days');
  result = result.replace(/\bseptembris\b/g, 'of September');
  result = result.replace(/\bHebdomadae Sanctae\b/g, 'Holy Week');
  result = result.replace(/\bSancto\b/g, 'Holy');
  result = result.replace(/\bNominis\b/g, 'Name of');
  result = result.replace(/\bNativitate Domini usque ad Purificationem\b/g, 'Nativity to Purification');
  result = result.replace(/\busque ad\b/g, 'to');
  result = result.replace(/\ba die\b/g, 'from');
  result = result.replace(/\bferiam IV\b/g, 'Wednesday');
  result = result.replace(/\bante dominicam\b/g, 'before Sunday');
  result = result.replace(/\bsabbatum\b/g, 'Saturday');
  result = result.replace(/\btempore Paschali\b/g, 'Easter Season');
  result = result.replace(/\bfesto SS. Trinitatis\b/g, 'Solemnity of the Trinity');
  result = result.replace(/\bSsm̃i\b/g, 'Most Holy');
  result = result.replace(/\bSsm̃i.\b/g, 'Most Holy');
  result = result.replace(/\bD.N.I.C\b/g, 'Our Lord Jesus Christ');
  result = result.replace(/\bB. Mariæ V.\b/g, 'Blessed Virgin Mary');
  result = result.replace(/\bB. Mariæ Virg.\b/g, 'Blessed Virgin Mary');
  result = result.replace(/\bApp\b/g, 'Apostles');
  result = result.replace(/\bEp\b/g, 'Bishop');
  result = result.replace(/\bMm\b/g, 'Martyrs');
  result = result.replace(/\bVv\b/g, 'Virgins');
  result = result.replace(/\bConf\b/g, 'Confessor');
  result = result.replace(/\bMart\b/g, 'Martyr');
  result = result.replace(/\bVirg\b/g, 'Virgin');
  result = result.replace(/\bac\b/g, 'and');
  result = result.replace(/\batque\b/g, 'and');
  result = result.replace(/\bet\b/g, 'and');
  result = result.replace(/\bSociorum\b/g, 'and Companions');
  result = result.replace(/\bSociarum\b/g, 'and Companions');
  result = result.replace(/\bFiliorum\b/g, 'Sons');
  result = result.replace(/\bFratrum\b/g, 'Brothers');
  result = result.replace(/\bFundat\b/g, 'Founders');
  result = result.replace(/\bOrd\b/g, 'Order');
  result = result.replace(/\bServorum\b/g, 'Servants');
  result = result.replace(/\bduodecim\b/g, 'Twelve');
  result = result.replace(/\bSeptem\b/g, 'Seven');
  result = result.replace(/\bQuadraginta\b/g, 'Forty');
  result = result.replace(/\bIn albis\b/g, 'in White');
  result = result.replace(/\bResurrectionis\b/g, 'of the Resurrection');
  result = result.replace(/\bAscensionem\b/g, 'the Ascension');
  result = result.replace(/\bPentecosten\b/g, 'Pentecost');
  result = result.replace(/\bpost\b/g, 'after');
  result = result.replace(/\binfra\b/g, 'within');
  result = result.replace(/\bFeria\b/g, 'Feria');
  result = result.replace(/\bDominica\b/g, 'Sunday');
  result = result.replace(/\bSabbato\b/g, 'Saturday');
  result = result.replace(/\bAdventus\b/g, 'of Advent');
  result = result.replace(/\bQuadragesimæ\b/g, 'of Lent');
  result = result.replace(/\bPassionis\b/g, 'of the Passion');
  result = result.replace(/\bseu\b/g, 'or');
  result = result.replace(/\bin Palmis\b/g, 'of Palms');
  result = result.replace(/\bCinerum\b/g, 'of Ashes');
  result = result.replace(/\bCena Domini\b/g, 'the Lord\'s Supper');
  result = result.replace(/\bPassione et Morte Domini\b/g, 'the Passion and Death of the Lord');
  result = result.replace(/\bsancto\b/g, 'Holy');

  // Clean up double spaces and odd spacing
  result = result.replace(/\s+/g, ' ').trim();
  // Fix capitalization after replacements
  result = result.replace(/\bSt\. ([a-z])/g, (_, c) => `St. ${c.toUpperCase()}`);

  return result;
}

function getSeason(date: Date, dayInfo: any): LiturgicalSeason {
  const year = date.getFullYear();
  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate();
  const title = (dayInfo?.title || '').toLowerCase();

  // Advent: starts on the Sunday between Nov 27 and Dec 3, ends Dec 24
  // Approximate: Dec 1-24 is Advent (adjusting for actual start)
  // Use the calendar's own data: Dominica I Adventus marks the start
  // For simplicity, use date ranges
  const adventStart = getAdventStart(year);
  if ((month === 12 && day <= 24) || (month === 11 && date >= adventStart)) {
    if (date >= adventStart && date <= new Date(year, 11, 24)) {
      return 'Advent';
    }
  }

  // Christmas: Dec 25 to Baptism of the Lord (Sunday after Epiphany, ~Jan 13)
  if ((month === 12 && day >= 25) || (month === 1 && day <= 13)) {
    return 'Christmas';
  }

  // Lent: Ash Wednesday to Holy Saturday
  const easter = getEasterDate(year);
  const ashWednesday = new Date(easter);
  ashWednesday.setDate(easter.getDate() - 46);
  const holySaturday = new Date(easter);
  holySaturday.setDate(easter.getDate() - 1);
  if (date >= ashWednesday && date <= holySaturday) {
    return 'Lent';
  }

  // Easter: Easter Sunday to Pentecost (50 days)
  const pentecost = new Date(easter);
  pentecost.setDate(easter.getDate() + 49);
  if (date >= easter && date <= pentecost) {
    return 'Easter';
  }

  // Check by title for more precise detection
  if (title.includes('adventus')) return 'Advent';
  if (title.includes('quadragesima') || title.includes('passionis') || title.includes('cinerum') || title.includes('cena domini') || title.includes('passione')) return 'Lent';
  if (title.includes('pascha') || title.includes('resurrectionis') || title.includes('pentecostes') || title.includes('ascensione')) return 'Easter';
  if (title.includes('nativitate domini') || title.includes('epiphania') || title.includes('octava nativitatis')) return 'Christmas';

  return 'Ordinary Time';
}

function getAdventStart(year: number): Date {
  // First Sunday of Advent: Sunday closest to Nov 30
  const nov30 = new Date(year, 10, 30);
  const dayOfWeek = nov30.getDay();
  // Sunday closest to Nov 30 (can be Nov 27 to Dec 3)
  // If Nov 30 is Sunday, Advent starts Nov 30
  // If Nov 30 is Monday, Advent starts Nov 27 (closest Sunday before)
  // If Nov 30 is Saturday, Advent starts Dec 3 (closest Sunday after)
  // Actually: Sunday closest to Nov 30, but must be Nov 27-Dec 3
  // The rule: Advent Sunday is the 4th Sunday before Christmas
  const christmas = new Date(year, 11, 25);
  const christmasDay = christmas.getDay();
  // 4th Sunday before Christmas
  let daysBack = christmasDay + 21; // 3 weeks + days to Sunday
  const adventStart = new Date(christmas);
  adventStart.setDate(christmas.getDate() - daysBack);
  return adventStart;
}

function getEasterDate(year: number): Date {
  // Gauss's algorithm for Easter Sunday
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function getSeasonColor(season: LiturgicalSeason): string {
  switch (season) {
    case 'Advent':
      return '#8B4513'; // Violet/Rose
    case 'Christmas':
      return '#C9A227'; // Gold/White
    case 'Lent':
      return '#6B2D5C'; // Violet
    case 'Easter':
      return '#D4AF37'; // Gold/White
    case 'Ordinary Time':
    default:
      return '#2D6A4F'; // Green
  }
}

function getLiturgicalClassLabel(liturgicalClass: number): string {
  switch (liturgicalClass) {
    case 1:
      return 'Solemnity / 1st Class';
    case 2:
      return 'Feast / 2nd Class';
    case 3:
      return 'Memorial / 3rd Class';
    case 4:
      return 'Optional Memorial / 4th Class';
    default:
      return 'Feria';
  }
}

export function getLiturgicalDay(date: Date): LiturgicalDayInfo | null {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const calendar = liturgicalCalendar(year);
  const monthData = calendar[month];
  if (!monthData) return null;
  const dayData = monthData[day];
  if (!dayData) {
    // No specific celebration - it's a feria
    const season = getSeason(date, null);
    return {
      date,
      title: 'Feria',
      englishTitle: getSeasonFeriaTitle(season, date),
      type: 'feria',
      liturgicalClass: 4,
      season,
      seasonColor: getSeasonColor(season),
      commemorations: [],
      isHolyDay: false,
      isSunday: date.getDay() === 0,
      isFeast: false,
      isMemorial: false,
      isOptionalMemorial: false,
      isFeria: true,
    };
  }

  const title = dayData.title || 'Feria';
  const englishTitle = translateLatinTitle(title);
  const season = getSeason(date, dayData);
  const isSunday = date.getDay() === 0;
  const isFeast = dayData.liturgicalClass <= 2;
  const isMemorial = dayData.liturgicalClass === 3;
  const isOptionalMemorial = dayData.liturgicalClass === 4 && dayData.type === 'festum';
  const isFeria = dayData.type === 'feria';

  const commemorations = (dayData.commemorations || []).map((c) => ({
    title: c.title || '',
    englishTitle: c.title ? translateLatinTitle(c.title) : '',
    type: c.type || '',
  }));

  return {
    date,
    title,
    englishTitle,
    type: dayData.type || 'feria',
    liturgicalClass: dayData.liturgicalClass,
    season,
    seasonColor: getSeasonColor(season),
    commemorations,
    isHolyDay: dayData.liturgicalClass === 1 && !isSunday,
    isSunday,
    isFeast,
    isMemorial,
    isOptionalMemorial,
    isFeria,
  };
}

function getSeasonFeriaTitle(season: LiturgicalSeason, date: Date): string {
  const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][date.getDay()];
  switch (season) {
    case 'Advent':
      return `${dayName} of Advent`;
    case 'Christmas':
      return `${dayName} of the Christmas Season`;
    case 'Lent':
      return `${dayName} of Lent`;
    case 'Easter':
      return `${dayName} of Easter`;
    case 'Ordinary Time':
    default:
      return `${dayName} of Ordinary Time`;
  }
}

export function getLiturgicalMonth(year: number, month: number): LiturgicalDayInfo[] {
  const daysInMonth = new Date(year, month, 0).getDate();
  const days: LiturgicalDayInfo[] = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const info = getLiturgicalDay(new Date(year, month - 1, d));
    if (info) days.push(info);
  }
  return days;
}

export function getCurrentSeason(date: Date): LiturgicalSeason {
  return getSeason(date, null);
}

export { getLiturgicalClassLabel };
