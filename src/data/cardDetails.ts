export const occasions = [
  { id: 'thinking-of-you', label: 'Thinking of you' },
  { id: 'encouragement', label: 'Encouragement' },
  { id: 'sympathy', label: 'Sympathy & comfort' },
  { id: 'thank-you', label: 'Thank you' },
  { id: 'get-well', label: 'Get well' },
  { id: 'easter', label: 'Easter' },
  { id: 'christmas', label: 'Christmas' },
] as const;
export type Occasion = typeof occasions[number]['id'];
export const messages: Record<Occasion, { tone: string; text: string }[]> = {
  'thinking-of-you': [
    { tone: 'A simple hello', text: 'You came to mind today, and I wanted to send a little beauty your way. Thinking of you with love.' },
    { tone: 'Across the miles', text: 'Even when we are far apart, you are close in my thoughts. I look forward to the next time we can sit and talk.' },
    { tone: 'With faith', text: 'Keeping you in my prayers and sending love for the days ahead. May you find moments of peace in the everyday.' },
  ],
  encouragement: [
    { tone: 'A little courage', text: 'You do not have to have everything figured out today. One small step is enough, and I am cheering you on.' },
    { tone: 'Here for you', text: 'I know this season has asked a lot of you. I am here to listen, to lend a hand, or simply to sit beside you.' },
    { tone: 'With faith', text: 'Praying for strength for today and hope for tomorrow. May you feel God’s love around you as you take your next step.' },
  ],
  sympathy: [
    { tone: 'With love', text: 'I am so sorry for your loss. Holding you and your family close in my thoughts, with love and deepest sympathy.' },
    { tone: 'No need to reply', text: 'There are no perfect words for a time like this. Please know I am thinking of you. There is no need to reply; I just wanted you to feel cared for.' },
    { tone: 'With faith', text: 'Keeping you in my prayers as you grieve. May God’s peace and the love of those around you bring comfort, one day at a time.' },
  ],
  'thank-you': [
    { tone: 'For your kindness', text: 'Your kindness meant more than you know. Thank you for making time for me and for bringing so much warmth to my day.' },
    { tone: 'For being there', text: 'Thank you for being there when I needed someone. I will remember your generosity, your patience, and the way you made me feel understood.' },
    { tone: 'With faith', text: 'I thank God for the kindness you have shown me. Your care has been a blessing, and I am grateful for you.' },
  ],
  'get-well': [
    { tone: 'Gentle wishes', text: 'Thinking of you and wishing you rest, comfort, and gentle days ahead. Sending a little beauty to keep you company.' },
    { tone: 'An offer of help', text: 'I am thinking of you as you recover. If a meal, an errand, or a little company would help, I would love to be there.' },
    { tone: 'With faith', text: 'Keeping you in my prayers and asking for peace and strength for each day. You are loved and remembered.' },
  ],
  easter: [
    { tone: 'A hopeful greeting', text: 'Wishing you a peaceful Easter, filled with hope, love, and time with the people who matter most.' },
    { tone: 'To someone dear', text: 'Sending Easter love and warm thoughts your way. May this season bring you fresh hope and small joys to treasure.' },
    { tone: 'With faith', text: 'May the hope of the risen Christ bring peace to your heart this Easter and throughout the year. With love and every blessing.' },
  ],
  christmas: [
    { tone: 'Warm wishes', text: 'Wishing you a Christmas filled with peace, kindness, and the warmth of being loved. Thinking of you this season.' },
    { tone: 'Across the miles', text: 'Though we cannot be together this Christmas, you are very much in my heart. Sending love to you and your family.' },
    { tone: 'With faith', text: 'May the peace of Christ be with you this Christmas, and may His love bring light to the year ahead.' },
  ],
};
interface CardDetails {
  occasions: Occasion[];
  reflection: string;
  story?: { title: string; text: string; source: string; sourceLabel: string };
}
export const cardDetails: Record<string, CardDetails> = {
  card9: { occasions: ['encouragement', 'sympathy', 'thinking-of-you', 'easter'], reflection: 'An angel bends close to Christ beneath the trees. Against the deep shadows, the white wings and red robe draw the eye to a moment of companionship. Notice how the figures lean toward one another: the scene can invite a personal reflection on being present for someone in difficulty.' },
  card8: { occasions: ['thank-you', 'thinking-of-you', 'encouragement'], reflection: 'Follow the hands and faces around the table. The painting brings listening and hospitality into the same intimate space—a thoughtful starting point for a note of gratitude.', story: { title: 'A different side of Vermeer', text: 'Known for quiet domestic scenes, Vermeer also painted this large Biblical work early in his career, around 1654–1655. National Galleries of Scotland identifies it as his largest painting and his only known Biblical subject. The scene comes from Luke: Martha attends to the household while Mary sits listening to Christ. Strong contrasts of light and shade give the three figures a striking presence.', source: 'https://www.nationalgalleries.org/art-and-artists/5539/christ-house-martha-and-mary-about-1654-1656', sourceLabel: 'National Galleries of Scotland' } },
  card7: { occasions: ['thinking-of-you', 'sympathy', 'encouragement', 'easter'], reflection: 'The close framing leaves little to distract from Christ’s face. Warm browns and a lowered gaze give this portrait a quiet mood. Spend a moment with the expression before turning the card over to read its message of resurrection and life.' },
  assorted: { occasions: ['thinking-of-you', 'thank-you', 'encouragement', 'sympathy', 'easter', 'christmas', 'get-well'], reflection: 'This collection brings together intimate portraits and scenes with many figures. Compare the artists’ use of light, gesture, and color, then choose a design that feels right for the person receiving your note.' },
  card12: { occasions: ['easter', 'encouragement', 'thinking-of-you'], reflection: 'A pale drape and softly lit face stand out from the dark background. The direct gaze gives the image a sense of stillness and encounter. Pair it with your own words of hope, or let the verse printed on the back begin the conversation.' },
  card11: { occasions: ['easter', 'thank-you', 'thinking-of-you'], reflection: 'A shared table becomes the center of the scene. Notice the light around Christ and the different gestures of those nearby. The familiar act of gathering for a meal offers a gentle connection to hospitality, gratitude, and time spent together.' },
  card10: { occasions: ['thinking-of-you', 'encouragement', 'sympathy', 'easter'], reflection: 'Christ sits in prayer beneath a wide evening sky. The distant landscape and open space give the scene a contemplative mood. Notice the contrast between the still figure and the changing light in the clouds.' },
  card6: { occasions: ['easter', 'sympathy', 'encouragement'], reflection: 'The figures gather around a dark opening in the rock, while Christ’s light robe draws attention to his outstretched hand. Look at the different postures of the witnesses: the scene holds several responses to the same extraordinary moment.' },
  card5: { occasions: ['encouragement', 'thinking-of-you', 'sympathy'], reflection: 'Look at the hands, the tilt of the head, and the light across the face. The restrained colors keep attention on the figure’s presence.', story: { title: 'A portrait in quiet tones', text: 'The Hyde Collection dates Christ with Arms Folded to about 1657–1661. The oil painting shows Christ at half length, with one hand resting above the opposite sleeve. A dark brown robe and reddish garment give the picture its subdued palette. At roughly 43 by 35½ inches, the original is much larger than the intimate card reproduction.', source: 'https://emuseum.hydecollection.org/objects/50/christ-with-arms-folded', sourceLabel: 'The Hyde Collection' } },
  card4: { occasions: ['christmas', 'thinking-of-you', 'encouragement'], reflection: 'Light touches the forehead, cheek, and nose, while the surrounding browns soften the edges of the portrait. The close view invites attention to expression rather than setting. On the card’s back, Isaiah’s words offer another way to reflect on the image.' },
  card3: { occasions: ['get-well', 'encouragement', 'thank-you', 'thinking-of-you'], reflection: 'The central encounter takes place within a gathering of onlookers. Notice the reaching hands and the space between the two main figures. Their gestures can prompt a handwritten message about kindness, care, and being there for another person.' },
  card2: { occasions: ['encouragement', 'get-well', 'thank-you', 'thinking-of-you'], reflection: 'Try the full-screen viewer to explore the many faces and gestures. Follow the shift from fine, light lines to dense shadow across the scene.', story: { title: 'A whole chapter in one print', text: 'This work is also known as The Hundred Guilder Print. The Metropolitan Museum of Art dates it to 1648 and explains that Rembrandt brought together episodes from Matthew 19 in a single composition. Christ stands between a lightly worked area and deep shadows. Rembrandt kept revising the plate; traces of changes remain in the eyes, hands, and feet. The familiar title comes from an uncertain story about the artist buying back an impression for one hundred guilders.', source: 'https://www.metmuseum.org/art/collection/search/371732', sourceLabel: 'The Metropolitan Museum of Art' } },
  card1: { occasions: ['easter', 'encouragement', 'sympathy'], reflection: 'Follow the movement from the figures below toward the bright upper part of the scene. The rising arrangement of figures and light gives the composition its sense of ascent.', story: { title: 'One scene in a larger commission', text: 'Rembrandt painted The Ascension of Christ in 1636 as part of the Passion Cycle for Prince Frederik Hendrik of Orange. The Alte Pinakothek explains that the paintings were not made in the order of the Gospel events: work on the series extended across many years. Seen as part of that commission, this luminous upward movement becomes one moment in a larger narrative of Christ’s life.', source: 'https://www.sammlung.pinakothek.de/en/artwork/ma4dknEGrO', sourceLabel: 'Alte Pinakothek · Bavarian State Painting Collections' } },
};
