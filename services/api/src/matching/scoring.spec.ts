import { QuestionnaireDefinition } from '../questionnaire/questionnaire.types';
import { calculateCompatibility } from './scoring';

describe('calculateCompatibility', () => {
  it('scores matching single-choice answers as 100 and different answers as 0', () => {
    const definition: QuestionnaireDefinition = {
      sections: [{
        id: 'values',
        title: 'Valeurs',
        questions: [{
          id: 'respect',
          category: 'VALUES',
          label: 'Respect',
          type: 'SINGLE_CHOICE',
          required: true,
          options: [
            { label: 'Essentiel', value: 'YES' },
            { label: 'Secondaire', value: 'NO' },
          ],
        }],
      }],
    };

    expect(calculateCompatibility(definition, { respect: 'YES' }, { respect: 'YES' }, { VALUES: 100 })).toBe(100);
    expect(calculateCompatibility(definition, { respect: 'YES' }, { respect: 'NO' }, { VALUES: 100 })).toBe(0);
  });

  it('uses Jaccard similarity for multiple-choice answers', () => {
    const definition: QuestionnaireDefinition = {
      sections: [{
        id: 'interests',
        title: 'Intérêts',
        questions: [{
          id: 'music',
          category: 'INTERESTS',
          label: 'Genres musicaux',
          type: 'MULTIPLE_CHOICE',
          required: true,
          options: [
            { label: 'Afrobeat', value: 'AFROBEAT' },
            { label: 'Jazz', value: 'JAZZ' },
            { label: 'Makossa', value: 'MAKOSSA' },
          ],
        }],
      }],
    };

    expect(
      calculateCompatibility(
        definition,
        { music: ['AFROBEAT', 'JAZZ'] },
        { music: ['AFROBEAT', 'MAKOSSA'] },
        { INTERESTS: 100 },
      ),
    ).toBe(33);
  });

  it('measures scale proximity and ignores free text', () => {
    const definition: QuestionnaireDefinition = {
      sections: [{
        id: 'habits',
        title: 'Habitudes',
        questions: [
          {
            id: 'routine',
            category: 'HABITS',
            label: 'Routine',
            type: 'SCALE',
            required: true,
            min: 0,
            max: 10,
          },
          {
            id: 'free_text',
            category: 'HABITS',
            label: 'Expliquez',
            type: 'TEXT',
            required: false,
          },
        ],
      }],
    };

    expect(
      calculateCompatibility(definition, { routine: 2, free_text: 'A' }, { routine: 8, free_text: 'A' }, { HABITS: 100 }),
    ).toBe(40);
    expect(
      calculateCompatibility(
        { sections: [{ id: 'text', title: 'Texte', questions: [definition.sections[0].questions[1]] }] },
        { free_text: 'A' },
        { free_text: 'A' },
        { HABITS: 100 },
      ),
    ).toBeNull();
  });

  it('normalizes configured category weights across available answers', () => {
    const definition: QuestionnaireDefinition = {
      sections: [{
        id: 'mix',
        title: 'Mix',
        questions: [
          {
            id: 'value',
            category: 'VALUES',
            label: 'Valeur',
            type: 'BOOLEAN',
            required: true,
          },
          {
            id: 'habit',
            category: 'HABITS',
            label: 'Habitude',
            type: 'BOOLEAN',
            required: true,
          },
        ],
      }],
    };

    expect(
      calculateCompatibility(
        definition,
        { value: true, habit: true },
        { value: true, habit: false },
        { VALUES: 50, HABITS: 50 },
      ),
    ).toBe(50);
  });
});
