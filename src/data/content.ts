export type Language = 'en' | 'am';

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  CENTRALIZED WEDDING CONFIGURATION
 *  Leave optional fields empty ("") until verified — the site will hide
 *  them cleanly rather than showing placeholder brackets like [HOTEL NAME].
 * ─────────────────────────────────────────────────────────────────────────
 */
export const weddingConfig = {
  bride: 'Hiwot',
  groom: 'Eliyas',
  date: '2027-01-24',
  timezone: 'Africa/Addis_Ababa',
  // Set exact ceremony ISO timestamp when confirmed (e.g., "2027-01-24T16:00:00+03:00")
  isoDateTime: '2027-01-24T00:00:00+03:00',
  hasConfirmedTime: false,
  calendarDateAm: 'ጥር 16፣ 2019 ዓ.ም.',

  venue: {
    hotelName: '',
    hallName: '',
    address: 'Debre Birhan, Ethiopia',
    landmark: '',
    parking: '',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Debre+Birhan,+Ethiopia&output=embed',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Debre+Birhan+Ethiopia',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Debre+Birhan+Ethiopia',
  },

  schedule: {
    guestArrivalEn: '',
    guestArrivalAm: '',
    ceremonyStartEn: '',
    ceremonyStartAm: '',
    receptionStartEn: '',
    receptionStartAm: '',
  },

  // Connect your real RSVP endpoint (Google Apps Script, Formspree, or Supabase Edge Function)
  rsvpEndpoint: '',

  // Add real phone numbers & Telegram links here — unconfigured entries are hidden automatically
  contacts: {
    bride: '',
    groom: '',
    family: '',
    telegram: '',
  },

  images: {
    hero: '/images/hero.jpg',
    gallery: [
      { src: '/images/gallery-1.jpg', labelEn: 'Engagement Portrait', labelAm: 'የእጮኝነት ፎቶ' },
      { src: '/images/gallery-2.jpg', labelEn: 'Golden Hour', labelAm: 'ውብ ምሽት' },
      { src: '/images/gallery-3.jpg', labelEn: 'A Quiet Promise', labelAm: 'የፍቅር ቃል ኪዳን' },
      { src: '/images/gallery-4.jpg', labelEn: 'Together Forever', labelAm: 'ሁልጊዜ አብረን' },
      { src: '/images/gallery-5.jpg', labelEn: 'In Her Veil', labelAm: 'በቬሎዋ ውበት' },
      { src: '/images/gallery-6.jpg', labelEn: 'Joyful Moments', labelAm: 'የደስታ ጊዜያት' },
    ],
  },
};

export interface WeddingCopy {
  hero: {
    guestPrefix: string;
    greeting: string;
    heading: string;
    bride: string;
    groom: string;
    dateGregorian: string;
    dateEthiopian: string;
    invitationMessage: string;
    defaultLocation: string;
    scrollHint: string;
  };
  saveTheDate: {
    eyebrow: string;
    title: string;
    subtitle: string;
    monthTitle: string;
    ethiopianNote: string;
    highlightCaption: string;
    addGoogle: string;
    downloadIcs: string;
  };
  countdown: {
    eyebrow: string;
    title: string;
    subtitle: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    startedTitle: string;
    startedSub: string;
  };
  details: {
    eyebrow: string;
    title: string;
    subtitle: string;
    dateLabel: string;
    datePrimary: string;
    dateSecondary: string;
    dateDay: string;
    timeLabel: string;
    timeTbdPrimary: string;
    timeTbdSecondary: string;
    arrivalPrefix: string;
    ceremonyPrefix: string;
    receptionPrefix: string;
    venueLabel: string;
    venueTbdPrimary: string;
    venueCity: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    swipeHint: string;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    landmarkTitle: string;
    parkingTitle: string;
    venuePendingNote: string;
    openMap: string;
    getDirections: string;
  };
  rsvp: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fullName: string;
    fullNamePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    attending: string;
    yesOption: string;
    noOption: string;
    guestsCount: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    errorName: string;
    errorPhone: string;
    errorDuplicate: string;
    errorSubmit: string;
    successTitle: string;
    successYes: string;
    successNo: string;
    sendAnother: string;
    previewNote: string;
  };
  footer: {
    title: string;
    message: string;
    closing: string;
    contactsTitle: string;
    brideLabel: string;
    groomLabel: string;
    familyLabel: string;
    call: string;
    telegram: string;
    dateLine: string;
  };
}

export const CONTENT: Record<Language, WeddingCopy> = {
  en: {
    hero: {
      guestPrefix: 'Warmly inviting',
      greeting: 'Dear Families and Friends,',
      heading: 'Wedding Invitation',
      bride: 'Hiwot',
      groom: 'Eliyas',
      dateGregorian: 'Sunday, January 24, 2027',
      dateEthiopian: 'ጥር 16፣ 2019 ዓ.ም.',
      invitationMessage:
        'With grateful hearts and the blessings of our families, we joyfully invite you to celebrate our special day and share in the beginning of our forever.',
      defaultLocation: 'Debre Birhan, Ethiopia',
      scrollHint: 'Scroll to open',
    },
    saveTheDate: {
      eyebrow: 'Save the Date',
      title: 'Save the Date',
      subtitle: 'Mark your calendar and celebrate this special day with us.',
      monthTitle: 'January 2027',
      ethiopianNote: 'Tir 16, 2019 E.C. · ጥር 16፣ 2019 ዓ.ም.',
      highlightCaption: 'Sunday, January 24, 2027',
      addGoogle: 'Add to Google Calendar',
      downloadIcs: 'Download Calendar (.ics)',
    },
    countdown: {
      eyebrow: 'Live Countdown',
      title: 'Counting Down to Forever',
      subtitle: 'Every moment brings us closer to our special day.',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      startedTitle: 'The Celebration Has Begun ❤️',
      startedSub: 'Thank you for celebrating this joyful milestone with us.',
    },
    details: {
      eyebrow: 'The Celebration',
      title: 'Wedding Details',
      subtitle: 'Everything you need to know about our special day.',
      dateLabel: 'Wedding Date',
      datePrimary: 'January 24, 2027',
      dateSecondary: 'ጥር 16፣ 2019 ዓ.ም.',
      dateDay: 'Sunday',
      timeLabel: 'Arrival Time',
      timeTbdPrimary: 'To Be Announced',
      timeTbdSecondary: 'Exact schedule will be shared shortly.',
      arrivalPrefix: 'Guest Arrival:',
      ceremonyPrefix: 'Ceremony:',
      receptionPrefix: 'Reception:',
      venueLabel: 'Hotel & Venue',
      venueTbdPrimary: 'Debre Birhan, Ethiopia',
      venueCity: 'Debre Birhan, Ethiopia',
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Our Moments',
      subtitle: 'A glimpse into our journey of love.',
      swipeHint: '← Swipe to explore →',
    },
    location: {
      eyebrow: 'Location & Directions',
      title: 'Find Our Celebration',
      subtitle: 'We cannot wait to welcome you.',
      landmarkTitle: 'Nearby Landmark',
      parkingTitle: 'Parking & Entrance',
      venuePendingNote: 'Exact hotel hall & landmark details will be updated once confirmed.',
      openMap: 'Open in Google Maps',
      getDirections: 'Get Directions',
    },
    rsvp: {
      eyebrow: 'RSVP',
      title: 'Join Our Celebration',
      subtitle:
        'Your presence would make our day even more special. Kindly let us know if you will be joining us.',
      fullName: 'Full Name',
      fullNamePlaceholder: 'Your full name',
      phone: 'Phone Number',
      phonePlaceholder: '+251 9XX XXX XXX',
      attending: 'Will you be attending?',
      yesOption: 'Yes, I will attend',
      noOption: 'Sorry, I cannot attend',
      guestsCount: 'Number of Guests',
      message: 'Message or Blessing (Optional)',
      messagePlaceholder: 'Leave a warm wish for Hiwot & Eliyas...',
      submit: 'Confirm My Attendance',
      submitting: 'Sending...',
      errorName: 'Please enter your full name.',
      errorPhone: 'Please enter a valid phone number.',
      errorDuplicate: 'It looks like you have already submitted an RSVP with this phone number.',
      errorSubmit: 'We could not save your response right now. Please try again shortly.',
      successTitle: 'Thank You!',
      successYes:
        'Thank you! Your response has been received. We look forward to celebrating with you.',
      successNo:
        'Thank you for letting us know. We will miss you and deeply appreciate your kind wishes.',
      sendAnother: 'Submit Another Response',
      previewNote:
        'Preview mode: saved locally in this browser. Connect Supabase, Firebase, or Google Sheets in src/data/content.ts before sharing publicly.',
    },
    footer: {
      title: 'See You Soon!',
      message:
        'We are so grateful to have you as part of our journey. Thank you for sharing in our happiness and making our special day even more meaningful.',
      closing: 'With love, Hiwot & Eliyas ❤️',
      contactsTitle: 'Contact Us',
      brideLabel: 'Bride',
      groomLabel: 'Groom',
      familyLabel: 'Family',
      call: 'Call',
      telegram: 'Telegram',
      dateLine: 'January 24, 2027 · ጥር 16፣ 2019 ዓ.ም.',
    },
  },
  am: {
    hero: {
      guestPrefix: 'በአክብሮት ተጋብዘዋል',
      greeting: 'ውድ ቤተሰቦቻችንና ወዳጆቻችን፣',
      heading: 'የሰርግ ግብዣ',
      bride: 'ህይወት',
      groom: 'ኤልያስ',
      dateGregorian: 'እሁድ፣ ጥር 16፣ 2019 ዓ.ም.',
      dateEthiopian: 'እሁድ፣ ጃንዋሪ 24፣ 2027',
      invitationMessage:
        'በቤተሰቦቻችን በረከትና ድጋፍ፣ የደስታችን ተካፋይ እንድትሆኑና የፍቅራችንን የሕይወት ጉዞ አብረን እንድናከብር በደስታ እንጋብዛችኋለን።',
      defaultLocation: 'ደብረ ብርሃን፣ ኢትዮጵያ',
      scrollHint: 'ወደ ታች ይውረዱ',
    },
    saveTheDate: {
      eyebrow: 'ቀኑን ይያዙ',
      title: 'ቀኑን ይያዙ',
      subtitle: 'ቀኑን ይያዙልን፣ የደስታችን ተካፋይ ይሁኑ።',
      monthTitle: 'ጥር 2019 ዓ.ም.',
      ethiopianNote: 'እሁድ፣ ጥር 16፣ 2019 ዓ.ም.',
      highlightCaption: 'እሁድ፣ ጥር 16፣ 2019 ዓ.ም.',
      addGoogle: 'በጉግል ካላንደር ያስቀምጡ',
      downloadIcs: 'የካላንደር ፋይል ያውርዱ (.ics)',
    },
    countdown: {
      eyebrow: 'ቀረው ጊዜ',
      title: 'እስከ ዘላለማዊው ቀን',
      subtitle: 'እያንዳንዱ ቅጽበት ወደ ልዩ ቀናችን ያቀርበናል።',
      days: 'ቀናት',
      hours: 'ሰዓታት',
      minutes: 'ደቂቃዎች',
      seconds: 'ሰከንዶች',
      startedTitle: 'የደስታ ቀናችን ጀምሯል ❤️',
      startedSub: 'ይህንን ልዩ ቀን ከእኛ ጋር ስለሚያከብሩ ከልብ እናመሰግናለን።',
    },
    details: {
      eyebrow: 'የሰርጉ መረጃ',
      title: 'የሰርጉ ቀን መረጃዎች',
      subtitle: 'ለልዩ ቀናችን የሚያስፈልጉ ዋና ዋና መረጃዎች።',
      dateLabel: 'የሰርጉ ቀን',
      datePrimary: 'ጥር 16፣ 2019 ዓ.ም.',
      dateSecondary: 'ጃንዋሪ 24፣ 2027',
      dateDay: 'እሁድ',
      timeLabel: 'የመገኛ ሰዓት',
      timeTbdPrimary: 'በቅርቡ ይገለጻል',
      timeTbdSecondary: 'ትክክለኛው ሰዓት እንደተረጋገጠ ይታወቃል።',
      arrivalPrefix: 'የእንግዶች መምጫ፡',
      ceremonyPrefix: 'ስርዓት፡',
      receptionPrefix: 'ግብዣ፡',
      venueLabel: 'ሆቴልና አዳራሽ',
      venueTbdPrimary: 'ደብረ ብርሃን፣ ኢትዮጵያ',
      venueCity: 'ደብረ ብርሃን፣ ኢትዮጵያ',
    },
    gallery: {
      eyebrow: 'ትዝታዎች',
      title: 'የእኛ ቅጽበቶች',
      subtitle: 'ወደ ግራና ወደ ቀኝ በመንሸራተት ፎቶዎቻችንን ይመልከቱ።',
      swipeHint: '← ያንሸራትቱ →',
    },
    location: {
      eyebrow: 'አድራሻና አቅጣጫ',
      title: 'የሰርጉን ቦታ ያግኙ',
      subtitle: 'እርስዎን ለመቀበል በጉጉት እንጠብቃለን።',
      landmarkTitle: 'መለያ ምልክት',
      parkingTitle: 'መኪና ማቆሚያና መግቢያ',
      venuePendingNote: 'ትክክለኛው የሆቴል አዳራሽና መለያ ምልክት እንደተረጋገጠ ይጨመራል።',
      openMap: 'በጉግል ካርታ ይክፈቱ',
      getDirections: 'አቅጣጫ አሳየኝ',
    },
    rsvp: {
      eyebrow: 'ምላሽ',
      title: 'የደስታችን ተካፋይ ይሁኑ',
      subtitle:
        'በዚህ የደስታ ቀናችን አብራችሁን በመሆን ደስታችንን እንድታጋሩን እንጋብዛችኋለን። እባክዎ መገኘትዎን ያረጋግጡልን።',
      fullName: 'ሙሉ ስም',
      fullNamePlaceholder: 'ሙሉ ስምዎን ያስገቡ',
      phone: 'ስልክ ቁጥር',
      phonePlaceholder: '+251 9XX XXX XXX',
      attending: 'በሰርጉ ላይ ይገኛሉ?',
      yesOption: 'አዎ፣ እገኛለሁ',
      noOption: 'ይቅርታ፣ መገኘት አልችልም',
      guestsCount: 'የእንግዶች ብዛት',
      message: 'መልካም ምኞት ወይም መልዕክት (አማራጭ)',
      messagePlaceholder: 'ለህይወትና ኤልያስ መልካም ምኞትዎን ያጋሩ...',
      submit: 'መገኘቴን አረጋግጥ',
      submitting: 'በመላክ ላይ...',
      errorName: 'እባክዎ ሙሉ ስምዎን ያስገቡ።',
      errorPhone: 'እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ።',
      errorDuplicate: 'በዚህ ስልክ ቁጥር ቀደም ብለው ምላሽ ልከዋል።',
      errorSubmit: 'ምላሽዎን ማስቀመጥ አልተቻለም። እባክዎ እንደገና ይሞክሩ።',
      successTitle: 'እናመሰግናለን!',
      successYes:
        'እናመሰግናለን! ምላሽዎ ደርሶናል። ከእርስዎ ጋር በዚህ የደስታ ቀን ለመገናኘት በጉጉት እንጠብቃለን።',
      successNo:
        'ስላሳወቁን እናመሰግናለን። መገኘት ባለመቻልዎ እናዝናለን፤ መልካም ምኞትዎን ከልብ እናደንቃለን።',
      sendAnother: 'ሌላ ምላሽ ላክ',
      previewNote:
        'ማሳሰቢያ፡ አሁን ምላሾች በዚህ ብራውዘር ውስጥ ብቻ ይቀመጣሉ።',
    },
    footer: {
      title: 'በቅርቡ እንገናኝ!',
      message:
        'በሕይወታችን በዚህ ልዩ ቀን የደስታችን ተካፋይ ስለሆናችሁ ከልብ እናመሰግናለን።',
      closing: 'በፍቅር፣ ህይወት እና ኤልያስ ❤️',
      contactsTitle: 'ያግኙን',
      brideLabel: 'ሙሽራ',
      groomLabel: 'ሙሽራው',
      familyLabel: 'ቤተሰብ',
      call: 'ይደውሉ',
      telegram: 'ቴሌግራም',
      dateLine: 'ጥር 16፣ 2019 ዓ.ም. · ጃንዋሪ 24፣ 2027',
    },
  },
};
