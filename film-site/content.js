// EVERYTHING THE SITE SAYS LIVES HERE. Change words, films and photos in this file only.
const CONTENT = {
  name: 'Elias',
  notice: 'Titles, stills, photographs and text are placeholders.',   // set to '' when the real ones are in

  // youtube: paste the film's normal YouTube link between the quotes.
  // still:   an image from the film. Leave it '' to use YouTube's own thumbnail.
  films: [
    { slug: 'one',   title: 'Untitled one',   year: 'Year', kind: 'Short film',  length: 'Length', youtube: '', still: 'stills/01.jpg', about: 'A few sentences about this film go here: what it follows, where it was shot, and why you made it.', credits: [['Director', 'Your name'], ['Camera', 'Name'], ['Sound', 'Name']] },
    { slug: 'two',   title: 'Untitled two',   year: 'Year', kind: 'Short film',  length: 'Length', youtube: '', still: 'stills/02.jpg', about: 'A few sentences about this film go here.', credits: [['Director', 'Your name']] },
    { slug: 'three', title: 'Untitled three', year: 'Year', kind: 'Documentary', length: 'Length', youtube: '', still: 'stills/03.jpg', about: 'A few sentences about this film go here.', credits: [['Director', 'Your name']] },
    { slug: 'four',  title: 'Untitled four',  year: 'Year', kind: 'Music video', length: 'Length', youtube: '', still: 'stills/04.jpg', about: 'A few sentences about this film go here.', credits: [['Director', 'Your name']] },
    { slug: 'five',  title: 'Untitled five',  year: 'Year', kind: 'Short film',  length: 'Length', youtube: '', still: 'stills/05.jpg', about: 'A few sentences about this film go here.', credits: [['Director', 'Your name']] },
    { slug: 'six',   title: 'Untitled six',   year: 'Year', kind: 'Experiment',  length: 'Length', youtube: '', still: 'stills/06.jpg', about: 'A few sentences about this film go here.', credits: [['Director', 'Your name']] },
  ],

  // w and h are the photo's size in pixels, so the page never jumps while photos load.
  photos: [
    { src: 'photos/01.jpg', w: 900,  h: 1200, caption: 'Ridge, placeholder' },
    { src: 'photos/02.jpg', w: 1400, h: 934,  caption: 'Still water, placeholder' },
    { src: 'photos/05.jpg', w: 1200, h: 1200, caption: 'Red sun, placeholder' },
    { src: 'photos/07.jpg', w: 1400, h: 934,  caption: 'Headlights, placeholder' },
    { src: 'photos/03.jpg', w: 900,  h: 1200, caption: 'Rooftops, placeholder' },
    { src: 'photos/04.jpg', w: 1400, h: 934,  caption: 'First snow, placeholder' },
    { src: 'photos/06.jpg', w: 900,  h: 1200, caption: 'Night shore, placeholder' },
    { src: 'photos/08.jpg', w: 1400, h: 934,  caption: 'Treeline, placeholder' },
  ],

  about: {
    portrait: 'photos/06.jpg',
    portraitAlt: 'Placeholder for a portrait',
    heading: 'About me',
    paragraphs: [
      'Your introduction goes here. Two or three sentences on who you are and the kind of films you make.',
      'A second paragraph can cover how you work, what you shoot on, or what you are making next.',
    ],
    contact: [['Email', 'Your email address'], ['YouTube', 'Your channel link'], ['Instagram', 'Your handle']],
  },

  // The look the site opens with. The panel's "Copy my choices" gives you these four words.
  look: { colour: 'velvet', lettering: 'credits', films: 'room', photos: 'wall' },
  showDirectPanel: true,   // set to false before the site goes public
};
