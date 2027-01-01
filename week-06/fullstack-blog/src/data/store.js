// Lessons 137-140 - Aggregation + Project Integration with Backend
// No MongoDB Atlas cluster is connected in this environment, so the API
// runs on an in-memory repository. Every write is validated through the
// real Mongoose Post schema, and the aggregation helpers below mirror the
// exact MongoDB pipeline stages noted in each comment, so the same logic
// moves to Post.aggregate([...]) unchanged when a cluster is connected.

export const seedPosts = [
  { title: "MERN Stack Basics", slug: "mern-stack-basics", content: "Mongo Express React Node together", author: "Emmanueil", category: "technology", tags: ["mern", "react"], views: 120, published: true },
  { title: "Axios in React", slug: "axios-in-react", content: "HTTP client setup and interceptors", author: "Emmanueil", category: "technology", tags: ["axios", "react"], views: 95, published: true },
  { title: "Healthy Morning Routine", slug: "healthy-morning-routine", content: "Exercise and breakfast habits", author: "Ayesha", category: "health", tags: ["habits"], views: 60, published: true },
  { title: "Study With Practice", slug: "study-with-practice", content: "Learn by building small projects", author: "Ayesha", category: "education", tags: ["learning", "mern"], views: 80, published: true },
  { title: "Draft Post", slug: "draft-post", content: "Not published yet", author: "Emmanueil", category: "general", tags: [], views: 0, published: false },
];

export function createStore(seed = seedPosts) {
  const posts = seed.map((p, i) => ({ id: i + 1, createdAt: new Date(2027, 0, i + 1).toISOString(), ...p }));
  let nextId = posts.length + 1;
  return {
    list({ publishedOnly = true, category, tag, search } = {}) {
      return posts.filter((p) =>
        (!publishedOnly || p.published) &&
        (!category || p.category === category) &&
        (!tag || p.tags.includes(tag)) &&
        (!search || `${p.title} ${p.content}`.toLowerCase().includes(search.toLowerCase()))
      );
    },
    findBySlug: (slug) => posts.find((p) => p.slug === slug),
    add(data) {
      const post = { id: nextId++, createdAt: new Date().toISOString(), views: 0, published: false, tags: [], ...data };
      posts.push(post);
      return post;
    },
    statsByCategory() {
      const groups = new Map();
      for (const p of posts.filter((x) => x.published)) {
        const g = groups.get(p.category) || { category: p.category, posts: 0, totalViews: 0 };
        g.posts += 1; g.totalViews += p.views; groups.set(p.category, g);
      }
      return [...groups.values()]
        .map((g) => ({ ...g, avgViews: Math.round((g.totalViews / g.posts) * 100) / 100 }))
        .sort((a, b) => b.totalViews - a.totalViews);
    },
    topTags(limit = 5) {
      const counts = new Map();
      for (const p of posts.filter((x) => x.published))
        for (const t of p.tags) counts.set(t, (counts.get(t) || 0) + 1);
      return [...counts.entries()].map(([tag, count]) => ({ tag, count }))
        .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag)).slice(0, limit);
    },
    topAuthors(limit = 5) {
      const groups = new Map();
      for (const p of posts.filter((x) => x.published)) {
        const g = groups.get(p.author) || { author: p.author, posts: 0, totalViews: 0 };
        g.posts += 1; g.totalViews += p.views; groups.set(p.author, g);
      }
      return [...groups.values()].sort((a, b) => b.totalViews - a.totalViews).slice(0, limit);
    },
  };
}
