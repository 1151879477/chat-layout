
import { ChatType, ChatGroup } from './types';

export const MOCK_GROUPS: ChatGroup[] = [
  {
    id: 'g1',
    title: 'Recent Contacts',
    items: [
      {
        id: 'c1',
        type: ChatType.SINGLE,
        name: 'Alex Rivera',
        avatar: 'https://picsum.photos/seed/alex/100/100',
        lastMessage: 'Let\'s catch up later tonight.',
        status: 'online'
      },
      {
        id: 'c2',
        type: ChatType.SINGLE,
        name: 'Jordan Smith',
        avatar: 'https://picsum.photos/seed/jordan/100/100',
        lastMessage: 'The report is ready for review.',
        status: 'away'
      }
    ]
  },
  {
    id: 'g2',
    title: 'Teams & Channels',
    items: [
      {
        id: 't1',
        type: ChatType.GROUP,
        name: 'Design Synergy',
        avatar: 'https://picsum.photos/seed/design/100/100',
        lastMessage: 'Sarah: Love the new palette!'
      },
      {
        id: 't2',
        type: ChatType.GROUP,
        name: 'Dev Force One',
        avatar: 'https://picsum.photos/seed/dev/100/100',
        lastMessage: 'Mike: Merge request approved.'
      }
    ]
  },
  {
    id: 'g3',
    title: 'Interest Points',
    items: [
      {
        id: 'p1',
        type: ChatType.POI,
        name: 'Cyber Café Neo',
        avatar: 'https://picsum.photos/seed/cafe/100/100',
        description: 'Premium coffee with high-speed uplink.',
        location: 'Downtown, Sector 7',
        rating: 4.8
      },
      {
        id: 'p2',
        type: ChatType.POI,
        name: 'Zenith Park',
        avatar: 'https://picsum.photos/seed/park/100/100',
        description: 'Quiet green space in the city heart.',
        location: 'West End',
        rating: 4.5
      },
      {
        id: 'p3',
        type: ChatType.POI,
        name: 'Neon Gallery',
        avatar: 'https://picsum.photos/seed/gallery/100/100',
        description: 'Modern digital art installations.',
        location: 'Art District',
        rating: 4.9
      }
    ]
  }
];
