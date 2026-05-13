const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
    const navbar = document.getElementById('navbar');

    let lastScroll = 0;

    window.addEventListener('scroll', () => {

      const currentScroll = window.pageYOffset;

      if(currentScroll <= 100){
        navbar.classList.remove('hidden');
        return;
      }

      if(currentScroll > lastScroll){
        navbar.classList.add('hidden');
      } else {
        navbar.classList.remove('hidden');
      }

      lastScroll = currentScroll;
    });

    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {

      const question = item.querySelector('.faq-question');

      question.addEventListener('click', () => {

        item.classList.toggle('active');

      });
    });
   const thumbs = document.querySelectorAll('.thumb');
    const mainImage = document.getElementById('mainImage');

    thumbs.forEach(thumb => {

      thumb.addEventListener('click', () => {

        thumbs.forEach(t => t.classList.remove('active'));

        thumb.classList.add('active');

        const imgSrc = thumb.querySelector('img').src;

        mainImage.src = imgSrc;

      });

    });

     const imageContainer = document.getElementById('mainImageContainer');
    const lens = document.getElementById('lens');
    const zoomResult = document.getElementById('zoomResult');

    imageContainer.addEventListener('mousemove', moveLens);
    imageContainer.addEventListener('mouseenter', showZoom);
    imageContainer.addEventListener('mouseleave', hideZoom);

    function showZoom() {

      if(window.innerWidth < 1100) return;

      lens.style.display = 'block';
      zoomResult.style.display = 'block';

      zoomResult.style.backgroundImage = `url(${mainImage.src})`;
    }

    function hideZoom() {
      lens.style.display = 'none';
      zoomResult.style.display = 'none';
    }

    function moveLens(e){

      const rect = imageContainer.getBoundingClientRect();

      let x = e.clientX - rect.left;
      let y = e.clientY - rect.top;

      const lensSize = lens.offsetWidth / 2;

      x = x - lensSize;
      y = y - lensSize;

      if(x > imageContainer.offsetWidth - lens.offsetWidth){
        x = imageContainer.offsetWidth - lens.offsetWidth;
      }

      if(x < 0){
        x = 0;
      }

      if(y > imageContainer.offsetHeight - lens.offsetHeight){
        y = imageContainer.offsetHeight - lens.offsetHeight;
      }

      if(y < 0){
        y = 0;
      }

      lens.style.left = x + 'px';
      lens.style.top = y + 'px';

      const fx = x / imageContainer.offsetWidth * 100;
      const fy = y / imageContainer.offsetHeight * 100;

      zoomResult.style.backgroundSize = '220%';
      zoomResult.style.backgroundPosition = `${fx}% ${fy}%`;
    }