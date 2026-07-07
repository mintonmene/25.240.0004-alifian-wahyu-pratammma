const bestSellerProducts = [
  {
    title: 'Rendang Sapi',
    description: 'Rendang daging sapi gurih dengan santan dan rempah khas Minang.',
    price: 'Rp 45.000',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Ayam Pop',
    description: 'Ayam goreng khas Padang dengan sambal ijo yang pedas dan segar.',
    price: 'Rp 32.000',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d1b0?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Gulai Tunjang',
    description: 'Sup tulang kaki sapi yang kaya rasa dan sangat nikmat.',
    price: 'Rp 38.000',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Sambalado',
    description: 'Sambal merah yang terasa mantap dipadu nasi hangat.',
    price: 'Rp 8.000',
    image: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Paket Nasi Padang',
    description: 'Satu paket lengkap dengan nasi, rendang, sayur, dan kerupuk.',
    price: 'Rp 50.000',
    image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Es Teh Tarik',
    description: 'Minuman segar penutup santapan yang cocok untuk semua usia.',
    price: 'Rp 12.000',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=700&q=80'
  }
];

const featuredProducts = [
  {
    title: 'Gulai Nangka',
    description: 'Olahan nangka muda yang lembut dan dimasak dengan bumbu khas.',
    price: 'Rp 28.000',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Balado Terong',
    description: 'Terong goreng dengan sambal balado yang lezat dan pedas.',
    price: 'Rp 18.000',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Ikan Bakar',
    description: 'Ikan bakar dengan bumbu rempah dan rasa smoky yang khas.',
    price: 'Rp 35.000',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Sate Padang',
    description: 'Sate daging yang disajikan dengan kuah kacang dan bumbu khas.',
    price: 'Rp 24.000',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Katupek',
    description: 'Camilan khas Minang yang renyah dan cocok untuk teman makan.',
    price: 'Rp 15.000',
    image: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Es Jeruk',
    description: 'Minuman dingin dengan rasa jeruk segar yang pas untuk santapan.',
    price: 'Rp 10.000',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=700&q=80'
  }
];

function ProductGrid({ items }) {
  return (
    <div className="product-grid">
      {items.map((item, idx) => (
        <article className="product-card" key={idx}>
          <img src={item.image} alt={item.title} />
          <div className="product-body">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="price">{item.price}</div>
          </div>
        </article>
      ))}
    </div>
  );
}

function BestSellerSection() {
  return <ProductGrid items={bestSellerProducts} />;
}

function FeaturedSection() {
  return <ProductGrid items={featuredProducts} />;
}

ReactDOM.createRoot(document.getElementById('best-seller-root')).render(<BestSellerSection />);
ReactDOM.createRoot(document.getElementById('featured-root')).render(<FeaturedSection />);

$(function () {
  let currentSlide = 0;
  const slides = $('.slide');

  function showSlide(index) {
    slides.removeClass('active');
    slides.eq(index).addClass('active');
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  setInterval(nextSlide, 3000);
  showSlide(0);

  $('#toggle-slider').on('click', function () {
    $('#slider-wrapper').toggle();
  });

  $('#toggle-video').on('click', function () {
    $('#video-wrapper').toggle();
  });
});
