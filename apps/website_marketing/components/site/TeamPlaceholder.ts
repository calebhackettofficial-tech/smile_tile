import type { TeamMember } from './Team'
import type { RichBlock } from './TextFormatted'

/** Placeholder people for the about page's two Team modules (same counts and shape as the reference). */

const bio = (name: string, role: string): RichBlock[] => [
  { type: 'heading', level: 2, text: name },
  { type: 'paragraph', content: role },
  {
    type: 'paragraph',
    content:
      'Placeholder biography paragraph. It describes the background of this person, the companies and teams they led before, and the experience they bring to the role.',
  },
  {
    type: 'paragraph',
    content:
      'A second placeholder paragraph covers their education, board seats and the work they focus on today, so the overlay shows a realistic length of text.',
  },
]

const person = (name: string, role: string, withBio = true): TeamMember => ({
  name,
  role,
  portraitLabel: 'Portrait',
  ...(withBio ? { bio: bio(name, role), bioMediaLabel: 'Portrait' } : {}),
})

export const TEAM_LEADERSHIP_PLACEHOLDER: TeamMember[] = [
  person('Person Name One', 'Chief Executive Officer & Chair of the Board'),
  person('Person Name Two', 'Chief Financial Officer'),
  person('Person Name Three', 'Chief Operating Officer'),
  person('Person Name Four', 'Chief Technology Officer'),
  person('Person Name Five', 'Chief Legal & Policy Officer'),
  person('Person Name Six', 'Senior Vice President of Placeholder Operations', false),
  person('Person Name Seven', 'Senior Vice President of Project Engineering'),
  person(
    'Person Name Eight',
    'Executive Vice President of Investor Relations and Corporate Development'
  ),
  person('Person Name Nine', 'Executive Vice President of Strategic Communications'),
  person('Person Name Ten', 'Executive Vice President of Strategic Partnerships'),
  person('Person Name Eleven', 'Senior Vice President of Operations'),
]

export const TEAM_BOARD_PLACEHOLDER: TeamMember[] = [
  person('Person Name One', 'Chief Executive Officer & Chair of the Board'),
  person('Board Member Two', 'Director'),
  person('Board Member Three', 'Director'),
  person('Board Member Four', 'Director'),
  person('Board Member Five', 'Director'),
  person('Board Member Six', 'Director'),
  person('Board Member Seven', 'Director'),
  person('Board Member Eight', 'Director'),
]
