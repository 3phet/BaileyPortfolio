import { SiteContent } from './content.model';

/** Everything the site says and shows. Change words, films and photos here. */
export const CONTENT: SiteContent = {
  name: 'Bailey Lowe Summers',
  // Set to '' once the real films, photos and text are in.
  notice: 'Titles, stills, photographs and text are placeholders.',

  films: [
    {
      slug: 'one',
      title: 'Beautifully Disturbing',
      year: '2026',
      kind: 'Short film',
      length: '2:12',
      youtube: 'https://www.youtube.com/watch?v=FM3rBQdhSyY',
      still: 'stills/Beautiful.png',
      about:
        'Whether its beautiful or disturbing it counts either way.',
      credits: [
        { role: 'Director', name: 'Bailey Lowe' },
        { role: 'Editor', name: 'Bailey Lowe' },
      ],
    },
    {
      slug: 'two',
      title: 'Who are you?',
      year: '2025',
      kind: 'Short film',
      length: '1:00',
      youtube: 'https://www.youtube.com/watch?v=cohU6aHrTx8',
      still: 'stills/WhoAmI.png',
      about: 'I think you can tell a lot about a person through their room.',
      credits: [
        { role: 'Director', name: 'Bailey Lowe' },
        { role: 'Editor', name: 'Bailey Lowe' },
      ],
    },
    {
      slug: 'three',
      title: 'Watching the world move',
      year: 'Year',
      kind: 'Short film',
      length: '1:30',
      youtube: 'https://www.youtube.com/watch?v=U6XVT9r5tag',
      still: 'stills/WorldMove.png',
      about: 'How can I slow it down!',
      credits: [
        { role: 'Director', name: 'Bailey Lowe' },
        { role: 'Editor', name: 'Bailey Lowe' },
      ],
    },
    {
      slug: 'four',
      title: 'Too Late Already',
      year: '2025',
      kind: 'Short film',
      length: '1:05',
      youtube: 'https://www.youtube.com/watch?v=5hQc3TFODg4',
      still: 'stills/TooLateAlready.png',
      about: 'And on top of all that, its a Monday.',
      credits: [
        { role: 'Director', name: 'Bailey Lowe' },
        { role: 'Editor', name: 'Bailey Lowe' },
      ],
    },
    {
      slug: 'five',
      title: 'Concerts',
      year: '2024',
      kind: 'Documentary',
      length: '2:51',
      youtube: 'https://www.youtube.com/watch?v=bzEQVHRmtZA',
      still: 'stills/Concerts.png',
      about: 'Fangirl for life.',
      credits: [
        { role: 'Director', name: 'Bailey Lowe' },
        { role: 'Editor', name: 'Bailey Lowe' },
      ],
    }
  ],

  photos: [
    { src: 'photos/01.JPG', width: 900, height: 1200, caption: 'NYC 2025' },
    { src: 'photos/02.JPG', width: 1400, height: 934, caption: 'NYC 2025' },
    { src: 'photos/05.JPG', width: 1200, height: 1200, caption: 'NYC 2025' },
    { src: 'photos/07.JPG', width: 1400, height: 934, caption: 'NYC 2025' },
    { src: 'photos/03.JPG', width: 900, height: 1200, caption: 'NYC 2025' },
    { src: 'photos/04.JPG', width: 1400, height: 934, caption: 'NYC 2025' },
    { src: 'photos/06.JPG', width: 900, height: 1200, caption: 'NYC 2025' },
    { src: 'photos/08.JPG', width: 1400, height: 934, caption: 'NYC 2025' },
  ],

  about: {
    portrait: 'photos/06.jpg',
    portraitAlt: 'Bailey Lowe Portrait',
    heading: 'About me',
    paragraphs: [
      'Film Major at Western University, grauating May 2027. I use my voice to tell my personal stories of tackling life and death and everything in between.',
      'I am an aspiring filmmaker who is dedicated to crafting immaculate films through visual arts, creative stories, and collaboration. I enjoy creating and telling stories through filmmaking. I hope to one day be a director and work on sets filled with creative people.',
    ],
    contact: [
      { label: 'Email', text: 'baily_summers04@icloud.com' },
      { label: 'YouTube', text: 'https://www.youtube.com/@baileylowe04' },
      { label: 'Tiktok', text: '@.baileyssummers' },
      { label: 'Instagram', text: '@baileyssummers' },
    ],
  },

  // The look the site opens with.
  look: {"colour":"blueprint","lettering":"credits","films":"reel","photos":"wall"},
  // Set to false before the site goes public.
  showLookPanel: true,
};
