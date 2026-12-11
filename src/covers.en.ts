import type { Cover } from './covers'

/*
 * English editions, shown from Open Library's cover service: [cover id, board colour, work id].
 * Cover id 0 means no real cover was found, so the book gets plain lettering.
 */
const EDITIONS: Record<string, [number, string, string]> = {
  '1984': [15196195, '#ac0808', 'OL1168083W'],
  prince: [12381932, '#2a3676', 'OL10263W'],
  gone: [14816962, '#ee710d', 'OL267933W'],
  bovary: [12328609, '#eaeac4', 'OL893707W'],
  karamazov: [15264381, '#08151b', 'OL45788704W'],
  citadel: [0, '#6b1f2e', 'OL10272W'],
  jennie: [14701878, '#8fa89b', 'OL100236W'],
  financier: [14634112, '#11100a', 'OL100237W'],
  titan: [12721559, '#09153a', 'OL100238W'],
  tragedy: [14868655, '#314950', 'OL100239W'],
  shadow: [10523500, '#ad744b', 'OL278437W'],
  angel: [10833211, '#13100d', 'OL15165640W'],
  prisoner: [10833372, '#b9b5af', 'OL16708051W'],
  labyrinth: [8567420, '#f9f8f4', 'OL17599106W'],
  algernon: [14805253, '#fdcb03', 'OL515754W'],
  milligan: [12400247, '#fdfcef', 'OL515765W'],
  flies: [14631402, '#6c8a90', 'OL455327W'],
  demian: [39860, '#fbd106', 'OL30457295W'],
  kite: [15277502, '#cfe9f4', 'OL5781992W'],
  suns: [8765432, '#f9ebb4', 'OL5782000W'],
  solitude: [10499988, '#cb1505', 'OL274505W'],
  cuckoo: [14817004, '#0265a6', 'OL2944469W'],
  christie: [15244938, '#131418', 'OL471565W'],
  ibrahim: [860115, '#050404', 'OL18264833W'],
  mebefore: [14852665, '#d2b38c', 'OL28353073W'],
  cafe: [6804460, '#6e3014', 'OL8412243W'],
  eden: [14813457, '#060b0c', 'OL23166W'],
  godfather: [14820176, '#21201e', 'OL1673205W'],
  sicilian: [14820202, '#020101', 'OL1673260W'],
  thorn: [11536028, '#f49009', 'OL1882556W'],
  gadfly: [2131588, '#0b0606', 'OL5533923W'],
  vendetta: [2751534, '#d88d32', 'OL1487944W'],
  frankenstein: [12513880, '#250c1a', 'OL450063W'],
  yama: [12622210, '#4e312f', 'OL8592998W'],
  bracelet: [2762225, '#4ccb02', 'OL8730389W'],
  knight: [1889599, '#e8ebd7', 'OL864640W'],
}

const picture = (id: number, size: 'M' | 'L') => (id ? `https://covers.openlibrary.org/b/id/${id}-${size}.jpg?default=false` : '')

export const ENGLISH_COVERS: Record<string, Cover> = Object.fromEntries(
  Object.entries(EDITIONS).map(([id, [cover, color, work]]) => [
    id,
    { color, small: picture(cover, 'M'), large: picture(cover, 'L'), page: `https://openlibrary.org/works/${work}` },
  ]),
)
