// Interações convertidas do JSON. Não requer jQuery, Elementor ou GSAP.
document.querySelectorAll('[data-slide]').forEach(button => button.addEventListener('click', () => {
 const track=button.closest('.elementor-widget-container').querySelector('.carousel-track');
 track.scrollBy({left:Number(button.dataset.slide)*track.clientWidth*.85,behavior:'smooth'});
}));
document.querySelectorAll('.e-n-accordion details').forEach(item=>item.addEventListener('toggle',()=>{if(item.open)item.parentElement.querySelectorAll('details').forEach(other=>{if(other!==item)other.open=false;});}));
const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('ativo');}),{threshold:.05});
document.querySelectorAll('.scroll-left,.scroll-right,.scroll-bottom,.scroll-top').forEach(el=>reveal.observe(el));


document.addEventListener("DOMContentLoaded", function () {
  const paicard = document.querySelector(".paicard");
  if (!paicard) return;

  const cards = paicard.querySelectorAll(".cards > .e-child");

  cards.forEach(card => {
    card.addEventListener("click", function () {
      // acha a classe do tipo card1, card2 ou card3
      const baseCard = Array.from(card.classList).find(c => /^card[1-3]$/.test(c));
      if (!baseCard) return;

      const num = baseCard.replace("card", ""); // "1", "2" ou "3"

      // seleciona o conteúdo correspondente
      const conteudoNovo = paicard.querySelector(".card-conteudo .conteudo" + num);
      if (!conteudoNovo) {
        console.warn("Não encontrei .conteudo" + num);
        return;
      }

      // se já tá ativo, não faz nada
      if (conteudoNovo.classList.contains("conteudo" + num + "-ativo")) {
        return;
      }

      // remove ativos dos cards
      paicard.querySelectorAll(".card1-ativo, .card2-ativo, .card3-ativo")
        .forEach(el => el.classList.remove("card1-ativo", "card2-ativo", "card3-ativo"));

      // remove ativos dos conteúdos
      paicard.querySelectorAll(".conteudo1-ativo, .conteudo2-ativo, .conteudo3-ativo")
        .forEach(el => el.classList.remove("conteudo1-ativo", "conteudo2-ativo", "conteudo3-ativo"));

      // ativa o card clicado
      card.classList.add("card" + num + "-ativo");

      // ativa o conteúdo correspondente
      conteudoNovo.classList.add("conteudo" + num + "-ativo");
    });
  });
});


    
    
        

    
    
document.addEventListener("DOMContentLoaded", function() {
  console.log('JS carregado!');

  const buttons = document.querySelectorAll('.bt .elementor-button');
  const brilhoWidth = 15; // largura do brilho em %

  buttons.forEach(button => {
    let lastPercentage = 0;

    button.addEventListener('mousemove', (e) => {
      const rect = button.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const buttonWidth = rect.width;

      let percentage = ((mouseX / buttonWidth) * 100) - (brilhoWidth / 2);

      if (percentage < 0) percentage = 0;
      if (percentage > 100 - brilhoWidth) percentage = 100 - brilhoWidth;

      button.style.setProperty('--left', `${percentage}%`);
      lastPercentage = percentage;
    });

    button.addEventListener('mouseleave', () => {
      button.style.setProperty('--left', `${lastPercentage}%`);
    });
  });

  if (!buttons.length) {
    console.log('Nenhum botão encontrado!');
  }
});



            /*
CODIGO DO texto
*/
    
document.addEventListener('DOMContentLoaded', function () {
    const effects = document.querySelectorAll('.effect');
    const img2 = document.querySelector('.img2');

    if (!effects.length || !img2) return;

    const words = ['Criativos', 'Bibliotecas', 'Páginas', 'Funis'];
    let wordIndex = 0;

    const holdTime = 2000;
    const typeSpeed = 90;
    const eraseSpeed = 60;

    img2.classList.remove('img2-off');
    img2.classList.add('img2-ativo');

    effects.forEach(span => {
        function erase(text, index) {
            img2.classList.remove('img2-ativo');
            img2.classList.add('img2-off');

            if (index >= 0) {
                span.textContent = text.slice(0, index);
                setTimeout(() => erase(text, index - 1), eraseSpeed);
            } else {
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(() => type(words[wordIndex], 0), 300);
            }
        }

        function type(text, index) {
            if (index <= text.length) {
                span.textContent = text.slice(0, index);
                setTimeout(() => type(text, index + 1), typeSpeed);
            } else {
                img2.classList.remove('img2-off');
                img2.classList.add('img2-ativo');
                setTimeout(() => erase(text, text.length), holdTime);
            }
        }

        span.textContent = words[wordIndex];
        setTimeout(() => erase(words[wordIndex], words[wordIndex].length), holdTime);
    });
});


    
    
        /*
CODIGO DO carrossel
*/
    
    
    
    
    
    
document.addEventListener('DOMContentLoaded', function () {
    const carrossel = document.querySelector('.carrossel');
    if (!carrossel) return;

    const arrows = document.querySelectorAll(
        '.elementor-swiper-button-next, .elementor-swiper-button-prev'
    );

    arrows.forEach(btn => {
        btn.addEventListener('click', () => {

            // 1️⃣ tira o clip-path imediatamente
            carrossel.classList.add('carrossel-ativo');

            // 2️⃣ espera 2 segundos para sumir o ::before
            setTimeout(() => {
                carrossel.classList.add('fade-before');
            }, 2000); // 2000ms = 2s

        });
    });
});


    
    
        
        /*
CODIGO DOa lista de icoen hover
*/



    document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lista-de-icones").forEach((wrap) => {
    const items = wrap.querySelectorAll(".elementor-icon-list-item");

    items.forEach((item) => {
      item.addEventListener("mouseenter", () => {
        wrap.classList.add("is-hovering-item");
        items.forEach(i => i.classList.remove("is-active"));
        item.classList.add("is-active");
      });

      item.addEventListener("mouseleave", () => {
        item.classList.remove("is-active");
        wrap.classList.remove("is-hovering-item");
      });
    });

    wrap.addEventListener("mouseleave", () => {
      items.forEach(i => i.classList.remove("is-active"));
      wrap.classList.remove("is-hovering-item");
    });
  });
});



  const elementos = document.querySelectorAll('.scroll-left, .scroll-right, .scroll-bottom, .scroll-top');
  const posicaoScroll = window.innerHeight * 0.5;

  function fadeScroll(){
    elementos.forEach((el) => {
      const elementoTop = el.getBoundingClientRect().top - posicaoScroll;
      if (elementoTop < 320) {
        el.classList.add('ativo');
      } else {
        el.classList.remove('ativo');
      }
    });
  }

  window.addEventListener('scroll', fadeScroll, { passive: true });
  window.addEventListener('resize', fadeScroll);
  document.addEventListener('DOMContentLoaded', fadeScroll);
