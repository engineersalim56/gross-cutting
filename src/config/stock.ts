// Free-to-use Unsplash photos (Unsplash licence). They show the kind of crews and
// equipment used for grass cutting; they are not photos of our own jobs, so they are
// never used on the Projects page or described as our work.
const u = (id: string, w = 1000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const stock = {
  // workers in proper work wear with modern machines
  crewHiVis: u("1734303023491-db8037a21f09", 1800),
  crewPushMower: u("1779636489740-6077a4198be6", 1800),
  trimmerWorker: u("1779636489744-76eb81c44925"),
  mowerLawn: u("1458245201577-fc8a130b8829"),
  aerialField: u("1501520158826-76df880863a3"),
};
