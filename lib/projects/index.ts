import { audioMarketPlus } from './data/audio-market-plus'
import { cinemaClube } from './data/cinemaclube'
import { desenvolvimentoWeb } from './data/desenvolvimento-web'
import { dropboxManager } from './data/dropbox-manager'
import { laboratorio } from './data/laboratorio'
import { studioZileideRocha } from './data/studio-zileide-rocha'
import type { Project } from './types'

const assetPath = (path: string) => path.startsWith('/') && !path.startsWith('//') && !path.startsWith('/portfolio/') ? `/portfolio${path}` : path

/** Preserva a ordem e os estudos de caso; ajusta apenas caminhos de mídia locais. */
export const projects: Project[] = [
  dropboxManager,
  audioMarketPlus,
  desenvolvimentoWeb,
  laboratorio,
  studioZileideRocha,
  cinemaClube,
].map(project => ({
  ...project,
  coverImage: assetPath(project.coverImage),
  gallery: project.gallery.map(assetPath),
  caseStudy: project.caseStudy ? {
    ...project.caseStudy,
    media: project.caseStudy.media?.map(item => ({ ...item, src: assetPath(item.src) })),
  } : undefined,
}))

export * from './queries'
export * from './catalog'
export type * from './types'
