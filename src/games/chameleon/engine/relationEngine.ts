export interface Relation {
  from: string;
  to: string;
  type: 'implies' | 'opposite' | 'similar';
}

export class RelationEngine {
  private relations: Relation[] = [
    {
      from: 'color_red',
      to: 'danger',
      type: 'implies',
    },
    {
      from: 'color_blue',
      to: 'calm',
      type: 'implies',
    },
    {
      from: 'hot',
      to: 'cold',
      type: 'opposite',
    },
    {
      from: 'big',
      to: 'large',
      type: 'similar',
    },
  ];

  findRelations(concept: string): Relation[] {
    return this.relations.filter(
      relation => relation.from === concept || relation.to === concept
    );
  }

  areRelated(concept1: string, concept2: string): boolean {
    return this.relations.some(
      relation =>
        (relation.from === concept1 && relation.to === concept2) ||
        (relation.from === concept2 && relation.to === concept1)
    );
  }

  getRelationType(concept1: string, concept2: string): Relation['type'] | null {
    const relation = this.relations.find(
      rel =>
        (rel.from === concept1 && rel.to === concept2) ||
        (rel.from === concept2 && rel.to === concept1)
    );
    
    return relation ? relation.type : null;
  }

  addRelation(relation: Omit<Relation, 'type'> & { type?: Relation['type'] }): void {
    this.relations.push({
      ...relation,
      type: relation.type || 'implies',
    });
  }
}
