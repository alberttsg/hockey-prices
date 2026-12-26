// La búsqueda en la API es por nombre de jugador y muchas ventas llegan sin deporte. Si el nombre lo tiene también un
// jugador de MLB, NBA o NFL (data/shared-names.json), hace falta algo que diga que la carta es de hockey: que lo ponga
// la API, el título o un set que solo existe de hockey. Ante la duda se descarta

import { normalizeText } from './cardParser.js'

const WORDS = ['hockey', 'nhl', 'ahl', 'pwhl', 'stanley cup', 'young guns', 'future watch', 'team canada', 'goalie', 'nhlpa', 'usntdp']
// Apodos que no usa ningún equipo de otro deporte (Panthers, Jets, Kings, Oilers, Hurricanes... no valen solos)
const NICKNAMES = ['maple leafs', 'canadiens', 'habs', 'sabres', 'red wings', 'blue jackets', 'islanders', 'flyers', 'penguins', 'blackhawks', 'golden knights', 'canucks', 'coyotes', 'whalers', 'nordiques', 'north stars', 'kraken']

// Sets solo de hockey, de cualquier año
const HOCKEY_SETS = /young guns|future watch|parkhurst|be a player|in the game|^itg|team canada|hockey|chl|tim hortons|o-pee-chee (platinum|premier|update)/i
// Marcas con cartas de varios deportes. Las demás son de Upper Deck, que desde 2015 solo tiene licencia de la NHL
const MULTISPORT_SETS = /^(topps|bowman|panini|donruss|leaf|score|pinnacle|pacific|pro set)/i
const UPPER_DECK_ONLY_HOCKEY = 2015

export const createHockeyCheck = ({ sharedNames, teams }) => {
  const shared = new Set(sharedNames)
  const evidence = [...WORDS, ...NICKNAMES, ...new Set(Object.values(teams))].map(normalizeText)

  // sale: { title, sport } · card: lo que ha leído el parser
  return (sale, card) => {
    if(!shared.has(card.player) || sale.sport === 'Hockey') return true
    const text = normalizeText(sale.title)
    if(evidence.some(word => text.includes(word))) return true
    if(!card.set) return false
    return HOCKEY_SETS.test(card.set) || (!MULTISPORT_SETS.test(card.set) && card.year >= UPPER_DECK_ONLY_HOCKEY)
  }
}
