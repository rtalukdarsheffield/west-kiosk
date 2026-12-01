import {
  ADMINISTRATOR,
  MANAGEMENT,
  NURSES,
  SUPPORT_WORKERS,
  profilesBlock,
} from './staff'
import type { SiteContent } from './types'

export const site: SiteContent = {
  version: 'December 2025 · FFT',
  brand: 'W.E.S.T.',
  tagline: 'Ward Electronic Service-User Terminal',
  homeIntro:
    'Welcome to the Ward Electronic Service-User Terminal. This programme was designed with the service user in mind, allowing easier and instant access to information. Use the buttons below to explore.',
  homeTiles: [
    {
      id: 'care',
      title: 'Your care',
      subtitle: 'Welcome, stay info & feedback',
      route: 'care/hub',
      accent: 'teal',
      image: 'media/image17.jpeg',
      imageAlt: 'Decisions Unit lounge',
    },
    {
      id: 'environment',
      title: 'Environment',
      subtitle: 'Facilities, visiting & Wi‑Fi',
      route: 'environment/hub',
      accent: 'sky',
      image: 'media/image20.jpeg',
      imageAlt: 'Decisions Unit kitchen and dining area',
    },
    {
      id: 'staff',
      title: 'Unit team',
      subtitle: 'Meet the people supporting you',
      route: 'staff/hub',
      accent: 'slate',
      image: 'media/image18.jpeg',
      imageAlt: 'Decisions Unit seating area',
    },
    {
      id: 'other',
      title: 'Other services',
      subtitle: 'Advice, chaplaincy & support',
      route: 'other/hub',
      accent: 'amber',
      image: 'media/image7.jpeg',
      imageAlt: 'Longley Centre Decisions Unit',
    },
  ],
  sections: [
    {
      id: 'care',
      title: 'Your care',
      subtitle: 'Welcome, admission, discharge & PROMs',
      hubPageId: 'care/hub',
      navLabel: 'Your care',
    },
    {
      id: 'environment',
      title: 'Unit environment',
      subtitle: 'Facilities, visiting, safety & Wi‑Fi',
      hubPageId: 'environment/hub',
      navLabel: 'Environment',
    },
    {
      id: 'staff',
      title: 'Unit team',
      subtitle: 'Meet the Decisions Unit team',
      hubPageId: 'staff/hub',
      navLabel: 'Unit team',
    },
    {
      id: 'meds',
      title: 'Medications',
      subtitle: 'Medication information',
      hubPageId: 'meds/intro',
      navLabel: 'Medications',
    },
    {
      id: 'other',
      title: 'Other services',
      subtitle: 'Support beyond the unit',
      hubPageId: 'other/hub',
      navLabel: 'Other services',
    },
    {
      id: 'credits',
      title: 'Credits',
      subtitle: 'Who built W.E.S.T.',
      hubPageId: 'credits',
      navLabel: 'Credits',
    },
  ],
  pages: [
    // —— Your Care ——
    {
      id: 'care/hub',
      title: 'Your care',
      section: 'care',
      blocks: [
        {
          type: 'gallery',
          images: [
            { src: 'media/image20.jpeg', alt: 'Decisions Unit kitchen and dining area' },
            { src: 'media/image7.jpeg', alt: 'Longley Centre Decisions Unit' },
          ],
        },
        {
          type: 'paragraph',
          text: 'The Mental Health Decisions Unit is a small unit for a maximum of 10 service users. It is open 24 hours a day, 7 days a week and is located within the Crisis Hub at the Longley Centre. The DU caters for short stays, ideally between 12 to 48 hours.',
        },
        {
          type: 'tiles',
          items: [
            { id: 'care/welcome', title: 'Welcome to the DU', subtitle: 'Purpose of your stay' },
            { id: 'care/confidentiality', title: 'Confidentiality', subtitle: 'How information is shared' },
            { id: 'care/discharge', title: 'Discharge process', subtitle: 'What you receive on leaving' },
            { id: 'care/address', title: 'Unit address', subtitle: 'Location & travel' },
            { id: 'care/feedback', title: 'Service user feedback', subtitle: 'Care Opinion & FFT' },
            { id: 'care/proms', title: 'PROMs', subtitle: 'Outcome measures' },
          ],
        },
      ],
    },
    {
      id: 'care/welcome',
      title: 'Welcome to the DU',
      section: 'care',
      blocks: [
        {
          type: 'gallery',
          images: [
            { src: 'media/image17.jpeg', alt: 'Decisions Unit lounge' },
            { src: 'media/image18.jpeg', alt: 'Decisions Unit seating area' },
          ],
        },
        {
          type: 'paragraph',
          text: 'Hello and welcome to the Decisions Unit (DU). The purpose of your stay will be to provide a safe and comfortable environment so that your mental health needs can be assessed during crisis.',
        },
        {
          type: 'paragraph',
          text: 'The team will work together to help you achieve a supportive resolution to your mental health crisis and aim to make your experience as supportive and therapeutic as possible given the circumstances.',
        },
        {
          type: 'callout',
          tone: 'info',
          text: 'You are free to come and go from the unit during your stay. Please inform a member of the nursing team where you are going and the time of your return.',
        },
        {
          type: 'heading',
          text: 'What is available during your stay?',
        },
        {
          type: 'list',
          items: [
            'Further assessment of your mental health needs.',
            'Where appropriate, a medical review, administration or recommencement of medication.',
            'One to one time with members of the team.',
            'Assessment of your physical health.',
            'Referral to other mental health services for continued support and care (as required).',
            'Support with planning for future care and risks.',
            'Signposting to relevant community services (as required).',
            'Communication with other services/carers involved in your ongoing care, both mental health and physical health.',
          ],
        },
      ],
    },
    {
      id: 'care/confidentiality',
      title: 'Confidentiality',
      section: 'care',
      blocks: [
        {
          type: 'paragraph',
          text: 'Any information given to us is kept in strictest confidence by the care team and is not routinely divulged without the patient’s express permission.',
        },
        {
          type: 'paragraph',
          text: 'If we have been asked not to share information we will try and explain this as sensitively as possible. If you are unhappy that confidential information is being withheld, please talk to one of the nursing team or the Unit Manager.',
        },
        {
          type: 'callout',
          tone: 'warn',
          title: 'Important',
          text: 'Confidential information is only ever released without the patient’s permission if the multi-disciplinary team consider that withholding information places you at risk.',
        },
      ],
    },
    {
      id: 'care/discharge',
      title: 'Discharge process',
      section: 'care',
      blocks: [
        {
          type: 'paragraph',
          text: 'Discharge packages from the Decisions Unit will differ for each service user. On discharge you will receive the following:',
        },
        {
          type: 'list',
          items: [
            'An Outcome form, so you are aware of your follow-up plan and any further support on discharge.',
            'If anything has been kept in the Decisions Unit safe, all belongings will be returned to you.',
            'Any medications you brought to the Decisions Unit will be returned to you on discharge.',
            'A copy of your Outcome form will be forwarded on to your registered GP.',
          ],
        },
      ],
    },
    {
      id: 'care/address',
      title: 'Unit address',
      section: 'care',
      blocks: [
        {
          type: 'gallery',
          images: [
            { src: 'media/hdphoto2.jpeg', alt: 'Longley Centre and Decisions Unit entrance' },
            { src: 'media/hdphoto3.jpeg', alt: 'Map of The Longley Centre' },
          ],
        },
        {
          type: 'address',
          lines: [
            'The Decisions Unit',
            'The Longley Centre',
            'Northern General Hospital',
            'Norwood Grange Drive',
            'Sheffield',
            'S5 7JT',
            'Tel: 0114 271 8840',
          ],
        },
        {
          type: 'heading',
          text: 'Getting here',
        },
        {
          type: 'image',
          src: 'media/image9.jpeg',
          alt: 'Local bus services to Northern General Hospital',
        },
        {
          type: 'paragraph',
          text: 'If you’re travelling by public transport, there are multiple buses that travel to the Herries Road entrance at the Northern General Hospital.',
        },
        {
          type: 'list',
          items: ['Number 20', 'Number 32', 'Number 97', 'Number 98'],
        },
        {
          type: 'paragraph',
          text: 'Please check Travel South Yorkshire’s website for timetables: www.travelsouthyorkshire.com',
        },
      ],
    },
    {
      id: 'care/feedback',
      title: 'Service user feedback',
      section: 'care',
      blocks: [
        {
          type: 'heading',
          text: 'Help us improve the Decisions Unit',
        },
        {
          type: 'paragraph',
          text: 'We’re keen to hear about your experience with us. Your feedback helps us demonstrate how great we’re doing and identify areas for improvement.',
        },
        {
          type: 'paragraph',
          text: 'You can share feedback through Care Opinion or the Friends and Family Test (FFT). Both are open to service users and carers, quick to complete, and anonymous. Complete the Friends and Family Test below on this screen, ask a member of staff for a paper form, or scan a QR code.',
        },
        {
          type: 'heading',
          text: 'Friends and Family Test',
        },
        {
          type: 'embed',
          src: 'https://singuser6e62561b.fra1.qualtrics.com/jfe/form/SV_56f511l1IIscwDA',
          title: 'Friends and Family Test survey',
          coverBottomPx: 56,
          minHeightPx: 720,
        },
        {
          type: 'heading',
          text: 'Or scan a QR code',
        },
        {
          type: 'gallery',
          images: [
            {
              src: 'media/qr-care-opinion.png',
              alt: 'Care Opinion QR code',
              caption: 'Care Opinion',
              fit: 'contain',
            },
            {
              src: 'media/qr-friends-family.png',
              alt: 'Friends and Family Test QR code',
              caption: 'Friends and Family',
              fit: 'contain',
            },
          ],
        },
        {
          type: 'callout',
          tone: 'info',
          text: 'If you would like more information, please email: engage@sheffieldpartnership.nhs.uk',
        },
      ],
    },
    {
      id: 'care/proms',
      title: 'PROMs',
      section: 'care',
      blocks: [
        {
          type: 'image',
          src: 'media/image11.png',
          alt: 'PROMs overview: ReQoL, DIALOG and Goals-based',
        },
        {
          type: 'paragraph',
          text: 'Patient Reported Outcome Measures (PROMs) were made routine across much of the NHS in Spring 2024. PROMs are tools that include a set of questions and rating scales used to explore what is important to you.',
        },
        {
          type: 'paragraph',
          text: 'There are three short PROMs you and your worker will be using: ReQoL, DIALOG and Goals-based.',
        },
        {
          type: 'heading',
          text: 'How PROMs work',
        },
        {
          type: 'list',
          items: [
            'How: You may do a PROM by text, email or face to face with a worker.',
            'Who: Your data. Your answers. Your team with you.',
            'When: When something changes. Routinely, not every session.',
            'What: They are not thresholds to determine discharge. They are not an assessment.',
          ],
        },
        {
          type: 'heading',
          text: 'ReQoL',
        },
        {
          type: 'paragraph',
          text: 'Recovering Quality of Life (ReQoL) is about thoughts, feelings and activities over the last week. There are 10 questions with five boxes for how often you felt something: none of the time, occasionally, sometimes, often or most of the time.',
        },
        {
          type: 'list',
          items: [
            'Example: I found it difficult to get started with everyday tasks',
            'Example: I felt able to trust others',
          ],
        },
        {
          type: 'heading',
          text: 'DIALOG',
        },
        {
          type: 'paragraph',
          text: 'DIALOG explores how satisfied you are with areas of your life and care.',
        },
        {
          type: 'list',
          items: [
            'Example: How satisfied are you with your personal safety?',
            'Example: How satisfied are you with your mental health?',
          ],
        },
        {
          type: 'heading',
          text: 'Goals-based outcomes',
        },
        {
          type: 'paragraph',
          text: 'Goals should mean something to you, be realistic and achievable. Up to three goals — or just one. Examples include walking round the block, going to the cinema, or putting the bins out.',
        },
      ],
    },

    // —— Environment ——
    {
      id: 'environment/hub',
      title: 'Unit environment',
      section: 'environment',
      blocks: [
        {
          type: 'gallery',
          images: [
            { src: 'media/image17.jpeg', alt: 'Decisions Unit lounge' },
            { src: 'media/image18.jpeg', alt: 'Decisions Unit seating area' },
          ],
        },
        {
          type: 'paragraph',
          text: 'Please select a topic to learn about life on the Decisions Unit.',
        },
        {
          type: 'tiles',
          items: [
            { id: 'environment/facilities', title: 'Facilities', subtitle: 'Lounges, bathrooms & kitchen' },
            { id: 'environment/wifi', title: 'Connecting to Wi‑Fi', subtitle: 'SHSC-Public network' },
            { id: 'environment/cctv', title: 'CCTV monitoring', subtitle: 'Live observation on the unit' },
            { id: 'environment/visiting', title: 'Visiting times', subtitle: '8am – 8pm' },
            { id: 'environment/fire', title: 'Fire procedure', subtitle: 'Alarms & what to do' },
            { id: 'environment/conduct', title: 'Personal conduct', subtitle: 'Keeping everyone safe' },
            { id: 'environment/privacy', title: 'Privacy & dignity', subtitle: 'Phones and respect' },
            { id: 'environment/smoke', title: 'Smoke-free', subtitle: 'NRT support available' },
            { id: 'environment/prohibited', title: 'Prohibited items', subtitle: 'What not to bring' },
            { id: 'environment/belongings', title: 'Money & belongings', subtitle: 'Lockers and the safe' },
          ],
        },
      ],
    },
    {
      id: 'environment/facilities',
      title: 'Facilities',
      section: 'environment',
      blocks: [
        {
          type: 'paragraph',
          text: 'The Decisions Unit has basic facilities to support people who need to stay overnight. The Decisions Unit has pull-out couches instead of beds for those that may need to stay overnight.',
        },
        {
          type: 'list',
          items: [
            'There are two separate same-sex lounges where people are allocated a couch on admission to the unit.',
            'There are separate same-sex bathrooms, which have a shower and toilet. Toiletries are available on request to support you to maintain your independence.',
            'There is a self-service kitchen area which is stocked with snacks and light meals.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Shared dining and kitchen spaces support light meals and snacks during your stay.',
        },
        {
          type: 'gallery',
          images: [
            { src: 'media/image17.jpeg', alt: 'Decisions Unit lounge' },
            { src: 'media/image18.jpeg', alt: 'Decisions Unit lounge seating' },
            { src: 'media/image19.jpeg', alt: 'Dining area' },
            { src: 'media/image20.jpeg', alt: 'Kitchen area' },
          ],
        },
      ],
    },
    {
      id: 'environment/wifi',
      title: 'Connecting to our Wi‑Fi',
      section: 'environment',
      blocks: [
        {
          type: 'image',
          src: 'media/hdphoto11.jpeg',
          alt: 'How to connect to SHSC-Public Wi-Fi',
        },
      ],
    },
    {
      id: 'environment/cctv',
      title: 'CCTV monitoring',
      section: 'environment',
      blocks: [
        {
          type: 'paragraph',
          text: 'To help keep everyone safe, live CCTV is fitted throughout the unit. By entering the unit you are consenting to be viewed on these live-feed cameras.',
        },
        {
          type: 'callout',
          tone: 'info',
          title: 'Live observation only',
          text: 'The cameras do not record. They simply help staff observe the unit and support people if needed.',
        },
      ],
    },
    {
      id: 'environment/visiting',
      title: 'Visiting times',
      section: 'environment',
      blocks: [
        {
          type: 'image',
          src: 'media/visiting-clock.png',
          alt: 'Visiting times from 8am to 8pm',
        },
        {
          type: 'paragraph',
          text: 'Visits from family or friends are very important. Often, they may be the only link the patient has with the outside world.',
        },
        {
          type: 'callout',
          tone: 'success',
          title: 'Visiting hours',
          text: 'Visitors can come to the DU between 8am and 8pm.',
        },
        {
          type: 'paragraph',
          text: 'Space is limited, but if you feel you need more privacy for your visit please talk to a member of the nursing staff who will help if they can.',
        },
        {
          type: 'paragraph',
          text: 'Children are welcome but remain the responsibility of the adult who brings them onto the unit. Please inform the nurse in charge if children are planning to attend the unit.',
        },
      ],
    },
    {
      id: 'environment/fire',
      title: 'Fire procedure',
      section: 'environment',
      blocks: [
        {
          type: 'list',
          items: [
            'A continuous ring means fire on the Decisions Unit.',
            'In the event of the alarm sounding on the DU, please follow instructions from the Nurse-in-Charge.',
            'If you should find a fire or smell burning, tell a member of staff immediately and/or raise the alarm.',
          ],
        },
        {
          type: 'callout',
          tone: 'warn',
          text: 'The fire alarm is tested every Thursday morning.',
        },
      ],
    },
    {
      id: 'environment/conduct',
      title: 'Personal conduct',
      section: 'environment',
      blocks: [
        {
          type: 'paragraph',
          text: 'We have a mutual expectation that we will work together during your stay so that we can ensure that your time within the unit is beneficial, supportive and safe.',
        },
        {
          type: 'callout',
          tone: 'warn',
          text: 'We cannot support any violence or aggression towards staff, other service users, visitors or relatives. Such behaviours will jeopardise your stay or future stays within the unit.',
        },
      ],
    },
    {
      id: 'environment/privacy',
      title: 'Privacy & dignity',
      section: 'environment',
      blocks: [
        {
          type: 'paragraph',
          text: 'It is very important to us that you feel that your privacy and dignity are maintained while you are in hospital.',
        },
        {
          type: 'paragraph',
          text: 'If you feel that something is affecting your dignity or that we are not maintaining your privacy, please bring this to the attention of any member of staff as soon as you can.',
        },
        {
          type: 'callout',
          tone: 'info',
          text: 'Service users are able to use their mobile phones during their stay. However, we ask that those with cameras do not take pictures, film or record other service users on the unit or staff.',
        },
      ],
    },
    {
      id: 'environment/smoke',
      title: 'Smoke-free policy',
      section: 'environment',
      blocks: [
        {
          type: 'image',
          src: 'media/image24.png',
          alt: 'Smoke Free – a healthier place for everyone',
        },
        {
          type: 'paragraph',
          text: 'We are committed to providing a healthy and safe environment for everyone. No smoking is allowed within this building or grounds. Cigarettes, tobacco, lighters and matches are not permitted.',
        },
        {
          type: 'paragraph',
          text: 'Our job is to support and protect people’s health and wellbeing, and to provide a safe, smoke-free place for everyone.',
        },
        {
          type: 'callout',
          tone: 'success',
          title: 'NRT available',
          text: 'Nicotine Replacement Therapy (NRT) will be available to help people manage not smoking while on Trust premises. NRT includes e-burns, nicotine patches, inhalers, gum and lozenges that help take away the urge to smoke.',
        },
      ],
    },
    {
      id: 'environment/prohibited',
      title: 'Prohibited items',
      section: 'environment',
      blocks: [
        {
          type: 'image',
          src: 'media/image28.jpeg',
          alt: 'Keeping us all safe — prohibited items poster',
        },
        {
          type: 'callout',
          tone: 'info',
          text: 'If you are unsure whether an item is allowed, please ask a member of the nursing team.',
        },
      ],
    },
    {
      id: 'environment/belongings',
      title: 'Money & belongings',
      section: 'environment',
      blocks: [
        {
          type: 'paragraph',
          text: 'It isn’t a good idea to bring large amounts of money and valuable items into hospital.',
        },
        {
          type: 'list',
          items: [
            'There are small lockers located in each of the lounges for you to use.',
            'Small amounts of money and small items can be locked away in the ward safe.',
            'Please remember to take home any items you have brought in with you.',
          ],
        },
      ],
    },

    // —— Staff ——
    {
      id: 'staff/hub',
      title: 'Unit team',
      section: 'staff',
      blocks: [
        {
          type: 'paragraph',
          text: 'The staff on the unit work in a multi-disciplinary team. This means they work with nurses, doctors, support workers, community mental health nurses, pharmacists and others who may be involved in your care.',
        },
        {
          type: 'paragraph',
          text: 'On a shift, there will be a small team on duty consisting of a nurse and a support worker (as a minimum). There is also access to medical support/input where required.',
        },
        {
          type: 'paragraph',
          text: 'Please select a team to meet the people who may be involved in your care.',
        },
        {
          type: 'tiles',
          items: [
            { id: 'staff/management', title: 'Management', subtitle: 'Unit & deputy managers' },
            { id: 'staff/nurses', title: 'Nurses', subtitle: 'Staff nurse team' },
            { id: 'staff/support', title: 'Support workers', subtitle: 'Support team' },
            { id: 'staff/admin', title: 'Team administrator', subtitle: 'Ward admin' },
            { id: 'staff/students', title: 'Students', subtitle: 'Training ward information' },
            { id: 'staff/board', title: 'Board & executive', subtitle: 'Trust leadership' },
          ],
        },
      ],
    },
    {
      id: 'staff/management',
      title: 'Management',
      section: 'staff',
      blocks: [profilesBlock(MANAGEMENT)],
    },
    {
      id: 'staff/nurses',
      title: 'Staff nurses',
      section: 'staff',
      blocks: [profilesBlock(NURSES)],
    },
    {
      id: 'staff/support',
      title: 'Support workers',
      section: 'staff',
      blocks: [profilesBlock(SUPPORT_WORKERS)],
    },
    {
      id: 'staff/admin',
      title: 'Team administrator',
      section: 'staff',
      blocks: [profilesBlock(ADMINISTRATOR)],
    },
    {
      id: 'staff/students',
      title: 'Students',
      section: 'staff',
      blocks: [
        {
          type: 'paragraph',
          text: 'Because the Decisions Unit is a training ward, you will regularly see student nurses and medical students on the ward.',
        },
        {
          type: 'paragraph',
          text: 'From time to time, they may be involved with your care, and whilst your co-operation is very valuable, if you don’t want them involved you can say so.',
        },
      ],
    },
    {
      id: 'staff/board',
      title: 'Board of Directors & Executive Team',
      section: 'staff',
      blocks: [
        {
          type: 'image',
          src: 'media/board-of-directors.jpg',
          alt: 'Our board of directors',
        },
        {
          type: 'callout',
          tone: 'info',
          text: 'Ask a member of staff if you would like printed information about Trust leadership, or visit the Trust website for the latest Board and Executive details.',
        },
      ],
    },

    // —— Medications ——
    {
      id: 'meds/intro',
      title: 'Medications',
      section: 'meds',
      blocks: [
        {
          type: 'paragraph',
          text: 'As an inpatient, you may be prescribed medications as part of your treatment.',
        },
        {
          type: 'list',
          items: [
            'If you bring any medicines onto the ward, we will store these in a locked medicine cupboard.',
            'At prescribed times of the day, nursing staff will give you your medication from the clinic room.',
            'We serve one person at a time to give individuals some privacy, so please allow the person in front of you enough time.',
          ],
        },
      ],
    },

    // —— Other services ——
    {
      id: 'other/hub',
      title: 'Other services',
      section: 'other',
      blocks: [
        {
          type: 'tiles',
          items: [
            { id: 'other/cqc', title: 'Care Quality Commission', subtitle: 'Independent visits & complaints' },
            { id: 'other/cab', title: 'Citizens Advice', subtitle: 'Benefits, debt & housing help' },
            { id: 'other/complaints', title: 'Compliments & complaints', subtitle: 'NHS complaints procedure' },
            { id: 'other/chaplaincy', title: 'Chaplaincy', subtitle: 'Spiritual & religious support' },
            { id: 'other/groups', title: 'Service user groups', subtitle: 'Peer groups & involvement' },
            { id: 'other/advocacy', title: 'Cultural advocacy', subtitle: 'Inpatient link workers' },
          ],
        },
      ],
    },
    {
      id: 'other/cqc',
      title: 'Care Quality Commission',
      section: 'other',
      blocks: [
        {
          type: 'image',
          src: 'media/cqc-logo.png',
          alt: 'Care Quality Commission logo',
        },
        {
          type: 'paragraph',
          text: 'Commissioners visit hospitals regularly to meet patients and check that they are being treated properly under the Mental Health Act. If you are in hospital when a Commissioner visits, you can speak to them then. The ward manager can tell you the date of the next visit.',
        },
        {
          type: 'paragraph',
          text: 'If you ask us to investigate a complaint, we will usually ask you to complain to the service provider before we consider an investigation ourselves. If you need us to, we can help you make your complaint to the service provider.',
        },
        {
          type: 'paragraph',
          text: 'When we receive a complaint, we first decide whether it is a complaint that we can help with. If we can’t help, we will tell you why not and whether anyone else might be able to help you.',
        },
        {
          type: 'paragraph',
          text: 'If we can look into it, we will write to tell you what will happen next. In either case, we aim to send our first reply within three working days.',
        },
        {
          type: 'heading',
          text: 'Contact',
        },
        {
          type: 'address',
          lines: [
            'Care Quality Commission',
            'Maid Marian House',
            '56 Hounds Gate',
            'NOTTINGHAM',
            'NG1 6BG',
            'Telephone: 0115 943 7100',
          ],
        },
      ],
    },
    {
      id: 'other/cab',
      title: 'Citizens Advice',
      section: 'other',
      blocks: [
        {
          type: 'image',
          src: 'media/citizens-advice-logo.png',
          alt: 'Citizens Advice logo',
        },
        {
          type: 'paragraph',
          text: 'We are a specialist unit within Sheffield Citizens Advice for people using Mental Health Services in Sheffield.',
        },
        {
          type: 'paragraph',
          text: 'We can help you with benefits, debts, housing problems, work-related issues and many other areas of daily life that may be causing you stress or anxiety.',
        },
        {
          type: 'callout',
          tone: 'success',
          text: 'Our service is FREE, CONFIDENTIAL and INDEPENDENT.',
        },
        {
          type: 'heading',
          text: 'Who can use this service',
        },
        {
          type: 'paragraph',
          text: 'The Sheffield Citizens Advice Mental Health Unit advice service gives priority to inpatients at the Michael Carlisle and Longley Centres. If you are living in the community but are unable to get to your local advice service because of your mental health issues, we may be able to see you.',
        },
        {
          type: 'list',
          items: [
            'Phone: 0114 271 8025',
            'Email: smhcab@cabnet.org.uk',
            'Local advice finder: www.advicesheffield.org.uk',
          ],
        },
        {
          type: 'heading',
          text: 'Where we can see you',
        },
        {
          type: 'list',
          items: [
            'For inpatients: appointment sessions at both inpatient sites in Sheffield at the Michael Carlisle and Longley centres.',
            'For people in the community: we may be able to see people at community services or a venue of your choice.',
            'Home visits: if you need to be visited at home we will do our best to come out and see you.',
          ],
        },
        {
          type: 'heading',
          text: 'Feedback',
        },
        {
          type: 'paragraph',
          text: 'If you would like to say something positive, have a complaint or have any suggestions as to how our service can be improved, please contact:',
        },
        {
          type: 'address',
          lines: [
            'Operations Manager',
            'Sheffield Citizens Advice Mental Health Unit',
            'Michael Carlisle Centre',
            'Osborne Road',
            'Sheffield',
            'S11 9BF',
          ],
        },
      ],
    },
    {
      id: 'other/complaints',
      title: 'Compliments & complaints',
      section: 'other',
      blocks: [
        {
          type: 'paragraph',
          text: 'Under the NHS Complaints Procedure, a complaint can be made by a current or former patient, or person affected by or likely to be affected by the actions of the Trust. A complaint can also be made by someone acting on behalf of the patient or individual, with their consent.',
        },
        {
          type: 'paragraph',
          text: 'The complaint should be made within 12 months of the event which caused the problem, or within 12 months of the complainant becoming aware of a cause for complaint.',
        },
        {
          type: 'paragraph',
          text: 'There is discretion to extend this time limit where it would be unreasonable in the circumstances for the complaint to have been made earlier, and where it is still possible to investigate the facts of the case.',
        },
        {
          type: 'heading',
          text: 'How to complain',
        },
        {
          type: 'paragraph',
          text: 'You can put your complaint in the form of a letter to the Complaints Department or email us. Alternatively, you may wish to telephone us to discuss your concerns.',
        },
        {
          type: 'address',
          lines: [
            'Complaints Department',
            'Sheffield Health & Partnership University NHS Foundation Trust',
            'Centre Court,',
            'Atlas Way,',
            'Sheffield',
            'S4 7QQ',
            'Tel: 0114 271 8956',
            'Email: complaints@shsc.nhs.uk',
          ],
        },
      ],
    },
    {
      id: 'other/chaplaincy',
      title: 'Chaplaincy',
      section: 'other',
      blocks: [
        {
          type: 'paragraph',
          text: 'The Chaplaincy Team are here to help you with any spiritual or religious strengths/needs you may have. We see spirituality as being the part of you that makes up your identity, your hopes and dreams — which means it can play a key part in your recovery whether you consider yourself religious or not.',
        },
        {
          type: 'paragraph',
          text: 'We are able to help both on the wards and in building support networks in the community. We have Christian and Muslim chaplains and have the ability to contact representatives of other faith communities on request.',
        },
        {
          type: 'heading',
          text: 'Chapel & prayer room',
        },
        {
          type: 'paragraph',
          text: 'There is a chapel and a prayer room located at the Longley Centre. If you wish to use this facility, please speak to a member of the nursing team.',
        },
        {
          type: 'paragraph',
          text: 'Please feel free to visit the Chapel or Prayer Room for some relaxation time off the unit.',
        },
        {
          type: 'address',
          lines: [
            'Telephone: 0114 271 8022',
            'Email: chaplains@shsc.nhs.uk',
          ],
        },
      ],
    },
    {
      id: 'other/groups',
      title: 'Service user groups',
      section: 'other',
      blocks: [
        {
          type: 'paragraph',
          text: 'Would you like to meet other people who have had similar experiences to you? Want to use your experiences to help make improvements to our services? Our service user groups are a great opportunity to do just that.',
        },
        {
          type: 'paragraph',
          text: 'We have a range of service user groups that you can get involved in to share your views and make sure your voice is heard. The groups are an invaluable way for us to gather important feedback on our services, help make decisions and share details about what’s going on in the Trust.',
        },
        {
          type: 'heading',
          text: 'Sun:Rise Central',
        },
        {
          type: 'paragraph',
          text: 'Meeting every fourth Wednesday of the month, our Sun:Rise Central group is for anyone using mental health services in Sheffield. They meet at Sheffield Flourish, 4 Windrush Way, Sheffield S3 8JU.',
        },
        {
          type: 'heading',
          text: 'Stronger Together',
        },
        {
          type: 'paragraph',
          text: 'The Stronger Together Group is made up from people accessing our Early Intervention in Psychosis service. They meet monthly at the Limbrick Centre.',
        },
        {
          type: 'heading',
          text: 'Helping One Another',
        },
        {
          type: 'paragraph',
          text: 'The Helping One Another Group is a peer support group for service users, carers and families being cared for by the Older Adults Community Mental Health Team and Older Adults Home Treatment Teams. The group meets every second Thursday of the month at Edmund Road, between 1pm and 3pm.',
        },
        {
          type: 'callout',
          tone: 'info',
          text: 'Email: helpingoneanothergroup@shsc.nhs.uk',
        },
        {
          type: 'heading',
          text: 'Sunlight',
        },
        {
          type: 'paragraph',
          text: 'The Sunlight service user group is run by people receiving care from our Recovery Service North. They meet every third Thursday of the month at Morrisons in Hillsborough from 1pm to 3pm.',
        },
        {
          type: 'heading',
          text: 'Sheffield Dementia Involvement Group (SHINDIG)',
        },
        {
          type: 'paragraph',
          text: 'A forum for people living with dementia in Sheffield, as well as family and carers, to share ideas, views and opinions on services in the city. Popular with people receiving support from our Older Adults Community Mental Health Team and Memory Service. They meet four times a year at the Quaker Meeting House.',
        },
      ],
    },
    {
      id: 'other/advocacy',
      title: 'Inpatient Cultural Advocacy',
      section: 'other',
      blocks: [
        {
          type: 'paragraph',
          text: 'Pakistan Muslim Centre (PMC) “Being There” Workers — Inpatient Cultural Advocacy Link Workers are here to:',
        },
        {
          type: 'list',
          items: [
            'Meet the cultural and religious needs of service users.',
            'Help advocate for the care and treatment you may need.',
            'Provide emotional and practical support for you and/or your family.',
            'Direct you to activities that can help you to recover.',
            'Signpost you and your family members to other services that can provide help and support.',
            'Help promote a positive outcome during your admission.',
            'Liaise with the Home Treatment Service.',
          ],
        },
        {
          type: 'callout',
          tone: 'info',
          text: 'You have the power to change how you, and others, receive care on the wards. Ask a member of staff how to email or call the Inpatient Cultural Advocacy Link Workers.',
        },
        {
          type: 'heading',
          text: 'Race Equity Lead',
        },
        {
          type: 'paragraph',
          text: 'Meet our Race Equity Lead — Sheffield African Caribbean Mental Health Association (SACMHA) Race Equity Lead.',
        },
        {
          type: 'paragraph',
          text: 'I am here to:',
        },
        {
          type: 'list',
          items: [
            'Help understand and reduce the use of restrictive and secluded practices.',
            'Support you following any post-incidents.',
            'Explore interventions with you to avoid further incidents.',
            'Talk to staff and service users minoritised by race.',
            'Provide more information about my role.',
          ],
        },
      ],
    },

    // —— Credits ——
    {
      id: 'credits',
      title: 'Credits',
      section: 'credits',
      blocks: [
        {
          type: 'profiles',
          people: [
            {
              name: 'A. C. McKeen',
              role: 'Designed by',
              photo: 'media/image6-photo.jpeg',
              details: [{ label: 'Role', value: 'W.E.S.T. developer' }],
            },
            {
              name: 'Anthony Poole',
              role: 'I.T. Support',
              details: [{ label: 'Role', value: 'Technical support' }],
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'W.E.S.T. — Ward Electronic Service-User Terminal — was designed for service users on the Decisions Unit. Web kiosk modernisation: December 2025.',
        },
      ],
    },
  ],
}

export function getPage(id: string) {
  return site.pages.find((p) => p.id === id)
}

export function getSection(id: string) {
  return site.sections.find((s) => s.id === id)
}
