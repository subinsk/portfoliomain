export const trackSkillSearch = (skills: string[]): void => {
  if (typeof window !== 'undefined') {
    const searches = JSON.parse(localStorage.getItem('skillSearches') || '{}');

    skills.forEach(skill => {
      searches[skill] = (searches[skill] || 0) + 1;
    });

    localStorage.setItem('skillSearches', JSON.stringify(searches));
  }
};

export const getPopularSkills = (limit = 5): string[] => {
  if (typeof window !== 'undefined') {
    const searches = JSON.parse(localStorage.getItem('skillSearches') || '{}');
    return Object.entries(searches)
      .sort(([, a], [, b]) => (b as number) - (a as number))
      .slice(0, limit)
      .map(([skill]) => skill);
  }
  return [];
};

export const getSkillSearchCount = (skill: string): number => {
  if (typeof window !== 'undefined') {
    const searches = JSON.parse(localStorage.getItem('skillSearches') || '{}');
    return searches[skill] || 0;
  }
  return 0;
};
