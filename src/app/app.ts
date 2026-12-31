
import { Component, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent implements OnDestroy {

  stage: 'welcome' | 'letter' = 'welcome';

  response = '';
  showSecret = false;
  openedNotes = [false, false, false];


photos = [
  {
    src: '/photos/photo-1.jpg',
    alt: 'A favourite memory together',
    caption: 'One of my favourite days ♡',
    decoration: '✦'
  },
  {
    src: '/photos/photo-2.jpg',
    alt: 'A special moment together',
    caption: 'You make everything better.',
    decoration: '♡'
  },
  {
    src: '/photos/photo-3.jpg',
    alt: 'Another beautiful memory',
    caption: 'We look so good together hehe.',
    decoration: '✧'
  },
  {
    src: '/photos/photo-4.jpg',
    alt: 'A moment worth remembering',
    caption: 'More memories, please!',
    decoration: '✿'
  }
];


  // New Year's Day, local device time.
  private readonly newYear = new Date(2027, 0, 1, 0, 0, 0);

  messages = {
    greeting: 'Hey you, my favourite human. ❤️',
    introduction: 'Before we step into another year, I have a little something to tell you.',
    thankYou: 'Thank you for being here. For the laughs, the little moments, the patience, and everything in between.',
    paragraph: "You mean the world to me 🌎, I'm so grateful to have a girl like you with me, I'm so sooooo lucky to have varu ma. You are the best thing to ever happen to me ♥️",
    memoryTitle: 'A few things I never want to forget',
    memory1: "Last new year midnight, just us two on the Indiranagar road, it proves we don't need anything fancy to be happy, manam unte chalu manaki ♥️",
    memory2: 'Me throwing my chaddi on your face will forever be my favourite thing to do 🤣🤣',
    memory3: 'My time with you. Whenever we are together I feel time just goes by like water, epudu saripodu and you have started understanding me so much these past few years, it just made me cherish you even more.',
    finalTitle: "Here's to us. 🥂",
    finalMessage: "I know 2026 has not been the easiest and I have not been the easiest to deal with as a boyfriend but I promise I'll change and I'll give you all the love you deserve, because you my baby, deserve allllllllll the love in the world because you just are that precious 👑♥️",
    signature: 'With all my heart, always. ❤️ Happy New Year My love.'
  };

  private readonly timer = window.setInterval(() => {
    // Keep the gate responsive to midnight passing while the page is open.
    if (this.response && Date.now() >= this.newYear.getTime()) {
      this.response = 'The universe has officially given us the green light. Try YES now! ✨';
    }
  }, 1000);

  ngOnDestroy(): void {
    window.clearInterval(this.timer);
  }

  onYes(): void {
    
    // if (Date.now() < this.newYear.getTime()) {
    //   this.response = this.getFunnyMessage();
    //   return;
    // }

    this.response = '';
    this.stage = 'letter';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onNotYet(): void {
    const messages = [
      'Good boy, you still have time, we will meet when clock strikes 12 babe 💗',
      'Inka kaledu ga 12, em chesthunav ikada po po pooooooooo ⏰',
      'Adi, emaina pani cheskoni ra bangaram apude kadu le',
    ];

    this.response = messages[Math.floor(Math.random() * messages.length)];
  }

  private getFunnyMessage(): string {
    const messages = [
      'Eyyy gudutha, 12 ki open cheyamana nenu ipudu kadu 🙄',
      'Math fail ayava chitti varu, 12 O clock midnight ki open chey ra pichi dana 🤣',
      'Madyam mathu lo unav mama, ne amma 12 ani peta kada pina, apudu ra po',
      'Anukuna, ne donga budhulu ekadiki pothayi 🤣, 12 ki ra veli, apudu kaludam le'
    ];

    return messages[Math.floor(Math.random() * messages.length)];
  }

  toggleNote(index: number): void {
    this.openedNotes[index] = !this.openedNotes[index];
  }

  revealSecret(): void {
    this.showSecret = !this.showSecret;
  }

  restart(): void {
    this.stage = 'welcome';
    this.response = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}