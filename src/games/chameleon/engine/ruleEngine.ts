export interface Rule {
  id: string;
  description: string;
  type: 'color' | 'shape' | 'position' | 'logic';
  difficulty: 'easy' | 'medium' | 'hard';
}

export class RuleEngine {
  private rules: Rule[] = [
    {
      id: 'color_red',
      description: 'Kırmızı renkli seçeneği işaretleyin',
      type: 'color',
      difficulty: 'easy',
    },
    {
      id: 'shape_circle',
      description: 'Yuvarlak şekli bulun',
      type: 'shape',
      difficulty: 'easy',
    },
    {
      id: 'position_top',
      description: 'En üstteki seçeneği seçin',
      type: 'position',
      difficulty: 'medium',
    },
    {
      id: 'logic_odd',
      description: 'Tek sayıyı bulun',
      type: 'logic',
      difficulty: 'hard',
    },
  ];

  getRandomRule(difficulty: 'easy' | 'medium' | 'hard'): Rule {
    const filteredRules = this.rules.filter(rule => rule.difficulty === difficulty);
    const randomIndex = Math.floor(Math.random() * filteredRules.length);
    return filteredRules[randomIndex];
  }

  getAllRules(): Rule[] {
    return this.rules;
  }

  getRulesByType(type: Rule['type']): Rule[] {
    return this.rules.filter(rule => rule.type === type);
  }
}
