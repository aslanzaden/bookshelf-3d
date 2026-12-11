/*
 * Covers of the Russian editions, shown straight from the publishers' and bookshops' own servers; no copies are kept here.
 * `color` was sampled from each cover, and paints the spine and boards of the open book.
 */
export type Publisher = 'ast' | 'eksmo' | 'phantom' | 'azbuka' | 'inostranka'
export type Cover = { publisher?: Publisher; color: string; small: string; large: string; page: string }

export const COVERS: Record<string, Cover> = {
  '1984': {
    publisher: 'ast', color: '#273e50',
    small: 'https://cdn.ast.ru/v2/ASE000000000866903/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000866903/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/1984-866903/',
  },
  jennie: {
    publisher: 'ast', color: '#feedba',
    small: 'https://cdn.ast.ru/v2/ASE000000000869211/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000869211/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/dzhenni-gerkhardt-869211/',
  },
  financier: {
    publisher: 'ast', color: '#ffeeba',
    small: 'https://cdn.ast.ru/v2/ASE000000000849996/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000849996/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/finansist-849996/',
  },
  titan: {
    publisher: 'ast', color: '#feedba',
    small: 'https://cdn.ast.ru/v2/ASE000000000839694/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000839694/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/titan-839694/',
  },
  tragedy: {
    publisher: 'ast', color: '#feedb9',
    small: 'https://cdn.ast.ru/v2/ASE000000000898888/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000898888/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/amerikanskaya-tragediya-898888/',
  },
  shadow: {
    publisher: 'ast', color: '#feeeba',
    small: 'https://cdn.ast.ru/v2/ASE000000000896559/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000896559/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/ten-vetra-896559/',
  },
  angel: {
    publisher: 'ast', color: '#feedba',
    small: 'https://cdn.ast.ru/v2/ASE000000000826713/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000826713/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/igra-angela-826713/',
  },
  prisoner: {
    publisher: 'ast', color: '#feedb9',
    small: 'https://cdn.ast.ru/v2/ASE000000000842665/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000842665/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/uznik-neba-842665/',
  },
  labyrinth: {
    publisher: 'ast', color: '#ffeeba',
    small: 'https://cdn.ast.ru/v2/ASE000000000854375/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000854375/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/labirint-prizrakov-854375/',
  },
  flies: {
    publisher: 'ast', color: '#fdeca7',
    small: 'https://cdn.ast.ru/v2/ASE000000000830184/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000830184/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/povelitel-mukh-830184/',
  },
  prince: {
    publisher: 'ast', color: '#025775',
    small: 'https://cdn.ast.ru/v2/ASE000000000886792/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000886792/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/malenkiy-prints-886792/',
  },
  citadel: {
    publisher: 'ast', color: '#feedb9',
    small: 'https://cdn.ast.ru/v2/ASE000000000869029/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000869029/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/tsitadel-869029/',
  },
  demian: {
    publisher: 'ast', color: '#b6b6b6',
    small: 'https://cdn.ast.ru/v2/ASE000000000872801/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000872801/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/demian-872801/',
  },
  solitude: {
    publisher: 'ast', color: '#f0e8db',
    small: 'https://cdn.ast.ru/v2/ASE000000000846692/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000846692/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/sto-let-odinochestva-846692/',
  },
  eden: {
    publisher: 'ast', color: '#012d4b',
    small: 'https://cdn.ast.ru/v2/ASE000000000881683/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000881683/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/k-vostoku-ot-edema-881683/',
  },
  thorn: {
    publisher: 'ast', color: '#f1e5d7',
    small: 'https://cdn.ast.ru/v2/ASE000000000863611/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000863611/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/poyushchie-v-ternovnike-863611/',
  },
  gone: {
    publisher: 'ast', color: '#ffedba',
    small: 'https://cdn.ast.ru/v2/ASE000000000892556/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000892556/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/unesennye-vetrom-t-1-892556/',
  },
  gone2: {
    publisher: 'ast', color: '#ffedba',
    small: 'https://cdn.ast.ru/v2/ASE000000000890168/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000890168/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/unesennye-vetrom-t-2-890168/',
  },
  bovary: {
    publisher: 'ast', color: '#feedb9',
    small: 'https://cdn.ast.ru/v2/ASE000000000827028/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000827028/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/gospozha-bovari-827028/',
  },
  gadfly: {
    publisher: 'ast', color: '#ffeeba',
    small: 'https://cdn.ast.ru/v2/ASE000000000863476/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000863476/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/ovod-863476/',
  },
  vendetta: {
    publisher: 'ast', color: '#f9ee9e',
    small: 'https://cdn.ast.ru/v2/ASE000000000861908/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000861908/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/vendetta-ili-istoriya-vsemi-zabytogo-861908/',
  },
  frankenstein: {
    publisher: 'ast', color: '#2b332f',
    small: 'https://cdn.ast.ru/v2/ASE000000000898035/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000898035/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/frankenshteyn-ili-sovremennyy-prometey-898035/',
  },
  karamazov: {
    publisher: 'ast', color: '#feedb9',
    small: 'https://cdn.ast.ru/v2/ASE000000000859821/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000859821/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/bratya-karamazovy-859821/',
  },
  yama: {
    publisher: 'ast', color: '#ffeeba',
    small: 'https://cdn.ast.ru/v2/ASE000000000879372/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000879372/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/yama-879372/',
  },
  bracelet: {
    publisher: 'ast', color: '#ffeeba',
    small: 'https://cdn.ast.ru/v2/ASE000000000872877/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000872877/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/granatovyy-braslet-872877/',
  },
  knight: {
    publisher: 'ast', color: '#efc879',
    small: 'https://cdn.ast.ru/v2/ASE000000000892510/COVER/cover1__w410.jpg',
    large: 'https://cdn.ast.ru/v2/ASE000000000892510/COVER/cover1__w600.jpg',
    page: 'https://ast.ru/book/vityaz-v-tigrovoy-shkure-892510/',
  },
  algernon: {
    publisher: 'eksmo', color: '#4d276a',
    small: 'https://cdn.eksmo.ru/v2/ITD000000001473450/COVER/cover1__w410.jpg',
    large: 'https://cdn.eksmo.ru/v2/ITD000000001473450/COVER/cover1__w600.jpg',
    page: 'https://eksmo.ru/book/tsvety-dlya-eldzhernona-ITD1473450/',
  },
  milligan: {
    publisher: 'eksmo', color: '#2e3947',
    small: 'https://cdn.eksmo.ru/v2/ITD000000001109537/COVER/cover1__w410.jpg',
    large: 'https://cdn.eksmo.ru/v2/ITD000000001109537/COVER/cover1__w600.jpg',
    page: 'https://eksmo.ru/book/tainstvennaya-istoriya-billi-milligana-ITD1109537/',
  },
  godfather: {
    publisher: 'eksmo', color: '#0d0e0d',
    small: 'https://cdn.eksmo.ru/v2/ITD000000001302936/COVER/cover1__w410.jpg',
    large: 'https://cdn.eksmo.ru/v2/ITD000000001302936/COVER/cover1__w600.jpg',
    page: 'https://eksmo.ru/book/krestnyy-otets-ITD1302936/',
  },
  sicilian: {
    publisher: 'eksmo', color: '#0f0f0d',
    small: 'https://cdn.eksmo.ru/v2/ITD000000000867034/COVER/cover1__w410.jpg',
    large: 'https://cdn.eksmo.ru/v2/ITD000000000867034/COVER/cover1__w600.jpg',
    page: 'https://eksmo.ru/book/sitsiliets-ITD867034/',
  },
  cuckoo: {
    publisher: 'eksmo', color: '#e93225',
    small: 'https://cdn.eksmo.ru/v2/ITD000000001309697/COVER/cover1__w410.jpg',
    large: 'https://cdn.eksmo.ru/v2/ITD000000001309697/COVER/cover1__w600.jpg',
    page: 'https://eksmo.ru/book/nad-gnezdom-kukukhi-ITD1309697/',
  },
  cafe: {
    publisher: 'eksmo', color: '#f2cd53',
    small: 'https://cdn.eksmo.ru/v2/ITD000000000859929/COVER/cover1__w410.jpg',
    large: 'https://cdn.eksmo.ru/v2/ITD000000000859929/COVER/cover1__w600.jpg',
    page: 'https://eksmo.ru/book/kafe-na-krayu-zemli-ITD859929/',
  },
  kite: {
    publisher: 'phantom', color: '#b0cece',
    small: 'https://phantom-press.ru/media/2023/10/large-9847.jpg',
    large: 'https://phantom-press.ru/media/2023/10/large-9847.jpg',
    page: 'https://phantom-press.ru/product/chosseyni-chaled_begushhij-za-vetrom/',
  },
  suns: {
    publisher: 'phantom', color: '#f68f25',
    small: 'https://phantom-press.ru/media/2023/10/large-9848.jpg',
    large: 'https://phantom-press.ru/media/2023/10/large-9848.jpg',
    page: 'https://phantom-press.ru/product/chosseyni-chaled_tysyacha-siyayushhih-solnts/',
  },
  mebefore: {
    publisher: 'inostranka', color: '#cdb48d',
    small: 'https://cdn.azbooka.ru/cv/w383/a9c36661-12b0-41c3-abc8-0e8d12e61446.jpg',
    large: 'https://cdn.azbooka.ru/cv/w1100/a9c36661-12b0-41c3-abc8-0e8d12e61446.jpg',
    page: 'https://azbooka.ru/books/do-vstrechi-s-toboy-aobu',
  },
  ibrahim: {
    publisher: 'azbuka', color: '#f1f3f5',
    small: 'https://cdn.azbooka.ru/cv/w383/37f9257e-7174-4cef-9213-ab52e955b4eb.jpg',
    large: 'https://cdn.azbooka.ru/cv/w1100/37f9257e-7174-4cef-9213-ab52e955b4eb.jpg',
    page: 'https://azbooka.ru/books/oskar-i-rozovaya-dama-mse-ibragim-i-tsvety-korana-deti-noya-vgmv',
  },
  christie: {
    publisher: 'eksmo', color: '#2188bd',
    small: 'https://content.img-gorod.ru/pim/products/images/c3/24/018f8c2b-cfe3-7212-aa87-de242edac324.jpg?width=410&height=640',
    large: 'https://content.img-gorod.ru/pim/products/images/c3/24/018f8c2b-cfe3-7212-aa87-de242edac324.jpg?width=800&height=1200',
    page: 'https://www.chitai-gorod.ru/product/desyat-negrityat-2898713',
  },
}
