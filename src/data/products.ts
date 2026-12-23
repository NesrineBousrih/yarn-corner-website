import type { Product, ProductCategory } from '../types/product';

/**
 * ============================================================
 *  PRODUCT CATALOGUE — edit names, prices, descriptions here
 * ============================================================
 *  - Prices are in Tunisian dinars (DT), e.g. 48.5 is shown as "48.500 DT".
 *  - Remove the `price` line to show "Price on request".
 *  - Every text is written in French, English and Arabic: { fr, en, ar }.
 *  - Image paths point to files inside the /public folder. Two photos or more
 *    show a small gallery. A color with its own `images` changes the photo.
 *  - To add a product, copy one block, change its values and give it a unique `id`.
 */

/** Order of the category filters and groups on the website. Labels are in src/i18n. */
export const categories: ProductCategory[] = ['clutches', 'bags', 'accessories', 'baby'];

const img = (path: string) => `/images/products/${path}`;

export const products: Product[] = [
  // ---------------- CLUTCHES ----------------
  {
    id: 'clutch',
    name: { fr: 'Pochette', en: 'Clutch', ar: 'حقيبة كلاتش' },
    category: 'clutches',
    description: {
      fr: "Une pochette au crochet à la forme douce et arrondie, ornée d'une petite plaque dorée. Disponible en six couleurs, avec ou sans bandoulière.",
      en: 'A crochet clutch with a soft, rounded shape and a little gold label. Available in six colors, with or without a shoulder strap.',
      ar: 'حقيبة كلاتش من الكروشيه بشكل ناعم مستدير وشارة ذهبية صغيرة. متوفرة بستة ألوان، مع حزام كتف أو بدونه.',
    },
    price: 48.5,
    colors: [
      { id: 'burgundy', name: { fr: 'Bordeaux', en: 'Burgundy', ar: 'عنابي' }, swatch: '#6E1F33', images: [img('clutch/burgundy/product.jpg')] },
      { id: 'gold', name: { fr: 'Doré', en: 'Gold', ar: 'ذهبي' }, swatch: '#B8973F', images: [img('clutch/gold/product.jpg'), img('clutch/gold/product-2.jpg')] },
      { id: 'green', name: { fr: 'Vert', en: 'Green', ar: 'أخضر' }, swatch: '#4F6B2C', images: [img('clutch/green/product.jpg'), img('clutch/green/product-2.jpg')] },
      { id: 'black', name: { fr: 'Noir', en: 'Black', ar: 'أسود' }, swatch: '#1E1C1E', images: [img('clutch/black/product.jpg')] },
      { id: 'pink', name: { fr: 'Rose', en: 'Pink', ar: 'وردي' }, swatch: '#C88E97', images: [img('clutch/pink/product.jpg')] },
      {
        id: 'brown',
        name: { fr: 'Marron', en: 'Brown', ar: 'بني' },
        swatch: '#5F3C33',
        // Landscape photo with the clutch right of center: keep it whole in narrow frames.
        images: [{ src: img('clutch/brown/product.jpg'), position: '57% center' }],
      },
    ],
    option: {
      label: { fr: 'Bandoulière', en: 'Shoulder strap', ar: 'حزام الكتف' },
      choices: [
        { id: 'no-strap', label: { fr: 'Sans bandoulière', en: 'Without strap', ar: 'بدون حزام' }, price: 48.5 },
        { id: 'with-strap', label: { fr: 'Avec bandoulière', en: 'With strap', ar: 'مع حزام' }, price: 50.5 },
      ],
    },
  },

  // ---------------- BAGS ----------------
  {
    id: 'fringe-bag',
    name: { fr: 'Sac à franges', en: 'Fringe Bag', ar: 'حقيبة بالشراشيب' },
    category: 'bags',
    description: {
      fr: "Un sac au crochet aux mailles en diagonale, avec de longues franges qui tombent de l'anse. Disponible en rouge brique, bleu ciel et noir.",
      en: 'A crochet bag with diagonal stitches and long fringes falling from the handle. Available in brick red, sky blue and black.',
      ar: 'حقيبة كروشيه بغرز مائلة وشراشيب طويلة تنسدل من المقبض. متوفرة بالأحمر القرميدي والأزرق السماوي والأسود.',
    },
    price: 37.9,
    // The first color is selected when the page opens.
    colors: [
      { id: 'brick-red', name: { fr: 'Rouge brique', en: 'Brick red', ar: 'أحمر قرميدي' }, swatch: '#94301F', images: [img('fringe-bag/brick-red/product.jpg')] },
      { id: 'sky-blue', name: { fr: 'Bleu ciel', en: 'Sky blue', ar: 'أزرق سماوي' }, swatch: '#3AA6C8', images: [img('fringe-bag/sky-blue/product.jpg')] },
      { id: 'black', name: { fr: 'Noir', en: 'Black', ar: 'أسود' }, swatch: '#1E1C1E', images: [img('fringe-bag/black/product.jpg')] },
    ],
  },
  {
    id: 'lemon-yellow-bag',
    name: { fr: 'Sac jaune citron', en: 'Lemon Yellow Bag', ar: 'حقيبة صفراء ليمونية' },
    category: 'bags',
    description: {
      fr: 'Un sac porté épaule au crochet, jaune citron tout doux, aux mailles bien rondes et à la longue anse, présenté avec un petit charm cerises au crochet.',
      en: 'A soft lemon-yellow crochet shoulder bag with plump stitches and a long handle, shown with a little crochet cherry charm.',
      ar: 'حقيبة كتف من الكروشيه بلون أصفر ليموني ناعم، بغرز ممتلئة ومقبض طويل، تظهر مع تعليقة كرز صغيرة من الكروشيه.',
    },
    price: 35.5,
    images: [img('lemon-yellow-bag/product.jpg'), img('lemon-yellow-bag/product-2.jpg')],
    colors: [{ id: 'lemon-yellow', name: { fr: 'Jaune citron', en: 'Lemon yellow', ar: 'أصفر ليموني' }, swatch: '#E6DB9A' }],
  },
  {
    id: 'brown-bag',
    name: { fr: 'Sac marron', en: 'Brown Bag', ar: 'حقيبة بنية' },
    category: 'bags',
    description: {
      fr: 'Un cabas au crochet marron foncé, en maille ajourée, avec deux anses et un charm étoile au crochet.',
      en: 'A dark brown crochet tote in an openwork stitch, with two handles and a crochet star charm.',
      ar: 'حقيبة كروشيه بنية داكنة بغرز مفرّغة، بمقبضين وتعليقة نجمة من الكروشيه.',
    },
    price: 32.9,
    images: [img('brown-bag/product.jpg')],
    colors: [{ id: 'brown', name: { fr: 'Marron', en: 'Brown', ar: 'بني' }, swatch: '#3B2620' }],
  },
  {
    id: 'brown-mini-bag',
    name: { fr: 'Mini sac marron', en: 'Brown Mini Bag', ar: 'حقيبة صغيرة بنية' },
    category: 'bags',
    description: {
      fr: 'Un petit sac à main au crochet marron chocolat, avec des anses tressées et un nœud de chaque côté. Disponible en deux formes : carrée ou ovale.',
      en: 'A little chocolate-brown crochet handbag with braided handles and a bow on each side. Available in two shapes: square or oval.',
      ar: 'حقيبة يد صغيرة من الكروشيه بلون بني شوكولاتة، بمقابض مضفّرة وفيونكة على كل جانب. متوفرة بشكلين: مربع أو بيضاوي.',
    },
    price: 50.5,
    images: [img('brown-mini-bag/product.jpg'), img('brown-mini-bag/product-2.jpg')],
    colors: [{ id: 'chocolate-brown', name: { fr: 'Marron chocolat', en: 'Chocolate brown', ar: 'بني شوكولاتة' }, swatch: '#4A2617' }],
    // Each shape has its own photos; picking a shape goes back to its first photo.
    option: {
      label: { fr: 'Forme', en: 'Shape', ar: 'الشكل' },
      choices: [
        {
          id: 'square',
          label: { fr: 'Carré', en: 'Square', ar: 'مربع' },
          price: 50.5,
          images: [img('brown-mini-bag/product.jpg'), img('brown-mini-bag/product-2.jpg')],
        },
        {
          id: 'oval',
          label: { fr: 'Ovale', en: 'Oval', ar: 'بيضاوي' },
          price: 50.5,
          images: [img('brown-mini-bag/oval/product.jpg'), img('brown-mini-bag/oval/product-2.jpg')],
        },
      ],
    },
  },
  {
    id: 'green-bag',
    name: { fr: 'Sac vert', en: 'Green Bag', ar: 'حقيبة خضراء' },
    category: 'bags',
    description: {
      fr: "Un sac à main au crochet vert vif, aux grosses mailles moelleuses, avec une anse courte ornée d'un nœud.",
      en: 'A bright green crochet handbag with chunky, plump stitches and a short handle finished with a bow.',
      ar: 'حقيبة يد من الكروشيه بلون أخضر زاهٍ، بغرز كبيرة ممتلئة ومقبض قصير تزيّنه فيونكة.',
    },
    price: 68.5,
    images: [
      img('green-bag/product.jpg'),
      img('green-bag/product-2.jpg'),
      img('green-bag/product-3.jpg'),
      // Photo 4 is a collage of three pictures: show it whole instead of cropping it.
      { src: img('green-bag/product-4.jpg'), fit: 'contain' },
    ],
    colors: [{ id: 'green', name: { fr: 'Vert', en: 'Green', ar: 'أخضر' }, swatch: '#7E9B25' }],
  },
  {
    id: 'blue-bag',
    name: { fr: 'Sac bleu roi', en: 'Royal Blue Bag', ar: 'حقيبة زرقاء ملكية' },
    category: 'bags',
    description: {
      fr: 'Un sac au crochet bleu roi, parsemé de petites perles, avec des anses découpées dans la maille.',
      en: 'A royal blue crochet bag scattered with little pearls, with handles worked right into the stitches.',
      ar: 'حقيبة كروشيه بالأزرق الملكي تزيّنها لآلئ صغيرة، بمقابض مدمجة في الغرز.',
    },
    price: 29.9,
    images: [img('blue-bag/product.jpg')],
    colors: [{ id: 'royal-blue', name: { fr: 'Bleu roi', en: 'Royal blue', ar: 'أزرق ملكي' }, swatch: '#2C3E9E' }],
  },
  {
    id: 'white-bag',
    name: { fr: 'Sac blanc', en: 'White Bag', ar: 'حقيبة بيضاء' },
    category: 'bags',
    description: {
      fr: "Un sac au crochet blanc aux formes arrondies et aux grosses mailles, avec un détail de chaîne dorée sur l'anse.",
      en: 'A rounded white crochet bag with chunky stitches and a gold chain detail on the handle.',
      ar: 'حقيبة كروشيه بيضاء بشكل مستدير وغرز كبيرة، مع تفصيلة سلسلة ذهبية على المقبض.',
    },
    // price not confirmed yet → "Price on request"
    images: [img('white-bag/product.jpg'), img('white-bag/product-2.jpg')], // 1 = bright light, 2 = darker
    colors: [{ id: 'white', name: { fr: 'Blanc', en: 'White', ar: 'أبيض' }, swatch: '#F4F2EE' }],
  },
  {
    id: 'burgundy-bag',
    name: { fr: 'Sac bordeaux', en: 'Burgundy Bag', ar: 'حقيبة عنابية' },
    category: 'bags',
    description: {
      fr: "Un panier au crochet bordeaux avec deux anses rondes noires, présenté avec un foulard noué à l'anse.",
      en: 'A burgundy crochet basket bag with two round black handles, shown with a scarf tied on the handle.',
      ar: 'حقيبة سلة من الكروشيه باللون العنابي بمقبضين دائريين أسودين، تظهر مع وشاح معقود على المقبض.',
    },
    price: 42.7,
    images: [img('burgundy-bag/product.jpg')],
    colors: [{ id: 'burgundy', name: { fr: 'Bordeaux', en: 'Burgundy', ar: 'عنابي' }, swatch: '#6E1F33' }],
  },

  // ---------------- ACCESSORIES ----------------
  {
    id: 'flower-belt',
    name: { fr: 'Ceinture fleurie', en: 'Flower Belt', ar: 'حزام الزهور' },
    category: 'accessories',
    description: {
      fr: 'Une ceinture de petites fleurs au crochet, en lilas, crème et rose, à glisser dans les passants.',
      en: 'A belt of little crochet flowers in lilac, cream and pink, to thread through your belt loops.',
      ar: 'حزام من زهور صغيرة بالكروشيه بألوان الليلكي والكريمي والوردي، يُمرَّر عبر حلقات الحزام.',
    },
    price: 15.7,
    images: [img('flower-belt/product.jpg')],
  },
  {
    id: 'wrist-cuffs',
    name: { fr: 'Manchettes au crochet', en: 'Crochet Wrist Cuffs', ar: 'أكمام كروشيه للمعصم' },
    category: 'accessories',
    description: {
      fr: 'Des manchettes en dentelle ajourée au crochet, aux bords festonnés, à porter aux poignets. Vendues par paire.',
      en: 'Openwork lace crochet cuffs with scalloped edges, worn on the wrists. Sold as a pair.',
      ar: 'أكمام دانتيل مفرّغة من الكروشيه بحواف مموّجة، تُلبس على المعصمين. تُباع كزوج.',
    },
    price: 23.5,
    images: [img('wrist-cuffs/product.jpg'), img('wrist-cuffs/product-2.jpg')],
    colors: [{ id: 'brown', name: { fr: 'Marron', en: 'Brown', ar: 'بني' }, swatch: '#4A2C22' }],
  },

  {
    id: 'keychain',
    name: { fr: 'Porte-clés au crochet', en: 'Crochet Keychain', ar: 'علاقة مفاتيح كروشيه' },
    category: 'accessories',
    description: {
      fr: 'De petits porte-clés au crochet, tout mignons, pour ajouter une touche de douceur à vos clés ou à votre sac. Cinq modèles au choix : cerise, fraise, pastèque, cœur ou fleur.',
      en: 'Sweet little crochet keychains to add a touch of charm to your keys or your bag. Choose from five designs: cherry, strawberry, watermelon, heart or flower.',
      ar: 'علاقات مفاتيح صغيرة ولطيفة من الكروشيه، تضيف لمسة رقيقة إلى مفاتيحك أو حقيبتك. اختر من خمسة أشكال: كرز، فراولة، بطيخ، قلب أو وردة.',
    },
    price: 7,
    images: [{ src: img('keychain/cherry/product.jpg'), position: 'center 40%' }],
    // Each design has its own photos; picking a design shows its first photo.
    option: {
      label: { fr: 'Modèle', en: 'Design', ar: 'الشكل' },
      choices: [
        {
          id: 'cherry',
          label: { fr: 'Cerise', en: 'Cherry', ar: 'كرز' },
          price: 7,
          // Slightly above center so the cherries and their leaves are clearly visible.
          images: [{ src: img('keychain/cherry/product.jpg'), position: 'center 40%' }],
        },
        {
          id: 'strawberry',
          label: { fr: 'Fraise', en: 'Strawberry', ar: 'فراولة' },
          price: 7,
          images: [img('keychain/strawberry/product.jpg')],
        },
        {
          id: 'watermelon',
          label: { fr: 'Pastèque', en: 'Watermelon', ar: 'بطيخ' },
          price: 7,
          // 1 = close-up cropped from the collage, 2 = the whole collage, shown uncropped.
          images: [img('keychain/watermelon/product.jpg'), { src: img('keychain/watermelon/product-2.jpg'), fit: 'contain' }],
        },
        {
          id: 'heart',
          label: { fr: 'Cœur', en: 'Heart', ar: 'قلب' },
          price: 7,
          // The hearts hang low in the photo: frame from the bottom so they are not cut.
          images: [{ src: img('keychain/heart/product.jpg'), position: 'center bottom' }],
        },
        {
          id: 'flower',
          label: { fr: 'Fleur', en: 'Flower', ar: 'وردة' },
          price: 7,
          images: [img('keychain/flower/product.jpg')],
        },
      ],
    },
  },

  // ---------------- BABY ----------------
  {
    id: 'baby-set',
    name: { fr: 'Set bébé', en: 'Baby Set', ar: 'طقم للمواليد' },
    category: 'baby',
    description: {
      fr: "Un ensemble rouge au crochet : un bonnet orné d'une fleur blanche, des moufles et des chaussons noués de petits nœuds blancs.",
      en: 'A red crochet set: a bonnet with a white flower, plus mittens and booties finished with little white bows.',
      ar: 'طقم كروشيه أحمر: قبعة تزيّنها وردة بيضاء، مع قفازين وحذاء صغير مزيّنة بفيونكات بيضاء صغيرة.',
    },
    price: 31.8,
    images: [img('baby-set/product.jpg')],
    colors: [
      {
        id: 'red',
        name: { fr: 'Rouge', en: 'Red', ar: 'أحمر' },
        swatch: '#B0151E',
        // The set fills the photo from top to bottom: frame slightly low so the booties stay whole.
        images: [{ src: img('baby-set/product.jpg'), position: 'center 60%' }],
      },
      {
        id: 'white',
        name: { fr: 'Blanc', en: 'White', ar: 'أبيض' },
        swatch: '#F6F3EE',
        price: 53.3,
        images: [{ src: img('baby-set/white/product.jpg'), position: 'center center' }],
        // A different set from the red one: no mittens in this one.
        description: {
          fr: "Un ensemble blanc au crochet : un bonnet à petites oreilles orné d'une fleur rouge, et des chaussons blancs assortis à bande rouge.",
          en: 'A white crochet set: a hat with little ears and a red flower, with matching white booties edged with a red stripe.',
          ar: 'طقم كروشيه أبيض: قبعة بأذنين صغيرتين تزيّنها وردة حمراء، مع حذاء صغير أبيض متناسق بشريط أحمر.',
        },
      },
    ],
  },
];
