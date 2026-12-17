import type { Schema, Struct } from '@strapi/strapi';

export interface AtomsAccordionRow extends Struct.ComponentSchema {
  collectionName: 'components_atoms_accordion_rows';
  info: {
    description: '';
    displayName: 'Accordion row';
  };
  attributes: {
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String;
    subtitle: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    title: Schema.Attribute.String;
  };
}

export interface AtomsAtomsIconText extends Struct.ComponentSchema {
  collectionName: 'components_atoms_atoms_icon_texts';
  info: {
    description: '';
    displayName: 'Icon/Text';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface AtomsBookTv extends Struct.ComponentSchema {
  collectionName: 'components_atoms_book_tvs';
  info: {
    description: '';
    displayName: 'Book/TV';
  };
  attributes: {
    category: Schema.Attribute.Enumeration<['TV', 'Book']>;
    description: Schema.Attribute.Text;
    link: Schema.Attribute.String & Schema.Attribute.Required;
    media: Schema.Attribute.Media<'images' | 'videos'>;
    title: Schema.Attribute.String;
  };
}

export interface AtomsFaq extends Struct.ComponentSchema {
  collectionName: 'components_atoms_faqs';
  info: {
    description: '';
    displayName: 'FAQ';
  };
  attributes: {
    answer: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    question: Schema.Attribute.String;
  };
}

export interface AtomsImageCkEditor extends Struct.ComponentSchema {
  collectionName: 'components_atoms_image_ck_editors';
  info: {
    description: '';
    displayName: 'Image/CKEditor';
  };
  attributes: {
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    image: Schema.Attribute.Media<'images'>;
    reverse: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface AtomsImageTitleContentButton extends Struct.ComponentSchema {
  collectionName: 'components_atoms_image_title_content_buttons';
  info: {
    description: '';
    displayName: 'Image/Title/Content/Button';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String;
    buttonLink: Schema.Attribute.String;
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    isVisible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    page: Schema.Attribute.Relation<'oneToOne', 'plugin::navigation.audience'>;
    title: Schema.Attribute.Text;
  };
}

export interface AtomsPeople extends Struct.ComponentSchema {
  collectionName: 'components_atoms_people';
  info: {
    description: '';
    displayName: 'People';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
    website: Schema.Attribute.String;
    websiteLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Website'>;
  };
}

export interface AtomsReadMore extends Struct.ComponentSchema {
  collectionName: 'components_atoms_read_mores';
  info: {
    description: '';
    displayName: 'Read more';
  };
  attributes: {
    link: Schema.Attribute.String;
    page: Schema.Attribute.Relation<'manyToOne', 'plugin::navigation.audience'>;
    title: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Learn More'>;
  };
}

export interface AtomsSocialMediaListItem extends Struct.ComponentSchema {
  collectionName: 'components_atoms_social_media_list_items';
  info: {
    displayName: 'Social Media List Item';
    icon: 'bulletList';
  };
  attributes: {
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AtomsTitleCkEditor extends Struct.ComponentSchema {
  collectionName: 'components_atoms_title_ck_editors';
  info: {
    description: '';
    displayName: 'Title/CKEditor';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    subtitle: Schema.Attribute.Text;
    textSize: Schema.Attribute.Enumeration<['small', 'default', 'large']> &
      Schema.Attribute.DefaultTo<'default'>;
    title: Schema.Attribute.Text;
  };
}

export interface AtomsTitleText extends Struct.ComponentSchema {
  collectionName: 'components_atoms_title_texts';
  info: {
    description: '';
    displayName: 'Title/Text';
  };
  attributes: {
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    title: Schema.Attribute.Text;
  };
}

export interface DecorationsBookInside extends Struct.ComponentSchema {
  collectionName: 'components_decorations_book_insides';
  info: {
    displayName: 'Book inside';
  };
  attributes: {
    items: Schema.Attribute.Component<'decorations.book-item', true>;
    title: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Take a look Inside the Book'>;
  };
}

export interface DecorationsBookItem extends Struct.ComponentSchema {
  collectionName: 'components_decorations_book_items';
  info: {
    displayName: 'Book Item';
  };
  attributes: {
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    media: Schema.Attribute.Media<'images' | 'videos'>;
    quote: Schema.Attribute.Component<'molecules.quote', false>;
    title: Schema.Attribute.Text;
  };
}

export interface DecorationsFourCircularBlocks extends Struct.ComponentSchema {
  collectionName: 'components_decorations_four_circular_blocks';
  info: {
    displayName: 'Four circular blocks';
  };
  attributes: {
    buttonGroup: Schema.Attribute.Component<'shared.button', true>;
    items: Schema.Attribute.Component<'decorations.mandala-item', true>;
  };
}

export interface DecorationsMandala extends Struct.ComponentSchema {
  collectionName: 'components_decorations_mandalas';
  info: {
    description: '';
    displayName: 'Mandala';
  };
  attributes: {
    buttonGroup: Schema.Attribute.Component<'shared.button', true>;
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    items: Schema.Attribute.Component<'decorations.mandala-item', true>;
    title: Schema.Attribute.Text;
  };
}

export interface DecorationsMandalaItem extends Struct.ComponentSchema {
  collectionName: 'components_decorations_mandala_items';
  info: {
    displayName: 'Mandala item';
  };
  attributes: {
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface DecorationsTextsOnLine extends Struct.ComponentSchema {
  collectionName: 'components_decorations_texts_on_lines';
  info: {
    description: '';
    displayName: 'Texts on line';
  };
  attributes: {
    items: Schema.Attribute.Component<'decorations.mandala-item', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
        },
        number
      >;
  };
}

export interface LiContentBallBlocks extends Struct.ComponentSchema {
  collectionName: 'components_li_content_ball_blocks';
  info: {
    displayName: 'Content/Ball/Blocks';
  };
  attributes: {
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface LiDynamicBlock extends Struct.ComponentSchema {
  collectionName: 'components_li_dynamic_blocks';
  info: {
    displayName: 'Dynamic Block';
  };
  attributes: {
    contentLeft: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    contentRight: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface LiImpactAndVision extends Struct.ComponentSchema {
  collectionName: 'components_li_impact_and_visions';
  info: {
    description: '';
    displayName: 'Impact and Vision';
  };
  attributes: {
    blockquote: Schema.Attribute.Component<'molecules.quote', false>;
    cards: Schema.Attribute.Component<'atoms.image-title-content-button', true>;
    headline: Schema.Attribute.Component<'atoms.title-ck-editor', false>;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface LiLiModel extends Struct.ComponentSchema {
  collectionName: 'components_li_li_models';
  info: {
    description: '';
    displayName: 'LI Model';
  };
  attributes: {
    blockqoute: Schema.Attribute.Component<'molecules.quote', false>;
    buttonGroup: Schema.Attribute.Component<'shared.button', true>;
    cards: Schema.Attribute.Component<'li.title-subtitle-text', true>;
    contentFirst: Schema.Attribute.Component<'atoms.title-text', false>;
    contentSecond: Schema.Attribute.Component<'atoms.title-text', false>;
    headline: Schema.Attribute.Component<'atoms.title-ck-editor', false>;
    headlineSecond: Schema.Attribute.Component<'atoms.title-ck-editor', false>;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface LiMenuAttachment extends Struct.ComponentSchema {
  collectionName: 'components_li_menu_attachments';
  info: {
    displayName: 'Menu Attachment';
    icon: 'bulletList';
  };
  attributes: {
    title: Schema.Attribute.String;
  };
}

export interface LiPurpleCard extends Struct.ComponentSchema {
  collectionName: 'components_li_purple_cards';
  info: {
    displayName: 'Purple Card';
  };
  attributes: {
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    image: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface LiSectionWhyNow extends Struct.ComponentSchema {
  collectionName: 'components_li_section_why_nows';
  info: {
    description: '';
    displayName: 'Section: Why Now';
  };
  attributes: {
    blockquote: Schema.Attribute.Component<'molecules.quote', false>;
    blockquoteLast: Schema.Attribute.Component<'molecules.quote', false>;
    blocksCircular: Schema.Attribute.Component<'atoms.title-text', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
        },
        number
      >;
    blocksWithLine: Schema.Attribute.Component<'atoms.title-text', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
        },
        number
      >;
    buttonGroup: Schema.Attribute.Component<'shared.button', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 2;
        },
        number
      >;
    contentBlockFirst: Schema.Attribute.Component<'atoms.title-text', false>;
    contentLast: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    contentMiddle: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface LiTitleSubtitleText extends Struct.ComponentSchema {
  collectionName: 'components_li_title_subtitle_texts';
  info: {
    displayName: 'Title/Subtitle/Text';
  };
  attributes: {
    subtitle: Schema.Attribute.String;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface LiWhatIsLi extends Struct.ComponentSchema {
  collectionName: 'components_li_what_is_lis';
  info: {
    description: '';
    displayName: 'What is LI';
  };
  attributes: {
    buttonGroup: Schema.Attribute.Component<'shared.button', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 2;
        },
        number
      >;
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    fourBlocks: Schema.Attribute.Component<'shared.title-textarea', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
        },
        number
      >;
    headline: Schema.Attribute.Component<'atoms.title-ck-editor', false>;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    threeBlocks: Schema.Attribute.Component<'shared.title-textarea', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
        },
        number
      >;
    titleSecond: Schema.Attribute.Text;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface LiWhatItBuilds extends Struct.ComponentSchema {
  collectionName: 'components_li_what_it_builds';
  info: {
    description: '';
    displayName: 'What It Builds';
  };
  attributes: {
    cards: Schema.Attribute.Component<'li.purple-card', true>;
    contentAboveCards: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    contentAboveLine: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    contentBelowCards: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    headline: Schema.Attribute.Component<'atoms.title-ck-editor', false>;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface LiWhereItLives extends Struct.ComponentSchema {
  collectionName: 'components_li_where_it_lives';
  info: {
    description: '';
    displayName: 'Where It Lives';
  };
  attributes: {
    accordion: Schema.Attribute.Component<'atoms.accordion-row', true>;
    buttonGroup: Schema.Attribute.Component<'shared.button', false>;
    contentWithMedia: Schema.Attribute.Component<'atoms.image-ck-editor', true>;
    headline: Schema.Attribute.Component<'atoms.title-ck-editor', false>;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface MoleculesDropdown extends Struct.ComponentSchema {
  collectionName: 'components_molecules_dropdowns';
  info: {
    description: '';
    displayName: 'Dropdown';
  };
  attributes: {
    items: Schema.Attribute.Component<'molecules.dropdown-item', true>;
    title: Schema.Attribute.String;
  };
}

export interface MoleculesDropdownItem extends Struct.ComponentSchema {
  collectionName: 'components_molecules_dropdown_items';
  info: {
    displayName: 'Dropdown Item';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface MoleculesFaQs extends Struct.ComponentSchema {
  collectionName: 'components_molecules_fa_qs';
  info: {
    displayName: 'FAQs';
  };
  attributes: {
    items: Schema.Attribute.Component<'atoms.faq', true>;
    title: Schema.Attribute.String & Schema.Attribute.DefaultTo<'FAQ'>;
  };
}

export interface MoleculesPopup extends Struct.ComponentSchema {
  collectionName: 'components_molecules_popups';
  info: {
    displayName: 'Popup';
  };
  attributes: {
    buttonTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Join now'>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Join us in shaping this exciting future. Build your Longevity Intelligence today and be part of the coming renaissance in human capability.'>;
    successMessage: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Thank you for joining our community. A welcome email is on its way from Jasmina to your inbox.'>;
    titleLeft: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Join our'>;
    titleRight: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'community'>;
  };
}

export interface MoleculesQuestionAnswer extends Struct.ComponentSchema {
  collectionName: 'components_molecules_question_answers';
  info: {
    displayName: 'Question/Answer';
  };
  attributes: {
    answer: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    question: Schema.Attribute.String;
  };
}

export interface MoleculesQuote extends Struct.ComponentSchema {
  collectionName: 'components_molecules_quotes';
  info: {
    description: '';
    displayName: 'Quote';
  };
  attributes: {
    cite: Schema.Attribute.String;
    quote: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface MoleculesSocialList extends Struct.ComponentSchema {
  collectionName: 'components_molecules_social_lists';
  info: {
    displayName: 'Social List';
    icon: 'bulletList';
  };
  attributes: {
    items: Schema.Attribute.Component<'atoms.social-media-list-item', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Social Media:'>;
  };
}

export interface MoleculesTextPageRelation extends Struct.ComponentSchema {
  collectionName: 'components_molecules_text_page_relations';
  info: {
    description: '';
    displayName: 'Text/Page relation';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Stay informed with our cutting-edge Intelligence Report:'>;
    page: Schema.Attribute.Relation<'oneToOne', 'plugin::navigation.audience'>;
  };
}

export interface MoleculesVideoNewsPost extends Struct.ComponentSchema {
  collectionName: 'components_molecules_video_news_posts';
  info: {
    description: '';
    displayName: 'Video/News Post';
  };
  attributes: {
    category: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    isVideo: Schema.Attribute.Boolean;
    link: Schema.Attribute.String & Schema.Attribute.Required;
    media: Schema.Attribute.Media<'images' | 'videos'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsBlogExplore extends Struct.ComponentSchema {
  collectionName: 'components_sections_blog_explores';
  info: {
    displayName: 'Blog Explore';
  };
  attributes: {
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    readersDesk: Schema.Attribute.Component<'sections.readers-desk', false>;
    signals: Schema.Attribute.Component<'sections.signals', false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsBlogIntro extends Struct.ComponentSchema {
  collectionName: 'components_sections_blog_intros';
  info: {
    displayName: 'Blog intro';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsBlogQuote extends Struct.ComponentSchema {
  collectionName: 'components_sections_blog_quotes';
  info: {
    displayName: 'Blog Quote';
  };
  attributes: {
    description: Schema.Attribute.Text;
    text: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsBlogWatch extends Struct.ComponentSchema {
  collectionName: 'components_sections_blog_watches';
  info: {
    displayName: 'Blog Watch';
  };
  attributes: {
    conversations: Schema.Attribute.Component<'sections.conversations', false>;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    senescence: Schema.Attribute.Component<'sections.senescence-series', false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsByTheNumbers extends Struct.ComponentSchema {
  collectionName: 'components_sections_by_the_numbers';
  info: {
    displayName: 'By the Numbers';
  };
  attributes: {
    cards: Schema.Attribute.Component<'sections.by-the-numbers-card', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
        },
        number
      >;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsByTheNumbersCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_by_the_numbers_cards';
  info: {
    displayName: 'By the Numbers card';
  };
  attributes: {
    caption: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    domain: Schema.Attribute.Enumeration<['Biological', 'Digital', 'Social']> &
      Schema.Attribute.Required;
    domainLabel: Schema.Attribute.String;
    source: Schema.Attribute.String;
    stat: Schema.Attribute.String & Schema.Attribute.Required;
    takeaway: Schema.Attribute.Text;
    takeawayLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'The takeaway:'>;
  };
}

export interface SectionsConversations extends Struct.ComponentSchema {
  collectionName: 'components_sections_conversations';
  info: {
    displayName: 'Conversations';
  };
  attributes: {
    conversations: Schema.Attribute.Component<'shared.conversation', true>;
    description: Schema.Attribute.Text;
    featuredConversation: Schema.Attribute.Component<
      'shared.conversation',
      false
    >;
    title: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsEditorSPick extends Struct.ComponentSchema {
  collectionName: 'components_sections_editor_s_picks';
  info: {
    displayName: "Editor's Pick";
  };
  attributes: {
    description: Schema.Attribute.Text;
    post: Schema.Attribute.Component<'shared.post', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
          min: 3;
        },
        number
      >;
    title: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsFeatured extends Struct.ComponentSchema {
  collectionName: 'components_sections_featureds';
  info: {
    displayName: 'Featured';
  };
  attributes: {
    featuredCaption: Schema.Attribute.String;
    post: Schema.Attribute.Relation<'oneToOne', 'api::posts.posts'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsLatestEssays extends Struct.ComponentSchema {
  collectionName: 'components_sections_latest_essays';
  info: {
    displayName: 'Latest essays';
  };
  attributes: {
    description: Schema.Attribute.Text;
    post: Schema.Attribute.Component<'shared.post', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 4;
        },
        number
      >;
    title: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsLearn extends Struct.ComponentSchema {
  collectionName: 'components_sections_learns';
  info: {
    displayName: 'Blog Perspectives';
  };
  attributes: {
    byTheNumbers: Schema.Attribute.Component<'sections.by-the-numbers', false>;
    latestEssays: Schema.Attribute.Component<'sections.latest-essays', false>;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    researchNotes: Schema.Attribute.Component<'sections.research-notes', false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsNotes extends Struct.ComponentSchema {
  collectionName: 'components_sections_notes';
  info: {
    displayName: 'Notes';
  };
  attributes: {
    posts: Schema.Attribute.Component<'shared.post', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 4;
        },
        number
      >;
  };
}

export interface SectionsQuote extends Struct.ComponentSchema {
  collectionName: 'components_sections_quotes';
  info: {
    displayName: 'Quote';
  };
  attributes: {};
}

export interface SectionsReadersDesk extends Struct.ComponentSchema {
  collectionName: 'components_sections_readers_desks';
  info: {
    displayName: 'Readers\u2019 Desk';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Selected books that deepen the conversation around longevity, technology, and human potential.'>;
    featuredBook: Schema.Attribute.Relation<'oneToOne', 'api::book.book'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Readers\u2019 Desk'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsResearchNotes extends Struct.ComponentSchema {
  collectionName: 'components_sections_research_notes';
  info: {
    displayName: 'Research Notes';
  };
  attributes: {
    description: Schema.Attribute.Text;
    notes: Schema.Attribute.Component<'sections.notes', false>;
    title: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionAboutFinal extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_about_finals';
  info: {
    displayName: 'Section: About final';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Jasmina\u2019s voice cuts through the noise, making complex ideas accessible and inspiring action. Book her for your next event, podcast, or feature, and bring a fresh perspective to the conversation.'>;
    questions: Schema.Attribute.Component<'molecules.question-answer', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Join Jasmina in shaping the future'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionAboutImagesGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_about_images_grids';
  info: {
    displayName: 'Section: About images grid';
  };
  attributes: {
    images: Schema.Attribute.Media<'images', true>;
    questions: Schema.Attribute.Component<'molecules.question-answer', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Dynamic. Thought-provoking. Unapologetically bold.'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionAboutIntro extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_about_intros';
  info: {
    description: '';
    displayName: 'Section: About Intro';
  };
  attributes: {
    bodyCopy: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionAboutLargeTitleWithQuestions
  extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_about_large_title_with_questions';
  info: {
    displayName: 'Section: About large title with questions';
  };
  attributes: {
    questions: Schema.Attribute.Component<'molecules.question-answer', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'A Conversation with Jasmina'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionBookHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_book_heroes';
  info: {
    description: '';
    displayName: 'Section Book Hero';
  };
  attributes: {
    buttonGroup: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.Text;
    label: Schema.Attribute.Text & Schema.Attribute.DefaultTo<'Book'>;
    subtitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Coming Fall 2025'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Longevity Intelligence'>;
  };
}

export interface SectionsSectionContacts extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_contacts';
  info: {
    displayName: 'Section: Contacts';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Have a question or want to collaborate? Reach out to Jasmina directly. Whether you\u2019re looking to discuss partnerships, media inquiries, or simply connect, we\u2019re here to help you take the next step.'>;
    successMessage: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Thank you so much for your message! Jasmina will get back to you soon. Have more to say? Feel free to write another message below! '>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Wanna get in touch?'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionEntrySectionContent
  extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_entry_section_contents';
  info: {
    description: '';
    displayName: 'Section: Entry section content';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'atoms.read-more', true>;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    label: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsSectionHomeIntro extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_home_intros';
  info: {
    description: '';
    displayName: 'Section: Home Intro';
  };
  attributes: {
    contentBlocks: Schema.Attribute.Component<'atoms.title-ck-editor', true>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Join her at the edge where health meets technology, and human potential is redefined.'>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Jasmina isn\u2019t just observing the future \u2014 she\u2019s shaping it. With a life that\u2019s anything but conventional, she\u2019s merging science, technology, and ambition to unlock what\u2019s possible.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
      }> &
      Schema.Attribute.DefaultTo<'Jasmina Denner'>;
  };
}

export interface SectionsSectionHomeLongevityIntelligence
  extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_home_longevity_intelligences';
  info: {
    description: '';
    displayName: 'Section: Home Longevity Intelligence';
  };
  attributes: {
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    floatingBlocks: Schema.Attribute.Component<
      'atoms.image-title-content-button',
      true
    >;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'This is Jasmina\u2019s invitation to you \u2014 to not just imagine, but to actively shape the future  we want to live in.'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Explore the Future with Jasmina '>;
  };
}

export interface SectionsSectionHomeVisionary extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_home_visionaries';
  info: {
    description: '';
    displayName: 'Section: Home Visionary';
  };
  attributes: {
    contentBlocks: Schema.Attribute.Component<'atoms.image-ck-editor', true>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'This is Jasmina\u2019s invitation to you \u2014 to not just imagine, but to actively shape the future we want to live in. Here\u2019s how you\u2019ll do it together:'>;
    hoverBlocks: Schema.Attribute.Component<'atoms.title-text', true>;
  };
}

export interface SectionsSectionKeySkills extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_key_skills';
  info: {
    description: '';
    displayName: 'Section: Key Skills';
  };
  attributes: {
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'In this era of exponential change, Longevity Intelligence is your guide to not just surviving, but flourishing. It\u2019s about optimizing your potential in a future where the boundaries of human capability are constantly expanding.'>;
    label: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Across these domains include:'>;
    subtitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Why it matters?'>;
    title: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Key Skills'>;
  };
}

export interface SectionsSectionLibraryBookTv extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_library_book_tvs';
  info: {
    description: '';
    displayName: 'Section: Library Book/TV';
  };
  attributes: {
    blocks: Schema.Attribute.Component<'atoms.book-tv', true>;
    hideInPanel: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    titleStickyPanel: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionLibraryNewsMedia
  extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_library_news_medias';
  info: {
    description: '';
    displayName: 'Section: Library News/Media';
  };
  attributes: {
    blocks: Schema.Attribute.Component<'molecules.video-news-post', true>;
    hideInPanel: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    titleStickyPanel: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionLibraryPeople extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_library_people';
  info: {
    description: '';
    displayName: 'Section: Library People';
  };
  attributes: {
    blocks: Schema.Attribute.Component<'atoms.people', true>;
    hideInPanel: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    titleStickyPanel: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionLibraryQuotes extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_library_quotes';
  info: {
    description: '';
    displayName: 'Section: Library Quotes';
  };
  attributes: {
    blocks: Schema.Attribute.Component<'molecules.quote', true>;
    hideInPanel: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    titleStickyPanel: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionLongevityFinal extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_longevity_finals';
  info: {
    description: '';
    displayName: 'Section: Longevity final';
  };
  attributes: {
    buttonGroup: Schema.Attribute.Component<'shared.button', true>;
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'We\u2019re offering a\u00A0limited number of VIP tickets\u00A0to the\u00A0Longevity Intelligence\u00A0launch party!'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Your Ticket to the Future'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionLongevityIntro extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_longevity_intros';
  info: {
    description: '';
    displayName: 'Section: Longevity intro';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'shared.button', true>;
    headline: Schema.Attribute.Component<'atoms.title-ck-editor', false>;
  };
}

export interface SectionsSectionLongevityKey extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_longevity_keys';
  info: {
    description: '';
    displayName: 'Section: Longevity Key';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.flip-card', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
        },
        number
      >;
    cardsHeadline: Schema.Attribute.Component<'atoms.title-ck-editor', false>;
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    headline: Schema.Attribute.Component<'atoms.title-ck-editor', false>;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionLqTools extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_lq_tools';
  info: {
    description: '';
    displayName: 'Section: LQ Tools';
  };
  attributes: {
    card: Schema.Attribute.Component<'shared.card', false>;
    description: Schema.Attribute.RichText &
      Schema.Attribute.Required &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionMarqueeLine extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_marquee_lines';
  info: {
    description: '';
    displayName: 'Section: Marquee line';
  };
  attributes: {
    show_line: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    text: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'A conversation with Jasmina: an intimate chat on science, sports, investing,  and the art of transformation.'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionRead extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_reads';
  info: {
    displayName: 'Blog Read';
  };
  attributes: {
    editorsPick: Schema.Attribute.Component<'sections.editor-s-pick', false>;
    featured: Schema.Attribute.Component<'sections.featured', false>;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionReportFooter extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_report_footers';
  info: {
    description: '';
    displayName: 'Section: Report footer';
  };
  attributes: {
    ctaContact: Schema.Attribute.Component<
      'molecules.text-page-relation',
      false
    >;
    ctaReport: Schema.Attribute.Component<
      'molecules.text-page-relation',
      false
    >;
    descriptionSocials: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Dive into thought-provoking discussions on our social platforms.'>;
    largeDescription: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<"The Longevity Intelligence revolution is here, and it's transforming how we approach health, wellness, and human potential. Our growing global network is at the forefront of this exciting shift, driving innovation and sparking crucial conversations about our collective future.">;
    subtitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Here's how you can engage:">;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Ready to be part of something extraordinary?'>;
  };
}

export interface SectionsSectionReserveBook extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_reserve_books';
  info: {
    description: '';
    displayName: 'Section: reserve book';
  };
  attributes: {
    buttonGroup: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    headline: Schema.Attribute.Component<'atoms.title-ck-editor', false>;
    label: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Coming Spring 2026'>;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    subtitle: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    title: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Join the Longevity Revolution'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionVenturesHandSection
  extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_ventures_hand_sections';
  info: {
    description: '';
    displayName: 'Section: Ventures Hand section';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<"Longevity Intelligence[tm] is at the heart of Jasmina's work">;
    title: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'This is Jasmina\u2019s invitation to you \u2014 to not just imagine, but to actively shape the future we want to live in.'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionVenturesIntro extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_ventures_intros';
  info: {
    displayName: 'Section: ventures intro';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Elevating human potential through technology and education'>;
    title: Schema.Attribute.String & Schema.Attribute.DefaultTo<'J. Ventures'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSectionVenturesPlaybook
  extends Struct.ComponentSchema {
  collectionName: 'components_sections_section_ventures_playbooks';
  info: {
    displayName: 'Section: ventures playbook';
  };
  attributes: {
    blocks: Schema.Attribute.Component<'atoms.title-ck-editor', true>;
    subtitle: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Guided by her concept of "prosperity pathways," Jasmina employs a three-pronged approach to drive transformative change:'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Jasmina's playbook  for change">;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSenescenceSeries extends Struct.ComponentSchema {
  collectionName: 'components_sections_senescence_series';
  info: {
    displayName: 'Senescence series';
  };
  attributes: {
    conversation: Schema.Attribute.Component<'shared.conversation', false>;
    description: Schema.Attribute.Text;
    featuredSignal: Schema.Attribute.Component<'shared.signal', false>;
    post: Schema.Attribute.Component<'shared.post', true>;
    title: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsSignals extends Struct.ComponentSchema {
  collectionName: 'components_sections_signals';
  info: {
    displayName: 'Signals';
  };
  attributes: {
    description: Schema.Attribute.Text;
    signalWithQuotes: Schema.Attribute.Component<
      'shared.signal-with-quote',
      true
    >;
    title: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsVenturesFinalSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_ventures_final_sections';
  info: {
    description: '';
    displayName: 'Ventures: Final section';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Join Our Community'>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Join Jasmina in transforming lives through Longevity Intelligence and create a healthier, more vibrant future for all!'>;
    title: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Join Jasmina to transform lives'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedBook extends Struct.ComponentSchema {
  collectionName: 'components_shared_books';
  info: {
    displayName: 'Book';
  };
  attributes: {
    bookCover: Schema.Attribute.Media<'images'>;
    buttonGroup: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.Text;
    label: Schema.Attribute.String;
    title: Schema.Attribute.Text;
  };
}

export interface SharedButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_buttons';
  info: {
    description: '';
    displayName: 'Button';
  };
  attributes: {
    link: Schema.Attribute.String;
    styleAsLink: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    whitepaperForm: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface SharedButtonGroup extends Struct.ComponentSchema {
  collectionName: 'components_shared_button_groups';
  info: {
    description: '';
    displayName: 'Buttons group';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'shared.button', true>;
  };
}

export interface SharedCapabilities extends Struct.ComponentSchema {
  collectionName: 'components_shared_capabilities';
  info: {
    displayName: 'Capabilities';
  };
  attributes: {
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_cards';
  info: {
    displayName: 'Card';
  };
  attributes: {
    button: Schema.Attribute.Component<'shared.button', false> &
      Schema.Attribute.Required;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    media: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    title: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface SharedCardsGrid extends Struct.ComponentSchema {
  collectionName: 'components_shared_cards_grids';
  info: {
    description: '';
    displayName: 'Cards Grid';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.cards-grid-item', true>;
    layout: Schema.Attribute.Enumeration<
      ['Large/Medium', 'Double Column', 'All Small', 'Mixed']
    >;
    notes: Schema.Attribute.Text;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedCardsGridItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_cards_grid_items';
  info: {
    description: '';
    displayName: 'Cards Grid Item';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.Media<'images'>;
    image: Schema.Attribute.Media<'images'>;
    themeBlue: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface SharedContactTopic extends Struct.ComponentSchema {
  collectionName: 'components_shared_contact_topics';
  info: {
    displayName: 'Contact topic';
  };
  attributes: {
    key: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedContentBlockDecoration extends Struct.ComponentSchema {
  collectionName: 'components_shared_content_block_decorations';
  info: {
    description: '';
    displayName: 'Decoration';
  };
  attributes: {
    decoration: Schema.Attribute.Enumeration<
      ['lineLoopWithBall', 'lineWithBall', 'lineWithKey', 'largeKey', 'book']
    >;
  };
}

export interface SharedContentBlockForm extends Struct.ComponentSchema {
  collectionName: 'components_shared_content_block_forms';
  info: {
    description: '';
    displayName: 'ContentBlockForm';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Sign Up'>;
    roleDropdown: Schema.Attribute.Component<'molecules.dropdown', false>;
    successMessage: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Thank you for subscribing!'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Sign up for updates'>;
  };
}

export interface SharedContentBlockHeadline extends Struct.ComponentSchema {
  collectionName: 'components_shared_content_block_headlines';
  info: {
    description: '';
    displayName: 'ContentBlockHeadline';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'atoms.read-more', true>;
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    shortTitle: Schema.Attribute.String;
  };
}

export interface SharedContentBlockMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_content_block_medias';
  info: {
    description: '';
    displayName: 'Content/Media';
  };
  attributes: {
    buttonGroup: Schema.Attribute.Component<'shared.button', true>;
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    decoration: Schema.Attribute.Enumeration<['White paper']>;
    enlargedMedia: Schema.Attribute.Boolean;
    enlargedTitle: Schema.Attribute.Boolean;
    media: Schema.Attribute.Media<'images' | 'videos'>;
    reverse: Schema.Attribute.Boolean;
    title: Schema.Attribute.Text;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedContentBlockQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_content_block_quotes';
  info: {
    description: '';
    displayName: 'Blockquote';
  };
  attributes: {
    blockquote: Schema.Attribute.Component<'molecules.quote', false>;
    buttonGroup: Schema.Attribute.Component<'shared.button', true>;
    themePurple: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedContentBlockReviews extends Struct.ComponentSchema {
  collectionName: 'components_shared_content_block_reviews';
  info: {
    displayName: 'ContentBlockReviews';
  };
  attributes: {
    reviews: Schema.Attribute.Component<'molecules.quote', true>;
  };
}

export interface SharedContentBlockSubsection extends Struct.ComponentSchema {
  collectionName: 'components_shared_content_block_subsections';
  info: {
    displayName: 'ContentBlockSubsection';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'atoms.read-more', true>;
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface SharedContentCapabilities extends Struct.ComponentSchema {
  collectionName: 'components_shared_content_capabilities';
  info: {
    displayName: 'Content/Capabilities';
  };
  attributes: {
    capabilities: Schema.Attribute.Component<'shared.capabilities', true>;
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    notes: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface SharedContentProtectionBanner extends Struct.ComponentSchema {
  collectionName: 'components_shared_content_protection_banners';
  info: {
    description: '';
    displayName: 'Protection Banner';
    icon: 'shield';
  };
  attributes: {
    hide: Schema.Attribute.Boolean;
    link: Schema.Attribute.String;
    qrCode: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    text: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'\u00A9 2025 Website, Images, Graphics, Concepts Protected by Instant IP'>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedConversation extends Struct.ComponentSchema {
  collectionName: 'components_shared_conversations';
  info: {
    displayName: 'conversation';
  };
  attributes: {
    conversation: Schema.Attribute.Relation<
      'oneToOne',
      'api::conversation.conversation'
    >;
  };
}

export interface SharedDoubleContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_double_contents';
  info: {
    description: '';
    displayName: 'Double content';
  };
  attributes: {
    buttonGroup: Schema.Attribute.Component<'shared.button', true>;
    contentLeft: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    contentRight: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    leftTitle: Schema.Attribute.Text;
    rightTitle: Schema.Attribute.Text;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedFlipCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_flip_cards';
  info: {
    description: '';
    displayName: 'Flip Card';
  };
  attributes: {
    backContent: Schema.Attribute.Text;
    backSubtitle: Schema.Attribute.Text;
    content: Schema.Attribute.Text;
    media: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface SharedForm extends Struct.ComponentSchema {
  collectionName: 'components_shared_forms';
  info: {
    description: '';
    displayName: 'Form';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String;
    content: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    contentAbove: Schema.Attribute.Boolean;
    formTitle: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedHeadlineBlock extends Struct.ComponentSchema {
  collectionName: 'components_shared_headline_blocks';
  info: {
    description: '';
    displayName: 'Headline';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'shared.button', true>;
    headline: Schema.Attribute.Component<'atoms.title-ck-editor', false>;
    menuAttachment: Schema.Attribute.Component<'li.menu-attachment', false>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedMetaSocial extends Struct.ComponentSchema {
  collectionName: 'components_shared_meta_socials';
  info: {
    displayName: 'metaSocial';
    icon: 'project-diagram';
  };
  attributes: {
    description: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 65;
      }>;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    socialNetwork: Schema.Attribute.Enumeration<['Facebook', 'Twitter']> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface SharedPost extends Struct.ComponentSchema {
  collectionName: 'components_shared_posts';
  info: {
    displayName: 'post';
  };
  attributes: {
    post: Schema.Attribute.Relation<'oneToOne', 'api::posts.posts'>;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'seo';
    icon: 'search';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaImage: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSignal extends Struct.ComponentSchema {
  collectionName: 'components_shared_signals';
  info: {
    displayName: 'signal';
  };
  attributes: {
    signal: Schema.Attribute.Relation<'oneToOne', 'api::signal.signal'>;
  };
}

export interface SharedSignalQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_signal_quotes';
  info: {
    displayName: 'Signal quote';
  };
  attributes: {
    author: Schema.Attribute.Relation<'manyToOne', 'api::author.author'>;
    authorType: Schema.Attribute.Enumeration<
      ['Existing author', 'Custom author']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Existing author'>;
    credentials: Schema.Attribute.String;
    customAuthorImage: Schema.Attribute.Media<'images'>;
    customAuthorName: Schema.Attribute.String;
    initials: Schema.Attribute.String;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SharedSignalWithQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_signal_with_quotes';
  info: {
    displayName: 'Signal card';
  };
  attributes: {
    signal: Schema.Attribute.Relation<'oneToOne', 'api::signal.signal'>;
    signalQuote: Schema.Attribute.Relation<
      'oneToOne',
      'api::signal-quote.signal-quote'
    >;
  };
}

export interface SharedSubheading extends Struct.ComponentSchema {
  collectionName: 'components_shared_subheadings';
  info: {
    description: '';
    displayName: 'Subheading';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    smallDescription: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.Text;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedTable extends Struct.ComponentSchema {
  collectionName: 'components_shared_tables';
  info: {
    description: '';
    displayName: 'Table';
  };
  attributes: {
    rows: Schema.Attribute.Component<'atoms.title-text', true>;
    visible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedTitleTextarea extends Struct.ComponentSchema {
  collectionName: 'components_shared_title_textareas';
  info: {
    displayName: 'Title/Textarea';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedWhitepaperDropdown extends Struct.ComponentSchema {
  collectionName: 'components_shared_whitepaper_dropdowns';
  info: {
    displayName: 'Whitepaper Dropdown';
  };
  attributes: {
    title: Schema.Attribute.String;
  };
}

export interface SharedWhitepaperForm extends Struct.ComponentSchema {
  collectionName: 'components_shared_whitepaper_forms';
  info: {
    description: '';
    displayName: 'Whitepaper Form';
  };
  attributes: {
    checkboxLabel: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          output: 'HTML';
          preset: 'defaultHtml';
        }
      >;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'A living foundational work and reference for the Longevity Intelligence\u2122 model, integrating multidisciplinary research into a coherent framework, continuously refined through research, critique, and application.'>;
    dropdown: Schema.Attribute.Component<'shared.whitepaper-dropdown', true>;
    file: Schema.Attribute.Media<'files'>;
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Download the Longevity Intelligence White Paper'>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'atoms.accordion-row': AtomsAccordionRow;
      'atoms.atoms-icon-text': AtomsAtomsIconText;
      'atoms.book-tv': AtomsBookTv;
      'atoms.faq': AtomsFaq;
      'atoms.image-ck-editor': AtomsImageCkEditor;
      'atoms.image-title-content-button': AtomsImageTitleContentButton;
      'atoms.people': AtomsPeople;
      'atoms.read-more': AtomsReadMore;
      'atoms.social-media-list-item': AtomsSocialMediaListItem;
      'atoms.title-ck-editor': AtomsTitleCkEditor;
      'atoms.title-text': AtomsTitleText;
      'decorations.book-inside': DecorationsBookInside;
      'decorations.book-item': DecorationsBookItem;
      'decorations.four-circular-blocks': DecorationsFourCircularBlocks;
      'decorations.mandala': DecorationsMandala;
      'decorations.mandala-item': DecorationsMandalaItem;
      'decorations.texts-on-line': DecorationsTextsOnLine;
      'li.content-ball-blocks': LiContentBallBlocks;
      'li.dynamic-block': LiDynamicBlock;
      'li.impact-and-vision': LiImpactAndVision;
      'li.li-model': LiLiModel;
      'li.menu-attachment': LiMenuAttachment;
      'li.purple-card': LiPurpleCard;
      'li.section-why-now': LiSectionWhyNow;
      'li.title-subtitle-text': LiTitleSubtitleText;
      'li.what-is-li': LiWhatIsLi;
      'li.what-it-builds': LiWhatItBuilds;
      'li.where-it-lives': LiWhereItLives;
      'molecules.dropdown': MoleculesDropdown;
      'molecules.dropdown-item': MoleculesDropdownItem;
      'molecules.fa-qs': MoleculesFaQs;
      'molecules.popup': MoleculesPopup;
      'molecules.question-answer': MoleculesQuestionAnswer;
      'molecules.quote': MoleculesQuote;
      'molecules.social-list': MoleculesSocialList;
      'molecules.text-page-relation': MoleculesTextPageRelation;
      'molecules.video-news-post': MoleculesVideoNewsPost;
      'sections.blog-explore': SectionsBlogExplore;
      'sections.blog-intro': SectionsBlogIntro;
      'sections.blog-quote': SectionsBlogQuote;
      'sections.blog-watch': SectionsBlogWatch;
      'sections.by-the-numbers': SectionsByTheNumbers;
      'sections.by-the-numbers-card': SectionsByTheNumbersCard;
      'sections.conversations': SectionsConversations;
      'sections.editor-s-pick': SectionsEditorSPick;
      'sections.featured': SectionsFeatured;
      'sections.latest-essays': SectionsLatestEssays;
      'sections.learn': SectionsLearn;
      'sections.notes': SectionsNotes;
      'sections.quote': SectionsQuote;
      'sections.readers-desk': SectionsReadersDesk;
      'sections.research-notes': SectionsResearchNotes;
      'sections.section-about-final': SectionsSectionAboutFinal;
      'sections.section-about-images-grid': SectionsSectionAboutImagesGrid;
      'sections.section-about-intro': SectionsSectionAboutIntro;
      'sections.section-about-large-title-with-questions': SectionsSectionAboutLargeTitleWithQuestions;
      'sections.section-book-hero': SectionsSectionBookHero;
      'sections.section-contacts': SectionsSectionContacts;
      'sections.section-entry-section-content': SectionsSectionEntrySectionContent;
      'sections.section-home-intro': SectionsSectionHomeIntro;
      'sections.section-home-longevity-intelligence': SectionsSectionHomeLongevityIntelligence;
      'sections.section-home-visionary': SectionsSectionHomeVisionary;
      'sections.section-key-skills': SectionsSectionKeySkills;
      'sections.section-library-book-tv': SectionsSectionLibraryBookTv;
      'sections.section-library-news-media': SectionsSectionLibraryNewsMedia;
      'sections.section-library-people': SectionsSectionLibraryPeople;
      'sections.section-library-quotes': SectionsSectionLibraryQuotes;
      'sections.section-longevity-final': SectionsSectionLongevityFinal;
      'sections.section-longevity-intro': SectionsSectionLongevityIntro;
      'sections.section-longevity-key': SectionsSectionLongevityKey;
      'sections.section-lq-tools': SectionsSectionLqTools;
      'sections.section-marquee-line': SectionsSectionMarqueeLine;
      'sections.section-read': SectionsSectionRead;
      'sections.section-report-footer': SectionsSectionReportFooter;
      'sections.section-reserve-book': SectionsSectionReserveBook;
      'sections.section-ventures-hand-section': SectionsSectionVenturesHandSection;
      'sections.section-ventures-intro': SectionsSectionVenturesIntro;
      'sections.section-ventures-playbook': SectionsSectionVenturesPlaybook;
      'sections.senescence-series': SectionsSenescenceSeries;
      'sections.signals': SectionsSignals;
      'sections.ventures-final-section': SectionsVenturesFinalSection;
      'shared.book': SharedBook;
      'shared.button': SharedButton;
      'shared.button-group': SharedButtonGroup;
      'shared.capabilities': SharedCapabilities;
      'shared.card': SharedCard;
      'shared.cards-grid': SharedCardsGrid;
      'shared.cards-grid-item': SharedCardsGridItem;
      'shared.contact-topic': SharedContactTopic;
      'shared.content-block-decoration': SharedContentBlockDecoration;
      'shared.content-block-form': SharedContentBlockForm;
      'shared.content-block-headline': SharedContentBlockHeadline;
      'shared.content-block-media': SharedContentBlockMedia;
      'shared.content-block-quote': SharedContentBlockQuote;
      'shared.content-block-reviews': SharedContentBlockReviews;
      'shared.content-block-subsection': SharedContentBlockSubsection;
      'shared.content-capabilities': SharedContentCapabilities;
      'shared.content-protection-banner': SharedContentProtectionBanner;
      'shared.conversation': SharedConversation;
      'shared.double-content': SharedDoubleContent;
      'shared.flip-card': SharedFlipCard;
      'shared.form': SharedForm;
      'shared.headline-block': SharedHeadlineBlock;
      'shared.meta-social': SharedMetaSocial;
      'shared.post': SharedPost;
      'shared.seo': SharedSeo;
      'shared.signal': SharedSignal;
      'shared.signal-quote': SharedSignalQuote;
      'shared.signal-with-quote': SharedSignalWithQuote;
      'shared.subheading': SharedSubheading;
      'shared.table': SharedTable;
      'shared.title-textarea': SharedTitleTextarea;
      'shared.whitepaper-dropdown': SharedWhitepaperDropdown;
      'shared.whitepaper-form': SharedWhitepaperForm;
    }
  }
}
