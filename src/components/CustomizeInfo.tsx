import { getChains, getCharms, getSiteSettings } from '@/lib/data';
import CustomizeStory from '@/components/home/CustomizeStory';

// Server wrapper: only fetches what this section needs (the old version re-fetched 4 unrelated queries).
export default async function CustomizeInfo() {
  const [chains, charms, settings] = await Promise.all([getChains(), getCharms(), getSiteSettings()]);
  return <CustomizeStory chains={chains} charms={charms} image={settings.customize_image ?? null} />;
}
