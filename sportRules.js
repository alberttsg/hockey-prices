// Lo que distingue una carta de hockey de las de otros deportes (sportCheck.js)

// Sets solo de hockey, de cualquier año
const HOCKEY_SETS = /young guns|future watch|parkhurst|be a player|in the game|^itg|team canada|hockey|chl|tim hortons|o-pee-chee (platinum|premier|update)/i
// Marcas con cartas de varios deportes. Las demás de data/rules.json son de Upper Deck, que desde 2015 solo tiene
// licencia de la NHL
const MULTISPORT_SETS = /^(topps|bowman|panini|donruss|leaf|score|pinnacle|pacific|pro set|fleer|skybox|metal universe)/i
const UPPER_DECK_ONLY_HOCKEY = 2015
// Otras ediciones de esas marcas
const OTHER_EDITIONS = [' goodwin', ' university ', ' all american ', ' all time greats ', ' golf ', ' marvel ']

export default {
  words: [
    'hockey', 'nhl', 'ahl', 'pwhl', 'nhlpa', 'stanley cup', 'young guns', 'future watch', 'team canada', 'goalie', 'goaltender', 'usntdp',
    // Apodos que no usa ningún equipo de otro deporte (Panthers, Jets, Kings, Rangers... necesitan la ciudad)
    'maple leafs', 'canadiens', 'habs', 'boston bruins', 'sabres', 'red wings', 'blue jackets', 'islanders', 'flyers', 'penguins', 'blackhawks', 'golden knights', 'canucks', 'coyotes', 'whalers', 'nordiques',
    'north stars', 'kraken', 'edmonton oilers', 'colorado avalanche', 'florida panthers', 'tampa bay lightning', 'ottawa senators', 'carolina hurricanes', 'new jersey devils', 'nj devils', 'new york rangers', 'ny rangers',
    'washington capitals', 'dallas stars', 'minnesota wild', 'nashville predators', 'st louis blues', 'winnipeg jets', 'utah mammoth', 'utah hockey club', 'anaheim ducks', 'mighty ducks', 'calgary flames',
    'los angeles kings', 'la kings', 'san jose sharks', 'atlanta thrashers',
  ],
  otherWords: [
    'nfl', 'nba', 'wnba', 'mlb', 'milb', 'football', 'basketball', 'baseball', 'soccer', 'ufc', 'mma', 'wwe', 'wwf', 'wrestling', 'boxing', 'boxer', 'heavyweight', 'formula 1', 'f1', 'golf', 'pga', 'tennis', 'nascar', 'racing', 'ringside',
    'premier league', 'champions league', 'uefa', 'fifa', 'qb', 'quarterback', 'touchdown', 'heisman', 'super bowl', 'gridiron', 'nba hoops', 'panini hoops', 'court kings', 'bowman university', 'bowman u', 'home run', 'pitcher', 'world series',
    'bills', 'chiefs', 'cowboys', 'eagles', 'packers', 'steelers', 'ravens', 'bengals', 'texans', 'colts', 'titans', 'jaguars', 'broncos', 'raiders', 'chargers', 'dolphins', 'patriots', 'lions', 'bears', 'vikings',
    'saints', 'falcons', 'buccaneers', 'seahawks', '49ers', 'commanders', 'redskins', 'carolina panthers', 'new york jets', 'cleveland browns', 'los angeles rams', 'la rams',
    'lakers', 'celtics', 'warriors', 'knicks', 'bulls', 'bucks', 'spurs', 'clippers', 'mavericks', 'nuggets', 'timberwolves', 'pelicans', 'grizzlies', 'trail blazers', '76ers', 'sixers', 'raptors', 'cavaliers',
    'pistons', 'pacers', 'hornets', 'wizards', 'miami heat', 'phoenix suns', 'orlando magic', 'utah jazz', 'brooklyn nets', 'atlanta hawks', 'houston rockets', 'sacramento kings',
    'yankees', 'red sox', 'dodgers', 'mets', 'cubs', 'white sox', 'braves', 'astros', 'phillies', 'padres', 'mariners', 'orioles', 'guardians', 'twins', 'brewers', 'royals', 'athletics', 'marlins', 'nationals',
    'diamondbacks', 'blue jays', 'expos', 'texas rangers', 'detroit tigers', 'san francisco giants',
  ],
  // Sin nada en el título: por el set y el año. shared: el nombre es también el de un jugador de otra liga
  isOwnCard: ({ set, year }, text, shared) => {
    if(!set || OTHER_EDITIONS.some(e => text.includes(e))) return false
    if(HOCKEY_SETS.test(set)) return true
    if(!MULTISPORT_SETS.test(set)) return shared ? year >= UPPER_DECK_ONLY_HOCKEY : year >= 1990 || /^o-pee-chee/i.test(set)
    // Topps antiguas: las de otros deportes son de nombres compartidos
    return !shared && /^topps/i.test(set) && year >= 1951 && year <= 1992
  },
}
