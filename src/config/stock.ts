// Free-to-use Unsplash photos (Unsplash licence). They illustrate the kind of work
// and equipment involved. They are NOT photos of our own jobs and are labelled so.
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=80`;

export const stock = {
  trimmer: u("1689728318937-17d24bc0a65c"),
  mowerLawn: u("1458245201577-fc8a130b8829"),
  mowingPerson: u("1690068023694-053da714f95f"),
  residential: u("1779636489740-6077a4198be6"),
  pushMower: u("1590820292118-e256c3ac2676"),
  aerialField: u("1501520158826-76df880863a3"),
};
