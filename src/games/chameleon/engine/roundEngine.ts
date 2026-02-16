export interface Round {
  id: number;
  rule: string;
  options: string[];
  correctAnswer: string;
  timeLimit: number;
}

export class RoundEngine {
  private currentRound: number = 0;
  private rounds: Round[] = [];

  generateRounds(count: number, difficulty: 'easy' | 'medium' | 'hard'): Round[] {
    // Placeholder implementation
    this.rounds = Array.from({ length: count }, (_, index) => ({
      id: index + 1,
      rule: `Kural ${index + 1}`,
      options: ['Seçenek A', 'Seçenek B', 'Seçenek C', 'Seçenek D'],
      correctAnswer: 'Seçenek A',
      timeLimit: difficulty === 'easy' ? 60 : difficulty === 'medium' ? 45 : 30,
    }));
    
    return this.rounds;
  }

  getCurrentRound(): Round | null {
    return this.rounds[this.currentRound] || null;
  }

  nextRound(): boolean {
    if (this.currentRound < this.rounds.length - 1) {
      this.currentRound++;
      return true;
    }
    return false;
  }

  reset(): void {
    this.currentRound = 0;
  }
}
