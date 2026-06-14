// Initialize Interactive Map with Leaflet
document.addEventListener('DOMContentLoaded', () => {
  const mapContainer = document.getElementById('interactive-map');
  if (mapContainer && typeof L !== 'undefined') {
    // Create map centered on Algeria
    const map = L.map('interactive-map').setView([28.0339, 1.6596], 5);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(map);

    // Destination markers data
    const destinations = [
      // Sahara destinations
      { name: 'Djanet', lat: 24.2496, lng: 9.4822, type: 'sahara', offer: 'Oasis isolée - Expérience Sahara' },
      { name: 'Tassili N\'Ajjer', lat: 24.8, lng: 8.2, type: 'sahara', offer: 'Patrimoine UNESCO - Art rupestre' },
      { name: 'Hoggar', lat: 23, lng: 5.5, type: 'sahara', offer: 'Montagnes mythiques - Trekking' },
      // Coastal destinations
      { name: 'Alger', lat: 36.7372, lng: 3.0869, type: 'coastal', offer: 'Capitale - Circuits Alger' },
      { name: 'Tipaza', lat: 36.5976, lng: 2.4547, type: 'coastal', offer: 'Ruines romaines UNESCO' },
      { name: 'Boumerdès', lat: 36.7584, lng: 3.4832, type: 'coastal', offer: 'Ports & tradition' },
      { name: 'Béjaïa', lat: 36.7538, lng: 5.0864, type: 'coastal', offer: 'Kabylie sur la mer' },
      { name: 'Jijel', lat: 36.8167, lng: 5.7833, type: 'coastal', offer: 'Perle du littoral' },
      { name: 'Skikda', lat: 36.8747, lng: 6.9117, type: 'coastal', offer: 'Cité portuaire' },
      { name: 'Annaba', lat: 36.9, lng: 7.76, type: 'coastal', offer: 'Reine du littoral' },
      { name: 'Mostaganem', lat: 35.9342, lng: 0.0867, type: 'coastal', offer: 'Port de pêche traditionnel' },
      { name: 'Oran', lat: 35.7369, lng: -0.6320, type: 'coastal', offer: 'Cité méditerranéenne' },
      { name: 'Aïn Témouchent', lat: 35.2969, lng: -1.1373, type: 'coastal', offer: 'Côte préservée' },
    ];

    // Color by type
    const colors = {
      sahara: '#c99a2f',
      coastal: '#1279a8'
    };

    // Add markers
    destinations.forEach(dest => {
      const circleMarker = L.circleMarker([dest.lat, dest.lng], {
        radius: 8,
        fillColor: colors[dest.type],
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
      }).addTo(map);

      // Popup content
      const popupHTML = `
        <div style="font-size: 0.95rem;">
          <h4 style="margin: 0 0 8px; color: #00563f; font-weight: 700;">${dest.name}</h4>
          <p style="margin: 0 0 6px; color: #66736f; font-size: 0.85rem;">${dest.offer}</p>
        </div>
      `;
      
      circleMarker.bindPopup(popupHTML);
      
      // Highlight on hover
      circleMarker.on('mouseover', () => {
        circleMarker.setRadius(12);
      });
      circleMarker.on('mouseout', () => {
        circleMarker.setRadius(8);
      });
    });

    // Add legend
    const legend = L.control({ position: 'bottomright' });
    legend.onAdd = () => {
      const div = L.DomUtil.create('div', 'legend');
      div.style.background = '#fff';
      div.style.padding = '12px';
      div.style.borderRadius = '8px';
      div.style.border = '1px solid #dfe8e4';
      div.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
      div.innerHTML = `
        <div style="font-size: 0.85rem; font-weight: 700;">
          <div style="margin-bottom: 8px;">
            <span style="display: inline-block; width: 12px; height: 12px; border-radius: 50%; background: #c99a2f; margin-right: 6px;"></span>
            <span>Sahara</span>
          </div>
          <div>
            <span style="display: inline-block; width: 12px; height: 12px; border-radius: 50%; background: #1279a8; margin-right: 6px;"></span>
            <span>Littoral</span>
          </div>
        </div>
      `;
      return div;
    };
    legend.addTo(map);
  }
});


const form = document.querySelector('.contact-form');
const note = document.querySelector('.form-note');

form?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const project = data.get('project') || 'votre projet';
  const button = form.querySelector('button[type="submit"]');

  note.textContent = 'Envoi de votre demande...';
  button.disabled = true;

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error('Formspree request failed');
    }

    note.textContent = `Merci, votre demande pour "${project}" a bien été envoyée. L'équipe AlgeriGo vous recontactera rapidement.`;
    form.reset();
  } catch {
    note.textContent = "L'envoi n'a pas abouti. Vérifiez votre connexion ou réessayez dans quelques instants.";
  } finally {
    button.disabled = false;
  }
});

// Wilaya Coastal Tour Selector
const wilayaData = {
  alger: {
    name: 'Alger - La capitale méditerranéenne',
    location: 'Capitale',
    distance: 'Capitale nationale',
    description: 'Alger combine histoire coloniale, architecture ottomane et modernité. Entre la Casbah UNESCO, le front de mer et les quartiers populaires, Alger offre une expérience urbaine riche.',
    highlights: ['Casbah d\'Alger (UNESCO)', 'Front de mer et baie', 'Jardin d\'Essai du Hamma', 'Vie urbaine intense'],
    image: 'assets/hero-alger.png',
    accommodations: [
      { type: 'hotel-eco', name: 'Hôtel Économique', price: 'À partir de 50-80 €/nuit' },
      { type: 'hotel-comfort', name: 'Hôtel Confort 3★', price: 'À partir de 100-150 €/nuit' },
      { type: 'apartment', name: 'Appartement Premium', price: 'À partir de 80-120 €/nuit' },
      { type: 'homestay', name: 'Séjour chez l\'habitant', price: 'Immersion culturelle authentique' }
    ]
  },
  tipaza: {
    name: 'Tipaza - Ruines romaines et mer',
    location: 'Kabylie',
    distance: '70 km d\'Alger',
    description: 'Tipaza allie plages méditerranéennes et ruines romaines impressionnantes. Un site UNESCO idéal pour combiner culture antique et détente balnéaire.',
    highlights: ['Ruines romaines (UNESCO)', 'Plages de sable blanc', 'Falaises côtières spectaculaires', 'Petits restaurants de poisson'],
    image: 'assets/coastal-tipaza.png',
    accommodations: [
      { type: 'hotel-comfort', name: 'Hôtel Confort 3★', price: 'À partir de 90-140 €/nuit' },
      { type: 'apartment', name: 'Appartement Vue Mer', price: 'À partir de 75-110 €/nuit' },
      { type: 'homestay', name: 'Maison d\'hôtes', price: 'Accueil familial en bord de mer' }
    ]
  },
  boumerdes: {
    name: 'Boumerdès - Ports et tradition',
    location: 'Littoral nord',
    distance: '40 km d\'Alger',
    description: 'Boumerdès offre une expérience côtière authentique avec ses petits ports de pêche, ses plages familiales et son atmosphère tranquille.',
    highlights: ['Ports de pêche pittoresques', 'Plages familiales', 'Fruits de mer frais', 'Atmosphère tranquille'],
    image: 'assets/coastal-boumerdes.png',
    accommodations: [
      { type: 'hotel-eco', name: 'Hôtel Économique', price: 'À partir de 45-75 €/nuit' },
      { type: 'homestay', name: 'Chez l\'habitant', price: 'Partage de vie locale authentique' }
    ]
  },
  bejaia: {
    name: 'Béjaïa - Kabylie sur la mer',
    location: 'Kabylie',
    distance: '200 km d\'Alger',
    description: 'Béjaïa est le point de rencontre entre les montagnes kabyles et la Méditerranée. Paysages dramatiques, culture riche, et plages magnifiques.',
    highlights: ['Montagnes kabyles côtières', 'Plages spectaculaires', 'Randonnée en bord de mer', 'Artisanat local kabylifestyle'],
    image: 'assets/coastal-bejaia.png',
    accommodations: [
      { type: 'hotel-comfort', name: 'Hôtel Vue Montagne-Mer', price: 'À partir de 95-145 €/nuit' },
      { type: 'guesthouse', name: 'Maison d\'hôtes kabylie', price: 'Expérience culturelle immersive' }
    ]
  },
  jijel: {
    name: 'Jijel - Perle du littoral',
    location: 'Petite Kabylie',
    distance: '300 km d\'Alger',
    description: 'Jijel impressionne par ses plages de sable fin, ses eaux cristallines et son arriérépays montagneux. Idéale pour la détente et la nature.',
    highlights: ['Plages de sable blanc', 'Eaux cristallines', 'Forêts côtières', 'Îles et grottes marines'],
    image: 'assets/coastal-jijel.png',
    accommodations: [
      { type: 'hotel-comfort', name: 'Hôtel Plage 3★', price: 'À partir de 85-130 €/nuit' },
      { type: 'apartment', name: 'Gîte Plage Vue', price: 'À partir de 70-100 €/nuit' }
    ]
  },
  skikda: {
    name: 'Skikda - Cité portuaire',
    location: 'Est algérien',
    distance: '480 km d\'Alger',
    description: 'Skikda allie vie portuaire dynamique et plages agréables. Une destination moins touristique pour découvrir l\'Algérie authentique.',
    highlights: ['Port animé et authentique', 'Plages tranquilles', 'Vie locale intense', 'Gastronomie côtière'],
    image: 'assets/coastal-skikda.png',
    accommodations: [
      { type: 'hotel-eco', name: 'Hôtel Économique', price: 'À partir de 40-70 €/nuit' },
      { type: 'homestay', name: 'Logement en famille', price: 'Immersion locale garantie' }
    ]
  },
  annaba: {
    name: 'Annaba - Reine du littoral',
    location: 'Extrême-Est',
    distance: '600 km d\'Alger',
    description: 'Annaba est réputée pour ses belles plages, son développement urbain et son atmosphère méditerranéenne. Porte d\'entrée vers la Tunisie.',
    highlights: ['Belles plages équipées', 'Vie urbaine développée', 'Proximité Tunisie', 'Infrastructure moderne'],
    image: 'assets/coastal-annaba.png',
    accommodations: [
      { type: 'hotel-comfort', name: 'Hôtel Confort 3★', price: 'À partir de 100-150 €/nuit' },
      { type: 'apartment', name: 'Appartement Familial', price: 'À partir de 85-125 €/nuit' }
    ]
  },
  mostaganem: {
    name: 'Mostaganem - Port de pêche',
    location: 'Ouest algérien',
    distance: '380 km d\'Alger',
    description: 'Mostaganem conserve son caractère de port de pêche traditionnel. Atmosphère authentique, gastronomie côtière, et plages tranquilles.',
    highlights: ['Port de pêche traditionnel', 'Marchés aux poissons', 'Plages paisibles', 'Gastronomie authentique'],
    image: 'assets/coastal-mostaganem.png',
    accommodations: [
      { type: 'hotel-eco', name: 'Hôtel Économique', price: 'À partir de 45-75 €/nuit' },
      { type: 'guesthouse', name: 'Maison d\'hôtes', price: 'Expérience de port authentique' }
    ]
  },
  oran: {
    name: 'Oran - Cité méditerranéenne',
    location: 'Ouest algérien',
    distance: '430 km d\'Alger',
    description: 'Oran est la deuxième ville d\'Algérie avec une atmosphère méditerranéenne vibrante. Architecture coloniale, promenade côtière dynamique, et vie culturelle intense.',
    highlights: ['Promenade côtière moderne', 'Architecture coloniale', 'Plages équipées', 'Vie culturelle animée'],
    image: 'assets/coastal-oran.png',
    accommodations: [
      { type: 'hotel-comfort', name: 'Hôtel 3-4★', price: 'À partir de 110-180 €/nuit' },
      { type: 'apartment', name: 'Appartement Centre-Ville', price: 'À partir de 95-140 €/nuit' }
    ]
  },
  'ain-temouchent': {
    name: 'Aïn Témouchent - Côte préservée',
    location: 'Extrême-Ouest',
    distance: '480 km d\'Alger',
    description: 'Aïn Témouchent offre des plages moins touristiques, un rapport proche à la nature et une proximité avec la Tunisie et le Maroc.',
    highlights: ['Plages préservées', 'Nature intacte', 'Proximité frontières', 'Découverte authentique'],
    image: 'assets/coastal-boumerdes.png',
    accommodations: [
      { type: 'hotel-eco', name: 'Hôtel Basique', price: 'À partir de 40-65 €/nuit' },
      { type: 'homestay', name: 'Séjour familial', price: 'Immersion locale totale' }
    ]
  },
  tlemcen: {
    name: 'Tlemcen - Porte du Maghreb',
    location: 'Sud-Ouest côtier',
    distance: '520 km d\'Alger',
    description: 'Tlemcen allie proximité méditerranéenne et caractère saharien. Riche patrimoine historique, plages sauvages et atmosphère cosmopolite.',
    highlights: ['Patrimoine historique', 'Plages sauvages', 'Culture cosmopolite', 'Proximité Maroc'],
    image: 'assets/coastal-mostaganem.png',
    accommodations: [
      { type: 'hotel-eco', name: 'Hôtel Économique', price: 'À partir de 45-75 €/nuit' },
      { type: 'guesthouse', name: 'Guesthouse', price: 'Ambiance conviviale et locale' }
    ]
  }
};

function renderWilayaDetail(wilayaKey) {
  const data = wilayaData[wilayaKey];
  if (!data) return '';

  const accommodationsHTML = data.accommodations
    .map(acc => `
      <label class="accommodation-card">
        <input type="radio" name="accommodation-${wilayaKey}" value="${acc.type}" />
        <div class="accommodation-text">
          <strong>${acc.name}</strong>
          <span>${acc.price}</span>
        </div>
      </label>
    `)
    .join('');

  return `
    <div class="wilaya-detail active" data-wilaya="${wilayaKey}">
      <div class="wilaya-main">
        <img src="${data.image}" alt="${data.name}" />
        <div class="wilaya-info">
          <h3>${data.name}</h3>
          <p><strong>Région :</strong> ${data.location}</p>
          <p><strong>Distance :</strong> ${data.distance}</p>
          <p>${data.description}</p>
          <div class="wilaya-highlights">
            <h4>Points clés</h4>
            <ul>
              ${data.highlights.map(h => `<li>${h}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
      <div class="accommodation-selector">
        <h4>Sélectionner votre hébergement</h4>
        <div class="accommodation-options">
          ${accommodationsHTML}
        </div>
        <a class="button primary" href="#contact">Réserver ${wilayaKey.charAt(0).toUpperCase() + wilayaKey.slice(1)}</a>
      </div>
    </div>
  `;
}

// Initialize wilaya selector
document.addEventListener('DOMContentLoaded', () => {
  const wilayaButtons = document.querySelectorAll('.wilaya-btn');
  const wilayaContent = document.getElementById('wilaya-content');

  if (wilayaContent) {
    // Render initial content for 'alger'
    wilayaContent.innerHTML = renderWilayaDetail('alger');

    wilayaButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const wilayaKey = btn.dataset.wilaya;
        
        // Update active button
        wilayaButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Render new content
        wilayaContent.innerHTML = renderWilayaDetail(wilayaKey);
        wilayaContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // Parallax effect on hero section
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      if (hero) {
        hero.style.backgroundPosition = `center ${scrolled * 0.5}px`;
      }
    });

    // Fade-in animation for hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      heroContent.style.animation = 'fadeInUp 0.8s ease-out forwards';
      heroContent.style.opacity = '0';
    }
  }

  // Add animation styles to document
  if (!document.querySelector('style[data-animations]')) {
    const style = document.createElement('style');
    style.setAttribute('data-animations', 'true');
    style.textContent = `
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .hero-content {
        animation-delay: 0.2s;
      }

      .sahara-card, .spiritual-card, .investment-card, .relocation-card {
        animation: fadeInUp 0.6s ease-out backwards;
      }

      .sahara-card:nth-child(1) { animation-delay: 0.1s; }
      .sahara-card:nth-child(2) { animation-delay: 0.2s; }
      .sahara-card:nth-child(3) { animation-delay: 0.3s; }

      .spiritual-card:nth-child(1) { animation-delay: 0.1s; }
      .spiritual-card:nth-child(2) { animation-delay: 0.2s; }
      .spiritual-card:nth-child(3) { animation-delay: 0.3s; }

      .investment-card:nth-child(1) { animation-delay: 0.1s; }
      .investment-card:nth-child(2) { animation-delay: 0.2s; }
      .investment-card:nth-child(3) { animation-delay: 0.3s; }
      .investment-card:nth-child(4) { animation-delay: 0.4s; }

      .relocation-card:nth-child(1) { animation-delay: 0.1s; }
      .relocation-card:nth-child(2) { animation-delay: 0.2s; }
      .relocation-card:nth-child(3) { animation-delay: 0.3s; }
      .relocation-card:nth-child(4) { animation-delay: 0.4s; }
      .relocation-card:nth-child(5) { animation-delay: 0.5s; }
      .relocation-card:nth-child(6) { animation-delay: 0.6s; }

      /* Hover effects on cards */
      .sahara-card:hover,
      .spiritual-card:hover,
      .investment-card:hover,
      .relocation-card:hover,
      .service-card:hover,
      .circuit-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 16px 40px rgba(0, 60, 45, 0.12);
        transition: all 240ms ease;
      }

      /* Smooth transitions for all interactive elements */
      * {
        transition-property: background-color, border-color, color, box-shadow, transform;
        transition-duration: 160ms;
        transition-timing-function: ease;
      }

      button, a, input, select, textarea {
        transition-property: background-color, border-color, color, box-shadow, transform;
        transition-duration: 160ms;
        transition-timing-function: ease;
      }
    `;
    document.head.appendChild(style);
  }
});
