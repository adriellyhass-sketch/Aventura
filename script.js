document.addEventListener('DOMContentLoaded', () => {
    const titulo = document.getElementById('titulo-historia');
    const texto = document.getElementById('texto-historia');
    const botao = document.getElementById('botao-proxima-fase');

    let faseAtual = 0;

    const fasesDaHistoria = [
        {
            titulo: "Início da Jornada",
            texto: "<p>HTML, CSS e Java se aventuram pelo vasto universo de GitHub. O primeiro desafio os espera no Vale dos Erros de Sintaxe.</p><p>Eles precisarão de paciência e precisão para atravessar o vale sem cair no abismo de códigos quebrados.</p>",
            botao: "Atravessar o Vale"
        },
        {
            titulo: "O Dragão de Firewall",
            texto: "<p>Após o vale, eles se deparam com o terrível Dragão de Firewall, uma criatura que impede o acesso aos dados. Apenas um comando perfeito pode derrotá-lo.</p><p>HTML cria a estrutura da armadilha, CSS a camufla, e Java precisa usar sua lógica para encontrar a sequência correta de código.</p>",
            botao: "Enfrentar o Dragão"
        },
        {
            titulo: "O Repositório Principal",
            texto: "<p>Depois de muita luta, eles chegam ao coração do reino: o Repositório Principal. Lá, o Bug Sombrio os aguarda para a batalha final.</p><p>Com o trabalho em equipe, eles combinam suas habilidades para criar um ataque definitivo e libertar o reino.</p>",
            botao: "Batalha Final!"
        },
        {
            titulo: "Vitória no Mundo de GitHub",
            texto: "<p>A paz retorna ao reino! O Bug Sombrio foi banido para sempre, e a história dos três heróis foi salva no Repositório Principal.</p><p>Eles se tornaram a prova de que, juntos, HTML, CSS e Java são imbatíveis.</p>",
            botao: "Fim da Jornada"
        }
    ];

    function avancarFase() {
        if (faseAtual < fasesDaHistoria.length) {
            const proximaFase = fasesDaHistoria[faseAtual];
            titulo.textContent = proximaFase.titulo;
            texto.innerHTML = proximaFase.texto;
            botao.textContent = proximaFase.botao;
            faseAtual++;
        } else {
            // Reiniciar a história no final
            faseAtual = 0;
            avancarFase();
        }
    }

    botao.addEventListener('click', avancarFase);
});