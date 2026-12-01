import { Closing } from '@dhx/ui';

export default function NotFound() {
  return <Closing eyebrow="404" title="That page has left the building." cta={{ label: 'Shop all', href: '/collections/all/' }} />;
}
