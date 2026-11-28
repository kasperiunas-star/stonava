/** Anchor ids of the landing page sections (language-neutral). */
export const SECTION_IDS = { about: 'about', services: 'services', work: 'work', process: 'process', contact: 'contact' } as const;

/** Fired by a service card CTA; the contact form preselects that type of work. */
export const SELECT_SERVICE_EVENT = 'stonava:select-service';
