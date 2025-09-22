document.addEventListener("DOMContentLoaded", () => {
    let contador = 0;
    const flor = document.getElementById("flor");
    const mensaje = document.getElementById("mensaje");
    const efecto = document.getElementById("efecto");
  
    const frases = [
      "Un recuerdo florece",
      "Gracias por estar",
      "Por seguir conociendonos",
      "Tu luz me inspira",
      "Por más momentos juntos",
      "Florecer exige paciencia",
      "Un pétalo de gratitud",
      "Eres mi raíz",
      "Eres inigualable",
      "Cada día, me das razones",
      "Para seguir",
      "Enamorandome de ti"
    ];
  
    // 🌸 Crear pétalos al hacer clic en la flor
    flor.addEventListener("click", () => {
      if (contador >= 12) return;
  
      const petal = document.createElement("div");
      petal.className = "petal";
  
      const angulo = contador * 30;
      const centroX = flor.offsetWidth / 2;
      const centroY = flor.offsetHeight / 2;
  
      petal.style.left = `${centroX - 30}px`;
      petal.style.top = `${centroY - 10}px`;
      petal.style.setProperty('--angulo', `${angulo}deg`);
      petal.style.animation = 'florecer 0.8s ease-out forwards';
  
      const frase = document.createElement("div");
      frase.className = "frase";
      frase.textContent = frases[contador % frases.length];
      frase.style.fontSize = "0.7em";
      frase.style.color = "#6d4c41";
      frase.style.textAlign = "center";
      petal.appendChild(frase);
  
      flor.appendChild(petal);
  
      efecto.currentTime = 0;
      efecto.play();
  
      contador++;
      document.getElementById("contador").textContent = contador;
  
      if (contador === 12) {
        mensaje.classList.remove("oculto");
        mensaje.classList.add("visible");
        document.body.style.background = "linear-gradient(to bottom, #fff8dc, #ffe57f)";
      }
    });
  
    // 🌟 Transformación final al hacer clic en el centro
    document.querySelector(".center").addEventListener("click", () => {
    if (contador < 12) return;
      transformarFlor();
    });
  
    function transformarFlor() {
        const florRect = flor.getBoundingClientRect();
        const centroX = flor.offsetWidth / 2;
        const centroY = flor.offsetHeight / 2;
      
        const petalos = document.querySelectorAll(".petal");
        petalos.forEach(petalo => {
          const rect = petalo.getBoundingClientRect();
          const offsetX = rect.left - florRect.left;
          const offsetY = rect.top - florRect.top;
      
          const deltaX = centroX - offsetX - petalo.offsetWidth / 2;
          const deltaY = centroY - offsetY - petalo.offsetHeight / 2;
      
          petalo.style.transition = "transform 1s ease-in-out, opacity 0.5s ease";
          petalo.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.5)`;
      
          const texto = petalo.querySelector(".frase");
          if (texto) {
            texto.style.transition = "opacity 0.5s ease";
            texto.style.opacity = "0";
          }
        });
      
        // ⏳ Esperar a que todos se acerquen antes de girar
        setTimeout(() => {
          girarFlor();
        }, 1200);
      }
    function girarFlor() {
      flor.classList.add("girar");
  
      setTimeout(() => {
        flor.style.display = "none";
        mensaje.textContent = "🌟 Gracias por hacerla florecer 🌟";
        mostrarMensajeFinal();
        lanzarMiniFloresContinuas(); // 🌧️ Activar lluvia de mini flores
      }, 2000);
    }
  
    // 🌧️ Mini flores que caen continuamente
    function lanzarMiniFloresContinuas() {
      setInterval(() => {
        const miniFlor = document.createElement("div");
        miniFlor.className = "mini-flor";
        miniFlor.style.left = `${Math.random() * window.innerWidth}px`;
        miniFlor.style.top = `-100px`;
  
        const centro = document.createElement("div");
        centro.className = "center-mini";
        miniFlor.appendChild(centro);
  
        for (let j = 0; j < 12; j++) {
          const petal = document.createElement("div");
          petal.className = "petal-mini";
          const angulo = j * 30;
          petal.style.transform = `rotate(${angulo}deg) translate(5px)`;
          miniFlor.appendChild(petal);
        }
  
        document.body.appendChild(miniFlor);
  
        setTimeout(() => {
          miniFlor.remove();
        }, 6000);
      }, 500);
    }
    function mostrarMensajeFinal() {
        const final = document.createElement("div");
        final.id = "mensaje-final";
        final.innerHTML = `
          <p> Hola hola mi linda dormilona, sé que no es un detalle muy grande, pero está hecho con muchísimo  
cariño para ti. A pesar de que no nos conocemos desde hace mucho, te has vuelto alguien muy importante  
para mí, a tal grado que nomás ando y ando pensando en ti, aunque me dé vergüenza decirlo jeje, ntc.  
Lo que sí es cierto, es que quiero seguir conociéndote, seguir generando recuerdos bonitos a tu lado,  
seguir estando contigo. Quiero hacer las cosas bien contigo, así como tú dijiste: que sea algo serio  
y bonito, y por qué no, duradero. Pero eso ya es para discutirlo luego. Nomás unas semanitas más de chambeo  
pa’ romper el cochinito y que sea bonito, jajaja ntc.  

Te quiero, Martha.</p>


          <img src="judy.png" alt="Flor de gratitud" id="imagen-final">
        `;
        final.style.fontSize = "1.5em";
        final.style.color = "#6d4c41";
        final.style.marginTop = "30px";
        final.style.opacity = "0";
        final.style.transition = "opacity 2s ease";
        final.style.textAlign = "center";
      
        document.body.appendChild(final);
      
        setTimeout(() => {
          final.style.opacity = "1";
        }, 100);
      }
  });



  