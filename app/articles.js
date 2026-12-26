// Keep the bodies out of the index bundle. Nuxt prerenders the links on the list.
const entries = import.meta.glob('./articles/*/meta.json', { eager: true, import: 'default' })
export const articles = Object.values(entries).sort((a, b) => b.date.localeCompare(a.date))
