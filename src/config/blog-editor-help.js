'use strict';

// Field labels and help shown in Content Manager.
const visibility = 'Turn off to hide this section without deleting its content. Publish Page: Blog and rebuild the website to apply changes.';
const blockVisibility = 'Turn off to hide this whole block and its sticky-menu link. Content is kept. If all sections inside are hidden, turn off this block too. Publish Page: Blog and rebuild the website to apply changes.';
const posts = 'First create and publish the article in the Posts collection, then select it here. Edit the article itself in Posts.';
const conversations = 'First create and publish an entry in the Conversations collection, including its external URL and cover image, then select it here. The card opens that external URL.';
const signals = 'First create and publish an entry in the Signals collection, then select it here. Its source URL is the destination of the card.';
const visible = (description = visibility) => ({ label: 'Section visible', description });
const block = () => ({ label: 'Block visible', description: blockVisibility });

module.exports = {
  'api::book.book': {
    slug: { label: 'URL slug', description: 'This sets the book’s permanent page address. Keep it when publishing the review or changing the featured book.' },
    featuredIntro: { label: 'Featured intro', description: 'Short editorial introduction shown alongside the featured book on Explore.' },
    publicationDate: { label: 'Publication date' },
    publicationFormat: { label: 'Publication format', description: 'For example, Hardcover, Paperback, or Ebook.' },
    isbn: { label: 'ISBN' },
    publisherUrl: { label: 'Publisher or retailer URL', description: 'Used on the details page and by the archive card while the review is pending.' },
    reviewStatus: { label: 'Review status', description: 'Keep pending while drafting. Choose published and publish this book when the review is ready to read.' },
    review: { label: 'Review and commentary', description: 'Write the review here, with optional subheadings. Readers see this text when the review is published.' },
  },
  'sections.blog-intro': {
    title: { description: 'The main heading at the top of the blog. The intro always stays visible.' },
    description: { description: 'The introductory text below the main heading. Publish Page: Blog and rebuild the website to apply changes.' },
  },
  'sections.section-read': {
    visible: block(),
    featured: { label: 'Featured', description: 'Select one published article from Posts for the lead card. Use Section visible inside Featured to hide only that section.' },
    editorsPick: { label: "Editor's Picks", description: 'Choose exactly three published articles from Posts. Drag the entries to set their display order.' },
  },
  'sections.learn': {
    visible: block(),
    latestEssays: { label: 'Latest Essays', description: 'Manually select four published articles from Posts. This list does not automatically select the newest articles.' },
    byTheNumbers: { label: 'By the Numbers', description: 'Add up to three cards. Each card needs a domain, which sets its icon and label.' },
    researchNotes: { label: 'Research Notes', description: 'Select four published articles from Posts in Notes. Use the section toggle to keep this content for later.' },
  },
  'sections.blog-explore': {
    visible: block(),
    signals: { label: 'Signals', description: 'Publish each Signal with its quotation, then select the Signals here in display order.' },
    readersDesk: { label: 'Readers’ Desk', description: 'Choose the featured book for the last section of Explore.' },
  },
  'sections.readers-desk': {
    visible: visible(),
    featuredBook: { label: 'Featured book', description: 'Select one published entry from Books. When you change it, the previous book appears in past reviews if its review is published.' },
  },
  'sections.blog-watch': {
    visible: block(),
    conversations: { label: 'Conversations', description: conversations },
    senescence: { label: 'Senescence Series', description: 'Prepare a Signal, Posts and a Conversation in their collections first, then select them inside this section.' },
  },
  'sections.blog-quote': {
    visible: visible(),
    text: { description: 'Enter the main quote or editorial statement shown between blog blocks.' },
    description: { description: 'Enter the supporting text or attribution shown below the quote.' },
  },
  'sections.featured': {
    visible: visible(),
    featuredCaption: { label: 'Featured caption', description: 'The small label above the featured article, for example FEATURED.' },
    post: { description: posts },
  },
  'sections.editor-s-pick': {
    visible: visible(),
    title: { description: "The heading above the Editor's Picks cards." },
    post: { label: 'Posts', description: 'Create and publish articles in Posts first. Add exactly three entries, select one article in each, and drag entries to arrange the cards.' },
  },
  'sections.by-the-numbers': {
    visible: visible(),
    title: { description: 'The heading above the By the Numbers cards.' },
    cards: { label: 'Cards', description: 'Add up to three cards, in the order they should appear. Choose Biological, Digital, or Social for the icon.' },
  },
  'sections.by-the-numbers-card': {
    domain: { label: 'Domain icon', description: 'Choose the Biological, Digital, or Social icon.' },
    domainLabel: { label: 'Domain label', description: 'The text shown below the icon. If empty, the icon name is used.' },
    stat: { label: 'Number', description: 'The large number on the card, for example 150–300, 2.2 billion, or 1 in 6. It is shown in uppercase.' },
    caption: { description: 'The short line directly under the number.' },
    description: { description: 'The paragraph that explains the number.' },
    takeawayLabel: { label: 'Takeaway label', description: 'The bold label before the takeaway. The default is “The takeaway:”.' },
    takeaway: { label: 'Takeaway', description: 'The sentence shown after the bold takeaway label.' },
    source: { description: 'The citation, for example WHO guidelines, 2020. “Source:” is added on the website.' },
  },
  'sections.latest-essays': {
    visible: visible(),
    title: { description: 'The heading above the Latest Essays cards.' },
    post: { label: 'Posts', description: 'Create and publish articles in Posts first. Select exactly four articles and arrange them manually; newest articles are not added automatically.' },
  },
  'sections.research-notes': {
    visible: visible(),
    title: { description: 'The heading above Research Notes.' },
    notes: { description: 'Open Notes and select exactly four published articles from the Posts collection.' },
  },
  'sections.notes': {
    posts: { description: 'Create and publish articles in Posts first. Add exactly four entries and choose one article in each. Drag entries to set the order.' },
  },
  'sections.signals': {
    visible: visible(),
    title: { description: 'The heading above the Signals cards.' },
    signalWithQuotes: { label: 'Signal cards', description: 'Select a published Signal for each card. Edit the optional quote on the Signal itself. Drag entries to arrange them.' },
  },
  'sections.conversations': {
    visible: visible(),
    title: { description: 'The heading above the Conversations cards.' },
    featuredConversation: { label: 'Featured conversation', description: `${conversations} This is the large lead card. If empty, the first entry from the list is used.` },
    conversations: { description: `${conversations} Add entries and drag them into the desired order. Avoid repeating the featured entry unless intentional.` },
  },
  'sections.senescence-series': {
    visible: visible(),
    title: { description: 'The heading above the Senescence series.' },
    featuredSignal: { label: 'Featured signal', description: signals },
    post: { label: 'Posts', description: `${posts} The current layout displays up to two selected articles, in order.` },
    conversation: { description: conversations },
  },
  'shared.post': { post: { description: posts } },
  'shared.conversation': { conversation: { description: conversations } },
  'shared.signal': { signal: { description: signals } },
  'shared.signal-with-quote': {
    signal: { description: signals },
  },
  'api::signal.signal': {
    topic: { label: 'Signal topic', mainField: 'title', description: 'Choose Health & Longevity, Technology & the Future of Humanity, or Human Potential & Society.' },
    sourceName: { label: 'Source name', description: 'Enter the publication name, for example National Geographic.' },
    logo: { label: 'Source logo', description: 'Optional. Use a compact publication mark without the name.' },
    title: { label: 'Article title' },
    publishedDate: { label: 'Original publication date' },
    articleAuthor: { label: 'Article author', description: 'Enter the name of the person who wrote the original article.' },
    whyItMatters: { label: 'Why it matters', description: 'Add a short editorial explanation of why this article matters.' },
    sourceUrl: { label: 'Original article link', description: 'The title and arrow open this URL.' },
    quote: { label: 'Quotation and attribution', description: 'Publishing a quote here replaces the earlier quote attached to this card.' },
  },
  'shared.signal-quote': {
    quote: { label: 'Quotation', description: 'Paste the quotation without quotation marks.' },
    authorType: { label: 'Quoted person type', description: 'Select an existing author or enter the quoted person manually.' },
    author: { label: 'Quoted person', description: 'Select a published entry from Authors.' },
    customAuthorName: { label: 'Quoted person’s name' },
    customAuthorImage: { label: 'Portrait', description: 'Optional photograph of the quoted person.' },
    credentials: { label: 'Professional credentials', description: 'Enter the quoted person’s position and affiliation.' },
    initials: { label: 'Initials', description: 'Generate initials from the name (DS). Use this field for an editorial override.' },
  },
  'atoms.read-more': {
    link: { label: 'Button external link', description: 'Use this for an external URL. A selected page takes priority.' },
    page: { label: 'Page for button', mainField: 'name' },
  },
};
