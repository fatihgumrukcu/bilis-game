export type PositionStep = {
  text: string
  itemId: string
  image: any
  targetIndex: number
}

export type PositionLevel = {
  id: number
  title: string
  gridRows: number
  gridCols: number
  initialItems: {
    index: number
    image: any
    id: string
  }[]
  steps: PositionStep[]
  inventory: {
    id: string
    image: any
  }[]
  difficulty: 'easy' | 'medium' | 'hard'
  timeLimit: number
  description: string
}

// Verify image loading
console.log('Position Game Images Loading:');
console.log('Elma:', require('@/assets/images/icons/elma.png'));
console.log('Gunes:', require('@/assets/images/icons/gunes.png'));
console.log('Ev:', require('@/assets/images/icons/ev.png'));
console.log('Cicek:', require('@/assets/images/icons/cicek.png'));

export const POSITION_LEVELS: PositionLevel[] = [
  {
    id: 1,
    title: "1. Temel Yönler",
    gridRows: 2,
    gridCols: 3,
    initialItems: [
      {
        index: 1,
        image: require('@/assets/images/icons/elma.png'),
        id: "a_elma",
      },
    ],
    steps: [
      {
        text: "Güneşi, elmanın sağına koy.",
        itemId: "sun",
        image: require('@/assets/images/icons/gunes.png'),
        targetIndex: 2,
      },
      {
        text: "Evi, elmanın altına koy.",
        itemId: "house",
        image: require('@/assets/images/icons/ev.png'),
        targetIndex: 4,
      },
      {
        text: "Çiçeği, elmanın soluna koy.",
        itemId: "flower",
        image: require('@/assets/images/icons/cicek.png'),
        targetIndex: 0,
      },
    ],
    inventory: [
      { id: "sun", image: require('@/assets/images/icons/gunes.png') },
      { id: "house", image: require('@/assets/images/icons/ev.png') },
      { id: "flower", image: require('@/assets/images/icons/cicek.png') },
    ],
    difficulty: 'easy',
    timeLimit: 60,
    description: "Temel yönleri öğrenme - sağ, sol, üst, alt",
  },

  {
    id: 2,
    title: "2. Çevreleme",
    gridRows: 3,
    gridCols: 3,
    initialItems: [
      {
        index: 4,
        image: require('@/assets/images/icons/agac.png'),
        id: "a_agac",
      },
    ],
    steps: [
      {
        text: "Kuşu, ağacın üstüne koy.",
        itemId: "bird",
        image: require('@/assets/images/icons/kus.png'),
        targetIndex: 1,
      },
      {
        text: "Köpeği, ağacın altına koy.",
        itemId: "dog",
        image: require('@/assets/images/icons/kopek.png'),
        targetIndex: 7,
      },
    ],
    inventory: [
      { id: "bird", image: require('@/assets/images/icons/kus.png') },
      { id: "dog", image: require('@/assets/images/icons/kopek.png') },
    ],
    difficulty: 'medium',
    timeLimit: 90,
    description: "Çevreleme kavramını öğrenme - üst, alt",
  },

  {
    id: 3,
    title: "3. Köşeler",
    gridRows: 3,
    gridCols: 3,
    initialItems: [
      {
        index: 4,
        image: require('@/assets/images/icons/kutu.png'),
        id: "a_kutu",
      },
    ],
    steps: [
      {
        text: "Yıldızı, kutunun sol üst köşesine koy.",
        itemId: "star",
        image: require('@/assets/images/icons/yildiz.png'),
        targetIndex: 0,
      },
      {
        text: "Pastayı, kutunun sağına koy.",
        itemId: "cake",
        image: require('@/assets/images/icons/pasta.png'),
        targetIndex: 5,
      },
    ],
    inventory: [
      { id: "star", image: require('@/assets/images/icons/yildiz.png') },
      { id: "cake", image: require('@/assets/images/icons/pasta.png') },
    ],
    difficulty: 'hard',
    timeLimit: 120,
    description: "Köşe kavramını öğrenme - sol üst, sağ",
  },
]
