import { Component, HostListener, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements AfterViewInit {
  @ViewChild('restaurantDescription') restaurantDescription!: ElementRef;

  contactPhone: string = '+57301454545';
  contactEmail: string = 'juanpabloalvix@gmail.com';
  isScrolled: boolean = false;
  statsAnimated: boolean = false;

  animatedStats = {
    years: 0,
    awards: 0,
    dishes: 0
  };

  finalStats = {
    years: 25,
    awards: 15,
    dishes: 50
  };
  
  features = [
    {
      icon: '🍣',
      title: 'Signature Sushi',
      description: 'Unique creations by Chef Nobu Matsuhisa combining traditional techniques with innovative ingredients.',
      detail1: 'Daily fresh fish',
      detail2: 'Traditional techniques'
    },
    {
      icon: '🌊',
      title: 'Privileged Views',
      description: 'Exclusive oceanfront location with award-winning architectural design and sophisticated ambiance.',
      detail1: 'Ocean view terrace',
      detail2: 'Unique architecture'
    },
    {
      icon: '👨‍🍳',
      title: 'Culinary Mastery',
      description: 'Team led by Japan-trained chefs with over 20 years of experience in high-end cuisine.',
      detail1: 'Japan-trained chefs',
      detail2: '20+ years experience'
    },
    {
      icon: '🍷',
      title: 'Exceptional Pairing',
      description: 'Curated selection of premium sakes and international wines perfectly paired with each dish.',
      detail1: 'Premium sake collection',
      detail2: 'Expert guidance'
    },
    {
      icon: '⭐',
      title: 'Premium Experience',
      description: 'Impeccable service and personalized attention in a luxury and exclusive environment.',
      detail1: 'Personalized service',
      detail2: 'Luxury ambiance'
    },
    {
      icon: '🎨',
      title: 'Architectural Design',
      description: 'Space designed by renowned architects fusing Japanese aesthetics with modernity.',
      detail1: 'Minimalist design',
      detail2: 'Cultural fusion'
    }
  ];

  specialties = [
    {
      name: 'Black Cod Miso',
      description: 'Our signature dish, marinated for 72 hours in white miso.',
      price: '$45'
    },
    {
      name: 'Omakase Experience',
      description: 'Personalized tasting menu by the executive chef.',
      price: '$150'
    },
    {
      name: 'Wagyu Tataki',
      description: 'Premium wagyu cut with ponzu sauce and black truffle.',
      price: '$65'
    },
    {
      name: 'Premium Sashimi',
      description: 'Daily selection with deep-water fish.',
      price: '$55'
    }
  ];

  constructor() {}

  ngAfterViewInit(): void {
    this.setupScrollAnimation();
    // Start animation after a short delay
    setTimeout(() => {
      this.animateStats();
    }, 1000);
  }

  private setupScrollAnimation(): void {
    // Simple scroll detection for back to top button
    window.addEventListener('scroll', this.checkScroll.bind(this));
  }

  private animateStats(): void {
    this.animateNumber('years', 0, this.finalStats.years, 2000);
    this.animateNumber('awards', 0, this.finalStats.awards, 2000);
    this.animateNumber('dishes', 0, this.finalStats.dishes, 2000);
  }

  private animateNumber(stat: keyof typeof this.animatedStats, start: number, end: number, duration: number): void {
    const startTime = performance.now();
    
    const updateNumber = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(start + (end - start) * easeOutQuart);
      
      this.animatedStats[stat] = currentValue;
      
      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        this.animatedStats[stat] = end;
      }
    };
    
    requestAnimationFrame(updateNumber);
  }

  callPhone(): void {
    window.open(`tel:${this.contactPhone}`, '_self');
  }

  sendEmail(): void {
    window.open(`mailto:${this.contactEmail}?subject=Nobu Malibu Inquiry&body=Hello, I would like to get more information about...`, '_self');
  }

  scrollToContent(): void {
    if (this.restaurantDescription) {
      this.restaurantDescription.nativeElement.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.checkScroll();
  }

  private checkScroll(): void {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    this.isScrolled = scrollPosition > 300;
  }
}