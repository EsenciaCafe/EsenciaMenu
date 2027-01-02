// The published entry is also editable in the menu admin. Saved data takes
// precedence, including an explicit removal or a temporarily hidden item.
export const chicken = Object.freeze({
  id: 'pollo-desmenuzado', name: 'Pollo desmenuzado', name_en: 'Shredded chicken',
  price: 3.50, order: 8, hidden: false
});

export function withToastExtra(sectionId, items) {
  if (sectionId !== 'extras-tostas') return items;
  const saved = items.find(item => item.id === chicken.id);
  if (saved) return saved.removed ? items.filter(item => item !== saved) : items;
  const matches = item => /^(?:pollo(?: desmenuzado)?|shredded chicken)$/i.test(String(item.name || '').trim());
  return items.some(matches) ? items : [...items, chicken];
}
