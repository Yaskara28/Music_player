function tocaSom (seletorAudio, botao) {
    const elemento = document.querySelector(seletorAudio);
    const icone = botao.querySelector(".icone");

   if (elemento && elemento.localName === 'audio') {
        if (elemento.paused) {
             // Pausa todas as outras músicas antes de tocar
            document.querySelectorAll("audio").forEach(audio => {
                audio.pause();
                audio.currentTime = 0;
            });

            // Reseta todos os ícones para "play"
            document.querySelectorAll(".icone").forEach(img => {
                img.src = "imagens/play.png";
            });

            // Agora toca a música clicada
            elemento.play();
            icone.src = "imagens/pause.png";
       
        } else { // Se a música já está tocando, pausa-a     
            elemento.pause();
            elemento.currentTime = 0;
            icone.src = "imagens/play.png";
        }

        // Quando a música terminar, volta o ícone para play
        elemento.onended = () => {
            icone.src = "imagens/play.png";
        };
    } else {
        //alert('Elemento não encontrado');
        console.log('Elemento não encontrado ou seletor inválido');
    }

}

const listademusicas = document.querySelectorAll('.musica');

//para
for (let contador = 0; contador < listademusicas.length; contador++) {

    const musica = listademusicas[contador];
    const instrumento = musica.classList[1];
    const idAudio = `#som_${instrumento}`; //template string

    musica.onclick = function () {
        tocaSom(idAudio, musica);
    }

    musica.onkeydown = function (evento) {

        if (evento.code === 'Space' || evento.code === 'Enter') {
            musica.classList.add('ativa');
        }

    }

    musica.onkeyup = function () {
        musica.classList.remove('ativa');
    }

}
