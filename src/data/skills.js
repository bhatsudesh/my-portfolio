export const MAX_RATING = 5;

const skill = (name, rating) => ({ name, rating });

export const skillGroups = [
  {
    title: 'Frontend Development',
    skills: [
      skill('React', 5), skill('TypeScript', 4), skill('Redux', 5), skill('ReduxSaga', 4),
      skill('Squarespace', 4), skill('Adobe AEM', 4), skill('Tailwind CSS', 4),
    ],
  },
  {
    title: 'Backend Development',
    skills: [
      skill('Node.js', 5), skill('REST', 5), skill('Express', 4), skill('MongoDB', 4),
      skill('PostgreSQL', 4),
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      skill('AWS', 3), skill('Azure', 3), skill('CI/CD', 3),
    ],
  },
];
