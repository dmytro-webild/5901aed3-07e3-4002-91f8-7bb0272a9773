"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Award, Calendar, Clock, Leaf, Star, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="none"
        cardStyle="subtle-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Αρχική",
          id: "#hero",
        },
        {
          name: "Μενού",
          id: "#menu",
        },
        {
          name: "Για εμάς",
          id: "#about",
        },
        {
          name: "Επικοινωνία",
          id: "#contact",
        },
      ]}
      brandName="Καθ' οδόν Γεύσεις"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "plain",
      }}
      title="Καθ' οδόν Γεύσεις"
      description="Σπιτικές γεύσεις, γρήγορη εξυπηρέτηση και ποιότητα σε κάθε πιάτο."
      buttons={[
        {
          text: "Κάλεσέ μας",
          href: "tel:2310788734",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-different-meals-such-as-fried-meat-salad-soup-cake-slice-white-floor_140725-14547.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/woman-eating-chicken-soup-with-herbs-spices-around_114579-2338.jpg",
          alt: "Woman eating chicken soup",
        },
        {
          src: "http://img.b2bpic.net/free-photo/top-view-crispy-fried-fish-served-with-lemon-fries-vegetable-salad_140725-2653.jpg",
          alt: "Crispy fried fish",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-pouring-crackers-into-soyutma-bouillon-side-view_141793-3235.jpg",
          alt: "Bouillon preparation",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-tasty-dish-tasty-dish-board-bottle-oil-three-kinds-spices-dark-table_140725-123083.jpg",
          alt: "Tasty dish on table",
        },
        {
          src: "http://img.b2bpic.net/free-photo/guy-whirling-cheerful-lady-restaurant_23-2148016861.jpg",
          alt: "Happy customers",
        },
      ]}
      avatarText="Χιλιάδες ευχαριστημένοι πελάτες"
      marqueeItems={[
        {
          type: "text",
          text: "Παραδοσιακά",
        },
        {
          type: "text-icon",
          text: "Φρέσκα Υλικά",
          icon: Leaf,
        },
        {
          type: "text",
          text: "Γρήγορη Εξυπηρέτηση",
        },
        {
          type: "text-icon",
          text: "Ποιοτική Κουζίνα",
          icon: Utensils,
        },
        {
          type: "text",
          text: "Σπιτική Απόλαυση",
        },
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Μαγειρευτά",
          description: "Σπιτικά πιάτα φτιαγμένα με φρέσκα υλικά.",
          imageSrc: "http://img.b2bpic.net/free-photo/portuguese-traditional-delicious-empadao-dish_23-2149862991.jpg",
        },
        {
          title: "Burger & Grill",
          description: "Ζουμερές επιλογές στη σχάρα.",
          imageSrc: "http://img.b2bpic.net/free-photo/juicy-smash-burger-cutting-board-crispy-golden-edges_123827-36174.jpg",
        },
        {
          title: "Φρέσκες Σαλάτες",
          description: "Υγιεινές και δροσερές επιλογές.",
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-vegetables-salad-with-greens-tomatoes_176420-7308.jpg",
        },
        {
          title: "Ορεκτικά",
          description: "Παραδοσιακές συνταγές για την όρεξη.",
          imageSrc: "http://img.b2bpic.net/free-photo/homemade-closed-pie-with-vegetables-white-concrete-background-ingredients-cabbage-carrot-pie-table-square_127032-2683.jpg",
        },
        {
          title: "Επιδόρπια",
          description: "Γλυκές στιγμές για το κλείσιμο.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-square-pizza-dough_23-2149294904.jpg",
        },
      ]}
      title="Τα Πιάτα μας"
      description="Γεύσεις που θα λατρέψεις καθημερινά."
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Για εμάς"
      title="Ποιοτικό φαγητό με φιλική ατμόσφαιρα"
      description="Στο Καθ' οδόν Γεύσεις προσφέρουμε ποιοτικό φαγητό, γρήγορη εξυπηρέτηση και μια αίσθηση παράδοσης."
      subdescription="📍 Νικ. Πλαστήρα, Ιωνία 570 08"
      imageSrc="http://img.b2bpic.net/free-photo/sharming-elegant-young-african-american-woman-with-long-curly-hair-wearing-jumpsuit-posing-cafe-terrace-outdoor-against-christmas-decoration-new-year-eve_627829-5684.jpg"
      mediaAnimation="blur-reveal"
      icon={Award}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "p1",
          tag: "Οικονομικό",
          price: "5€ - 10€",
          period: "ανά γεύμα",
          description: "Καθημερινές επιλογές για γρήγορο φαγητό.",
          featuresTitle: "Τι περιλαμβάνει",
          features: [
            "Φρέσκα υλικά",
            "Παραδοσιακές συνταγές",
            "Γρήγορη παράδοση",
          ],
          button: {
            text: "Παραγγελία",
          },
        },
        {
          id: "p2",
          tag: "Οικογένεια",
          price: "25€ - 40€",
          period: "ανά γεύμα",
          description: "Πλήρη μενού για την οικογένεια.",
          featuresTitle: "Τι περιλαμβάνει",
          features: [
            "Μεγάλη ποικιλία",
            "Σαλάτες & Ορεκτικά",
            "Ειδικές τιμές",
          ],
          button: {
            text: "Παραγγελία",
          },
        },
      ]}
      title="Ενδεικτικές Τιμές"
      description="Προσιτές γεύσεις για όλους."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Γιώργος Π.",
          handle: "@georgep",
          testimonial: "Απίστευτα μαγειρευτά, σαν της γιαγιάς μου!",
          imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg",
        },
        {
          id: "2",
          name: "Ελένη Σ.",
          handle: "@elenis",
          testimonial: "Το burger είναι ό,τι καλύτερο έχω δοκιμάσει.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-with-tablet_23-2149927583.jpg",
        },
        {
          id: "3",
          name: "Νίκος Μ.",
          handle: "@nikosm",
          testimonial: "Γρήγορη εξυπηρέτηση και πολύ φιλικό προσωπικό.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-couple-having-lunch-luxury-restaurant_23-2150598413.jpg",
        },
        {
          id: "4",
          name: "Μαρία Κ.",
          handle: "@mariak",
          testimonial: "Οι σαλάτες είναι πάντα φρέσκες.",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-age-grey-haired-man-wearing-casual-clothes-pointing-fingers-camera-with-happy-funny-face-good-energy-vibes_839833-14195.jpg",
        },
        {
          id: "5",
          name: "Κώστας Δ.",
          handle: "@kostasd",
          testimonial: "Ποιοτικό φαγητό σε προσιτές τιμές.",
          imageSrc: "http://img.b2bpic.net/free-photo/fashionable-hipster-guy-sitting-with-woman-cafe_273609-6829.jpg",
        },
      ]}
      title="Τι λένε οι πελάτες μας"
      description="Δείτε γιατί μας εμπιστεύεστε καθημερινά."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "5.0",
          title: "Βαθμολογία",
          description: "Με βάση τις κριτικές των πελατών",
          icon: Star,
        },
        {
          id: "m2",
          value: "2026",
          title: "Έτος ίδρυσης",
          description: "Προσφέροντας γεύση και ποιότητα",
          icon: Calendar,
        },
        {
          id: "m3",
          value: "06:00",
          title: "Άνοιγμα",
          description: "Καθημερινά για εσάς",
          icon: Clock,
        },
      ]}
      title="Η πορεία μας"
      description="Αριθμοί που αναδεικνύουν την ποιότητά μας."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Επικοινωνία"
      description="Καλέστε μας τώρα για την παραγγελία σας στο 231 078 8734."
      inputPlaceholder="Το email σας"
      buttonText="Ενημέρωση"
      tag="Επικοινωνία"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Καθ' οδόν Γεύσεις"
      copyrightText="© 2026 Καθ' οδόν Γεύσεις • Όλα τα δικαιώματα διατηρούνται."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
